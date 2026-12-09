export type DateTimeInputMode = "date" | "time" | "datetime-local"

const TIME_ZONE_PATTERN = /(?:Z|[+-]\d{2}:?\d{2})$/i

function pad(value: number): string {
	return `${value}`.padStart(2, "0")
}

function formatLocalDateTime(date: Date): string {
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function hasTimeZone(value: string): boolean {
	return TIME_ZONE_PATTERN.test(value)
}

export function resolveDateTimeMode(
	enableDate: unknown,
	enableTime: unknown,
): DateTimeInputMode {
	if (enableDate === true && enableTime === true) return "datetime-local"
	if (enableTime === true) return "time"

	return "date"
}

export function toDateTimeInputValue(value: string, mode: DateTimeInputMode): string {
	if (!value) return ""

	if (mode === "date") {
		const match = value.match(/^(\d{4}-\d{2}-\d{2})/)
		return match ? match[1] : ""
	}

	if (mode === "time") {
		const dateTimeMatch = value.match(/T(\d{2}:\d{2})/)
		if (dateTimeMatch) {
			if (hasTimeZone(value)) {
				const date = new Date(value)
				if (!Number.isNaN(date.getTime())) {
					return `${pad(date.getHours())}:${pad(date.getMinutes())}`
				}
			}
			return dateTimeMatch[1]
		}

		const timeMatch = value.match(/^(\d{2}:\d{2})/)
		return timeMatch ? timeMatch[1] : ""
	}

	const localMatch = value.match(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})/)
	if (localMatch) {
		if (hasTimeZone(value)) {
			const date = new Date(value)
			if (!Number.isNaN(date.getTime())) return formatLocalDateTime(date)
		}
		return localMatch[1]
	}

	const dateMatch = value.match(/^(\d{4}-\d{2}-\d{2})$/)
	if (dateMatch) return `${dateMatch[1]}T00:00`

	return ""
}

export function fromDateTimeInputValue(value: string, mode: DateTimeInputMode): string {
	if (!value) return ""

	if (mode === "datetime-local") {
		const date = new Date(value)
		if (Number.isNaN(date.getTime())) return value
		return date.toISOString()
	}

	return value
}

export function dateTimeInputBound(
	value: unknown,
	mode: DateTimeInputMode,
): string | undefined {
	if (typeof value !== "string" || !value) return undefined

	return toDateTimeInputValue(value, mode) || undefined
}
