// ============================================================
//  init_dash.js — SwiftShare Dashboard Interactivity
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    // ── 1. FLOATING HEADER: add .scrolled class on scroll ──
    const header = document.getElementById("mainHeader");
    if (header) {
        window.addEventListener("scroll", function () {
            header.classList.toggle("scrolled", window.scrollY > 40);
        });
    }


    // ── 2. CURSOR GLOW: follows mouse ──
    const cursorGlow = document.getElementById("cursorGlow");
    if (cursorGlow) {
        document.addEventListener("mousemove", function (e) {
            cursorGlow.style.left = e.clientX + "px";
            cursorGlow.style.top  = e.clientY + "px";
        });
    }


    // ── 3. CARD SPOTLIGHT: radial highlight tracks mouse inside cards ──
    document.querySelectorAll(".mode-card").forEach(function (card) {
        card.addEventListener("mousemove", function (e) {
            const rect = card.getBoundingClientRect();
            const x = (((e.clientX - rect.left) / rect.width)  * 100).toFixed(1);
            const y = (((e.clientY - rect.top)  / rect.height) * 100).toFixed(1);
            card.style.setProperty("--mx", x + "%");
            card.style.setProperty("--my", y + "%");
        });
    });


    // ── 4. SCROLL REVEAL: fade-up elements as they enter viewport ──
    const revealEls = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
            if (entry.isIntersecting) {
                // small stagger for sibling reveals
                setTimeout(function () {
                    entry.target.classList.add("visible");
                }, i * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(function (el) {
        revealObserver.observe(el);
    });


    // ── 5. BUTTON NAVIGATION ──

    // Online Share → index.html
    const onlineBtn = document.getElementById("onlineBtn");
    if (onlineBtn) {
        onlineBtn.addEventListener("click", function () {
            window.location.href = "index.html";
        });
    }

    // Offline / QR Share → qrindex.html
    const offlineBtn = document.getElementById("offlineBtn");
    if (offlineBtn) {
        offlineBtn.addEventListener("click", function () {
            window.location.href = "qrindex.html";
        });
    }


    // ── 6. SMOOTH SCROLL for nav anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

});