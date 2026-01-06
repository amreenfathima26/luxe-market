import Store from '../store.js';

export const renderHeader = () => {
    const header = document.getElementById('main-header');

    const updateHeader = () => {
        const user = Store.getUser();
        const cartCount = Store.getCart().reduce((acc, item) => acc + item.quantity, 0);
        const wishlistCount = (Store.getWishlist() || []).length;
        const isDark = document.body.classList.contains('dark-mode');

        header.innerHTML = `
            <a href="#/" class="logo">
                <i class="fas fa-leaf" style="color: var(--primary);"></i>
                Luxe<span>Market</span>
            </a>

            <!-- Search Bar -->
            <div class="search-bar glass">
                <i class="fas fa-search" style="color: var(--text-muted);"></i>
                <input type="text" id="global-search" placeholder="Search products..." autocomplete="off">
            </div>

            <nav class="nav-menu">
                <a href="#/" class="nav-link">Home</a>
                <a href="#/shop" class="nav-link">Shop</a>
                ${user && user.role === 'admin' ? '<a href="#/admin" class="nav-link" style="color: var(--accent);">Admin</a>' : ''}
            </nav>

            <div class="user-actions">
                <!-- Dark Mode Toggle -->
                <button id="theme-toggle" class="btn-icon" title="Toggle Dark Mode">
                    <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i>
                </button>

                <!-- Wishlist -->
                 <a href="#/profile" class="btn-icon" title="Wishlist">
                    <i class="fas fa-heart"></i>
                    ${wishlistCount > 0 ? `<span class="badge" style="background: var(--accent);">${wishlistCount}</span>` : ''}
                </a>

                <a href="#/cart" class="btn-icon" style="position: relative;" title="Cart">
                    <i class="fas fa-shopping-basket"></i>
                    ${cartCount > 0 ? `<span class="badge">${cartCount}</span>` : ''}
                </a>

                ${user ? `
                    <div class="dropdown">
                        <a href="#/profile" style="font-weight: 500; margin-right: 10px; display: inline-flex; align-items: center; gap: 5px;">
                            <img src="https://ui-avatars.com/api/?name=${user.name}&background=random" style="width: 24px; height: 24px; border-radius: 50%;">    
                        </a>
                        <button id="logout-btn" class="btn btn-secondary" style="padding: 6px 16px; font-size: 0.9rem;">Logout</button>
                    </div>
                ` : `
                    <a href="#/login" class="btn btn-primary">Login</a>
                `}
            </div>

             <style>
                .search-bar {
                    display: flex;
                    align-items: center;
                    padding: 8px 16px;
                    border-radius: var(--radius-full);
                    background: rgba(255,255,255,0.5);
                    width: 300px;
                    gap: 10px;
                }
                .search-bar input {
                    border: none;
                    background: transparent;
                    outline: none;
                    width: 100%;
                    font-family: inherit;
                    color: var(--text-main);
                }
                @media(max-width: 768px) {
                    .search-bar { display: none; } /* Hide on mobile for now */
                    .nav-menu { display: none; }
                }
             </style>
        `;

        // Logic for Search
        const searchInput = document.getElementById('global-search');
        if (searchInput) {
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    // Simple search implementation: Redirect to shop with query (requires Shop update, skipping complex query params for now, just auto-navigate)
                    // We'll just filter in real-time or navigate to shop
                    // Let's navigate to shop and filter there? 
                    // For now, let's keep it simple: Alert user search is coming
                    // improved:
                    window.location.hash = '/shop';
                    // We would ideally pass a param, but Router is simple. 
                    // Let's store search term in a temporary global or store
                    Store.state.searchTerm = searchInput.value;
                    Store.save('searchTerm'); // Persist slightly
                }
            });
        }

        // Logic for Theme Toggle
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                const isDarkMode = document.body.classList.contains('dark-mode');
                localStorage.setItem('darkMode', isDarkMode);
                updateHeader();
            });
        }

        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                Store.logout();
                window.location.hash = '/';
            });
        }
    };

    // Check saved theme usage
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }

    // Initial render
    updateHeader();

    // Listen for state changes
    document.addEventListener('stateChanged', () => {
        updateHeader();
    });
};
