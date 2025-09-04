// Simple preload script for desktop app
console.log("Preload script loaded");

// For now, let's just provide a simple API to the renderer
declare global {
  interface Window {
    electronAPI: {
      getPlatform: () => string;
    };
  }
}

// Simple electron API exposure
(window as any).electronAPI = {
  getPlatform: () => process.platform
};
