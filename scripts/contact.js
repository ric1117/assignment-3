
// when the form is submitted

const contactPage = document.getElementById("contact-page");
const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    contactPage.innerHTML = "<p class='large-text'>Thank you for your message</p>";

});
