declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export const checkApiKey = async (): Promise<boolean> => {
  if (typeof window === 'undefined' || !window.aistudio) return false;
  return await window.aistudio.hasSelectedApiKey();
};

export const openApiKeySelector = async (): Promise<void> => {
  if (typeof window === 'undefined' || !window.aistudio) return;
  await window.aistudio.openSelectKey();
};
