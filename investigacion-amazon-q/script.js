// Base de datos simulada de productos
const products = [
    {
        id: 1,
        name: "Nike Air Max 270",
        brand: "Nike",
        price: 129.99,
        originalPrice: 159.99,
        category: "deportivos",
        rating: 4.5,
        reviews: 234,
        description: "Zapatillas deportivas con tecnología Air Max para máxima comodidad y estilo urbano.",
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
        specs: ["Material: Mesh y sintético", "Suela: Goma", "Tecnología Air Max", "Uso: Casual/Deportivo"],
        image: "👟"
    },
    {
        id: 2,
        name: "Adidas Ultraboost 22",
        brand: "Adidas",
        price: 189.99,
        category: "deportivos",
        rating: 4.7,
        reviews: 156,
        description: "Zapatillas de running con tecnología Boost para máximo retorno de energía.",
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5],
        specs: ["Material: Primeknit", "Suela: Continental", "Tecnología Boost", "Uso: Running"],
        image: "👟"
    },
    {
        id: 3,
        name: "Clarks Desert Boot",
        brand: "Clarks",
        price: 149.99,
        category: "casuales",
        rating: 4.3,
        reviews: 89,
        description: "Botas desert clásicas de cuero genuino, perfectas para cualquier ocasión casual.",
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
        specs: ["Material: Cuero genuino", "Suela: Crepe", "Estilo: Casual", "Origen: Inglaterra"],
        image: "🥾"
    },
    {
        id: 4,
        name: "Timberland 6-Inch Premium",
        brand: "Timberland",
        price: 199.99,
        category: "botas",
        rating: 4.6,
        reviews: 312,
        description: "Botas impermeables de cuero premium, ideales para trabajo y aventuras al aire libre.",
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        specs: ["Material: Cuero Nubuck", "Impermeables", "Suela antideslizante", "Uso: Trabajo/Outdoor"],
        image: "🥾"
    },
    {
        id: 5,
        name: "Puma Suede Classic",
        brand: "Puma",
        price: 79.99,
        originalPrice: 99.99,
        category: "casuales",
        rating: 4.2,
        reviews: 178,
        description: "Zapatillas clásicas de ante con diseño retro y comodidad moderna.",
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
        specs: ["Material: Ante", "Suela: Goma", "Estilo: Retro", "Uso: Casual"],
        image: "👟"
    },
    {
        id: 6,
        name: "Oxford Formal Negro",
        brand: "Clarks",
        price: 119.99,
        category: "formales",
        rating: 4.4,
        reviews: 67,
        description: "Zapatos Oxford de cuero negro para ocasiones formales y de negocios.",
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
        specs: ["Material: Cuero genuino", "Suela: Cuero", "Estilo: Formal", "Color: Negro"],
        image: "👞"
    }
];

// Carrito de compras
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Usuario actual
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Usuarios registrados (simulado)
let users = JSON.parse(localStorage.getItem('users')) || [
    {
        id: 1,
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@email.com',
        phone: '555-0123',
        password: '123456',
        birthdate: '1990-01-15',
        addresses: [
            {
                id: 1,
                name: 'Casa',
                street: 'Calle Principal 123',
                city: 'Ciudad',
                state: 'Estado',
                zip: '12345',
                isDefault: true
            }
        ]
    }
];

// Pedidos (simulado)
let orders = JSON.parse(localStorage.getItem('orders')) || [
    {
        id: "ORD-2024-001",
        date: "2024-01-15",
        status: "entregado",
        userId: 1,
        total: 259.98,
        items: [
            { productId: 1, quantity: 1, size: 9 },
            { productId: 3, quantity: 1, size: 8.5 }
        ],
        shipping: {
            name: "Juan Pérez",
            address: "Calle Principal 123, Ciudad, Estado 12345"
        }
    },
    {
        id: "ORD-2024-002",
        date: "2024-01-20",
        status: "enviado",
        userId: 1,
        total: 189.99,
        items: [
            { productId: 2, quantity: 1, size: 10 }
        ],
        shipping: {
            name: "Juan Pérez",
            address: "Calle Principal 123, Ciudad, Estado 12345"
        }
    }
];

