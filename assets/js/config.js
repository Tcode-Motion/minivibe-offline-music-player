/**
 * MiniVibe Official Website Configuration & Metadata (Single Source of Truth)
 */
const MINIVIBE_CONFIG = {
    appName: "MiniVibe: Offline Music Player",
    brandName: "MiniVibe",
    packageName: "com.minivibe.music",
    version: "1.0.1",
    versionName: "v1.0.1 (Stable Release)",
    minSdk: "24",
    minAndroidVersion: "Android 7.0 (Nougat) or higher",
    targetSdk: "35",
    targetAndroidVersion: "Android 15 (Vanilla Ice Cream)",
    developer: "Tanmoy Majumder",
    contactEmail: "majumdertanmoy510@gmail.com",
    githubRepoUrl: "https://github.com/Tcode-Motion/minivibe-offline-music-player",
    githubReleasesUrl: "https://github.com/Tcode-Motion/minivibe-offline-music-player/releases",
    websiteRepoUrl: "https://github.com/Tcode-Motion/minivibe-offline-music-player",
    playStoreUrl: "NOT_YET_PUBLISHED", // Set to actual Play Store URL when live
    baseUrl: "https://tcode-motion.github.io/minivibe-offline-music-player",
    adMobPublisherId: "pub-6497553076878553"
};

// Auto-inject dynamic config elements across pages
document.addEventListener("DOMContentLoaded", () => {
    // Current year in footer
    document.querySelectorAll(".js-year").forEach(el => {
        el.textContent = new Date().getFullYear();
    });

    // Version numbers
    document.querySelectorAll(".js-app-version").forEach(el => {
        el.textContent = MINIVIBE_CONFIG.version;
    });

    // Developer contact email
    document.querySelectorAll(".js-contact-email").forEach(el => {
        if (el.tagName === "A") {
            el.href = `mailto:${MINIVIBE_CONFIG.contactEmail}`;
        }
        el.textContent = MINIVIBE_CONFIG.contactEmail;
    });

    // Play Store Links / Buttons
    document.querySelectorAll(".js-playstore-btn").forEach(el => {
        if (MINIVIBE_CONFIG.playStoreUrl === "NOT_YET_PUBLISHED") {
            el.addEventListener("click", (e) => {
                e.preventDefault();
                alert("MiniVibe Music is currently pending Google Play review! You can download the official signed APK/AAB directly from our Releases page.");
                window.location.href = (window.location.pathname.includes("/website/") || window.location.pathname.endsWith("/website")) ? "releases/" : "../releases/";
            });
        } else {
            el.href = MINIVIBE_CONFIG.playStoreUrl;
        }
    });

    // GitHub Release Links
    document.querySelectorAll(".js-github-releases-link").forEach(el => {
        el.href = MINIVIBE_CONFIG.githubReleasesUrl;
    });

    // GitHub Repo Links
    document.querySelectorAll(".js-github-repo-link").forEach(el => {
        el.href = MINIVIBE_CONFIG.githubRepoUrl;
    });
});
