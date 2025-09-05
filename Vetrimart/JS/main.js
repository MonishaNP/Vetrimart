// Sample products data
const productsData = {
    grocery: [
        { id: 'g1', name: 'Organic Apples', price: 299, rating: 4.5, image: 'images/apple.jfif' },
        { id: 'g2', name: 'Fresh Bananas', price: 120, rating: 4.2, image: 'images/banana.jfif' },
        { id: 'g3', name: 'Almond Milk', price: 150, rating: 4.8, image: 'images/milk.jfif' },
        { id: 'g4', name: 'Brown Bread', price: 80, rating: 4.1, image: 'images/bread.jfif' },
        { id: 'g5', name: 'Eggs (12 pcs)', price: 240, rating: 4.6, image: 'images/eggs.jfif' }
    ],
    mobile: [
        { id: 'm1', name: 'Samsung Galaxy S21', price: 180000, rating: 4.3, image: 'images/samsung.jfif' },
        { id: 'm2', name: 'Apple iPhone 13', price: 250000, rating: 4.5, image: 'images/iphone.jfif' },
        { id: 'm3', name: 'Redmi Note 10', price: 22000, rating: 4.0, image: 'images/redmi.jfif' },
        { id: 'm4', name: 'Basic Mobile', price: 7000, rating: 3.8, image: 'images/basic.jfif' },
        { id: 'm5', name: 'Samsung Foldable Phone', price: 150000, rating: 4.7, image: 'images/fold.jfif' }
    ],
    dress: [
        { id: 'd1', name: 'Summer Dress', price: 1500, rating: 4.0, image: 'images/summer.jfif' },
        { id: 'd2', name: 'Formal Shirt', price: 1800, rating: 4.2, image: 'images/formal.jfif' },
        { id: 'd3', name: 'Jeans', price: 2500, rating: 4.4, image: 'images/jeans.jfif' },
        { id: 'd4', name: 'Jacket', price: 4000, rating: 4.5, image: 'images/jacket.jfif' },
        { id: 'd5', name: 'Casual Tee', price: 900, rating: 3.9, image: 'images/casual.jfif' }
    ],
    laptop: [
        { id: 'l1', name: 'HP Victus', price: 72000, rating: 4.8, image: 'images/game.jfif' },
        { id: 'l2', name: 'Galaxy Book 4', price: 50000, rating: 4.4, image: 'images/business.jfif' },
        { id: 'l3', name: 'Mac', price: 64000, rating: 4.3, image: 'images/lap.jfif' },
        { id: 'l4', name: 'DELL Pro-24', price: 30000, rating: 3.9, image: 'images/budget.jfif' },
        { id: 'l5', name: 'Chromebook', price: 25000, rating: 4.1, image: 'images/chrome.jfif' }
    ],
    'home-furniture': [
        { id: 'hf1', name: 'Wooden Chair', price: 10400, rating: 4.4, image: 'images/wooden.jfif' },
        { id: 'hf2', name: 'Dining Table', price: 12500, rating: 4.6, image: 'images/table.jfif' },
        { id: 'hf3', name: 'Sofa Set', price: 150000, rating: 4.7, image: 'images/sofa.jfif' },
        { id: 'hf4', name: 'Bookshelf', price: 35000, rating: 4.3, image: 'images/book.jfif' },
        { id: 'hf5', name: 'Bed Frame', price: 18000, rating: 4.5, image: 'images/bed.jfif' }
    ],
    toys: [
        { id: 't1', name: 'Teddy Bear', price: 700, rating: 4.8, image: 'images/teddy.jfif' },
        { id: 't2', name: 'Building Blocks', price: 1500, rating: 4.6, image: 'images/building.jfif' },
        { id: 't3', name: 'Toy Car', price: 900, rating: 4.2, image: 'images/toys.jfif' },
        { id: 't4', name: 'Doll Set', price: 1200, rating: 4.0, image: 'images/doll.jfif' },
        { id: 't5', name: 'Puzzle Game', price: 1100, rating: 4.3, image: 'images/puzzle.jfif' }
    ]
};
// Categories data
const categoriesData = {
    grocery: { displayName: "Grocery", image: "images/grocery.jfif" },
    mobile: { displayName: "Mobile", image: "images/mobile.jfif" },
    dress: { displayName: "Dress", image: "images/dress.jfif" },
    laptop: { displayName: "Laptop", image: "images/laptop.jfif" },
    "home-furniture": { displayName: "Home & Furniture", image: "images/home.jfif" },
    toys: { displayName: "Toys", image: "images/toys.jfif" }
};
// UI Elements
const categoriesContainer = document.getElementById('categories-container');
const productsContainer = document.getElementById('products-container');
const categoryFilter = document.getElementById('categoryFilter');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');

