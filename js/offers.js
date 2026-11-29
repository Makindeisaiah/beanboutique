document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("subscriptionModal");
    const closeButton = document.getElementById("closeSubscriptionModal");
    const planButtons = document.querySelectorAll(".subscription-button[data-plan]");
    const selectedPlan = document.getElementById("selectedPlan");
    const subscriptionForm = document.getElementById("subscriptionForm");
    const priceElement = document.getElementById("subscriptionPrice");
    const messageElement = document.getElementById("subscriptionMessage");

    let currentPlan = "";
    let currentPrice = 0;

    if (!modal || !subscriptionForm) return;

    // Open subscription form
    planButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            currentPlan = button.dataset.plan;
            currentPrice = Number(button.dataset.price);
            selectedPlan.textContent = currentPlan;
            priceElement.textContent =
                "Monthly price: €" + currentPrice.toFixed(2);
            messageElement.textContent = "";
            subscriptionForm.reset();
            modal.hidden = false;
        });
    });

    // Close subscription form
    closeButton.addEventListener("click", function () {
        modal.hidden = true;
    });

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.hidden = true;
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            modal.hidden = true;
        }
    });

    // Submit subscription
    subscriptionForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!subscriptionForm.checkValidity()) {
            subscriptionForm.reportValidity();
            return;
        }

        const subscription = {
            plan: currentPlan,
            monthlyPrice: currentPrice,
            name: document.getElementById("subscriberName").value,
            email: document.getElementById("subscriberEmail").value,
            phone: document.getElementById("subscriberPhone").value,
            date: new Date().toISOString()
        };

        const subscriptions = JSON.parse(
            localStorage.getItem("beanSubscriptions") || "[]"
        );

        subscriptions.push(subscription);

        localStorage.setItem(
            "beanSubscriptions",
            JSON.stringify(subscriptions)
        );

        messageElement.textContent =
            "Thank you! Your subscription request has been saved on this device. No payment or recurring subscription has been activated.";
        subscriptionForm.reset();
    });

});
