// Welcome message in console
console.log("Welcome to Asha Sai Deepika Portfolio");

// Alert message when website opens
window.onload = function () {
    alert("Welcome to My Portfolio Website!");
};

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });

    });

});

// Change header color when clicked
const heading = document.querySelector("header h1");

heading.addEventListener("click", function () {

    if (heading.style.color === "yellow") {
        heading.style.color = "white";
    } else {
        heading.style.color = "yellow";
    }

});

// Section animation on mouse hover
const sections = document.querySelectorAll("section");

sections.forEach(section => {

    section.addEventListener("mouseenter", function () {
        section.style.transform = "scale(1.02)";
        section.style.transition = "0.3s";
    });

    section.addEventListener("mouseleave", function () {
        section.style.transform = "scale(1)";
    });

});

// Current year in footer
const footer = document.querySelector("footer p");

footer.innerHTML = `© ${new Date().getFullYear()} Asha Sai Deepika Portfolio`;
