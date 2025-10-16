 // API endpoints
const API_URL = 'http://localhost:5000/api';

// Authentication functions
async function registerUser(userData) {
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            window.location.href = '/nutrition.html';
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        console.error('Registration error:', error);
        showError(error.message);
    }
}

async function loginUser(credentials) {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credentials)
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            window.location.href = '/nutrition.html';
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        console.error('Login error:', error);
        showError(error.message);
    }
}

// Nutrition functions
async function getNutritionRecommendations() {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/nutrition/recommendations`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const data = await response.json();
        if (response.ok) {
            displayNutritionRecommendations(data);
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        console.error('Nutrition recommendations error:', error);
        showError(error.message);
    }
}

async function updateNutritionPreferences(preferences) {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/nutrition/preferences`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(preferences)
        });
        const data = await response.json();
        if (response.ok) {
            showSuccess('Preferences updated successfully');
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        console.error('Update preferences error:', error);
        showError(error.message);
    }
}

// UI Helper functions
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
    setTimeout(() => errorDiv.remove(), 3000);
}

function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    document.body.appendChild(successDiv);
    setTimeout(() => successDiv.remove(), 3000);
}

function displayNutritionRecommendations(data) {
    const container = document.querySelector('.nutrition-grid');
    if (!container) return;

    // Clear existing content
    container.innerHTML = '';

    // Display period nutrition
    if (data.periodNutrition) {
        const periodCard = createNutritionCard('Period Nutrition', data.periodNutrition);
        container.appendChild(periodCard);
    }

    // Display pregnancy nutrition
    if (data.pregnancyNutrition) {
        const pregnancyCard = createNutritionCard('Pregnancy Nutrition', data.pregnancyNutrition);
        container.appendChild(pregnancyCard);
    }

    // Display menopause nutrition
    if (data.menopauseNutrition) {
        const menopauseCard = createNutritionCard('Menopause Nutrition', data.menopauseNutrition);
        container.appendChild(menopauseCard);
    }
}

function createNutritionCard(title, data) {
    const card = document.createElement('div');
    card.className = 'nutrition-card';
    
    card.innerHTML = `
        <h3><i class="fas fa-utensils"></i> ${title}</h3>
        <div class="nutrition-content">
            <div class="foods-section">
                <h4>Recommended Foods</h4>
                <ul>
                    ${data.foods.map(food => `
                        <li>
                            <strong>${food.name}</strong>
                            <ul>
                                ${food.examples.map(example => `<li>${example}</li>`).join('')}
                            </ul>
                        </li>
                    `).join('')}
                </ul>
            </div>
            <div class="tips-section">
                <h4>Tips</h4>
                <ul>
                    ${data.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    return card;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token && !window.location.pathname.includes('index.html')) {
        window.location.href = '/index.html';
    }

    // Initialize nutrition page
    if (window.location.pathname.includes('nutrition.html')) {
        getNutritionRecommendations();
    }

    // Handle form submissions
    const signinForm = document.querySelector('.signin-form');
    if (signinForm) {
        signinForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            await loginUser({ email, password });
        });
    }

    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            showSuccess('Thank you for subscribing to our newsletter!');
            newsletterForm.reset();
        });
    }
}); 