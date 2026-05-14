export type Viewport = "desktop" | "tablet" | "mobile";

export type Align = "left" | "center" | "right";
export type FlexAlign = "start" | "center" | "end" | "stretch";
export type FlexJustify = "start" | "center" | "end" | "between" | "around";
export type FlexDirection = "row" | "column";

export interface CommonStyleProps {
	paddingTop?: number;
	paddingRight?: number;
	paddingBottom?: number;
	paddingLeft?: number;
	marginTop?: number;
	marginBottom?: number;
	background?: string;
	color?: string;
	borderRadius?: number;
	hideOnMobile?: boolean;
	hideOnTablet?: boolean;
	hideOnDesktop?: boolean;
}

export interface SectionProps extends CommonStyleProps {
	fullWidth?: boolean;
	maxWidth?: number;
	minHeight?: number;
}

export interface ContainerProps extends CommonStyleProps {
	direction?: FlexDirection;
	gap?: number;
	align?: FlexAlign;
	justify?: FlexJustify;
	wrap?: boolean;
}

export interface ColumnsProps extends CommonStyleProps {
	count?: number;
	gap?: number;
}

export interface HeadingProps extends CommonStyleProps {
	text: string;
	level: 1 | 2 | 3 | 4 | 5 | 6;
	align?: Align;
	fontSize?: number;
	fontWeight?: number;
}

export interface TextProps extends CommonStyleProps {
	text: string;
	align?: Align;
	fontSize?: number;
	lineHeight?: number;
}

export interface ButtonProps extends CommonStyleProps {
	label: string;
	href?: string;
	variant?: "primary" | "secondary" | "outline" | "ghost";
	size?: "sm" | "md" | "lg";
	align?: Align;
}

export interface ImageProps extends CommonStyleProps {
	src: string;
	alt?: string;
	width?: number;
	height?: number;
	objectFit?: "cover" | "contain" | "fill" | "none";
}

export interface SpacerProps extends CommonStyleProps {
	height: number;
}

export interface DividerProps extends CommonStyleProps {
	thickness?: number;
	dividerColor?: string;
}

export type BlockMap = {
	section: SectionProps;
	container: ContainerProps;
	columns: ColumnsProps;
	heading: HeadingProps;
	text: TextProps;
	button: ButtonProps;
	image: ImageProps;
	spacer: SpacerProps;
	divider: DividerProps;
};

export type BlockType = keyof BlockMap;

export interface Block<T extends BlockType = BlockType> {
	id: string;
	type: T;
	props: BlockMap[T];
	children?: Block[];
}

export interface Page {
	id: string;
	name: string;
	root: Block[];
}

export const CONTAINER_TYPES: ReadonlySet<BlockType> = new Set<BlockType>([
	"section",
	"container",
	"columns",
]);

export function isContainerType(type: BlockType): boolean {
	return CONTAINER_TYPES.has(type);
}
