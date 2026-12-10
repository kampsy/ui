import type { ClassValue, HTMLImgAttributes } from "svelte/elements"

export type ImageSize = "icon" | "avatar" | "small" | "medium" | "large" | "header"
export type ImageFit = "contain" | "cover" | "fill" | "none" | "scale-down"

export interface ImageProps extends Omit<HTMLImgAttributes, "alt" | "class" | "src"> {
	"aria-description"?: string
	alt: string
	class?: ClassValue
	fit?: ImageFit
	size?: ImageSize
	src: string
}
