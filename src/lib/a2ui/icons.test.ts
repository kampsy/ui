import { describe, expect, it } from "vitest"
import catalogDocument from "./catalog.json" with { type: "json" }
import { A2UI_ICON_NAMES, a2uiIcon } from "./icons.js"

const BASIC_CATALOG_ICON_NAMES = [
	"accountCircle",
	"add",
	"arrowBack",
	"arrowForward",
	"attachFile",
	"calendarToday",
	"call",
	"camera",
	"check",
	"close",
	"delete",
	"download",
	"edit",
	"event",
	"error",
	"fastForward",
	"favorite",
	"favoriteOff",
	"folder",
	"help",
	"home",
	"info",
	"locationOn",
	"lock",
	"lockOpen",
	"mail",
	"menu",
	"moreVert",
	"moreHoriz",
	"notificationsOff",
	"notifications",
	"pause",
	"payment",
	"person",
	"phone",
	"photo",
	"play",
	"print",
	"refresh",
	"rewind",
	"search",
	"send",
	"settings",
	"share",
	"shoppingCart",
	"skipNext",
	"skipPrevious",
	"star",
	"starHalf",
	"starOff",
	"stop",
	"upload",
	"visibility",
	"visibilityOff",
	"volumeDown",
	"volumeMute",
	"volumeOff",
	"volumeUp",
	"warning",
]

describe("A2UI icon map", () => {
	it("covers every named icon in the A2UI Basic Catalog", () => {
		expect(A2UI_ICON_NAMES.sort()).toEqual([...BASIC_CATALOG_ICON_NAMES].sort())
		for (const name of BASIC_CATALOG_ICON_NAMES) {
			expect(a2uiIcon(name)).toBeDefined()
		}
	})

	it("returns undefined for unknown or missing names", () => {
		expect(a2uiIcon(undefined)).toBeUndefined()
		expect(a2uiIcon("")).toBeUndefined()
		expect(a2uiIcon("notAnIcon")).toBeUndefined()
	})
})

describe("A2UI icon catalog schema", () => {
	it("excludes custom svg paths", () => {
		const nameSchema = (
			catalogDocument as {
				components: { Icon: { properties: { name: unknown } } }
			}
		).components.Icon.properties.name

		expect(JSON.stringify(nameSchema)).not.toContain("svgPath")
	})
})
