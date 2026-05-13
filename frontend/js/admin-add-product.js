const API_URL = 'http://localhost:8080/api/products';
const addProductForm = document.getElementById('add-product-form');
const statusMessage = document.getElementById('status-message');

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'ADMIN') {
        window.location.href = 'index.html';
        return;
    }
});

addProductForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('p-name').value,
        category: document.getElementById('p-category').value,
        price: parseFloat(document.getElementById('p-price').value),
        imageUrl: document.getElementById('p-image').value,
        description: document.getElementById('p-desc').value
    };

    const submitBtn = addProductForm.querySelector('button[type="submit"]');
    submitBtn.innerText = 'Creating...';
    submitBtn.disabled = true;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });
        
        if (response.ok) {
            statusMessage.innerHTML = '<p class="success-msg">Product created successfully! Redirecting...</p>';
            setTimeout(() => window.location.href = 'admin.html', 1500);
        } else {
            statusMessage.innerHTML = '<p class="error-msg">Failed to create product.</p>';
            submitBtn.innerText = 'Create Product';
            submitBtn.disabled = false;
        }
    } catch (error) {
        statusMessage.innerHTML = '<p class="error-msg">Error connecting to server.</p>';
        submitBtn.innerText = 'Create Product';
        submitBtn.disabled = false;
    }
});

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
});
