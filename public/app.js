document.addEventListener('DOMContentLoaded', () => {
    // DOM elements
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginMessage = document.getElementById('loginMessage');
    const registerMessage = document.getElementById('registerMessage');
    const dashboardMessage = document.getElementById('dashboardMessage');
    const userEmailSpan = document.getElementById('userEmail');
    const logoutBtn = document.getElementById('logoutBtn');

    // Form boxes
    const loginFormBox = document.getElementById('login-form');
    const registerFormBox = document.getElementById('register-form');
    const dashboardBox = document.getElementById('dashboard');

    // Toggle forms
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        loginFormBox.classList.remove('active');
        registerFormBox.classList.add('active');
        clearMessages();
    });

    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        registerFormBox.classList.remove('active');
        loginFormBox.classList.add('active');
        clearMessages();
    });

    // Check if user is logged in on page load
    const token = localStorage.getItem('token');
    if (token) {
        showDashboard(token);
    }

    // Login form submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        loginMessage.textContent = '';
        loginMessage.className = '';

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            showMessage(loginMessage, 'Please fill in all fields', 'error');
            return;
        }

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                // Store token
                localStorage.setItem('token', data.token);
                showMessage(loginMessage, data.message, 'success');
                // Show dashboard after a short delay
                setTimeout(() => {
                    showDashboard(data.token);
                }, 1500);
            } else {
                showMessage(loginMessage, data.message, 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            showMessage(loginMessage, 'An error occurred during login', 'error');
        }
    });

    // Register form submission
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        registerMessage.textContent = '';
        registerMessage.className = '';

        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;

        if (!email || !password) {
            showMessage(registerMessage, 'Please fill in all fields', 'error');
            return;
        }

        if (password.length < 8) {
            showMessage(registerMessage, 'Password must be at least 8 characters long', 'error');
            return;
        }

        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage(registerMessage, 'Please enter a valid email', 'error');
            return;
        }

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                showMessage(registerMessage, data.message, 'success');
                // Clear form and switch to login after success
                registerForm.reset();
                setTimeout(() => {
                    document.getElementById('showLogin').click();
                }, 1500);
            } else {
                showMessage(registerMessage, data.message, 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            showMessage(registerMessage, 'An error occurred during registration', 'error');
        }
    });

    // Logout button
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        dashboardBox.classList.remove('active');
        loginFormBox.classList.add('active');
        // Clear forms
        loginForm.reset();
        registerForm.reset();
        clearMessages();
        showMessage(loginMessage, 'You have been logged out', 'success');
    });

    // Helper functions
    function showMessage(element, message, type) {
        element.textContent = message;
        element.className = type; // 'success' or 'error'
    }

    function clearMessages() {
        loginMessage.textContent = '';
        loginMessage.className = '';
        registerMessage.textContent = '';
        registerMessage.className = '';
        dashboardMessage.textContent = '';
        dashboardMessage.className = '';
    }

    function showDashboard(token) {
        // Decode token to get user info (for demo purposes)
        try {
            const payload = token.split('.')[1];
            const decodedPayload = atob(payload);
            const user = JSON.parse(decodedPayload);
            userEmailSpan.textContent = user.email || 'User';
        } catch (e) {
            userEmailSpan.textContent = 'User';
        }

        // Show dashboard
        loginFormBox.classList.remove('active');
        registerFormBox.classList.remove('active');
        dashboardBox.classList.add('active');
        clearMessages();
    }
});