// Funciones de utilidad
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
    });
}

function updateNavigation() {
    const authNav = document.getElementById('auth-nav');
    if (!authNav) return;
    
    if (currentUser) {
        authNav.innerHTML = `
            <a href="historial.html">Mis Pedidos</a>
            <a href="carrito.html" class="cart-link">
                Carrito (<span id="cart-count">0</span>)
            </a>
            <div class="user-menu">
                <span>${currentUser.firstName}</span>
                <div class="dropdown">
                    <a href="perfil.html">Mi Perfil</a>
                    <a href="#" onclick="logout()">Cerrar Sesión</a>
                </div>
            </div>
        `;
    } else {
        authNav.innerHTML = `
            <a href="carrito.html" class="cart-link">
                Carrito (<span id="cart-count">0</span>)
            </a>
            <a href="login.html">Iniciar Sesión</a>
            <a href="registro.html">Registrarse</a>
        `;
    }
    updateCartCount();
}

function requireAuth() {
    if (!currentUser) {
        alert('Debes iniciar sesión para acceder a esta sección');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    if (hasHalfStar) {
        stars += '☆';
    }
    for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
        stars += '☆';
    }
    
    return stars;
}

function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Funciones para la página principal
function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-grid');
    if (!featuredGrid) return;
    
    const featuredProducts = products.slice(0, 4);
    featuredGrid.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    return `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-brand">${product.brand}</div>
                <div class="product-price">
                    ${formatPrice(product.price)}
                    ${product.originalPrice ? `<span style="text-decoration: line-through; color: #7f8c8d; margin-left: 0.5rem;">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span>(${product.reviews})</span>
                </div>
            </div>
        </div>
    `;
}

function filterByCategory(category) {
    window.location.href = `productos.html?category=${category}`;
}

function viewProduct(productId) {
    window.location.href = `producto-detalle.html?id=${productId}`;
}

// Funciones para la página de productos
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    let filteredProducts = [...products];
    
    // Aplicar filtros desde URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFilter = urlParams.get('category');
    if (categoryFilter) {
        document.getElementById('category-filter').value = categoryFilter;
        filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
    }
    
    displayProducts(filteredProducts);
    setupFilters();
}

function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('products-grid');
    const productsCount = document.getElementById('products-count');
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No se encontraron productos.</p>';
    } else {
        productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    }
    
    productsCount.textContent = `${productsToShow.length} productos encontrados`;
}

function setupFilters() {
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const brandFilter = document.getElementById('brand-filter');
    const priceFilter = document.getElementById('price-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    [searchInput, categoryFilter, brandFilter, priceFilter, sortFilter].forEach(element => {
        if (element) {
            element.addEventListener('change', applyFilters);
            element.addEventListener('input', applyFilters);
        }
    });
}

function applyFilters() {
    let filteredProducts = [...products];
    
    // Filtro de búsqueda
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filtro de categoría
    const category = document.getElementById('category-filter').value;
    if (category) {
        filteredProducts = filteredProducts.filter(product => product.category === category);
    }
    
    // Filtro de marca
    const brand = document.getElementById('brand-filter').value;
    if (brand) {
        filteredProducts = filteredProducts.filter(product => product.brand === brand);
    }
    
    // Filtro de precio
    const priceRange = document.getElementById('price-filter').value;
    if (priceRange) {
        const [min, max] = priceRange.split('-').map(p => p === '+' ? Infinity : parseFloat(p));
        filteredProducts = filteredProducts.filter(product => {
            return product.price >= min && (max === undefined || product.price <= max);
        });
    }
    
    // Ordenamiento
    const sortBy = document.getElementById('sort-filter').value;
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
        default:
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    displayProducts(filteredProducts);
}

function clearFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('category-filter').value = '';
    document.getElementById('brand-filter').value = '';
    document.getElementById('price-filter').value = '';
    document.getElementById('sort-filter').value = 'name';
    applyFilters();
}

// Funciones para detalle del producto
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'productos.html';
        return;
    }
    
    const product = getProductById(productId);
    if (!product) {
        window.location.href = 'productos.html';
        return;
    }
    
    // Cargar información del producto
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('current-price').textContent = formatPrice(product.price);
    if (product.originalPrice) {
        document.getElementById('original-price').textContent = formatPrice(product.originalPrice);
        document.getElementById('original-price').style.display = 'inline';
    }
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('product-stars').textContent = generateStars(product.rating);
    document.getElementById('rating-text').textContent = `${product.rating} (${product.reviews} reseñas)`;
    
    // Cargar imágenes
    const mainImage = document.getElementById('main-image');
    mainImage.style.display = 'flex';
    mainImage.style.alignItems = 'center';
    mainImage.style.justifyContent = 'center';
    mainImage.style.fontSize = '8rem';
    mainImage.textContent = product.image;
    
    // Cargar tallas
    const sizeOptions = document.getElementById('size-options');
    sizeOptions.innerHTML = product.sizes.map(size => 
        `<div class="size-option" onclick="selectSize(${size})">${size}</div>`
    ).join('');
    
    // Cargar especificaciones
    const specsContainer = document.getElementById('product-specs');
    specsContainer.innerHTML = product.specs.map(spec => `<li>${spec}</li>`).join('');
    
    // Cargar productos relacionados
    loadRelatedProducts(product.category, product.id);
    
    // Guardar producto actual
    window.currentProduct = product;
}

function selectSize(size) {
    document.querySelectorAll('.size-option').forEach(option => {
        option.classList.remove('selected');
    });
    event.target.classList.add('selected');
    window.selectedSize = size;
}

function changeQuantity(change) {
    const quantityElement = document.getElementById('quantity');
    let quantity = parseInt(quantityElement.textContent);
    quantity = Math.max(1, quantity + change);
    quantityElement.textContent = quantity;
}

function addToCart() {
    if (!window.selectedSize) {
        alert('Por favor selecciona una talla');
        return;
    }
    
    const quantity = parseInt(document.getElementById('quantity').textContent);
    const existingItem = cart.find(item => 
        item.productId === window.currentProduct.id && item.size === window.selectedSize
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            productId: window.currentProduct.id,
            size: window.selectedSize,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Producto agregado al carrito');
}

function buyNow() {
    addToCart();
    window.location.href = 'carrito.html';
}

function loadRelatedProducts(category, excludeId) {
    const relatedGrid = document.getElementById('related-products');
    if (!relatedGrid) return;
    
    const relatedProducts = products
        .filter(product => product.category === category && product.id !== excludeId)
        .slice(0, 4);
    
    relatedGrid.innerHTML = relatedProducts.map(product => createProductCard(product)).join('');
}

// Funciones del carrito
function loadCart() {
    const cartItems = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }
    
    cartItems.style.display = 'block';
    emptyCart.style.display = 'none';
    
    cartItems.innerHTML = cart.map(item => {
        const product = getProductById(item.productId);
        return `
            <div class="cart-item">
                <div class="cart-item-image">${product.image}</div>
                <div class="cart-item-info">
                    <h4>${product.name}</h4>
                    <p>Marca: ${product.brand}</p>
                    <p>Talla: ${item.size}</p>
                    <p>Precio: ${formatPrice(product.price)}</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button onclick="updateCartQuantity(${item.productId}, ${item.size}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.productId}, ${item.size}, 1)">+</button>
                    </div>
                    <button onclick="removeFromCart(${item.productId}, ${item.size})" class="btn-secondary">Eliminar</button>
                </div>
            </div>
        `;
    }).join('');
    
    updateCartSummary();
}

function updateCartQuantity(productId, size, change) {
    const item = cart.find(item => item.productId === productId && item.size === size);
    if (item) {
        item.quantity = Math.max(1, item.quantity + change);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.productId === productId && item.size === size));
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => {
        const product = getProductById(item.productId);
        return total + (product.price * item.quantity);
    }, 0);
    
    const shipping = subtotal > 100 ? 0 : 10;
    const taxes = subtotal * 0.08;
    const total = subtotal + shipping + taxes;
    
    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('shipping').textContent = formatPrice(shipping);
    document.getElementById('taxes').textContent = formatPrice(taxes);
    document.getElementById('total').textContent = formatPrice(total);
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    if (!requireAuth()) return;
    window.location.href = 'checkout.html';
}

// Funciones del checkout
let currentStep = 1;

function loadCheckout() {
    loadCheckoutItems();
    updateCheckoutSummary();
}

function loadCheckoutItems() {
    const checkoutItems = document.getElementById('checkout-items');
    if (!checkoutItems) return;
    
    checkoutItems.innerHTML = cart.map(item => {
        const product = getProductById(item.productId);
        return `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                <span>${product.name} (Talla ${item.size}) x${item.quantity}</span>
                <span>${formatPrice(product.price * item.quantity)}</span>
            </div>
        `;
    }).join('');
}

function updateCheckoutSummary() {
    const subtotal = cart.reduce((total, item) => {
        const product = getProductById(item.productId);
        return total + (product.price * item.quantity);
    }, 0);
    
    const shipping = subtotal > 100 ? 0 : 10;
    const taxes = subtotal * 0.08;
    const total = subtotal + shipping + taxes;
    
    // Actualizar sidebar
    document.getElementById('sidebar-subtotal').textContent = formatPrice(subtotal);
    document.getElementById('sidebar-shipping').textContent = formatPrice(shipping);
    document.getElementById('sidebar-total').textContent = formatPrice(total);
    
    // Actualizar paso 3 si existe
    const finalSubtotal = document.getElementById('final-subtotal');
    if (finalSubtotal) {
        finalSubtotal.textContent = formatPrice(subtotal);
        document.getElementById('final-shipping').textContent = formatPrice(shipping);
        document.getElementById('final-taxes').textContent = formatPrice(taxes);
        document.getElementById('final-total').textContent = formatPrice(total);
    }
}

function nextStep() {
    if (currentStep === 1) {
        // Validar formulario de envío
        const form = document.getElementById('shipping-form');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
    } else if (currentStep === 2) {
        // Validar formulario de pago
        const form = document.getElementById('payment-form');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        loadOrderSummary();
    }
    
    currentStep++;
    updateStepDisplay();
}

function prevStep() {
    currentStep--;
    updateStepDisplay();
}

function updateStepDisplay() {
    // Actualizar indicadores de pasos
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.toggle('active', index + 1 === currentStep);
    });
    
    // Mostrar/ocultar pasos
    document.querySelectorAll('.checkout-step').forEach((step, index) => {
        step.style.display = index + 1 === currentStep ? 'block' : 'none';
    });
}

function loadOrderSummary() {
    // Cargar items del pedido
    const orderItems = document.getElementById('order-items');
    orderItems.innerHTML = cart.map(item => {
        const product = getProductById(item.productId);
        return `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; padding: 0.5rem; background: white; border-radius: 4px;">
                <span>${product.name} (Talla ${item.size}) x${item.quantity}</span>
                <span>${formatPrice(product.price * item.quantity)}</span>
            </div>
        `;
    }).join('');
    
    // Cargar información de envío
    const shippingSummary = document.getElementById('shipping-summary');
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;
    const zipCode = document.getElementById('zipCode').value;
    
    shippingSummary.innerHTML = `
        <p><strong>${firstName} ${lastName}</strong></p>
        <p>${address}</p>
        <p>${city}, ${state} ${zipCode}</p>
    `;
    
    // Cargar información de pago
    const paymentSummary = document.getElementById('payment-summary');
    const cardNumber = document.getElementById('cardNumber').value;
    const maskedCard = '**** **** **** ' + cardNumber.slice(-4);
    
    paymentSummary.innerHTML = `
        <p>Tarjeta terminada en ${cardNumber.slice(-4)}</p>
        <p>${document.getElementById('cardName').value}</p>
    `;
}

function placeOrder() {
    // Crear nuevo pedido
    const newOrder = {
        id: `ORD-2024-${String(orders.length + 1).padStart(3, '0')}`,
        date: new Date().toISOString().split('T')[0],
        status: 'procesando',
        userId: currentUser.id,
        total: cart.reduce((total, item) => {
            const product = getProductById(item.productId);
            return total + (product.price * item.quantity);
        }, 0) + 10 + (cart.reduce((total, item) => {
            const product = getProductById(item.productId);
            return total + (product.price * item.quantity);
        }, 0) * 0.08),
        items: [...cart],
        shipping: {
            name: `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`,
            address: `${document.getElementById('address').value}, ${document.getElementById('city').value}, ${document.getElementById('state').value} ${document.getElementById('zipCode').value}`
        }
    };
    
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Limpiar carrito
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Redirigir a confirmación
    localStorage.setItem('lastOrder', JSON.stringify(newOrder));
    window.location.href = 'confirmacion.html';
}

// Funciones de confirmación
function loadConfirmation() {
    const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
    if (!lastOrder) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('order-number').textContent = lastOrder.id;
    document.getElementById('order-date').textContent = new Date(lastOrder.date).toLocaleDateString();
    document.getElementById('order-total').textContent = formatPrice(lastOrder.total);
    
    // Cargar items confirmados
    const confirmedItems = document.getElementById('confirmed-items');
    confirmedItems.innerHTML = lastOrder.items.map(item => {
        const product = getProductById(item.productId);
        return `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; padding: 0.5rem; background: #f8f9fa; border-radius: 4px;">
                <span>${product.name} (Talla ${item.size}) x${item.quantity}</span>
                <span>${formatPrice(product.price * item.quantity)}</span>
            </div>
        `;
    }).join('');
    
    // Cargar detalles de envío
    document.getElementById('shipping-details').innerHTML = `
        <p><strong>${lastOrder.shipping.name}</strong></p>
        <p>${lastOrder.shipping.address}</p>
    `;
    
    updateCartCount();
}

// Funciones del historial
function loadOrderHistory() {
    if (!requireAuth()) return;
    
    const ordersContainer = document.getElementById('orders-container');
    const emptyHistory = document.getElementById('empty-history');
    
    // Filtrar pedidos del usuario actual
    const userOrders = orders.filter(order => order.userId === currentUser.id);
    
    if (userOrders.length === 0) {
        ordersContainer.style.display = 'none';
        emptyHistory.style.display = 'block';
        return;
    }
    
    ordersContainer.style.display = 'block';
    emptyHistory.style.display = 'none';
    
    displayOrders(userOrders);
    setupOrderFilters();
}

function displayOrders(ordersToShow) {
    const ordersContainer = document.getElementById('orders-container');
    
    ordersContainer.innerHTML = ordersToShow.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <h4>Pedido ${order.id}</h4>
                    <p>Fecha: ${new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div>
                    <span class="order-status status-${order.status}">${order.status.toUpperCase()}</span>
                    <p><strong>${formatPrice(order.total)}</strong></p>
                </div>
            </div>
            
            <div class="order-items-preview">
                ${order.items.slice(0, 3).map(item => {
                    const product = getProductById(item.productId);
                    return `<div class="order-item-preview">${product.image} ${product.name} x${item.quantity}</div>`;
                }).join('')}
                ${order.items.length > 3 ? `<div>+${order.items.length - 3} más</div>` : ''}
            </div>
            
            <div class="order-actions">
                <button onclick="viewOrderDetails('${order.id}')" class="btn-secondary">Ver Detalles</button>
                ${order.status === 'procesando' ? '<button onclick="cancelOrder(\'' + order.id + '\')" class="btn-secondary">Cancelar</button>' : ''}
            </div>
        </div>
    `).join('');
}

