import type { ClassValue, HTMLAttributes } from "svelte/elements"

export type SliderStep = number | "any"

export interface SliderProps extends Omit<
	HTMLAttributes<HTMLDivElement>,
	"class" | "children" | "onchange"
> {
	class?: ClassValue
	disabled?: boolean
	"aria-description"?: string
	label?: string
	max?: number
	min?: number
	onValueChange?: (value: number[]) => void
	onValueCommitted?: (value: number[]) => void
	showEndInput?: boolean
	showStartInput?: boolean
	step?: SliderStep
	value?: number[]
}
