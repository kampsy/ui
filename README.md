# kampsy/ui

⭐️ Your support means a lot to us. Please star us on GitHub!

## About

A Svelte 5 component library inspired by Vercel's Geist is designed to empower web developers to craft cohesive and consistent web experiences.

![hero](https://ucarecdn.com/91722eb1-c95a-42b2-b851-cdfe01a9bdf7/Screenshot20240906at112130AM.png)

## Activity

![Alt](https://repobeats.axiom.co/api/embed/52f43c7ed4b0954caf6b3ec1b4d7ca31826731ac.svg "Repobeats analytics image")

## Documentation

Visit http://ui.kampsy.xyz to view the documentation.

## A2UI

The optional `kampsy-ui/a2ui` entry point includes a Svelte renderer and a versioned
A2UI v1.0 catalog. Install the core package when using this integration:

```bash
pnpm add kampsy-ui @a2ui/web_core
```

```svelte
<script lang="ts">
	import { createA2UIProcessor, KAMPSY_A2UI_CATALOG_ID, Renderer } from "kampsy-ui/a2ui"

	const processor = createA2UIProcessor({
		outboundListener: message => sendToAgent(message),
		unifiedOutbound: true,
	})

	// Feed protocol messages from your own transport (SSE, WebSocket, etc.).
	processor.processMessages({
		version: "1.0",
		createSurface: {
			surfaceId: "main",
			catalogId: KAMPSY_A2UI_CATALOG_ID,
			components: [
				{ id: "root", component: "Column", children: ["greeting"] },
				{ id: "greeting", component: "Text", text: { "@path": "/message" } },
			],
			dataModel: { message: "Hello from A2UI" },
		},
	})
</script>

<Renderer {processor} surfaceId="main" />
```

The initial catalog supports `Text`, `Image`, `Row`, `Column`, `List`, `Card`,
`Divider`, `Button`, `TextField`, `CheckBox`, `ChoicePicker`, `Slider`,
`DateTimeInput`, `Tabs`, `Modal`, and `Icon`. It deliberately supports a
focused subset rather than claiming full A2UI Basic Catalog compatibility. Its
component schemas are adapted from the A2UI Basic Catalog, Copyright Google LLC,
under Apache-2.0. Validation supports the `required`, `length`, `numeric`,
`email`, and `regex` checks through `@checks`, with errors rendered on the
mapped form controls.

## Contributing

Please read the [contributing guide](/CONTRIBUTING.md).

## License

Licensed under the [MIT license](https://github.com/kampsy/ui/blob/main/LICENSE.md).