function setupOrderFilters() {
    const statusFilter = document.getElementById('status-filter');
    const dateFilter = document.getElementById('date-filter');
    const sortOrders = document.getElementById('sort-orders');
    
    [statusFilter, dateFilter, sortOrders].forEach(element => {
        if (element) {
            element.addEventListener('change', applyOrderFilters);
        }
    });
}

function applyOrderFilters() {
    const userOrders = orders.filter(order => order.userId === currentUser.id);
    let filteredOrders = [...userOrders];
    
    // Filtro por estado
    const status = document.getElementById('status-filter').value;
    if (status) {
        filteredOrders = filteredOrders.filter(order => order.status === status);
    }
    
    // Filtro por fecha
    const dateRange = document.getElementById('date-filter').value;
    if (dateRange) {
        const now = new Date();
        let cutoffDate;
        
        switch (dateRange) {
            case 'last-month':
                cutoffDate = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
                break;
            case 'last-3-months':
                cutoffDate = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
                break;
            case 'last-year':
                cutoffDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
                break;
        }
        
        if (cutoffDate) {
            filteredOrders = filteredOrders.filter(order => new Date(order.date) >= cutoffDate);
        }
    }
    
    // Ordenamiento
    const sortBy = document.getElementById('sort-orders').value;
    switch (sortBy) {
        case 'oldest':
            filteredOrders.sort((a, b) => new Date(a.date) - new Date(b.date));
            break;
        case 'amount-high':
            filteredOrders.sort((a, b) => b.total - a.total);
            break;
        case 'amount-low':
            filteredOrders.sort((a, b) => a.total - b.total);
            break;
        case 'newest':
        default:
            filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
    }
    
    displayOrders(filteredOrders);
}

