// Fresh Juice Co. - JavaScript Functionality

// Product data - Filipino Local Juices
const products = [
    {
        id: 1,
        name: "Calamansi Juice",
        description: "Filipino lemonade made from fresh calamansi (Philippine lime). Tangy, sweet, and refreshing!",
        price: 120,
        image: "fas fa-lemon",
        color: "#90EE90",
        category: "citrus"
    },
    {
        id: 2,
        name: "Buko Juice",
        description: "Fresh young coconut water served chilled. Natural, hydrating, and packed with electrolytes.",
        price: 100,
        image: "fas fa-coconut",
        color: "#8B4513",
        category: "tropical"
    },
    {
        id: 3,
        name: "Rambutan Juice",
        description: "Sweet and exotic juice from fresh rambutan fruit. A tropical Filipino favorite!",
        price: 180,
        image: "fas fa-apple-alt",
        color: "#FF6B6B",
        category: "tropical"
    },
    {
        id: 4,
        name: "Avocado Shake",
        description: "Creamy avocado blended with fresh milk and sugar. Rich, smooth, and delicious!",
        price: 150,
        image: "fas fa-seedling",
        color: "#6B8E23",
        category: "fruit"
    },
    {
        id: 5,
        name: "Carrot-Ginger Juice",
        description: "Fresh carrots with ginger and calamansi. Great for immunity and natural energy boost!",
        price: 130,
        image: "fas fa-carrot",
        color: "#FF8C00",
        category: "vegetable"
    },
    {
        id: 6,
        name: "Dalandan Juice",
        description: "Fresh Philippine orange juice. Sweet, tangy, and rich in Vitamin C!",
        price: 140,
        image: "fas fa-glass-whiskey",
        color: "#FFA500",
        category: "citrus"
    },
    {
        id: 7,
        name: "Kangkong Juice",
        description: "Nutritious water spinach juice with calamansi and honey. Healthy and refreshing!",
        price: 160,
        image: "fas fa-leaf",
        color: "#228B22",
        category: "vegetable"
    },
    {
        id: 8,
        name: "Tawa-tawa Herbal Juice",
        description: "Traditional herbal juice from tawa-tawa plant. Known for its health benefits!",
        price: 170,
        image: "fas fa-spa",
        color: "#4CAF50",
        category: "herbal"
    },
    {
        id: 9,
        name: "Guyabano Juice",
        description: "Sweet and creamy soursop juice. Tropical taste with natural health benefits!",
        price: 200,
        image: "fas fa-pepper-hot",
        color: "#98D8C8",
        category: "tropical"
    },
    {
        id: 10,
        name: "Melon Juice",
        description: "Fresh cantaloupe juice served ice cold. Sweet, refreshing, and naturally hydrating!",
        price: 135,
        image: "fas fa-circle",
        color: "#FFB347",
        category: "fruit"
    },
    {
        id: 11,
        name: "Buko Pandan",
        description: "Young coconut with pandan flavor and sweetened milk. A Filipino classic drink!",
        price: 145,
        image: "fas fa-glass-martini",
        color: "#7CB342",
        category: "specialty"
    },
    {
        id: 12,
        name: "Malunggay Juice",
        description: "Moringa leaves blended with calamansi. Superfood packed with vitamins and minerals!",
        price: 155,
        image: "fas fa-leaf",
        color: "#2E7D32",
        category: "vegetable"
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartModal;
let checkoutModal;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadProducts();
    updateCartCount();
    initializeEventListeners();
    initializeScrollEffects();
    cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
    checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
}

// Load products into the page
function loadProducts() {
    const container = document.getElementById('products-container');
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

// Create individual product card
function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6 mb-4';
    
    col.innerHTML = `
        <div class="product-card">
            <div class="product-image" style="background: linear-gradient(45deg, ${product.color}20, ${product.color}10)">
                <i class="${product.image}" style="color: ${product.color}"></i>
                <div class="product-badge">Fresh</div>
            </div>
            <div class="product-info">
                <h5 class="product-title">${product.name}</h5>
                <p class="product-description">${product.description}</p>
                <div class="product-price">₱${product.price}</div>
                <button class="btn btn-success w-100 add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus me-2"></i>Add to Cart
                </button>
            </div>
        </div>
    `;
    
    return col;
}


// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantity = 1; // Always add 1 item from product page
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
        showNotification(`${product.name} added to cart! (Total: ${existingItem.quantity})`);
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            color: product.color,
            quantity: quantity
        });
        showNotification(`${product.name} added to cart!`);
    }
    
    updateCartCount();
    saveCart();
    
    // Add visual feedback to the button
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check me-2"></i>Added!';
    button.classList.add('btn-success');
    button.classList.remove('btn-success');
    button.classList.add('btn-outline-success');
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.classList.remove('btn-outline-success');
        button.classList.add('btn-success');
    }, 1500);
}

