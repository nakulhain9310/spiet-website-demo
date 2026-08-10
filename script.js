const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const enquiryForm = document.getElementById("enquiryForm");

// ========================================
// MOBILE MENU
// ========================================

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


// ========================================
// SCROLL REVEAL
// ========================================

const revealElements = document.querySelectorAll(
    ".quick-info, .about, .programs, .why-us, .main-cta, .enquiry, .contact"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}


// ========================================
// WHATSAPP ENQUIRY
// ========================================

if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const studentName =
            document.getElementById("studentName")?.value.trim() || "";

        const parentName =
            document.getElementById("parentName")?.value.trim() || "";

        const className =
            document.getElementById("className")?.value.trim() || "";

        const phone =
            document.getElementById("phone")?.value.trim() || "";

        const message =
            document.getElementById("message")?.value.trim() || "";

        const whatsappNumber = "918475022333";

        const text = `Hello SPIET,

I would like to make an admission enquiry.

Student Name: ${studentName}
Parent / Guardian: ${parentName}
Class / Course: ${className}
Phone: ${phone}
Message: ${message || "I would like to know more about the programs."}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

        window.open(whatsappURL, "_blank");
    });
}


// ========================================
// SMOOTH INTERNAL NAVIGATION
// ========================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// ========================================
// CURRENT YEAR
// ========================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}