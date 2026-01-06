import Store from '../store.js';
import { formatCurrency } from '../utils.js';
import { ProductCard } from '../components/ProductCard.js';

const ProductDetail = {
    render: async (params) => {
        const product = Store.getProduct(params.id);

        if (!product) {
            return `<div class="container section"><h1>Product not found</h1></div>`;
        }

        // Simulating related products by category
        const related = Store.getProducts()
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4);

        return `
            <div class="container section">
                <a href="#/shop" class="btn btn-secondary" style="margin-bottom: 20px;">
                    <i class="fas fa-arrow-left"></i> Back to Shop
                </a>

                <div class="product-detail-layout" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; margin-bottom: 60px;">
                    <div class="detail-image-container glass" style="padding: 20px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center;">
                        <img src="${product.image}" alt="${product.name}" style="max-width: 100%; max-height: 400px; object-fit: contain;">
                    </div>
                    
                    <div class="detail-info">
                        <span style="background: var(--primary); color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem;">${product.category}</span>
                        <h1 class="text-gradient" style="font-size: 3rem; margin: 10px 0;">${product.name}</h1>
                        <p style="font-size: 2rem; font-weight: 700; color: var(--text-main); margin-bottom: 20px;">${formatCurrency(product.price)}</p>
                        
                        <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-size: 1.1rem;">
                            ${product.description} <br><br>
                            Freshly sourced and delivered with care. Enjoy the premium quality of our selected ${product.category}.
                        </p>

                        <div style="display: flex; gap: 15px; align-items: center;">
                            <input type="number" id="qty" value="1" min="1" max="10" style="width: 80px; padding: 12px; font-size: 1.2rem; border-radius: var(--radius-sm); border: 2px solid #EEE;">
                            <button id="add-to-cart-detail" class="btn btn-primary" style="padding: 12px 30px; font-size: 1.2rem;">
                                Add to Cart <i class="fas fa-shopping-basket"></i>
                            </button>
                            <button id="wishlist-btn" class="btn btn-secondary btn-icon" style="width: 50px; height: 50px; border-radius: 50%; font-size: 1.2rem; border-color: #EEE;">
                                <i class="fas fa-heart" style="color: ${Store.isInWishlist(product.id) ? 'var(--accent)' : '#ccc'};"></i>
                            </button>
                        </div>
                    </div>
                </div>

                ${related.length ? `
                    <div class="related-products">
                        <h2 style="margin-bottom: 20px; font-size: 2rem;">You may also like</h2>
                        <div class="grid-products">
                            ${related.map(p => ProductCard(p)).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    },

    afterRender: async (params) => {
        const { Toast } = await import('../components/Toast.js');

        const btn = document.getElementById('add-to-cart-detail');
        if (btn) {
            btn.addEventListener('click', () => {
                const product = Store.getProduct(params.id);
                const qty = parseInt(document.getElementById('qty').value) || 1;
                Store.addToCart(product, qty);

                Toast.show(`Added ${qty} ${product.name} to cart`, 'success');
            });
        }

        const wishlistBtn = document.getElementById('wishlist-btn');
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', () => {
                const product = Store.getProduct(params.id);
                Store.toggleWishlist(product.id);

                const isAdded = Store.isInWishlist(product.id);
                wishlistBtn.querySelector('i').style.color = isAdded ? 'var(--accent)' : '#ccc';

                if (isAdded) Toast.show('Added to Wishlist', 'success');
                else Toast.show('Removed from Wishlist', 'info');
            });
        }
    }
};

export default ProductDetail;
