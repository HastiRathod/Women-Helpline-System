// Navigation function
function navigateTo(page) {
    window.location.href = page;
}

// Login form handler
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation - in real app would authenticate with backend
    if (email && password) {
        // Store login state (simple localStorage for demo)
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        
        // Navigate to dashboard
        navigateTo('dashboard.html');
    } else {
        alert('Please fill in all fields');
    }
}

// Check if user is logged in (for protected pages)
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname;
    
    // If not logged in and trying to access protected pages
    if (!isLoggedIn && (currentPage.includes('dashboard') || 
                       currentPage.includes('crisis') || 
                       currentPage.includes('contact') || 
                       currentPage.includes('volunteer') || 
                       currentPage.includes('feedback') || 
                       currentPage.includes('legal'))) {
        navigateTo('login.html');
    }
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    navigateTo('index.html');
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Check auth on protected pages
    checkAuth();
    
    // Add any page-specific initialization
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('dashboard')) {
        initDashboard();
    }
});

function initDashboard() {
    // Add welcome message with user email if available
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
        console.log('Welcome back,', userEmail);
    }
}