<script lang="ts">
	import {
		isWritable,
		ResolvedBinding,
		sanitizeMediaUrl,
		type ComponentNode,
		type WritableBinding,
	} from "@a2ui/web_core"
	import Button from "$lib/button/button.svelte"
	import Checkbox from "$lib/checkbox/checkbox.svelte"
	import ChoiceboxGroup from "$lib/choicebox/group.svelte"
	import ChoiceboxItem from "$lib/choicebox/item.svelte"
	import Image from "$lib/image/image.svelte"
	import * as Layout from "$lib/layout/index.js"
	import type { LayoutAlign, LayoutJustify } from "$lib/layout/types.js"
	import Input from "$lib/input/input.svelte"
	import SearchInput from "$lib/input/searchInput.svelte"
	import * as Modal from "$lib/modal/index.js"
	import Slider from "$lib/slider/slider.svelte"
	import Tabs from "$lib/tabs/tabs.svelte"
	import Text from "$lib/text/text.svelte"
	import {
		dateTimeInputBound,
		fromDateTimeInputValue,
		resolveDateTimeMode,
		toDateTimeInputValue,
	} from "./datetime.js"
	import { a2uiIcon } from "./icons.js"
	import { SignalReader } from "./signal-reader.js"
	import A2UINode from "./node.svelte"

	interface Props {
		node: ComponentNode
		/** A child Text node inherits its parent Button's foreground color. */
		inheritTextColor?: boolean
		/** Called after an interactive child activates, e.g. to open a Modal trigger. */
		onActivate?: (() => void) | undefined
	}

	interface ImageOption {
		url: unknown
		description?: unknown
		fit?: string
		variant?: string
	}

	interface ChoiceOption {
		label: string
		value: string
		description?: string
	}

	interface TabItem {
		title: string
		child: ComponentNode
	}

	interface ResolvedAccessibility {
		label?: string
		description?: string
		live?: "off" | "polite" | "assertive"
		hidden: boolean
	}

	let { node, inheritTextColor = false, onActivate = undefined }: Props = $props()
	let nodePropsReader = $derived(new SignalReader(node.props))
	let nodeProps: Record<string, unknown> = $derived(nodePropsReader.current)

	function resolved<T>(value: T | ResolvedBinding<T> | unknown): T | undefined {
		if (value instanceof ResolvedBinding) return value.value as T
		return value as T | undefined
	}

	function textValue(value: unknown): string {
		const result = resolved(value)
		return typeof result === "string" ? result : ""
	}

	function childNode(value: unknown): ComponentNode | undefined {
		if (typeof value === "object" && value !== null && "type" in value && "props" in value) {
			return value as ComponentNode
		}
		return undefined
	}

	function childNodes(value: unknown): ComponentNode[] {
		return Array.isArray(value)
			? value.map(childNode).filter((child): child is ComponentNode => child !== undefined)
			: []
	}

	function writeBinding(binding: unknown, value: unknown) {
		if (binding instanceof ResolvedBinding && isWritable(binding)) {
			;(binding as WritableBinding<unknown>).set(value)
		}
	}

	function runAction(value: unknown) {
		if (typeof value === "function") {
			void (value as () => unknown)()
		}
	}

	function accessibilityAttributes(): ResolvedAccessibility | undefined {
		const accessibility = (nodeProps["@accessibility"] ?? nodeProps.accessibility) as
			| Record<string, unknown>
			| undefined
		if (!accessibility) return undefined

		return {
			label: textValue(accessibility.label),
			description: textValue(accessibility.description),
			live: liveValue(resolved(accessibility.live)),
			hidden: resolved(accessibility.hidden) === true,
		}
	}

	function liveValue(value: unknown): "off" | "polite" | "assertive" | undefined {
		return value === "off" || value === "polite" || value === "assertive" ? value : undefined
	}

	function imageFit(value: unknown): "contain" | "cover" | "fill" | "none" | "scale-down" {
		if (
			value === "contain" ||
			value === "cover" ||
			value === "none" ||
			value === "scaleDown"
		) {
			return value === "scaleDown" ? "scale-down" : value
		}
		return "fill"
	}

	function imageSize(
		value: unknown,
	): "icon" | "avatar" | "small" | "medium" | "large" | "header" {
		if (value === "icon" || value === "avatar" || value === "header") return value
		if (value === "smallFeature") return "small"
		if (value === "largeFeature") return "large"
		return "medium"
	}

	function layoutAlign(value: unknown): LayoutAlign {
		return value === "start" || value === "center" || value === "end" ? value : "stretch"
	}

	function layoutJustify(value: unknown): LayoutJustify {
		if (value === "center" || value === "end") return value
		if (value === "spaceBetween" || value === "stretch") return "space-between"
		if (value === "spaceAround") return "space-around"
		if (value === "spaceEvenly") return "space-evenly"
		return "start"
	}

	function choiceOptions(value: unknown): ChoiceOption[] {
		const options = resolved(value)
		if (!Array.isArray(options)) return []

		return options.flatMap(option => {
			if (typeof option !== "object" || option === null) return []
			const entry = option as Record<string, unknown>
			const optionValue = entry.value
			if (typeof optionValue !== "string") return []
			return [
				{
					label: textValue(entry.label),
					value: optionValue,
					description: textValue(entry.description) || undefined,
				},
			]
		})
	}

	function stringList(value: unknown): string[] {
		const current = resolved(value)
		if (Array.isArray(current)) {
			return current.filter((item): item is string => typeof item === "string")
		}
		return typeof current === "string" ? [current] : []
	}

	function tabOptions(value: unknown): TabItem[] {
		const tabs = resolved(value)
		if (!Array.isArray(tabs)) return []

		return tabs.flatMap(tab => {
			if (typeof tab !== "object" || tab === null) return []
			const entry = tab as Record<string, unknown>
			const child = childNode(entry.child)
			if (!child) return []
			return [{ title: textValue(entry.title), child }]
		})
	}

	function writeChoice(binding: unknown, values: string[]) {
		writeBinding(binding, values)
	}

	function handleChoiceChange(
		value: string | Array<string>,
		multiple: boolean,
		binding: unknown,
	) {
		if (multiple) {
			writeChoice(binding, Array.isArray(value) ? value : [value])
			return
		}

		const selected = Array.isArray(value) ? value[0] : value
		writeChoice(binding, selected ? [selected] : [])
	}

	function validationError(): string | undefined {
		const errors = nodeProps.validationErrors
		return Array.isArray(errors) && typeof errors[0] === "string" ? errors[0] : undefined
	}

	const inputId = $props.id()
	let accessibility = $derived(accessibilityAttributes())
	let a11yLabel = $derived(accessibility?.label || undefined)
	let a11yDescription = $derived(accessibility?.description || undefined)

	let filterText = $state("")
	let activeTabIndex = $state(0)
	let modalActive = $state(false)
	let choiceLabel = $derived(textValue(nodeProps.label))
	let choiceMultiple = $derived(nodeProps.variant === "multipleSelection")
	let choiceSelected = $derived(stringList(nodeProps.value))
	let choiceFilterable = $derived(resolved(nodeProps.filterable) === true)
	let choiceOptionsList = $derived(choiceOptions(nodeProps.options))
	let visibleChoiceOptions = $derived.by(() => {
		const query = filterText.trim().toLowerCase()
		if (!query) return choiceOptionsList
		return choiceOptionsList.filter(option => option.label.toLowerCase().includes(query))
	})
