// 1. Dark / Light mode toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeLabel() {
    if (!themeToggleBtn) return;
    const isDark = document.body.classList.contains("dark-mode");
    themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
}

updateThemeLabel();

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        updateThemeLabel();
    });
}

// 2. Contact form validation
const contactForm = document.querySelector("#contact form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");

        const name = nameInput ? nameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const message = messageInput ? messageInput.value.trim() : "";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !message) {
            if (formStatus) {
                formStatus.textContent = "Please fill in your name, email, and message.";
                formStatus.style.color = "#b91c1c";
            }
            return;
        }

        if (!emailPattern.test(email)) {
            if (formStatus) {
                formStatus.textContent = "Please enter a valid email address.";
                formStatus.style.color = "#b91c1c";
            }
            return;
        }

        if (formStatus) {
            formStatus.textContent = "Message validated and ready to send!";
            formStatus.style.color = "#15803d";
        }
        contactForm.reset();
    });
}

// 3. Back-to-top button on scroll
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (!backToTopBtn) return;
    if (window.scrollY > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}