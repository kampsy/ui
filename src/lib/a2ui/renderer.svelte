<script lang="ts">
	import type { MessageProcessor } from "@a2ui/web_core"
	import { SurfaceReader } from "./signal-reader.js"
	import Surface from "./surface.svelte"

	interface Props {
		processor: MessageProcessor
		surfaceId: string
	}

	let { processor, surfaceId }: Props = $props()
	let surfaceReader = $derived(new SurfaceReader(processor, surfaceId))
	let surface = $derived(surfaceReader.current)
</script>

{#if surface}
	{#key surface}
		<Surface {surface} />
	{/key}
{/if}
