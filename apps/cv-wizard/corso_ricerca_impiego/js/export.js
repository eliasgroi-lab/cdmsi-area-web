/* ==========================================================================
   CORSO BASE RICERCA IMPIEGO - CDMSI (Ticino)
   File: apps/corso_ricerca_impiego/js/export.js
   Gestisce: scheda riassuntiva, QR code Eventbrite, copia testo e stampa A4.
   ========================================================================== */

const CORSO_EXPORT = (function () {
  let qrRendered = false;

  function formatTodayIT() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    return `${day}.${month}.${year}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderQrCode(url) {
    const container = document.getElementById("eventbrite-qrcode");
    const linkEl = document.getElementById("summary-eventbrite-link");
    if (!container || !linkEl) return;

    linkEl.href = url;
    linkEl.textContent = url.replace(/^https?:\/\//, "");

    if (qrRendered) return;
    container.innerHTML = "";

    if (typeof QRCode !== "undefined") {
      new QRCode(container, {
        text: url,
        width: 128,
        height: 128,
        colorDark: "#332929",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.M
      });
      qrRendered = true;
    } else {
      container.innerHTML =
        '<span style="font-size:0.82rem;color:#6B6363;padding:8px;">QR non disponibile offline.<br>Usa il link qui sotto.</span>';
    }
  }

  function renderSummary(progressMap) {
    const { config, modules } = CORSO_DATA;

    const dateEl = document.getElementById("summary-date");
    const statusGrid = document.getElementById("summary-modules-status");
    const takeawaysEl = document.getElementById("summary-takeaways");
    const atelierBox = document.getElementById("summary-atelier-box");
    const sportelloBox = document.getElementById("summary-sportello-box");

    if (dateEl) {
      dateEl.textContent = `Data: ${formatTodayIT()}`;
    }

    // 1. Stato dei 4 moduli
    const toReview = [];
    const completedModules = [];

    if (statusGrid) {
      statusGrid.innerHTML = modules
        .map((mod) => {
          const rec = progressMap[mod.id];
          let cssClass = "summary-status-item";
          let statusText = "Non ancora svolto";

          if (rec && rec.completed) {
            completedModules.push(mod);
            if (rec.score === rec.total) {
              cssClass += " done-good";
              statusText = `Completato (${rec.score}/${rec.total})`;
            } else {
              cssClass += " done-review";
              statusText = `Completato (${rec.score}/${rec.total}) – da rinforzare`;
              toReview.push(mod);
            }
          }

          return `
            <div class="${cssClass}">
              <div class="summary-status-title">${escapeHtml(mod.shortTitle)}</div>
              <div>${escapeHtml(statusText)}</div>
            </div>
          `;
        })
        .join("");
    }

    // 2. Regole chiave da ricordare (tutti e 4 i moduli in griglia 2x2 per 1 pagina A4 completa)
    if (takeawaysEl) {
      takeawaysEl.innerHTML = modules
        .map((mod) => {
          const itemsHtml = mod.takeaways
            .map((t) => `<li>${escapeHtml(t)}</li>`)
            .join("");
          return `
            <div class="takeaway-group">
              <h4>${escapeHtml(mod.shortTitle)}</h4>
              <ul>${itemsHtml}</ul>
            </div>
          `;
        })
        .join("");
    }

    // 3. Suggerimenti personalizzati per gli atelier su Eventbrite
    if (atelierBox) {
      if (toReview.length > 0) {
        const listHtml = toReview
          .map((m) => `<li><strong>${escapeHtml(m.atelierSuggested)}</strong></li>`)
          .join("");
        atelierBox.innerHTML = `
          <strong>Atelier gratuiti consigliati per te (su Eventbrite):</strong>
          <ul>${listHtml}</ul>
          <p style="margin:6px 0 0 0;font-size:0.86rem;">
            Puoi scoprire anche gli altri atelier pratici (LinkedIn, IA per la ricerca d'impiego e preparazione al colloquio) inquadrando il QR code.
          </p>
        `;
      } else {
        const defaultList = modules
          .map((m) => `<li>${escapeHtml(m.atelierSuggested)}</li>`)
          .join("");
        const introMsg =
          completedModules.length > 0
            ? "Ottimo risultato! Per fare pratica in gruppo, scopri i nostri atelier gratuiti:"
            : "Per approfondire questi temi in gruppo, scopri i nostri atelier gratuiti su Eventbrite:";
        atelierBox.innerHTML = `
          <strong>${escapeHtml(introMsg)}</strong>
          <ul>
            ${defaultList}
            <li>Atelier su LinkedIn e strumenti digitali per cercare lavoro</li>
          </ul>
        `;
      }
    }

    // 4. Sportello Trovare lavoro + orari
    if (sportelloBox) {
      const hoursHtml = config.sportello.orari
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join("");
      sportelloBox.innerHTML = `
        <strong>${escapeHtml(config.sportello.titolo)}</strong>
        <div>${escapeHtml(config.sportello.descrizione)}</div>
        <ul class="sportello-hours">${hoursHtml}</ul>
      `;
    }

    // 5. QR code Eventbrite
    renderQrCode(config.eventbriteUrl);
  }

  function buildPlainTextSummary(progressMap) {
    const { config, modules } = CORSO_DATA;
    const lines = [
      "PROMEMORIA: CERCARE LAVORO IN TICINO (Città dei mestieri)",
      `Data: ${formatTodayIT()}`,
      "========================================================",
      ""
    ];

    modules.forEach((mod) => {
      const rec = progressMap[mod.id];
      const status = rec && rec.completed
        ? `Completato (${rec.score}/${rec.total})`
        : "Non ancora svolto";
      lines.push(`${mod.title.toUpperCase()} [${status}]`);
      mod.takeaways.forEach((t) => lines.push(`- ${t}`));
      lines.push("");
    });

    lines.push("PROSSIMI PASSI:");
    lines.push(`- Corsi e atelier gratuiti (Eventbrite): ${config.eventbriteUrl}`);
    lines.push(`- ${config.sportello.titolo}: ${config.sportello.descrizione}`);
    config.sportello.orari.forEach((h) => lines.push(`  * ${h}`));

    return lines.join("\n");
  }

  function showCopyFeedback(message) {
    const el = document.getElementById("copy-feedback");
    if (!el) return;
    el.textContent = message;
    el.classList.add("visible");
    window.clearTimeout(el._hideTimer);
    el._hideTimer = window.setTimeout(() => {
      el.classList.remove("visible");
    }, 4000);
  }

  function copySummaryToClipboard(progressMap) {
    const text = buildPlainTextSummary(progressMap);

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showCopyFeedback("Riassunto copiato negli appunti! Ora puoi incollarlo dove preferisci."))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showCopyFeedback("Riassunto copiato negli appunti! Ora puoi incollarlo dove preferisci.");
    } catch (e) {
      showCopyFeedback("Copia automatica non disponibile su questo browser. Usa il pulsante Stampa / Salva PDF.");
    }
    document.body.removeChild(ta);
  }

  function printSummary() {
    window.print();
  }

  return {
    renderSummary,
    copySummaryToClipboard,
    printSummary
  };
})();