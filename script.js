let lastScrollY = window.scrollY;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > lastScrollY) {
        // scrolling down → hide header
        header.classList.add("hide");
    } else {
        // scrolling up → show header
        header.classList.remove("hide");
    }

    lastScrollY = window.scrollY;
});