</script>

{#snippet renderChild(
	child: ComponentNode | undefined,
	inheritColor: boolean,
	activate: (() => void) | undefined = undefined,
)}
	{#if child}
		<A2UINode node={child} inheritTextColor={inheritColor} onActivate={activate} />
	{/if}
{/snippet}

{#snippet renderChildren(
	children: ComponentNode[],
	activate: (() => void) | undefined = undefined,
)}
	{#each children as child (child.instanceId)}
		<A2UINode node={child} {inheritTextColor} onActivate={activate} />
	{/each}
{/snippet}

{#snippet renderListChildren(
	children: ComponentNode[],
	activate: (() => void) | undefined = undefined,
)}
	{#each children as child (child.instanceId)}
		<div role="listitem">
			<A2UINode node={child} {inheritTextColor} onActivate={activate} />
		</div>
	{/each}
{/snippet}

{#if accessibility?.hidden}
	<div hidden aria-hidden="true"></div>
{:else if node.state !== "resolved"}
	<div role="status" class="text-kui-light-gray-700 dark:text-kui-dark-gray-700">
		Component is loading or unavailable.
	</div>
{:else if node.type === "Text"}
	<span
		role={a11yLabel ? "group" : undefined}
		aria-label={a11yLabel}
		{...{ "aria-description": a11yDescription }}
		aria-live={accessibility?.live}
	>
		{#if inheritTextColor}
			<span class="text-current">{textValue(nodeProps.text)}</span>
		{:else}
			<Text variant={nodeProps.variant === "caption" ? "label-12" : "copy-14"}>
				{textValue(nodeProps.text)}
			</Text>
		{/if}
	</span>
{:else if node.type === "Image"}
	{@const image = nodeProps as unknown as ImageOption}
	{@const safeUrl = sanitizeMediaUrl(textValue(image.url))}
	{#if safeUrl}
		<Image
			src={safeUrl}
			alt={a11yLabel || textValue(image.description)}
			fit={imageFit(image.fit)}
			size={imageSize(image.variant)}
			aria-description={a11yDescription}
		/>
	{/if}
{:else if node.type === "Icon"}
	{@const iconValue = resolved(nodeProps.name)}
	{@const Icon = a2uiIcon(typeof iconValue === "string" ? iconValue : undefined)}
	<div
		data-a2ui-component="Icon"
		data-a2ui-id={node.componentId}
		class="inline-flex items-center justify-center"
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
		role={a11yLabel ? "img" : undefined}
		aria-label={a11yLabel}
		{...{ "aria-description": a11yDescription }}
	>
		{#if Icon}
			<Icon size={20} aria-hidden="true" />
		{/if}
	</div>
{:else if node.type === "Row"}
	<Layout.Row
		justify={layoutJustify(nodeProps.justify)}
		align={layoutAlign(nodeProps.align)}
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
		role={a11yLabel ? "group" : undefined}
		aria-label={a11yLabel}
		aria-description={a11yDescription}
		aria-live={accessibility?.live}
	>
		{@render renderChildren(childNodes(nodeProps.children), onActivate)}
	</Layout.Row>
{:else if node.type === "Column"}
	<Layout.Column
		justify={layoutJustify(nodeProps.justify)}
		align={layoutAlign(nodeProps.align)}
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
		role={a11yLabel ? "group" : undefined}
		aria-label={a11yLabel}
		aria-description={a11yDescription}
		aria-live={accessibility?.live}
	>
		{@render renderChildren(childNodes(nodeProps.children), onActivate)}
	</Layout.Column>
{:else if node.type === "List"}
	<Layout.List
		direction={nodeProps.direction === "horizontal" ? "horizontal" : "vertical"}
		align={layoutAlign(nodeProps.align)}
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
		aria-label={a11yLabel}
		aria-description={a11yDescription}
		aria-live={accessibility?.live}
	>
		{@render renderListChildren(childNodes(nodeProps.children), onActivate)}
	</Layout.List>
{:else if node.type === "Card"}
	<Layout.Card
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
		role={a11yLabel ? "group" : undefined}
		aria-label={a11yLabel}
		aria-description={a11yDescription}
		aria-live={accessibility?.live}
	>
		{@render renderChild(childNode(nodeProps.child), inheritTextColor, onActivate)}
	</Layout.Card>
{:else if node.type === "Divider"}
	<Layout.Divider
		axis={nodeProps.axis === "vertical" ? "vertical" : "horizontal"}
		aria-label={a11yLabel}
		aria-description={a11yDescription}
		aria-live={accessibility?.live}
	/>
{:else if node.type === "Button"}
	<Button
		variant={nodeProps.variant === "borderless"
			? "tertiary"
			: nodeProps.variant === "default"
				? "secondary"
				: "default"}
		disabled={nodeProps.isValid === false}
		aria-label={a11yLabel}
		aria-description={a11yDescription}
		onclick={() => {
			runAction(nodeProps.action)
			onActivate?.()
		}}
	>
		{@render renderChild(childNode(nodeProps.child), true)}
	</Button>
{:else if node.type === "TextField"}
	{@const fieldValue = resolved(nodeProps.value)}
	{@const value = typeof fieldValue === "string" ? fieldValue : ""}
	{@const label = textValue(nodeProps.label)}
	{@const placeholder = textValue(nodeProps.placeholder)}
	{@const error = validationError()}
	{#if nodeProps.variant === "longText"}
		<label class="flex w-full flex-col gap-2 text-sm" for={inputId}>
			{label}
			<textarea
				id={inputId}
				{value}
				{placeholder}
				aria-label={a11yLabel}
				{...{ "aria-description": a11yDescription }}
				aria-invalid={error ? "true" : undefined}
				class="border-kui-light-gray-400 bg-kui-light-bg text-kui-light-gray-1000 dark:border-kui-dark-gray-400 dark:bg-kui-dark-bg dark:text-kui-dark-gray-1000 min-h-24 w-full rounded-md border px-3 py-2"
				oninput={event => writeBinding(nodeProps.value, event.currentTarget.value)}></textarea>
			{#if error}<span class="text-kui-light-red-800 dark:text-kui-dark-red-800">{error}</span
				>{/if}
		</label>
	{:else}
		<Input
			id={inputId}
			{value}
			{label}
			{placeholder}
			type={nodeProps.variant === "number"
				? "number"
				: nodeProps.variant === "obscured"
					? "password"
					: "text"}
			{error}
			aria-label={a11yLabel}
			aria-description={a11yDescription}
			oninput={event => writeBinding(nodeProps.value, event.currentTarget.value)}
		/>
	{/if}
{:else if node.type === "CheckBox"}
	{@const checked = resolved(nodeProps.value) === true}
	{@const error = validationError()}
	<div data-a2ui-component="CheckBox" data-a2ui-id={node.componentId} class="w-full">
		<Checkbox
			{checked}
			aria-label={a11yLabel}
			aria-description={a11yDescription}
			aria-invalid={error ? "true" : undefined}
			onchange={event => writeBinding(nodeProps.value, event.currentTarget.checked)}
		>
			{textValue(nodeProps.label)}
		</Checkbox>
		{#if error}
			<p class="text-kui-light-red-900 dark:text-kui-dark-red-900 mt-2 text-sm" role="alert">
				{error}
			</p>
		{/if}
	</div>
{:else if node.type === "ChoicePicker"}
	{@const choiceError = validationError()}
	<div data-a2ui-component="ChoicePicker" data-a2ui-id={node.componentId} class="w-full">
		{#if choiceFilterable}
			<div class="mb-3">
				<SearchInput
					bind:value={filterText}
					placeholder="Filter options"
					aria-label={choiceLabel ? `Filter ${choiceLabel}` : "Filter options"}
				/>
			</div>
		{/if}

		<ChoiceboxGroup
			type={choiceMultiple ? "checkbox" : "radio"}
			label={choiceLabel || undefined}
			showLabel={Boolean(choiceLabel)}
			listClassName="flex-col gap-2"
			value={choiceMultiple ? choiceSelected : (choiceSelected[0] ?? "")}
			aria-label={a11yLabel || choiceLabel || undefined}
			{...{ "aria-description": a11yDescription }}
			aria-invalid={choiceError ? "true" : undefined}
			onchange={value => handleChoiceChange(value, choiceMultiple, nodeProps.value)}
		>
			{#each visibleChoiceOptions as option (option.value)}
				<ChoiceboxItem
					value={option.value}
					title={option.label}
					description={option.description}
				/>
			{/each}
		</ChoiceboxGroup>
		{#if choiceError}
			<p class="text-kui-light-red-900 dark:text-kui-dark-red-900 mt-2 text-sm" role="alert">
				{choiceError}
			</p>
		{/if}
	</div>
{:else if node.type === "Slider"}
	{@const min =
		typeof nodeProps.min === "number" && Number.isFinite(nodeProps.min) ? nodeProps.min : 0}
	{@const max =
		typeof nodeProps.max === "number" && Number.isFinite(nodeProps.max) && nodeProps.max > min
			? nodeProps.max
			: min + 100}
	{@const sliderValue = resolved(nodeProps.value)}
	{@const value =
		typeof sliderValue === "number" && Number.isFinite(sliderValue) ? sliderValue : min}
	{@const steps =
		typeof nodeProps.steps === "number" &&
		Number.isInteger(nodeProps.steps) &&
		nodeProps.steps >= 1
			? nodeProps.steps
			: undefined}
	{@const sliderError = validationError()}
	<div
		data-a2ui-component="Slider"
		data-a2ui-id={node.componentId}
		class="w-full"
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
	>
		<Slider
			label={textValue(nodeProps.label) || undefined}
			value={[value]}
			{min}
			{max}
			step={steps ? (max - min) / steps : "any"}
			aria-label={a11yLabel || undefined}
			aria-description={a11yDescription}
			onValueChange={values => writeBinding(nodeProps.value, values[0] ?? value)}
		/>
		{#if sliderError}
			<p class="text-kui-light-red-900 dark:text-kui-dark-red-900 mt-2 text-sm" role="alert">
				{sliderError}
			</p>
		{/if}
	</div>
{:else if node.type === "DateTimeInput"}
	{@const mode = resolveDateTimeMode(
		resolved(nodeProps.enableDate),
		resolved(nodeProps.enableTime),
	)}
	{@const dateTimeValue = toDateTimeInputValue(textValue(nodeProps.value), mode)}
	<div
		data-a2ui-component="DateTimeInput"
		data-a2ui-id={node.componentId}
		class="w-full"
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
	>
		<Input
			type={mode}
			value={dateTimeValue}
			label={textValue(nodeProps.label) || undefined}
			min={dateTimeInputBound(resolved(nodeProps.min), mode)}
			max={dateTimeInputBound(resolved(nodeProps.max), mode)}
			error={validationError()}
			aria-label={a11yLabel}
			aria-description={a11yDescription}
			oninput={event =>
				writeBinding(nodeProps.value, fromDateTimeInputValue(event.currentTarget.value, mode))}
		/>
	</div>
{:else if node.type === "Tabs"}
	{@const tabItems = tabOptions(nodeProps.tabs)}
	{@const selectedIndex = Math.min(activeTabIndex, Math.max(0, tabItems.length - 1))}
	{@const kampsyTabs = tabItems.map((tab, index) => ({ title: tab.title, value: `${index}` }))}
	<div
		data-a2ui-component="Tabs"
		data-a2ui-id={node.componentId}
		class="w-full"
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
	>
		{#if kampsyTabs.length > 0}
			<Tabs
				id={`${inputId}-tabs`}
				panelId={`${inputId}-tabs-panel`}
				tabs={kampsyTabs}
				selected={`${selectedIndex}`}
				onchange={value => (activeTabIndex = Number(value))}
				aria-label={a11yLabel}
			/>
			<div
				id={`${inputId}-tabs-panel`}
				role="tabpanel"
				aria-labelledby={`${inputId}-tabs-${selectedIndex}`}
				class="mt-4"
			>
				{@render renderChild(tabItems[selectedIndex]?.child, inheritTextColor)}
			</div>
		{:else}
			<div role="status" class="text-kui-light-gray-700 dark:text-kui-dark-gray-700">
				Tabs requires at least one tab.
			</div>
		{/if}
	</div>
{:else if node.type === "Modal"}
	{@const trigger = childNode(nodeProps.trigger)}
	{@const modalContent = childNode(nodeProps.content)}
	<div
		data-a2ui-component="Modal"
		data-a2ui-id={node.componentId}
		class="w-full"
		style={typeof nodeProps.weight === "number" ? `flex-grow:${nodeProps.weight}` : undefined}
	>
		{@render renderChild(trigger, inheritTextColor, () => (modalActive = true))}
		<Modal.Root bind:active={modalActive}>
			<Modal.Content>
				<Modal.Body>
					{#if a11yLabel}
						<Modal.Header>
							<Modal.Title>{a11yLabel}</Modal.Title>
						</Modal.Header>
					{/if}
					{@render renderChild(modalContent, inheritTextColor)}
				</Modal.Body>
			</Modal.Content>
		</Modal.Root>
	</div>
{:else}
	<div role="status" class="text-kui-light-gray-700 dark:text-kui-dark-gray-700">
		Unsupported kampsy A2UI component: {node.type}
	</div>
{/if}
