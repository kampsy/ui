<script lang="ts">
	import type { CardProps } from "./types.js"

	let { class: klass, children, ...rest }: CardProps = $props()
</script>

<div
	{...rest}
	class={[
		"border-kui-light-gray-300 bg-kui-light-bg text-kui-light-gray-1000 rounded-xl border p-4",
		"dark:border-kui-dark-gray-300 dark:bg-kui-dark-bg dark:text-kui-dark-gray-1000",
		klass,
	]}
>
	{#if children}
		{@render children()}
	{/if}
</div>
