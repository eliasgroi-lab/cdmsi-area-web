/* ==========================================================================
   CORSO BASE RICERCA IMPIEGO - CDMSI (Ticino)
   File: apps/corso_ricerca_impiego/js/app.js
   Gestisce navigazione libera tra i 4 moduli, quiz con feedback immediato
   e guide rapide (Permessi CH + Agenzie). Zero localStorage (privacy Kiosk).
   ========================================================================== */

(function () {
  const LETTERS = ["A", "B", "C", "D"];

  // Stato della sessione solo in memoria (nessun dato salvato sul PC kiosk)
  const state = {
    activeModuleId: null,
    step: "intro",        // "intro" | "question" | "result"
    questionIndex: 0,
    answered: false,
    moduleScore: 0,
    progress: {}          // { [moduleId]: { completed: true, score: number, total: number } }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getModuleById(id) {
    return CORSO_DATA.modules.find((m) => m.id === id) || null;
  }

  function showView(viewId) {
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === viewId);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     HOME DEL CORSO: HEADER, GRIGLIA 4 MODULI E BARRA AVANZAMENTO
     ======================================================================== */
  function initConfigUI() {
    const { config } = CORSO_DATA;
    const titleEl = document.getElementById("hero-title");
    const subEl = document.getElementById("hero-subtitle");
    const backHomeEl = document.getElementById("btn-back-home");
    const logoEl = document.getElementById("header-logo");

    if (titleEl) titleEl.textContent = config.appTitle;
    if (subEl) subEl.textContent = config.appSubtitle;
    if (backHomeEl) backHomeEl.href = config.homeUrl;
    if (logoEl) logoEl.src = config.logoPath;
  }

  function updateGlobalProgress() {
    const total = CORSO_DATA.modules.length;
    const doneCount = Object.values(state.progress).filter((p) => p.completed).length;

    const pill = document.getElementById("global-progress");
    if (pill) {
      pill.textContent = `${doneCount} / ${total} moduli completati`;
      pill.classList.toggle("all-done", doneCount === total);
    }

    const ctaTitle = document.getElementById("summary-cta-title");
    const ctaDesc = document.getElementById("summary-cta-desc");
    if (ctaTitle && ctaDesc) {
      if (doneCount === total) {
        ctaTitle.textContent = "Complimenti! Hai completato tutti e 4 i moduli";
        ctaDesc.textContent =
          "Apri ora la tua scheda riassuntiva di 1 pagina A4 con i consigli chiave e il QR code per i corsi gratuiti.";
      } else if (doneCount > 0) {
        ctaTitle.textContent = `Hai completato ${doneCount} modulo${doneCount > 1 ? "i" : ""} su ${total}`;
        ctaDesc.textContent =
          "Puoi continuare con gli altri moduli oppure aprire già adesso il riassunto con il QR code dei corsi.";
      }
    }
  }

  function renderModulesGrid() {
    const grid = document.getElementById("modules-grid");
    if (!grid) return;

    grid.innerHTML = CORSO_DATA.modules
      .map((mod) => {
        const rec = state.progress[mod.id];
        const isDone = Boolean(rec && rec.completed);
        const statusHtml = isDone
          ? `<span class="status-tag done">✓ Completato (${rec.score}/${rec.total})</span>`
          : `<span class="status-tag todo">Da fare</span>`;

        const btnLabel = isDone ? "Rifai il modulo" : "Inizia questo modulo →";
        const btnClass = isDone ? "btn btn-outline" : "btn btn-primary";

        return `
          <article class="module-card ${isDone ? "completed" : ""}">
            <div>
              <div class="module-card-top">
                <span class="module-number">${isDone ? "✓" : mod.number}</span>
                <div class="module-meta">
                  <span class="module-duration">⏱ ${escapeHtml(mod.duration)}</span>
                  ${statusHtml}
                </div>
              </div>
              <h3>${escapeHtml(mod.title)}</h3>
              <p>${escapeHtml(mod.summary)}</p>
            </div>
            <div>
              <button type="button" class="${btnClass}" data-start-module="${escapeHtml(mod.id)}">
                ${btnLabel}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-start-module]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startModule(btn.getAttribute("data-start-module"));
      });
    });
  }

  /* ========================================================================
     ESECUZIONE DEL SINGOLO MODULO (INTRO -> DOMANDE -> ESITO)
     ======================================================================== */
  function startModule(moduleId) {
    const mod = getModuleById(moduleId);
    if (!mod) return;

    state.activeModuleId = moduleId;
    state.step = "intro";
    state.questionIndex = 0;
    state.answered = false;
    state.moduleScore = 0;

    showView("view-module");
    renderModuleStage();
  }

  function setModuleHeader(label, percent) {
    const labelEl = document.getElementById("module-step-label");
    const fillEl = document.getElementById("module-progress-fill");
    if (labelEl) labelEl.textContent = label;
    if (fillEl) fillEl.style.width = `${percent}%`;
  }

  function renderModuleStage() {
    const mod = getModuleById(state.activeModuleId);
    const stage = document.getElementById("module-stage");
    if (!mod || !stage) return;

    // STEP 1: INTRODUZIONE BREVE
    if (state.step === "intro") {
      setModuleHeader(`Modulo ${mod.number} – Da sapere prima di iniziare`, 15);
      const pointsHtml = mod.intro.points
        .map((p) => `<li>${escapeHtml(p)}</li>`)
        .join("");

      stage.innerHTML = `
        <div class="stage-kicker">Modulo ${mod.number} di 4 • ${escapeHtml(mod.duration)}</div>
        <h2 class="stage-title">${escapeHtml(mod.intro.headline)}</h2>
        <ul class="intro-points">${pointsHtml}</ul>
        <div class="stage-actions">
          <button type="button" id="btn-start-quiz" class="btn btn-primary btn-lg">
            Inizia le ${mod.questions.length} domande pratiche →
          </button>
        </div>
      `;

      document.getElementById("btn-start-quiz").addEventListener("click", () => {
        state.step = "question";
        state.questionIndex = 0;
        state.answered = false;
        renderModuleStage();
      });
      return;
    }

    // STEP 2: DOMANDA SITUAZIONALE
    if (state.step === "question") {
      const q = mod.questions[state.questionIndex];
      const totalQ = mod.questions.length;
      const pct = Math.round(((state.questionIndex + 1) / (totalQ + 1)) * 100);
      setModuleHeader(`Modulo ${mod.number} – Domanda ${state.questionIndex + 1} di ${totalQ}`, pct);

      const optionsHtml = q.options
        .map(
          (opt, idx) => `
          <button type="button" class="option-btn" data-opt-index="${idx}">
            <span class="option-letter">${LETTERS[idx] || idx + 1}</span>
            <span>${escapeHtml(opt.text)}</span>
          </button>
        `
        )
        .join("");

      stage.innerHTML = `
        <div class="stage-kicker">${escapeHtml(mod.title)} • Domanda ${state.questionIndex + 1} di ${totalQ}</div>
        <div class="scenario-box">
          <span class="scenario-label">Situazione pratica</span>
          <div>${escapeHtml(q.scenario)}</div>
        </div>
        <h2 class="question-text">${escapeHtml(q.question)}</h2>
        <div class="options-list" id="options-list">${optionsHtml}</div>
        <div id="question-feedback-area"></div>
      `;

      stage.querySelectorAll("[data-opt-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          handleAnswer(Number(btn.getAttribute("data-opt-index")));
        });
      });
      return;
    }

    // STEP 3: RISULTATO DEL MODULO
    if (state.step === "result") {
      const totalQ = mod.questions.length;
      setModuleHeader(`Modulo ${mod.number} – Completato!`, 100);

      state.progress[mod.id] = {
        completed: true,
        score: state.moduleScore,
        total: totalQ
      };
      updateGlobalProgress();
      renderModulesGrid();

      const isGood = state.moduleScore >= Math.ceil(totalQ * 0.66);
      const bannerText = isGood
        ? `Ottimo lavoro! Hai risposto bene a ${state.moduleScore} domande su ${totalQ}.`
        : `Hai completato il modulo (${state.moduleScore} risposte corrette su ${totalQ}): rileggi i 3 punti chiave qui sotto.`;

      const takeawaysHtml = mod.takeaways
        .map((t) => `<li>${escapeHtml(t)}</li>`)
        .join("");

      // Trova il prossimo modulo non ancora svolto
      const nextTodo = CORSO_DATA.modules.find(
        (m) => m.id !== mod.id && !(state.progress[m.id] && state.progress[m.id].completed)
      );

      const primaryActionHtml = nextTodo
        ? `<button type="button" id="btn-next-module" class="btn btn-primary btn-lg">Prossimo modulo: ${escapeHtml(nextTodo.shortTitle)} →</button>`
        : `<button type="button" id="btn-go-summary" class="btn btn-primary btn-lg">Apri il riassunto finale e stampa →</button>`;

      stage.innerHTML = `
        <div class="stage-kicker">Modulo ${mod.number} completato</div>
        <h2 class="stage-title">${escapeHtml(mod.title)}</h2>

        <div class="score-banner ${isGood ? "" : "needs-review"}">
          ${escapeHtml(bannerText)}
        </div>

        <div class="takeaways-box">
          <h3>3 cose importanti da ricordare</h3>
          <ul>${takeawaysHtml}</ul>
        </div>

        <div class="tool-hint-box">
          <strong>Consiglio pratico:</strong> ${escapeHtml(mod.homepageToolHint)}<br>
          <span style="font-size:0.92rem;color:#6B6363;">
            Approfondimento in gruppo: <strong>${escapeHtml(mod.atelierSuggested)}</strong>.
          </span>
        </div>

        <div class="stage-actions">
          ${primaryActionHtml}
          <button type="button" id="btn-finish-home" class="btn btn-outline">
            Torna ai 4 moduli
          </button>
          <button type="button" id="btn-retry-module" class="btn btn-secondary">
            Rifai questo modulo
          </button>
        </div>
      `;

      const nextBtn = document.getElementById("btn-next-module");
      if (nextBtn && nextTodo) {
        nextBtn.addEventListener("click", () => startModule(nextTodo.id));
      }

      const summaryBtn = document.getElementById("btn-go-summary");
      if (summaryBtn) {
        summaryBtn.addEventListener("click", openSummaryView);
      }

      document.getElementById("btn-finish-home").addEventListener("click", () => {
        showView("view-home");
      });

      document.getElementById("btn-retry-module").addEventListener("click", () => {
        startModule(mod.id);
      });
    }
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;

    const mod = getModuleById(state.activeModuleId);
    const q = mod.questions[state.questionIndex];
    const chosen = q.options[selectedIndex];
    if (!chosen) return;

    if (chosen.correct) {
      state.moduleScore += 1;
    }

    const buttons = document.querySelectorAll("#options-list .option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const opt = q.options[idx];
      if (opt.correct) {
        btn.classList.add("is-correct");
      } else if (idx === selectedIndex && !opt.correct) {
        btn.classList.add("is-wrong");
      }
    });

    const isLast = state.questionIndex === mod.questions.length - 1;
    const nextLabel = isLast ? "Vedi il risultato del modulo →" : "Prossima domanda →";

    const feedbackArea = document.getElementById("question-feedback-area");
    if (feedbackArea) {
      feedbackArea.innerHTML = `
        <div class="feedback-box ${chosen.correct ? "correct" : "wrong"}">
          <div class="feedback-title">
            ${chosen.correct ? "✓ Risposta corretta!" : "⚠ Attenzione: ecco cosa funziona meglio"}
          </div>
          <div>${escapeHtml(chosen.feedback)}</div>
        </div>
        <div class="stage-actions">
          <button type="button" id="btn-next-question" class="btn btn-primary btn-lg">
            ${nextLabel}
          </button>
        </div>
      `;

      document.getElementById("btn-next-question").addEventListener("click", () => {
        if (isLast) {
          state.step = "result";
        } else {
          state.questionIndex += 1;
          state.answered = false;
        }
        renderModuleStage();
      });
    }
  }

  /* ========================================================================
     GUIDE RAPIDE (PERMESSI DI LAVORO CH + AGENZIE DI COLLOCAMENTO)
     ======================================================================== */
  function renderPermitsView() {
    const container = document.getElementById("permits-content");
    if (!container) return;

    const p = CORSO_DATA.permits;
    const cardsHtml = p.items
      .map(
        (item) => `
        <article class="permit-card">
          <div class="permit-header">
            <span class="permit-code">${escapeHtml(item.code)}</span>
            <h3>${escapeHtml(item.name)}</h3>
          </div>
          <p><strong>Cos'è:</strong> ${escapeHtml(item.who)}</p>
          <p><strong>Per lavorare:</strong> ${escapeHtml(item.work)}</p>
        </article>
      `
      )
      .join("");

    container.innerHTML = `
      <h2>${escapeHtml(p.title)}</h2>
      <p class="info-lead">${escapeHtml(p.intro)}</p>
      <div class="tip-callout">${escapeHtml(p.tipCv)}</div>
      <div class="permits-list">${cardsHtml}</div>
      <p class="disclaimer-note">${escapeHtml(p.disclaimer)}</p>
    `;
  }

  function renderAgenzieView() {
    const container = document.getElementById("agenzie-content");
    if (!container) return;

    const a = CORSO_DATA.agenzie;
    const pdfPath = CORSO_DATA.config.agenziePdfPath;
    const tipsHtml = a.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("");

    container.innerHTML = `
      <h2>${escapeHtml(a.title)}</h2>
      <p class="info-lead">${escapeHtml(a.description)}</p>
      <ul class="intro-points">${tipsHtml}</ul>
      <div class="pdf-cta-box">
        <strong>Elenco completo delle agenzie di collocamento privato in Ticino</strong>
        <p style="margin:0;color:#6B6363;font-size:0.94rem;">
          Il documento PDF si apre in una nuova scheda: puoi consultarlo a schermo oppure stamparlo.
        </p>
        <a href="${escapeHtml(pdfPath)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
          📄 ${escapeHtml(a.buttonLabel)}
        </a>
      </div>
    `;
  }

  /* ========================================================================
     VISTA RIASSUNTO FINALE & EVENTI GLOBALI
     ======================================================================== */
  function openSummaryView() {
    CORSO_EXPORT.renderSummary(state.progress);
    showView("view-summary");
  }

  function bindEvents() {
    document.getElementById("btn-open-summary").addEventListener("click", openSummaryView);

    document.getElementById("btn-open-permits").addEventListener("click", () => {
      showView("view-permits");
    });

    document.getElementById("btn-open-agenzie").addEventListener("click", () => {
      showView("view-agenzie");
    });

    document.getElementById("btn-module-back").addEventListener("click", () => {
      showView("view-home");
    });

    document.getElementById("btn-summary-back").addEventListener("click", () => {
      showView("view-home");
    });

    document.querySelectorAll(".btn-back-to-course").forEach((btn) => {
      btn.addEventListener("click", () => showView("view-home"));
    });

    document.getElementById("btn-copy-summary").addEventListener("click", () => {
      CORSO_EXPORT.copySummaryToClipboard(state.progress);
    });

    document.getElementById("btn-print-summary").addEventListener("click", () => {
      CORSO_EXPORT.printSummary();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initConfigUI();
    renderModulesGrid();
    renderPermitsView();
    renderAgenzieView();
    updateGlobalProgress();
    bindEvents();
  });
})();