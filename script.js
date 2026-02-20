// ===== Drawer Navigation =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const overlay = document.getElementById("menuOverlay");
const closeDrawer = document.getElementById("closeDrawer");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.add("active");
        overlay.classList.add("active");
    });
}

if (overlay) {
    overlay.addEventListener("click", closeMenu);
}

if (closeDrawer) {
    closeDrawer.addEventListener("click", closeMenu);
}

function closeMenu() {
    navLinks.classList.remove("active");
    overlay.classList.remove("active");
}


// ===== Typing Animation for Services =====
document.addEventListener("DOMContentLoaded", function () {

    const textArray = [
        "Plumbing Services",
        "Importation Services",
        "Web Development",
    ];

    const typingElement = document.querySelector(".typing-text");

if (!typingElement) return;

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = textArray[textIndex];

    if (!isDeleting) {
        typingElement.textContent =
            currentText.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentText.length) {
            setTimeout(() => isDeleting = true, 1500);
        }

    } else {
        typingElement.textContent =
            currentText.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            textIndex =
                (textIndex + 1) % textArray.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 80 : 120);
}

typeEffect();

});


// ===== CONTACT FORM AJAX WITH POPUP =====
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();   // stop page reload

            const formData = new FormData(form);

            fetch("send.php", {
                method: "POST",
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                if (data.trim() === "success") {
                    showPopup("Success", "Message sent successfully!", true);
                    form.reset();
                } else {
                    showPopup("Error", "Failed to send message. Try again.", false);
                }
            })
            .catch(error => {
                showPopup("Error", "Something went wrong!", false);
                console.log(error);
            });
        });
    }

});


// ===== Popup Functions =====
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupMessage = document.getElementById("popupMessage");
const popupIcon = document.getElementById("popupIcon");
const popupOkBtn = document.getElementById("popupOkBtn");

function showPopup(title, message, isSuccess) {
    popupTitle.textContent = title;
    popupMessage.textContent = message;

    if (isSuccess) {
        popupIcon.className = "popup-icon success";
        popupIcon.textContent = "✓";
    } else {
        popupIcon.className = "popup-icon error";
        popupIcon.textContent = "✕";
    }

    popup.classList.add("active");

    // 🔥 Auto close after 3 seconds
    setTimeout(() => {
        closePopup();
    }, 3000);
}

function closePopup() {
    popup.classList.remove("active");
}

// 🔥 OK button click handler
if (popupOkBtn) {
    popupOkBtn.addEventListener("click", closePopup);
}

// ===== Always start page from top on refresh =====
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener("load", function () {
    window.scrollTo(0, 0);
});


// ===== Preloader Hide =====
window.addEventListener("load", () => {
document.getElementById("preloader").style.display = "none";
});


// ===== Scroll Reveal Animation =====
function revealOnScroll() {
    document.querySelectorAll(".reveal").forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
}

// Run on scroll
window.addEventListener("scroll", revealOnScroll);

// 🔥 VERY IMPORTANT — Run once on page load
window.addEventListener("load", revealOnScroll);



// ===== Back To Top Button =====
const backBtn = document.getElementById("backToTop");

if (backBtn) {
    window.addEventListener("scroll", () => {
        backBtn.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


// ===== Navbar Active Link Highlight =====
window.addEventListener("scroll", () => {

    let sections = document.querySelectorAll("section");
    let navLinks = document.querySelectorAll(".nav-links a");

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {

            navLinks.forEach(link =>
                link.classList.remove("active")
            );

            const activeLink =
                document.querySelector(`.nav-links a[href*="${id}"]`);

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }

    });
});


// ===== Parallax Effect =====
window.addEventListener("scroll", () => {
const heroImg = document.querySelector(".hero-image img");
if (heroImg) {
heroImg.style.transform = `translateY(${window.scrollY * 0.2}px)`;
}
});

