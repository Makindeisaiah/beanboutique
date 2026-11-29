document.addEventListener("DOMContentLoaded", function () {
  const CART_KEY = "beanCart";

  // Get the saved cart from localStorage
  function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  }

  // Save cart to localStorage
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  // Update the cart quantity displayed in the navigation
  function updateNavigationCartCount() {
    const cart = getCart();

    const totalQuantity = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);

    const cartCount = document.getElementById("cartNavCount");

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }
  }

  // Add products from the coffee catalogue
  const addButtons = document.querySelectorAll(".coffee-add-button");
  addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const productCard = button.closest(".coffee-item, .equipment-item, .offer-card");
      if (!productCard) {
        console.error("Product card was not found.");
        return;
      }

      const productName = button.dataset.product;
      // Both catalogue pages use the same product information class
      const productInfo = productCard.querySelector(".coffee-item-info, .equipment-item-info, .offer-card-info");
      let priceElement;

      if (productCard.classList.contains("offer-card")) {
        priceElement = productCard.querySelector(".offer-price strong");
      } else {
        priceElement = productInfo ? productInfo.querySelector("h4") : null;
      }

      const productImage = productCard.querySelector("img");
      if (!productName || !priceElement) {
        console.error("Product information is missing:", productCard);
        alert("Product information could not be found.");
        return;
      }

      const price = parseFloat(
        priceElement.textContent.replace(/[^0-9.]/g, ""),
      );

      if (Number.isNaN(price)) {
        alert("Product price is invalid.");
        return;
      }

      const image = productImage ? productImage.getAttribute("src") : "";
      const cart = getCart();
      const existingProduct = cart.find((item) => item.name === productName);

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        cart.push({
          name: productName,
          price: price,
          image: image,
          quantity: 1,
        });
      }

      saveCart(cart);
      updateNavigationCartCount();
      button.textContent = "Added!";
      setTimeout(function () {
        window.location.href = "cart.html";
      }, 500);
    });
  });

  // Cart page elements
  const cartItems = document.getElementById("cartItems");
  const emptyCart = document.getElementById("emptyCart");
  const itemCount = document.getElementById("cartItemCount");
  const subtotalElement = document.getElementById("cartSubtotal");
  const deliveryElement = document.getElementById("cartDelivery");
  const totalElement = document.getElementById("cartTotal");
  const checkoutButton = document.getElementById("checkoutButton");

  // Display the cart
  function renderCart() {
    updateNavigationCartCount();
    if (!cartItems) return;
    const cart = getCart();
    cartItems.innerHTML = "";
    let subtotal = 0;
    let totalQuantity = 0;

    cart.forEach(function (item) {
      subtotal += item.price * item.quantity;
      totalQuantity += item.quantity;

      const cartRow = document.createElement("div");
      cartRow.className = "cart-item";

      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.name;

      const details = document.createElement("div");
      details.className = "cart-item-details";

      const name = document.createElement("h3");
      name.textContent = item.name;

      const price = document.createElement("p");
      price.textContent = "€" + item.price.toFixed(2);

      const quantity = document.createElement("div");
      quantity.className = "cart-quantity";

      const decrease = document.createElement("button");
      decrease.textContent = "−";
      decrease.dataset.action = "decrease";
      decrease.dataset.name = item.name;
      decrease.setAttribute("aria-label", "Decrease quantity");

      const quantityText = document.createElement("span");
      quantityText.textContent = item.quantity;

      const increase = document.createElement("button");
      increase.textContent = "+";
      increase.dataset.action = "increase";
      increase.dataset.name = item.name;
      increase.setAttribute("aria-label", "Increase quantity");

      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.className = "remove-cart-item";
      remove.dataset.action = "remove";
      remove.dataset.name = item.name;

      quantity.append(decrease, quantityText, increase);
      details.append(name, price, quantity, remove);
      cartRow.append(image, details);

      cartItems.appendChild(cartRow);
    });

    const delivery = 0;
    const total = subtotal + delivery;

    if (emptyCart) {
      emptyCart.hidden = cart.length > 0;
    }

    if (itemCount) {
      itemCount.textContent = totalQuantity;
    }

    if (subtotalElement) {
      subtotalElement.textContent = "€" + subtotal.toFixed(2);
    }

    if (deliveryElement) {
      deliveryElement.textContent = "€" + delivery.toFixed(2);
    }

    if (totalElement) {
      totalElement.textContent = "€" + total.toFixed(2);
    }

    if (checkoutButton) {
      checkoutButton.disabled = cart.length === 0;
    }
  }

  // Handle quantity changes and product removal
  if (cartItems) {
    cartItems.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-action]");

      if (!button) return;

      const action = button.dataset.action;
      const productName = button.dataset.name;

      let cart = getCart();
      const product = cart.find((item) => item.name === productName);

      if (!product) return;

      if (action === "increase") {
        product.quantity += 1;
      }

      if (action === "decrease") {
        product.quantity -= 1;

        if (product.quantity <= 0) {
          cart = cart.filter((item) => item.name !== productName);
        }
      }

      if (action === "remove") {
        cart = cart.filter((item) => item.name !== productName);
      }
      saveCart(cart);
      renderCart();
    });
  }

  // Temporary checkout message
  if (checkoutButton) {
    checkoutButton.addEventListener("click", function () {
      alert("Checkout functionality will be available soon.");
    });
  }
  renderCart();
});


