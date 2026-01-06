import Store from '../store.js';
import Router from '../router.js';

const Register = {
    render: async () => {
        return `
            <div class="container section flex-center" style="min-height: 80vh;">
                <div class="glass" style="padding: 40px; border-radius: var(--radius-lg); width: 100%; max-width: 450px;">
                    <h2 class="text-gradient" style="text-align: center; margin-bottom: 30px; font-size: 2rem;">Create Account</h2>
                    
                    <form id="register-form">
                        <div class="input-group">
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Full Name</label>
                            <input type="text" id="reg-name" class="input-field" placeholder="John Doe" required>
                        </div>
                        <div class="input-group">
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Email Address</label>
                            <input type="email" id="reg-email" class="input-field" placeholder="you@example.com" required>
                        </div>
                        <div class="input-group">
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Password</label>
                            <input type="password" id="reg-password" class="input-field" placeholder="At least 6 characters" required>
                        </div>

                        <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center;">Sign Up</button>
                    </form>

                    <p style="text-align: center; margin-top: 20px; color: var(--text-muted);">
                        Already have an account? <a href="#/login" style="color: var(--primary);">Login</a>
                    </p>
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const form = document.getElementById('register-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, we would validate and hit an API.
            // Here we just redirect to login for simplicity as Store doesn't have a specific register method separate from login mock.
            // Or we can auto-login.
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;

            // Hacky Auto-Login for demo
            Store.login(email, password);
            Router.navigate('/');
        });
    }
};

export default Register;
