/* ==========================================================================
   CROWN GYM KHARAR - INTERACTIVE JAVASCRIPT (Modules 6 & 7)
   1. Mobile Menu Toggle
   2. Dark / Light Theme Mode Switcher
   3. Machine Category Filter (machines.html)
   4. Testimonial Polaroid Slider (testimonials.html)
   5. Free Trial Inquiry Form Validator (contact.html)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile Navigation Menu Toggle
    const menuToggleBtn = document.getElementById("menu-toggle");
    const navLinksMenu = document.querySelector(".nav-links");

    if (menuToggleBtn && navLinksMenu) {
        menuToggleBtn.addEventListener("click", function () {
            navLinksMenu.classList.toggle("open");
        });
    }

    // 2. Dark / Light Mode Toggle
    const themeToggleBtn = document.getElementById("theme-toggle");
    const pageBody = document.body;

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            pageBody.classList.toggle("light-theme");
            pageBody.classList.toggle("dark-theme");
        });
    }

    // 3. Equipment Category Filter (machines.html)
    const filterGroup = document.getElementById("filter-btn-group");
    const equipmentCards = document.querySelectorAll(".equipment-card");

    if (filterGroup && equipmentCards.length > 0) {
        filterGroup.addEventListener("click", function (e) {
            const clickedBtn = e.target;
            if (!clickedBtn.classList.contains("filter-btn")) {
                return;
            }

            const currentActive = filterGroup.querySelector(".filter-btn.active");
            if (currentActive) {
                currentActive.classList.remove("active");
            }
            clickedBtn.classList.add("active");

            const selectedCategory = clickedBtn.getAttribute("data-category");

            for (let i = 0; i < equipmentCards.length; i++) {
                const card = equipmentCards[i];
                const cardCategory = card.getAttribute("data-category");

                if (selectedCategory === "all" || cardCategory === selectedCategory) {
                    card.classList.remove("hidden-card");
                } else {
                    card.classList.add("hidden-card");
                }
            }
        });
    }

    // 4. Testimonial Polaroid Slider (testimonials.html)
    const sliderTrack = document.getElementById("testimonial-slider");
    const prevSlideBtn = document.getElementById("slide-prev");
    const nextSlideBtn = document.getElementById("slide-next");
    const slideCounter = document.getElementById("slide-counter");

    if (sliderTrack && prevSlideBtn && nextSlideBtn) {
        const slides = sliderTrack.querySelectorAll(".carousel-slide");
        let currentIndex = 0;

        function showSlide(index) {
            for (let i = 0; i < slides.length; i++) {
                slides[i].classList.remove("active-slide");
            }
            slides[index].classList.add("active-slide");

            if (slideCounter) {
                slideCounter.textContent = (index + 1) + " / " + slides.length;
            }
        }

        showSlide(currentIndex);

        nextSlideBtn.addEventListener("click", function () {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        });

        prevSlideBtn.addEventListener("click", function () {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
        });
    }

    // 5. Free Trial Inquiry Form Validation (contact.html)
    const inquiryForm = document.getElementById("trial-inquiry-form");
    const errorBox = document.getElementById("form-error-status");
    const successBox = document.getElementById("form-success-status");

    if (inquiryForm && errorBox && successBox) {
        inquiryForm.addEventListener("submit", function (e) {
            e.preventDefault();

            errorBox.classList.add("hidden-box");
            successBox.classList.add("hidden-box");
            errorBox.textContent = "";
            successBox.textContent = "";

            const fullName = document.getElementById("usrname").value.trim();
            const userEmail = document.getElementById("email").value.trim();
            const phoneNumber = document.getElementById("contact-phone").value.trim();
            const errors = [];

            if (fullName.length < 2) {
                errors.push("Please enter your full name (at least 2 characters).");
            }

            if (userEmail.indexOf("@") === -1 || userEmail.indexOf(".") === -1) {
                errors.push("Please enter a valid email address.");
            }

            if (phoneNumber.length < 10) {
                errors.push("Please enter a valid 10-digit phone or WhatsApp number.");
            }

            if (errors.length > 0) {
                errorBox.textContent = errors.join(" ");
                errorBox.classList.remove("hidden-box");
                return;
            }

            successBox.textContent = "Thank you, " + fullName + "! Your free trial request for Crown Gym (Omega City, Kharar) is ready. We will contact you on " + phoneNumber + " soon.";
            successBox.classList.remove("hidden-box");
            inquiryForm.reset();
        });
    }
});