function viewOrderDetails(orderId) {
    const order = orders.find(o => o.id === orderId && o.userId === currentUser.id);
    if (!order) return;
    
    const modalBody = document.getElementById('order-modal-body');
    modalBody.innerHTML = `
        <div class="order-details">
            <h4>Información del Pedido</h4>
            <div class="info-row">
                <span>Número:</span>
                <span>${order.id}</span>
            </div>
            <div class="info-row">
                <span>Fecha:</span>
                <span>${new Date(order.date).toLocaleDateString()}</span>
            </div>
            <div class="info-row">
                <span>Estado:</span>
                <span class="order-status status-${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <div class="info-row">
                <span>Total:</span>
                <span><strong>${formatPrice(order.total)}</strong></span>
            </div>
        </div>
        
        <div class="order-items" style="margin-top: 1rem;">
            <h4>Productos</h4>
            ${order.items.map(item => {
                const product = getProductById(item.productId);
                return `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; padding: 0.5rem; background: #f8f9fa; border-radius: 4px;">
                        <span>${product.name} (Talla ${item.size}) x${item.quantity}</span>
                        <span>${formatPrice(product.price * item.quantity)}</span>
                    </div>
                `;
            }).join('')}
        </div>
        
        <div class="shipping-info" style="margin-top: 1rem;">
            <h4>Información de Envío</h4>
            <p><strong>${order.shipping.name}</strong></p>
            <p>${order.shipping.address}</p>
        </div>
    `;
    
    document.getElementById('order-modal').style.display = 'block';
}

