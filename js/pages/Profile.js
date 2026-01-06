import Store from '../store.js';
import { formatCurrency } from '../utils.js';
import { ProductCard } from '../components/ProductCard.js';

const Profile = {
    render: async () => {
        const user = Store.getUser();
        if (!user) {
            // Redirect or show login prompt
            return `<div class="container section"><h2>Please login to view profile</h2></div>`;
        }

        const orders = Store.getOrders(); // Assumes all orders for now, filtering by user id would be ideal in real app
        const wishlistIds = Store.getWishlist();
        const wishlistProducts = Store.getProducts().filter(p => wishlistIds.includes(p.id));

        return `
            <div class="container section">
                <div class="flex-between" style="align-items: flex-start;">
                    <div>
                        <h1 class="text-gradient" style="margin-bottom: 10px;">My Profile</h1>
                        <p style="font-size: 1.2rem; color: var(--text-muted);">Welcome back, ${user.name}</p>
                        <p style="color: var(--text-muted);">${user.email}</p>
                    </div>
                    <div class="glass" style="padding: 20px; border-radius: var(--radius-md); text-align: center;">
                        <span style="display: block; font-size: 2rem; font-weight: 700; color: var(--primary);">${orders.length}</span>
                        <span style="color: var(--text-muted);">Total Orders</span>
                    </div>
                </div>

                <div style="margin-top: 60px;">
                    <h2 style="margin-bottom: 30px; border-bottom: 2px solid #eee; padding-bottom: 15px;">My Wishlist</h2>
                    ${wishlistProducts.length > 0
                ? `<div class="grid-products">${wishlistProducts.map(p => ProductCard(p)).join('')}</div>`
                : `<p style="color: var(--text-muted);">Your wishlist is empty.</p>`
            }
                </div>

                <div style="margin-top: 60px;">
                    <h2 style="margin-bottom: 30px; border-bottom: 2px solid #eee; padding-bottom: 15px;">Order History</h2>
                    ${orders.length > 0
                ? `<div class="orders-list">
                            ${orders.map(order => `
                                <div class="glass" style="padding: 20px; margin-bottom: 20px; border-radius: var(--radius-sm); border-left: 4px solid var(--primary);">
                                    <div class="flex-between">
                                        <h3>Order #${order.id}</h3>
                                        <span style="font-weight: 700;">${formatCurrency(order.total)}</span>
                                    </div>
                                    <p style="color: var(--text-muted); font-size: 0.9rem;">${new Date(order.date).toLocaleDateString()}</p>
                                    <div style="margin-top: 10px; font-size: 0.9rem;">
                                        ${order.items.map(item => `<span>${item.quantity}x ${item.name}</span>`).join(', ')}
                                    </div>
                                </div>
                            `).join('')}
                           </div>`
                : `<p style="color: var(--text-muted);">No orders yet.</p>`
            }
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        // Wishlist remove buttons could be handled here or generic ProductCard handler
        const addButtons = document.querySelectorAll('.btn-add-to-cart');
        // Re-attach listeners for wishlist items
        // ... (Logic similar to Shop or Home)
    }
};

export default Profile;
