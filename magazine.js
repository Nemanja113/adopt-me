let cart = [];

const savedCart = localStorage.getItem("cart");
if (savedCart) {
    cart = JSON.parse(savedCart);
};

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
};

const productsContainer = document.getElementById('productsContainer');
const cartItemsDiv = document.getElementById('cartItems');
const cartTotalSpan = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkout');
const filterSelect = document.getElementById('filter');

const addToCart = (product) => {
    cart.push(product);
    saveCart();
    renderCart();
};

const removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    renderCart();
};

const clearCart = () => {
    cart = [];
    saveCart();
    renderCart();
};

const calculateTotal = () => {
    let total = 0;
    cart.forEach(item => total += item.price);
    return total;
};

const renderCart = () => {
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = 'Корзина пуста!';
        cartTotalSpan.innerHTML = 'Итого: 0 рублей';
    } else {
        let cartHTML = '';
        cart.forEach((item, index) => {
            cartHTML += `
                <div class="cartItem">
                    <span>${item.name} - ${item.price} ₽</span>
                    <button class="removeItem" data-index="${index}">Удалить</button>
                </div>
            `;
        });
        cartItemsDiv.innerHTML = cartHTML;

        const total = calculateTotal();
        cartTotalSpan.innerHTML = `<strong>Итого: ${total} ₽</strong>`;

        document.querySelectorAll('.removeItem').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                removeFromCart(Number(index));
            });
        });
    }
};

const handleAddToCart = (e) => {
    const productDiv = e.target.closest('.product');
    if (!productDiv) return;
    
    const product = {
        name: productDiv.getAttribute('data-name'),
        price: Number(productDiv.getAttribute('data-price'))
    };
    addToCart(product);
};

const filterProducts = () => {
    const selectedCategory = filterSelect.value;
    const products = document.querySelectorAll('.product');

    products.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        if (selectedCategory === 'all' || productCategory === selectedCategory) {
            product.style.display = '';
        } else {
            product.style.display = 'none';
        }
    });
};

const checkout = () => {
    if (cart.length === 0) {
        alert('Корзина пуста!');
    } else {
        alert('Оплата прошла успешно! Спасибо за поддержку наших хвостиков!');
        clearCart();
    }
};

const init = () => {
    document.querySelectorAll('.add').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });

    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }

    if (filterSelect) {
        filterSelect.addEventListener('change', filterProducts);
    }
    renderCart();
};

init();