// Update cart item quantity
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            saveCart();
            updateCartDisplay();
            showNotification(`${item.name} quantity updated`);
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCart();
    updateCartDisplay();
    if (item) {
        showNotification(`${item.name} removed from cart`);
    }
}

// Update cart count in navigation
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Update cart display in modal
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartFooter = document.getElementById('cart-footer');
    const cartTotal = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
    } else {
        cartItems.style.display = 'block';
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'flex';
        
        cartItems.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image" style="background: linear-gradient(45deg, ${item.color}20, ${item.color}10)">
                    <i class="${item.image}" style="color: ${item.color}"></i>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₱${item.price} each</div>
                    <div class="cart-item-quantity">
                        <label class="quantity-label-cart">Qty:</label>
                        <div class="quantity-controls-cart">
                            <button class="quantity-btn-cart" onclick="updateCartQuantity(${item.id}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn-cart" onclick="updateCartQuantity(${item.id}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="cart-item-total">
                    <div class="item-total-price">₱${(item.price * item.quantity).toFixed(2)}</div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(cartItem);
            total += item.price * item.quantity;
        });
        
        cartTotal.textContent = total.toFixed(2);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    let icon = 'fas fa-check-circle';
    let bgColor = 'var(--primary-color)';
    
    if (type === 'error') {
        icon = 'fas fa-exclamation-circle';
        bgColor = '#dc3545';
    } else if (type === 'info') {
        icon = 'fas fa-info-circle';
        bgColor = '#17a2b8';
    }
    
    notification.innerHTML = `
        <i class="${icon} me-2"></i>${message}
    `;
    notification.style.background = bgColor;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize event listeners
function initializeEventListeners() {
    // Cart icon click
    document.getElementById('cart-icon').addEventListener('click', function(e) {
        e.preventDefault();
        updateCartDisplay();
        cartModal.show();
    });
    
    // Contact form submission
    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Thank you for your message! We\'ll get back to you soon.');
        this.reset();
    });
    
    // Newsletter subscription
    const newsletterForm = document.querySelector('footer .input-group');
    if (newsletterForm) {
        const subscribeBtn = newsletterForm.querySelector('button');
        const emailInput = newsletterForm.querySelector('input');
        
        subscribeBtn.addEventListener('click', function() {
            if (emailInput.value) {
                showNotification('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }
    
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
}

// Scroll effects
function initializeScrollEffects() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.product-card, .feature-card').forEach(el => {
        observer.observe(el);
    });
}

// Navigation functions
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function scrollToAbout() {
    document.getElementById('about').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// Product filtering (for future enhancement)
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const productId = parseInt(card.querySelector('button').onclick.toString().match(/\d+/)[0]);
        const product = products.find(p => p.id === productId);
        
        if (category === 'all' || product.category === category) {
            card.parentElement.style.display = 'block';
        } else {
            card.parentElement.style.display = 'none';
        }
    });
}

// Search functionality (for future enhancement)
function searchProducts(query) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const title = card.querySelector('.product-title').textContent.toLowerCase();
        const description = card.querySelector('.product-description').textContent.toLowerCase();
        
        if (title.includes(query.toLowerCase()) || description.includes(query.toLowerCase())) {
            card.parentElement.style.display = 'block';
        } else {
            card.parentElement.style.display = 'none';
        }
    });
}

