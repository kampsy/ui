<script lang="ts">
	import { onDestroy, type Snippet } from "svelte"
	import { createA2UIProcessor, Renderer } from "$lib/a2ui/index.js"
	import Aside from "$lib/../docs/ui/aside.svelte"
	import LinkH2 from "$lib/../docs/ui/linkH2.svelte"
	import Pagination from "$lib/pagination/pagination.svelte"
	import CodeSnip from "$lib/code/codeSnip.svelte"
	import CodeSnippet from "$lib/snippet/snippet.svelte"
	import CollapseCode from "$lib/collapse/collapseCode.svelte"
	import Row from "$lib/../docs/ui/row.svelte"
	import Shell from "$lib/../docs/ui/shell.svelte"
	import { asideData } from "$lib/../docs/utils/data.js"
	import {
		a2uiBindings,
		a2uiCreateSurfaceJson,
		a2uiInstall,
		a2uiProcessor,
		a2uiSurface,
	} from "../../docs/data/a2ui.js"

	let lastAction = $state("")
	let lastActionData = $state("")
	const createSurfaceMessage = JSON.parse(a2uiCreateSurfaceJson)

	const processor = createA2UIProcessor({
		onAction: action => {
			lastAction = action.name
			lastActionData = JSON.stringify(action.context)
		},
	})

	processor.processMessages(createSurfaceMessage)

	onDestroy(() => processor.dispose())
</script>

<svelte:head>
	<title>A2UI — kampsy-ui</title>
</svelte:head>

