const atmosphere = {
  reducedMotion: window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches,

  init() {
    if (this.reducedMotion) return;

    this.createAmbientInteraction();
  },

  createAmbientInteraction() {
    const glow = document.querySelector(".world-glow");

    if (!glow) return;

    // Only use gentle pointer movement on devices that support it.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    let frameRequested = false;
    let pointerX = 0;
    let pointerY = 0;

    window.addEventListener("pointermove", (event) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 12;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 12;

      if (frameRequested) return;

      frameRequested = true;

      requestAnimationFrame(() => {
        glow.style.translate = `${pointerX}px ${pointerY}px`;
        frameRequested = false;
      });
    }, { passive: true });
  }
};

atmosphere.init();
    
