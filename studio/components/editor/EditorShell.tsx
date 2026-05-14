"use client";

import {
	DndContext,
	DragEndEvent,
	DragOverlay,
	DragStartEvent,
	PointerSensor,
	pointerWithin,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import { useEffect, useState } from "react";
import { BlockLibrary } from "./BlockLibrary";
import { Canvas } from "./Canvas";
import { PropertiesPanel } from "./PropertiesPanel";
import { Toolbar } from "./Toolbar";
import { useEditorStore } from "@/lib/store";
import { BLOCK_REGISTRY } from "@/lib/blocks";
import { BlockType } from "@/lib/types";

interface ActiveDrag {
	kind: "palette" | "block";
	blockType?: BlockType;
	blockId?: string;
	label: string;
}

export function EditorShell() {
	const { addBlock, moveBlock, hydrated, undo, redo } = useEditorStore();
	const [active, setActive] = useState<ActiveDrag | null>(null);

	const sensors = useSensors(
		useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
	);

	useEffect(() => {
		const handler = (e: KeyboardEvent) => {
			const meta = e.metaKey || e.ctrlKey;
			if (!meta) return;
			if (e.key.toLowerCase() === "z" && !e.shiftKey) {
				e.preventDefault();
				undo();
			} else if ((e.key.toLowerCase() === "z" && e.shiftKey) || e.key.toLowerCase() === "y") {
				e.preventDefault();
				redo();
			}
		};
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, [undo, redo]);

	function onDragStart(e: DragStartEvent) {
		const data = e.active.data.current as
			| { kind: "palette"; blockType: BlockType }
			| { kind: "block"; blockId: string }
			| undefined;
		if (!data) return;
		if (data.kind === "palette") {
			setActive({
				kind: "palette",
				blockType: data.blockType,
				label: BLOCK_REGISTRY[data.blockType].label,
			});
		} else {
			setActive({ kind: "block", blockId: data.blockId, label: "Перемещение" });
		}
	}

	function onDragEnd(e: DragEndEvent) {
		setActive(null);
		const { active: a, over } = e;
		if (!over) return;
		const dropData = over.data.current as
			| { kind: "drop"; parentId: string | null; index: number }
			| undefined;
		if (!dropData || dropData.kind !== "drop") return;
		const source = a.data.current as
			| { kind: "palette"; blockType: BlockType }
			| { kind: "block"; blockId: string }
			| undefined;
		if (!source) return;
		if (source.kind === "palette") {
			addBlock(source.blockType, dropData.parentId, dropData.index);
		} else {
			moveBlock(source.blockId, dropData.parentId, dropData.index);
		}
	}

	if (!hydrated) {
		return (
			<div className="flex h-screen items-center justify-center bg-slate-50 text-sm text-slate-400">
				Загрузка редактора…
			</div>
		);
	}

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={pointerWithin}
			onDragStart={onDragStart}
			onDragEnd={onDragEnd}
			onDragCancel={() => setActive(null)}
		>
			<div className="flex h-screen flex-col bg-slate-100">
				<Toolbar />
				<div className="flex min-h-0 flex-1">
					<BlockLibrary />
					<Canvas />
					<PropertiesPanel />
				</div>
			</div>
			<DragOverlay>
				{active ? (
					<div className="rounded-md border border-blue-500 bg-blue-500 px-3 py-1.5 text-xs font-medium text-white shadow-lg">
						{active.label}
					</div>
				) : null}
			</DragOverlay>
		</DndContext>
	);
}
