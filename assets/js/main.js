/**
 * MiniVibe Website UI & Interactions Script
 */
document.addEventListener("DOMContentLoaded", () => {
    // Mobile Navigation Drawer Toggle
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            const expanded = navLinks.classList.contains("active");
            navToggle.setAttribute("aria-expanded", expanded);
        });

        // Close nav on link click
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });
        });
    }

    // Active Navigation Highlight
    const currentPath = window.location.pathname;
    document.querySelectorAll(".nav-link").forEach(link => {
        const href = link.getAttribute("href");
        if (href && (currentPath.endsWith(href) || (href !== "/" && currentPath.includes(href)))) {
            link.classList.add("active");
        }
    });

    // Copy Email Helper
    const copyBtns = document.querySelectorAll(".js-copy-email");
    copyBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            navigator.clipboard.writeText("majumdertanmoy510@gmail.com").then(() => {
                const originalText = btn.textContent;
                btn.textContent = "Copied!";
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 2000);
            });
        });
    });
});
