"use client";

import {
	Eye,
	Monitor,
	Redo2,
	RotateCcw,
	Smartphone,
	Tablet,
	Undo2,
} from "lucide-react";
import Link from "next/link";
import { Viewport } from "@/lib/types";
import { useEditorStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const VIEWPORTS: { value: Viewport; label: string; icon: typeof Monitor }[] = [
	{ value: "desktop", label: "Desktop", icon: Monitor },
	{ value: "tablet", label: "Tablet", icon: Tablet },
	{ value: "mobile", label: "Mobile", icon: Smartphone },
];

export function Toolbar() {
	const { viewport, setViewport, undo, redo, history, page, renamePage, resetPage } =
		useEditorStore();
	const canUndo = history.past.length > 0;
	const canRedo = history.future.length > 0;

	return (
		<header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2">
			<div className="flex items-center gap-3">
				<Link
					href="/"
					className="rounded text-sm font-semibold text-slate-900 hover:text-blue-600"
				>
					Studio
				</Link>
				<span className="text-slate-300">/</span>
				<input
					type="text"
					value={page.name}
					onChange={(e) => renamePage(e.target.value)}
					className="rounded border border-transparent bg-transparent px-2 py-1 text-sm font-medium text-slate-900 hover:border-slate-200 focus:border-blue-500 focus:outline-none"
				/>
			</div>

			<div className="flex items-center gap-1 rounded-md bg-slate-100 p-1">
				{VIEWPORTS.map(({ value, label, icon: Icon }) => (
					<button
						key={value}
						type="button"
						onClick={() => setViewport(value)}
						title={label}
						className={cn(
							"flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium text-slate-600 transition",
							viewport === value && "bg-white text-slate-900 shadow-sm",
						)}
					>
						<Icon size={14} />
						{label}
					</button>
				))}
			</div>

			<div className="flex items-center gap-1">
				<button
					type="button"
					onClick={undo}
					disabled={!canUndo}
					className="rounded p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
					title="Отменить (Ctrl+Z)"
				>
					<Undo2 size={16} />
				</button>
				<button
					type="button"
					onClick={redo}
					disabled={!canRedo}
					className="rounded p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
					title="Повторить (Ctrl+Shift+Z)"
				>
					<Redo2 size={16} />
				</button>
				<button
					type="button"
					onClick={() => {
						if (confirm("Сбросить страницу к стартовому шаблону?")) resetPage();
					}}
					className="rounded p-1.5 text-slate-600 hover:bg-slate-100"
					title="Сброс"
				>
					<RotateCcw size={16} />
				</button>
				<Link
					href="/preview"
					target="_blank"
					className="ml-2 flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
				>
					<Eye size={14} />
					Превью
				</Link>
			</div>
		</header>
	);
}
