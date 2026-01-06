import Store from '../store.js';
import { ProductCard } from '../components/ProductCard.js';
import { AdSlider } from '../components/AdSlider.js';

const Home = {
    render: async () => {
        const products = Store.getProducts().slice(0, 8); // Show featured products

        return `
            <div class="container section">
                ${AdSlider()}

                <div class="flex-between" style="margin-bottom: 30px;">
                    <h2 class="text-gradient" style="font-size: 2rem;">Featured Products</h2>
                    <a href="#/shop" class="btn btn-secondary">View All <i class="fas fa-arrow-right"></i></a>
                </div>

                <div class="grid-products" id="featured-products">
                    ${products.map(p => ProductCard(p)).join('')}
                </div>

                <!-- Features Section -->
                <div class="section grid-features" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-top: 60px;">
                    <div class="feature-card glass" style="padding: 30px; text-align: center; border-radius: var(--radius-md);">
                        <i class="fas fa-truck" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 20px;"></i>
                        <h3>Fast Delivery</h3>
                        <p style="color: var(--text-muted); margin-top: 10px;">Get your groceries delivered in under 2 hours.</p>
                    </div>
                    <div class="feature-card glass" style="padding: 30px; text-align: center; border-radius: var(--radius-md);">
                        <i class="fas fa-leaf" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 20px;"></i>
                        <h3>Fresh & Organic</h3>
                        <p style="color: var(--text-muted); margin-top: 10px;">Sourced directly from local farmers.</p>
                    </div>
                    <div class="feature-card glass" style="padding: 30px; text-align: center; border-radius: var(--radius-md);">
                        <i class="fas fa-shield-alt" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 20px;"></i>
                        <h3>Secure Payment</h3>
                        <p style="color: var(--text-muted); margin-top: 10px;">100% secure payment for your safety.</p>
                    </div>
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const { Toast } = await import('../components/Toast.js');

        // Event listeners for "Add to Cart" buttons
        const addButtons = document.querySelectorAll('.btn-add-to-cart');
        addButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent navigation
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

export default Home;