function closeOrderModal() {
    document.getElementById('order-modal').style.display = 'none';
}

function cancelOrder(orderId) {
    if (confirm('¿Estás seguro de que quieres cancelar este pedido?')) {
        const order = orders.find(o => o.id === orderId && o.userId === currentUser.id);
        if (order) {
            order.status = 'cancelado';
            localStorage.setItem('orders', JSON.stringify(orders));
            loadOrderHistory();
        }
    }
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('order-modal');
    if (event.target === modal) {
        closeOrderModal();
    }
}

// Funciones de autenticación
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Inicio de sesión exitoso');
        window.location.href = 'index.html';
    } else {
        alert('Email o contraseña incorrectos');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Las contraseñas no coinciden');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        alert('Ya existe un usuario con este email');
        return;
    }
    
    const newUser = {
        id: users.length + 1,
        firstName,
        lastName,
        email,
        phone,
        password,
        addresses: []
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    alert('Cuenta creada exitosamente');
    window.location.href = 'index.html';
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    alert('Sesión cerrada');
    window.location.href = 'index.html';
}

// Funciones del perfil
function loadProfile() {
    if (!requireAuth()) return;
    
    // Cargar información del usuario
    document.getElementById('profile-name').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('avatar-initials').textContent = `${currentUser.firstName[0]}${currentUser.lastName[0]}`;
    
    // Llenar formulario
    document.getElementById('profileFirstName').value = currentUser.firstName;
    document.getElementById('profileLastName').value = currentUser.lastName;
    document.getElementById('profileEmail').value = currentUser.email;
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('profileBirthdate').value = currentUser.birthdate || '';
    
    loadAddresses();
}

