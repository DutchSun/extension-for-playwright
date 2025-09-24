import { onMessage } from "@/service_worker/protocol";
import { playwright } from "@/service_worker/playwright";

export default defineBackground(() => {
  onMessage("capture", async ({ data }) => {
    const capture = await playwright.screenshot(data.tab, data.screen);
    return capture;
  });

  onMessage("cleanDOM", ({ data }) => {
    return "Clean DOM";
  });

  console.log("Hello background!", { id: browser.runtime.id });
});
