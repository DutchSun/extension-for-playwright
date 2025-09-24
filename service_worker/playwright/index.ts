import { crx, CrxApplication, Page } from "playwright-crx";
import { screenshot } from "./screenshot";
import { actions } from "./action";
import type { Action } from "./action";

class Playwright {
  private _cr: CrxApplication | null = null;
  private _pw = new Map<number, Page>();

  private async start(incognito?: boolean) {
    if (this._cr) return this._cr;

    this._cr = await crx.start({ incognito });

    this._cr.addListener("detached", (tabId) => {
      this._pw.delete(tabId);
    });

    return this._cr;
  }

  async attach(tab: chrome.tabs.Tab) {
    if (tab.url?.startsWith("chrome://")) {
      const windowId = tab.windowId;
      tab = await chrome.tabs.create({ windowId, url: "about:blank" });
    }

    let page = this._pw.get(tab.id!);

    if (page) return page;

    const crxApp = await this.start();
    page = await crxApp.attach(tab.id!);

    this._pw.set(tab.id!, page);
    return page;
  }

  async screenshot(tab: chrome.tabs.Tab, screen?: number) {
    const page = await this.attach(tab);
    return await screenshot(page, screen);
  }

  async action(tab: chrome.tabs.Tab, action: Action) {
    const page = await this.attach(tab);
    return await actions(page, action);
  }
}

export const playwright = new Playwright();