const signupBtn = document.getElementById('signupBtn');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const cartBtn = document.getElementById('cartBtn');
const welcomeMsg = document.getElementById('welcome-msg');

const signupPopup = document.getElementById('signupPopup');
const loginPopup = document.getElementById('loginPopup');
const signupClose = document.getElementById('signupClose');
const loginClose = document.getElementById('loginClose');
const signupCancel = document.getElementById('signupCancel');
const loginCancel = document.getElementById('loginCancel');

const signupForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');

const cartPage = document.getElementById('cart-page');
const cancelCartBtn = document.getElementById('cancel-cart-btn');
const cartItemsList = document.getElementById('cart-items-list');

const addProductRedirectBtn = document.getElementById('add-product-redirect-btn');

const checkoutFormPage = document.getElementById('checkout-form-page');
const fullnamePage = document.getElementById('fullname-page');
const addressPage = document.getElementById('address-page');
const paymentPage = document.getElementById('payment-page');
const cardDetailsPage = document.getElementById('card-details-page');
const cardNumberPage = document.getElementById('cardNumber-page');
const expiryPage = document.getElementById('expiry-page');
const cvvPage = document.getElementById('cvv-page');
const placeOrderBtnPage = document.getElementById('place-order-btn-page');
const thankyouMsgPage = document.getElementById('thankyou-msg-page');

let usersDB = JSON.parse(localStorage.getItem('usersDB') || '[]');
let loggedInUser = null;


function saveUsersDB() {
    localStorage.setItem('usersDB', JSON.stringify(usersDB));
}

let cart = [];

function showPopup(popup) {
    popup.style.display = 'flex';
}
function hidePopup(popup) {
    popup.style.display = 'none';
}

function renderCategories() {
    categoriesContainer.innerHTML = '';
    productsContainer.style.display = 'none';
    categoriesContainer.style.display = 'flex';

    for (const catKey in categoriesData) {
        const cat = categoriesData[catKey];
        const div = document.createElement('div');
        div.className = 'category-circle';
        div.setAttribute('tabindex', '0');
        div.setAttribute('role', 'button');
        div.setAttribute('aria-label', `View products in ${cat.displayName}`);
        div.innerHTML = `<img src="${cat.image}" alt="${cat.displayName}"><span>${cat.displayName}</span>`;
        div.addEventListener('click', () => {
            showProductsByCategory(catKey);
        });
        div.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showProductsByCategory(catKey);
            }
        });
        categoriesContainer.appendChild(div);
    }
}

function showProductsByCategory(category) {
    categoriesContainer.style.display = 'none';
    productsContainer.style.display = 'block';
    categoryFilter.value = category;
    searchInput.value = '';
    renderProducts();
}

function renderStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= Math.floor(rating) ? '★' : '☆';
    }
    return stars;
}

// Updated renderProducts function with search working for 'all' category filter
function renderProducts() {
    let category = categoryFilter.value;
    let search = searchInput.value.trim().toLowerCase();

    if (category === 'all') {
        if (!search) {
            categoriesContainer.style.display = 'flex';
            productsContainer.style.display = 'none';
            return;
        }
        categoriesContainer.style.display = 'none';
        productsContainer.style.display = 'block';

        // Gather all products
        let allProducts = Object.values(productsData).flat();

        // Filter products by search term across all categories
        let filteredProducts = allProducts.filter(p =>
            p.name.toLowerCase().includes(search)
        );

        renderProductList(filteredProducts);
        return;
    }

    // Specific category selected
    categoriesContainer.style.display = 'none';
    productsContainer.style.display = 'block';

    let filteredProducts = productsData[category] || [];

    if (search) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(search)
        );
    }

    renderProductList(filteredProducts);
}


