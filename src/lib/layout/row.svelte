<script lang="ts">
	import type { LayoutProps, LayoutAlign, LayoutGap, LayoutJustify } from "./types.js"

	let {
		class: klass,
		gap = "medium",
		align = "stretch",
		justify = "start",
		children,
		...rest
	}: LayoutProps = $props()

	const gapClasses: Record<LayoutGap, string> = {
		none: "gap-0",
		small: "gap-2",
		medium: "gap-3",
		large: "gap-4",
	}

	const alignClasses: Record<LayoutAlign, string> = {
		start: "items-start",
		center: "items-center",
		end: "items-end",
		stretch: "items-stretch",
	}

	const justifyClasses: Record<LayoutJustify, string> = {
		start: "justify-start",
		center: "justify-center",
		end: "justify-end",
		"space-between": "justify-between",
		"space-around": "justify-around",
		"space-evenly": "justify-evenly",
	}
</script>

<div
	{...rest}
	class={[
		"flex w-full flex-row",
		gapClasses[gap],
		alignClasses[align],
		justifyClasses[justify],
		klass,
	]}
>
	{#if children}
		{@render children()}
	{/if}
</div>
