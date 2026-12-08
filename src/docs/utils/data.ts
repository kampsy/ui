import AiSparkles from "$lib/icons/ai-sparkles.svelte"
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
				badge: {
					name: "updated",
					variant: "purple",
				},
			},
			{
				name: "badge",
				url: "/badge",
				badge: {
					name: "updated",
					variant: "purple",
				},
			},
			{
				name: "banner",
				url: "/banner",
				badge: {
					name: "new",
					variant: "green",
				},
			},
			{
				name: "button",
				url: "/button",
				badge: {
					name: "updated",
					variant: "purple",
				},
			},
			{
				name: "calendar",
				url: "/calendar",
			},
			{
				name: "checkbox",
				url: "/checkbox",
				badge: {
					name: "updated",
					variant: "purple",
				},
			},
			{
				name: "choicebox",
				url: "/choicebox",
				badge: {
					name: "updated",
					variant: "purple",
				},
			},
			{
				name: "collapse",
				url: "/collapse",
			},
			{
				name: "copy button",
				url: "/copy-button",
				badge: {
					name: "new",
					variant: "green",
				},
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
				badge: {
					name: "updated",
					variant: "purple",
				},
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
				badge: {
					name: "updated",
					variant: "purple",
				},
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
				badge: {
					name: "new",
					variant: "green",
				},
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
				badge: {
					name: "new",
					variant: "green",
				},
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