// Helper function to render product list HTML and attach events
function renderProductList(products) {
    let html = '';
    if (products.length === 0) {
        html = '<p style="margin: 15px; font-style: italic;">No products found.</p>';
    } else {
        html += '<div class="section-heading">Products</div>';
        html += '<div class="products-grid" role="list">';
        products.forEach(p => {
            html += `
                <div class="product-card" role="listitem" tabindex="0" aria-label="${p.name}, price ₹${p.price}, rating ${p.rating} stars">
                    <img src="${p.image}" alt="${p.name}" />
                    <div class="product-name">${p.name}</div>
                    <div class="product-price">₹${p.price}</div>
                    <div class="product-rating" aria-label="Rating">${renderStarRating(p.rating)}</div>
                    <button class="add-cart-btn" data-id="${p.id}" aria-label="Add ${p.name} to cart">Add to Cart</button>
                </div>
            `;
        });
        html += '</div>';
    }
    productsContainer.innerHTML = html;

    // Attach add to cart button handlers
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!loggedInUser) {
                alert('Please login to add to cart.');
                return;
            }
            const id = btn.getAttribute('data-id');
            addToCart(id);
        });
    });
}


// categoryFilter change event listener
categoryFilter.addEventListener('change', () => {
    if (categoryFilter.value === 'all') {
        categoriesContainer.style.display = 'flex';
        productsContainer.style.display = 'none';
    } else {
        categoriesContainer.style.display = 'none';
        productsContainer.style.display = 'block';
        renderProducts();
    }
});

function addToCart(productId) {
    const allProducts = Object.values(productsData).flat();
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    let cartItem = cart.find(item => item.id === product.id);
    if (cartItem) {
        cartItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartCount();
    alert(`Added "${product.name}" to cart.`);
    renderCartItemsList();
}

function updateCartCount() {
    cartBtn.querySelector('#cartCount').textContent = cart.reduce((acc, c) => acc + c.qty, 0);
}

function toggleLoginLogout(isLoggedIn) {
    if (isLoggedIn) {
        loginBtn.style.display = 'none';
        signupBtn.style.display = 'none';
        logoutBtn.style.display = 'flex';
    } else {
        loginBtn.style.display = 'flex';
        signupBtn.style.display = 'flex';
        logoutBtn.style.display = 'none';
    }
}

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = signupForm.signupUsername.value.trim();
    const email = signupForm.signupEmail.value.trim().toLowerCase();
    const password = signupForm.signupPassword.value;

    if (!username || !email || !password) {
        alert('Please fill all fields.');
        return;
    }
    if (usersDB.find(u => u.email === email)) {
        alert('Email already registered.');
        return;
    }
    usersDB.push({ username, email, password });
    saveUsersDB();
    alert('Signup successful!');
    hidePopup(signupPopup);
    signupForm.reset();
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.loginEmail.value.trim().toLowerCase();
    const password = loginForm.loginPassword.value;

    const user = usersDB.find(u => u.email === email && u.password === password);
    if (!user) {
        alert('Invalid email or password.');
        return;
    }
    loggedInUser = user;
    alert(`Login successful! Welcome, ${user.username}`);
    welcomeMsg.textContent = `Welcome, ${user.username}!`;
    hidePopup(loginPopup);
    loginForm.reset();
    updateCartCount();
    renderProducts();
    toggleLoginLogout(true);
});

signupBtn.addEventListener('click', () => showPopup(signupPopup));
signupClose.addEventListener('click', () => hidePopup(signupPopup));
signupCancel.addEventListener('click', () => hidePopup(signupPopup));

loginBtn.addEventListener('click', () => showPopup(loginPopup));
loginClose.addEventListener('click', () => hidePopup(loginPopup));
loginCancel.addEventListener('click', () => hidePopup(loginPopup));

[signupPopup, loginPopup].forEach(popup => {
    popup.addEventListener('click', e => {
        if (e.target === popup) hidePopup(popup);
    });
});

logoutBtn.addEventListener('click', () => {
    loggedInUser = null;
    cart = [];
    welcomeMsg.textContent = '';
    alert('Logged out successfully.');
    updateCartCount();
    toggleLoginLogout(false);
    renderCategories();
    productsContainer.style.display = 'none';
    cartPage.style.display = 'none';
});

cartBtn.addEventListener('click', () => {
    if (!loggedInUser) {
        alert('Please login to view your cart.');
        return;
    }
    showCartPage();
});

