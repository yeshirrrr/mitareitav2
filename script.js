document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector("nav");
    const headerHeight = document.querySelector("header").offsetHeight;

    window.addEventListener("scroll", function () {
        if (window.scrollY > headerHeight) {
            navbar.classList.add("fixed"); 
        } else {
            navbar.classList.remove("fixed"); 
        }
    });
});