function showSection(section) {
    document.querySelectorAll('.profile-section').forEach(s => s.style.display = 'none');
    document.querySelectorAll('.profile-nav-item').forEach(item => item.classList.remove('active'));
    
    document.getElementById(`${section}-section`).style.display = 'block';
    event.target.classList.add('active');
}

function handleProfileUpdate(event) {
    event.preventDefault();
    
    currentUser.firstName = document.getElementById('profileFirstName').value;
    currentUser.lastName = document.getElementById('profileLastName').value;
    currentUser.email = document.getElementById('profileEmail').value;
    currentUser.phone = document.getElementById('profilePhone').value;
    currentUser.birthdate = document.getElementById('profileBirthdate').value;
    
    // Actualizar en la lista de usuarios
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    users[userIndex] = currentUser;
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Perfil actualizado exitosamente');
    loadProfile();
}

function handlePasswordChange(event) {
    event.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    
    if (currentPassword !== currentUser.password) {
        alert('La contraseña actual es incorrecta');
        return;
    }
    
    if (newPassword !== confirmNewPassword) {
        alert('Las nuevas contraseñas no coinciden');
        return;
    }
    
    currentUser.password = newPassword;
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    users[userIndex] = currentUser;
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Contraseña cambiada exitosamente');
    document.getElementById('password-form').reset();
}

