/* =================================
   HERO TYPING ANIMATION
================================= */

const roles = [
    "Fullstack Developer",
    "Mobile App Developer",
    "AI Enthusiast",
    "Python Programmer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing-text");

function typeAnimation() {

    if (!typingElement || roles.length === 0) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {

        speed = 1500;
        deleting = true;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;

    }

    setTimeout(typeAnimation, speed);

}

document.addEventListener("DOMContentLoaded", function () {
    typeAnimation();
});

// SCROLL REVEAL ANIMATIONS

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .detail-card, .skill-card, .project-card, .timeline-item, .contact-info, .contact-form"
    );

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(function (element) {
            element.classList.add("active");
        });
        return;
    }

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

});
// SCROLL PROGRESS BAR

const scrollProgress = document.getElementById("scrollProgress");

if (scrollProgress) {

    window.addEventListener("scroll", function () {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        scrollProgress.style.width = progress + "%";

    });

}
// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {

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

}
// ACTIVE NAVIGATION HIGHLIGHTING

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});
// PAGE LOADER

window.addEventListener("load", function () {

    const pageLoader = document.getElementById("pageLoader");

    if (!pageLoader) return;

    setTimeout(function () {
        pageLoader.classList.add("hide");
    }, 500);

});
// CLOSE MOBILE NAVBAR AFTER CLICK

const navbarMenu = document.getElementById("navbarMenu");
const navbarLinks = document.querySelectorAll("#navbarMenu .nav-link");

if (navbarMenu && typeof bootstrap !== "undefined") {

    navbarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth < 992) {

                const bootstrapCollapse =
                    bootstrap.Collapse.getOrCreateInstance(navbarMenu);

                bootstrapCollapse.hide();

            }

        });

    });

}
// CUSTOM CURSOR GLOW

const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", function (event) {

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";

    });

}

// =================================
// EMAILJS CONTACT FORM
// =================================

emailjs.init({
    publicKey: "acl_PHlYnm3Pt8OXK"
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="button-loader"></span> Sending...';
        }

        emailjs.sendForm(
            "service_hjrwq8a",
            "template_nfafle8",
            contactForm
        )
        .then(function () {

            const successPopup = document.getElementById("successPopup");

if (successPopup) {

    successPopup.classList.add("active");

    setTimeout(function () {
        successPopup.classList.remove("active");
    }, 6000);

}

            contactForm.reset();

        })
        .catch(function (error) {

            console.error("EmailJS Error:", error);

            const errorPopup = document.getElementById("errorPopup");

if (errorPopup) {

    errorPopup.classList.add("active");

    setTimeout(function () {
        errorPopup.classList.remove("active");
    }, 6000);

}

        })
        .finally(function () {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            }

        });

    });

}
// =================================
// SUCCESS POPUP CONTROLS
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const successPopup = document.getElementById("successPopup");
    const successClose = document.getElementById("successClose");
    const successOk = document.getElementById("successOk");

    function closeSuccessPopup() {

        if (successPopup) {
            successPopup.classList.remove("active");
        }

    }

    if (successClose) {
        successClose.addEventListener("click", closeSuccessPopup);
    }

    if (successOk) {
        successOk.addEventListener("click", closeSuccessPopup);
    }

    if (successPopup) {

        successPopup.addEventListener("click", function (event) {

            if (event.target === successPopup) {
                closeSuccessPopup();
            }

        });

    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeSuccessPopup();
        }

    });

});
// =================================
// ERROR POPUP CONTROLS
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const errorPopup = document.getElementById("errorPopup");
    const errorClose = document.getElementById("errorClose");
    const errorRetry = document.getElementById("errorRetry");
    const contactForm = document.getElementById("contactForm");

    function closeErrorPopup() {

        if (errorPopup) {
            errorPopup.classList.remove("active");
        }

    }

    if (errorClose) {
        errorClose.addEventListener("click", closeErrorPopup);
    }

    if (errorRetry) {

        errorRetry.addEventListener("click", function () {

            closeErrorPopup();

            if (contactForm) {
                contactForm.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        });

    }

    if (errorPopup) {

        errorPopup.addEventListener("click", function (event) {

            if (event.target === errorPopup) {
                closeErrorPopup();
            }

        });

    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeErrorPopup();
        }

    });

});