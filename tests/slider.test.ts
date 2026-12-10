import { expect, test } from "@playwright/test"

test("slider supports single, range, committed, and disabled states", async ({ page }) => {
	await page.goto("/slider", { waitUntil: "domcontentloaded" })

	await expect(page.getByRole("heading", { name: "Slider" })).toBeVisible()

	const single = page.getByRole("slider", { name: "Value", exact: true })
	await expect(single).toHaveValue("50")
	await single.focus()
	await single.press("ArrowRight")
	await expect(single).toHaveValue("51")

	const labelled = page.getByRole("slider", { name: "Volume", exact: true })
	await expect(labelled).toHaveValue("40")
	await labelled.focus()
	await labelled.press("ArrowLeft")
	await expect(labelled).toHaveValue("39")

	const labelledGroup = labelled.locator("xpath=..")
	const labelledBox = await labelledGroup.boundingBox()
	expect(labelledBox).not.toBeNull()
	if (labelledBox) {
		await labelledGroup.click({
			position: { x: labelledBox.width * 0.75, y: labelledBox.height / 2 },
		})
	}
	await expect(labelled).toHaveValue("75")

	const maxThumb = page.getByRole("slider", { name: "Maximum value", exact: true }).first()
	await expect(maxThumb).toHaveValue("75")
	await maxThumb.focus()
	await maxThumb.press("ArrowLeft")
	await expect(maxThumb).toHaveValue("74")
	await expect(
		page.getByRole("spinbutton", { name: "Maximum value", exact: true }).first(),
	).toHaveValue("74")

	const commitSlider = page.getByRole("slider", { name: "Drag then release", exact: true })
	await expect(page.getByTestId("slider-committed")).toHaveText("Last committed: 50")
	await commitSlider.focus()
	await commitSlider.press("ArrowRight")
	await expect(page.getByTestId("slider-committed")).toHaveText("Last committed: 51")

	const disabledThumb = page.getByRole("slider", { name: "Minimum value", exact: true }).nth(1)
	await expect(disabledThumb).toBeDisabled()
})
