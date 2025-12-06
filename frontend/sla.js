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
