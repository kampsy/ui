import {
	effect,
	getValue,
	type MessageProcessor,
	type Signal,
	type SurfaceModel,
} from "@a2ui/web_core"
import { createSubscriber } from "svelte/reactivity"

/** Bridges an A2UI signal into Svelte's reactive tracking. */
export class SignalReader<T> {
	#signal: Signal<T>
	#subscribe: () => void

	constructor(signal: Signal<T>) {
		this.#signal = signal
		this.#subscribe = createSubscriber(update => {
			return effect(() => {
				getValue(this.#signal)
				update()
			})
		})
	}

	get current(): T {
		this.#subscribe()
		return getValue(this.#signal)
	}
}

/** Tracks a surface that may be created or deleted after the renderer mounts. */
export class SurfaceReader {
	#processor: MessageProcessor
	#surfaceId: string
	#subscribe: () => void

	constructor(processor: MessageProcessor, surfaceId: string) {
		this.#processor = processor
		this.#surfaceId = surfaceId
		this.#subscribe = createSubscriber(update => {
			const created = this.#processor.onSurfaceCreated(surface => {
				if (surface.id === this.#surfaceId) update()
			})
			const deleted = this.#processor.onSurfaceDeleted(id => {
				if (id === this.#surfaceId) update()
			})

			return () => {
				created.unsubscribe()
				deleted.unsubscribe()
			}
		})
	}

	get current(): SurfaceModel | undefined {
		this.#subscribe()
		return this.#processor.getSurface(this.#surfaceId)
	}
}
