# Dev Journey

## 2026-11-30

- Removed the Chrome extension `chrome_url_overrides.newtab` declaration from `src/chrome/manifest.json`.
- Reason: keep WebBrain usable through its existing toolbar action and side panel flow without Chrome showing WebBrain as controlling the browser's New Tab/startup-related setting.
- Follow-up: rebuild the unpacked Chrome extension so `build/chrome/manifest.json` reflects the manifest change before reloading it in Chrome.
