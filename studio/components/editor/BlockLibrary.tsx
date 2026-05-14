"use client";

import { useDraggable } from "@dnd-kit/core";
import {
	Box,
	Columns,
	Heading,
	Image as ImageIcon,
	Minus,
	MousePointerClick,
	MoveVertical,
	Square,
	Type,
	LucideIcon,
} from "lucide-react";
import { BLOCK_LIST, BlockDefinition } from "@/lib/blocks";
import { useEditorStore } from "@/lib/store";

const ICONS: Record<string, LucideIcon> = {
	Square,
	Box,
	Columns,
	Heading,
	Type,
	MousePointerClick,
	Image: ImageIcon,
	MoveVertical,
	Minus,
};

const CATEGORY_LABEL: Record<BlockDefinition["category"], string> = {
	layout: "Раскладка",
	content: "Контент",
	media: "Медиа",
	interactive: "Интерактив",
};

function PaletteItem({ def }: { def: BlockDefinition }) {
	const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
		id: `palette-${def.type}`,
		data: { kind: "palette", blockType: def.type },
	});
	const Icon = ICONS[def.icon] ?? Box;
	return (
		<button
			ref={setNodeRef}
			{...listeners}
			{...attributes}
			type="button"
			onClick={() => useEditorStore.getState().addBlock(def.type, null)}
			className={`group flex w-full items-center gap-3 rounded-md border border-slate-200 bg-white px-3 py-2 text-left transition hover:border-slate-400 hover:bg-slate-50 ${
				isDragging ? "opacity-50" : ""
			}`}
			title={def.description}
		>
			<span className="flex h-8 w-8 items-center justify-center rounded bg-slate-100 text-slate-700 group-hover:bg-slate-200">
				<Icon size={16} />
			</span>
			<span className="flex flex-col">
				<span className="text-sm font-medium text-slate-900">{def.label}</span>
				<span className="text-xs text-slate-500">{def.description}</span>
			</span>
		</button>
	);
}

export function BlockLibrary() {
	const categories: BlockDefinition["category"][] = ["layout", "content", "media", "interactive"];
	return (
		<aside className="flex h-full w-64 shrink-0 flex-col border-r border-slate-200 bg-slate-50">
			<div className="border-b border-slate-200 px-4 py-3">
				<h2 className="text-sm font-semibold text-slate-900">Библиотека блоков</h2>
				<p className="text-xs text-slate-500">Перетащите на холст или кликните</p>
			</div>
			<div className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
				{categories.map((cat) => {
					const items = BLOCK_LIST.filter((b) => b.category === cat);
					if (!items.length) return null;
					return (
						<div key={cat}>
							<h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
								{CATEGORY_LABEL[cat]}
							</h3>
							<div className="space-y-1.5">
								{items.map((def) => (
									<PaletteItem key={def.type} def={def} />
								))}
							</div>
						</div>
					);
				})}
			</div>
		</aside>
	);
}
