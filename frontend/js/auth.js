const AUTH_URL = 'http://localhost:8080/api/auth';
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const authMessage = document.getElementById('auth-message');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch(`${AUTH_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();

            if (data.success) {
                localStorage.setItem('user', JSON.stringify(data.user));
                showMessage('Login successful! Redirecting...', 'success');
                setTimeout(() => window.location.href = 'index.html', 1500);
            } else {
                showMessage(data.message, 'error');
            }
        } catch (error) {
            showMessage('Error connecting to server', 'error');
        }
    });
}

if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch(`${AUTH_URL}/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            const data = await response.json();

            if (data.success) {
                showMessage('Signup successful! Please login.', 'success');
                setTimeout(() => window.location.href = 'login.html', 2000);
            } else {
                showMessage(data.message, 'error');
            }
        } catch (error) {
            showMessage('Error connecting to server', 'error');
        }
    });
}

function showMessage(msg, type) {
    authMessage.innerText = msg;
    authMessage.className = `auth-message ${type}`;
    authMessage.style.display = 'block';
}
