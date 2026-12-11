<script lang="ts">
	import { onDestroy } from "svelte"
	import { NodeResolver, type SurfaceModel } from "@a2ui/web_core"
	import { SignalReader } from "./signal-reader.js"
	import Node from "./node.svelte"

	interface Props {
		surface: SurfaceModel
	}

	let { surface }: Props = $props()
	let resolver = $derived(new NodeResolver(surface))
	let rootReader = $derived(new SignalReader(resolver.rootNode))
	let root = $derived(rootReader.current)

	onDestroy(() => resolver.dispose())
</script>

<div data-a2ui-surface={surface.id}>
	{#if root}
		{#key root.id}
			<Node node={root} />
		{/key}
	{/if}
</div>
