import AiSparkles from "$lib/icons/ai-sparkles.svelte"
import GridSquare from "$lib/icons/grid-square.svelte"
import type { AsideT } from "../../docs/ui/types.ts"

export const asideData: Array<AsideT> = [
	{
		title: {
			name: "foundations",
		},
		ul: [
			{
				name: "introduction",
				url: "/",
			},
			{
				name: "installation",
				url: "/installation",
			},
			{
				name: "skills",
				url: "/skills",
				badge: {
					name: "new",
					variant: "green",
					icon: AiSparkles,
				},
			},
			{
				name: "colors",
				url: "/colors",
			},
		],
	},
	{
		title: {
			name: "resources",
		},
		ul: [
			{
				name: "changelog",
				url: "/",
				badge: {
					name: "coming soon",
					variant: "inverted",
				},
			},
		],
	},
	{
		title: {
			name: "integrations",
		},
		ul: [
			{
				name: "a2ui",
				url: "/a2ui",
				badge: {
					name: "new",
					variant: "green",
					icon: GridSquare,
				},
			},
		],
	},
	{
		title: {
			name: "components",
		},
		ul: [
			{
				name: "avatar",
				url: "/avatar",
			},
			{
				name: "badge",
				url: "/badge",
			},
			{
				name: "banner",
				url: "/banner",
			},
			{
				name: "button",
				url: "/button",
			},
			{
				name: "calendar",
				url: "/calendar",
			},
			{
				name: "checkbox",
				url: "/checkbox",
			},
			{
				name: "choicebox",
				url: "/choicebox",
			},
			{
				name: "collapse",
				url: "/collapse",
			},
			{
				name: "copy button",
				url: "/copy-button",
			},
			{
				name: "description",
				url: "/description",
			},
			{
				name: "empty state",
				url: "/empty-state",
			},
			{
				name: "error",
				url: "/error",
			},
			{
				name: "input",
				url: "/input",
			},
			{
				name: "keyboard input",
				url: "/keyboard-input",
			},
			{
				name: "menu",
				url: "/menu",
			},
			{
				name: "modal",
				url: "/modal",
			},
			{
				name: "note",
				url: "/note",
			},
			{
				name: "pagination",
				url: "/pagination",
			},
			{
				name: "pill",
				url: "/badge#pill",
			},
			{
				name: "progress",
				url: "/progress",
			},
			{
				name: "project banner",
				url: "/project-banner",
			},
			{
				name: "search input",
				url: "/search-input",
			},
			{
				name: "select",
				url: "/select",
			},
			{
				name: "show more",
				url: "/show-more",
			},
			{
				name: "skeleton",
				url: "/skeleton",
			},
			{
				name: "slider",
				url: "/slider",
				badge: {
					name: "new",
					variant: "green",
				},
			},
			{
				name: "spinner",
				url: "/spinner",
			},
			{
				name: "snippet",
				url: "/snippet",
			},
			{
				name: "split button",
				url: "/split-button",
			},
			{
				name: "status dot",
				url: "/status-dot",
			},
			{
				name: "switch",
				url: "/switch",
			},
			{
				name: "table",
				url: "/table",
			},
			{
				name: "tabs",
				url: "/tabs",
			},
			{
				name: "text",
				url: "/text",
			},
			{
				name: "textarea",
				url: "/textarea",
			},
			{
				name: "theme switcher",
				url: "/theme-switcher",
			},
			{
				name: "toast",
				url: "/toast",
			},
			{
				name: "toggle",
				url: "/toggle",
			},
			{
				name: "tooltip",
				url: "/tooltip",
			},
		],
	},
]
