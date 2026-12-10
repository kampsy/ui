<script lang="ts">
	import { Tooltip } from "$lib/index.js"
	import type { Component } from "svelte"

	interface Props {
		disabled?: boolean | undefined
		id?: string | undefined
		onchange?: ((value: string) => void) | undefined
		panelId?: string | undefined
		selected?: string | undefined
		tabs?:
			| Array<{
					title: string
					value: string
					icon?: Component
					disabled?: boolean
					tooltip?: string
			  }>
			| undefined
		type?: "default" | "secondary"
		"aria-label"?: string | undefined
	}
	let {
		disabled = false,
		id = undefined,
		onchange = undefined,
		panelId = undefined,
		selected = $bindable(""),
		tabs = undefined,
		type = "default",
		"aria-label": ariaLabel = undefined,
	}: Props = $props()

	const fallbackId = $props.id()
	let baseId = $derived(id ?? fallbackId)

	function selectTab(value: string) {
		selected = value
		onchange?.(value)
	}

	function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLDivElement }) {
		if (!tabs?.length) return
		if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return

		event.preventDefault()
		const buttons = Array.from(
			event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
		).filter(button => !button.disabled)
		if (buttons.length === 0) return

		const current =
			document.activeElement instanceof HTMLButtonElement
				? buttons.indexOf(document.activeElement)
				: -1
		const active = buttons.findIndex(button => button.getAttribute("aria-selected") === "true")
		const index = current >= 0 ? current : active >= 0 ? active : 0
		let next = index

		if (event.key === "ArrowRight") next = (index + 1) % buttons.length
		if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length
		if (event.key === "Home") next = 0
		if (event.key === "End") next = buttons.length - 1

		const button = buttons[next]
		button.focus()
		const value = button.dataset.tabValue
		if (value !== undefined) selectTab(value)
	}

	let focusableValue = $derived.by(() => {
		if (!tabs?.length) return ""
		const isEnabled = (tab: { disabled?: boolean }) => !disabled && !tab.disabled
		if (tabs.some(tab => tab.value === selected && isEnabled(tab))) return selected

		return tabs.find(isEnabled)?.value ?? ""
	})

	function tabIndex(tab: { value: string; disabled?: boolean }): number {
		if (disabled || tab.disabled) return -1
		return tab.value === focusableValue ? 0 : -1
	}

	const isSelected = (value: string) => {
		if (value === selected) {
			return true
		}
		return false
	}

	const tabButtonFunc = (
		isActive: boolean,
		isDisabled: boolean,
		isDisabledSpecific: boolean | undefined,
	): string => {
		if (type === "secondary") {
			// if the tab is disabled does not matter if active or not
			if (isDisabled || isDisabledSpecific) {
				return `cursor-not-allowed px-1.5 py-1 text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 rounded-md bg-kui-light-gray-alpha-400 
            dark:bg-kui-dark-gray-alpha-400`
			}

			if (isActive) {
				return `px-1.5 py-1 text-kui-light-bg dark:text-kui-dark-bg rounded-md bg-kui-light-gray-1000 
                dark:bg-kui-dark-gray-1000 cursor-pointer`
			}
			return `px-1.5 py-1 text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 rounded-md bg-kui-light-gray-alpha-400 
            dark:bg-kui-dark-gray-alpha-400 hover:bg-kui-light-gray-300 dark:hover:bg-kui-dark-gray-300 cursor-pointer`
		}

		if (type === "default") {
			if (isActive) {
				// Active but the tab is disabled
				if (isDisabled || isDisabledSpecific) {
					return `cursor-not-allowed px-[2px] py-3 border-b-2 border-kui-light-gray-1000 dark:border-kui-dark-gray-1000 
                text-kui-light-gray-900 dark:text-kui-dark-gray-900`
				}
				return `px-[2px] py-3 border-b-2 border-kui-light-gray-1000 dark:border-kui-dark-gray-1000 
                text-kui-light-gray-1000 dark:text-kui-dark-gray-1000 cursor-pointer`
			}

			// Not active and the tab is disabled
			if (isDisabled || isDisabledSpecific) {
				return `cursor-not-allowed px-[2px] py-3 border-b-2 border-transparent text-kui-light-gray-900 
                dark:text-kui-dark-gray-900`
			}
			return `px-[2px] py-3 border-b-2 border-transparent text-kui-light-gray-900 dark:text-kui-dark-gray-900 
            hover:text-kui-light-gray-1000 dark:hover:text-kui-dark-gray-1000 cursor-pointer`
		}

		return ""
	}

	let contClass = $derived.by(() => {
		if (type === "secondary") {
			return "gap-3"
		}
		return "gap-6 border-b border-kui-light-gray-200 dark:border-kui-dark-gray-400"
	})
</script>

{#snippet tabButton(
	isActive: boolean,
	tab: {
		title: string
		value: string
		icon?: Component
		disabled?: boolean
		tooltip?: string
	},
	index: number,
)}
	<button
		id={`${baseId}-${index}`}
		role="tab"
		aria-selected={isActive}
		aria-controls={panelId}
		tabindex={tabIndex(tab)}
		data-tab-value={tab.value}
		disabled={disabled || tab.disabled}
		onclick={() => selectTab(tab.value)}
		class="flex items-center justify-center gap-x-[6px] text-xs transition-all {isActive
			? 'tab-active'
			: 'tab-inactive'} {tabButtonFunc(isActive, disabled, tab.disabled)} "
	>
		{#if tab.icon}
			{@const Icon = tab.icon}
			<div class="flex h-4 w-4 items-center justify-center">
				<div class="h-4 w-4">
					<Icon />
				</div>
			</div>
		{/if}
		{tab.title}
	</button>
{/snippet}

<div
	id={baseId}
	role="tablist"
	tabindex="-1"
	aria-label={ariaLabel}
	onkeydown={handleKeydown}
	class="flex w-full items-center {contClass}"
>
	{#if tabs}
		{#each tabs as tab, index (tab.value)}
			<div class="-mb-px">
				{#if tab.disabled}
					<Tooltip text={tab.tooltip}>
						{@render tabButton(isSelected(tab.value), tab, index)}
					</Tooltip>
				{:else}
					{@render tabButton(isSelected(tab.value), tab, index)}
				{/if}
			</div>
		{/each}
	{/if}
</div>

<style>
	:global(.dark) .tab-active {
		border-bottom-color: var(--color-kui-dark-gray-1000);
	}

	:global(.dark) .tab-inactive {
		border-bottom-color: transparent;
	}
</style>
