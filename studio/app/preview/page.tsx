"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { PageRenderer } from "@/components/blocks/BlockRenderer";
import { useEditorStore } from "@/lib/store";
import { VIEWPORT_WIDTH, cn } from "@/lib/utils";
import { Viewport } from "@/lib/types";

const VIEWPORTS: { value: Viewport; label: string; icon: typeof Monitor }[] = [
	{ value: "desktop", label: "Desktop", icon: Monitor },
	{ value: "tablet", label: "Tablet", icon: Tablet },
	{ value: "mobile", label: "Mobile", icon: Smartphone },
];

export default function PreviewPage() {
	const { page, viewport, setViewport, hydrated } = useEditorStore();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted || !hydrated) {
		return (
			<div className="flex h-screen items-center justify-center bg-slate-50 text-sm text-slate-400">
				Загрузка превью…
			</div>
		);
	}

	const width = VIEWPORT_WIDTH[viewport];

	return (
		<div className="flex min-h-screen flex-col bg-slate-100">
			<header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
				<div className="flex items-center gap-3">
					<Link
						href="/editor"
						className="text-sm font-semibold text-slate-900 hover:text-blue-600"
					>
						← Назад в редактор
					</Link>
					<span className="text-slate-300">/</span>
					<span className="text-sm text-slate-600">Превью: {page.name}</span>
				</div>
				<div className="flex items-center gap-1 rounded-md bg-slate-100 p-1">
					{VIEWPORTS.map(({ value, label, icon: Icon }) => (
						<button
							key={value}
							type="button"
							onClick={() => setViewport(value)}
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
			</header>

			<main className="flex flex-1 justify-center overflow-auto py-6">
				<div
					className="overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm"
					style={{ width, maxWidth: "100%" }}
				>
					<PageRenderer blocks={page.root} viewport={viewport} />
				</div>
			</main>
		</div>
	);
}
