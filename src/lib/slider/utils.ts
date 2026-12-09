const DECIMAL_PLACES_LIMIT = 10

interface SliderRange {
	max: number
	min: number
	step: number
}

function decimalPlaces(value: number): number {
	if (!Number.isFinite(value)) return 0

	const text = `${value}`
	const exponent = text.match(/e-(\d+)/)
	if (exponent) return Math.min(Number(exponent[1]), DECIMAL_PLACES_LIMIT)

	const fraction = text.split(".")[1]
	return Math.min(fraction?.length ?? 0, DECIMAL_PLACES_LIMIT)
}

function resolveRange(min: number, max: number, step: number): SliderRange {
	const safeStep = Number.isFinite(step) && step > 0 ? step : 1
	const safeMin = Number.isFinite(min) ? min : 0
	const candidateMax = Number.isFinite(max) ? max : safeMin + safeStep
	const safeMax = candidateMax > safeMin ? candidateMax : safeMin + safeStep

	return { min: safeMin, max: safeMax, step: safeStep }
}

export function sliderPrecision(min: number, step: number): number {
	return Math.max(decimalPlaces(min), decimalPlaces(step))
}

export function snapSliderValue(
	value: number,
	min: number,
	max: number,
	step: number,
): number {
	const range = resolveRange(min, max, step)
	const candidate = Number.isFinite(value) ? value : range.min
	const bounded = Math.min(range.max, Math.max(range.min, candidate))
	const steps = Math.round((bounded - range.min) / range.step)
	const snapped = range.min + steps * range.step
	const precision = sliderPrecision(range.min, range.step)

	return Number(Math.min(range.max, Math.max(range.min, snapped)).toFixed(precision))
}

export function normalizeSliderValues(
	values: number[] | undefined,
	min: number,
	max: number,
	step: number,
): number[] {
	const source = Array.isArray(values)
		? values.filter(value => Number.isFinite(value)).slice(0, 2)
		: []

	if (source.length === 0) {
		return [snapSliderValue(min, min, max, step)]
	}

	const normalized = source.map(value => snapSliderValue(value, min, max, step))
	if (normalized.length === 2 && normalized[0] > normalized[1]) {
		return [normalized[1], normalized[0]]
	}

	return normalized
}

export function updateSliderValue(
	values: number[],
	index: number,
	value: number,
	min: number,
	max: number,
	step: number,
): number[] {
	const current = normalizeSliderValues(values, min, max, step)
	const next = snapSliderValue(value, min, max, step)

	if (current.length === 1) return [next]
	if (index === 0) return [Math.min(next, current[1]), current[1]]
	return [current[0], Math.max(next, current[0])]
}

export function sameSliderValues(first: number[], second: number[]): boolean {
	return (
		first.length === second.length && first.every((value, index) => value === second[index])
	)
}

export function sliderPercent(value: number, min: number, max: number): number {
	const range = resolveRange(min, max, 1)
	const bounded = Math.min(range.max, Math.max(range.min, value))

	return ((bounded - range.min) / (range.max - range.min)) * 100
}

export function sliderValueFromPercent(
	percent: number,
	min: number,
	max: number,
	step: number,
): number {
	const range = resolveRange(min, max, step)
	const boundedPercent = Math.min(100, Math.max(0, percent))
	const value = range.min + (boundedPercent / 100) * (range.max - range.min)

	return snapSliderValue(value, min, max, step)
}

export function closestSliderIndex(values: number[], value: number): number {
	if (values.length < 2) return 0

	return Math.abs(value - values[0]) <= Math.abs(value - values[1]) ? 0 : 1
}

export function formatSliderValue(value: number, min: number, step: number): string {
	if (!Number.isFinite(value)) return ""

	return value.toFixed(sliderPrecision(min, step))
}
