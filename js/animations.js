document.addEventListener("DOMContentLoaded", () => {
  // 1. Barre de progression de lecture & bouton dynamique "Remonter en haut"
  const progressBar = document.getElementById("reading-progress");
  const backToTopBtn = document.getElementById("back-to-top");
  const ringCircle = backToTopBtn ? backToTopBtn.querySelector(".ring-progress") : null;
  const ringCircumference = 2 * Math.PI * 21; // r="21" -> ~131.95

  if (ringCircle) {
    ringCircle.style.strokeDasharray = `${ringCircumference}`;
    ringCircle.style.strokeDashoffset = `${ringCircumference}`;
  }

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    if (progressBar) {
      progressBar.style.width = `${ratio * 100}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 340) backToTopBtn.classList.add("visible");
      else backToTopBtn.classList.remove("visible");

      if (ringCircle) {
        ringCircle.style.strokeDashoffset = `${ringCircumference * (1 - ratio)}`;
      }
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Scroll Reveal (apparition fluide des éléments)
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 3. Compteurs animés (KPIs du Hero)
  const animateCounter = (el) => {
    const target = Number(el.dataset.target) || 0;
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const startTime = performance.now();

    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = prefix + current.toLocaleString("fr-FR") + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  document.querySelectorAll(".stat-number").forEach((el) => counterObserver.observe(el));
});