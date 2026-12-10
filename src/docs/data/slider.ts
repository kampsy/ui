export const sliderDefault = `
<script lang="ts">
	import { Slider } from 'kampsy-ui';

	let value = $state([50]);
</script>

<div class="w-full max-w-md">
	<Slider bind:value />
</div>`

export const sliderLabel = `
<script lang="ts">
	import { Slider } from 'kampsy-ui';

	let value = $state([40]);
</script>

<div class="w-full max-w-md">
	<Slider label="Volume" bind:value />
</div>`

export const sliderRangeInputs = `
<script lang="ts">
	import { Slider } from 'kampsy-ui';

	let value = $state([50, 75]);
</script>

<div class="w-full max-w-md">
	<Slider bind:value showStartInput showEndInput />
</div>`

export const sliderDisabled = `
<script lang="ts">
	import { Slider } from 'kampsy-ui';

	let value = $state([50, 75]);
</script>

<div class="w-full max-w-md">
	<Slider bind:value disabled showStartInput showEndInput />
</div>`

export const sliderCommit = `
<script lang="ts">
	import { Slider } from 'kampsy-ui';

	let value = $state([50]);
	let committed = $state(50);
</script>

<div class="w-full max-w-md">
	<Slider
		bind:value
		label="Drag then release"
		onValueChange={next => (value = next)}
		onValueCommitted={next => (committed = next[0] ?? 50)}
	/>
	<p class="mt-2 text-sm text-kui-light-gray-900 dark:text-kui-dark-gray-900">
		Last committed: {committed}
	</p>
</div>`
