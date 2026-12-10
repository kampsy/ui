import { expect, test } from "@playwright/test"

test("tabs only show the active indicator in dark mode", async ({ page }) => {
	await page.goto("/tabs", { waitUntil: "domcontentloaded" })

	const tablist = page.getByRole("tablist").first()
	await page.locator('label[for^="theme-switch-dark-"]').click()
	await expect.poll(() => page.locator("body").getAttribute("class")).toContain("dark")

	const tabs = tablist.getByRole("tab")
	const activeBorder = await tabs
		.nth(0)
		.evaluate(element => getComputedStyle(element).borderBottomColor)
	const inactiveBorders = await tabs.evaluateAll(elements =>
		elements.slice(1).map(element => getComputedStyle(element).borderBottomColor),
	)

	expect(activeBorder).not.toBe("rgba(0, 0, 0, 0)")
	expect(inactiveBorders).toEqual(["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0)"])

	const enabledCursor = await tabs.nth(0).evaluate(element => getComputedStyle(element).cursor)
	const disabledCursor = await page
		.getByRole("tablist")
		.nth(1)
		.getByRole("tab")
		.first()
		.evaluate(element => getComputedStyle(element).cursor)

	expect(enabledCursor).toBe("pointer")
	expect(disabledCursor).toBe("not-allowed")
})
