document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("actors-grid");
  const filterBtns = document.querySelectorAll("#actors-filters .filter-btn");
  const modal = document.getElementById("actor-modal");
  const modalClose = document.getElementById("modal-close");

  if (!grid) return;

  let lastFocusedEl = null;

  const renderActors = (category = "all") => {
    const filtered = category === "all"
      ? SITE_DATA.actors
      : SITE_DATA.actors.filter((a) => a.category === category);

    grid.innerHTML = filtered.map((actor) => `
      <article class="actor-card ${actor.category === "non-humain" ? "actor-card-nonhuman" : ""}" data-id="${actor.id}" tabindex="0" role="button" aria-label="Voir les détails de ${actor.name}">
        <span class="actor-tag">${actor.categoryLabel}</span>
        <h3>${actor.name}</h3>
        <p class="actor-role">${actor.role}</p>
        <div class="actor-stance">${actor.stance} →</div>
      </article>
    `).join("");

    grid.querySelectorAll(".actor-card").forEach((card) => {
      card.addEventListener("click", () => openActorModal(card.dataset.id, card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openActorModal(card.dataset.id, card);
        }
      });
    });
  };

  const openActorModal = (id, triggerEl = null) => {
    const actor = SITE_DATA.actors.find((a) => a.id === id);
    if (!actor || !modal) return;

    lastFocusedEl = triggerEl || document.activeElement;

    document.getElementById("modal-actor-cat").textContent = actor.categoryLabel;
    document.getElementById("modal-actor-name").textContent = actor.name;
    document.getElementById("modal-actor-role").textContent = actor.role;
    document.getElementById("modal-actor-stance").textContent = actor.stance;
    document.getElementById("modal-actor-details").textContent = actor.details;

    const metaEl = document.getElementById("modal-actor-meta");
    if (metaEl) {
      const blocks = [
        actor.interests ? { label: "Intérêts défendus", val: actor.interests } : null,
        actor.resources ? { label: "Ressources pour peser", val: actor.resources } : null,
        actor.allies ? { label: "Alliés / Articulations", val: actor.allies } : null
      ].filter(Boolean);

      metaEl.innerHTML = blocks.map((b) => `
        <div class="modal-meta-item">
          <strong>${b.label}</strong>
          <span>${b.val}</span>
        </div>
      `).join("");
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    if (modalClose) modalClose.focus();
  };

  const closeActorModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderActors(btn.dataset.category);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeActorModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeActorModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeActorModal();
    }
  });

  renderActors();
});