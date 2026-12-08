<script lang="ts">
	import type { DividerProps } from "./types.js"

	let { class: klass, axis = "horizontal", ...rest }: DividerProps = $props()
</script>

<div
	{...rest}
	role="separator"
	aria-orientation={axis}
	class={[
		"border-kui-light-gray-300 dark:border-kui-dark-gray-300 shrink-0",
		axis === "horizontal" ? "w-full border-t" : "h-full border-l",
		klass,
	]}
></div>
