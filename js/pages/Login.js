import Store from '../store.js';
import Router from '../router.js';

const Login = {
    render: async () => {
        return `
            <div class="container section flex-center" style="min-height: 80vh;">
                <div class="glass" style="padding: 40px; border-radius: var(--radius-lg); width: 100%; max-width: 450px;">
                    <h2 class="text-gradient" style="text-align: center; margin-bottom: 30px; font-size: 2rem;">Welcome Back</h2>
                    
                    <form id="login-form">
                        <div class="input-group">
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Email Address</label>
                            <input type="email" id="email" class="input-field" placeholder="admin@admin.com or user@test.com" required>
                        </div>
                        
                        <div class="input-group">
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Password</label>
                            <input type="password" id="password" class="input-field" placeholder="Enter password (any > 3 chars)" required>
                        </div>

                        <div id="login-error" style="color: #ff7675; margin-bottom: 20px; text-align: center; display: none;"></div>

                        <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center;">Sign In</button>
                    </form>

                    <p style="text-align: center; margin-top: 20px; color: var(--text-muted);">
                        Don't have an account? <span style="color: var(--primary); cursor: pointer;">Register</span> (Mock)
                    </p>
                    <div style="margin-top: 20px; font-size: 0.8rem; color: var(--text-muted); text-align: center;">
                        <p>Demo Admin: admin@admin.com / admin</p>
                    </div>
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const form = document.getElementById('login-form');
        const errorMsg = document.getElementById('login-error');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            const result = Store.login(email, password);
            if (result.success) {
                // Determine redirect based on role
                const user = Store.getUser();
                if (user.role === 'admin') {
                    Router.navigate('/admin');
                } else {
                    Router.navigate('/');
                }
            } else {
                errorMsg.textContent = result.message;
                errorMsg.style.display = 'block';
            }
        });
    }
};

export default Login;
