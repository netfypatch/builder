import clsx, { ClassValue } from "clsx";
import type { Viewport, CommonStyleProps } from "./types";

export function cn(...inputs: ClassValue[]) {
	return clsx(inputs);
}

export const VIEWPORT_WIDTH: Record<Viewport, number> = {
	desktop: 1280,
	tablet: 768,
	mobile: 375,
};

export function styleFromCommon(p: CommonStyleProps): React.CSSProperties {
	const style: React.CSSProperties = {};
	if (p.paddingTop != null) style.paddingTop = p.paddingTop;
	if (p.paddingRight != null) style.paddingRight = p.paddingRight;
	if (p.paddingBottom != null) style.paddingBottom = p.paddingBottom;
	if (p.paddingLeft != null) style.paddingLeft = p.paddingLeft;
	if (p.marginTop != null) style.marginTop = p.marginTop;
	if (p.marginBottom != null) style.marginBottom = p.marginBottom;
	if (p.background) style.background = p.background;
	if (p.color) style.color = p.color;
	if (p.borderRadius != null) style.borderRadius = p.borderRadius;
	return style;
}

export function hiddenAtViewport(p: CommonStyleProps, vp: Viewport): boolean {
	if (vp === "mobile" && p.hideOnMobile) return true;
	if (vp === "tablet" && p.hideOnTablet) return true;
	if (vp === "desktop" && p.hideOnDesktop) return true;
	return false;
}
