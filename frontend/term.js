window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.transition = "0.5s";
    }, 200); // smooth fade

    setTimeout(() => {
        preloader.style.display = "none";
    }, 700); // remove from DOM
});

let topBtn = document.getElementById("scrollTopBtn");
// Show button after scrolling 200px
window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});
// Click → Scroll to top
topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
