/* =========================================================
   UDAYA SUPER MART — JAVASCRIPT
   Handles two interactive features:
   1. Mobile navigation menu toggle
   2. WhatsApp order form validation & pre-filled redirect
   ========================================================= */

// Wait until the HTML document is fully parsed before querying elements
document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------------------------
     1. MOBILE NAVIGATION MENU TOGGLE
     Opens/closes the dropdown menu on small screens and keeps
     aria-expanded accurate for screen readers.
     --------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the mobile menu automatically when a link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------------------------------------------------
     2. WHATSAPP ORDER FORM
     Reads the customer's name and shopping list, validates that
     both fields are filled, and opens WhatsApp with the message
     pre-filled using encodeURIComponent().
     --------------------------------------------------------- */
  const orderForm = document.getElementById("whatsappOrderForm");
  const nameInput = document.getElementById("customerName");
  const listInput = document.getElementById("shoppingList");
  const feedback = document.getElementById("formFeedback");

  // Store WhatsApp number in international format (91 + 10-digit number)
  const WHATSAPP_NUMBER = "919538353735";

  if (orderForm && nameInput && listInput && feedback) {
    orderForm.addEventListener("submit", (event) => {
      // Prevent the default page reload on form submission
      event.preventDefault();

      const customerName = nameInput.value.trim();
      const shoppingList = listInput.value.trim();

      // Basic validation: ensure neither field is empty
      if (!customerName) {
        feedback.textContent = "Please enter your name.";
        nameInput.focus();
        return;
      }

      if (!shoppingList) {
        feedback.textContent = "Please enter your shopping list.";
        listInput.focus();
        return;
      }

      // Clear any previous error message
      feedback.textContent = "";

      // Format a clean, readable WhatsApp message
      const message =
        `Hello Udaya Super Mart,\n` +
        `Name: ${customerName}\n\n` +
        `Shopping List:\n${shoppingList}`;

      // encodeURIComponent safely encodes spaces and line breaks for URLs
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      // Open WhatsApp in a new tab (with noopener for security)
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
});
