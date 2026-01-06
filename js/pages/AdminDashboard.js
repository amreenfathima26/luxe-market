import Store from '../store.js';
import Router from '../router.js';

const AdminDashboard = {
    render: async () => {
        const user = Store.getUser();
        if (!user || user.role !== 'admin') {
            Router.navigate('/login');
            return '';
        }

        const products = Store.getProducts();
        const ads = Store.getAds();

        return `
            <div class="container section">
                <h1 class="text-gradient" style="margin-bottom: 40px;">Admin Dashboard</h1>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-bottom: 60px;">
                    <div class="glass" style="padding: 30px; border-radius: var(--radius-md); text-align: center;">
                        <h3 style="color: var(--text-muted); margin-bottom: 10px;">Total Products</h3>
                        <p style="font-size: 3rem; font-weight: 700; color: var(--primary);">${products.length}</p>
                        <a href="#/admin/products" class="btn btn-secondary" style="margin-top: 20px;">Manage Products</a>
                    </div>

                    <div class="glass" style="padding: 30px; border-radius: var(--radius-md); text-align: center;">
                        <h3 style="color: var(--text-muted); margin-bottom: 10px;">Active Ads</h3>
                        <p style="font-size: 3rem; font-weight: 700; color: var(--accent);">${ads.length}</p>
                        <a href="#/admin/ads" class="btn btn-secondary" style="margin-top: 20px;">Manage Ads</a>
                    </div>

                    <div class="glass" style="padding: 30px; border-radius: var(--radius-md); text-align: center;">
                        <h3 style="color: var(--text-muted); margin-bottom: 10px;">Orders</h3>
                        <p style="font-size: 3rem; font-weight: 700; color: var(--secondary);">0</p>
                        <button class="btn btn-secondary" style="margin-top: 20px;" disabled>Coming Soon</button>
                    </div>
                </div>
            </div>
        `;
    }
};

export default AdminDashboard;
