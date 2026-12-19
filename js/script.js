document.addEventListener("DOMContentLoaded", function () {
    // ========================================
    // MOBILE NAVIGATION
    // ========================================
    const menuButton = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-links");
    if (menuButton && navMenu) {
        menuButton.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            const isOpen = navMenu.classList.contains("active");
            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.textContent = isOpen ? "✕" : "☰";
        });
    }

    // ========================================
    // NEWSLETTER POPUP
    // ========================================
    const newsletterPopup = document.getElementById("newsletterPopup");
    const closeNewsletter = document.getElementById("closeNewsletter");
    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterMessage = document.getElementById("newsletterMessage");
    // Only execute if newsletter popup exists
    if (newsletterPopup) {
        // Display popup on first visit
        if (!localStorage.getItem("beanNewsletterSeen")) {
            setTimeout(function () {
                newsletterPopup.classList.add("show");
                localStorage.setItem("beanNewsletterSeen", "true");
            }, 2000);
        }

        // Close button
        if (closeNewsletter) {
            closeNewsletter.addEventListener("click", function () {
                newsletterPopup.classList.remove("show");
            });
        }

        // Close when clicking outside
        newsletterPopup.addEventListener("click", function (event) {
            if (event.target === newsletterPopup) {
                newsletterPopup.classList.remove("show");
            }
        });

        // Close using Escape
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                newsletterPopup.classList.remove("show");
            }
        });
    }

    // Newsletter form submission
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (newsletterMessage) {
                newsletterMessage.textContent =
                    "Thank you! Your 10% discount is ready. Welcome to Bean Boutique!";
            }
            newsletterForm.reset();
        });
    }

    // ========================================
    // COFFEE SEARCH AND CATEGORY FILTER
    // ========================================
    const searchInput = document.getElementById("coffeeSearch");
    const filterButtons = document.querySelectorAll(".filter-button");
    const coffeeItems = document.querySelectorAll(".coffee-item");
    const productCount = document.getElementById("productCount");
    const noResults = document.getElementById("noCoffeeResults");

    // Only run on the coffee catalogue page
    if (searchInput && coffeeItems.length > 0) {
        let activeFilter = "all";
        function filterCoffee() {
            const searchValue = searchInput.value.toLowerCase().trim();
            let visibleCount = 0;
            coffeeItems.forEach(function (item) {
                const productName = item.querySelector("h3")
                    ? item.querySelector("h3").textContent.toLowerCase()
                    : "";
                const category = item.dataset.category || "";
                const description = item.textContent.toLowerCase();
                const matchesSearch =
                    productName.includes(searchValue) ||
                    description.includes(searchValue) ||
                    category.includes(searchValue);
                const matchesCategory =
                    activeFilter === "all" ||
                    category === activeFilter;
                if (matchesSearch && matchesCategory) {
                    item.style.display = "";
                    visibleCount++;
                } else {
                    item.style.display = "none";
                }
            });
            // Update product count
            if (productCount) {
                productCount.textContent =
                    visibleCount +
                    (visibleCount === 1
                        ? " coffee available"
                        : " coffees available");
            }

            // Show or hide no-results message
            if (noResults) {
                noResults.hidden = visibleCount !== 0;
            }
        }

        // Search while typing
        searchInput.addEventListener("input", filterCoffee);

        // Category filter buttons
        filterButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                activeFilter = button.dataset.filter;
                filterButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });
                button.classList.add("active");
                filterCoffee();
            });
        });

        // Initial catalogue display
        filterCoffee();
    }
});


/* FAQ ACCORDION */
document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
        const answer = button.nextElementSibling;
        const isExpanded = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isExpanded));
        answer.hidden = isExpanded;

        button.querySelector(".faq-icon").textContent =
            isExpanded ? "+" : "−";
    });
});
