<script lang="ts">
	import Input from "$lib/input/input.svelte"
	import type { SliderProps } from "./types.js"
	import {
		closestSliderIndex,
		formatSliderValue,
		normalizeSliderValues,
		sameSliderValues,
		sliderPercent,
		sliderValueFromPercent,
		updateSliderValue,
	} from "./utils.js"

	let {
		class: klass,
		disabled = false,
		label = undefined,
		max = 100,
		min = 0,
		step = 1,
		value = $bindable([0]),
		showEndInput = false,
		showStartInput = false,
		onValueChange = undefined,
		onValueCommitted = undefined,
		"aria-label": ariaLabel = undefined,
		"aria-description": ariaDescription = undefined,
		...rest
	}: SliderProps = $props()

	const baseId = $props.id()
	let activeThumb = $state(0)
	let dragIndex = $state<number | null>(null)

	let values = $derived(normalizeSliderValues(value, min, max, step))
	let isRange = $derived(values.length > 1)
	let startValue = $derived(values[0] ?? min)
	let endValue = $derived(values[values.length - 1] ?? min)
	let startPercent = $derived(sliderPercent(startValue, min, max))
	let endPercent = $derived(sliderPercent(endValue, min, max))
	let fillStart = $derived(isRange ? startPercent : 0)
	let fillEnd = $derived(isRange ? endPercent : startPercent)

	let showStartField = $derived(
		isRange ? showStartInput : (showStartInput || showEndInput) && showStartInput,
	)
	let showEndField = $derived(
		isRange ? showEndInput : (showStartInput || showEndInput) && !showStartInput,
	)

	let valueLabel = $derived(
		isRange
			? `${formatSliderValue(startValue, min, step)} – ${formatSliderValue(endValue, min, step)}`
			: formatSliderValue(startValue, min, step),
	)

	function applyValue(index: number, nextValue: number) {
		if (!Number.isFinite(nextValue)) return

		const next = updateSliderValue(values, index, nextValue, min, max, step)
		if (sameSliderValues(next, values)) return

		value = next
		onValueChange?.([...next])
	}

	function commitValue() {
		onValueCommitted?.([...values])
	}

	function trackValue(event: PointerEvent, element: HTMLElement): number {
		const rect = element.getBoundingClientRect()
		if (rect.width === 0) return startValue

		return sliderValueFromPercent(
			((event.clientX - rect.left) / rect.width) * 100,
			min,
			max,
			step,
		)
	}

	function handleTrackPointerDown(event: PointerEvent & { currentTarget: HTMLDivElement }) {
		if (disabled) return

		event.preventDefault()
		const nextValue = trackValue(event, event.currentTarget)
		const index = isRange ? closestSliderIndex(values, nextValue) : 0

		activeThumb = index
		dragIndex = index
		event.currentTarget.setPointerCapture(event.pointerId)
		applyValue(index, nextValue)
	}

	function handleTrackPointerMove(event: PointerEvent & { currentTarget: HTMLDivElement }) {
		if (dragIndex === null || disabled) return

		applyValue(dragIndex, trackValue(event, event.currentTarget))
	}

	function handleTrackPointerUp() {
		if (dragIndex === null) return

		dragIndex = null
		commitValue()
	}

	function rangeLabel(side: "start" | "end"): string {
		const base = label || ariaLabel
		if (base) {
			return isRange ? `${base} ${side === "start" ? "minimum" : "maximum"}` : base
		}

		return side === "start" ? "Minimum value" : "Maximum value"
	}

	function singleLabel(): string {
		return label || ariaLabel || "Value"
	}

	function inputValue(side: "start" | "end"): string {
		return formatSliderValue(side === "start" ? startValue : endValue, min, step)
	}

	function inputMin(side: "start" | "end"): number {
		if (!isRange) return min
		return side === "start" ? min : startValue
	}

	function inputMax(side: "start" | "end"): number {
		if (!isRange) return max
		return side === "start" ? endValue : max
	}
</script>

