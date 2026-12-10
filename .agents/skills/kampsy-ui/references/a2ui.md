# kampsy-ui A2UI v1.0 Integration (Consumer)

> Use this reference when an app needs to render agent-generated A2UI surfaces with kampsy components. Assumes `SKILL.md` Step 1 (kampsy-ui install + CSS wiring) is complete.

## Install

A2UI is an optional entry point with its own peer dependency:

```bash
pnpm add kampsy-ui @a2ui/web_core
# npm: npm i kampsy-ui @a2ui/web_core
```

Import only from `kampsy-ui/a2ui`:

```ts
import {
  createA2UIProcessor,
  KAMPSY_A2UI_CATALOG_ID,
  KAMPSY_A2UI_COMPONENTS,
  KAMPSY_A2UI_FUNCTIONS,
  Renderer,
} from 'kampsy-ui/a2ui';
```

Do not import the renderer from `kampsy-ui`; it is not on the main entry point.

## Minimal setup

```svelte
<script lang="ts">
  import { onDestroy } from 'svelte';
  import { createA2UIProcessor, Renderer } from 'kampsy-ui/a2ui';

  const processor = createA2UIProcessor({
    outboundListener: message => sendToAgent(message), // SSE / WebSocket / fetch bridge
    unifiedOutbound: true,
  });

  // Call from the transport when the agent sends A2UI JSON.
  function onAgentMessage(raw: string) {
    processor.processMessages(JSON.parse(raw));
  }

  onDestroy(() => processor.dispose());
</script>

<Renderer {processor} surfaceId="main" />
```

- The processor is **schema-only plus focused validation functions**; it never executes agent-provided HTML or JavaScript.
- Your app owns transport, authentication, and persistence.
- Keep one processor per A2UI session and dispose it when the page unmounts.
- Render one `Renderer` per surface ID.

## Message flow

1. Agent sends a `createSurface` message with `catalogId: KAMPSY_A2UI_CATALOG_ID`, a flat component list, and an initial `dataModel`.
2. `processor.processMessages(...)` validates the message and builds the surface.
3. `Renderer` maps supported components to kampsy-ui components.
4. User edits write back into the A2UI data model.
5. Button event actions are forwarded through `outboundListener` (or `onAction` if configured).

Minimal surface:

```json
{
  "version": "1.0",
  "createSurface": {
    "surfaceId": "main",
    "catalogId": "https://ui.kampsy.xyz/a2ui/v1/catalog.json",
    "components": [
      { "id": "root", "component": "Column", "children": ["name", "submitLabel", "submit"] },
      {
        "id": "name",
        "component": "TextField",
        "label": "Your name",
        "value": { "@path": "/name" }
      },
      { "id": "submitLabel", "component": "Text", "text": "Submit" },
      {
        "id": "submit",
        "component": "Button",
        "child": "submitLabel",
        "action": { "event": { "name": "submitted", "context": { "name": { "@path": "/name" } } } }
      }
    ],
    "dataModel": { "name": "" }
  }
}
```

## Supported catalog

| Group | Components | Notes |
|-------|------------|-------|
| Layout | `Row`, `Column`, `List`, `Card`, `Divider` | `weight` applies where the A2UI schema allows it |
| Content | `Text`, `Image`, `Icon` | Text is plain text; media URLs are sanitized |
| Inputs | `TextField`, `CheckBox`, `ChoicePicker`, `Slider`, `DateTimeInput` | Two-way data binding via `@path` |
| Actions | `Button` | Event actions only |
| Composition | `Tabs`, `Modal` | Tabs selection is local; Modal triggers keep their action |

Not supported: `Video`, `AudioPlayer`, custom icon SVG paths, catalog functions outside the validation set, and full A2UI Basic Catalog compatibility.

## Data binding

- Use a data path for editable values: `"value": { "@path": "/name" }`.
- Value types follow the component schema:
  - `TextField` → string
  - `CheckBox` → boolean
  - `ChoicePicker` → string array
  - `Slider` → number
  - `DateTimeInput` → ISO 8601 string
- Read the action context on the host side; do not read component state from the DOM.
- Model updates from the agent re-render the controls.

## Validation

`@checks` supports `required`, `length`, `numeric`, `email`, and `regex`. Example:

```json
{
  "id": "name",
  "component": "TextField",
  "label": "Your name",
  "value": { "@path": "/name" },
  "@checks": [
    {
      "condition": { "@call": "required", "args": { "value": { "@path": "/name" } } },
      "message": "Enter your name."
    }
  ]
}
```

Errors render on `TextField`, `CheckBox`, `ChoicePicker`, `Slider`, and `DateTimeInput`. Invalid fields stay editable.

## Icons

- Use named A2UI icons only, e.g. `check`, `mail`, `notifications`, `calendarToday`.
- kampsy maps them to Lucide Svelte components through an explicit allowlist.
- Do **not** send `{ "svgPath": "..." }`; custom SVG icons are rejected by the catalog schema.

## Actions

```json
{
  "id": "submit",
  "component": "Button",
  "child": "submitLabel",
  "action": {
    "event": {
      "name": "formSubmitted",
      "context": { "name": { "@path": "/name" } }
    }
  }
}
```

Handle the event in your app and update the surface or data model from the agent response. Do not rely on browser DOM state for the submitted values.

## Agent rules

- Use only components listed in `KAMPSY_A2UI_COMPONENTS`; do not invent component names or props.
- Use flat component IDs and reference children by ID.
- Use `KAMPSY_A2UI_CATALOG_ID`; the full Basic Catalog ID is not compatible with this focused catalog.
- Use event actions and `@path` bindings; do not generate HTML, JavaScript, or inline styles.
- Do not use function calls except the supported validation checks.
- Keep surfaces focused and prefer existing kampsy component behavior over recreating it.

## Troubleshooting

- **Renderer imports fail:** import from `kampsy-ui/a2ui`, and install `@a2ui/web_core`.
- **Surface is blank or shows "Unsupported kampsy A2UI component":** the agent used a component outside the catalog.
- **Validation never appears:** checks must use supported function names and reference a data path.
- **Icons are missing:** the icon name is outside the A2UI named-icon allowlist, or the agent used `svgPath`.
- **Actions do not reach the agent:** configure `outboundListener` or `onAction` on `createA2UIProcessor`.
- **Styles are missing:** complete the CSS wiring in `SKILL.md` Step 1.
