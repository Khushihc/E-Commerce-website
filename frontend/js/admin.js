const API_URL = 'http://localhost:8080/api/products';
const ORDERS_URL = 'http://localhost:8080/api/orders';
const adminProductList = document.getElementById('admin-product-list');
const adminOrderList = document.getElementById('admin-order-list');
const productForm = document.getElementById('product-form');
const productModal = document.getElementById('product-modal');

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'ADMIN') {
        window.location.href = 'index.html';
        return;
    }
    fetchProducts();
    fetchOrders();
});

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`${tabName}-tab`).style.display = 'block';
    event.target.classList.add('active');
}

async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        const products = await response.json();
        renderAdminProducts(products);
    } catch (error) {
        console.error('Error:', error);
    }
}

async function fetchOrders() {
    try {
        const response = await fetch(ORDERS_URL);
        const orders = await response.json();
        renderAdminOrders(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
    }
}

function renderAdminProducts(products) {
    adminProductList.innerHTML = '';
    products.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${p.imageUrl}" class="admin-prod-img"></td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>₹${p.price.toLocaleString('en-IN')}</td>
            <td class="actions">
                <button class="btn-delete" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
            </td>
        `;
        adminProductList.appendChild(row);
    });
}

function renderAdminOrders(orders) {
    adminOrderList.innerHTML = '';
    orders.forEach(o => {
        const date = new Date(o.orderDate).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${o.id}</td>
            <td>
                <strong>${o.fullName}</strong><br>
                <small>${o.userEmail}</small>
            </td>
            <td><small>${o.address}</small></td>
            <td><span class="badge">${o.paymentMethod}</span></td>
            <td>₹${o.totalAmount.toLocaleString('en-IN')}</td>
            <td><small>${date}</small></td>
        `;
        adminOrderList.appendChild(row);
    });
}

function showAddModal() {
    document.getElementById('modal-title').innerText = 'Add New Product';
    productForm.reset();
    productModal.style.display = 'flex';
}

function hideModal() {
    productModal.style.display = 'none';
}

productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const productData = {
        name: document.getElementById('p-name').value,
        category: document.getElementById('p-category').value,
        price: parseFloat(document.getElementById('p-price').value),
        imageUrl: document.getElementById('p-image').value,
        description: document.getElementById('p-desc').value
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });
        
        if (response.ok) {
            hideModal();
            fetchProducts();
        }
    } catch (error) {
        alert('Error saving product');
    }
});

async function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            fetchProducts();
        } catch (error) {
            alert('Error deleting product');
        }
    }
}

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
});
