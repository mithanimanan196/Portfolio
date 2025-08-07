// toggle style switcher
const styleSwitcherToggle = document.querySelector(".style-switcher-toggler");
styleSwitcherToggle.addEventListener("click", () => {
    document.querySelector(".style-switcher").classList.toggle("open");
});

// hide style switcher on scroll
window.addEventListener("scroll", () => {
    if (document.querySelector(".style-switcher").classList.contains("open")) {
        document.querySelector(".style-switcher").classList.remove("open");
    }
});

// theme color
const alternateStyles = document.querySelectorAll(".alternate-style");
function setActiveStyle(color) {
    alternateStyles.forEach((style) => {
        if (color === style.getAttribute("title")) {
            style.removeAttribute("disabled");
        } else {
            style.setAttribute("disabled", "true");
        }
    });
}

// light and dark
const dayNight = document.querySelector(".day-night");
dayNight.addEventListener("click", () => {
    dayNight.querySelector("i").classList.toggle("fa-sun");
    dayNight.querySelector("i").classList.toggle("fa-moon");
    document.body.classList.toggle("dark");
});
window.addEventListener("load", () => {
    if (document.body.classList.contains("dark")) {
        dayNight.querySelector("i").classList.add("fa-sun");
    } else {
        dayNight.querySelector("i").classList.add("fa-moon");
    }
});

// Active link in aside navigation
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.aside .nav a').forEach(link => {
        link.addEventListener('click', function () {
            document.querySelectorAll('.aside .nav a').forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Animate elements on scroll
    const animatedEls = document.querySelectorAll(
        '.about-text.animate-on-scroll, .personal-info.animate-on-scroll, .skills-section.animate-on-scroll, .service-item-inner.animate-on-scroll, .portfolio-item-inner.animate-on-scroll, .education .timeline-item, .experience .timeline-item'
    );
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    // Do NOT unobserve, so all elements animate as they come into view
                }
            });
        },
        { threshold: 0.3 }
    );
    animatedEls.forEach((el) => observer.observe(el));
});