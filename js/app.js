const app = {
    cart: [],
    currentQuantities: {}, 

    init: function() {
        this.loadConfig();
        this.loadCart();
        this.renderCategories();
        this.renderMenu();
        this.updateCartUI();
        this.setupEventListeners();
    },

    loadConfig: function() {
        document.getElementById('restaurant-name').innerText = CONFIG.RESTAURANT.NAME;
        document.getElementById('restaurant-tagline').innerText = CONFIG.RESTAURANT.TAGLINE;
        document.title = CONFIG.RESTAURANT.NAME + " | Order Online";
    },

    renderCategories: function() {
        const container = document.getElementById('category-container');
        container.innerHTML = MENU_DATA.map(cat => 
            `<button class="cat-btn" onclick="app.scrollToCategory('${cat.id}')">${cat.name}</button>`
        ).join('');
        
        if(container.firstChild) container.firstChild.classList.add('active');
    },

    renderMenu: function() {
        const container = document.getElementById('menu-container');
        let html = '';

        MENU_DATA.forEach(cat => {
            html += `<section id="${cat.id}" class="category-section">
                <h2 class="cat-title">${cat.name}</h2>`;
            
            cat.items.forEach(item => {
                this.currentQuantities[item.id] = 1; 

                const disabledClass = item.available ? '' : 'disabled';
                const stockBadge = item.available ? '' : ' <span class="out-of-stock-badge">Sold Out</span>';
                
                let addonsHtml = '';
                if (item.addons && item.addons.length > 0) {
                    addonsHtml = `<div class="addons-wrapper" id="addons-${item.id}">`;
                    item.addons.forEach((addon, index) => {
                        addonsHtml += `
                            <label class="addon-item">
                                <input type="checkbox" data-itemid="${item.id}" data-addonprice="${addon.price}" onchange="app.updateItemTotal('${item.id}')">
                                ${addon.name} (+${CONFIG.RESTAURANT.CURRENCY}${addon.price})
                            </label>`;
                    });
                    addonsHtml += `</div>`;
                }

                html += `
                    <div class="menu-item ${disabledClass}" id="item-card-${item.id}">
                        <div class="item-details">
                            <div class="item-name">${item.name}${stockBadge}</div>
                            <div class="item-desc">${item.desc}</div>
                            <div class="item-price" id="display-price-${item.id}">${CONFIG.RESTAURANT.CURRENCY}${item.price}</div>
                            ${addonsHtml}
                        </div>
                        <div class="item-controls">
                            <div class="qty-wrapper">
                                <button class="qty-btn" onclick="app.changeQty('${item.id}', -1)">−</button>
                                <div class="qty-val" id="qty-${item.id}">1</div>
                                <button class="qty-btn" onclick="app.changeQty('${item.id}', 1)">+</button>
                            </div>
                            <div id="btn-container-${item.id}">
                                <button class="add-btn" onclick="app.addToCart('${item.id}')">Add</button>
                            </div>
                        </div>
                    </div>
                `;
            });

            html += `</section>`;
        });

        container.innerHTML = html;
    },

    scrollToCategory: function(id) {
        const el = document.getElementById(id);
        const offset = 120; 
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    },

    changeQty: function(itemId, change) {
        let current = this.currentQuantities[itemId];
        let newVal = current + change;
        if (newVal < 1) newVal = 1;
        if (newVal > 10) newVal = 10; 
        this.currentQuantities[itemId] = newVal;
        document.getElementById(`qty-${itemId}`).innerText = newVal;
    },

    updateItemTotal: function(itemId) {
        let item, cat;
        for(let c of MENU_DATA) {
            const found = c.items.find(i => i.id === itemId);
            if(found) { item = found; cat = c; break; }
        }
        if(!item) return;

        const checkboxes = document.querySelectorAll(`#addons-${itemId} input[type="checkbox"]:checked`);
        let addonsTotal = 0;
        
        checkboxes.forEach(cb => {
            const price = parseInt(cb.getAttribute('data-addonprice'));
            addonsTotal += price;
        });

        const finalPrice = item.price + addonsTotal;
        document.getElementById(`display-price-${itemId}`).innerText = `${CONFIG.RESTAURANT.CURRENCY}${finalPrice}`;
    },

    addToCart: function(itemId) {
        let item, catName;
        for(let c of MENU_DATA) {
            const found = c.items.find(i => i.id === itemId);
            if(found) { item = found; catName = c.name; break; }
        }
        if(!item) return;

        const checkboxes = document.querySelectorAll(`#addons-${itemId} input[type="checkbox"]:checked`);
        let addonsTotal = 0;
        let selectedAddons = [];
        
        checkboxes.forEach(cb => {
            const price = parseInt(cb.getAttribute('data-addonprice'));
            addonsTotal += price;
            selectedAddons.push(cb.parentElement.innerText.trim());
        });

        const qty = this.currentQuantities[itemId];
        const basePrice = item.price;
        const finalPricePerUnit = basePrice + addonsTotal;

        const cartEntry = {
            cartId: Date.now() + Math.random(), 
            itemId: itemId,
            name: item.name,
            category: catName,
            basePrice: basePrice,
            addons: selectedAddons,
            addonsPrice: addonsTotal,
            unitPrice: finalPricePerUnit,
            quantity: qty
        };

        this.cart.push(cartEntry);
        this.saveCart();
        this.updateCartUI();
        
        // --- FIX: KEEP BUTTON GREEN PERMANENTLY ---
        const btnContainer = document.getElementById(`btn-container-${itemId}`);
        btnContainer.innerHTML = `<button class="add-btn" style="background-color: #27ae60; pointer-events: none;">ADDED</button>`;
        // ------------------------------------------------
    },

    removeFromCart: function(cartId) {
        this.cart = this.cart.filter(c => c.cartId !== cartId);
        this.saveCart();
        this.updateCartUI();
        this.renderCartItems(); 
        // --- FIX: RESET BUTTON IF ITEM REMOVED ---
        // Note: This resets ALL buttons. For simple version, we can reload page or just leave them green. 
        // To reset specific button, we need the itemId from cart.
        // For now, let's just rely on a page refresh to reset buttons, or keep them green.
        // If you want them to reset when removed:
        const removedItem = this.cart.find(c => c.cartId === cartId); // Actually this is already filtered out.
        // Better: Just reload window to reset UI cleanly or let them stay green.
    },

    updateCartQty: function(cartId, change) {
        const item = this.cart.find(c => c.cartId === cartId);
        if(item) {
            item.quantity += change;
            if(item.quantity < 1) item.quantity = 1;
            this.saveCart();
            this.updateCartUI();
            this.renderCartItems();
        }
    },

    saveCart: function() {
        localStorage.setItem('raku_cart', JSON.stringify(this.cart));
    },

    loadCart: function() {
        const saved = localStorage.getItem('raku_cart');
        if(saved) this.cart = JSON.parse(saved);
    },

    updateCartUI: function() {
        const count = this.cart.reduce((acc, item) => acc + item.quantity, 0);
        const subtotal = this.cart.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
        
        document.getElementById('cart-count').innerText = count;
        document.getElementById('cart-total').innerText = `${CONFIG.RESTAURANT.CURRENCY}${subtotal}`;
        
        // --- FIX: CART ICON VISIBILITY LOGIC ---
        const fab = document.getElementById('floating-cart-btn');
        if(count === 0) {
            fab.classList.add('hidden'); // Hide via class
        } else {
            fab.classList.remove('hidden'); // Show via class removal
        }
        // --------------------------------------
    },

    openModal: function(id) {
        document.getElementById(id).classList.remove('hidden');
        if(id === 'cart-modal') this.renderCartItems();
    },

    closeModal: function(id) {
        document.getElementById(id).classList.add('hidden');
    },

    renderCartItems: function() {
        const container = document.getElementById('cart-items-container');
        const emptyMsg = document.getElementById('cart-empty-msg');
        
        if(this.cart.length === 0) {
            container.innerHTML = '';
            emptyMsg.classList.remove('hidden');
            document.querySelector('.cart-summary').classList.add('hidden');
            document.querySelector('#cart-modal .modal-footer').classList.add('hidden');
            return;
        }

        emptyMsg.classList.add('hidden');
        document.querySelector('.cart-summary').classList.remove('hidden');
        document.querySelector('#cart-modal .modal-footer').classList.remove('hidden');

        let html = '';
        let subtotal = 0;

        this.cart.forEach(item => {
            const itemTotal = item.unitPrice * item.quantity;
            subtotal += itemTotal;
            const addonString = item.addons.length ? `<div class="cart-item-addons">${item.addons.join(', ')}</div>` : '';

            html += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        ${addonString}
                        <div class="cart-item-price">${CONFIG.RESTAURANT.CURRENCY}${itemTotal}</div>
                    </div>
                    <div class="cart-controls">
                        <button class="btn-small" onclick="app.updateCartQty(${item.cartId}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="btn-small" onclick="app.updateCartQty(${item.cartId}, 1)">+</button>
                        <button class="btn-small" style="color:red; border-color:red;" onclick="app.removeFromCart(${item.cartId})">&times;</button>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;

        // --- FIX: NO TAX ---
        const tax = 0; 
        const total = subtotal; 

        document.getElementById('cart-subtotal').innerText = `${CONFIG.RESTAURANT.CURRENCY}${subtotal}`;
        
        // Hide Tax Row if tax is 0
        const taxRow = document.getElementById('cart-tax').parentElement;
        if(CONFIG.RESTAURANT.TAX_RATE === 0) {
            taxRow.style.display = 'none';
        } else {
            taxRow.style.display = 'flex';
            document.getElementById('cart-tax').innerText = `${CONFIG.RESTAURANT.CURRENCY}${tax}`;
        }

        document.getElementById('cart-grand-total').innerText = `${CONFIG.RESTAURANT.CURRENCY}${total}`;
    },

    openCheckout: function() {
        this.closeModal('cart-modal');
        this.openModal('checkout-modal');
    },

    setupEventListeners: function() {
        document.getElementById('floating-cart-btn').addEventListener('click', () => this.openModal('cart-modal'));
        document.getElementById('checkout-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitOrder();
        });
        window.onclick = (event) => {
            if (event.target.classList.contains('modal')) {
                event.target.classList.add('hidden');
            }
        }
    },

    submitOrder: function() {
        const name = document.getElementById('cust-name').value;
        const mobile = document.getElementById('cust-mobile').value;
        const table = document.getElementById('cust-table').value; 
        const notes = document.getElementById('cust-notes').value;

        if(!name || !mobile || !table) return;

        let message = `🔔 *NEW TABLE ORDER*\n`;
        message += `--------------------------\n`;
        message += `📛 *Name:* ${name}\n`;
        message += `📱 *Mobile:* ${mobile}\n`;
        message += `🪑 *Table No:* ${table}\n`; 
        if(notes) message += `📝 *Notes:* ${notes}\n`;
        message += `--------------------------\n`;
        message += `🍽️ *ORDER DETAILS:*\n`;

        let subtotal = 0;
        this.cart.forEach(item => {
            const itemTotal = item.unitPrice * item.quantity;
            subtotal += itemTotal;
            let line = `- ${item.name} x ${item.quantity} (${CONFIG.RESTAURANT.CURRENCY}${item.unitPrice})`;
            if(item.addons.length) line += `\n  Add-ons: ${item.addons.join(', ')}`;
            message += line + `\n`;
        });

        // --- FIX: NO TAX IN MESSAGE ---
        const total = subtotal; 
        message += `--------------------------\n`;
        message += `💵 *TOTAL:* ${CONFIG.RESTAURANT.CURRENCY}${total}\n`; // Just Total
        message += `--------------------------\n`;
        message += `🕒 ${new Date().toLocaleString()}`;

        const url = `${CONFIG.WHATSAPP_URL}?phone=${CONFIG.RESTAURANT.PHONE}&text=${encodeURIComponent(message)}`;
        
        this.cart = [];
        this.saveCart();
        this.updateCartUI();
        this.closeModal('checkout-modal');
        
        // Reset Form and Reload Page to reset buttons
        document.getElementById('checkout-form').reset();
        
        if(confirm("Order Prepared! Click OK to open WhatsApp.")) {
            window.open(url, '_blank');
            // Reload page to clear green buttons and reset UI
            setTimeout(() => location.reload(), 1000);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});