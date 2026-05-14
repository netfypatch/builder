"use client";

import React from "react";

interface FieldProps {
	label: string;
	children: React.ReactNode;
	hint?: string;
}

export function Field({ label, children, hint }: FieldProps) {
	return (
		<label className="flex flex-col gap-1 text-xs">
			<span className="font-medium text-slate-600">{label}</span>
			{children}
			{hint ? <span className="text-[10px] text-slate-400">{hint}</span> : null}
		</label>
	);
}

export function TextInput({
	value,
	onChange,
	placeholder,
}: {
	value: string | undefined;
	onChange: (v: string) => void;
	placeholder?: string;
}) {
	return (
		<input
			type="text"
			value={value ?? ""}
			onChange={(e) => onChange(e.target.value)}
			placeholder={placeholder}
			className="rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
		/>
	);
}

export function TextArea({
	value,
	onChange,
	rows = 3,
}: {
	value: string | undefined;
	onChange: (v: string) => void;
	rows?: number;
}) {
	return (
		<textarea
			value={value ?? ""}
			rows={rows}
			onChange={(e) => onChange(e.target.value)}
			className="resize-y rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
		/>
	);
}

export function NumberInput({
	value,
	onChange,
	min,
	max,
	step,
	suffix,
}: {
	value: number | undefined;
	onChange: (v: number | undefined) => void;
	min?: number;
	max?: number;
	step?: number;
	suffix?: string;
}) {
	return (
		<div className="flex items-center gap-1">
			<input
				type="number"
				value={value ?? ""}
				min={min}
				max={max}
				step={step ?? 1}
				onChange={(e) => {
					const v = e.target.value;
					onChange(v === "" ? undefined : Number(v));
				}}
				className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
			/>
			{suffix ? <span className="text-xs text-slate-400">{suffix}</span> : null}
		</div>
	);
}

export function ColorInput({
	value,
	onChange,
}: {
	value: string | undefined;
	onChange: (v: string | undefined) => void;
}) {
	return (
		<div className="flex items-center gap-2">
			<input
				type="color"
				value={value ?? "#000000"}
				onChange={(e) => onChange(e.target.value)}
				className="h-7 w-9 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
			/>
			<input
				type="text"
				value={value ?? ""}
				onChange={(e) => onChange(e.target.value || undefined)}
				placeholder="#000000"
				className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
			/>
		</div>
	);
}

export function SelectInput<T extends string | number>({
	value,
	onChange,
	options,
}: {
	value: T | undefined;
	onChange: (v: T) => void;
	options: { value: T; label: string }[];
}) {
	return (
		<select
			value={value as string | number}
			onChange={(e) => {
				const target = e.target.value;
				const opt = options.find((o) => String(o.value) === target);
				if (opt) onChange(opt.value);
			}}
			className="rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
		>
			{options.map((opt) => (
				<option key={String(opt.value)} value={opt.value as string | number}>
					{opt.label}
				</option>
			))}
		</select>
	);
}

export function ToggleInput({
	value,
	onChange,
	label,
}: {
	value: boolean | undefined;
	onChange: (v: boolean) => void;
	label: string;
}) {
	return (
		<label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
			<input
				type="checkbox"
				checked={!!value}
				onChange={(e) => onChange(e.target.checked)}
				className="h-4 w-4 rounded border-slate-300"
			/>
			{label}
		</label>
	);
}

export function Section({
	title,
	children,
	defaultOpen = true,
}: {
	title: string;
	children: React.ReactNode;
	defaultOpen?: boolean;
}) {
	const [open, setOpen] = React.useState(defaultOpen);
	return (
		<div className="border-b border-slate-200">
			<button
				type="button"
				onClick={() => setOpen((o) => !o)}
				className="flex w-full items-center justify-between px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 hover:bg-slate-50"
			>
				{title}
				<span className="text-slate-400">{open ? "−" : "+"}</span>
			</button>
			{open ? <div className="space-y-3 px-4 pb-3">{children}</div> : null}
		</div>
	);
}
