
// Mobile Menu
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").innerText =
        "Thank you! Your message has been received.";

    this.reset();
});

// Close mobile menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks").classList.remove("show");
    });
});
