import Store from '../store.js';
import Router from '../router.js';
import { generateId } from '../utils.js';

const AdminProducts = {
    render: async () => {
        const user = Store.getUser();
        if (!user || user.role !== 'admin') {
            Router.navigate('/login');
            return '';
        }

        return `
            <div class="container section">
                <div class="flex-between" style="margin-bottom: 30px;">
                    <h1>Manage Products</h1>
                    <a href="#/admin" class="btn btn-secondary">Back to Dashboard</a>
                </div>

                <div class="glass" style="padding: 40px; border-radius: var(--radius-lg); max-width: 800px; margin: 0 auto;">
                    <h2 style="margin-bottom: 30px;">Add New Product</h2>
                    <form id="add-product-form">
                        <div class="input-group">
                            <label>Product Name</label>
                            <input type="text" id="p-name" class="input-field" required>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                            <div class="input-group">
                                <label>Price ($)</label>
                                <input type="number" step="0.01" id="p-price" class="input-field" required>
                            </div>
                            <div class="input-group">
                                <label>Category</label>
                                <select id="p-category" class="input-field" required>
                                    <option value="Fruits">Fruits</option>
                                    <option value="Vegetables">Vegetables</option>
                                    <option value="Dairy">Dairy</option>
                                    <option value="Bakery">Bakery</option>
                                    <option value="Meat">Meat</option>
                                    <option value="Snacks">Snacks</option>
                                </select>
                            </div>
                        </div>
                        <div class="input-group">
                            <label>Image URL</label>
                            <input type="url" id="p-image" class="input-field" placeholder="https://..." required>
                        </div>
                        <div class="input-group">
                            <label>Description</label>
                            <textarea id="p-desc" class="input-field" rows="4" required></textarea>
                        </div>
                        
                        <button type="submit" class="btn btn-primary">Add Product</button>
                    </form>
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const { Toast } = await import('../components/Toast.js');
        const form = document.getElementById('add-product-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                const newProduct = {
                    id: generateId(),
                    name: document.getElementById('p-name').value,
                    price: parseFloat(document.getElementById('p-price').value),
                    category: document.getElementById('p-category').value,
                    image: document.getElementById('p-image').value,
                    description: document.getElementById('p-desc').value
                };

                Store.addProduct(newProduct);
                Toast.show('Product added successfully!', 'success');
                form.reset();
            });
        }
    }
};

export default AdminProducts;
