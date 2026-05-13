const API_URL = 'http://localhost:8080/api/products';
const detailsContainer = document.getElementById('product-details');

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        fetchProductDetails(productId);
    } else {
        window.location.href = 'index.html';
    }
});

async function fetchProductDetails(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const product = await response.json();
        renderDetails(product);
    } catch (error) {
        console.error('Error fetching product details:', error);
        detailsContainer.innerHTML = '<p class="error">Failed to load product details.</p>';
    }
}

function renderDetails(product) {
    detailsContainer.innerHTML = `
        <div class="product-details-container">
            <div class="product-image-container">
                <img src="${product.imageUrl}" alt="${product.name}" class="product-image-large">
            </div>
            <div class="product-info-detailed">
                <span class="product-category-tag">${product.category}</span>
                <h1>${product.name}</h1>
                <p class="product-price-large">₹${product.price.toLocaleString('en-IN')}</p>
                <div class="product-description-text">
                    <p>${product.description}</p>
                </div>
                <div class="product-actions-detailed">
                    <button class="btn-buy-now" onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.imageUrl}')">
                        Add to Cart
                    </button>
                    <button class="wishlist-btn" onclick="toggleWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                        <i class="${isItemInWishlist(product.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function addToCart(id, name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    alert('Added to cart!');
}

function toggleWishlist(product) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const index = wishlist.findIndex(item => item.id === product.id);
    if (index === -1) {
        wishlist.push(product);
    } else {
        wishlist.splice(index, 1);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    fetchProductDetails(product.id); // Refresh
}

function isItemInWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    return wishlist.some(item => item.id === id);
}
