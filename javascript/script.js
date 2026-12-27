// Contact form submission (works without an internet connection)
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    const result = document.getElementById("result");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            result.textContent = "Please fill in all the fields.";
            return;
        }

        const heading = document.createElement("h3");
        heading.textContent = "Thank You, " + name + "!";

        const paragraph = document.createElement("p");
        paragraph.textContent = "Your message has been received.";

        result.replaceChildren(heading, paragraph);
        contactForm.reset();
    });
});
