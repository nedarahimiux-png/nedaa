const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const revealTargets = document.querySelectorAll(".ab-reveal, [data-signature]");
if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-in"));
}

const parallaxItems = [...document.querySelectorAll("[data-parallax]")];
if (parallaxItems.length && !reduceMotion.matches) {
  let ticking = false;

  const update = () => {
    ticking = false;
    parallaxItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * Number(item.dataset.parallax);
      item.style.translate = `0 ${offset.toFixed(1)}px`;
    });
  };

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }, { passive: true });
  update();
}
