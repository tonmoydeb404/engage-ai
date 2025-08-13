export const STORAGE_KEYS = {
  GEMINI_API_KEY: "gemini_api_key",
} as const;

export interface StorageData {
  [STORAGE_KEYS.GEMINI_API_KEY]?: string;
}

export class ChromeStorage {
  static async get<K extends keyof StorageData>(
    key: K
  ): Promise<StorageData[K] | null> {
    try {
      const result = await chrome.storage.local.get([key]);
      return result[key] || null;
    } catch (error) {
      console.error("Error getting from storage:", error);
      return null;
    }
  }

  static async set<K extends keyof StorageData>(
    key: K,
    value: StorageData[K]
  ): Promise<boolean> {
    try {
      await chrome.storage.local.set({ [key]: value });
      return true;
    } catch (error) {
      console.error("Error setting storage:", error);
      return false;
    }
  }

  static async remove<K extends keyof StorageData>(key: K): Promise<boolean> {
    try {
      await chrome.storage.local.remove([key]);
      return true;
    } catch (error) {
      console.error("Error removing from storage:", error);
      return false;
    }
  }

  static async clear(): Promise<boolean> {
    try {
      await chrome.storage.local.clear();
      return true;
    } catch (error) {
      console.error("Error clearing storage:", error);
      return false;
    }
  }
}

export const apiKeyStorage = {
  async getApiKey(): Promise<string | null> {
    const result = await ChromeStorage.get(STORAGE_KEYS.GEMINI_API_KEY);
    return result ?? null;
  },

  async setApiKey(apiKey: string): Promise<boolean> {
    return ChromeStorage.set(STORAGE_KEYS.GEMINI_API_KEY, apiKey);
  },

  async removeApiKey(): Promise<boolean> {
    return ChromeStorage.remove(STORAGE_KEYS.GEMINI_API_KEY);
  },

  async hasApiKey(): Promise<boolean> {
    const apiKey = await this.getApiKey();
    return Boolean(apiKey?.trim().length);
  },
};