cancelCartBtn.addEventListener('click', () => hideCartPage());

if (addProductRedirectBtn) {
    addProductRedirectBtn.addEventListener('click', () => {
        cartPage.style.display = 'none';
        categoriesContainer.style.display = 'flex';
        productsContainer.style.display = 'none';
        searchInput.value = '';
        categoryFilter.value = 'all';
    });
}

function showCartPage() {
    categoriesContainer.style.display = 'none';
    productsContainer.style.display = 'none';
    signupPopup.style.display = 'none';
    loginPopup.style.display = 'none';

    cartPage.style.display = 'block';
    thankyouMsgPage.style.display = 'none';
    checkoutFormPage.style.display = 'none';

    renderCartItemsList();
    updateCartTotal();

    document.body.style.overflow = 'hidden';
}

function hideCartPage() {
    cartPage.style.display = 'none';
    renderCategories();
    document.body.style.overflow = '';
}

function renderCartItemsList() {
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p style="text-align:center; margin-top: 20px;">Your cart is empty.</p>';
        checkoutFormPage.style.display = 'none';
        thankyouMsgPage.style.display = 'none';
        return;
    }

    let html = '';
    cart.forEach(item => {
        html += `
            <div class="cart-item-row" role="listitem" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" />
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div>Price: ₹${item.price.toLocaleString()}</div>
                    <div>
                      Qty: 
                      <input type="number" class="cart-qty-input" aria-label="Change quantity for ${item.name}" min="1" value="${item.qty}" style="width:50px;"/>
                    </div>
                    <div>Total: ₹<span class="cart-item-total">${(item.price * item.qty).toLocaleString()}</span></div>
                </div>
                <button class="remove-item-btn" aria-label="Remove ${item.name} from cart" data-id="${item.id}">&times;</button>
            </div>
        `;
    });
    cartItemsList.innerHTML = html;
    checkoutFormPage.style.display = 'block';
    thankyouMsgPage.style.display = 'none';

    cartItemsList.querySelectorAll('.cart-qty-input').forEach(input => {
        input.addEventListener('change', e => {
            const row = e.target.closest('.cart-item-row');
            const id = row.getAttribute('data-id');
            let newQty = parseInt(e.target.value);

            if (isNaN(newQty) || newQty < 1) {
                e.target.value = 1;
                newQty = 1;
            }

            updateItemQuantity(id, newQty);
        });
    });

    cartItemsList.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            removeFromCart(id);
        });
    });
}

function updateItemQuantity(productId, newQty) {
    const cartItem = cart.find(item => item.id === productId);
    if (!cartItem) return;

    cartItem.qty = newQty;

    const cartItemRow = cartItemsList.querySelector(`.cart-item-row[data-id="${productId}"]`);
    if (cartItemRow) {
        const totalSpan = cartItemRow.querySelector('.cart-item-total');
        totalSpan.textContent = (cartItem.price * cartItem.qty).toLocaleString();
    }

    updateCartCount();
    updateCartTotal();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartTotal();
    renderCartItemsList();
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalSpan = document.getElementById('cart-total-amount');
    if (totalSpan) totalSpan.textContent = total.toLocaleString();
}

paymentPage.addEventListener('change', (e) => {
    if (e.target.value === 'creditcard') {
        cardDetailsPage.style.display = 'flex';
        cardNumberPage.required = true;
        expiryPage.required = true;
        cvvPage.required = true;
    } else {
        cardDetailsPage.style.display = 'none';
        cardNumberPage.required = false;
        expiryPage.required = false;
        cvvPage.required = false;
        clearCardDetailsPage();
    }
});

function clearCardDetailsPage() {
    cardNumberPage.value = '';
    expiryPage.value = '';
    cvvPage.value = '';
}

