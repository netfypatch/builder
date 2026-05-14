"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Block, BlockMap, BlockType, Page, Viewport, isContainerType } from "./types";
import { createBlock, createStarterPage } from "./blocks";

const HISTORY_LIMIT = 50;

interface HistoryState {
	past: Block[][];
	future: Block[][];
}

export interface EditorState {
	page: Page;
	selectedId: string | null;
	viewport: Viewport;
	history: HistoryState;
	hydrated: boolean;
}

export interface EditorActions {
	setViewport: (vp: Viewport) => void;
	select: (id: string | null) => void;
	addBlock: (type: BlockType, parentId: string | null, index?: number) => string;
	insertExisting: (block: Block, parentId: string | null, index?: number) => void;
	moveBlock: (
		blockId: string,
		targetParentId: string | null,
		targetIndex: number,
	) => void;
	removeBlock: (id: string) => void;
	duplicateBlock: (id: string) => void;
	updateProps: <T extends BlockType>(id: string, patch: Partial<BlockMap[T]>) => void;
	renamePage: (name: string) => void;
	resetPage: () => void;
	undo: () => void;
	redo: () => void;
	markHydrated: () => void;
}

export type EditorStore = EditorState & EditorActions;

function cloneTree(blocks: Block[]): Block[] {
	return blocks.map((b) => ({
		...b,
		props: { ...b.props },
		children: b.children ? cloneTree(b.children) : undefined,
	}));
}

function findAndRemove(
	blocks: Block[],
	id: string,
): { removed: Block | null; tree: Block[] } {
	const result: Block[] = [];
	let removed: Block | null = null;
	for (const block of blocks) {
		if (block.id === id) {
			removed = block;
			continue;
		}
		if (block.children) {
			const inner = findAndRemove(block.children, id);
			if (inner.removed) removed = inner.removed;
			result.push({ ...block, children: inner.tree });
		} else {
			result.push(block);
		}
	}
	return { removed, tree: result };
}

function insertAt(
	blocks: Block[],
	parentId: string | null,
	index: number,
	newBlock: Block,
): Block[] {
	if (parentId === null) {
		const copy = [...blocks];
		const safeIndex = Math.max(0, Math.min(index, copy.length));
		copy.splice(safeIndex, 0, newBlock);
		return copy;
	}
	return blocks.map((block) => {
		if (block.id === parentId) {
			if (!isContainerType(block.type)) return block;
			const kids = block.children ? [...block.children] : [];
			const safeIndex = Math.max(0, Math.min(index, kids.length));
			kids.splice(safeIndex, 0, newBlock);
			return { ...block, children: kids };
		}
		if (block.children) {
			return { ...block, children: insertAt(block.children, parentId, index, newBlock) };
		}
		return block;
	});
}

function findById(blocks: Block[], id: string): Block | null {
	for (const block of blocks) {
		if (block.id === id) return block;
		if (block.children) {
			const found = findById(block.children, id);
			if (found) return found;
		}
	}
	return null;
}

function updatePropsInTree(blocks: Block[], id: string, patch: object): Block[] {
	return blocks.map((block) => {
		if (block.id === id) {
			return { ...block, props: { ...block.props, ...patch } } as Block;
		}
		if (block.children) {
			return { ...block, children: updatePropsInTree(block.children, id, patch) };
		}
		return block;
	});
}

function deepDuplicate(block: Block): Block {
	const newBlock = createBlock(block.type);
	newBlock.props = { ...block.props } as typeof newBlock.props;
	if (block.children) {
		newBlock.children = block.children.map(deepDuplicate);
	}
	return newBlock;
}

function findParentAndIndex(
	blocks: Block[],
	id: string,
	parent: string | null = null,
): { parentId: string | null; index: number } | null {
	for (let i = 0; i < blocks.length; i++) {
		if (blocks[i].id === id) return { parentId: parent, index: i };
		const kids = blocks[i].children;
		if (kids) {
			const found = findParentAndIndex(kids, id, blocks[i].id);
			if (found) return found;
		}
	}
	return null;
}

function isDescendant(blocks: Block[], rootId: string, candidateId: string): boolean {
	const root = findById(blocks, rootId);
	if (!root || !root.children) return false;
	const stack: Block[] = [...root.children];
	while (stack.length) {
		const cur = stack.pop()!;
		if (cur.id === candidateId) return true;
		if (cur.children) stack.push(...cur.children);
	}
	return false;
}

function initialPage(): Page {
	return {
		id: "page-1",
		name: "Главная",
		root: createStarterPage(),
	};
}

function snapshotForHistory(state: EditorState, before: Block[]): HistoryState {
	const past = [...state.history.past, before];
	if (past.length > HISTORY_LIMIT) past.shift();
	return { past, future: [] };
}

