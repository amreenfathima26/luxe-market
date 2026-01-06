import Store from '../store.js';
import Router from '../router.js';
import { formatCurrency } from '../utils.js';

const Checkout = {
    render: async () => {
        const cart = Store.getCart();
        if (cart.length === 0) {
            Router.navigate('/shop');
            return '';
        }
        const total = Store.getCartTotal();

        return `
            <div class="container section">
                <h1 style="margin-bottom: 30px; text-align: center;">Checkout</h1>
                
                <div class="glass" style="max-width: 600px; margin: 0 auto; padding: 40px; border-radius: var(--radius-lg);">
                    
                    <div style="margin-bottom: 30px; text-align: center;">
                        <span style="color: var(--text-muted);">Total to Pay</span>
                        <h2 style="font-size: 2.5rem; color: var(--primary);">${formatCurrency(total)}</h2>
                    </div>

                    <form id="checkout-form">
                        <h3 style="margin-bottom: 15px;">Shipping Address</h3>
                        <div class="input-group">
                             <input type="text" class="input-field" placeholder="Full Name" required>
                        </div>
                        <div class="input-group">
                             <input type="text" class="input-field" placeholder="Address Line 1" required>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                            <input type="text" class="input-field" placeholder="City" required>
                            <input type="text" class="input-field" placeholder="Zip Code" required>
                        </div>

                        <h3 style="margin: 30px 0 15px;">Payment Details (Mock)</h3>
                         <div class="input-group">
                             <input type="text" class="input-field" placeholder="Card Number (Any)" required>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                            <input type="text" class="input-field" placeholder="MM/YY" required>
                            <input type="text" class="input-field" placeholder="CVC" required>
                        </div>

                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 30px; justify-content: center; font-size: 1.1rem;">
                            Pay Now
                        </button>
                    </form>
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const form = document.getElementById('checkout-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simulating API call
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            btn.disabled = true;

            setTimeout(async () => {
                // Import Toast dynamically to avoid circular header deps if any (safe here)
                const { Toast } = await import('../components/Toast.js');
                const { generateId } = await import('../utils.js');

                const order = {
                    id: generateId(),
                    date: new Date().toISOString(),
                    items: Store.getCart(),
                    total: Store.getCartTotal()
                };

                Store.addOrder(order);
                Store.clearCart();

                Toast.show('Order placed successfully!', 'success');
                Router.navigate('/profile');
            }, 2000);
        });
    }
};

export default Checkout;
