const checkoutForm = document.getElementById('checkout-form');
const orderItemsList = document.getElementById('order-items-list');
const orderTotalEl = document.getElementById('order-total');
const successModal = document.getElementById('success-modal');
const orderIdEl = document.getElementById('order-id');

const cardDetails = document.getElementById('card-details');
const scannerDetails = document.getElementById('scanner-details');
const paymentOptions = document.querySelectorAll('input[name="payment-method"]');

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('user')) || null;

document.addEventListener('DOMContentLoaded', () => {
    if (cart.length === 0) {
        window.location.href = 'index.html';
        return;
    }
    renderOrderSummary();

    // Prefill email if logged in
    if (currentUser) {
        document.getElementById('email').value = currentUser.email;
    }
});

// Toggle payment details
paymentOptions.forEach(option => {
    option.addEventListener('change', (e) => {
        cardDetails.style.display = e.target.value === 'CARD' ? 'block' : 'none';

        if (e.target.value === 'ONLINE') {
            scannerDetails.style.display = 'block';
            updateQRCode();
        } else {
            scannerDetails.style.display = 'none';
        }
    });
});

function updateQRCode() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // Replace 'yourname@upi' with your actual UPI ID
    const upiId = '9900668789@ybl';
    const upiUrl = `upi://pay?pa=${upiId}&pn=NexStore&am=${total}&cu=INR`;
    const qrImg = scannerDetails.querySelector('.qr-code');
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`;
}


function renderOrderSummary() {
    orderItemsList.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'order-item-mini';
        itemEl.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
        `;
        orderItemsList.appendChild(itemEl);
        total += item.price * item.quantity;
    });

    orderTotalEl.innerText = `₹${total.toLocaleString('en-IN')}`;
}

checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fullName = document.getElementById('full-name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const orderData = {
        userEmail: email,
        fullName: fullName,
        address: address,
        paymentMethod: paymentMethod,
        totalAmount: totalAmount,
        orderItems: JSON.stringify(cart)
    };

    const submitBtn = checkoutForm.querySelector('.place-order-btn');
    submitBtn.innerText = 'Processing...';
    submitBtn.disabled = true;

    try {
        const response = await fetch('http://localhost:8080/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        if (response.ok) {
            localStorage.removeItem('cart');
            const randomOrderId = Math.floor(100000 + Math.random() * 900000);
            orderIdEl.innerText = randomOrderId;
            successModal.style.display = 'flex';
        } else {
            alert('Error placing order');
            submitBtn.innerText = 'Place Order';
            submitBtn.disabled = false;
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Could not connect to server');
        submitBtn.innerText = 'Place Order';
        submitBtn.disabled = false;
    }
});

// Basic card number formatting
document.getElementById('card-number').addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = value;
});

// Basic expiry formatting
document.getElementById('expiry').addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
        value = value.substring(0, 2) + '/' + value.substring(2);
    }
    e.target.value = value;
});
