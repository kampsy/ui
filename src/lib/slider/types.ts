import type { ClassValue, HTMLAttributes } from "svelte/elements"

export interface SliderProps extends Omit<
	HTMLAttributes<HTMLDivElement>,
	"class" | "children" | "onchange"
> {
	class?: ClassValue
	disabled?: boolean
	label?: string
	max?: number
	min?: number
	onValueChange?: (value: number[]) => void
	onValueCommitted?: (value: number[]) => void
	showEndInput?: boolean
	showStartInput?: boolean
	step?: number
	value?: number[]
}
