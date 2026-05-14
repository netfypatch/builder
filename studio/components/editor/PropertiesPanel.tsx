"use client";

import { Block, BlockMap, BlockType } from "@/lib/types";
import { useEditorStore, editorSelectors } from "@/lib/store";
import {
	ColorInput,
	Field,
	NumberInput,
	Section,
	SelectInput,
	TextArea,
	TextInput,
	ToggleInput,
} from "./PropertyInputs";

function useUpdate<T extends BlockType>(id: string) {
	const updateProps = useEditorStore((s) => s.updateProps);
	return (patch: Partial<BlockMap[T]>) => updateProps<T>(id, patch);
}

function CommonStyleFields({ block }: { block: Block }) {
	const update = useUpdate(block.id);
	const p = block.props;
	return (
		<>
			<Section title="Отступы">
				<div className="grid grid-cols-2 gap-2">
					<Field label="Сверху">
						<NumberInput value={p.paddingTop} onChange={(v) => update({ paddingTop: v })} suffix="px" />
					</Field>
					<Field label="Справа">
						<NumberInput value={p.paddingRight} onChange={(v) => update({ paddingRight: v })} suffix="px" />
					</Field>
					<Field label="Снизу">
						<NumberInput value={p.paddingBottom} onChange={(v) => update({ paddingBottom: v })} suffix="px" />
					</Field>
					<Field label="Слева">
						<NumberInput value={p.paddingLeft} onChange={(v) => update({ paddingLeft: v })} suffix="px" />
					</Field>
				</div>
			</Section>
			<Section title="Внешний отступ" defaultOpen={false}>
				<div className="grid grid-cols-2 gap-2">
					<Field label="Сверху">
						<NumberInput value={p.marginTop} onChange={(v) => update({ marginTop: v })} suffix="px" />
					</Field>
					<Field label="Снизу">
						<NumberInput value={p.marginBottom} onChange={(v) => update({ marginBottom: v })} suffix="px" />
					</Field>
				</div>
			</Section>
			<Section title="Оформление" defaultOpen={false}>
				<Field label="Фон">
					<ColorInput value={p.background} onChange={(v) => update({ background: v })} />
				</Field>
				<Field label="Цвет текста">
					<ColorInput value={p.color} onChange={(v) => update({ color: v })} />
				</Field>
				<Field label="Скругление">
					<NumberInput value={p.borderRadius} onChange={(v) => update({ borderRadius: v })} suffix="px" />
				</Field>
			</Section>
			<Section title="Видимость" defaultOpen={false}>
				<div className="flex flex-col gap-1.5">
					<ToggleInput value={p.hideOnDesktop} onChange={(v) => update({ hideOnDesktop: v })} label="Скрыть на desktop" />
					<ToggleInput value={p.hideOnTablet} onChange={(v) => update({ hideOnTablet: v })} label="Скрыть на tablet" />
					<ToggleInput value={p.hideOnMobile} onChange={(v) => update({ hideOnMobile: v })} label="Скрыть на mobile" />
				</div>
			</Section>
		</>
	);
}

function SectionFields({ block }: { block: Block<"section"> }) {
	const update = useUpdate<"section">(block.id);
	const p = block.props;
	return (
		<Section title="Секция">
			<ToggleInput
				value={p.fullWidth}
				onChange={(v) => update({ fullWidth: v })}
				label="На всю ширину"
			/>
			<Field label="Макс. ширина">
				<NumberInput value={p.maxWidth} onChange={(v) => update({ maxWidth: v })} suffix="px" />
			</Field>
			<Field label="Мин. высота">
				<NumberInput value={p.minHeight} onChange={(v) => update({ minHeight: v })} suffix="px" />
			</Field>
		</Section>
	);
}

