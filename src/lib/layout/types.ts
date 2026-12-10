import type { Snippet } from "svelte"
import type { ClassValue, HTMLAttributes } from "svelte/elements"

export type LayoutGap = "none" | "small" | "medium" | "large"
export type LayoutAlign = "start" | "center" | "end" | "stretch"
export type LayoutJustify =
	| "start"
	| "center"
	| "end"
	| "space-between"
	| "space-around"
	| "space-evenly"

export interface LayoutProps extends Omit<
	HTMLAttributes<HTMLDivElement>,
	"align" | "children" | "class"
> {
	class?: ClassValue
	"aria-description"?: string
	children?: Snippet
	gap?: LayoutGap
	align?: LayoutAlign
	justify?: LayoutJustify
}

export interface ListProps extends Omit<LayoutProps, "align" | "justify"> {
	direction?: "vertical" | "horizontal"
	align?: LayoutAlign
}

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "class"> {
	class?: ClassValue
	"aria-description"?: string
	children?: Snippet
}

export interface DividerProps extends Omit<
	HTMLAttributes<HTMLDivElement>,
	"children" | "class"
> {
	class?: ClassValue
	"aria-description"?: string
	axis?: "horizontal" | "vertical"
}