{#snippet numberField(side: "start" | "end")}
	{@const index = isRange && side === "end" ? 1 : 0}
	<Input
		class="w-20 shrink-0"
		size="small"
		type="number"
		min={inputMin(side)}
		max={inputMax(side)}
		{step}
		value={inputValue(side)}
		{disabled}
		aria-label={isRange ? rangeLabel(side) : singleLabel()}
		aria-description={ariaDescription}
		oninput={event => applyValue(index, event.currentTarget.valueAsNumber)}
		onchange={commitValue}
	/>
{/snippet}

<div {...rest} class={["w-full", klass]}>
	{#if label || (!showStartField && !showEndField)}
		<div class="mb-2 flex min-h-5 items-center justify-between gap-3">
			{#if label}
				<span
					id={`${baseId}-label`}
					class="text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 text-sm"
				>
					{label}
				</span>
			{/if}
			{#if !showStartField && !showEndField}
				<output
					class="text-kui-light-gray-700 dark:text-kui-dark-gray-700 ml-auto text-sm tabular-nums"
					aria-live="polite"
					aria-atomic="true"
				>
					{valueLabel}
				</output>
			{/if}
		</div>
	{/if}

	<div class="flex w-full items-center gap-3">
		{#if showStartField}
			{@render numberField("start")}
		{/if}

		<div
			class="relative flex h-8 min-w-0 flex-1 items-center"
			role="group"
			aria-labelledby={label ? `${baseId}-label` : undefined}
		>
			<div
				class={[
					"bg-kui-light-gray-300 dark:bg-kui-dark-gray-300 absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 touch-none rounded-full",
					disabled ? "cursor-not-allowed" : "cursor-pointer",
				]}
				aria-hidden="true"
				onpointerdown={handleTrackPointerDown}
				onpointermove={handleTrackPointerMove}
				onpointerup={handleTrackPointerUp}
				onpointercancel={handleTrackPointerUp}
			></div>
			<div
				class={[
					"pointer-events-none absolute top-1/2 h-1 -translate-y-1/2 rounded-full",
					disabled
						? "bg-kui-light-gray-500 dark:bg-kui-dark-gray-500"
						: "bg-kui-light-gray-1000 dark:bg-kui-dark-gray-1000",
				]}
				style:left="{fillStart}%"
				style:width="{Math.max(0, fillEnd - fillStart)}%"
				aria-hidden="true"
			></div>

			{#if isRange}
				<input
					class="slider-input"
					style:z-index={activeThumb === 0 ? 20 : 10}
					type="range"
					{min}
					{max}
					{step}
					value={startValue}
					{disabled}
					aria-label={rangeLabel("start")}
					{...{ "aria-description": ariaDescription }}
					onfocus={() => (activeThumb = 0)}
					onpointerdown={() => (activeThumb = 0)}
					oninput={event => applyValue(0, event.currentTarget.valueAsNumber)}
					onchange={commitValue}
				/>
				<input
					class="slider-input"
					style:z-index={activeThumb === 1 ? 20 : 10}
					type="range"
					{min}
					{max}
					{step}
					value={endValue}
					{disabled}
					aria-label={rangeLabel("end")}
					{...{ "aria-description": ariaDescription }}
					onfocus={() => (activeThumb = 1)}
					onpointerdown={() => (activeThumb = 1)}
					oninput={event => applyValue(1, event.currentTarget.valueAsNumber)}
					onchange={commitValue}
				/>
			{:else}
				<input
					class="slider-input"
					type="range"
					{min}
					{max}
					{step}
					value={startValue}
					{disabled}
					aria-label={singleLabel()}
					{...{ "aria-description": ariaDescription }}
					onfocus={() => (activeThumb = 0)}
					onpointerdown={() => (activeThumb = 0)}
					oninput={event => applyValue(0, event.currentTarget.valueAsNumber)}
					onchange={commitValue}
				/>
			{/if}
		</div>

		{#if showEndField}
			{@render numberField("end")}
		{/if}
	</div>
</div>

<style>
	.slider-input {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 2rem;
		margin: 0;
		padding: 0;
		appearance: none;
		background: transparent;
		pointer-events: none;
	}

	.slider-input::-webkit-slider-runnable-track {
		height: 0.25rem;
		background: transparent;
	}

	.slider-input::-moz-range-track {
		height: 0.25rem;
		background: transparent;
	}

	.slider-input::-webkit-slider-thumb {
		width: 1rem;
		height: 1rem;
		margin-top: -0.375rem;
		appearance: none;
		border: 1px solid var(--color-kui-light-gray-400);
		border-radius: 9999px;
		background: var(--color-kui-light-bg);
		box-shadow: 0 1px 3px rgb(0 0 0 / 18%);
		cursor: pointer;
		pointer-events: auto;
	}

	.slider-input::-moz-range-thumb {
		width: 1rem;
		height: 1rem;
		border: 1px solid var(--color-kui-light-gray-400);
		border-radius: 9999px;
		background: var(--color-kui-light-bg);
		box-shadow: 0 1px 3px rgb(0 0 0 / 18%);
		cursor: pointer;
		pointer-events: auto;
	}

	.slider-input:focus-visible::-webkit-slider-thumb {
		box-shadow:
			0 0 0 3px var(--color-kui-light-gray-300),
			0 1px 3px rgb(0 0 0 / 18%);
	}

	.slider-input:focus-visible::-moz-range-thumb {
		box-shadow:
			0 0 0 3px var(--color-kui-light-gray-300),
			0 1px 3px rgb(0 0 0 / 18%);
	}

	.slider-input:disabled::-webkit-slider-thumb,
	.slider-input:disabled::-moz-range-thumb {
		cursor: not-allowed;
		opacity: 0.55;
	}

	@media (pointer: coarse) {
		.slider-input::-webkit-slider-thumb {
			width: 1.5rem;
			height: 1.5rem;
			margin-top: -0.625rem;
		}

		.slider-input::-moz-range-thumb {
			width: 1.5rem;
			height: 1.5rem;
		}
	}

	:global(.dark) .slider-input::-webkit-slider-thumb {
		border-color: var(--color-kui-dark-gray-500);
		background: var(--color-kui-dark-bg);
	}

	:global(.dark) .slider-input::-moz-range-thumb {
		border-color: var(--color-kui-dark-gray-500);
		background: var(--color-kui-dark-bg);
	}

	:global(.dark) .slider-input:focus-visible::-webkit-slider-thumb,
	:global(.dark) .slider-input:focus-visible::-moz-range-thumb {
		box-shadow:
			0 0 0 3px var(--color-kui-dark-gray-500),
			0 1px 3px rgb(0 0 0 / 35%);
	}
</style>
