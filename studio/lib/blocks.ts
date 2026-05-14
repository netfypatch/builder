import { nanoid } from "nanoid";
import {
	Block,
	BlockMap,
	BlockType,
	isContainerType,
} from "./types";

export interface BlockDefinition {
	type: BlockType;
	label: string;
	description: string;
	icon: string;
	category: "layout" | "content" | "media" | "interactive";
	createDefaultProps: () => BlockMap[BlockType];
	createDefaultChildren?: () => Block[];
}

export const BLOCK_REGISTRY: Record<BlockType, BlockDefinition> = {
	section: {
		type: "section",
		label: "Section",
		description: "Full-width page section",
		icon: "Square",
		category: "layout",
		createDefaultProps: (): BlockMap["section"] => ({
			fullWidth: false,
			maxWidth: 1200,
			paddingTop: 64,
			paddingBottom: 64,
			paddingLeft: 24,
			paddingRight: 24,
			background: "#ffffff",
		}),
		createDefaultChildren: () => [],
	},
	container: {
		type: "container",
		label: "Container",
		description: "Flex group for child blocks",
		icon: "Box",
		category: "layout",
		createDefaultProps: (): BlockMap["container"] => ({
			direction: "column",
			gap: 16,
			align: "stretch",
			justify: "start",
		}),
		createDefaultChildren: () => [],
	},
	columns: {
		type: "columns",
		label: "Columns",
		description: "Equal-width columns",
		icon: "Columns",
		category: "layout",
		createDefaultProps: (): BlockMap["columns"] => ({
			count: 2,
			gap: 24,
		}),
		createDefaultChildren: () => [
			createBlock("container"),
			createBlock("container"),
		],
	},
	heading: {
		type: "heading",
		label: "Heading",
		description: "Heading text H1-H6",
		icon: "Heading",
		category: "content",
		createDefaultProps: (): BlockMap["heading"] => ({
			text: "Заголовок",
			level: 2,
			align: "left",
			color: "#111827",
			fontWeight: 700,
		}),
	},
	text: {
		type: "text",
		label: "Text",
		description: "Paragraph text",
		icon: "Type",
		category: "content",
		createDefaultProps: (): BlockMap["text"] => ({
			text: "Введите текст. Этот блок поддерживает несколько строк и базовое форматирование.",
			align: "left",
			fontSize: 16,
			lineHeight: 1.6,
			color: "#374151",
		}),
	},
	button: {
		type: "button",
		label: "Button",
		description: "Call-to-action button",
		icon: "MousePointerClick",
		category: "interactive",
		createDefaultProps: (): BlockMap["button"] => ({
			label: "Кнопка",
			href: "#",
			variant: "primary",
			size: "md",
			align: "left",
		}),
	},
	image: {
		type: "image",
		label: "Image",
		description: "Image with optional caption",
		icon: "Image",
		category: "media",
		createDefaultProps: (): BlockMap["image"] => ({
			src: "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1200&q=80",
			alt: "Placeholder",
			objectFit: "cover",
			borderRadius: 8,
		}),
	},
	spacer: {
		type: "spacer",
		label: "Spacer",
		description: "Vertical empty space",
		icon: "MoveVertical",
		category: "layout",
		createDefaultProps: (): BlockMap["spacer"] => ({
			height: 32,
		}),
	},
	divider: {
		type: "divider",
		label: "Divider",
		description: "Horizontal line",
		icon: "Minus",
		category: "layout",
		createDefaultProps: (): BlockMap["divider"] => ({
			thickness: 1,
			dividerColor: "#e5e7eb",
			marginTop: 16,
			marginBottom: 16,
		}),
	},
};

export const BLOCK_LIST: BlockDefinition[] = Object.values(BLOCK_REGISTRY);

export function createBlock<T extends BlockType>(type: T): Block<T> {
	const def = BLOCK_REGISTRY[type];
	const block: Block<T> = {
		id: nanoid(8),
		type,
		props: def.createDefaultProps() as BlockMap[T],
	};
	if (isContainerType(type)) {
		block.children = def.createDefaultChildren
			? def.createDefaultChildren()
			: [];
	}
	return block;
}

export function createStarterPage(): Block[] {
	const hero = createBlock("section");
	hero.props = {
		...hero.props,
		paddingTop: 96,
		paddingBottom: 96,
		background: "#0f172a",
	};
	const heroHeading = createBlock("heading");
	heroHeading.props = {
		...heroHeading.props,
		text: "Создавайте сайты без кода",
		level: 1,
		align: "center",
		color: "#ffffff",
		fontSize: 56,
		fontWeight: 800,
	};
	const heroText = createBlock("text");
	heroText.props = {
		...heroText.props,
		text: "Перетаскивайте блоки слева, настраивайте справа. Превью адаптивно — desktop, tablet, mobile.",
		align: "center",
		color: "#cbd5e1",
		fontSize: 18,
	};
	const heroSpacer = createBlock("spacer");
	heroSpacer.props = { ...heroSpacer.props, height: 24 };
	const heroButton = createBlock("button");
	heroButton.props = {
		...heroButton.props,
		label: "Начать",
		align: "center",
	};
	hero.children = [heroHeading, heroText, heroSpacer, heroButton];

	return [hero];
}
