import Store from '../store.js';
import { formatCurrency } from '../utils.js';

const Cart = {
    render: async () => {
        const cart = Store.getCart();
        const total = Store.getCartTotal();

        if (cart.length === 0) {
            return `
                <div class="container section flex-center" style="min-height: 60vh; flex-direction: column; text-align: center;">
                    <i class="fas fa-shopping-basket" style="font-size: 4rem; color: #EEE; margin-bottom: 20px;"></i>
                    <h2 style="color: var(--text-muted);">Your Cart is Empty</h2>
                    <a href="#/shop" class="btn btn-primary" style="margin-top: 20px;">Start Shopping</a>
                </div>
            `;
        }

        return `
            <div class="container section">
                <h1 style="margin-bottom: 30px;">Shopping Cart</h1>
                
                <div class="cart-layout" style="display: grid; grid-template-columns: 1fr 350px; gap: 40px;">
                    <div class="cart-items">
                        ${cart.map(item => `
                            <div class="cart-item glass" style="display: flex; gap: 20px; padding: 20px; margin-bottom: 20px; border-radius: var(--radius-md); align-items: center;">
                                <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius-sm);">
                                
                                <div style="flex: 1;">
                                    <h3>${item.name}</h3>
                                    <p style="color: var(--text-muted);">${formatCurrency(item.price)}</p>
                                </div>
                                
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <span style="font-weight: 600;">Qty: ${item.quantity}</span>
                                </div>

                                <div style="font-weight: 700; font-size: 1.1rem; min-width: 80px; text-align: right;">
                                    ${formatCurrency(item.price * item.quantity)}
                                </div>

                                <button class="btn-remove btn-icon" data-id="${item.id}" style="color: #ff7675;">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        `).join('')}
                    </div>

                    <div class="cart-summary glass" style="padding: 30px; border-radius: var(--radius-md); height: fit-content; position: sticky; top: 100px;">
                        <h2 style="margin-bottom: 20px;">Summary</h2>
                        
                        <div class="flex-between" style="margin-bottom: 10px;">
                            <span style="color: var(--text-muted);">Subtotal</span>
                            <span>${formatCurrency(total)}</span>
                        </div>
                        <div class="flex-between" style="margin-bottom: 20px;">
                            <span style="color: var(--text-muted);">Shipping</span>
                            <span>Free</span>
                        </div>
                        
                        <div style="height: 1px; background: #EEE; margin-bottom: 20px;"></div>
                        
                        <div class="flex-between" style="margin-bottom: 30px; font-size: 1.25rem; font-weight: 700;">
                            <span>Total</span>
                            <span style="color: var(--primary);">${formatCurrency(total)}</span>
                        </div>

                        <a href="#/checkout" class="btn btn-primary" style="width: 100%; justify-content: center;">Checkout</a>
                    </div>
                </div>
            </div>
             <!-- Responsive Fix -->
            <style>
                @media (max-width: 768px) {
                    .cart-layout { grid-template-columns: 1fr; }
                }
            </style>
        `;
    },

    afterRender: async () => {
        const removeBtns = document.querySelectorAll('.btn-remove');
        removeBtns.forEach(btn => {
            btn.addEventListener('click', async () => {
                const id = btn.getAttribute('data-id');
                Store.removeFromCart(id);
                // Trigger re-render by reloading route (simple way)
                document.getElementById('main-content').innerHTML = `Loading...`; // Quick flicker fix
                // Dynamic import needs async context
                const Router = (await import('../router.js')).default;
                Router.loadRoute();
            });
        });
    }
};

export default Cart;
