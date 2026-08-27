// MENU TOGGLE

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    nav.classList.toggle("active");
});


// ACTIVE LINK

const allActiveLinks = document.querySelectorAll(".nav-link");

function clearActive() {
    allActiveLinks.forEach(link => {
        link.classList.remove("active");
    });
}


// BĚŽNÉ ODKAZY (bez Pokoje a bez Rezervace)

const normalLinks = document.querySelectorAll(
    ".nav-item:not(.has-submenu) .nav-link:not(.header-cta)"
);

normalLinks.forEach(link => {
    link.addEventListener("click", () => {

        clearActive();
        link.classList.add("active");

    });
});


// POKOJE - POUZE OTEVŘÍT SUBMENU

const pokojeLink = document.querySelector(".has-submenu > .nav-link");
const pokojeItem = document.querySelector(".has-submenu");

pokojeLink.addEventListener("click", (e) => {

    e.preventDefault();

    pokojeItem.classList.toggle("active");

});


// SUBMENU POLOŽKY

const submenuLinks = document.querySelectorAll(".submenu a");

submenuLinks.forEach(link => {

    link.addEventListener("click", () => {

        clearActive();

        pokojeLink.classList.add("active");

    });

});
