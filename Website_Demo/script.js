
const form = document.getElementById("enquiryForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    message.textContent =
        "Thank you! Your demo enquiry is complete. No actual order has been placed.";

    message.style.color = "#386641";

    form.reset();
});
