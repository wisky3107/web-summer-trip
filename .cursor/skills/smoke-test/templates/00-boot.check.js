// CHECK: boot-clean
// EXPECT-MATCH: { "appLoaded": true, "rootElement": true, "noErrorBoundary": true }
// NOTE: cheapest check — always runs first. Read-only, no app state mutated.
//       First load may show hydration warnings while JS bundles load: the runner must wait
//       (Runtime.evaluate Promise setTimeout) before running this; appLoaded:false right
//       after navigation usually means "too early", not "broken" — wait once and re-run.
(() => {
    const root = document.getElementById('__next') || document.getElementById('root') || document.getElementById('app');
    const noErrorBoundary = !document.querySelector('[data-error-boundary]');
    return {
        appLoaded: document.readyState === 'complete',
        rootElement: root !== null,
        noErrorBoundary: noErrorBoundary
    };
})()
