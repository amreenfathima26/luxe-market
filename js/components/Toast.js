export const Toast = {
    show: (message, type = 'info') => {
        // Types: info, success, error, warning
        const container = document.getElementById('toast-container');
        if (!container) {
            const div = document.createElement('div');
            div.id = 'toast-container';
            div.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 10px;';
            document.body.appendChild(div);
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type} slide-in`;

        let icon = 'info-circle';
        let color = '#0984e3';

        if (type === 'success') { icon = 'check-circle'; color = '#00b894'; }
        if (type === 'error') { icon = 'exclamation-circle'; color = '#d63031'; }
        if (type === 'warning') { icon = 'exclamation-triangle'; color = '#fdcb6e'; }

        toast.innerHTML = `
            <i class="fas fa-${icon}" style="color: ${color}; font-size: 1.2rem;"></i>
            <span style="font-weight: 500; color: var(--text-main);">${message}</span>
        `;

        // Styles are inline for simplicity or we can add to components.css
        toast.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
            background: var(--bg-card);
            padding: 16px 24px;
            border-radius: var(--radius-md);
            box-shadow: 0 10px 30px rgba(0,0,0,0.15);
            min-width: 300px;
            border-left: 4px solid ${color};
            animation: slideInRight 0.3s ease-out;
            cursor: pointer;
        `;

        document.getElementById('toast-container').appendChild(toast);

        // Auto remove
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);

        toast.addEventListener('click', () => toast.remove());
    }
};

// Add keyframe for slideOut if not exists
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideOutRight {
        to { transform: translateX(120%); opacity: 0; }
    }
`;
document.head.appendChild(style);
