import Store from '../store.js';
import Router from '../router.js';
import { generateId } from '../utils.js';

const AdminAds = {
    render: async () => {
        const user = Store.getUser();
        if (!user || user.role !== 'admin') {
            Router.navigate('/login');
            return '';
        }

        const ads = Store.getAds();

        return `
            <div class="container section">
               <div class="flex-between" style="margin-bottom: 30px;">
                    <h1>Manage Ads</h1>
                    <a href="#/admin" class="btn btn-secondary">Back to Dashboard</a>
                </div>

                <div class="glass" style="padding: 40px; border-radius: var(--radius-lg); margin-bottom: 60px;">
                    <h2 style="margin-bottom: 30px;">Create New Campaign</h2>
                    <form id="add-ad-form">
                        <div class="input-group">
                            <label>Campaign Title</label>
                            <input type="text" id="ad-title" class="input-field" required>
                        </div>
                        <div class="input-group">
                            <label>Banner Image URL</label>
                            <input type="url" id="ad-image" class="input-field" placeholder="High res landscape image" required>
                        </div>
                        <div class="input-group">
                            <label>Link Target (e.g. /shop)</label>
                            <input type="text" id="ad-link" class="input-field" value="/shop" required>
                        </div>
                        
                        <button type="submit" class="btn btn-primary">Create Ad</button>
                    </form>
                </div>

                <h2>Current Active Ads</h2>
                <div class="grid-products" style="margin-top: 20px;">
                    ${ads.map(ad => `
                        <div class="product-card" style="padding: 0; overflow: hidden;">
                            <img src="${ad.image}" style="width: 100%; height: 150px; object-fit: cover;">
                            <div style="padding: 15px;">
                                <h3>${ad.title}</h3>
                                <p style="font-size: 0.8rem; color: var(--text-muted);">${ad.link}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const form = document.getElementById('add-ad-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                const newAd = {
                    id: generateId(),
                    title: document.getElementById('ad-title').value,
                    image: document.getElementById('ad-image').value,
                    link: document.getElementById('ad-link').value,
                    active: true
                };

                Store.addAd(newAd);
                alert('Ad campaign created!');

                // Refresh to show new ad in list
                // Simple re-render logic via Navigation or Reload
                // Router.loadRoute(); // This works if we stay on same hash
                window.location.reload();
            });
        }
    }
};

export default AdminAds;
