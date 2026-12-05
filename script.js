
/* =================================
   CINEMATIC PRELOADER
================================= */

window.addEventListener("load", function () {

    const preloader = document.getElementById("preloader");

    setTimeout(function () {

        preloader.classList.add("hide");

    }, 1800);

});
/* SCROLL PROGRESS BAR */

window.addEventListener("scroll", function () {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = (scrollTop / pageHeight) * 100;

    document.getElementById("scrollProgress").style.width =
        progress + "%";

});

/* GALLERY LIGHTBOX */
const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("lightboxClose");
const nextImage = document.getElementById("lightboxNext");
const prevImage = document.getElementById("lightboxPrev");

let currentImageIndex = 0;

function showImage(index) {
    currentImageIndex = (index + galleryImages.length) % galleryImages.length;

    lightboxImage.src = galleryImages[currentImageIndex].src;
    lightbox.classList.add("active");
}

galleryImages.forEach((img, index) => {
    img.addEventListener("click", () => {
        showImage(index);
    });
});

nextImage.addEventListener("click", () => {
    showImage(currentImageIndex + 1);
});

prevImage.addEventListener("click", () => {
    showImage(currentImageIndex - 1);
});

closeLightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }

    if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    }
});

/* ANIMATED STATISTICS COUNTERS */
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                counter.textContent = Math.floor(target * progress);

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
            observer.unobserve(counter);
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});

/* CONTACT FORM */
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const subject = encodeURIComponent("Website Message from " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    window.location.href =
        "mailto:?subject=" + subject + "&body=" + body;
});

/* BACK TO TOP FUNCTION */
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* DAY / NIGHT THEME SWITCH */
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "☾";
    } else {
        themeToggle.textContent = "☀";
    }
});

/* 3D ADVENTURE CARD TILT */
const adventureCards = document.querySelectorAll(".adventure-card");

adventureCards.forEach(card => {

    card.addEventListener("mousemove", function(event) {

        if (window.innerWidth <= 800) return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 8;
        const rotateX = ((centerY - y) / centerY) * 8;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;

        card.classList.add("tilt-active");
    });

    card.addEventListener("mouseleave", function() {
        card.style.transform = "";
        card.classList.remove("tilt-active");
    });

});

/* PREMIUM GOLDEN CUSTOM CURSOR */
const customCursor = document.getElementById("customCursor");
const cursorDot = document.getElementById("cursorDot");

if (customCursor && cursorDot && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    document.addEventListener("mousemove", function(event) {
        customCursor.style.left = event.clientX + "px";
        customCursor.style.top = event.clientY + "px";

        cursorDot.style.left = event.clientX + "px";
        cursorDot.style.top = event.clientY + "px";
    });

    const clickableElements = document.querySelectorAll(
        "a, button, input, textarea, .adventure-card, .gallery-item"
    );

    clickableElements.forEach(element => {
        element.addEventListener("mouseenter", function() {
            customCursor.classList.add("cursor-hover");
        });

        element.addEventListener("mouseleave", function() {
            customCursor.classList.remove("cursor-hover");
        });
    });
}

/* NAVBAR MUSIC PLAYER */
const adventureMusic = document.getElementById("adventureMusic");
const musicButton = document.getElementById("musicToggle");

if (adventureMusic && musicButton) {
    musicButton.addEventListener("click", function() {
        if (adventureMusic.paused) {
            adventureMusic.play()
                .then(() => {
                    musicButton.textContent = "Ⅱ";
                    musicButton.classList.remove("playing");
                    musicButton.title = "Pause Music";
                })
                .catch(() => {
                    musicButton.textContent = "♪";
                });
        } else {
            adventureMusic.pause();
            musicButton.textContent = "♪";
            musicButton.title = "Play Music";
        }
    });
}

/* MUSIC VOLUME CONTROL */
const musicVolume = document.getElementById("musicVolume");

if (adventureMusic && musicVolume) {
    adventureMusic.volume = musicVolume.value / 100;

    musicVolume.addEventListener("input", function() {
        adventureMusic.volume = Number(musicVolume.value) / 100;
    });
}

/* MOBILE NAVIGATION */
const menuToggle = document.getElementById("menuToggle");
const mobileNavLinks = document.querySelector(".nav-links");

if (menuToggle && mobileNavLinks) {
    menuToggle.addEventListener("click", function() {
        mobileNavLinks.classList.toggle("active");

        menuToggle.textContent =
            mobileNavLinks.classList.contains("active") ? "×" : "☰";
    });

    mobileNavLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function() {
            mobileNavLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });
}

/* CINEMATIC PRELOADER */
window.addEventListener("load", function() {
    const preloader = document.getElementById("preloader");

    if (preloader) {
        setTimeout(function() {
            preloader.classList.add("hide");
        }, 1200);
    }
});