{#snippet pageHeader()}
	<Row>
		<h1
			class="text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 mb-3 text-[24px] leading-8 font-semibold tracking-[-0.96px] first-letter:capitalize lg:text-[40px] lg:leading-12 lg:tracking-[-2.4px]"
		>
			A2UI
		</h1>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 text-[16px] leading-6 font-normal tracking-normal lg:text-[20px] lg:leading-7.5 lg:tracking-[-0.33px]"
		>
			Render agent-generated A2UI v1.0 surfaces with kampsy-ui components and keep the agent
			transport in your app.
		</p>
	</Row>
{/snippet}

{#snippet demoAndCode(demo: Snippet, code: string)}
	<div
		class="bg-kui-light-bg dark:bg-kui-dark-bg border-kui-light-gray-200 dark:border-kui-dark-gray-400 overflow-hidden rounded-xl border"
	>
		<div class="w-full p-4 lg:p-6">
			{@render demo()}
		</div>
		<CollapseCode {code} />
	</div>
{/snippet}

{#snippet processorExample()}
	<pre class="overflow-x-auto text-sm leading-6"><code>{a2uiProcessor}</code></pre>
{/snippet}

{#snippet bindingsExample()}
	<pre class="overflow-x-auto text-sm leading-6"><code>{a2uiBindings}</code></pre>
{/snippet}

{#snippet overview()}
	<Row>
		<LinkH2 href="/a2ui#overview">Overview</LinkH2>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal xl:mt-4"
		>
			A2UI is a JSON protocol for describing interactive interfaces. The kampsy renderer uses
			an allowlisted component catalog: it does not execute agent-provided HTML or JavaScript.
		</p>
	</Row>
{/snippet}

{#snippet installation()}
	<Row>
		<LinkH2 href="/a2ui#installation">Installation</LinkH2>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal xl:mt-4"
		>
			The A2UI entry point is optional. Install the core package alongside kampsy-ui when you
			want to use the renderer.
		</p>
		<div
			class="text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 mt-4 overflow-hidden xl:mt-7"
		>
			<CodeSnippet text={a2uiInstall} class="w-full" />
		</div>
	</Row>
{/snippet}

{#snippet setup()}
	<Row>
		<LinkH2 href="/a2ui#setup">Create a processor</LinkH2>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal xl:mt-4"
		>
			Create one processor for your A2UI session, then feed it protocol messages from your
			transport. With <code>unifiedOutbound</code>, user actions are returned as
			<code>renderer_to_agent</code> messages.
		</p>
		<div class="mt-4 xl:mt-7">
			{@render demoAndCode(processorExample, a2uiProcessor)}
		</div>
	</Row>
{/snippet}

{#snippet renderSurface()}
	<Row>
		<LinkH2 href="/a2ui#render-a-surface">Render a surface</LinkH2>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal xl:mt-4"
		>
			Use <code>createA2UIProcessor</code> to configure the catalog and
			<code>Renderer</code> to display a surface by ID. This example keeps the live form interactive
			so you can try a bound input, checkbox, choice picker, slider, date input, and action.
		</p>
		<div class="mt-4 xl:mt-7">
			{#snippet demo()}
				<div class="w-full space-y-4">
					<Renderer {processor} surfaceId="kampsyContact" />
					<p
						data-testid="last-action"
						aria-live="polite"
						class="text-kui-light-gray-700 dark:text-kui-dark-gray-700 text-sm"
					>
						{lastAction ? `Last action: ${lastAction}` : "No action yet"}
					</p>
					<p data-testid="last-action-data" class="sr-only">{lastActionData}</p>
				</div>
			{/snippet}
			{@render demoAndCode(demo, a2uiSurface)}
		</div>
	</Row>
{/snippet}

{#snippet createSurfaceJson()}
	<Row>
		<LinkH2 href="/a2ui#create-a-surface">Create a surface with JSON</LinkH2>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal xl:mt-4"
		>
			A <code>createSurface</code> message contains the surface ID, catalog ID, initial data model,
			and a flat list of components. Component IDs connect the tree: the Card references its child,
			and the Column references its children. The JSON below is the exact message used by the live
			demo.
		</p>
		<div
			class="text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 bg-kui-light-bg dark:bg-kui-dark-bg border-kui-light-gray-200 dark:border-kui-dark-gray-400 mt-4 overflow-hidden rounded-xl border xl:mt-7"
		>
			<CodeSnip code={a2uiCreateSurfaceJson} lang="json" language="language-json" />
		</div>
	</Row>
{/snippet}

{#snippet bindingsAndActions()}
	<Row>
		<LinkH2 href="/a2ui#bindings-and-actions">Bindings and actions</LinkH2>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal xl:mt-4"
		>
			Dynamic values use A2UI data paths such as <code>{'{ "@path": "/name" }'}</code>.
			Editable controls write back to the data model, and button event actions are forwarded
			through the processor's outbound listener.
		</p>
		<div class="mt-4 xl:mt-7">
			{@render demoAndCode(bindingsExample, a2uiBindings)}
		</div>
	</Row>
{/snippet}

{#snippet supportedCatalog()}
	<Row>
		<LinkH2 href="/a2ui#supported-components">Supported components</LinkH2>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-2 text-[16px] leading-6 font-normal xl:mt-4"
		>
			The initial kampsy catalog includes:
		</p>
		<ul
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-3 ml-6 list-disc space-y-1 text-[16px] leading-6"
		>
			<li>Layout: Row, Column, List, Card, Divider</li>
			<li>Content: Text, Image</li>
			<li>
				Actions and forms: Button, TextField, CheckBox, ChoicePicker, Slider, DateTimeInput
			</li>
			<li>Composition: Tabs, Modal</li>
		</ul>
		<p
			class="text-kui-light-gray-900 dark:text-kui-dark-gray-900 mt-4 text-[16px] leading-6 font-normal"
		>
			This is a focused kampsy catalog, not full A2UI Basic Catalog compatibility. Text renders
			as plain text, and catalog function calls and validation checks are not supported yet.
		</p>
	</Row>
{/snippet}

{#snippet prevAndNext()}
	<Row bottomLine={false}>
		<Pagination
			previous={{ title: "installation", href: "/installation" }}
			next={{ title: "button", href: "/button" }}
		/>
	</Row>
{/snippet}

{#snippet cont()}
	{@render pageHeader()}
	{@render overview()}
	{@render installation()}
	{@render setup()}
	{@render createSurfaceJson()}
	{@render renderSurface()}
	{@render bindingsAndActions()}
	{@render supportedCatalog()}
	{@render prevAndNext()}
{/snippet}

{#snippet aside()}
	<Aside asideDataList={asideData} />
{/snippet}

<Shell asideSlot={aside} contSlot={cont} />
