// Handle sign in form submission
document.addEventListener('DOMContentLoaded', function() {
    const signinForm = document.querySelector('.signin-form');
    if (signinForm) {
        signinForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.querySelector('input[name="remember"]').checked;

            try {
                const response = await fetch('/api/auth/signin', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password, remember })
                });

                const data = await response.json();

                if (response.ok) {
                    // Store the token if remember me is checked
                    if (remember) {
                        localStorage.setItem('token', data.token);
                    } else {
                        sessionStorage.setItem('token', data.token);
                    }
                    
                    // Redirect to dashboard
                    window.location.href = '/dashboard.html';
                } else {
                    // Show error message
                    showError(data.message || 'Sign in failed. Please try again.');
                }
            } catch (error) {
                showError('An error occurred. Please try again later.');
                console.error('Sign in error:', error);
            }
        });
    }
});

// Show error message
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    const form = document.querySelector('.signin-form');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Remove error message after 3 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// Check if user is authenticated
function checkAuth() {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (!token && !window.location.pathname.includes('signin.html')) {
        window.location.href = '/signin.html';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    window.location.href = '/signin.html';
}

// Run auth check on protected pages
if (!window.location.pathname.includes('signin.html')) {
    checkAuth();
} 