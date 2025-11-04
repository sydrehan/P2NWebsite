// Add entrance animations
document.addEventListener('DOMContentLoaded', () => {
    // Animate elements on load
    const animateElements = document.querySelectorAll('.link-btn, .contact-card, .tag');
    
    animateElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Add click tracking for analytics (optional)
    const trackClick = (linkName) => {
        console.log(`User clicked: ${linkName}`);
        // You can add analytics tracking here
    };

    // Track link clicks
    document.querySelectorAll('.link-btn').forEach(link => {
        link.addEventListener('click', (e) => {
            const linkName = link.querySelector('h3').textContent;
            trackClick(linkName);
            
            // Add ripple effect
            createRipple(e, link);
        });
    });

    // Track contact card clicks
    document.querySelectorAll('.contact-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const name = card.querySelector('.name').textContent;
            trackClick(`Call ${name}`);
        });
    });
});

// Create ripple effect on click
function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    ripple.style.pointerEvents = 'none';

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add hover sound effect (optional - uncomment if you want sound)
/*
const hoverSound = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUBELTKXh8bllHAU2jdXvzn0vBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bxdju+zpoVIRC0um4PG5ZRwFN4/W8c59LgQnfszw2o87ChJcr+jrq1kVCEKb3PLCcCQELIHO8tiJNwgZZLvs6aFSEQtLpuDxuWUcBTaP1vHOfS4EJ37M8NqPOwoSXK/o66tZFQhCm9zywnAkBCyBzvLYiTcIGWS77OmhUhELS6bg8bllHAU2j9bxzn0uBCd+zPDajzsKElyx6OyrWRUIQpvc8sJwJAQsgc7y2Ik3CBlku+zpoVIRC0um4PG5ZRwFNo/W8c59LgQnfszw2o87ChJcr+jrq1kVCEKb3PLCcCQELIHO8tiJNwgZZLvs6aFSEQtLpuDxuWUcBTaP1vHOfS4EJ37M8NqPOwoSXK/o66tZFQhCm9zywnAkBCyBzvLYiTcIGWS77OmhUhELS6bg8bllHAU2j9bxzn0uBCd+zPDajzsKElyx6OyrWRUIQpvc8sJwJAQsgc7y2Ik3CBlku+zpoVIRC0um4PG5ZRwFNo/W8c59LgQnfszw2o87ChJcr+jrq1kVCEKb3PLCcCQELIHO8tiJNwgZZLvs6aFSEQtLpuDxuWUcBTaP1vHOfS4EJ37M8NqPOwoSXK/o66tZFQhCm9zywnAkBCyBzvLYiTcIGWS77OmhUhELS6bg8bllHAU2j9bxzn0uBCd+zPDajzsKElyx6OyrWRUIQpvc8sJwJAQsgc7y2Ik3CBlku+zpoVIRC0um4PG5ZRwFNo/W8c59LgQnfszw2o87ChJcr+jrq1kVCEKb3PLCcCQELIHO8tiJNwgZZLvs6aFSEQtLpuDxuWUcBTaP1vHOfS4EJ37M8NqPOwoSXK/o66tZFQhCm9zywnAkBCyBzvLYiTcIGWS77OmhUhELS6bg8bllHAU2j9bxzn0uBCd+zPDajzsKElyx6OyrWRUIQpvc8sJwJAQsgc7y2Ik3CBlku+zpoVIRC0um4PG5ZRwFNo/W8c59LgQnfszw2o87ChJcr+jrq1kVCEKb3PLCcCQELIHO8tiJNwgZZLvs6aFSEQtLpuDxuWUcBTaP1vHOfS4EJ37M8NqPOwoSXK/o66tZFQhCm9zywnAkBCyBzvLYiTcIGWS77OmhUhELS6bg8bllHAU2j9bxzn0uBCd+zPDajzsKElyx6OyrWRUIQpvc8sJwJAQsgc7y2Ik3CBlku+zpoVIRC0um4PG5ZRwFNo/W8c59LgQnfszw2o87ChJcr+jrq1kVCEKb3PLCcCQELIHO8tiJNwgZZLvs6Q==');

document.querySelectorAll('.link-btn, .contact-card').forEach(element => {
    element.addEventListener('mouseenter', () => {
        hoverSound.currentTime = 0;
        hoverSound.play().catch(() => {});
    });
});
*/

// Detect if opened from QR code scanner
if (document.referrer === '' && !sessionStorage.getItem('visited')) {
    sessionStorage.setItem('visited', 'true');
    console.log('Opened from QR Code');
    
    // Add special animation for first-time QR visitors
    document.querySelector('.card').style.animation = 'slideUp 0.8s ease, pulse 2s ease 0.8s';
}

// Add parallax effect to background circles
document.addEventListener('mousemove', (e) => {
    const circles = document.querySelectorAll('.circle');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    circles.forEach((circle, index) => {
        const speed = (index + 1) * 20;
        const xMove = (x - 0.5) * speed;
        const yMove = (y - 0.5) * speed;
        
        circle.style.transform = `translate(${xMove}px, ${yMove}px)`;
    });
});

// Add touch feedback for mobile
if ('ontouchstart' in window) {
    document.querySelectorAll('.link-btn, .contact-card, .tag').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// Lazy load logo image
const logo = document.querySelector('.logo');
if (logo && 'IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 100);
                
                observer.unobserve(img);
            }
        });
    });
    
    imageObserver.observe(logo);
}

// Add copy to clipboard functionality for email
const emailLink = document.querySelector('.link-btn.email');
if (emailLink) {
    emailLink.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const email = 'p2nautomation@gmail.com';
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(email).then(() => {
                showToast('Email copied to clipboard!');
            });
        }
    });
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 25px;
        font-size: 0.9rem;
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Add fade out animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(10px);
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// Performance optimization: Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.querySelectorAll('.circle').forEach(circle => {
        circle.style.animation = 'none';
    });
}

console.log('P2N Automation QR Landing Page Loaded Successfully! 🚀');
