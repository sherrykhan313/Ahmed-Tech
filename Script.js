// ==========================================
// AHMED TECH - MAIN JAVASCRIPT
// ==========================================


// ==========================================
// ACCESSORIES
// ==========================================

const accessories = [

    {
        id: 1,
        slug: "headphones",
        name: "Wireless Headphones",
        category: "Headphones",
        price: 3500,

        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 2,
        slug: "earbuds",
        name: "Bluetooth Earbuds",
        category: "Earbuds",
        price: 2500,

        image:
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 3,
        slug: "smartwatch",
        name: "Smart Watch",
        category: "Watches",
        price: 5500,

        image:
            "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 4,
        slug: "typec",
        name: "USB Type-C Cable",
        category: "USB Cables",
        price: 1000,

        image:
            "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 5,
        slug: "charger",
        name: "Fast Charger",
        category: "Chargers",
        price: 1800,

        image:
            "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 6,
        slug: "powerbank",
        name: "Power Bank",
        category: "Power Banks",
        price: 4500,

        image:
            "https://images.unsplash.com/photo-1609592424726-6f8b8a2e4a90?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 7,
        slug: "case",
        name: "Mobile Phone Case",
        category: "Phone Cases",
        price: 1000,

        image:
            "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 8,
        slug: "coolingfan",
        name: "Mobile Cooling Fan",
        category: "Cooling Fans",
        price: 2200,

        image:
            "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=900&q=85"
    }

];



// ==========================================
// DISPLAY ACCESSORIES
// ==========================================

function displayAccessories() {

    const container =
        document.getElementById(
            "accessories-container"
        );


    if (!container) {
        return;
    }


    // ------------------------------------------
    // GET ITEM FROM URL
    // ------------------------------------------

    const urlParams =
        new URLSearchParams(
            window.location.search
        );


    const selectedItem =
        urlParams.get("item");


    let productsToShow;



    // ------------------------------------------
    // SHOW ONLY SELECTED ACCESSORY
    // ------------------------------------------

    if (selectedItem) {

        productsToShow =
            accessories.filter(
                product =>
                    product.slug === selectedItem
            );

    }


    // ------------------------------------------
    // SHOW ALL ACCESSORIES
    // ------------------------------------------

    else {

        productsToShow =
            accessories;

    }



    container.innerHTML = "";



    // ------------------------------------------
    // ITEM NOT FOUND
    // ------------------------------------------

    if (productsToShow.length === 0) {

        container.innerHTML = `

            <div class="empty-products">

                <div class="empty-products-icon">
                    🔍
                </div>


                <h2>
                    Accessory Not Found
                </h2>


                <p>
                    The accessory you selected
                    is not available.
                </p>


                <a
                    href="accessories.html"
                    class="primary-btn">

                    View All Accessories

                </a>

            </div>

        `;

        return;

    }



    // ------------------------------------------
    // UPDATE PAGE TITLE
    // ------------------------------------------

    const pageTitle =
        document.getElementById(
            "page-title"
        );


    const pageDescription =
        document.getElementById(
            "page-description"
        );


    const sectionTitle =
        document.getElementById(
            "section-title"
        );



    if (
        selectedItem &&
        productsToShow.length === 1
    ) {

        const selected =
            productsToShow[0];


        if (pageTitle) {

            pageTitle.textContent =
                selected.name;

        }


        if (pageDescription) {

            pageDescription.textContent =
                "Explore this accessory from the Ahmed Tech collection.";

        }


        if (sectionTitle) {

            sectionTitle.textContent =
                selected.name;

        }

    }


    else {

        if (pageTitle) {

            pageTitle.textContent =
                "Explore Accessories";

        }


        if (pageDescription) {

            pageDescription.textContent =
                "Find useful technology accessories for your everyday life.";

        }


        if (sectionTitle) {

            sectionTitle.textContent =
                "Everything You Need";

        }

    }



    // ------------------------------------------
    // CREATE PRODUCT CARDS
    // ------------------------------------------

    productsToShow.forEach(
        product => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "product-card";


            card.innerHTML = `

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="imageError(this)"
                    >

                </div>


                <div class="product-info">


                    <span class="product-category">

                        ${product.category}

                    </span>


                    <h3>

                        ${product.name}

                    </h3>


                    <p class="product-price">

                        Rs. ${product.price.toLocaleString()}

                    </p>


                    <button
                        class="add-cart-btn"
                        onclick="addToCart(${product.id})">

                        Add to Cart

                    </button>


                </div>

            `;


            container.appendChild(
                card
            );

        }
    );

}



// ==========================================
// IMAGE ERROR
// ==========================================

function imageError(image) {

    image.onerror = null;


    image.src =
        "https://placehold.co/900x600/f5f5f5/333333?text=Ahmed+Tech";

}



