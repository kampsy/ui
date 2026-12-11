import {
	MessageProcessor,
	type ActionListener,
	type MessageProcessorOptions,
} from "@a2ui/web_core"
import { kampsyA2UICatalog } from "./catalog.js"

export interface CreateA2UIProcessorOptions extends Omit<MessageProcessorOptions, "version"> {
	onAction?: ActionListener
}

/** Creates an A2UI v1.0 processor configured with the kampsy component catalog. */
export function createA2UIProcessor({
	onAction,
	...options
}: CreateA2UIProcessorOptions = {}): MessageProcessor {
	return new MessageProcessor([kampsyA2UICatalog], onAction, {
		version: "1.0",
		...options,
	})
}
