import { describe, expect, it } from "vitest"
import {
	getValue,
	NodeResolver,
	WritableBinding,
	type ComponentNode,
	type Signal,
} from "@a2ui/web_core"
import {
	createA2UIProcessor,
	KAMPSY_A2UI_CATALOG_ID,
	KAMPSY_A2UI_COMPONENTS,
	KAMPSY_A2UI_FUNCTIONS,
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
		expect([...processor.catalogs[0].functions.keys()].sort()).toEqual(
			[...KAMPSY_A2UI_FUNCTIONS].sort(),
		)

		processor.processMessages({
			version: "1.0",
			createSurface: {
				surfaceId: "test-surface",
				catalogId: KAMPSY_A2UI_CATALOG_ID,
				components: [
					{
						id: "root",
						component: "Column",
						children: [
							"greeting",
							"name",
							"submitLabel",
							"submit",
							"preference",
							"budget",
							"launchDate",
							"moreInfo",
							"help",
							"statusIcon",
							"avatar",
							"featureList",
							"rule",
							"terms",
						],
					},
					{ id: "greeting", component: "Text", text: { "@path": "/greeting" } },
					{
						id: "name",
						component: "TextField",
						label: "Name",
						value: { "@path": "/name" },
						"@checks": [
							{
								condition: {
									"@call": "required",
									args: { value: { "@path": "/name" } },
								},
								message: "Name is required.",
							},
						],
					},
					{ id: "submitLabel", component: "Text", text: "Submit" },
					{
						id: "submit",
						component: "Button",
						child: "submitLabel",
						action: { event: { name: "contactSubmitted" } },
					},
					{
						id: "preference",
						component: "ChoicePicker",
						label: "Preferred contact method",
						variant: "mutuallyExclusive",
						options: [
							{ label: "Email", value: "email" },
							{ label: "Phone", value: "phone" },
						],
						value: { "@path": "/preference" },
					},
					{
						id: "budget",
						component: "Slider",
						label: "Monthly budget",
						min: 0,
						max: 1000,
						steps: 20,
						value: { "@path": "/budget" },
						"@checks": [
							{
								condition: {
									"@call": "numeric",
									args: { value: { "@path": "/budget" }, min: 0, max: 1000 },
								},
								message: "Budget must be between 0 and 1000.",
							},
						],
					},
					{
						id: "launchDate",
						component: "DateTimeInput",
						label: "Launch date",
						enableDate: true,
						value: { "@path": "/launchDate" },
					},
					{
						id: "moreInfo",
						component: "Tabs",
						tabs: [
							{ title: "Notifications", child: "notificationsCopy" },
							{ title: "Privacy", child: "privacyCopy" },
						],
					},
					{
						id: "notificationsCopy",
						component: "Text",
						text: "We only email product updates.",
					},
					{ id: "privacyCopy", component: "Text", text: "Your data stays in your workspace." },
					{
						id: "help",
						component: "Modal",
						trigger: "helpTrigger",
						content: "helpContent",
					},
					{
						id: "helpTrigger",
						component: "Row",
						align: "start",
						children: ["helpTriggerButton"],
					},
					{
						id: "helpTriggerButton",
						component: "Button",
						child: "helpTriggerLabel",
						action: { event: { name: "helpRequested" } },
					},
					{ id: "helpTriggerLabel", component: "Text", text: "Need help?" },
					{
						id: "helpContent",
						component: "Text",
						text: "Send us a message and we will reply within one business day.",
					},
					{ id: "statusIcon", component: "Icon", name: "notifications" },
					{
						id: "avatar",
						component: "Image",
						url: "https://example.com/avatar.png",
						description: "Avatar",
					},
					{
						id: "featureList",
						component: "List",
						children: ["featureText"],
						direction: "horizontal",
					},
					{ id: "featureText", component: "Text", text: "Feature" },
					{ id: "rule", component: "Divider", axis: "vertical" },
					{
						id: "terms",
						component: "CheckBox",
						label: "Accept terms",
						value: { "@path": "/terms" },
					},
				],
				dataModel: {
					greeting: "Welcome",
					name: "",
					preference: ["email"],
					budget: 250,
					launchDate: "2026-12-08",
					terms: false,
				},
			},
		})

		const surface = processor.getSurface("test-surface")
		expect(surface).toBeDefined()

		const resolver = new NodeResolver(surface!)
		const root = getValue(resolver.rootNode)
		const children = getValue(root!.props).children as ComponentNode[]

		expect(children.map(child => child.type)).toEqual([
			"Text",
			"TextField",
			"Text",
			"Button",
			"ChoicePicker",
			"Slider",
			"DateTimeInput",
			"Tabs",
			"Modal",
			"Icon",
			"Image",
			"List",
			"Divider",
			"CheckBox",
		])
		expect(getValue(children[0].props).text).toMatchObject({ value: "Welcome" })
		const invalidName = getValue(children[1].props)
		expect(invalidName.isValid).toBe(false)
		expect(invalidName.validationErrors).toEqual(["Name is required."])
		const inputValue = getValue(children[1].props).value
		expect(inputValue).toBeInstanceOf(WritableBinding)
		;(inputValue as WritableBinding<string>).set("Grace")
		expect(surface!.dataModel.get("/name")).toBe("Grace")
		const validName = getValue(children[1].props)
		expect(validName.isValid).toBe(true)
		expect(validName.validationErrors ?? []).toEqual([])

		const action = getValue(children[3].props).action as () => Promise<void>
		await action()
		expect(actionName).toBe("contactSubmitted")

		const choice = getValue(children[4].props)
		expect(choice.options).toHaveLength(2)
		const preference = choice.value
		expect(preference).toBeInstanceOf(WritableBinding)
		;(preference as WritableBinding<string[]>).set(["phone"])
		expect(surface!.dataModel.get("/preference")).toEqual(["phone"])

		const slider = getValue(children[5].props)
		expect(slider).toMatchObject({ min: 0, max: 1000, steps: 20 })
		const budget = slider.value
		expect(budget).toBeInstanceOf(WritableBinding)
		;(budget as WritableBinding<number>).set(500)
		expect(surface!.dataModel.get("/budget")).toBe(500)

		const dateTime = getValue(children[6].props)
		expect(dateTime.label).toMatchObject({ value: "Launch date" })
		const launchDate = dateTime.value
		expect(launchDate).toBeInstanceOf(WritableBinding)
		;(launchDate as WritableBinding<string>).set("2026-12-20")
		expect(surface!.dataModel.get("/launchDate")).toBe("2026-12-20")

		processor.processMessages({
			version: "1.0",
			updateDataModel: {
				surfaceId: "test-surface",
				path: "/budget",
				value: 750,
			},
		})
		expect(surface!.dataModel.get("/budget")).toBe(750)
		expect((getValue(children[5].props).value as WritableBinding<number>).value).toBe(750)
		expect(getValue(children[5].props).isValid).toBe(true)

		processor.processMessages({
			version: "1.0",
			updateDataModel: {
				surfaceId: "test-surface",
				path: "/budget",
				value: 1500,
			},
		})
		const invalidBudget = getValue(children[5].props)
		expect(invalidBudget.isValid).toBe(false)
		expect(invalidBudget.validationErrors).toEqual(["Budget must be between 0 and 1000."])

		const tabs = getValue(children[7].props).tabs as Array<{
			title: unknown
			child: ComponentNode
		}>
		expect(tabs).toHaveLength(2)
		expect(getValue(tabs[0].title as Signal<unknown>)).toBe("Notifications")
		expect(tabs[0].child.type).toBe("Text")

		const modal = getValue(children[8].props)
		const modalTrigger = modal.trigger as ComponentNode
		expect(modalTrigger.type).toBe("Row")
		const modalTriggerChildren = getValue(modalTrigger.props).children as ComponentNode[]
		expect(modalTriggerChildren[0].type).toBe("Button")
		expect((modal.content as ComponentNode).type).toBe("Text")

		const icon = getValue(children[9].props)
		expect(icon.name).toMatchObject({ value: "notifications" })

		expect(getValue(children[10].props).url).toMatchObject({
			value: "https://example.com/avatar.png",
		})
		const listChildren = getValue(children[11].props).children as ComponentNode[]
		expect(listChildren).toHaveLength(1)
		expect(listChildren[0].type).toBe("Text")
		expect(getValue(children[12].props).axis).toBe("vertical")
		const terms = getValue(children[13].props).value as WritableBinding<boolean>
		expect(terms).toBeInstanceOf(WritableBinding)
		terms.set(true)
		expect(surface!.dataModel.get("/terms")).toBe(true)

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
