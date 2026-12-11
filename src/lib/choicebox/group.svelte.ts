/**
 * Creates a state manager for a Choicebox.Group component.
 *
 * The state manager is stored in the global state with the key 'choicebox'.
 *
 * @param {Object} initial the initial state of the Choicebox.Group
 * @param {string | Array<string>} initial.selected the initially selected value of the Choicebox.Group
 * @param {string} initial.name the name of the Choicebox.Group
 * @param {'radio' | 'checkbox'} initial.type the type of the Choicebox.Group
 * @param {boolean} initial.disabledParent whether the Choicebox.Group is disabled
 * @returns {Object} an object with a getter and setter for the selected value of the Choicebox.Group
 */
export function normalizeGroupValue(
	type: "radio" | "checkbox",
	value: string | Array<string> | undefined,
): string | Array<string> {
	if (type === "checkbox") {
		if (Array.isArray(value)) return [...value]
		return value ? [value] : []
	}

	if (Array.isArray(value)) return value[0] ?? ""
	return value ?? ""
}

export function sameGroupValue(
	a: string | Array<string> | undefined,
	b: string | Array<string> | undefined,
): boolean {
	if (Array.isArray(a) && Array.isArray(b)) {
		return a.length === b.length && a.every((value, index) => value === b[index])
	}
	return a === b
}

export function createGroupState(initial: {
	selected: string | Array<string> | undefined
	name: string
	type: "radio" | "checkbox"
	disabledParent: boolean
	onchange?: (value: string | Array<string>) => void
}) {
	let selected = $state(normalizeGroupValue(initial.type, initial.selected))

	function get() {
		return selected
	}
	function set(value: string | Array<string>, emitChange = true) {
		selected = value
		if (emitChange) initial.onchange?.(value)
	}

	return {
		name: initial.name,
		get type() {
			return initial.type
		},
		get disabledParent() {
			return initial.disabledParent
		},
		get,
		set,
	}
}