// Add loading states for buttons
function addLoadingState(button, text = 'Loading...') {
    const originalText = button.innerHTML;
    button.innerHTML = `<span class="loading"></span> ${text}`;
    button.disabled = true;
    
    return () => {
        button.innerHTML = originalText;
        button.disabled = false;
    };
}

// Initialize tooltips (Bootstrap)
document.addEventListener('DOMContentLoaded', function() {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Add to cart with loading state
function addToCartWithLoading(productId) {
    const button = event.target;
    const resetButton = addLoadingState(button, 'Adding...');
    
    setTimeout(() => {
        addToCart(productId);
        resetButton();
    }, 500);
}

// Mobile menu close on link click
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    });
});

// Add cart item quantity update functionality
function updateCartItemQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            saveCart();
            updateCartDisplay();
        }
    }
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
    if (cart.length > 0) {
        updateCartDisplay();
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key closes modal
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal.show');
        if (openModal) {
            const modal = bootstrap.Modal.getInstance(openModal);
            modal.hide();
        }
    }
});

// Add cart persistence across browser sessions
window.addEventListener('beforeunload', function() {
    saveCart();
});

// Checkout functionality
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    cartModal.hide();
    updateCheckoutDisplay();
    checkoutModal.show();
}

function updateCheckoutDisplay() {
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutTotal = document.getElementById('checkout-total');
    
    // Clear previous items
    checkoutItems.innerHTML = '';
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const checkoutItem = document.createElement('div');
        checkoutItem.className = 'd-flex justify-content-between align-items-center mb-2 pb-2 border-bottom';
        checkoutItem.innerHTML = `
            <div class="d-flex align-items-center">
                <div class="product-icon" style="background: linear-gradient(45deg, ${item.color}20, ${item.color}10);">
                    <i class="${item.image}" style="color: ${item.color};"></i>
                </div>
                <div class="flex-grow-1">
                    <div class="fw-bold mb-1">${item.name}</div>
                    <small class="text-muted">Quantity: ${item.quantity}</small>
                </div>
            </div>
            <div class="fw-bold text-success">₱${(item.price * item.quantity).toFixed(2)}</div>
        `;
        checkoutItems.appendChild(checkoutItem);
        subtotal += item.price * item.quantity;
    });
    
    checkoutSubtotal.textContent = subtotal.toFixed(2);
    updateDeliveryFee();
}

function updateDeliveryFee() {
    const deliveryFee = document.getElementById('delivery-fee');
    const checkoutTotal = document.getElementById('checkout-total');
    const checkoutSubtotal = parseFloat(document.getElementById('checkout-subtotal').textContent);
    
    const selectedMod = document.querySelector('input[name="mod"]:checked').value;
    let fee = 0;
    
    switch(selectedMod) {
        case 'standard':
            fee = 150;
            break;
        case 'express':
            fee = 300;
            break;
        case 'pickup':
            fee = 0;
            break;
    }
    
    deliveryFee.textContent = `₱${fee.toFixed(2)}`;
    checkoutTotal.textContent = (checkoutSubtotal + fee).toFixed(2);
}

