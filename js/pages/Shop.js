import Store from '../store.js';
import { ProductCard } from '../components/ProductCard.js';

const Shop = {
    render: async () => {
        let products = Store.getProducts();

        // Search Filter
        const searchTerm = Store.state.searchTerm;
        if (searchTerm) {
            products = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
            // Clear it so it doesn't persist forever
            Store.state.searchTerm = null;
        }

        // Extract unique categories
        const categories = ['All', ...new Set(Store.getProducts().map(p => p.category))]; // Always get all categories from full list

        return `
            <div class="container section">
                <header style="margin-bottom: 40px;">
                    <h1 class="text-gradient" style="font-size: 2.5rem; margin-bottom: 10px; text-align: center;">Our Catalogue</h1>
                    <p style="color: var(--text-muted); text-align: center;">Browse our premium selection of fresh goods.</p>
                    
                    ${searchTerm ? `<p style="text-align: center;">Results for "${searchTerm}"</p>` : ''}

                    <!-- Controls Row -->
                    <div class="flex-between" style="margin-top: 30px; flex-wrap: wrap; gap: 20px;">
                        
                        <!-- Filter Strip -->
                        <div class="glass" style="padding: 10px; border-radius: var(--radius-full); display: inline-flex; gap: 10px; overflow-x: auto; max-width: 100%;">
                            ${categories.map(cat => `
                                <button class="filter-btn btn ${cat === 'All' ? 'btn-primary' : 'btn-secondary'}" data-category="${cat}" style="min-width: 80px; padding: 8px 16px; font-size: 0.9rem;">
                                    ${cat}
                                </button>
                            `).join('')}
                        </div>

                        <!-- Sort Dropdown -->
                        <div class="glass" style="padding: 5px 15px; border-radius: var(--radius-full); display: flex; align-items: center; gap: 10px;">
                             <span style="font-size: 0.9rem; color: var(--text-muted);"><i class="fas fa-sort"></i> Sort:</span>
                             <select id="sort-select" style="border: none; background: transparent; font-family: inherit; color: var(--text-main); font-weight: 500; outline: none; cursor: pointer;">
                                <option value="default">Featured</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                                <option value="name-asc">Name: A to Z</option>
                            </select>
                        </div>
                    </div>
                </header>

                <div class="grid-products" id="shop-products-grid">
                    ${products.map(p => ProductCard(p)).join('')}
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const grid = document.getElementById('shop-products-grid');
        const btns = document.querySelectorAll('.filter-btn');
        const sortSelect = document.getElementById('sort-select');

        // State for current filter/sort
        let currentCategory = 'All';
        let currentSort = 'default';

        const updateDisplay = () => {
            let allProducts = Store.getProducts();

            // 1. Filter
            let filtered = currentCategory === 'All'
                ? allProducts
                : allProducts.filter(p => p.category === currentCategory);

            // 2. Sort
            if (currentSort === 'price-asc') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (currentSort === 'price-desc') {
                filtered.sort((a, b) => b.price - a.price);
            } else if (currentSort === 'name-asc') {
                filtered.sort((a, b) => a.name.localeCompare(b.name));
            }

            // Render
            grid.innerHTML = filtered.map(p => ProductCard(p)).join('');
            Shop.attachCartListeners();
        };

        // Filter Click
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                btns.forEach(b => {
                    b.classList.remove('btn-primary');
                    b.classList.add('btn-secondary');
                });
                btn.classList.remove('btn-secondary');
                btn.classList.add('btn-primary');

                currentCategory = btn.getAttribute('data-category');
                updateDisplay();
            });
        });

        // Sort Change
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                currentSort = e.target.value;
                updateDisplay();
            });
        }

        Shop.attachCartListeners();
    },

    attachCartListeners: async () => {
        const { Toast } = await import('../components/Toast.js');
        const addButtons = document.querySelectorAll('.btn-add-to-cart');
        addButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                const product = Store.getProduct(id);
                if (product) {
                    Store.addToCart(product);
                    // Visual feedback
                    const icon = btn.querySelector('i');
                    icon.className = 'fas fa-check';
                    setTimeout(() => icon.className = 'fas fa-plus', 1000);

                    Toast.show(`Added ${product.name} to cart`, 'success');
                }
            });
        });
    }
};

export default Shop;
