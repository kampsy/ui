import { describe, expect, it } from "vitest"
import {
	closestSliderIndex,
	formatSliderValue,
	normalizeSliderValues,
	sameSliderValues,
	sliderPercent,
	sliderValueFromPercent,
	snapSliderValue,
	updateSliderValue,
} from "./utils.js"

describe("snapSliderValue", () => {
	it("clamps values to the range", () => {
		expect(snapSliderValue(-10, 0, 100, 1)).toBe(0)
		expect(snapSliderValue(140, 0, 100, 1)).toBe(100)
	})

	it("snaps values to the closest step", () => {
		expect(snapSliderValue(47.6, 0, 100, 5)).toBe(50)
		expect(snapSliderValue(12, 0, 100, 5)).toBe(10)
	})

	it("keeps decimal precision from the minimum and step", () => {
		expect(snapSliderValue(0.34, 0, 1, 0.05)).toBe(0.35)
		expect(snapSliderValue(1.37, 0.05, 2, 0.1)).toBe(1.35)
	})

	it("handles invalid bounds and steps", () => {
		expect(snapSliderValue(5, Number.NaN, 10, 0)).toBe(5)
		expect(snapSliderValue(5, 10, 10, 1)).toBe(10)
	})
})

describe("normalizeSliderValues", () => {
	it("returns the minimum when no value is provided", () => {
		expect(normalizeSliderValues(undefined, 10, 90, 1)).toEqual([10])
		expect(normalizeSliderValues([], 10, 90, 1)).toEqual([10])
	})

	it("clamps single values", () => {
		expect(normalizeSliderValues([120], 0, 100, 1)).toEqual([100])
		expect(normalizeSliderValues([-5], 0, 100, 1)).toEqual([0])
	})

	it("orders and clamps range values", () => {
		expect(normalizeSliderValues([80, 20], 0, 100, 1)).toEqual([20, 80])
		expect(normalizeSliderValues([120, -5], 0, 100, 1)).toEqual([0, 100])
	})

	it("limits values to two entries", () => {
		expect(normalizeSliderValues([10, 20, 30], 0, 100, 1)).toEqual([10, 20])
	})
})

describe("updateSliderValue", () => {
	it("updates a single slider", () => {
		expect(updateSliderValue([20], 0, 73.4, 0, 100, 1)).toEqual([73])
	})

	it("keeps range thumbs from crossing", () => {
		expect(updateSliderValue([20, 60], 0, 80, 0, 100, 1)).toEqual([60, 60])
		expect(updateSliderValue([20, 60], 1, 10, 0, 100, 1)).toEqual([20, 20])
	})

	it("moves the requested thumb within bounds", () => {
		expect(updateSliderValue([20, 60], 0, 15, 0, 100, 1)).toEqual([15, 60])
		expect(updateSliderValue([20, 60], 1, 85, 0, 100, 1)).toEqual([20, 85])
	})
})

describe("sameSliderValues", () => {
	it("compares values by length and entries", () => {
		expect(sameSliderValues([1, 2], [1, 2])).toBe(true)
		expect(sameSliderValues([1, 2], [2, 1])).toBe(false)
		expect(sameSliderValues([1], [1, 2])).toBe(false)
	})
})

describe("sliderPercent", () => {
	it("returns the percentage along the track", () => {
		expect(sliderPercent(0, 0, 100)).toBe(0)
		expect(sliderPercent(25, 0, 100)).toBe(25)
		expect(sliderPercent(75, 50, 100)).toBe(50)
	})

	it("clamps outside the range", () => {
		expect(sliderPercent(-10, 0, 100)).toBe(0)
		expect(sliderPercent(110, 0, 100)).toBe(100)
	})
})

describe("sliderValueFromPercent", () => {
	it("converts a percentage to a snapped value", () => {
		expect(sliderValueFromPercent(50, 0, 100, 1)).toBe(50)
		expect(sliderValueFromPercent(33, 0, 100, 10)).toBe(30)
	})

	it("clamps out-of-range percentages", () => {
		expect(sliderValueFromPercent(-15, 0, 100, 1)).toBe(0)
		expect(sliderValueFromPercent(115, 0, 100, 1)).toBe(100)
	})
})

describe("closestSliderIndex", () => {
	it("picks the nearest range thumb", () => {
		expect(closestSliderIndex([20, 80], 30)).toBe(0)
		expect(closestSliderIndex([20, 80], 70)).toBe(1)
		expect(closestSliderIndex([20, 80], 50)).toBe(0)
	})

	it("defaults to the first thumb for a single value", () => {
		expect(closestSliderIndex([50], 90)).toBe(0)
	})
})

describe("formatSliderValue", () => {
	it("formats values using the step precision", () => {
		expect(formatSliderValue(50, 0, 1)).toBe("50")
		expect(formatSliderValue(0.35, 0, 0.05)).toBe("0.35")
		expect(formatSliderValue(1.35, 0.05, 0.1)).toBe("1.35")
	})

	it("returns an empty string for invalid values", () => {
		expect(formatSliderValue(Number.NaN, 0, 1)).toBe("")
	})
})