// ==========================================
// CART
// ==========================================

function getCart() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "ahmedTechCart"
            )
        ) || [];

    }

    catch (error) {

        return [];

    }

}



// ==========================================
// ADD TO CART
// ==========================================

function addToCart(productId) {

    const product =
        accessories.find(
            item =>
                item.id === productId
        );


    if (!product) {

        return;

    }


    let cart =
        getCart();


    const existing =
        cart.find(
            item =>
                item.id === productId
        );



    if (existing) {

        existing.quantity++;

    }


    else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: 1

        });

    }



    localStorage.setItem(
        "ahmedTechCart",
        JSON.stringify(cart)
    );


    alert(
        product.name +
        " added to your cart!"
    );


    displayCart();

}



// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    const container =
        document.getElementById(
            "cart-container"
        );


    if (!container) {

        return;

    }


    let cart =
        getCart();


    container.innerHTML = "";



    // ======================================
    // EMPTY CART
    // ======================================

    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">


                <div class="empty-cart-icon">
                    🛒
                </div>


                <h2>
                    Your Cart Is Empty
                </h2>


                <p>
                    You haven't added any
                    accessories yet.
                </p>


                <a
                    href="accessories.html"
                    class="primary-btn">

                    Explore Accessories

                </a>


            </div>

        `;


        updateCartTotal(0);


        return;

    }



    // ======================================
    // CART ITEMS
    // ======================================

    let total = 0;


    cart.forEach(
        product => {

            total +=
                product.price *
                product.quantity;


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "cart-item";


            item.innerHTML = `

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="imageError(this)"
                >


                <div class="cart-item-info">


                    <h3>
                        ${product.name}
                    </h3>


                    <p>
                        Rs. ${product.price.toLocaleString()}
                    </p>


                    <div class="quantity-controls">


                        <button
                            onclick="decreaseQuantity(${product.id})">

                            −

                        </button>


                        <span>
                            ${product.quantity}
                        </span>


                        <button
                            onclick="increaseQuantity(${product.id})">

                            +

                        </button>


                    </div>


                </div>


                <button
                    class="remove-btn"
                    onclick="removeFromCart(${product.id})">

                    Remove

                </button>

            `;


            container.appendChild(
                item
            );

        }
    );


    updateCartTotal(total);

}



// ==========================================
// CART TOTAL
// ==========================================

function updateCartTotal(total) {

    const totalElement =
        document.getElementById(
            "cart-total"
        );


    if (totalElement) {

        totalElement.textContent =
            "Rs. " +
            total.toLocaleString();

    }

}



// ==========================================
// INCREASE QUANTITY
// ==========================================

function increaseQuantity(id) {

    let cart =
        getCart();


    const product =
        cart.find(
            item =>
                item.id === id
        );


    if (product) {

        product.quantity++;

    }


    localStorage.setItem(
        "ahmedTechCart",
        JSON.stringify(cart)
    );


    displayCart();

}



// ==========================================
// DECREASE QUANTITY
// ==========================================

function decreaseQuantity(id) {

    let cart =
        getCart();


    const product =
        cart.find(
            item =>
                item.id === id
        );


    if (product) {

        product.quantity--;

    }


    cart =
        cart.filter(
            item =>
                item.quantity > 0
        );


    localStorage.setItem(
        "ahmedTechCart",
        JSON.stringify(cart)
    );


    displayCart();

}



// ==========================================
// REMOVE FROM CART
// ==========================================

function removeFromCart(id) {

    let cart =
        getCart();


    cart =
        cart.filter(
            item =>
                item.id !== id
        );


    localStorage.setItem(
        "ahmedTechCart",
        JSON.stringify(cart)
    );


    displayCart();

}



// ==========================================
// PRODUCTS PAGE
// ==========================================

function displayProducts() {

    const container =
        document.getElementById(
            "products-container"
        );


    if (!container) {

        return;

    }


    container.innerHTML = `

        <div class="empty-products">


            <div class="empty-products-icon">
                📦
            </div>


            <h2>
                No Products Available Yet
            </h2>


            <p>
                Products added from the backend
                will appear here.
            </p>


            <p class="backend-note">
                Backend integration will be
                connected later.
            </p>


        </div>

    `;

}



// ==========================================
// MOBILE MENU
// ==========================================

function toggleMenu() {

    const nav =
        document.querySelector(
            ".nav-links"
        );


    if (nav) {

        nav.classList.toggle(
            "active"
        );

    }

}



// ==========================================
// CHECKOUT
// ==========================================

function checkoutMessage() {

    const cart =
        getCart();


    if (cart.length === 0) {

        alert(
            "Your cart is empty."
        );


        return;

    }


    alert(
        "Checkout will be available when the backend is connected."
    );

}



// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayAccessories();

        displayCart();

        displayProducts();

    }
);