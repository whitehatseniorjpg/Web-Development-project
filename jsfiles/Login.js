// User Authentication System with Session Storage

// Initialize default users in localStorage (simulated database)
function initializeUsers() {
    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            { username: 'admin', password: 'admin123', role: 'admin' },
            { username: 'user', password: 'user123', role: 'user' },
            { username: 'heritage', password: 'heritage123', role: 'user' }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
}

// Form Toggle Functions
function showLoginForm() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-toggle').classList.add('active');
    document.getElementById('signup-toggle').classList.remove('active');
    document.getElementById('form-title').textContent = 'Welcome Back';

    // Clear any existing messages
    const existingMsg = document.querySelector('.message');
    if (existingMsg) {
        existingMsg.remove();
    }
}

function showSignupForm() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'block';
    document.getElementById('login-toggle').classList.remove('active');
    document.getElementById('signup-toggle').classList.add('active');
    document.getElementById('form-title').textContent = 'Create Account';

    // Clear any existing messages
    const existingMsg = document.querySelector('.message');
    if (existingMsg) {
        existingMsg.remove();
    }
}

// Login Function
function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Find matching user
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        // Store user session in sessionStorage
        const userSession = {
            username: user.username,
            role: user.role,
            loginTime: new Date().toISOString()
        };
        sessionStorage.setItem('currentUser', JSON.stringify(userSession));

        // Show success message
        showMessage('Login successful! Redirecting...', 'success');

        // Redirect based on role
        setTimeout(() => {
            if (user.role === 'admin') {
                window.location.href = '../htmlfiles/Admin.html';
            } else {
                window.location.href = '../htmlfiles/Homepage.html';
            }
        }, 1000);
    } else {
        // Show error message
        showMessage('Invalid username or password!', 'error');
    }
}

// Sign Up Function
function handleSignup(event) {
    event.preventDefault();

    const username = document.getElementById('signup-username').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const role = document.getElementById('signup-role').value;

    // Validate password length
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long!', 'error');
        return;
    }

    // Validate password confirmation
    if (password !== confirmPassword) {
        showMessage('Passwords do not match!', 'error');
        return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if username already exists
    const userExists = users.find(u => u.username === username);
    if (userExists) {
        showMessage('Username already exists! Please choose a different username.', 'error');
        return;
    }

    // Create new user
    const newUser = {
        username: username,
        password: password,
        role: role
    };

    // Add to users array
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Show success message
    showMessage('Account created successfully! Logging you in...', 'success');

    // Auto-login the new user
    const userSession = {
        username: newUser.username,
        role: newUser.role,
        loginTime: new Date().toISOString()
    };
    sessionStorage.setItem('currentUser', JSON.stringify(userSession));

    // Redirect based on role
    setTimeout(() => {
        if (newUser.role === 'admin') {
            window.location.href = '../htmlfiles/Admin.html';
        } else {
            window.location.href = '../htmlfiles/Homepage.html';
        }
    }, 1500);
}

// Show Message Function
function showMessage(message, type) {
    // Remove existing message if any
    const existingMsg = document.querySelector('.message');
    if (existingMsg) {
        existingMsg.remove();
    }

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Insert before the visible form
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const visibleForm = loginForm.style.display !== 'none' ? loginForm : signupForm;
    visibleForm.parentNode.insertBefore(messageDiv, visibleForm);

    // Auto-remove after 3 seconds for error messages
    if (type === 'error') {
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Check if user is already logged in
function checkExistingSession() {
    const currentUser = sessionStorage.getItem('currentUser');
    if (currentUser) {
        // User is already logged in, redirect to homepage
        window.location.href = '../htmlfiles/Homepage.html';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    initializeUsers();
    checkExistingSession();

    // Add form submit listeners
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
});
