"use client";

import React from "react";
import { Block, Viewport } from "@/lib/types";
import { hiddenAtViewport, styleFromCommon } from "@/lib/utils";

interface RenderOptions {
	viewport: Viewport;
	editing?: boolean;
	renderChild?: (child: Block) => React.ReactNode;
}

export function renderBlockContent(block: Block, opts: RenderOptions): React.ReactNode {
	if (hiddenAtViewport(block.props, opts.viewport)) {
		if (!opts.editing) return null;
	}

	const renderChild = opts.renderChild ?? ((c) => renderBlockContent(c, opts));

	switch (block.type) {
		case "section": {
			const p = block.props as Block<"section">["props"];
			const outer = styleFromCommon(p);
			const innerStyle: React.CSSProperties = {
				maxWidth: p.fullWidth ? undefined : p.maxWidth ?? 1200,
				margin: p.fullWidth ? undefined : "0 auto",
				minHeight: p.minHeight,
			};
			return (
				<section style={outer}>
					<div style={innerStyle}>
						{block.children?.map(renderChild)}
					</div>
				</section>
			);
		}

		case "container": {
			const p = block.props as Block<"container">["props"];
			const justifyMap: Record<string, string> = {
				start: "flex-start",
				center: "center",
				end: "flex-end",
				between: "space-between",
				around: "space-around",
			};
			const alignMap: Record<string, string> = {
				start: "flex-start",
				center: "center",
				end: "flex-end",
				stretch: "stretch",
			};
			const style: React.CSSProperties = {
				...styleFromCommon(p),
				display: "flex",
				flexDirection: p.direction ?? "column",
				gap: p.gap ?? 16,
				alignItems: alignMap[p.align ?? "stretch"],
				justifyContent: justifyMap[p.justify ?? "start"],
				flexWrap: p.wrap ? "wrap" : "nowrap",
			};
			return <div style={style}>{block.children?.map(renderChild)}</div>;
		}

		case "columns": {
			const p = block.props as Block<"columns">["props"];
			const count = Math.max(1, Math.min(p.count ?? 2, 6));
			const cols = opts.viewport === "mobile" ? 1 : opts.viewport === "tablet" ? Math.min(count, 2) : count;
			const style: React.CSSProperties = {
				...styleFromCommon(p),
				display: "grid",
				gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
				gap: p.gap ?? 24,
			};
			return <div style={style}>{block.children?.map(renderChild)}</div>;
		}

		case "heading": {
			const p = block.props as Block<"heading">["props"];
			const Tag = (`h${p.level}` as unknown) as keyof JSX.IntrinsicElements;
			const sizeDefaults: Record<number, number> = { 1: 48, 2: 36, 3: 28, 4: 22, 5: 18, 6: 16 };
			const style: React.CSSProperties = {
				...styleFromCommon(p),
				textAlign: p.align ?? "left",
				fontSize: p.fontSize ?? sizeDefaults[p.level],
				fontWeight: p.fontWeight ?? 700,
				lineHeight: 1.2,
			};
			return <Tag style={style}>{p.text}</Tag>;
		}

		case "text": {
			const p = block.props as Block<"text">["props"];
			const style: React.CSSProperties = {
				...styleFromCommon(p),
				textAlign: p.align ?? "left",
				fontSize: p.fontSize ?? 16,
				lineHeight: p.lineHeight ?? 1.6,
				whiteSpace: "pre-wrap",
			};
			return <p style={style}>{p.text}</p>;
		}

		case "button": {
			const p = block.props as Block<"button">["props"];
			const variantClasses: Record<string, string> = {
				primary: "bg-slate-900 text-white hover:bg-slate-800",
				secondary: "bg-slate-200 text-slate-900 hover:bg-slate-300",
				outline: "border border-slate-900 text-slate-900 hover:bg-slate-100",
				ghost: "text-slate-900 hover:bg-slate-100",
			};
			const sizeClasses: Record<string, string> = {
				sm: "px-3 py-1.5 text-sm",
				md: "px-5 py-2.5 text-base",
				lg: "px-7 py-3.5 text-lg",
			};
			const wrap: React.CSSProperties = {
				...styleFromCommon(p),
				display: "flex",
				justifyContent:
					p.align === "center" ? "center" : p.align === "right" ? "flex-end" : "flex-start",
			};
			const classes =
				"inline-flex items-center justify-center rounded-md font-medium transition-colors " +
				(variantClasses[p.variant ?? "primary"] ?? "") +
				" " +
				(sizeClasses[p.size ?? "md"] ?? "");
			return (
				<div style={wrap}>
					<a
						href={p.href || "#"}
						className={classes}
						onClick={(e) => {
							if (opts.editing) e.preventDefault();
						}}
					>
						{p.label}
					</a>
				</div>
			);
		}

		case "image": {
			const p = block.props as Block<"image">["props"];
			const style: React.CSSProperties = {
				...styleFromCommon(p),
				width: p.width ? p.width : "100%",
				height: p.height,
				objectFit: p.objectFit ?? "cover",
				display: "block",
			};
			/* eslint-disable-next-line @next/next/no-img-element */
			return <img src={p.src} alt={p.alt ?? ""} style={style} />;
		}

		case "spacer": {
			const p = block.props as Block<"spacer">["props"];
			return <div style={{ ...styleFromCommon(p), height: p.height ?? 32 }} />;
		}

		case "divider": {
			const p = block.props as Block<"divider">["props"];
			const style: React.CSSProperties = {
				...styleFromCommon(p),
				borderTopWidth: p.thickness ?? 1,
				borderTopStyle: "solid",
				borderTopColor: p.dividerColor ?? "#e5e7eb",
				width: "100%",
			};
			return <hr style={style} />;
		}

		default:
			return null;
	}
}

export function PageRenderer({
	blocks,
	viewport,
}: {
	blocks: Block[];
	viewport: Viewport;
}) {
	return (
		<>
			{blocks.map((block) => (
				<React.Fragment key={block.id}>
					{renderBlockContent(block, { viewport })}
				</React.Fragment>
			))}
		</>
	);
}
