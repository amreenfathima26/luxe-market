import Store from '../store.js';
import { formatCurrency } from '../utils.js';

export const ProductCard = (product) => {
    // We attach the event listener after the HTML is inserted in the DOM
    // For now, we return the HTML string.
    // NOTE: In a real framework we'd have event binding here.
    // In Vanilla JS, we rely on event delegation or attaching listeners after render.

    return `
        <div class="product-card fade-in">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy"
                     onerror="this.onerror=null; this.src='https://placehold.co/400x300?text=${encodeURIComponent(product.name)}';">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem;">${product.category}</p>
                <div class="product-actions">
                    <span class="product-price">${formatCurrency(product.price)}</span>
                    <button class="btn-icon btn-add-to-cart" data-id="${product.id}" title="Add to Cart">
                        <i class="fas fa-plus" style="pointer-events: none;"></i>
                    </button>
                </div>
            </div>
            <a href="#/product/${product.id}" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1;" aria-label="View ${product.name}"></a>
            <div style="position: relative; z-index: 2; pointer-events: none;">
                <!-- Overlay specifically for buttons to ensure clickable -->
                 <style>
                    .btn-add-to-cart { pointer-events: auto; }
                 </style>
            </div>
        </div>
    `;
};
