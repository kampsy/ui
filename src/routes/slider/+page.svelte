<script lang="ts">
	import Aside from "$lib/../docs/ui/aside.svelte"
	import Row from "$lib/../docs/ui/row.svelte"
	import Shell from "$lib/../docs/ui/shell.svelte"
	import { asideData } from "$lib/../docs/utils/data.js"
	import CollapseCode from "$lib/collapse/collapseCode.svelte"
	import type { Snippet } from "svelte"
	import Pagination from "$lib/pagination/pagination.svelte"
	import { Slider } from "$lib/index.js"
	import {
		sliderCommit,
		sliderDefault,
		sliderDisabled,
		sliderLabel,
		sliderRangeInputs,
	} from "../../docs/data/slider.js"
	import LinkH2 from "$lib/../docs/ui/linkH2.svelte"

	let value = $state([50])
	let commitValue = $state([50])
	let labelValue = $state([40])
	let rangeValue = $state([50, 75])
	let disabledRangeValue = $state([50, 75])
	let committedValue = $state(50)
</script>

<svelte:head>
	<title>Slider</title>
</svelte:head>

{#snippet slider()}
	<Row>
		<h1
			class="text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 mb-3 text-[24px] leading-8 font-semibold tracking-[-0.96px] first-letter:capitalize lg:text-[40px] lg:leading-12 lg:tracking-[-2.4px]"
		>
			Slider
		</h1>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 text-[16px] leading-6 font-normal tracking-normal first-letter:capitalize lg:text-[20px] lg:leading-7.5 lg:tracking-[-0.33px]"
		>
			Input to select a value from a given range.
		</p>
	</Row>
{/snippet}

{#snippet demoAndCode(demo: Snippet, code: string)}
	<div
		class="bg-kui-light-bg dark:bg-kui-dark-bg border-kui-light-gray-200 dark:border-kui-dark-gray-400 overflow-hidden rounded-xl border"
	>
		<div class="w-full p-4 lg:p-6">
			<div class="flex w-full flex-col items-start gap-4">
				{@render demo()}
			</div>
		</div>
		<CollapseCode {code} />
	</div>
{/snippet}

{#snippet defaultSlider()}
	<Row>
		<LinkH2 href="/slider#default" aria-label="default">default</LinkH2>
		<div class="mt-4 xl:mt-7">
			{#snippet demo()}
				<div class="w-full max-w-md">
					<Slider bind:value />
				</div>
			{/snippet}
			{@render demoAndCode(demo, sliderDefault)}
		</div>
	</Row>
{/snippet}

{#snippet withLabel()}
	<Row>
		<LinkH2 href="/slider#with-label" aria-label="with label">with label</LinkH2>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal first-letter:capitalize xl:mt-4"
		>
			Label the value the number represents, not just the control. The current value is shown
			next to the label in tabular numbers.
		</p>
		<div class="mt-4 xl:mt-7">
			{#snippet demo()}
				<div class="w-full max-w-md">
					<Slider label="Volume" bind:value={labelValue} />
				</div>
			{/snippet}
			{@render demoAndCode(demo, sliderLabel)}
		</div>
	</Row>
{/snippet}

{#snippet withInputs()}
	<Row>
		<LinkH2 href="/slider#range-with-inputs" aria-label="range with inputs"
			>range with inputs</LinkH2
		>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal first-letter:capitalize xl:mt-4"
		>
			Pair a range with numeric inputs for exact values. The inputs clamp to the other thumb so
			the range can’t invert.
		</p>
		<div class="mt-4 xl:mt-7">
			{#snippet demo()}
				<div class="w-full max-w-md">
					<Slider bind:value={rangeValue} showStartInput showEndInput />
				</div>
			{/snippet}
			{@render demoAndCode(demo, sliderRangeInputs)}
		</div>
	</Row>
{/snippet}

{#snippet disabled()}
	<Row>
		<LinkH2 href="/slider#disabled" aria-label="disabled">disabled</LinkH2>
		<div class="mt-4 xl:mt-7">
			{#snippet demo()}
				<div class="w-full max-w-md">
					<Slider bind:value={disabledRangeValue} disabled showStartInput showEndInput />
				</div>
			{/snippet}
			{@render demoAndCode(demo, sliderDisabled)}
		</div>
	</Row>
{/snippet}

{#snippet commitOnRelease()}
	<Row>
		<LinkH2 href="/slider#commit-on-release" aria-label="commit on release"
			>commit on release</LinkH2
		>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal first-letter:capitalize xl:mt-4"
		>
			Use <code
				class="text-kui-light-gray-900 bg-kui-light-gray-100 dark:bg-kui-dark-gray-100 dark:text-kui-dark-gray-900 border-kui-light-gray-200 dark:border-kui-dark-gray-400 rounded-md border px-2 py-[3.6px] text-xs"
				>onValueCommitted</code
			>
			to update or persist only when the user releases the thumb.
		</p>
		<div class="mt-4 xl:mt-7">
			{#snippet demo()}
				<div class="w-full max-w-md">
					<Slider
						bind:value={commitValue}
						label="Drag then release"
						onValueChange={next => (commitValue = next)}
						onValueCommitted={next => (committedValue = next[0] ?? 50)}
					/>
					<p
						class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-sm"
						data-testid="slider-committed"
					>
						Last committed: {committedValue}
					</p>
				</div>
			{/snippet}
			{@render demoAndCode(demo, sliderCommit)}
		</div>
	</Row>
{/snippet}

{#snippet roundedCode(rct: string)}
	<code
		class="text-kui-light-gray-900 bg-kui-light-gray-100 dark:bg-kui-dark-gray-100 dark:text-kui-dark-gray-900 border-kui-light-gray-200 dark:border-kui-dark-gray-400 rounded-md border px-2 py-[3.6px] text-xs"
	>
		{rct}
	</code>
{/snippet}

{#snippet bestPractices()}
	<Row>
		<LinkH2 href="/slider#best-practices" aria-label="best practices">best practices</LinkH2>
		<div class="mt-4">
			<h3
				class="text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 mb-2 text-[16px] leading-6 font-semibold tracking-[-0.16px]"
			>
				When to use
			</h3>
			<ul class="mt-2 list-disc">
				<li
					class="[&_strong]:text-kui-light-gray-1000 text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 ml-8 py-0.5 leading-6 [&_strong]:font-normal"
				>
					Use a slider for ranged numeric input where shape and proximity matter more than
					precision: bandwidth caps, opacity, audio volume, color channels.
				</li>
				<li
					class="[&_strong]:text-kui-light-gray-1000 text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 ml-8 py-0.5 leading-6 [&_strong]:font-normal"
				>
					For exact values like a port number or memory limit, pair the slider with a numeric
					<a href="/input" class="underline">Input</a>; keyboard users default to typing.
				</li>
				<li
					class="[&_strong]:text-kui-light-gray-1000 text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 ml-8 py-0.5 leading-6 [&_strong]:font-normal"
				>
					Avoid sliders for more than a handful of discrete options. Use
					<a href="/radio" class="underline">Radio</a>,
					<a href="/choicebox" class="underline">Choicebox</a>, or
					<a href="/select" class="underline">Select</a> when the choices have names.
				</li>
			</ul>

			<h3
				class="text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 mt-6 mb-2 text-[16px] leading-6 font-semibold tracking-[-0.16px]"
			>
				Behavior
			</h3>
			<ul class="mt-2 list-disc">
				<li
					class="[&_strong]:text-kui-light-gray-1000 text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 ml-8 py-0.5 leading-6 [&_strong]:font-normal"
				>
					Snap to a sensible step ({@render roundedCode("1")}, {@render roundedCode("5")}, {@render roundedCode(
						"10%",
					)}) so dragging never produces values like
					{@render roundedCode("47.83291")}. Clamp {@render roundedCode("min")} and
					{@render roundedCode("max")} to real product limits.
				</li>
				<li
					class="[&_strong]:text-kui-light-gray-1000 text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 ml-8 py-0.5 leading-6 [&_strong]:font-normal"
				>
					Range thumbs can’t cross. Moving the start thumb past the end, or the end thumb
					before the start, stops at the other thumb.
				</li>
				<li
					class="[&_strong]:text-kui-light-gray-1000 text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 ml-8 py-0.5 leading-6 [&_strong]:font-normal"
				>
					Give the slider an accessible name through {@render roundedCode("label")} or {@render roundedCode(
						"aria-label",
					)}, and let the native arrow-key, Page Up/Down, Home/End behavior do the keyboard
					work. Don’t intercept those keys.
				</li>
			</ul>

			<h3
				class="text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 mt-6 mb-2 text-[16px] leading-6 font-semibold tracking-[-0.16px]"
			>
				Content
			</h3>
			<ul class="mt-2 list-disc">
				<li
					class="[&_strong]:text-kui-light-gray-1000 text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 ml-8 py-0.5 leading-6 [&_strong]:font-normal"
				>
					Always render the live value next to the track in tabular numbers, and label what the
					number represents ({@render roundedCode("Sample Rate · 44 kHz")}). The track alone is
					not self-describing.
				</li>
				<li
					class="[&_strong]:text-kui-light-gray-1000 text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 ml-8 py-0.5 leading-6 [&_strong]:font-normal"
				>
					Threshold colors (warning, error tints past a limit) should match the same numeric
					breakpoint surfaced elsewhere in the UI; don’t invent a slider-only threshold.
				</li>
			</ul>
		</div>
	</Row>
{/snippet}

{#snippet prevAndNext()}
	<Row bottomLine={false}>
		<Pagination
			previous={{ title: "skeleton", href: "/skeleton" }}
			next={{ title: "spinner", href: "/spinner" }}
		/>
	</Row>
{/snippet}

{#snippet cont()}
	{@render slider()}
	{@render defaultSlider()}
	{@render withLabel()}
	{@render withInputs()}
	{@render disabled()}
	{@render commitOnRelease()}
	{@render bestPractices()}
	{@render prevAndNext()}
{/snippet}

{#snippet aside()}
	<Aside asideDataList={asideData} />
{/snippet}

<Shell asideSlot={aside} contSlot={cont} />
