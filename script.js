 
        /* --- JAVASCRIPT LOGIC --- */
        
        // 1. TACO MENU DATA (Image Fixed!)
        const products = [
            { id: 1, name: "Street Taco Al Pastor", category: "tacos", price: 3.50, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500", description: "Marinated pork with pineapple, onions, and cilantro on a corn tortilla." },
            { id: 2, name: "Carne Asada Burrito", category: "burritos", price: 12.00, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500", description: "Grilled steak, rice, beans, cheese, and salsa wrapped in a huge flour tortilla." },
            { id: 3, name: "Chicken Quesadilla", category: "tacos", price: 10.50, image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=500", description: "Melted jack cheese and grilled chicken folded in a crispy tortilla." },
            { id: 4, name: "Loaded Nachos", category: "sides", price: 9.00, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500", description: "Mountain of chips topped with queso, jalapenos, sour cream, and guacamole." },
            { id: 5, name: "Baja Fish Taco", category: "tacos", price: 4.50, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", description: "Crispy battered fish with cabbage slaw and spicy chipotle mayo." },
            { id: 6, name: "Mexican Coke / Jarritos", category: "sides", price: 3.00, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500", description: "Ice cold glass bottles made with real cane sugar." },
        ];

        let cart = [];

        // 2. Render Products
        const container = document.getElementById('products-container');

        function renderProducts(filter = 'all') {
            container.innerHTML = '';
            const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);

            filteredProducts.forEach(product => {
                const card = document.createElement('div');
                card.classList.add('product-card');
                card.innerHTML = `
                    <div class="product-image"><img src="${product.image}" alt="${product.name}"></div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description-short">${product.description}</p>
                        <div class="card-bottom">
                            <div class="product-price">$${product.price.toFixed(2)}</div>
                            <button class="add-btn-small" onclick="addToCart(${product.id})">Add +</button>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });

            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
                if(btn.innerText.toLowerCase().includes(filter) || (filter === 'all' && btn.innerText.includes('Full Menu'))) {
                    btn.classList.add('active');
                }
            });
        }

        function filterProducts(category) { renderProducts(category); }

        // 3. Cart Logic
        function addToCart(id) {
            const product = products.find(p => p.id === id);
            cart.push(product);
            updateCart();
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCart();
        }

        function updateCart() {
            const cartItemsContainer = document.getElementById('cart-items');
            const cartCount = document.getElementById('cart-count');
            const cartTotal = document.getElementById('cart-total');
            cartCount.innerText = cart.length;

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p>Your order is empty.</p>';
                cartTotal.innerText = '$0.00';
            } else {
                cartItemsContainer.innerHTML = '';
                let total = 0;
                cart.forEach((item, index) => {
                    total += item.price;
                    cartItemsContainer.innerHTML += `
                        <div class="cart-item">
                            <div><b>${item.name}</b></div>
                            <div style="display:flex; align-items:center; gap: 15px;">
                                <span>$${item.price.toFixed(2)}</span>
                                <button onclick="removeFromCart(${index})" style="color:red; background:none; border:none; cursor:pointer; font-weight:bold;">X</button>
                            </div>
                        </div>`;
                });
                cartTotal.innerText = '$' + total.toFixed(2);
            }
        }

        function toggleCart() {
            const overlay = document.getElementById('cart-overlay');
            overlay.style.display = overlay.style.display === 'flex' ? 'none' : 'flex';
        }

        function checkout() {
            if(cart.length > 0) {
                alert(`Order Placed! Show this screen at the truck window to pay: $${document.getElementById('cart-total').innerText.replace('$','')}`);
                cart = []; updateCart(); toggleCart();
            } else { alert("Your order is empty!"); }
        }
        
        /* --- QR CODE LOGIC --- */
        function showQRModal() {
            const qrContainer = document.getElementById('qrcode-container');
            const modal = document.getElementById('qr-modal');
            qrContainer.innerHTML = ''; // Clear previous
            
            const currentURL = window.location.href; // Gets the URL of where the page is hosted

            new QRCode(qrContainer, {
                text: currentURL,
                width: 180,
                height: 180,
                colorDark : "#000000",
                colorLight : "#ffffff",
                correctLevel : QRCode.CorrectLevel.H
            });
            modal.style.display = 'flex';
        }

        function closeQRModal() {
            document.getElementById('qr-modal').style.display = 'none';
        }

        // Initialize
        renderProducts();