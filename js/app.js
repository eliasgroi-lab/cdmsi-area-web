// =========================================================================
// LOGICA PRINCIPALE - AREA WEB CDMSI
// =========================================================================

document.addEventListener("DOMContentLoaded", () => {
  if (typeof CDMSI_DATA === "undefined") {
    console.error("Errore: js/data.js non trovato o non caricato.");
    return;
  }

  renderTools();
  renderCategories();
  renderPcHelp();
  renderChecklist();
  setupFontToggle();
  setupModals();
  setupEmailGenerator();
  setupCopyButtons();
});

// -------------------------------------------------------------------------
// 1. RENDERING STRUMENTI IN EVIDENZA
// -------------------------------------------------------------------------
function renderTools() {
  const container = document.getElementById("tools-grid");
  if (!container) return;

  container.innerHTML = "";

  CDMSI_DATA.tools.forEach((tool) => {
    if (tool.hidden) return;
    const isLink = tool.type === "link";
    const card = document.createElement(isLink ? "a" : "button");
    card.className = "tool-card";

    if (isLink) {
      card.href = tool.url;
      if (tool.newTab) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }
    } else {
      card.type = "button";
      card.setAttribute("data-open-modal", tool.modalTarget);
    }

    card.innerHTML = `
      <div>
        <div class="tool-card-top">
          <span class="tool-icon" aria-hidden="true">${tool.icon}</span>
          <span class="tool-badge">${tool.badge}</span>
        </div>
        <h3>${tool.title}</h3>
        <p>${tool.desc}</p>
      </div>
      <span class="tool-cta">Apri strumento &rarr;</span>
    `;

    container.appendChild(card);
  });
}

// -------------------------------------------------------------------------
// 2. RENDERING CATEGORIE E LINK UTILI
// -------------------------------------------------------------------------
function renderCategories() {
  const container = document.getElementById("categories-container");
  if (!container) return;

  container.innerHTML = "";

  CDMSI_DATA.categories.forEach((cat) => {
    const block = document.createElement("div");
    block.className = "category-block";

    const linksHtml = cat.links
      .map(
        (link) => `
        <a href="${link.url}" class="link-card" target="_blank" rel="noopener noreferrer">
          <span class="link-icon" aria-hidden="true">${link.icon}</span>
          <div class="link-info">
            <h4>${link.title}</h4>
            <p>${link.desc}</p>
          </div>
        </a>
      `
      )
      .join("");

    block.innerHTML = `
      <h3 class="category-title">
        <span aria-hidden="true">${cat.icon}</span>
        <span>${cat.title}</span>
      </h3>
      <div class="links-grid">
        ${linksHtml}
      </div>
    `;

    container.appendChild(block);
  });
}

// -------------------------------------------------------------------------
// 3. RENDERING GUIDE "PRONTO SOCCORSO PC"
// -------------------------------------------------------------------------
function renderPcHelp() {
  const container = document.getElementById("pc-help-list");
  if (!container) return;

  container.innerHTML = "";

  CDMSI_DATA.pcHelp.forEach((guide) => {
    const card = document.createElement("article");
    card.className = "help-card";

    const stepsHtml = guide.steps.map((step) => `<li>${step}</li>`).join("");

    card.innerHTML = `
      <h3>${guide.title}</h3>
      <ol>${stepsHtml}</ol>
    `;

    container.appendChild(card);
  });
}

// -------------------------------------------------------------------------
// 4. RENDERING E LOGICA CHECK-LIST FINALE
// -------------------------------------------------------------------------
function renderChecklist() {
  const list = document.getElementById("checklist-items");
  const doneBox = document.getElementById("checklist-done");
  if (!list || !doneBox) return;

  list.innerHTML = "";

  CDMSI_DATA.checklist.forEach((text, index) => {
    const li = document.createElement("li");
    li.className = "checklist-item";

    li.innerHTML = `
      <label for="check-${index}">
        <input type="checkbox" id="check-${index}">
        <span>${text}</span>
      </label>
    `;

    list.appendChild(li);
  });

  const checkboxes = list.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      const allChecked = Array.from(checkboxes).every((item) => item.checked);
      doneBox.classList.toggle("hidden", !allChecked);
    });
  });
}

// -------------------------------------------------------------------------
// 5. ACCESSIBILITÀ: PULSANTE TESTO GRANDE (A+)
// -------------------------------------------------------------------------
function setupFontToggle() {
  const btn = document.getElementById("btn-font-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const isLarge = document.documentElement.classList.toggle("large-text");
    btn.setAttribute("aria-pressed", String(isLarge));
    btn.innerHTML = isLarge
      ? '<span aria-hidden="true">🔍</span> Testo normale (A-)'
      : '<span aria-hidden="true">🔍</span> Testo grande (A+)';
  });
}

