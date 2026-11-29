document.addEventListener("DOMContentLoaded", function () {
    const eventModal = document.getElementById("eventModal");
    const closeButton = document.getElementById("closeEventModal");
    const eventButtons = document.querySelectorAll(".event-register-button[data-event]");
    const selectedEvent = document.getElementById("selectedEvent");
    const registrationForm = document.getElementById("eventRegistrationForm");
    const guestsInput = document.getElementById("attendeeGuests");
    const totalElement = document.getElementById("eventRegistrationTotal");
    const messageElement = document.getElementById("eventFormMessage");

    let selectedPrice = 0;
    let selectedName = "";

    if (!eventModal || !registrationForm) return;
    // Open registration form
    eventButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectedName = button.dataset.event;
            selectedPrice = Number(button.dataset.price);
            selectedEvent.textContent = selectedName;
            guestsInput.value = 1;
            messageElement.textContent = "";
            updateTotal();
            eventModal.hidden = false;
        });
    });

    // Calculate registration total
    function updateTotal() {
        const guests = Number(guestsInput.value);
        const total = selectedPrice * guests;
        totalElement.textContent = "Total: €" + total.toFixed(2);
    }

    guestsInput.addEventListener("input", updateTotal);

    // Close registration modal
    closeButton.addEventListener("click", function () {
        eventModal.hidden = true;
    });

    eventModal.addEventListener("click", function (event) {
        if (event.target === eventModal) {
            eventModal.hidden = true;
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            eventModal.hidden = true;
        }
    });

    // Handle registration submission
    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!registrationForm.checkValidity()) {
            registrationForm.reportValidity();
            return;
        }

        const registration = {
            event: selectedName,
            name: document.getElementById("attendeeName").value,
            email: document.getElementById("attendeeEmail").value,
            phone: document.getElementById("attendeePhone").value,
            attendees: Number(guestsInput.value),
            total: selectedPrice * Number(guestsInput.value)
        };

        // Save registration in browser storage
        const registrations = JSON.parse(
            localStorage.getItem("beanEventRegistrations") || "[]"
        );

        registrations.push(registration);
        localStorage.setItem(
            "beanEventRegistrations",
            JSON.stringify(registrations)
        );

        messageElement.textContent =
            "Thank you! Your registration has been recorded on this device. This is not a confirmed booking or payment.";
        registrationForm.reset();
        guestsInput.value = 1;
        updateTotal();
    });
});
