// CHECK: page-has-content
// EXPECT-MATCH: { "found": true, "hasText": true }
// NOTE: TEMPLATE — adapt the selector to this project's page:
//       - 'main' or '#content' or '[data-testid="dashboard"]' below is a convention;
//         replace with the real CSS selector for the main content area.
//       - Read-only; runs after boot-clean.
//       - Verifies the page rendered meaningful content, not just an empty shell.
(() => {
    const main = document.querySelector('main') || document.querySelector('#content') || document.querySelector('[data-testid]');
    if (!main) return { found: false };
    return {
        found: true,
        hasText: main.textContent.trim().length > 10,
        tag: main.tagName.toLowerCase(),
        className: main.className
    };
})()