// -------------------------------------------------------------------------
// 6. GESTIONE MODALI (APERTURA, CHIUSURA, TASTO ESC)
// -------------------------------------------------------------------------
function setupModals() {
  // Delega eventi per gestire anche le card generate dinamicamente
  document.addEventListener("click", (event) => {
    const openTrigger = event.target.closest("[data-open-modal]");
    if (openTrigger) {
      const modalId = openTrigger.getAttribute("data-open-modal");
      openModal(modalId);
      return;
    }

    const closeTrigger = event.target.closest("[data-close-modal]");
    if (closeTrigger) {
      const modal = closeTrigger.closest(".modal");
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const openModalEl = document.querySelector(".modal:not(.hidden)");
      if (openModalEl) closeModal(openModalEl);
    }
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  // Sposta il focus sul pulsante di chiusura per accessibilità
  const closeBtn = modal.querySelector(".btn-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// -------------------------------------------------------------------------
// 7. GENERATORE EMAIL DI CANDIDATURA
// -------------------------------------------------------------------------
function setupEmailGenerator() {
  const typeEl = document.getElementById("email-type");
  const nameEl = document.getElementById("email-name");
  const roleEl = document.getElementById("email-role");
  const companyEl = document.getElementById("email-company");
  const phoneEl = document.getElementById("email-phone");
  const subjectOut = document.getElementById("output-subject");
  const bodyOut = document.getElementById("output-body");
  const resetBtn = document.getElementById("btn-reset-email");

  if (!typeEl || !subjectOut || !bodyOut) return;

  function updateEmailPreview() {
    const type = typeEl.value;
    const name = nameEl.value.trim() || "[Il tuo Nome e Cognome]";
    const role = roleEl.value.trim() || "[Ruolo / Professione]";
    const companyRaw = companyEl.value.trim();
    const companySalutation = companyRaw
      ? `Spettabile ${companyRaw},`
      : "Gentili Signore, Egregi Signori,";
    const phone = phoneEl.value.trim();
    const phoneLine = phone ? `\nTel. ${phone}` : "";

    let subject = "";
    let body = "";

    if (type === "annuncio") {
      subject = `Candidatura per il posto di ${role} – ${name}`;
      body = `${companySalutation}

con la presente desidero sottoporre la mia candidatura per il posto vacante di ${role}.

In allegato trova il mio Curriculum Vitae${
        companyRaw ? ` e la documentazione completa per ${companyRaw}` : " e la relativa documentazione"
      }.

Resto volentieri a disposizione per un colloquio conoscitivo e ringrazio sin d'ora per l'attenzione.

Cordiali saluti,
${name}${phoneLine}`;
    } else if (type === "spontanea") {
      subject = `Candidatura spontanea – ${role} – ${name}`;
      body = `${companySalutation}

mi permetto di contattarvi per sottoporre la mia candidatura spontanea come ${role}.

Seguo con interesse la vostra attività e sarei lieto/a di mettere a disposizione le mie competenze qualora si presentasse un'opportunità nel vostro team. In allegato trova il mio Curriculum Vitae.

Resto volentieri a disposizione per un eventuale colloquio conoscitivo e vi ringrazio per l'attenzione.

Cordiali saluti,
${name}${phoneLine}`;
    } else {
      subject = `Richiesta posto di apprendistato / tirocinio d'orientamento – ${role} – ${name}`;
      body = `${companySalutation}

mi chiamo ${name} e sono molto interessato/a alla professione di ${role}.

Con la presente desidero candidarmi per un posto di apprendistato (o per un breve tirocinio d'orientamento) presso la vostra azienda. In allegato trova il mio dossier di candidatura completo.

Resto volentieri a disposizione per un colloquio conoscitivo e vi ringrazio molto per l'attenzione.

Cordiali saluti,
${name}${phoneLine}`;
    }

    subjectOut.value = subject;
    bodyOut.value = body;
  }

  [typeEl, nameEl, roleEl, companyEl, phoneEl].forEach((el) => {
    el.addEventListener("input", updateEmailPreview);
    el.addEventListener("change", updateEmailPreview);
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      document.getElementById("email-form").reset();
      updateEmailPreview();
    });
  }

  // Genera l'anteprima iniziale
  updateEmailPreview();
}

// -------------------------------------------------------------------------
// 8. COPIA NEGLI APPUNTI CON FEEDBACK VISIVO (COMPATIBILE ANCHE IN LOCALE)
// -------------------------------------------------------------------------
function setupCopyButtons() {
  const buttons = document.querySelectorAll("[data-copy-target]");

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const textToCopy = targetEl.value;
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(textToCopy);
          copied = true;
        } catch (err) {
          copied = fallbackCopy(targetEl);
        }
      } else {
        copied = fallbackCopy(targetEl);
      }

      if (copied) {
        showCopyFeedback(btn);
      }
    });
  });
}

function fallbackCopy(element) {
  try {
    element.focus();
    element.select();
    return document.execCommand("copy");
  } catch (err) {
    return false;
  }
}

function showCopyFeedback(btn) {
  const originalHtml = btn.innerHTML;
  btn.classList.add("btn-success");
  btn.innerHTML = "✅ Copiato!";

  setTimeout(() => {
    btn.classList.remove("btn-success");
    btn.innerHTML = originalHtml;
  }, 2400);
}
