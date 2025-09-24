export const local = {
  set: async (name: string, value: string) => {
    await chrome.storage.local.set({ [name]: value });
    return Promise.resolve(true);
  },
  get: async (name: string) => {
    const result = await chrome.storage.local.get([name]);
    if (!result[name]) {
      throw new Error(`Chrome.local.get: "${name}" not found`);
    }
    return result[name];
  },
  remove: async (name: string) => {
    await chrome.storage.local.remove(name);
    return Promise.resolve(true);
  },
};
