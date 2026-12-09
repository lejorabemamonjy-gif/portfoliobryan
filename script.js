/* ==========================================================
   Petit JavaScript du portfolio : 3 fonctions
   1. Bouton clair / sombre
   2. Apparition des éléments au défilement
   3. Point actif du menu latéral
   ========================================================== */

/* 1. Bouton clair / sombre */
const bouton = document.getElementById("theme-toggle");

bouton.addEventListener("click", function () {
    const actuel = document.documentElement.dataset.theme;
    const nouveau = actuel === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nouveau;
    try {
        localStorage.setItem("theme", nouveau); // on retient le choix
    } catch (e) {
        /* stockage indisponible : ce n'est pas grave */
    }
});

/* 2. Apparition au défilement (désactivée si l'utilisateur préfère moins d'animations) */
const moinsAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !moinsAnimations) {
    const elements = document.querySelectorAll(
        ".hero-text > *, .hero-side > *, section > *, .row, .plain li"
    );

    const observateur = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.12 });

    elements.forEach(function (el, i) {
        el.classList.add("reveal");
        el.style.transitionDelay = (i % 4) * 80 + "ms"; // léger décalage
        observateur.observe(el);
    });
}

/* 3. Point actif du menu latéral */
const liens = document.querySelectorAll(".dots a");
const sections = document.querySelectorAll("main section, main header");

if ("IntersectionObserver" in window) {
    const suivi = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
                liens.forEach(function (lien) {
                    lien.classList.toggle("active", lien.getAttribute("href") === "#" + entree.target.id);
                });
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    sections.forEach(function (sec) { suivi.observe(sec); });
}
