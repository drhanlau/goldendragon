// =============================================
// 金龍餅家 - Premium CNY Cookies Landing Page
// JavaScript Interactions
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initScrollReveal();
    initMobileMenu();
    initFormValidation();
    initSmoothScroll();
    initProductCards();
    initCounterAnimation();
});

// =============================================
// Navbar Scroll Effect
// =============================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// =============================================
// Mobile Menu Toggle
// =============================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');

            // Create mobile menu if not exists
            let mobileMenu = document.querySelector('.mobile-menu');

            if (!mobileMenu) {
                mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-menu';
                mobileMenu.innerHTML = `
                    <div class="mobile-menu-content">
                        <a href="#products">年餅系列</a>
                        <a href="#gift-sets">禮盒套裝</a>
                        <a href="#about">品牌故事</a>
                        <a href="#contact">聯繫我們</a>
                        <a href="#order" class="mobile-cta">立即訂購</a>
                    </div>
                `;
                document.body.appendChild(mobileMenu);

                // Add styles for mobile menu
                const style = document.createElement('style');
                style.textContent = `
                    .mobile-menu {
                        position: fixed;
                        top: 80px;
                        left: 20px;
                        right: 20px;
                        background: white;
                        border-radius: 16px;
                        box-shadow: 0 16px 48px rgba(0,0,0,0.15);
                        padding: 20px;
                        z-index: 999;
                        opacity: 0;
                        visibility: hidden;
                        transform: translateY(-20px);
                        transition: all 0.3s ease;
                    }
                    .mobile-menu.active {
                        opacity: 1;
                        visibility: visible;
                        transform: translateY(0);
                    }
                    .mobile-menu-content {
                        display: flex;
                        flex-direction: column;
                        gap: 16px;
                    }
                    .mobile-menu-content a {
                        padding: 12px 20px;
                        font-weight: 500;
                        color: #1C1917;
                        border-radius: 8px;
                        transition: all 0.3s ease;
                    }
                    .mobile-menu-content a:hover {
                        background: #FAFAF9;
                        color: #CA8A04;
                    }
                    .mobile-menu-content .mobile-cta {
                        background: #1C1917;
                        color: white;
                        text-align: center;
                    }
                    .mobile-menu-content .mobile-cta:hover {
                        background: #CA8A04;
                    }
                    .mobile-menu-btn.active span:nth-child(1) {
                        transform: rotate(45deg) translate(5px, 5px);
                    }
                    .mobile-menu-btn.active span:nth-child(2) {
                        opacity: 0;
                    }
                    .mobile-menu-btn.active span:nth-child(3) {
                        transform: rotate(-45deg) translate(5px, -5px);
                    }
                `;
                document.head.appendChild(style);

                // Close menu when clicking links
                mobileMenu.querySelectorAll('a').forEach(link => {
                    link.addEventListener('click', () => {
                        mobileMenu.classList.remove('active');
                        menuBtn.classList.remove('active');
                    });
                });
            }

            mobileMenu.classList.toggle('active');
        });
    }
}

// =============================================
// Scroll Reveal Animation
// =============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.product-card, .gift-card, .testimonial-card, .about-content, .about-image, .section-header'
    );

    const revealOnScroll = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                element.classList.add('reveal', 'active');
            }
        });
    };

    // Add reveal class to elements
    revealElements.forEach(element => {
        element.classList.add('reveal');
    });

    // Initial check
    revealOnScroll();

    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);
}

// =============================================
// Form Validation & Submission
// =============================================
function initFormValidation() {
    const form = document.getElementById('orderForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            // Simple validation
            let isValid = true;
            const requiredFields = ['name', 'phone', 'product', 'quantity'];

            requiredFields.forEach(field => {
                const input = form.querySelector(`[name="${field}"]`);
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#DC2626';
                } else {
                    input.style.borderColor = '#D6D3D1';
                }
            });

            if (isValid) {
                // Show success message
                showNotification('訂單已提交！我們會盡快聯繫您確認訂單。', 'success');
                form.reset();
            } else {
                showNotification('請填寫所有必填欄位', 'error');
            }
        });

        // Remove error styling on input
        form.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('focus', function() {
                this.style.borderColor = '#CA8A04';
            });
            input.addEventListener('blur', function() {
                if (this.value.trim()) {
                    this.style.borderColor = '#D6D3D1';
                }
            });
        });
    }
}

// =============================================
// Notification System
// =============================================
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 16px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }
        .notification-success {
            background: #166534;
            color: white;
        }
        .notification-error {
            background: #DC2626;
            color: white;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            line-height: 1;
        }
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// =============================================
// Smooth Scroll
// =============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =============================================
// Product Card Interactions
// =============================================
function initProductCards() {
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const quickViewBtns = document.querySelectorAll('.quick-view');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;

            // Add animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            showNotification(`${productName} 已加入購物車`, 'success');
        });
    });

    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            const productDesc = productCard.querySelector('.product-desc').textContent;
            const productImg = productCard.querySelector('.product-image img').src;

            showProductModal(productName, productPrice, productDesc, productImg);
        });
    });
}

