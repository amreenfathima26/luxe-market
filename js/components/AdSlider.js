import Store from '../store.js';

export const AdSlider = () => {
    const ads = Store.getAds().filter(ad => ad.active);
    if (!ads.length) return '';

    // Simple robust solution for vanilla JS slider: Scroll Snap
    const slides = ads.map(ad => `
        <div class="ad-slide" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${ad.image}');">
            <div class="ad-content slide-in">
                <h2>${ad.title}</h2>
                <a href="#${ad.link}" class="btn btn-primary">Shop Now</a>
            </div>
        </div>
    `).join('');

    return `
        <div class="ad-slider-container">
            <div class="ad-slider">
                ${slides}
            </div>
        </div>
        <style>
            .ad-slider-container {
                width: 100%;
                height: 400px;
                overflow: hidden;
                border-radius: var(--radius-md);
                margin-bottom: 40px;
                box-shadow: var(--shadow-md);
            }
            .ad-slider {
                display: flex;
                width: 100%;
                height: 100%;
                overflow-x: auto;
                scroll-snap-type: x mandatory;
                scrollbar-width: none;
            }
            .ad-slider::-webkit-scrollbar {
                display: none;
            }
            .ad-slide {
                flex: 0 0 100%;
                scroll-snap-align: start;
                background-size: cover;
                background-position: center;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                text-align: center;
                position: relative;
            }
            .ad-content h2 {
                font-size: 3rem;
                margin-bottom: 20px;
                text-shadow: 0 4px 10px rgba(0,0,0,0.5);
            }
        </style>
    `;
};
