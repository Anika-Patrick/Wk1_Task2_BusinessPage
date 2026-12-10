const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("traveroTheme");


if (savedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark");
    themeBtn.innerHTML = "&#9728;";
    themeBtn.setAttribute("aria-label", "Switch to light mode");
}

themeBtn.addEventListener("click", function () {

    const darkMode = document.body.getAttribute("data-theme") === "dark";

    if (darkMode) {

        document.body.removeAttribute("data-theme");

        themeBtn.innerHTML = "&#9790;";

        themeBtn.setAttribute("aria-label", "Switch to dark mode");

        localStorage.setItem("traveroTheme", "light");

    } else {

        document.body.setAttribute("data-theme", "dark");

        themeBtn.innerHTML = "&#9728;";

        themeBtn.setAttribute("aria-label", "Switch to light mode");

        localStorage.setItem("traveroTheme", "dark");

    }

});


const menuBtn = document.getElementById("menuBtn");
const links = document.getElementById("links");

menuBtn.addEventListener("click", function () {

    links.classList.toggle("active");

    const isOpen = links.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    if (isOpen) {

        menuBtn.innerHTML = "&#10006;";

        menuBtn.setAttribute("aria-label", "Close navigation menu");

    } else {

        menuBtn.innerHTML = "&#9776;";

        menuBtn.setAttribute("aria-label", "Open navigation menu");

    }

});

const navLinks = links.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        links.classList.remove("active");

        menuBtn.innerHTML = "&#9776;";

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute("aria-label", "Open navigation menu");

    });

});


const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

    }

    formMsg.textContent =
        "Thank you! Your travel enquiry has been received.";

    formMsg.style.color = "#29945b";

    // Clear the form
    contactForm.reset();

});
