import { writeFileSync } from "node:fs"
import { basicCatalog } from "@a2ui/web_core/catalogs/basic/v1"

const components = [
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
]

const catalog = basicCatalog
	.derive({
		catalogId: "https://ui.kampsy.xyz/a2ui/v1/catalog.json",
		components,
		functions: [],
		instructions:
			"Use only the components in this catalog. Compose interfaces with Row, Column, List, Card, and Divider. Text content is rendered as plain text, not HTML or Markdown. Use Button event actions for user interactions, and bind editable values with A2UI data paths. Do not use function calls or validation checks.",
	})
	.toJson()

catalog.$id = "https://ui.kampsy.xyz/a2ui/v1/catalog.json"
catalog.description =
	"Component schemas adapted from the A2UI Basic Catalog (Copyright Google LLC, Apache-2.0)."

for (const name of ["Button", "TextField", "CheckBox"]) {
	catalog.components[name].allOf = catalog.components[name].allOf.filter(
		schema => schema.$ref !== "common_types.json#/$defs/Checkable",
	)
}

// Named icons only: arbitrary agent-provided SVG paths are not part of the
// kampsy catalog and are rejected during validation.
const iconNameSchema = catalog.components.Icon?.properties?.name
if (iconNameSchema?.oneOf) {
	catalog.components.Icon.properties.name.oneOf = iconNameSchema.oneOf.filter(
		option => !(option?.type === "object" && option.properties?.svgPath),
	)
}

writeFileSync(
	new URL("../src/lib/a2ui/catalog.json", import.meta.url),
	`${JSON.stringify(catalog, null, "\t")}\n`,
)
