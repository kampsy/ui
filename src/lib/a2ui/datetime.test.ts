import { describe, expect, it } from "vitest"
import {
	dateTimeInputBound,
	fromDateTimeInputValue,
	resolveDateTimeMode,
	toDateTimeInputValue,
} from "./datetime.js"

function localDateTime(iso: string): string {
	const date = new Date(iso)
	const pad = (value: number) => `${value}`.padStart(2, "0")
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

describe("resolveDateTimeMode", () => {
	it("uses date by default", () => {
		expect(resolveDateTimeMode(undefined, undefined)).toBe("date")
		expect(resolveDateTimeMode(false, false)).toBe("date")
	})

	it("supports date, time, and date-time modes", () => {
		expect(resolveDateTimeMode(true, false)).toBe("date")
		expect(resolveDateTimeMode(false, true)).toBe("time")
		expect(resolveDateTimeMode(true, true)).toBe("datetime-local")
	})
})

describe("toDateTimeInputValue", () => {
	it("extracts the date portion", () => {
		expect(toDateTimeInputValue("2026-12-08T13:45:00Z", "date")).toBe("2026-12-08")
		expect(toDateTimeInputValue("2026-12-08", "date")).toBe("2026-12-08")
		expect(toDateTimeInputValue("not-a-date", "date")).toBe("")
	})

	it("extracts the time portion", () => {
		expect(toDateTimeInputValue("2026-12-08T13:45:00", "time")).toBe("13:45")
		expect(toDateTimeInputValue("13:45:30", "time")).toBe("13:45")
		expect(toDateTimeInputValue("2026-12-08", "time")).toBe("")
	})

	it("converts zoned times to local time", () => {
		const iso = "2026-12-08T13:45:00Z"
		const date = new Date(iso)
		const expected = `${`${date.getHours()}`.padStart(2, "0")}:${`${date.getMinutes()}`.padStart(2, "0")}`
		expect(toDateTimeInputValue(iso, "time")).toBe(expected)
	})

	it("keeps local date-time values and expands dates", () => {
		expect(toDateTimeInputValue("2026-12-08T13:45", "datetime-local")).toBe("2026-12-08T13:45")
		expect(toDateTimeInputValue("2026-12-08", "datetime-local")).toBe("2026-12-08T00:00")
	})

	it("converts zoned date-times to local date-times", () => {
		expect(toDateTimeInputValue("2026-12-08T13:45:00Z", "datetime-local")).toBe(
			localDateTime("2026-12-08T13:45:00Z"),
		)
	})
})

describe("fromDateTimeInputValue", () => {
	it("returns date and time values unchanged", () => {
		expect(fromDateTimeInputValue("2026-12-08", "date")).toBe("2026-12-08")
		expect(fromDateTimeInputValue("13:45", "time")).toBe("13:45")
	})

	it("converts local date-times to ISO strings", () => {
		const value = "2026-12-08T13:45"
		expect(fromDateTimeInputValue(value, "datetime-local")).toBe(new Date(value).toISOString())
	})

	it("preserves empty values", () => {
		expect(fromDateTimeInputValue("", "date")).toBe("")
		expect(fromDateTimeInputValue("", "datetime-local")).toBe("")
	})
})

describe("dateTimeInputBound", () => {
	it("converts string bounds for the active mode", () => {
		expect(dateTimeInputBound("2026-12-08T00:00:00Z", "date")).toBe("2026-12-08")
		expect(dateTimeInputBound("2026-12-08T13:45", "datetime-local")).toBe("2026-12-08T13:45")
	})

	it("ignores invalid bounds", () => {
		expect(dateTimeInputBound(undefined, "date")).toBeUndefined()
		expect(dateTimeInputBound(42, "date")).toBeUndefined()
		expect(dateTimeInputBound("", "date")).toBeUndefined()
	})
})
