// ===== Drawer Navigation (MATCH MAIN SITE) =====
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


// ===== TOP DEALS SLIDER (FIXED VERSION) =====
document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".hero");
    const title = document.getElementById("deal-title");
    const price = document.getElementById("deal-price");
    const image = document.getElementById("deal-image");
    const link = document.getElementById("deal-link");
    const dotsContainer = document.getElementById("sliderDots");


    const deals = [
        {
            title: "iPhone 13 Pro",
            price: "GHS 4700",
            image: "images/bags/iphone.jpg",
            link: "https://wa.me/233240668068?text=Hello I want to order iPhone 13 Pro"
        },
        {
            title: "Smart Dressing Table",
            price: "GHS 1499",
            image: "images/bags/table.jpeg",
            link: "https://wa.me/233240668068?text=Hello I want to order Smart Watch"
        },
        {
            title: "Designer Bag",
            price: "GHS 350",
            image: "images/bags/Beauty4.jpeg",
            link: "https://wa.me/233240668068?text=Hello I want to order Designer Bag"
        }
    ];

    let current = 0;
    let interval;

    // Create dots
    deals.forEach((_, index) => {
        const dot = document.createElement("span");
        if (index === 0) dot.classList.add("active");
        dot.addEventListener("click", () => {
            current = index;
            updateDeal(true);
            restartAutoSlide();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll("span");

    function updateDeal(manual = false) {
        hero.classList.add("fade-out");

        setTimeout(() => {
            const deal = deals[current];
            title.textContent = deal.title;
            price.textContent = deal.price;
            image.src = deal.image;
            link.href = deal.link;

            dots.forEach(d => d.classList.remove("active"));
            dots[current].classList.add("active");

            hero.classList.remove("fade-out");

            if (!manual) {
                current = (current + 1) % deals.length;
            }
        }, 600);
    }

    function startAutoSlide() {
        interval = setInterval(() => {
            updateDeal();
        }, 4000);
    }

    function restartAutoSlide() {
        clearInterval(interval);
        startAutoSlide();
    }

    updateDeal();
    startAutoSlide();

    // ===== Swipe Support for Top Deals (Mobile) =====
    if (hero) {
        let startX = 0;
        let endX = 0;

        hero.addEventListener("touchstart", function (e) {
            startX = e.touches[0].clientX;
            endX = startX;
        }, { passive: true });

        hero.addEventListener("touchmove", function (e) {
            endX = e.touches[0].clientX;
        }, { passive: true });

        hero.addEventListener("touchend", function () {
            const swipeDistance = endX - startX;

            if (Math.abs(swipeDistance) > 50) {
                if (swipeDistance < 0) {
                    current = (current + 1) % deals.length;
                } else {
                    current = (current - 1 + deals.length) % deals.length;
                }

                updateDeal(true);
                restartAutoSlide();
            }
        });
    }

}); // ✅ DOMContentLoaded properly closed
