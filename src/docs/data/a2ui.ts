export const a2uiInstall = `pnpm add kampsy-ui @a2ui/web_core`

export const a2uiProcessor = `
<script lang="ts">
	import { createA2UIProcessor } from "kampsy-ui/a2ui"

	const processor = createA2UIProcessor({
		outboundListener: message => sendToAgent(message),
		unifiedOutbound: true,
	})

	const capabilities = processor.getRendererCapabilities({ versions: ["1.0"] })
</script>`

export const a2uiCreateSurfaceJson = `{
	"version": "1.0",
	"createSurface": {
		"surfaceId": "kampsyContact",
		"catalogId": "https://ui.kampsy.xyz/a2ui/v1/catalog.json",
		"components": [
			{ "id": "root", "component": "Card", "child": "form" },
			{
				"id": "form",
				"component": "Column",
				"children": [
					"header",
					"name",
					"subscribe",
					"preference",
					"topics",
					"budget",
					"launchDate",
					"moreInfo",
					"help",
					"submit"
				]
			},
			{
				"id": "header",
				"component": "Row",
				"align": "center",
				"children": ["titleIcon", "title"]
			},
			{ "id": "titleIcon", "component": "Icon", "name": "notifications" },
			{ "id": "title", "component": "Text", "text": "A2UI, rendered with kampsy-ui" },
			{
				"id": "name",
				"component": "TextField",
				"label": "Your name",
				"placeholder": "Enter your name",
				"value": { "@path": "/name" },
				"@checks": [
					{
						"condition": { "@call": "required", "args": { "value": { "@path": "/name" } } },
						"message": "Enter your name."
					}
				]
			},
			{
				"id": "subscribe",
				"component": "CheckBox",
				"label": "Send me product updates",
				"value": { "@path": "/subscribe" }
			},
			{
				"id": "preference",
				"component": "ChoicePicker",
				"label": "Preferred contact method",
				"variant": "mutuallyExclusive",
				"options": [
					{ "label": "Email", "value": "email" },
					{ "label": "Phone", "value": "phone" },
					{ "label": "SMS", "value": "sms" }
				],
				"value": { "@path": "/preference" }
			},
			{
				"id": "topics",
				"component": "ChoicePicker",
				"label": "Topics",
				"variant": "multipleSelection",
				"displayStyle": "checkbox",
				"filterable": true,
				"options": [
					{ "label": "Product", "value": "product" },
					{ "label": "Engineering", "value": "engineering" },
					{ "label": "Design", "value": "design" }
				],
				"value": { "@path": "/topics" },
				"@checks": [
					{
						"condition": { "@call": "required", "args": { "value": { "@path": "/topics" } } },
						"message": "Select at least one topic."
					}
				]
			},
			{
				"id": "budget",
				"component": "Slider",
				"label": "Monthly budget",
				"min": 0,
				"max": 1000,
				"steps": 20,
				"value": { "@path": "/budget" }
			},
			{
				"id": "launchDate",
				"component": "DateTimeInput",
				"label": "Launch date",
				"enableDate": true,
				"value": { "@path": "/launchDate" },
				"@checks": [
					{
						"condition": { "@call": "required", "args": { "value": { "@path": "/launchDate" } } },
						"message": "Choose a launch date."
					}
				]
			},
			{
				"id": "moreInfo",
				"component": "Tabs",
				"tabs": [
					{ "title": "Notifications", "child": "notificationsCopy" },
					{ "title": "Privacy", "child": "privacyCopy" }
				]
			},
			{
				"id": "notificationsCopy",
				"component": "Text",
				"text": "We only email product updates."
			},
			{ "id": "privacyCopy", "component": "Text", "text": "Your data stays in your workspace." },
			{ "id": "help", "component": "Modal", "trigger": "helpTrigger", "content": "helpContent" },
			{
				"id": "helpTrigger",
				"component": "Row",
				"align": "start",
				"children": ["helpTriggerButton"]
			},
			{
				"id": "helpTriggerButton",
				"component": "Button",
				"variant": "borderless",
				"child": "helpTriggerLabel",
				"action": { "event": { "name": "helpRequested" } }
			},
			{ "id": "helpTriggerLabel", "component": "Text", "text": "Need help?" },
			{
				"id": "helpContent",
				"component": "Column",
				"children": ["helpTitle", "helpText"]
			},
			{ "id": "helpTitle", "component": "Text", "text": "Contact support" },
			{
				"id": "helpText",
				"component": "Text",
				"text": "Send us a message and we will reply within one business day."
			},
			{ "id": "submitLabel", "component": "Text", "text": "Submit" },
			{
				"id": "submit",
				"component": "Button",
				"child": "submitLabel",
				"variant": "primary",
				"action": {
					"event": {
						"name": "contactSubmitted",
						"context": {
							"name": { "@path": "/name" },
							"subscribe": { "@path": "/subscribe" },
							"preference": { "@path": "/preference" },
							"topics": { "@path": "/topics" },
							"budget": { "@path": "/budget" },
							"launchDate": { "@path": "/launchDate" }
						}
					}
				}
			}
		],
		"dataModel": {
			"name": "Ada",
			"subscribe": false,
			"preference": ["email"],
			"topics": ["product"],
			"budget": 250,
			"launchDate": "2026-12-08"
		}
	}
}`

export const a2uiSurface = `
// rawMessage is one JSON envelope received from your SSE/WebSocket transport.
processor.processMessages(JSON.parse(rawMessage))

// Render the surface created by the message.
<Renderer {processor} surfaceId="kampsyContact" />`

export const a2uiBindings = `
{
	id: "name",
	component: "TextField",
	label: "Your name",
	value: { "@path": "/name" },
},
{
	id: "submit",
	component: "Button",
	child: "submitLabel",
	action: {
		event: {
			name: "contactSubmitted",
			context: { name: { "@path": "/name" } },
		},
	},
}`