function ContainerFields({ block }: { block: Block<"container"> }) {
	const update = useUpdate<"container">(block.id);
	const p = block.props;
	return (
		<Section title="Контейнер">
			<Field label="Направление">
				<SelectInput<"row" | "column">
					value={p.direction}
					onChange={(v) => update({ direction: v })}
					options={[
						{ value: "column", label: "Вертикально" },
						{ value: "row", label: "Горизонтально" },
					]}
				/>
			</Field>
			<Field label="Промежуток">
				<NumberInput value={p.gap} onChange={(v) => update({ gap: v })} suffix="px" />
			</Field>
			<Field label="Выравнивание">
				<SelectInput
					value={p.align}
					onChange={(v) => update({ align: v })}
					options={[
						{ value: "start", label: "В начале" },
						{ value: "center", label: "По центру" },
						{ value: "end", label: "В конце" },
						{ value: "stretch", label: "Растянуть" },
					]}
				/>
			</Field>
			<Field label="Распределение">
				<SelectInput
					value={p.justify}
					onChange={(v) => update({ justify: v })}
					options={[
						{ value: "start", label: "В начале" },
						{ value: "center", label: "По центру" },
						{ value: "end", label: "В конце" },
						{ value: "between", label: "Между" },
						{ value: "around", label: "Вокруг" },
					]}
				/>
			</Field>
		</Section>
	);
}

function ColumnsFields({ block }: { block: Block<"columns"> }) {
	const update = useUpdate<"columns">(block.id);
	const p = block.props;
	return (
		<Section title="Колонки">
			<Field label="Количество">
				<NumberInput value={p.count} onChange={(v) => update({ count: v })} min={1} max={6} />
			</Field>
			<Field label="Промежуток">
				<NumberInput value={p.gap} onChange={(v) => update({ gap: v })} suffix="px" />
			</Field>
		</Section>
	);
}

function HeadingFields({ block }: { block: Block<"heading"> }) {
	const update = useUpdate<"heading">(block.id);
	const p = block.props;
	return (
		<Section title="Заголовок">
			<Field label="Текст">
				<TextArea value={p.text} onChange={(v) => update({ text: v })} rows={2} />
			</Field>
			<Field label="Уровень">
				<SelectInput<1 | 2 | 3 | 4 | 5 | 6>
					value={p.level}
					onChange={(v) => update({ level: v })}
					options={[1, 2, 3, 4, 5, 6].map((n) => ({ value: n as 1, label: `H${n}` }))}
				/>
			</Field>
			<Field label="Выравнивание">
				<SelectInput
					value={p.align}
					onChange={(v) => update({ align: v })}
					options={[
						{ value: "left", label: "Слева" },
						{ value: "center", label: "По центру" },
						{ value: "right", label: "Справа" },
					]}
				/>
			</Field>
			<Field label="Размер шрифта">
				<NumberInput value={p.fontSize} onChange={(v) => update({ fontSize: v })} suffix="px" />
			</Field>
			<Field label="Жирность">
				<NumberInput value={p.fontWeight} onChange={(v) => update({ fontWeight: v })} min={100} max={900} step={100} />
			</Field>
		</Section>
	);
}

function TextFields({ block }: { block: Block<"text"> }) {
	const update = useUpdate<"text">(block.id);
	const p = block.props;
	return (
		<Section title="Текст">
			<Field label="Содержимое">
				<TextArea value={p.text} onChange={(v) => update({ text: v })} rows={5} />
			</Field>
			<Field label="Выравнивание">
				<SelectInput
					value={p.align}
					onChange={(v) => update({ align: v })}
					options={[
						{ value: "left", label: "Слева" },
						{ value: "center", label: "По центру" },
						{ value: "right", label: "Справа" },
					]}
				/>
			</Field>
			<Field label="Размер">
				<NumberInput value={p.fontSize} onChange={(v) => update({ fontSize: v })} suffix="px" />
			</Field>
			<Field label="Высота строки">
				<NumberInput value={p.lineHeight} onChange={(v) => update({ lineHeight: v })} step={0.1} />
			</Field>
		</Section>
	);
}

function ButtonFields({ block }: { block: Block<"button"> }) {
	const update = useUpdate<"button">(block.id);
	const p = block.props;
	return (
		<Section title="Кнопка">
			<Field label="Подпись">
				<TextInput value={p.label} onChange={(v) => update({ label: v })} />
			</Field>
			<Field label="Ссылка">
				<TextInput value={p.href} onChange={(v) => update({ href: v })} placeholder="https://" />
			</Field>
			<Field label="Стиль">
				<SelectInput
					value={p.variant}
					onChange={(v) => update({ variant: v })}
					options={[
						{ value: "primary", label: "Основная" },
						{ value: "secondary", label: "Вторичная" },
						{ value: "outline", label: "Контур" },
						{ value: "ghost", label: "Прозрачная" },
					]}
				/>
			</Field>
			<Field label="Размер">
				<SelectInput
					value={p.size}
					onChange={(v) => update({ size: v })}
					options={[
						{ value: "sm", label: "Маленькая" },
						{ value: "md", label: "Средняя" },
						{ value: "lg", label: "Большая" },
					]}
				/>
			</Field>
			<Field label="Выравнивание">
				<SelectInput
					value={p.align}
					onChange={(v) => update({ align: v })}
					options={[
						{ value: "left", label: "Слева" },
						{ value: "center", label: "По центру" },
						{ value: "right", label: "Справа" },
					]}
				/>
			</Field>
		</Section>
	);
}

