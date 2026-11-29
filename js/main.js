// Souya — The Jade Pavilion
// Small, dependency-free interactions.

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Gentle pointer parallax on the moon and distant scenery.
// Disabled on touch-first devices and for reduced-motion preferences.
const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (motionAllowed && finePointer) {
  const hero = document.querySelector(".hero");
  const moon = document.querySelector(".moon");
  const backMountain = document.querySelector(".mountain-back");

  hero?.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    if (moon) moon.style.transform = `translate(${x * 12}px, ${y * 8}px)`;
    if (backMountain) backMountain.style.transform =
      `translate(${x * -9}px, ${-70 + y * -5}px) scale(1.03)`;
  });

  hero?.addEventListener("pointerleave", () => {
    if (moon) moon.style.transform = "";
    if (backMountain) backMountain.style.transform = "";
  });
                                             }
  
