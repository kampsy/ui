import { Catalog, type ComponentApi } from "@a2ui/web_core"
import { basicCatalog } from "@a2ui/web_core/catalogs/basic/v1"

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

export const KAMPSY_A2UI_FUNCTIONS = [
	"required",
	"regex",
	"length",
	"numeric",
	"email",
] as const

const KAMPSY_A2UI_INSTRUCTIONS =
	"Use only the components in this catalog. Compose interfaces with Row, Column, List, Card, and Divider. Text content is rendered as plain text, not HTML or Markdown. Use Button event actions for user interactions, and bind editable values with A2UI data paths. Validation checks are limited to required, length, numeric, email, and regex via @checks. Do not use other catalog functions."

/**
 * The kampsy catalog intentionally supports a focused, useful subset of A2UI's
 * Basic Catalog. It includes only the validation functions the renderer can
 * evaluate, so `@checks` works without exposing the rest of the function set.
 */
export const kampsyA2UICatalog = basicCatalog.derive({
	catalogId: KAMPSY_A2UI_CATALOG_ID,
	components: [...KAMPSY_A2UI_COMPONENTS],
	functions: [...KAMPSY_A2UI_FUNCTIONS],
	instructions: KAMPSY_A2UI_INSTRUCTIONS,
}) as unknown as Catalog<ComponentApi>