function ImageFields({ block }: { block: Block<"image"> }) {
	const update = useUpdate<"image">(block.id);
	const p = block.props;
	return (
		<Section title="Изображение">
			<Field label="URL">
				<TextInput value={p.src} onChange={(v) => update({ src: v })} placeholder="https://..." />
			</Field>
			<Field label="Описание (alt)">
				<TextInput value={p.alt} onChange={(v) => update({ alt: v })} />
			</Field>
			<div className="grid grid-cols-2 gap-2">
				<Field label="Ширина">
					<NumberInput value={p.width} onChange={(v) => update({ width: v })} suffix="px" />
				</Field>
				<Field label="Высота">
					<NumberInput value={p.height} onChange={(v) => update({ height: v })} suffix="px" />
				</Field>
			</div>
			<Field label="Заполнение">
				<SelectInput
					value={p.objectFit}
					onChange={(v) => update({ objectFit: v })}
					options={[
						{ value: "cover", label: "Cover" },
						{ value: "contain", label: "Contain" },
						{ value: "fill", label: "Fill" },
						{ value: "none", label: "None" },
					]}
				/>
			</Field>
		</Section>
	);
}

function SpacerFields({ block }: { block: Block<"spacer"> }) {
	const update = useUpdate<"spacer">(block.id);
	const p = block.props;
	return (
		<Section title="Разделитель (пробел)">
			<Field label="Высота">
				<NumberInput value={p.height} onChange={(v) => update({ height: v })} suffix="px" />
			</Field>
		</Section>
	);
}

function DividerFields({ block }: { block: Block<"divider"> }) {
	const update = useUpdate<"divider">(block.id);
	const p = block.props;
	return (
		<Section title="Линия">
			<Field label="Толщина">
				<NumberInput value={p.thickness} onChange={(v) => update({ thickness: v })} suffix="px" />
			</Field>
			<Field label="Цвет">
				<ColorInput value={p.dividerColor} onChange={(v) => update({ dividerColor: v })} />
			</Field>
		</Section>
	);
}

function BlockSpecificFields({ block }: { block: Block }) {
	switch (block.type) {
		case "section":
			return <SectionFields block={block as Block<"section">} />;
		case "container":
			return <ContainerFields block={block as Block<"container">} />;
		case "columns":
			return <ColumnsFields block={block as Block<"columns">} />;
		case "heading":
			return <HeadingFields block={block as Block<"heading">} />;
		case "text":
			return <TextFields block={block as Block<"text">} />;
		case "button":
			return <ButtonFields block={block as Block<"button">} />;
		case "image":
			return <ImageFields block={block as Block<"image">} />;
		case "spacer":
			return <SpacerFields block={block as Block<"spacer">} />;
		case "divider":
			return <DividerFields block={block as Block<"divider">} />;
		default:
			return null;
	}
}

export function PropertiesPanel() {
	const state = useEditorStore();
	const block = editorSelectors.findBlock(state, state.selectedId);
	return (
		<aside className="flex h-full w-72 shrink-0 flex-col border-l border-slate-200 bg-white">
			<div className="border-b border-slate-200 px-4 py-3">
				<h2 className="text-sm font-semibold text-slate-900">Свойства</h2>
				<p className="text-xs text-slate-500">
					{block ? `Выбран: ${block.type}` : "Выберите блок на холсте"}
				</p>
			</div>
			<div className="flex-1 overflow-y-auto">
				{block ? (
					<>
						<BlockSpecificFields block={block} />
						<CommonStyleFields block={block} />
					</>
				) : (
					<div className="px-4 py-6 text-center text-xs text-slate-400">
						Нет выбранного блока. Кликните на блок на холсте.
					</div>
				)}
			</div>
		</aside>
	);
}
