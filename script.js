document.querySelectorAll(".travel-card").forEach(card => {

    card.querySelector(".reveal-btn").addEventListener("click", () => {
        card.classList.add("active");
    });

    card.querySelector(".close-btn").addEventListener("click", () => {
        card.classList.remove("active");
    });

});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});