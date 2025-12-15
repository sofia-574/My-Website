// 🌸 New Script.js — Smooth, Modern, Pink-Themed Interactions
// ------------------------------------------------------------
// This script adds smooth highlighting, fade animations,
// and gentle interactive effects for your pink-themed site.

console.log("New pink theme script loaded!");

// 🔹 Smooth Active Navigation Highlight
// Automatically highlights the correct page link
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".navbar a");
    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
});

// 🔹 Fade-In Animation for Page Content
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
    document.body.style.transition = "opacity 0.8s ease";
});

// 🔹 Soft Pink Hover Glow for All Buttons & Links
const addGlow = (elem) => {
    elem.addEventListener("mouseover", () => {
        elem.style.boxShadow = "0 0 15px rgba(255, 140, 180, 0.65)";
    });
    elem.addEventListener("mouseout", () => {
        elem.style.boxShadow = "none";
    });
};

document.querySelectorAll("a, button").forEach(elem => addGlow(elem));