checkoutFormPage.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullname = fullnamePage.value.trim();
    const address = addressPage.value.trim();
    const payment = paymentPage.value;

    if (!fullname || !address || !payment) {
        alert('Please fill all checkout fields.');
        return;
    }

    if (payment === 'creditcard') {
        const cardNumber = cardNumberPage.value.trim();
        const expiry = expiryPage.value.trim();
        const cvv = cvvPage.value.trim();

        if (!cardNumber.match(/^\d{13,19}$/)) {
            alert('Please enter a valid card number (13 to 19 digits).');
            return;
        }
        if (!expiry) {
            alert('Please select card expiry date.');
            return;
        }
        if (!cvv.match(/^\d{3,4}$/)) {
            alert('Please enter a valid CVV (3 or 4 digits).');
            return;
        }
    }

    alert('Order placed successfully!');

    addProductRedirectBtn.style.display = 'none';

    checkoutFormPage.style.display = 'none';
    cartItemsList.style.display = 'none';
    thankyouMsgPage.style.display = 'block';

    cart = [];
    updateCartCount();
    updateCartTotal();

    setTimeout(() => {
        hideCartPage();
        cartItemsList.style.display = 'block';
        thankyouMsgPage.style.display = 'none';
        fullnamePage.value = '';
        addressPage.value = '';
        paymentPage.value = '';
        clearCardDetailsPage();

        addProductRedirectBtn.style.display = 'block';
    }, 3000);
});

// Today's Deals Banner Section Integration
const bannerSection = document.querySelector('.banner-section');
const todayDeals = [
    { img: 'images/mobile.jfif', name: 'Samsung Galaxy S21', rating: 4.3, reviews: 1120, price: 180000, discount: '30% OFF', url: '#' },
    { img: 'images/iphone.jfif', name: 'Apple iPhone 13', rating: 4.5, reviews: 940, price: 250000, discount: '25% OFF', url: '#' },
    { img: 'images/laptop.jfif', name: 'Galaxy Book 4 Laptop', rating: 4.4, reviews: 700, price: 50000, discount: '35% OFF', url: '#' },
    { img: 'images/teddy.jfif', name: 'Teddy Bear Soft Toy', rating: 4.8, reviews: 1500, price: 700, discount: '40% OFF', url: '#' },
    { img: 'images/home.jfif', name: 'Wooden Chair', rating: 4.4, reviews: 300, price: 10400, discount: '20% OFF', url: '#' }
];

function createStarRating(rating) {
    const fullStar = '★';
    const halfStar = '⯪';
    const emptyStar = '☆';

    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) stars += fullStar;
        else if (i === Math.floor(rating) + 1 && rating % 1 >= 0.5) stars += halfStar;
        else stars += emptyStar;
    }
    return stars;
}

function renderTodayDeals() {
    if (!bannerSection) return;
    bannerSection.innerHTML = '';
    todayDeals.forEach(deal => {
        const card = document.createElement('div');
        card.classList.add('deal-card');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${deal.name}, price ₹${deal.price}, rating ${deal.rating} stars, ${deal.discount}`);

        card.innerHTML = `
            <div class="discount-tag">${deal.discount}</div>
            <img src="${deal.img}" alt="${deal.name}" />
            <div class="deal-product-name">${deal.name}</div>
            <div class="deal-price">₹${deal.price.toLocaleString()}</div>
            <div class="deal-rating" aria-label="Rating">${createStarRating(deal.rating)} <span>(${deal.reviews})</span></div>
            <button class="cta-btn" aria-label="Add ${deal.name} to cart">Shop Now</button>
        `;

        bannerSection.appendChild(card);
    });

    document.querySelectorAll('.banner-section .cta-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            if (!loggedInUser) {
                alert('Please login to add to cart.');
                return;
            }
            const card = e.target.closest('.deal-card');
            const productName = card.querySelector('.deal-product-name').textContent;

            let matchedProduct = null;
            for (const cat in productsData) {
                matchedProduct = productsData[cat].find(p => p.name === productName);
                if (matchedProduct) break;
            }

            if (!matchedProduct) {
                alert('Product info missing.');
                return;
            }

            addToCart(matchedProduct.id);
        });
    });
}

// Live filter - filters products as user types in search field
searchInput.addEventListener('input', () => {
    if (productsContainer.style.display === 'block') {
        renderProducts();
    }
});

// Navbar search/filter event listeners
searchButton.addEventListener('click', renderProducts);
categoryFilter.addEventListener('change', () => {
    if (categoryFilter.value === 'all') {
        categoriesContainer.style.display = 'flex';
        productsContainer.style.display = 'none';
    } else {
        categoriesContainer.style.display = 'none';
        productsContainer.style.display = 'block';
        renderProducts();
    }
});
searchInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') renderProducts();
});

// Initializations
renderCategories();
toggleLoginLogout(false);
updateCartCount();
renderTodayDeals();