// =============================================
// Product Modal
// =============================================
function showProductModal(name, price, desc, img) {
    // Remove existing modal
    const existingModal = document.querySelector('.product-modal');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="product-modal-overlay"></div>
        <div class="product-modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-image">
                <img src="${img}" alt="${name}">
            </div>
            <div class="modal-info">
                <h3>${name}</h3>
                <p class="modal-price">${price}</p>
                <p class="modal-desc">${desc}</p>
                <div class="modal-quantity">
                    <label>數量:</label>
                    <div class="quantity-control">
                        <button class="qty-btn minus">-</button>
                        <input type="number" value="1" min="1" max="99">
                        <button class="qty-btn plus">+</button>
                    </div>
                </div>
                <button class="btn btn-primary modal-add-cart">加入購物車</button>
            </div>
        </div>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .product-modal {
            position: fixed;
            inset: 0;
            z-index: 10001;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .product-modal-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(4px);
        }
        .product-modal-content {
            position: relative;
            background: white;
            border-radius: 24px;
            max-width: 800px;
            width: 100%;
            display: grid;
            grid-template-columns: 1fr 1fr;
            overflow: hidden;
            animation: modalIn 0.3s ease;
        }
        @keyframes modalIn {
            from {
                opacity: 0;
                transform: scale(0.9);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        .modal-close {
            position: absolute;
            top: 16px;
            right: 16px;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: white;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            z-index: 10;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
        }
        .modal-close:hover {
            background: #DC2626;
            color: white;
        }
        .modal-image {
            height: 400px;
        }
        .modal-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .modal-info {
            padding: 40px;
            display: flex;
            flex-direction: column;
        }
        .modal-info h3 {
            font-family: 'Cormorant', serif;
            font-size: 2rem;
            color: #1C1917;
            margin-bottom: 8px;
        }
        .modal-price {
            font-family: 'Cormorant', serif;
            font-size: 1.5rem;
            font-weight: 700;
            color: #CA8A04;
            margin-bottom: 16px;
        }
        .modal-desc {
            color: #57534E;
            line-height: 1.6;
            margin-bottom: 24px;
        }
        .modal-quantity {
            margin-bottom: 24px;
        }
        .modal-quantity label {
            display: block;
            font-weight: 600;
            margin-bottom: 8px;
        }
        .quantity-control {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        .qty-btn {
            width: 40px;
            height: 40px;
            border-radius: 8px;
            border: 2px solid #D6D3D1;
            background: white;
            font-size: 1.2rem;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .qty-btn:hover {
            border-color: #CA8A04;
            color: #CA8A04;
        }
        .quantity-control input {
            width: 60px;
            height: 40px;
            text-align: center;
            border: 2px solid #D6D3D1;
            border-radius: 8px;
            font-size: 1rem;
        }
        .modal-add-cart {
            margin-top: auto;
        }
        @media (max-width: 768px) {
            .product-modal-content {
                grid-template-columns: 1fr;
                max-height: 90vh;
                overflow-y: auto;
            }
            .modal-image {
                height: 250px;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(modal);

    // Event listeners
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.product-modal-overlay');
    const minusBtn = modal.querySelector('.qty-btn.minus');
    const plusBtn = modal.querySelector('.qty-btn.plus');
    const qtyInput = modal.querySelector('.quantity-control input');
    const addCartBtn = modal.querySelector('.modal-add-cart');

    closeBtn.addEventListener('click', () => modal.remove());
    overlay.addEventListener('click', () => modal.remove());

    minusBtn.addEventListener('click', () => {
        if (qtyInput.value > 1) {
            qtyInput.value = parseInt(qtyInput.value) - 1;
        }
    });

    plusBtn.addEventListener('click', () => {
        if (qtyInput.value < 99) {
            qtyInput.value = parseInt(qtyInput.value) + 1;
        }
    });

    addCartBtn.addEventListener('click', () => {
        showNotification(`${name} x ${qtyInput.value} 已加入購物車`, 'success');
        modal.remove();
    });

    // Close on escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modal.remove();
        }
    });
}

// =============================================
// Counter Animation
// =============================================
function initCounterAnimation() {
    const stats = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateCounters = () => {
        if (animated) return;

        const heroSection = document.querySelector('.hero');
        const heroBottom = heroSection.getBoundingClientRect().bottom;

        if (heroBottom < window.innerHeight + 100) {
            animated = true;

            stats.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/[0-9]/g, '');

                let current = 0;
                const increment = number / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        stat.textContent = text;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + suffix;
                    }
                }, 30);
            });
        }
    };

    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Check on load
}

// =============================================
// Parallax Effect for Hero
// =============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.main-hero-img');
    const floatingCookies = document.querySelectorAll('.floating-cookie');

    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
    }

    floatingCookies.forEach((cookie, index) => {
        const speed = 0.05 * (index + 1);
        cookie.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// =============================================
// Preloader (Optional)
// =============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
