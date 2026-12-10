import { expect, test } from "@playwright/test"

test("renders an interactive A2UI v1.0 surface with kampsy components", async ({ page }) => {
	await page.goto("/a2ui", { waitUntil: "domcontentloaded" })

	await expect(page.getByRole("heading", { name: "A2UI" })).toBeVisible()

	const titleIcon = page.locator('[data-a2ui-id="titleIcon"]')
	await expect(titleIcon).toBeVisible()
	await expect(titleIcon.locator("svg")).toHaveCount(1)
	const installCopyButton = page.getByRole("button", { name: "Copy to clipboard" }).first()
	await expect(installCopyButton).toBeVisible()
	await installCopyButton.click()
	await expect(page.getByRole("button", { name: "Copied" })).toBeVisible()

	const jsonSection = page.locator("#create-a-surface").locator("xpath=ancestor::section[1]")
	await jsonSection.getByRole("button", { name: "Show code" }).click()
	await expect(jsonSection.getByRole("button", { name: "Hide code" })).toBeVisible()
	await expect(jsonSection.locator("pre.language-json")).toContainText("createSurface")

	const submitButton = page.getByRole("button", { name: "Submit" })
	const buttonLabel = submitButton.locator(".text-current")
	await expect(buttonLabel).toBeVisible()

	const expectLabelToInheritButtonColor = async () => {
		const colors = await submitButton.evaluate(element => {
			const label = element.querySelector<HTMLElement>(".text-current")
			return {
				button: getComputedStyle(element).color,
				label: label ? getComputedStyle(label).color : undefined,
			}
		})
		expect(colors.label).toBe(colors.button)
	}

	await expectLabelToInheritButtonColor()
	await page.locator('label[for^="theme-switch-dark-"]').click()
	await expect.poll(() => page.locator("body").getAttribute("class")).toContain("dark")
	await expectLabelToInheritButtonColor()

	const nameInput = page.getByLabel("Your name")
	await expect(nameInput).toBeVisible()
	await expect(nameInput).toHaveValue("Ada")
	const nameError = page.getByText("Enter your name.", { exact: true })
	await expect(nameError).toHaveCount(0)
	await nameInput.fill("")
	await expect(nameError).toBeVisible()
	await nameInput.fill("Grace")
	await expect(nameError).toHaveCount(0)
	await page.getByText("Send me product updates", { exact: true }).click()

	const choicePicker = page.locator('[data-a2ui-id="preference"]')
	await expect(choicePicker.getByRole("radio", { name: "Email" })).toBeChecked()
	await choicePicker.getByText("Phone", { exact: true }).click()
	await expect(choicePicker.getByRole("radio", { name: "Phone" })).toBeChecked()

	const topics = page.locator('[data-a2ui-id="topics"]')
	const topicFilter = topics.getByRole("textbox", { name: "Filter Topics" })
	await expect(topics.getByRole("checkbox", { name: "Product" })).toBeChecked()
	await topicFilter.fill("des")
	await expect(topics.getByRole("checkbox", { name: "Product" })).toHaveCount(0)
	await topics.getByText("Design", { exact: true }).click()
	await expect(topics.getByRole("checkbox", { name: "Design" })).toBeChecked()
	await topicFilter.fill("")
	await expect(topics.getByRole("checkbox", { name: "Product" })).toBeChecked()

	const topicsError = page.getByText("Select at least one topic.", { exact: true })
	await topics.getByText("Product", { exact: true }).click()
	await topics.getByText("Design", { exact: true }).click()
	await expect(topicsError).toBeVisible()
	await topics.getByText("Product", { exact: true }).click()
	await topics.getByText("Design", { exact: true }).click()
	await expect(topicsError).toHaveCount(0)

	const budget = page
		.locator('[data-a2ui-id="budget"]')
		.getByRole("slider", { name: "Monthly budget", exact: true })
	await expect(budget).toHaveValue("250")
	await budget.focus()
	await budget.press("End")
	await expect(budget).toHaveValue("1000")

	const launchDate = page.getByLabel("Launch date")
	await expect(launchDate).toHaveValue("2026-12-08")
	const launchDateError = page.getByText("Choose a launch date.", { exact: true })
	await expect(launchDateError).toHaveCount(0)
	await launchDate.fill("")
	await expect(launchDateError).toBeVisible()
	await launchDate.fill("2026-12-20")
	await expect(launchDateError).toHaveCount(0)

	const moreInfo = page.locator('[data-a2ui-id="moreInfo"]')
	const notificationsTab = moreInfo.getByRole("tab", { name: "Notifications" })
	const privacyTab = moreInfo.getByRole("tab", { name: "Privacy" })
	const moreInfoPanel = moreInfo.getByRole("tabpanel")
	await expect(notificationsTab).toHaveAttribute("aria-selected", "true")
	await expect(moreInfoPanel).toContainText("We only email product updates.")
	await privacyTab.click()
	await expect(privacyTab).toHaveAttribute("aria-selected", "true")
	await expect(moreInfoPanel).toContainText("Your data stays in your workspace.")
	await privacyTab.press("ArrowLeft")
	await expect(notificationsTab).toHaveAttribute("aria-selected", "true")
	await expect(moreInfoPanel).toContainText("We only email product updates.")

	const helpTrigger = page.getByRole("button", { name: "Need help?", exact: true })
	await expect(helpTrigger).toBeVisible()
	await helpTrigger.click()
	const helpDialog = page.getByRole("dialog")
	await expect(helpDialog).toBeVisible()
	await expect(helpDialog).toContainText(
		"Send us a message and we will reply within one business day.",
	)
	await page.keyboard.press("Escape")
	await expect(helpDialog).toBeHidden()

	await submitButton.click()

	await expect(page.getByTestId("last-action")).toHaveText("Last action: contactSubmitted")
	await expect(page.getByTestId("last-action-data")).toContainText('"preference":["phone"]')
	await expect(page.getByTestId("last-action-data")).toContainText(
		'"topics":["product","design"]',
	)
	await expect(page.getByTestId("last-action-data")).toContainText('"budget":1000')
	await expect(page.getByTestId("last-action-data")).toContainText('"launchDate":"2026-12-20"')
})
