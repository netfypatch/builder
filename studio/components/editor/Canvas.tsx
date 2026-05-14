"use client";

import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Copy, Trash2 } from "lucide-react";
import React from "react";
import { Block, isContainerType } from "@/lib/types";
import { useEditorStore } from "@/lib/store";
import { renderBlockContent } from "@/components/blocks/BlockRenderer";
import { VIEWPORT_WIDTH, cn } from "@/lib/utils";

function DropIndicator({
	parentId,
	index,
	mode,
}: {
	parentId: string | null;
	index: number;
	mode: "between" | "empty";
}) {
	const id = `drop-${parentId ?? "root"}-${index}`;
	const { setNodeRef, isOver } = useDroppable({
		id,
		data: { kind: "drop", parentId, index },
	});
	return (
		<div
			ref={setNodeRef}
			className={cn(
				mode === "between"
					? "relative my-0.5 h-1 w-full rounded-full transition-all"
					: "relative flex h-16 w-full items-center justify-center rounded-md border border-dashed border-slate-300 text-xs text-slate-400 transition-all",
				isOver && mode === "between" && "h-2 bg-blue-500",
				isOver && mode === "empty" && "border-blue-500 bg-blue-50 text-blue-600",
			)}
		>
			{mode === "empty" && (isOver ? "Отпустите здесь" : "Перетащите блок сюда")}
		</div>
	);
}

function EditorBlock({
	block,
	parentId,
}: {
	block: Block;
	parentId: string | null;
}) {
	const { selectedId, select, removeBlock, duplicateBlock, viewport } = useEditorStore();
	const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
		id: `block-${block.id}`,
		data: { kind: "block", blockId: block.id, parentId },
	});

	const isSelected = selectedId === block.id;
	const isContainer = isContainerType(block.type);

	const renderChild = (child: Block): React.ReactNode => (
		<EditorBlock key={child.id} block={child} parentId={block.id} />
	);

	const content = renderBlockContent(block, {
		viewport,
		editing: true,
		renderChild: isContainer ? renderChild : undefined,
	});

	return (
		<div
			ref={setNodeRef}
			data-block-id={block.id}
			className={cn(
				"relative",
				isDragging && "opacity-40",
				isSelected && "outline outline-2 outline-blue-500 outline-offset-[-2px]",
				!isSelected && "hover:outline hover:outline-1 hover:outline-blue-300 hover:outline-offset-[-1px]",
			)}
			onClick={(e) => {
				e.stopPropagation();
				select(block.id);
			}}
		>
			{isSelected && (
				<div className="pointer-events-auto absolute -top-7 left-0 z-10 flex items-center gap-1 rounded-md bg-blue-500 px-2 py-1 text-xs text-white shadow">
					<span
						{...listeners}
						{...attributes}
						className="cursor-grab select-none px-1"
						title="Перетащить"
					>
						{block.type}
					</span>
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							duplicateBlock(block.id);
						}}
						className="rounded p-0.5 hover:bg-blue-600"
						title="Дублировать"
					>
						<Copy size={12} />
					</button>
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							removeBlock(block.id);
						}}
						className="rounded p-0.5 hover:bg-blue-600"
						title="Удалить"
					>
						<Trash2 size={12} />
					</button>
				</div>
			)}
			{!isSelected && (
				<div
					{...listeners}
					{...attributes}
					className="pointer-events-auto absolute inset-0 z-0 cursor-grab opacity-0"
					aria-hidden
				/>
			)}
			<div className="relative">
				{isContainer ? (
					<ContainerWithDropZones block={block}>{content}</ContainerWithDropZones>
				) : (
					content
				)}
			</div>
		</div>
	);
}

function ContainerWithDropZones({
	block,
	children,
}: {
	block: Block;
	children: React.ReactNode;
}) {
	const childCount = block.children?.length ?? 0;
	if (childCount === 0) {
		return (
			<div className="relative">
				{children}
				<div className="px-3 py-3">
					<DropIndicator parentId={block.id} index={0} mode="empty" />
				</div>
			</div>
		);
	}
	return <>{children}</>;
}

function ChildrenWithDropZones({ blocks, parentId }: { blocks: Block[]; parentId: string | null }) {
	return (
		<>
			<DropIndicator parentId={parentId} index={0} mode="between" />
			{blocks.map((block, i) => (
				<React.Fragment key={block.id}>
					<EditorBlock block={block} parentId={parentId} />
					<DropIndicator parentId={parentId} index={i + 1} mode="between" />
				</React.Fragment>
			))}
		</>
	);
}

export function CanvasInner() {
	const { page, viewport, select } = useEditorStore();
	const width = VIEWPORT_WIDTH[viewport];
	const blocks = page.root;

	return (
		<div
			className="mx-auto my-6 min-h-[calc(100vh-160px)] overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm transition-all"
			style={{ width, maxWidth: "100%" }}
			onClick={() => select(null)}
		>
			{blocks.length === 0 ? (
				<div className="p-6">
					<DropIndicator parentId={null} index={0} mode="empty" />
				</div>
			) : (
				<EditableRoot>
					<ChildrenWithDropZones blocks={blocks} parentId={null} />
				</EditableRoot>
			)}
		</div>
	);
}

function EditableRoot({ children }: { children: React.ReactNode }) {
	return <div className="flex flex-col">{children}</div>;
}

export function Canvas() {
	return (
		<div className="flex-1 overflow-auto bg-slate-100 px-6">
			<CanvasInner />
		</div>
	);
}
