const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });
}

// Contact form: prepares a WhatsApp message. No customer data is stored.
const enquiryForm = document.querySelector("#enquiry-form");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(enquiryForm);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const category = formData.get("category");
    const message = formData.get("message");
    const text = `Hello Numberdaar Jewels,%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AEnquiry: ${encodeURIComponent(category)}%0ADetails: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/918791610692?text=${text}`, "_blank", "noopener");
  });
}
