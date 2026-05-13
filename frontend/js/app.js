const API_URL = 'http://localhost:8080/api/products';
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const suggestionsBox = document.getElementById('search-suggestions');
const filterBtns = document.querySelectorAll('.filter-btn');

const cartCount = document.getElementById('cart-count');

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentUser = JSON.parse(localStorage.getItem('user')) || null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    updateCartCount();
    updateNav();
});

function updateNav() {
    const authLink = document.getElementById('auth-link');
    const adminLink = document.getElementById('admin-link');
    const userProfile = document.getElementById('user-profile');
    const userEmail = document.getElementById('user-email');
    const logoutBtn = document.getElementById('logout-btn');

    if (currentUser) {
        authLink.style.display = 'none';
        userProfile.style.display = 'flex';
        userEmail.innerText = currentUser.email.split('@')[0];
        
        if (currentUser.role === 'ADMIN') {
            adminLink.style.display = 'block';
        }

        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('user');
            window.location.reload();
        });
    }
}


// Fetch products from backend
async function fetchProducts(category = '', search = '') {
    let url = API_URL;
    if (category && category !== 'all') {
        url += `?category=${category}`;
    } else if (search) {
        url += `?search=${search}`;
    }

    try {
        const response = await fetch(url);
        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        productGrid.innerHTML = '<p class="error">Failed to load products. Make sure the backend is running.</p>';
    }
}

// Render products to grid
function renderProducts(products) {
    productGrid.innerHTML = '';
    
    if (products.length === 0) {
        productGrid.innerHTML = '<p class="no-products">No products found.</p>';
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <a href="product-details.html?id=${product.id}">
                <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
            </a>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <a href="product-details.html?id=${product.id}" style="text-decoration:none; color:inherit;">
                    <h3 class="product-title">${product.name}</h3>
                </a>
                <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>

                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.imageUrl}')">
                        Add to Cart
                    </button>
                    <button class="wishlist-btn" onclick="toggleWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                        <i class="${isItemInWishlist(product.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(productCard);
    });

}

// Cart logic
function addToCart(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Simple feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = 'Added!';
    btn.style.background = '#22c55e';
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = '';
    }, 1500);
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;
}

// Wishlist logic
function toggleWishlist(product) {
    const index = wishlist.findIndex(item => item.id === product.id);
    if (index === -1) {
        wishlist.push(product);
    } else {
        wishlist.splice(index, 1);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    fetchProducts(); // Re-render to update heart icon
}

function isItemInWishlist(id) {
    return wishlist.some(item => item.id === id);
}

// Search Suggestions
searchInput.addEventListener('input', async () => {
    const query = searchInput.value.trim();
    if (query.length < 2) {
        suggestionsBox.style.display = 'none';
        return;
    }

    try {
        const response = await fetch(`${API_URL}?search=${query}`);
        const products = await response.json();
        renderSuggestions(products);
    } catch (error) {
        console.error('Error fetching suggestions:', error);
    }
});

function renderSuggestions(products) {
    if (products.length === 0) {
        suggestionsBox.style.display = 'none';
        return;
    }

    suggestionsBox.innerHTML = '';
    products.slice(0, 5).forEach(product => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.innerText = product.name;
        div.onclick = () => {
            searchInput.value = product.name;
            suggestionsBox.style.display = 'none';
            fetchProducts('', product.name);
        };
        suggestionsBox.appendChild(div);
    });
    suggestionsBox.style.display = 'block';
}

// Close suggestions on click outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-bar')) {
        suggestionsBox.style.display = 'none';
    }
});

// Event Listeners
searchBtn.addEventListener('click', () => {
    fetchProducts('', searchInput.value);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchProducts('', searchInput.value);
    }
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        fetchProducts(btn.dataset.category);
    });
});