export const useEditorStore = create<EditorStore>()(
	persist(
		(set, get) => ({
			page: initialPage(),
			selectedId: null,
			viewport: "desktop",
			history: { past: [], future: [] },
			hydrated: false,

			markHydrated: () => set({ hydrated: true }),
			setViewport: (vp) => set({ viewport: vp }),
			select: (id) => set({ selectedId: id }),

			addBlock: (type, parentId, index) => {
				const state = get();
				const before = cloneTree(state.page.root);
				const newBlock = createBlock(type);
				const targetIndex = index ?? Number.MAX_SAFE_INTEGER;
				const nextRoot = insertAt(state.page.root, parentId, targetIndex, newBlock);
				set({
					page: { ...state.page, root: nextRoot },
					selectedId: newBlock.id,
					history: snapshotForHistory(state, before),
				});
				return newBlock.id;
			},

			insertExisting: (block, parentId, index) => {
				const state = get();
				const before = cloneTree(state.page.root);
				const targetIndex = index ?? Number.MAX_SAFE_INTEGER;
				const nextRoot = insertAt(state.page.root, parentId, targetIndex, block);
				set({
					page: { ...state.page, root: nextRoot },
					selectedId: block.id,
					history: snapshotForHistory(state, before),
				});
			},

			moveBlock: (blockId, targetParentId, targetIndex) => {
				const state = get();
				if (targetParentId && (blockId === targetParentId || isDescendant(state.page.root, blockId, targetParentId))) {
					return;
				}
				const before = cloneTree(state.page.root);
				const { removed, tree } = findAndRemove(state.page.root, blockId);
				if (!removed) return;
				const sourceLoc = findParentAndIndex(before, blockId);
				let adjustedIndex = targetIndex;
				if (
					sourceLoc &&
					sourceLoc.parentId === targetParentId &&
					sourceLoc.index < targetIndex
				) {
					adjustedIndex = targetIndex - 1;
				}
				const nextRoot = insertAt(tree, targetParentId, adjustedIndex, removed);
				set({
					page: { ...state.page, root: nextRoot },
					history: snapshotForHistory(state, before),
				});
			},

			removeBlock: (id) => {
				const state = get();
				const before = cloneTree(state.page.root);
				const { tree } = findAndRemove(state.page.root, id);
				set({
					page: { ...state.page, root: tree },
					selectedId: state.selectedId === id ? null : state.selectedId,
					history: snapshotForHistory(state, before),
				});
			},

			duplicateBlock: (id) => {
				const state = get();
				const block = findById(state.page.root, id);
				if (!block) return;
				const loc = findParentAndIndex(state.page.root, id);
				if (!loc) return;
				const before = cloneTree(state.page.root);
				const copy = deepDuplicate(block);
				const nextRoot = insertAt(state.page.root, loc.parentId, loc.index + 1, copy);
				set({
					page: { ...state.page, root: nextRoot },
					selectedId: copy.id,
					history: snapshotForHistory(state, before),
				});
			},

			updateProps: (id, patch) => {
				const state = get();
				const before = cloneTree(state.page.root);
				const nextRoot = updatePropsInTree(state.page.root, id, patch);
				set({
					page: { ...state.page, root: nextRoot },
					history: snapshotForHistory(state, before),
				});
			},

			renamePage: (name) => {
				const state = get();
				set({ page: { ...state.page, name } });
			},

			resetPage: () => {
				const state = get();
				const before = cloneTree(state.page.root);
				set({
					page: initialPage(),
					selectedId: null,
					history: snapshotForHistory(state, before),
				});
			},

			undo: () => {
				const state = get();
				if (!state.history.past.length) return;
				const past = [...state.history.past];
				const previous = past.pop()!;
				const future = [cloneTree(state.page.root), ...state.history.future].slice(
					0,
					HISTORY_LIMIT,
				);
				set({
					page: { ...state.page, root: previous },
					history: { past, future },
				});
			},

			redo: () => {
				const state = get();
				if (!state.history.future.length) return;
				const [next, ...rest] = state.history.future;
				const past = [...state.history.past, cloneTree(state.page.root)].slice(
					-HISTORY_LIMIT,
				);
				set({
					page: { ...state.page, root: next },
					history: { past, future: rest },
				});
			},
		}),
		{
			name: "studio-editor",
			partialize: (state) => ({ page: state.page, viewport: state.viewport }),
			onRehydrateStorage: () => (state) => {
				state?.markHydrated();
			},
		},
	),
);

export const editorSelectors = {
	findBlock: (state: EditorStore, id: string | null): Block | null => {
		if (!id) return null;
		return findById(state.page.root, id);
	},
};
