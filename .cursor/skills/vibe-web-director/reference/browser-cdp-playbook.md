# Browser Devtools Playbook — CDP grounding for web verification

How the agent uses Chrome DevTools Protocol (CDP) via Browser MCP to ground itself in the real
running app, replacing the Cocos MCP pattern with browser equivalents.

## Health check (every session start)

```typescript
// CDP Runtime.evaluate
- `window.location.href`         → confirm the app is running and which page
- `typeof window !== 'undefined'` → sanity check browser context
- Check console for errors → `Runtime.consoleAPICalled` events
```

If the dev server is not running, start it (`next dev` / `npm run dev`) before any grounding.

## Ground-Act-Verify pattern (per task)

### GROUND — read the real state
- **DOM snapshot:** `DOM.getDocument` → current page structure
- **Console state:** `Runtime.evaluate` → current route, auth state, feature flags
- **Network:** `Network.enable` → see active API calls, WebSocket connections

### ACT — make the change
- Edit the source files (not the DOM directly)
- HMR (Hot Module Replacement) applies the change automatically if dev server is running

### VERIFY — read the result
- Reload page or trigger the interaction
- `DOM.getDocument` again → confirm the expected elements appear
- `Runtime.evaluate` → check app state (e.g. `document.querySelector('[data-testid="user-name"]')?.textContent`)
- Check network panel for API call success

## Console log capture

The Browser MCP can subscribe to `Runtime.consoleAPICalled` events. Use this to capture:
- React render errors (caught by error boundary breadcrumbs)
- `console.error` / `console.warn` from the app
- Network failures logged by the API client

## Common CDP commands for web verification

| Task | CDP Method |
|------|-----------|
| Get current URL | `Runtime.evaluate({ expression: "window.location.href" })` |
| Get all text on page | `Runtime.evaluate({ expression: "document.body.innerText" })` |
| Click a button | Find element via `DOM.querySelector` then `Input.dispatchMouseEvent` |
| Wait for element | Poll `DOM.querySelector` with retries |
| Check console errors | Monitor `Runtime.consoleAPICalled` events |
| View network | `Network.enable` + `Network.requestWillBeSent` / `Network.responseReceived` |
| Screenshot | `Page.captureScreenshot` |

## Framework-specific checks

- **Next.js:** `Runtime.evaluate({ expression: "document.querySelector('#__next') !== null" })`
- **React:** `Runtime.evaluate({ expression: "!!document.querySelector('[data-reactroot]') || !!document.getElementById('__next')" })`

## Dead ends (don't try these)

- Don't try to read source maps in CDP — they're for debugging only.
- Don't evaluate `__NEXT_DATA__` for state — it's hydration-only; use the DOM or network panel.
- Don't manipulate `localStorage` to bypass auth — verify through the actual login flow.
