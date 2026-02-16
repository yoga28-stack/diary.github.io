/* ===============================
   BOOK FLIP SYSTEM
================================= */

const book = document.querySelector(".book");
const papers = document.querySelectorAll(".paper");

let current = 0;
let flipping = false;

/* NEXT PAGE */
function nextPage() {
    if (flipping) return;
    if (current >= papers.length) return;

    flipping = true;

    papers[current].style.transform = "rotateY(-180deg)";
    current++;

    setTimeout(() => {
        flipping = false;
    }, 1500);
}

/* PREVIOUS PAGE */
function prevPage() {
    if (flipping) return;
    if (current <= 0) return;

    flipping = true;

    current--;
    papers[current].style.transform = "rotateY(0deg)";

    setTimeout(() => {
        flipping = false;
    }, 1500);
}

/* DESKTOP CLICK */
book.addEventListener("click", (e) => {
    const x = e.clientX;
    const width = window.innerWidth;

    if (x > width / 2) {
        nextPage();
    } else {
        prevPage();
    }
});

/* TOUCH SUPPORT */
let touchStartX = 0;

book.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
});

book.addEventListener("touchend", (e) => {
    let touchEndX = e.changedTouches[0].clientX;

    if (touchEndX < touchStartX - 30) {
        nextPage();
    }

    if (touchEndX > touchStartX + 30) {
        prevPage();
    }
});


/* ===============================
   SNOW EFFECT SYSTEM (SAFE)
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const snowContainer = document.querySelector(".snow-container");

    if (!snowContainer) return; // kalau tidak ada, hentikan tanpa error

    function createSnowflake() {
        const snow = document.createElement("div");
        snow.classList.add("snowflake");

        snow.style.left = Math.random() * window.innerWidth + "px";
        snow.style.animationDuration = (6 + Math.random() * 6) + "s";
        snow.style.opacity = Math.random();
        snow.style.transform = `scale(${0.5 + Math.random()})`;

        snowContainer.appendChild(snow);

        setTimeout(() => {
            snow.remove();
        }, 12000);
    }

    setInterval(createSnowflake, 120);

});
/* ===============================
   BACKGROUND MUSIC (SAFE AUTOPLAY)
================================= */

window.addEventListener("load", () => {
    const music = document.getElementById("bg-music");

    if (!music) return;

    const startMusic = () => {
        music.play().catch(() => {});
        document.removeEventListener("click", startMusic);
        document.removeEventListener("touchstart", startMusic);
    };

    document.addEventListener("click", startMusic);
    document.addEventListener("touchstart", startMusic);
});

