const defaultProducts = [
    // Fruits & Veg
    { id: '1', name: 'Organic Bananas', price: 1.99, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=500&q=80', category: 'Fruits', description: 'Fresh, organic bananas from Ecuador.' },
    { id: '2', name: 'Red Apples', price: 2.49, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80', category: 'Fruits', description: 'Crisp and sweet red apples.' },
    { id: '5', name: 'Fresh Avocado', price: 1.50, image: 'https://images.unsplash.com/photo-1523049673856-42848f6d17e9?auto=format&fit=crop&w=500&q=80', category: 'Vegetables', description: 'Creamy Hass avocados.' },
    { id: '13', name: 'Broccoli', price: 1.99, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80', category: 'Vegetables', description: 'Organic fresh broccoli heads.' },
    { id: '19', name: 'Carrots', price: 1.49, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=500&q=80', category: 'Vegetables', description: 'Crunchy organic carrots.' },
    { id: '20', name: 'Spinach', price: 2.99, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=500&q=80', category: 'Vegetables', description: 'Fresh baby spinach leaves.' },
    { id: '21', name: 'Strawberries', price: 3.99, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4b0a2?auto=format&fit=crop&w=500&q=80', category: 'Fruits', description: 'Sweet red strawberries.' },
    { id: '22', name: 'Grapes', price: 3.49, image: 'https://images.unsplash.com/photo-1537640538965-cf0c9e871b6a?auto=format&fit=crop&w=500&q=80', category: 'Fruits', description: 'Seedless green grapes.' },
    { id: '23', name: 'Potatoes', price: 4.99, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=500&q=80', category: 'Vegetables', description: 'Versatile russet potatoes, 5lb bag.' },
    { id: '24', name: 'Onions', price: 1.99, image: 'https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?auto=format&fit=crop&w=500&q=80', category: 'Vegetables', description: 'Yellow onions, 2lb bag.' },

    // Dairy & Eggs
    { id: '3', name: 'Whole Milk', price: 3.50, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80', category: 'Dairy', description: 'Farm fresh whole milk.' },
    { id: '11', name: 'Greek Yogurt', price: 1.29, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80', category: 'Dairy', description: 'Protein-rich plain Greek yogurt.' },
    { id: '25', name: 'Free-Range Eggs', price: 4.99, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=500&q=80', category: 'Dairy', description: 'Large brown free-range eggs, dozen.' },
    { id: '26', name: 'Cheddar Cheese', price: 5.99, image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=500&q=80', category: 'Dairy', description: 'Sharp cheddar cheese block.' },
    { id: '27', name: 'Butter', price: 3.99, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=500&q=80', category: 'Dairy', description: 'Salted cream butter.' },

    // Bakery
    { id: '4', name: 'Sourdough Bread', price: 4.99, image: 'https://images.unsplash.com/photo-1585476644321-b9762181d164?auto=format&fit=crop&w=500&q=80', category: 'Bakery', description: 'Artisanal sourdough bread via traditional methods.' },
    { id: '28', name: 'Bagels', price: 3.49, image: 'https://images.unsplash.com/photo-1585476644321-b9762181d164?auto=format&fit=crop&w=500&q=80', category: 'Bakery', description: 'Everything bagels, 6 pack.' },
    { id: '29', name: 'Croissants', price: 5.99, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80', category: 'Bakery', description: 'Buttery French croissants.' },
    { id: '30', name: 'Chocolate Chip Cookies', price: 4.49, image: 'https://images.unsplash.com/photo-1499636138143-bd649025ebe7?auto=format&fit=crop&w=500&q=80', category: 'Bakery', description: 'Freshly baked chocolate chip cookies.' },

    // Meat & Seafood
    { id: '6', name: 'Premium Steak', price: 15.99, image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=500&q=80', category: 'Meat', description: 'High-quality ribeye steak.' },
    { id: '12', name: 'Salmon Fillet', price: 12.99, image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&w=500&q=80', category: 'Meat', description: 'Fresh Atlantic salmon fillet.' },
    { id: '31', name: 'Chicken Breast', price: 8.99, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=500&q=80', category: 'Meat', description: 'Boneless skinless chicken breasts.' },
    { id: '32', name: 'Ground Beef', price: 6.99, image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=500&q=80', category: 'Meat', description: 'Lean ground beef.' },

    // Pantry
    { id: '14', name: 'Olive Oil', price: 9.99, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=80', category: 'Pantry', description: 'Extra virgin cold-pressed olive oil.' },
    { id: '15', name: 'Basmati Rice', price: 5.49, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80', category: 'Pantry', description: 'Aromatic long-grain basmati rice.' },
    { id: '16', name: 'Honey', price: 6.99, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=500&q=80', category: 'Pantry', description: 'Pure, raw organic wildflower honey.' },
    { id: '33', name: 'Pasta', price: 1.99, image: 'https://images.unsplash.com/photo-1551462147-37885acc36f1?auto=format&fit=crop&w=500&q=80', category: 'Pantry', description: 'Italian spaghetti pasta.' },
    { id: '34', name: 'Tomato Sauce', price: 2.49, image: 'https://images.unsplash.com/photo-1605494101265-502a58b68aa4?auto=format&fit=crop&w=500&q=80', category: 'Pantry', description: 'Classic basil tomato sauce.' },
    { id: '35', name: 'Cereal', price: 4.99, image: 'https://images.unsplash.com/photo-1521483450567-c40fb65f2979?auto=format&fit=crop&w=500&q=80', category: 'Pantry', description: 'Whole grain oat cereal.' },

    // Beverages
    { id: '7', name: 'Orange Juice', price: 4.29, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=500&q=80', category: 'Beverages', description: 'Freshly squeezed orange juice without pulp.' },
    { id: '8', name: 'Sparkling Water', price: 0.99, image: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=500&q=80', category: 'Beverages', description: 'Refreshing lemon-lime sparkling water.' },
    { id: '36', name: 'Coffee Beans', price: 12.99, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=500&q=80', category: 'Beverages', description: 'Dark roast arabica coffee beans.' },
    { id: '37', name: 'Green Tea', price: 3.99, image: 'https://images.unsplash.com/photo-1627435601361-ec254881300b?auto=format&fit=crop&w=500&q=80', category: 'Beverages', description: 'Organic green tea bags.' },
    { id: '38', name: 'Cola', price: 1.50, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=80', category: 'Beverages', description: 'Classic cola soda.' },

    // Snacks
    { id: '9', name: 'Almond Butter', price: 8.99, image: 'https://images.unsplash.com/photo-1605296830733-40a1b26c71f9?auto=format&fit=crop&w=500&q=80', category: 'Snacks', description: 'Creamy, roasted almond butter.' },
    { id: '10', name: 'Dark Chocolate', price: 3.49, image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=500&q=80', category: 'Snacks', description: '70% cocoa dark chocolate bar.' },
    { id: '39', name: 'Potato Chips', price: 2.99, image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=500&q=80', category: 'Snacks', description: 'Sea salt kettle chips.' },
    { id: '40', name: 'Trail Mix', price: 5.99, image: 'https://images.unsplash.com/photo-1528659114777-2c9d72740266?auto=format&fit=crop&w=500&q=80', category: 'Snacks', description: 'Nuts and dried fruit mix.' },

    // Personal Care
    { id: '17', name: 'Shampoo', price: 7.49, image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=500&q=80', category: 'Personal Care', description: 'Moisturizing coconut shampoo.' },
    { id: '18', name: 'Toothpaste', price: 2.99, image: 'https://images.unsplash.com/photo-1559563362-c667ba5f5480?auto=format&fit=crop&w=500&q=80', category: 'Personal Care', description: 'Minty fresh whitening toothpaste.' },
    { id: '41', name: 'Body Wash', price: 5.99, image: 'https://images.unsplash.com/photo-1556228578-8d844883d487?auto=format&fit=crop&w=500&q=80', category: 'Personal Care', description: 'Lavender body wash.' },
    { id: '42', name: 'Hand Soap', price: 3.99, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80', category: 'Personal Care', description: 'Antibacterial liquid hand soap.' },
    { id: '43', name: 'Paper Towels', price: 8.99, image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=500&q=80', category: 'Household', description: 'Absorbent paper towels, 6 rolls.' },
    { id: '44', name: 'Laundry Detergent', price: 12.99, image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=500&q=80', category: 'Household', description: 'Liquid laundry detergent.' }
];

const defaultAds = [
    { id: '1', title: 'Summer Sale', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80', link: '/shop', active: true },
    { id: '2', title: 'Fresh Arrival', image: 'https://images.unsplash.com/photo-1506619216599-9d939743f39d?auto=format&fit=crop&w=1000&q=80', link: '/shop', active: true }
];

const Store = {
    state: {
        products: [],
        cart: [],
        user: null, // { id, name, role: 'user'|'admin' }
        ads: []
    },

    init: async () => {
        // Load from LocalStorage
        try {
            const storedProducts = localStorage.getItem('products');
            const storedCart = localStorage.getItem('cart');
            const storedUser = localStorage.getItem('user');
            const storedAds = localStorage.getItem('ads');
            const storedWishlist = localStorage.getItem('wishlist');
            const storedOrders = localStorage.getItem('orders');

            if (storedProducts) {
                Store.state.products = JSON.parse(storedProducts) || [];
                // Smart Merge: Add any new default products that aren't in storage
                let hasChanges = false;
                defaultProducts.forEach(defP => {
                    if (!Store.state.products.find(p => p.id === defP.id)) {
                        Store.state.products.push(defP);
                        hasChanges = true;
                    }
                });
                if (hasChanges) Store.save('products');
            } else {
                Store.state.products = defaultProducts;
                Store.save('products');
            }

            Store.state.cart = storedCart ? (JSON.parse(storedCart) || []) : [];
            Store.state.user = storedUser ? JSON.parse(storedUser) : null;
            Store.state.wishlist = storedWishlist ? (JSON.parse(storedWishlist) || []) : [];
            Store.state.orders = storedOrders ? (JSON.parse(storedOrders) || []) : [];

            if (storedAds) Store.state.ads = JSON.parse(storedAds) || [];
            else {
                Store.state.ads = defaultAds;
                Store.save('ads');
            }
        } catch (e) {
            console.error('Error initializing store:', e);
            // Fallback to defaults
            Store.state.products = defaultProducts;
            Store.state.ads = defaultAds;
            Store.state.cart = [];
            Store.state.wishlist = [];
            Store.state.orders = [];
        }
    },

    save: (key) => {
        localStorage.setItem(key, JSON.stringify(Store.state[key]));
        // Trigger generic event for reactivity (simple)
        document.dispatchEvent(new CustomEvent('stateChanged', { detail: { key } }));
    },

    // --- Product Actions ---
    getProducts: () => (Store.state.products || []).filter(p => p),
    getProduct: (id) => (Store.state.products || []).find(p => p && p.id === id),
    addProduct: (product) => {
        if (!Store.state.products) Store.state.products = [];
        Store.state.products.push(product);
        Store.save('products');
    },

    // --- Wishlist Actions ---
    getWishlist: () => (Store.state.wishlist || []).filter(id => id),
    isInWishlist: (id) => (Store.state.wishlist || []).includes(id),
    toggleWishlist: (id) => {
        if (!Store.state.wishlist) Store.state.wishlist = [];
        const index = Store.state.wishlist.indexOf(id);
        if (index === -1) {
            Store.state.wishlist.push(id);
        } else {
            Store.state.wishlist.splice(index, 1);
        }
        Store.save('wishlist');
    },

    // --- Order Actions ---
    getOrders: () => (Store.state.orders || []).filter(o => o),
    addOrder: (order) => {
        if (!Store.state.orders) Store.state.orders = [];
        Store.state.orders.unshift(order); // Newest first
        Store.save('orders');
    },

    // --- Cart Actions ---
    getCart: () => (Store.state.cart || []).filter(item => item && item.id),
    addToCart: (product, quantity = 1) => {
        if (!Store.state.cart) Store.state.cart = [];
        // Clean cleanup if needed? No, just find.
        const existing = Store.state.cart.find(item => item && item.id === product.id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            Store.state.cart.push({ ...product, quantity });
        }
        Store.save('cart');
        // Notify user (simple toast could be added here)
        console.log('Added to cart');
    },
    removeFromCart: (id) => {
        Store.state.cart = (Store.state.cart || []).filter(item => item && item.id !== id);
        Store.save('cart');
    },
    clearCart: () => {
        Store.state.cart = [];
        Store.save('cart');
    },
    getCartTotal: () => {
        return (Store.state.cart || [])
            .filter(item => item && item.price)
            .reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    // --- User Actions ---
    login: (email, password) => {
        // Mock Login
        if (email === 'admin@admin.com' && password === 'admin') {
            Store.state.user = { id: 'admin', name: 'Admin', role: 'admin', email };
            Store.save('user');
            return { success: true };
        } else if (password.length > 3) {
            Store.state.user = { id: Date.now().toString(), name: email.split('@')[0], role: 'user', email };
            Store.save('user');
            return { success: true };
        }
        return { success: false, message: 'Invalid credentials' };
    },
    logout: () => {
        Store.state.user = null;
        localStorage.removeItem('user');
        Store.state.cart = []; // Optional: clear cart on logout
        Store.save('cart');
        document.dispatchEvent(new CustomEvent('stateChanged', { detail: { key: 'user' } }));
    },
    getUser: () => Store.state.user,

    // --- Ad Actions ---
    getAds: () => Store.state.ads,
    addAd: (ad) => {
        Store.state.ads.push(ad);
        Store.save('ads');
    }
};

export default Store;
