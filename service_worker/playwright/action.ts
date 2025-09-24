import { Page } from "playwright-crx";

export interface Action {
  type: "Click" | "Input" | "Scroll" | "Hover";
  options: {
    xpath?: string;
    value?: string;
  };
}

export const actions = async (page: Page, action: Action) => {
  const { xpath: locator } = action.options;
  switch (action.type) {
    case "Scroll":
      await scroll(page, locator);
      break;
    default:
      await actionByLocator(page, action);
  }
};

async function actionByLocator(page: Page, action: Action) {
  const { xpath: locator, value } = action.options;
  if (!locator) throw new Error("Missing locator");
  switch (action.type) {
    case "Click":
      await page.click(locator);
      break;
    case "Input":
      await page.fill(locator, value!);
      break;
    case "Hover":
      await page.hover(locator);
      break;
    default:
      throw new Error(`Unsupported action type: ${action.type}`);
  }
}

async function scroll(page: Page, locator?: string) {
  if (!locator) {
    const height: number = await page.evaluate(
      () => document.body.scrollHeight
    );
    await page.mouse.wheel(0, height);
  } else {
    await page.locator(locator).scrollIntoViewIfNeeded();
  }
}
