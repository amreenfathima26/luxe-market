import Router from './router.js';
import Store from './store.js';
import { renderHeader } from './components/Header.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Initialize Store (loads data from local storage or sets defaults)
    await Store.init();

    // Render Global Components
    renderHeader();

    // Initialize Router
    Router.init();
});
