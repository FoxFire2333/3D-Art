const menuButton = document.getElementById("menu-button");
const menuPanel = document.getElementById("menu-panel");
const themeToggle = document.getElementById("theme-toggle");
const menuLinks = [...document.querySelectorAll(".menu-panel a")];

function closeMenu() {
    menuPanel.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
}

menuButton.addEventListener("click", () => {
    const isOpen = menuPanel.classList.toggle("open");
    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
    if (!menuPanel.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
});

const savedTheme = localStorage.getItem("3d-art-theme");
if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem(
        "3d-art-theme",
        document.body.classList.contains("light-theme") ? "light" : "dark"
    );
});

const blurObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            blurObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll("[data-blur]").forEach((element) => {
    blurObserver.observe(element);
});

document.querySelectorAll("[data-flip-link]").forEach((link) => {
    const text = link.textContent.trim();
    const label = link.getAttribute("aria-label") || text;
    link.setAttribute("aria-label", label);

    const createLine = (className) => {
        const line = document.createElement("span");
        line.className = `flip-link-line ${className}`;
        line.setAttribute("aria-hidden", "true");

        [...text].forEach((letter, index) => {
            const character = document.createElement("span");
            character.textContent = letter === " " ? "\u00a0" : letter;
            character.style.transitionDelay = `${index * 25}ms`;
            line.append(character);
        });

        return line;
    };

    link.replaceChildren(
        createLine("flip-link-primary"),
        createLine("flip-link-secondary")
    );
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
    });
}, { threshold: 0.12 });

document.querySelectorAll(
    ".content-section > *, .project-card, .contact-grid > *, .contact-form label, .contact-form button, .footer-contact-intro, .footer-links, .footer-bottom"
).forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${(index % 5) * 90}ms`);
    revealObserver.observe(element);
});

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        menuLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });

document.querySelectorAll("main section[id]").forEach((section) => {
    sectionObserver.observe(section);
});