function loadAddresses() {
    const addressesList = document.getElementById('addresses-list');
    if (!currentUser.addresses || currentUser.addresses.length === 0) {
        addressesList.innerHTML = '<p>No tienes direcciones guardadas.</p>';
        return;
    }
    
    addressesList.innerHTML = currentUser.addresses.map(address => `
        <div class="address-card ${address.isDefault ? 'default' : ''}">
            ${address.isDefault ? '<span class="default-badge">Predeterminada</span>' : ''}
            <h4>${address.name}</h4>
            <p>${address.street}</p>
            <p>${address.city}, ${address.state} ${address.zip}</p>
            <div class="address-actions">
                <button class="edit-address" onclick="editAddress(${address.id})">Editar</button>
                <button class="delete-address" onclick="deleteAddress(${address.id})">Eliminar</button>
                ${!address.isDefault ? `<button class="btn-secondary" onclick="setDefaultAddress(${address.id})">Predeterminada</button>` : ''}
            </div>
        </div>
    `).join('');
}

function addAddress() {
    document.getElementById('address-modal-title').textContent = 'Agregar Dirección';
    document.getElementById('address-form').reset();
    window.editingAddressId = null;
    document.getElementById('address-modal').style.display = 'block';
}

function editAddress(addressId) {
    const address = currentUser.addresses.find(a => a.id === addressId);
    if (!address) return;
    
    document.getElementById('address-modal-title').textContent = 'Editar Dirección';
    document.getElementById('addressName').value = address.name;
    document.getElementById('addressStreet').value = address.street;
    document.getElementById('addressCity').value = address.city;
    document.getElementById('addressState').value = address.state;
    document.getElementById('addressZip').value = address.zip;
    document.getElementById('addressDefault').checked = address.isDefault;
    
    window.editingAddressId = addressId;
    document.getElementById('address-modal').style.display = 'block';
}

