export interface ProtocolMap {
  capture(data: { tab: chrome.tabs.Tab; screen?: number }): string;
  cleanDOM(): string;
}
