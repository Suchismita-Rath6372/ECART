    document.addEventListener("DOMContentLoaded",() => {
    const header = document.querySelector("header");
    const menu = document.querySelector(".fa-bars");
    const navlist = document.querySelector(".navlist");

    menu.addEventListener("click", () => {
        navlist.classList.toggle("active");
        menu.classList.toggle("fa-xmark");
    });

    window.onscroll = () => {
        if (window.scrollY > 100) {
            header.classList.add("scroll");
        } else {
            header.classList.remove("scroll");
        }
    }
});
