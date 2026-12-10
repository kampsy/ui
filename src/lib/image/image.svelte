<script lang="ts">
	import type { ImageFit, ImageProps, ImageSize } from "./types.js"

	let {
		alt,
		class: klass,
		fit = "cover",
		size = "medium",
		src,
		...rest
	}: ImageProps = $props()

	const sizeClasses: Record<ImageSize, string> = {
		icon: "size-6",
		avatar: "size-10 rounded-full",
		small: "max-h-32 max-w-48",
		medium: "max-h-64 max-w-80",
		large: "max-h-96 w-full",
		header: "max-h-80 w-full",
	}

	const fitClasses: Record<ImageFit, string> = {
		contain: "object-contain",
		cover: "object-cover",
		fill: "object-fill",
		none: "object-none",
		"scale-down": "object-scale-down",
	}
</script>

<img {...rest} {src} {alt} class={[fitClasses[fit], sizeClasses[size], klass]} />
