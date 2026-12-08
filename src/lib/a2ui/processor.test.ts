import { describe, expect, it } from "vitest"
import { getValue, NodeResolver, WritableBinding, type ComponentNode } from "@a2ui/web_core"
import {
	createA2UIProcessor,
	KAMPSY_A2UI_CATALOG_ID,
	KAMPSY_A2UI_COMPONENTS,
} from "./index.js"

describe("kampsy A2UI v1 catalog", () => {
	it("exposes the supported components and processes bound surface data", async () => {
		let actionName = ""
		const processor = createA2UIProcessor({
			onAction: action => {
				actionName = action.name
			},
		})
		expect(processor.catalogs[0].components.size).toBe(KAMPSY_A2UI_COMPONENTS.length)

		processor.processMessages({
			version: "1.0",
			createSurface: {
				surfaceId: "test-surface",
				catalogId: KAMPSY_A2UI_CATALOG_ID,
				components: [
					{
						id: "root",
						component: "Column",
						children: ["greeting", "name", "submitLabel", "submit"],
					},
					{ id: "greeting", component: "Text", text: { "@path": "/greeting" } },
					{
						id: "name",
						component: "TextField",
						label: "Name",
						value: { "@path": "/name" },
					},
					{ id: "submitLabel", component: "Text", text: "Submit" },
					{
						id: "submit",
						component: "Button",
						child: "submitLabel",
						action: { event: { name: "contactSubmitted" } },
					},
				],
				dataModel: { greeting: "Welcome", name: "Ada" },
			},
		})

		const surface = processor.getSurface("test-surface")
		expect(surface).toBeDefined()

		const resolver = new NodeResolver(surface!)
		const root = getValue(resolver.rootNode)
		const children = getValue(root!.props).children as ComponentNode[]

		expect(children.map(child => child.type)).toEqual(["Text", "TextField", "Text", "Button"])
		expect(getValue(children[0].props).text).toMatchObject({ value: "Welcome" })
		const inputValue = getValue(children[1].props).value
		expect(inputValue).toBeInstanceOf(WritableBinding)
		;(inputValue as WritableBinding<string>).set("Grace")
		expect(surface!.dataModel.get("/name")).toBe("Grace")

		const action = getValue(children[3].props).action as () => Promise<void>
		await action()
		expect(actionName).toBe("contactSubmitted")

		processor.processMessages({
			version: "1.0",
			updateDataModel: {
				surfaceId: "test-surface",
				path: "/greeting",
				value: "Hello",
			},
		})

		expect(getValue(children[0].props).text).toMatchObject({ value: "Hello" })

		resolver.dispose()
		processor.dispose()
	})
})
