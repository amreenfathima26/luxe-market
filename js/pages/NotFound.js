const NotFound = {
    render: async () => {
        return `
            <div class="container section flex-center" style="flex-direction: column; height: 60vh;">
                <h1 style="font-size: 4rem; color: var(--primary); margin-bottom: 20px;">404</h1>
                <p style="font-size: 1.5rem; color: var(--text-muted); margin-bottom: 30px;">Oops! This page doesn't exist.</p>
                <p style="font-family: monospace; background: #eee; padding: 5px 10px; border-radius: 4px;">Requested: ${window.location.hash}</p>
                <div style="display: flex; gap: 10px;">
                    <a href="#/" class="btn btn-primary">Go Home</a>
                    <button id="reset-data-btn" class="btn btn-secondary" style="background: #ff7675; color: white;">Fix/Reset App Data</button>
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const btn = document.getElementById('reset-data-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                if (confirm('This will clear your cart and local data to fix issues. Continue?')) {
                    localStorage.clear();
                    window.location.href = '#/';
                    window.location.reload();
                }
            });
        }
    }
};

export default NotFound;
