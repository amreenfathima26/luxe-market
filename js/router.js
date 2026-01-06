const routes = {
    '/': 'Home',
    '/shop': 'Shop',
    '/product/:id': 'ProductDetail',
    '/cart': 'Cart',
    '/checkout': 'Checkout',
    '/login': 'Login',
    '/register': 'Register',
    '/profile': 'Profile',
    '/admin': 'AdminDashboard',
    '/admin/products': 'AdminProducts',
    '/admin/ads': 'AdminAds',
    '/404': 'NotFound'
};

const Router = {
    init: () => {
        window.addEventListener('hashchange', Router.loadRoute);
        Router.loadRoute(); // Load initial route
    },

    loadRoute: async () => {
        let hash = window.location.hash.slice(1) || '/';

        // Normalize: remove trailing slash (if not root) and lowercase
        if (hash.length > 1 && hash.endsWith('/')) {
            hash = hash.slice(0, -1);
        }
        hash = hash.toLowerCase();

        console.log(`Navigating to: ${hash}`);

        let pageName = routes[hash];
        let params = {};

        // Simple regex matching for dynamic routes (e.g. /product/:id)
        if (!pageName) {
            for (const route in routes) {
                if (route.includes(':')) {
                    const routeRegex = new RegExp('^' + route.replace(/:\w+/g, '(\\w+)') + '$');
                    const match = hash.match(routeRegex);
                    if (match) {
                        pageName = routes[route];
                        params.id = match[1]; // Assuming single param for simplicity
                        break;
                    }
                }
            }
        }

        if (!pageName) pageName = 'NotFound';

        const mainContent = document.getElementById('main-content');

        // Add fade-out effect
        mainContent.style.opacity = '0';

        setTimeout(async () => {
            try {
                // Dynamic import
                const module = await import(`./pages/${pageName}.js`);
                mainContent.innerHTML = await module.default.render(params);
                if (module.default.afterRender) {
                    await module.default.afterRender(params);
                }
                mainContent.style.opacity = '1';
                window.scrollTo(0, 0);
            } catch (error) {
                console.error(`Error loading page ${pageName}:`, error);
                mainContent.innerHTML = `
                    <div class="container section" style="text-align: center; color: #ff7675;">
                        <h1>Error Loading Page</h1>
                        <p>We couldn't load <b>${pageName}</b>.</p>
                        <pre style="text-align: left; background: #333; color: #fff; padding: 20px; border-radius: 8px; margin-top: 20px; overflow: auto; max-width: 800px; margin-left: auto; margin-right: auto;">${error.stack || error.message}</pre>
                        <button onclick="window.location.reload()" class="btn btn-primary" style="margin-top: 20px;">Reload</button>
                    </div>
                `;
                mainContent.style.opacity = '1';
            }
        }, 200);
    },

    navigate: (path) => {
        window.location.hash = path;
    }
};

export default Router;