function handleAddressSubmit(event) {
    event.preventDefault();
    
    const addressData = {
        name: document.getElementById('addressName').value,
        street: document.getElementById('addressStreet').value,
        city: document.getElementById('addressCity').value,
        state: document.getElementById('addressState').value,
        zip: document.getElementById('addressZip').value,
        isDefault: document.getElementById('addressDefault').checked
    };
    
    if (window.editingAddressId) {
        // Editar dirección existente
        const addressIndex = currentUser.addresses.findIndex(a => a.id === window.editingAddressId);
        currentUser.addresses[addressIndex] = { ...currentUser.addresses[addressIndex], ...addressData };
    } else {
        // Agregar nueva dirección
        const newAddress = {
            id: Date.now(),
            ...addressData
        };
        currentUser.addresses.push(newAddress);
    }
    
    // Si se marca como predeterminada, desmarcar las demás
    if (addressData.isDefault) {
        currentUser.addresses.forEach(addr => {
            if (addr.id !== window.editingAddressId) {
                addr.isDefault = false;
            }
        });
    }
    
    // Actualizar usuario
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    users[userIndex] = currentUser;
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('users', JSON.stringify(users));
    
    closeAddressModal();
    loadAddresses();
}

function deleteAddress(addressId) {
    if (confirm('¿Estás seguro de que quieres eliminar esta dirección?')) {
        currentUser.addresses = currentUser.addresses.filter(a => a.id !== addressId);
        
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        users[userIndex] = currentUser;
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        localStorage.setItem('users', JSON.stringify(users));
        
        loadAddresses();
    }
}

function setDefaultAddress(addressId) {
    currentUser.addresses.forEach(addr => {
        addr.isDefault = addr.id === addressId;
    });
    
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    users[userIndex] = currentUser;
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('users', JSON.stringify(users));
    
    loadAddresses();
}

function closeAddressModal() {
    document.getElementById('address-modal').style.display = 'none';
}

// Inicialización según la página
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
    updateCartCount();
    
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);
    
    // Configurar event listeners
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }
    
    const passwordForm = document.getElementById('password-form');
    if (passwordForm) {
        passwordForm.addEventListener('submit', handlePasswordChange);
    }
    
    const addressForm = document.getElementById('address-form');
    if (addressForm) {
        addressForm.addEventListener('submit', handleAddressSubmit);
    }
    
    switch (page) {
        case 'index.html':
        case '':
            loadFeaturedProducts();
            break;
        case 'productos.html':
            loadProducts();
            break;
        case 'producto-detalle.html':
            loadProductDetail();
            break;
        case 'carrito.html':
            loadCart();
            break;
        case 'checkout.html':
            if (!requireAuth()) break;
            loadCheckout();
            break;
        case 'confirmacion.html':
            loadConfirmation();
            break;
        case 'historial.html':
            loadOrderHistory();
            break;
        case 'perfil.html':
            loadProfile();
            break;
    }
});