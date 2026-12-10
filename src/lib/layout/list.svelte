<script lang="ts">
	import type { LayoutAlign, LayoutGap, ListProps } from "./types.js"

	let {
		class: klass,
		gap = "small",
		align = "stretch",
		direction = "vertical",
		children,
		...rest
	}: ListProps = $props()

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
</script>

<div
	{...rest}
	role="list"
	class={[
		"flex w-full",
		direction === "horizontal" ? "flex-row" : "flex-col",
		gapClasses[gap],
		alignClasses[align],
		klass,
	]}
>
	{#if children}
		{@render children()}
	{/if}
</div>
