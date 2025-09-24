import { Page } from "playwright-crx";

interface Win {
  width: number;
  height: number;
  scrollHeight: number;
  scrollY: number;
  pixelRatio: number;
}

export const screenshot = async (page: Page, screen: number = 1) => {
  const win: Win = await page.evaluate(() => {
    return {
      width: window.innerWidth,
      height: window.innerHeight,
      scrollY: window.scrollY,
    };
  });

  const options =
    screen === 1
      ? {}
      : {
          clip: {
            x: 0,
            y: win.scrollY,
            width: win.width,
            height: win.height * screen,
          },
          fullPage: true,
        };

  const capture = await page.screenshot({ type: "png", ...options });

  return capture.toString("base64");
};
