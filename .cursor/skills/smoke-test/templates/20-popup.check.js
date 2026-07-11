// CHECK: modal-closes
// EXPECT-MATCH: { "found": true, "closed": true }
// NOTE: TEMPLATE — two-phase check (handler may be async / trigger state change):
//       Phase 1 (this snippet): find the modal/dialog element, click its close button,
//                               return found:true. Replace '.modal-close' / '.dialog-dismiss'
//                               with the real CSS selector.
//       Phase 2 (runner):       WAIT ~500ms (React re-render), re-evaluate the read-back
//                               snippet at the bottom, merge results: closed = modal removed or hidden.
//       Screenshot after phase 2 for visual proof.
(() => {
    const closeBtn = document.querySelector('.modal-close') || document.querySelector('[aria-label="Close"]') || document.querySelector('.dialog-dismiss');
    if (!closeBtn) return { found: false };
    closeBtn.click();
    return { found: true, selector: closeBtn.className || closeBtn.getAttribute('aria-label') || 'unknown' };
})()

// --- read-back snippet (phase 2, run after the wait) ---
// (() => {
//     const modal = document.querySelector('.modal') || document.querySelector('[role="dialog"]');
//     if (!modal) return { closed: true };
//     const style = window.getComputedStyle(modal);
//     return { closed: style.display === 'none' || modal.classList.contains('hidden') || !modal.isConnected };
// })()
