// Product Database
const products = [
    {
        id: 1,
        name: "Classic Leather Jacket",
        category: "men",
        price: 299.99,
        oldPrice: 399.99,
        rating: 5,
        image: "🧥",
        badge: "Sale",
        description: "Premium leather jacket with timeless design"
    },
    {
        id: 2,
        name: "Slim Fit Dress Shirt",
        category: "men",
        price: 89.99,
        oldPrice: null,
        rating: 4,
        image: "👔",
        badge: null,
        description: "Egyptian cotton dress shirt for professionals"
    },
    {
        id: 3,
        name: "Designer Sunglasses",
        category: "accessories",
        price: 179.99,
        oldPrice: 249.99,
        rating: 5,
        image: "🕶️",
        badge: "New",
        description: "UV protection with style"
    },
    {
        id: 4,
        name: "Silk Evening Dress",
        category: "women",
        price: 349.99,
        oldPrice: null,
        rating: 5,
        image: "👗",
        badge: "Exclusive",
        description: "Elegant silk dress for special occasions"
    },
    {
        id: 5,
        name: "Luxury Handbag",
        category: "accessories",
        price: 599.99,
        oldPrice: 799.99,
        rating: 5,
        image: "👜",
        badge: "Sale",
        description: "Italian leather handbag"
    },
    {
        id: 6,
        name: "Wool Blazer",
        category: "women",
        price: 279.99,
        oldPrice: null,
        rating: 4,
        image: "🧥",
        badge: null,
        description: "Classic wool blazer for the modern woman"
    },
    {
        id: 7,
        name: "Automatic Watch",
        category: "watches",
        price: 899.99,
        oldPrice: 1199.99,
        rating: 5,
        image: "⌚",
        badge: "Featured",
        description: "Swiss movement automatic watch"
    },
    {
        id: 8,
        name: "Cashmere Scarf",
        category: "accessories",
        price: 129.99,
        oldPrice: null,
        rating: 5,
        image: "🧣",
        badge: null,
        description: "100% cashmere winter scarf"
    },
    {
        id: 9,
        name: "Oxford Shoes",
        category: "men",
        price: 199.99,
        oldPrice: 259.99,
        rating: 4,
        image: "👞",
        badge: "Sale",
        description: "Handcrafted leather Oxford shoes"
    },
    {
        id: 10,
        name: "Cocktail Dress",
        category: "women",
        price: 229.99,
        oldPrice: null,
        rating: 5,
        image: "👗",
        badge: "New",
        description: "Elegant cocktail dress"
    },
    {
        id: 11,
        name: "Leather Wallet",
        category: "accessories",
        price: 79.99,
        oldPrice: 99.99,
        rating: 4,
        image: "👝",
        badge: null,
        description: "Genuine leather bifold wallet"
    },
    {
        id: 12,
        name: "Chronograph Watch",
        category: "watches",
        price: 1299.99,
        oldPrice: null,
        rating: 5,
        image: "⌚",
        badge: "Exclusive",
        description: "Precision chronograph timepiece"
    },
    {
        id: 13,
        name: "Designer Jeans",
        category: "men",
        price: 149.99,
        oldPrice: 199.99,
        rating: 4,
        image: "👖",
        badge: "Sale",
        description: "Premium denim jeans"
    },
    {
        id: 14,
        name: "High Heels",
        category: "women",
        price: 189.99,
        oldPrice: null,
        rating: 5,
        image: "👠",
        badge: null,
        description: "Elegant stiletto heels"
    },
    {
        id: 15,
        name: "Leather Belt",
        category: "accessories",
        price: 69.99,
        oldPrice: 89.99,
        rating: 4,
        image: "👔",
        badge: null,
        description: "Classic leather belt"
    },
    {
        id: 16,
        name: "Sport Watch",
        category: "watches",
        price: 399.99,
        oldPrice: 499.99,
        rating: 5,
        image: "⌚",
        badge: "New",
        description: "Multi-function sports watch"
    },
    {
        id: 17,
        name: "Trench Coat",
        category: "women",
        price: 399.99,
        oldPrice: null,
        rating: 5,
        image: "🧥",
        badge: "Featured",
        description: "Classic trench coat"
    },
    {
        id: 18,
        name: "Wool Sweater",
        category: "men",
        price: 139.99,
        oldPrice: 179.99,
        rating: 4,
        image: "🧶",
        badge: "Sale",
        description: "Merino wool V-neck sweater"
    },
    {
        id: 19,
        name: "Crossbody Bag",
        category: "accessories",
        price: 159.99,
        oldPrice: null,
        rating: 4,
        image: "👜",
        badge: null,
        description: "Compact crossbody bag"
    },
    {
        id: 20,
        name: "Dress Watch",
        category: "watches",
        price: 699.99,
        oldPrice: 899.99,
        rating: 5,
        image: "⌚",
        badge: "Sale",
        description: "Minimalist dress watch"
    }
];

