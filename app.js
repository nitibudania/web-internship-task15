// ============================
// VIEWS (Templates)
// ============================

const views = {
    "/": () => `
        <h2>Home</h2>
        <p>Welcome to our Mini SPA built with Vanilla JavaScript.</p>
    `,
    "/about": () => `
        <h2>About</h2>
        <p>This SPA demonstrates client-side routing using the History API.</p>
    `,
    "/contact": () => `
        <h2>Contact</h2>
        <p>Email: example@email.com</p>
    `
};

// ============================
// ROUTER
// ============================

function router(path) {
    const app = document.getElementById("app");

    // Loading simulation
    app.innerHTML = `<p class="loading">Loading...</p>`;

    setTimeout(() => {
        const view = views[path] || views["/"];
        app.innerHTML = view();
    }, 300);
}

// ============================
// NAVIGATION HANDLER
// ============================

function navigateTo(url) {
    history.pushState(null, null, url);
    router(url);
}

// Intercept link clicks
document.addEventListener("click", e => {
    if (e.target.matches("[data-link]")) {
        e.preventDefault();
        navigateTo(e.target.getAttribute("href"));
    }
});

// Handle back/forward
window.addEventListener("popstate", () => {
    router(window.location.pathname);
});

// Initial load
router(window.location.pathname);
