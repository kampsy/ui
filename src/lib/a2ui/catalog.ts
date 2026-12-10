import { Catalog, type ComponentApi } from "@a2ui/web_core"
import catalogDocument from "./catalog.json" with { type: "json" }

export const KAMPSY_A2UI_CATALOG_ID = "https://ui.kampsy.xyz/a2ui/v1/catalog.json"

export const KAMPSY_A2UI_COMPONENTS = [
	"Text",
	"Image",
	"Row",
	"Column",
	"List",
	"Card",
	"Divider",
	"Button",
	"TextField",
	"CheckBox",
	"ChoicePicker",
	"Slider",
	"DateTimeInput",
	"Tabs",
	"Modal",
	"Icon",
] as const

/**
 * The first kampsy catalog intentionally supports a focused, useful subset of
 * A2UI's Basic Catalog. Its schema is inherited from the official v1 catalog.
 */
const schemaCatalog = Catalog.fromJson(
	catalogDocument as Record<string, unknown>,
	"1.0",
	KAMPSY_A2UI_CATALOG_ID,
)

// This catalog has no renderer-side functions; v1.0 event actions and data
// bindings are handled by web_core. The cast adapts its schema-only CatalogApi
// to NodeResolver's function-capable generic contract.
export const kampsyA2UICatalog = schemaCatalog as unknown as Catalog<ComponentApi>