// Render products to grid
function renderProducts(productsToRender = products) {
    const productsGrid = document.getElementById('productsGrid');
    
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <div class="product-image-placeholder">${product.image}</div>
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <div class="product-actions">
                    <button class="action-btn quick-view-btn" data-id="${product.id}" aria-label="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn add-to-cart-btn" data-id="${product.id}" aria-label="Add to Cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                </div>
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    ${product.oldPrice ? `<span class="price-old">$${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
    
    // Attach event listeners
    attachProductEventListeners();
}

// Generate star rating HTML
function generateStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            stars += '<i class="fas fa-star star"></i>';
        } else {
            stars += '<i class="far fa-star star"></i>';
        }
    }
    return stars;
}

// Filter products
function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(product => product.category === category);
        renderProducts(filtered);
    }
}

// Search products
function searchProducts(query) {
    const searchResults = document.getElementById('searchResults');
    
    if (!query.trim()) {
        searchResults.innerHTML = '';
        return;
    }
    
    const results = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    if (results.length === 0) {
        searchResults.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-light);">No products found</p>';
        return;
    }
    
    searchResults.innerHTML = results.map(product => `
        <div class="search-result-item" data-id="${product.id}" style="display: flex; gap: 1rem; padding: 1rem; border-bottom: 1px solid var(--border); cursor: pointer;">
            <div style="width: 60px; height: 80px; background: var(--off-white); display: flex; align-items: center; justify-content: center; font-size: 2rem;">
                ${product.image}
            </div>
            <div style="flex: 1;">
                <h4 style="margin-bottom: 0.3rem;">${product.name}</h4>
                <p style="color: var(--text-light); font-size: 0.9rem; margin-bottom: 0.5rem;">${product.description}</p>
                <p style="color: var(--secondary); font-weight: 600;">$${product.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
    
    // Add click listeners to search results
    document.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            showQuickView(productId);
            closeSearch();
        });
    });
}

// Show quick view modal
function showQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modalContent = document.getElementById('modalContent');
    modalContent.innerHTML = `
        <div class="product-image" style="height: 100%; min-height: 400px;">
            <div class="product-image-placeholder" style="position: static; padding: 0; height: 100%; font-size: 8rem;">
                ${product.image}
            </div>
        </div>
        <div>
            <div class="product-category" style="font-size: 0.9rem; text-transform: uppercase; color: var(--secondary); margin-bottom: 0.5rem;">
                ${product.category}
            </div>
            <h2 style="font-family: var(--font-heading); font-size: 2rem; margin-bottom: 1rem;">
                ${product.name}
            </h2>
            <div class="product-rating" style="margin-bottom: 1rem;">
                ${generateStars(product.rating)}
            </div>
            <div class="product-price" style="margin-bottom: 1.5rem;">
                <span class="price" style="font-size: 2rem;">$${product.price.toFixed(2)}</span>
                ${product.oldPrice ? `<span class="price-old" style="font-size: 1.3rem;">$${product.oldPrice.toFixed(2)}</span>` : ''}
            </div>
            <p style="color: var(--text-light); line-height: 1.8; margin-bottom: 2rem;">
                ${product.description}
            </p>
            <button class="btn btn-primary add-to-cart-modal-btn" data-id="${product.id}" style="width: 100%;">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    `;
    
    document.getElementById('quickViewModal').classList.add('active');
    document.getElementById('modalOverlay').classList.add('active');
    
    // Add event listener for add to cart in modal
    document.querySelector('.add-to-cart-modal-btn').addEventListener('click', function() {
        const id = parseInt(this.dataset.id);
        addToCart(id);
        closeModal();
    });
}

// Attach event listeners to product cards
function attachProductEventListeners() {
    // Quick view buttons
    document.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.id);
            showQuickView(productId);
        });
    });
    
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.id);
            addToCart(productId);
        });
    });
}

// Initialize products on page load
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
});