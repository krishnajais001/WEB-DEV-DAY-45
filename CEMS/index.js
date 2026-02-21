

const openMenu = document.getElementById("open-menu");
const closeMenu = document.getElementById("close-menu");
const navMenu = document.getElementById("nav-bar-lists");

/* Open Menu */
openMenu.addEventListener("click", () => {
    navMenu.classList.add("active");
    openMenu.style.display = "none";
    closeMenu.style.display = "block";
});

/* Close Menu */
closeMenu.addEventListener("click", () => {
    navMenu.classList.remove("active");
    closeMenu.style.display = "none";
    openMenu.style.display = "block";
});

/* Close when clicking a menu link (optional professional touch) */
document.querySelectorAll(".nav-items a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        closeMenu.style.display = "none";
        openMenu.style.display = "block";
    });
});

