// Session Management System for All Pages

// Check if user is logged in
function checkSession() {
    const currentUser = sessionStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

// Update navigation to show logged-in user
function updateNavigation() {
    const user = checkSession();
    const nav = document.querySelector('.header ul') || document.querySelector('nav ul') || document.querySelector('.top-nav ul');

    if (user && nav) {
        // Remove existing user info if any
        const existingUserInfo = document.getElementById('user-info');
        if (existingUserInfo) {
            existingUserInfo.remove();
        }

        // Hide Login link
        const loginLink = Array.from(nav.querySelectorAll('a')).find(a => a.href.includes('Login.html'));
        if (loginLink && loginLink.parentElement) {
            loginLink.parentElement.style.display = 'none';
        }

        // Create user info element
        const userInfo = document.createElement('li');
        userInfo.id = 'user-info';
        userInfo.className = 'user-info';
        userInfo.innerHTML = `
            <span class="username">👤 ${user.username}</span>
            <button onclick="handleLogout()" class="logout-btn">Logout</button>
        `;

        // Add to navigation
        nav.appendChild(userInfo);
    }
}

// Logout function
function handleLogout() {
    // Clear session storage
    sessionStorage.removeItem('currentUser');

    // Show alert
    alert('You have been logged out successfully!');

    // Redirect to login page
    window.location.href = '../htmlfiles/Login.html';
}

// Protect admin page (require login)
function protectAdminPage() {
    const user = checkSession();
    const currentPage = window.location.pathname;

    if (currentPage.includes('Admin.html')) {
        if (!user) {
            // Not logged in, redirect to login
            alert('Please login to access the Admin page');
            window.location.href = '../htmlfiles/Login.html';
        } else if (user.role !== 'admin') {
            // Not an admin, redirect to homepage
            alert('Access denied. Admin privileges required.');
            window.location.href = '../htmlfiles/Homepage.html';
        }
    }
}

// Initialize session management on all pages
document.addEventListener('DOMContentLoaded', function () {
    updateNavigation();
    protectAdminPage();
});
