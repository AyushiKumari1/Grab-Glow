// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Product filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const productItems = document.querySelectorAll('.product-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        productItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                item.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// AR Try-On Simulation
const arButtons = document.querySelectorAll('.ar-try, .ar-try-btn');
arButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Simulate AR try-on experience
        showARModal();
    });
});

function showARModal() {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 20px;
        text-align: center;
        max-width: 400px;
        width: 90%;
        position: relative;
    `;
    
    modalContent.innerHTML = `
        <button class="close-modal" style="
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
        ">&times;</button>
        <div style="margin-bottom: 1rem;">
            <i class="fas fa-magic" style="font-size: 3rem; color: #e91e63; margin-bottom: 1rem;"></i>
        </div>
        <h3 style="margin-bottom: 1rem; color: #333;">AR Try-On Experience</h3>
        <p style="color: #666; margin-bottom: 2rem; line-height: 1.6;">
            Our AR technology allows you to virtually try on clothes and see how they look on you before making a purchase.
        </p>
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 10px; margin-bottom: 2rem;">
            <p style="color: #666; font-size: 0.9rem;">
                <i class="fas fa-info-circle" style="color: #e91e63;"></i>
                AR feature coming soon! For now, enjoy our virtual styling recommendations.
            </p>
        </div>
        <button class="btn-primary" style="width: 100%; padding: 12px; border: none; border-radius: 25px; background: #e91e63; color: white; font-weight: 600; cursor: pointer;">
            Get Style Recommendations
        </button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeModal = () => {
        document.body.removeChild(modal);
    };
    
    modalContent.querySelector('.close-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    // Close on Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// AI Style Tools Simulation
const styleButtons = document.querySelectorAll('.feature-btn');
styleButtons.forEach(button => {
    if (button.textContent.includes('Styled')) {
        button.addEventListener('click', () => {
            showStyleModal();
        });
    }
});

function showStyleModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 20px;
        text-align: center;
        max-width: 500px;
        width: 90%;
        position: relative;
    `;
    
    modalContent.innerHTML = `
        <button class="close-modal" style="
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
        ">&times;</button>
        <div style="margin-bottom: 1rem;">
            <i class="fas fa-robot" style="font-size: 3rem; color: #e91e63; margin-bottom: 1rem;"></i>
        </div>
        <h3 style="margin-bottom: 1rem; color: #333;">AI Style Assistant</h3>
        <p style="color: #666; margin-bottom: 2rem; line-height: 1.6;">
            Our AI analyzes your preferences and suggests personalized outfits that match your style and body type.
        </p>
        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 10px; margin-bottom: 2rem;">
            <h4 style="color: #333; margin-bottom: 1rem;">Style Recommendations:</h4>
            <div style="text-align: left;">
                <p style="color: #666; margin-bottom: 0.5rem;">• Casual Chic: Perfect for everyday wear</p>
                <p style="color: #666; margin-bottom: 0.5rem;">• Professional Elegance: Office-ready outfits</p>
                <p style="color: #666; margin-bottom: 0.5rem;">• Trendy Casual: Latest fashion trends</p>
                <p style="color: #666;">• Special Occasions: Event-appropriate styles</p>
            </div>
        </div>
        <button class="btn-primary" style="width: 100%; padding: 12px; border: none; border-radius: 25px; background: #e91e63; color: white; font-weight: 600; cursor: pointer;">
            Start Style Quiz
        </button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    const closeModal = () => {
        document.body.removeChild(modal);
    };
    
    modalContent.querySelector('.close-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Customization Simulation
const customizeButtons = document.querySelectorAll('.feature-btn');
customizeButtons.forEach(button => {
    if (button.textContent.includes('Customize')) {
        button.addEventListener('click', () => {
            showCustomizeModal();
        });
    }
});

function showCustomizeModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 20px;
        text-align: center;
        max-width: 500px;
        width: 90%;
        position: relative;
    `;
    
    modalContent.innerHTML = `
        <button class="close-modal" style="
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
        ">&times;</button>
        <div style="margin-bottom: 1rem;">
            <i class="fas fa-paint-brush" style="font-size: 3rem; color: #e91e63; margin-bottom: 1rem;"></i>
        </div>
        <h3 style="margin-bottom: 1rem; color: #333;">Customize Your Style</h3>
        <p style="color: #666; margin-bottom: 2rem; line-height: 1.6;">
            Create unique pieces that reflect your personality with our customization tools.
        </p>
        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 10px; margin-bottom: 2rem;">
            <h4 style="color: #333; margin-bottom: 1rem;">Customization Options:</h4>
            <div style="text-align: left;">
                <p style="color: #666; margin-bottom: 0.5rem;">• Color Variations: Choose from 50+ colors</p>
                <p style="color: #666; margin-bottom: 0.5rem;">• Size Adjustments: Perfect fit guarantee</p>
                <p style="color: #666; margin-bottom: 0.5rem;">• Pattern Selection: Unique designs</p>
                <p style="color: #666;">• Personal Embroidery: Add your name or message</p>
            </div>
        </div>
        <button class="btn-primary" style="width: 100%; padding: 12px; border: none; border-radius: 25px; background: #e91e63; color: white; font-weight: 600; cursor: pointer;">
            Start Customizing
        </button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    const closeModal = () => {
        document.body.removeChild(modal);
    };
    
    modalContent.querySelector('.close-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Newsletter Subscription
const newsletterForm = document.querySelector('.newsletter');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        if (email) {
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            newsletterForm.querySelector('input[type="email"]').value = '';
        }
    });
}

// Contact Form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#e91e63'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.problem-card, .feature-card, .product-item, .about-text, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Product Hover Effects
document.querySelectorAll('.product-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1)';
    });
});

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add click effects to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