function processCheckout() {
    // Get form data
    const formData = {
        customerName: document.getElementById('customer-name').value.trim(),
        customerPhone: document.getElementById('customer-phone').value.trim(),
        customerEmail: document.getElementById('customer-email').value.trim(),
        deliveryAddress: document.getElementById('delivery-address').value.trim(),
        modeOfDelivery: document.querySelector('input[name="mod"]:checked').value,
        paymentMethod: document.querySelector('input[name="payment"]:checked').value,
        specialInstructions: document.getElementById('special-instructions').value.trim(),
        items: cart,
        subtotal: parseFloat(document.getElementById('checkout-subtotal').textContent),
        deliveryFee: parseFloat(document.getElementById('delivery-fee').textContent.replace('₱', '')),
        total: parseFloat(document.getElementById('checkout-total').textContent)
    };
    
    // Validate form
    if (!validateCheckoutForm(formData)) {
        return;
    }
    
    // Process order (simulate order processing)
    const button = event.target;
    const resetButton = addLoadingState(button, 'Processing...');
    
    setTimeout(() => {
        // Save order to localStorage (in real app, this would go to a server)
        const orderId = generateOrderId();
        const order = {
            id: orderId,
            ...formData,
            orderDate: new Date().toISOString(),
            status: 'pending'
        };
        
        // Save to localStorage
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Clear cart
        cart = [];
        updateCartCount();
        saveCart();
        
        // Close modals
        checkoutModal.hide();
        
        // Show success message
        showOrderConfirmation(orderId, formData);
        
        resetButton();
    }, 2000);
}

function validateCheckoutForm(formData) {
    const errors = [];
    
    if (!formData.customerName) {
        errors.push('Full name is required');
    }
    
    if (!formData.customerPhone) {
        errors.push('Phone number is required');
    } else if (!isValidPhone(formData.customerPhone)) {
        errors.push('Please enter a valid phone number');
    }
    
    if (!formData.customerEmail) {
        errors.push('Email address is required');
    } else if (!isValidEmail(formData.customerEmail)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!formData.deliveryAddress) {
        errors.push('Delivery address is required');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join(', '));
        return false;
    }
    
    return true;
}

function isValidPhone(phone) {
    const phoneRegex = /^(\+63|0)[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function generateOrderId() {
    return 'ORD-' + Date.now().toString(36).toUpperCase();
}

function showOrderConfirmation(orderId, orderData) {
    const confirmationMessage = `
        <div class="text-center">
            <i class="fas fa-check-circle fa-4x text-success mb-3"></i>
            <h4 class="fw-bold text-success">Order Placed Successfully!</h4>
            <p class="lead">Thank you for your order, ${orderData.customerName}!</p>
            <div class="bg-light p-3 rounded mb-3">
                <p class="mb-1"><strong>Order ID:</strong> ${orderId}</p>
                <p class="mb-1"><strong>Total Amount:</strong> ₱${orderData.total.toFixed(2)}</p>
                <p class="mb-1"><strong>Delivery Method:</strong> ${getDeliveryMethodName(orderData.modeOfDelivery)}</p>
                <p class="mb-0"><strong>Payment Method:</strong> ${getPaymentMethodName(orderData.paymentMethod)}</p>
            </div>
            <p class="text-muted">We'll send you an email confirmation shortly. Your order will be processed within 24 hours.</p>
        </div>
    `;
    
    // Create and show confirmation modal
    const confirmationModal = document.createElement('div');
    confirmationModal.className = 'modal fade order-confirmation-modal';
    confirmationModal.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-body p-4">
                    ${confirmationMessage}
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-success btn-lg" data-bs-dismiss="modal">
                        <i class="fas fa-shopping-bag me-2"></i>Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(confirmationModal);
    const modal = new bootstrap.Modal(confirmationModal);
    modal.show();
    
    // Remove modal from DOM after it's hidden
    confirmationModal.addEventListener('hidden.bs.modal', function() {
        document.body.removeChild(confirmationModal);
    });
}

function getDeliveryMethodName(mod) {
    switch(mod) {
        case 'standard': return 'Standard Delivery (2-3 days)';
        case 'express': return 'Express Delivery (1 day)';
        case 'pickup': return 'Store Pickup';
        default: return mod;
    }
}

function getPaymentMethodName(payment) {
    switch(payment) {
        case 'cod': return 'Cash on Delivery';
        case 'gcash': return 'GCash';
        case 'bank': return 'Bank Transfer';
        default: return payment;
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Fresh Juice Co. - E-commerce site loaded successfully!');
    
    // Add event listeners for delivery method changes
    document.addEventListener('change', function(e) {
        if (e.target.name === 'mod') {
            updateDeliveryFee();
        }
    });
});
