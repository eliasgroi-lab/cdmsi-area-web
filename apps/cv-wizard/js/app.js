/* ==========================================================================
   CV WIZARD - CDMSI (Città dei Mestieri della Svizzera italiana)
   Modulo: js/app.js
   Gestisce lo stato in memoria (zero localStorage per Windows Kiosk),
   il popolamento dei selettori da CV_DATA, la navigazione a 5 step,
   le liste dinamiche e l'anteprima A4 in tempo reale.
   ========================================================================== */

let currentStep = 1;
const TOTAL_STEPS = 5;

const PERSONAL_FIELD_IDS = [
  "nome", "cognome", "ruolo", "telefono", "email",
  "indirizzo", "localita", "nazionalita", "permesso",
  "patente", "linkedin", "tempo_libero"
];

let state = cloneData(CV_DATA.INITIAL_STATE);

// =========================================================================
// UTILITY DI BASE
// =========================================================================
function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

function setExportFeedback(message, type) {
  const box = document.getElementById("export-feedback");
  if (!box) return;
  box.className = "export-feedback";
  if (!message) {
    box.textContent = "";
    return;
  }
  box.textContent = message;
  box.classList.add(type === "warning" ? "is-warning" : "is-success");
}

// =========================================================================
// INIZIALIZZAZIONE INTERFACCIA DA CV_DATA
// =========================================================================
function populateStaticControls() {
  // Select Permessi di lavoro
  const permessoEl = document.getElementById("permesso");
  if (permessoEl) {
    permessoEl.innerHTML =
      `<option value="">-- Seleziona (opzionale) --</option>` +
      CV_DATA.PERMESSI.map(p => `<option value="${escapeAttr(p)}">${escapeHtml(p)}</option>`).join("");
  }

  // Select Patenti
  const patenteEl = document.getElementById("patente");
  if (patenteEl) {
    patenteEl.innerHTML =
      `<option value="">-- Nessuna indicazione --</option>` +
      CV_DATA.PATENTI.map(p => `<option value="${escapeAttr(p)}">${escapeHtml(p)}</option>`).join("");
  }

  // Select Settori lavorativi
  const sectorEl = document.getElementById("sector-select");
  if (sectorEl) {
    sectorEl.innerHTML = CV_DATA.SECTORS
      .map(s => `<option value="${escapeAttr(s.id)}">${escapeHtml(s.label)}</option>`)
      .join("");
  }

  // Datalist lingue comuni
  const langsDatalist = document.getElementById("common-langs");
  if (langsDatalist) {
    langsDatalist.innerHTML = CV_DATA.COMMON_LANGUAGES
      .map(l => `<option value="${escapeAttr(l)}"></option>`)
      .join("");
  }

  // Suggerimenti rapidi Tempo Libero
  const hobbyBox = document.getElementById("hobby-chips");
  if (hobbyBox) {
    hobbyBox.innerHTML = CV_DATA.HOBBY_SUGGESTIONS
      .map(h => `
        <button type="button" class="chip-btn" data-hobby="${escapeAttr(h.text)}" onclick="appendHobby(this.dataset.hobby)">
          + ${escapeHtml(h.label)}
        </button>
      `).join("");
  }

  // Supporto tasto Invio per aggiungere una competenza personalizzata
  const customSkillInput = document.getElementById("custom-skill");
  if (customSkillInput) {
    customSkillInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        addCustomSkill();
      }
    });
  }
}

function renderAllDynamicSections() {
  renderExperiences();
  renderEducations();
  renderSectorChips();
  renderSelectedSkills();
  renderLanguages();
  updateCV();
}

function initApp() {
  populateStaticControls();
  renderAllDynamicSections();
  goToStep(1, false);
}

// =========================================================================
// NAVIGAZIONE WIZARD A 5 STEP
// =========================================================================
function goToStep(step, shouldScroll = true) {
  currentStep = step;
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const stepEl = document.getElementById("step-" + i);
    const pillEl = document.getElementById("pill-" + i);
    if (stepEl) stepEl.classList.toggle("active", i === step);
    if (pillEl) pillEl.classList.toggle("active", i === step);
  }

  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const indicator = document.getElementById("step-indicator");

  if (prevBtn) prevBtn.style.visibility = step === 1 ? "hidden" : "visible";
  if (nextBtn) nextBtn.style.visibility = step === TOTAL_STEPS ? "hidden" : "visible";
  if (indicator) indicator.textContent = `Passo ${step} di ${TOTAL_STEPS}`;

  if (shouldScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function changeStep(delta) {
  const next = currentStep + delta;
  if (next >= 1 && next <= TOTAL_STEPS) {
    goToStep(next);
  }
}

// =========================================================================
// STEP 2: ESPERIENZE LAVORATIVE
// =========================================================================
function buildMonthOptions(selected) {
  return CV_DATA.MONTHS
    .map(m => `<option value="${escapeAttr(m)}" ${m === selected ? "selected" : ""}>${m || "-- Mese --"}</option>`)
    .join("");
}

function renderExperiences() {
  const container = document.getElementById("exp-list");
  if (!container) return;

  container.innerHTML = state.experiences.map((exp, idx) => `
    <div class="item-card">
      <div class="item-card-header">
        <span class="item-card-title">Esperienza Lavorativa #${idx + 1}</span>
        ${state.experiences.length > 1
          ? `<button type="button" class="btn-remove" onclick="removeExperience(${idx})">Rimuovi</button>`
          : ""}
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Inizio (Mese e Anno)</label>
          <div class="date-row">
            <select onchange="updateExp(${idx}, 'meseInizio', this.value)">
              ${buildMonthOptions(exp.meseInizio)}
            </select>
            <input type="text" class="year-input" placeholder="Anno (es. 2021)" autocomplete="off"
              value="${escapeAttr(exp.annoInizio)}"
              oninput="updateExp(${idx}, 'annoInizio', this.value)">
          </div>
        </div>
        <div class="form-group">
          <label>Fine (o spunta "Corrente")</label>
          <div class="date-row">
            <select onchange="updateExp(${idx}, 'meseFine', this.value)" ${exp.inCorso ? "disabled" : ""}>
              ${buildMonthOptions(exp.meseFine)}
            </select>
            <input type="text" class="year-input-sm" placeholder="Anno" autocomplete="off"
              value="${escapeAttr(exp.annoFine)}"
              oninput="updateExp(${idx}, 'annoFine', this.value)" ${exp.inCorso ? "disabled" : ""}>
            <label class="inline-check">
              <input type="checkbox" ${exp.inCorso ? "checked" : ""} onchange="updateExp(${idx}, 'inCorso', this.checked)">
              Corrente
            </label>
          </div>
        </div>
        <div class="form-group">
          <label>Ruolo / Mansione svolta</label>
          <input type="text" placeholder="Es. Responsabile ufficio / Magazziniere" autocomplete="off"
            value="${escapeAttr(exp.ruolo)}"
            oninput="updateExp(${idx}, 'ruolo', this.value)">
        </div>
        <div class="form-group">
          <label>Azienda e Località</label>
          <input type="text" placeholder="Es. Rossi SA, Bellinzona" autocomplete="off"
            value="${escapeAttr(exp.azienda)}"
            oninput="updateExp(${idx}, 'azienda', this.value)">
        </div>
        <div class="form-group full no-margin">
          <label>Principali mansioni svolte <span class="opt">(punta sulla brevità: 3-5 aspetti chiave)</span></label>
          <textarea placeholder="Es. Gestione ordini, accoglienza clienti, controllo qualità..."
            oninput="updateExp(${idx}, 'mansioni', this.value)">${escapeHtml(exp.mansioni)}</textarea>
        </div>
      </div>
    </div>
  `).join("");
}

function updateExp(idx, field, val) {
  state.experiences[idx][field] = val;
  if (field === "inCorso") {
    renderExperiences();
  }
  updateCV();
}

function addExperience() {
  state.experiences.push({
    meseInizio: "",
    annoInizio: "",
    meseFine: "",
    annoFine: "",
    inCorso: false,
    ruolo: "",
    azienda: "",
    mansioni: ""
  });
  renderExperiences();
  updateCV();
}

function removeExperience(idx) {
  state.experiences.splice(idx, 1);
  renderExperiences();
  updateCV();
}

// =========================================================================
// STEP 3: ISTRUZIONE E FORMAZIONE
// =========================================================================
function renderEducations() {
  const container = document.getElementById("edu-list");
  if (!container) return;

  container.innerHTML = state.educations.map((edu, idx) => `
    <div class="item-card">
      <div class="item-card-header">
        <span class="item-card-title">Formazione / Corso #${idx + 1}</span>
        ${state.educations.length > 1
          ? `<button type="button" class="btn-remove" onclick="removeEducation(${idx})">Rimuovi</button>`
          : ""}
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Periodo / Anno</label>
          <input type="text" placeholder="Es. Settembre 2018 – Giugno 2021" autocomplete="off"
            value="${escapeAttr(edu.periodo)}"
            oninput="updateEdu(${idx}, 'periodo', this.value)">
        </div>
        <div class="form-group">
          <label>Titolo / Diploma / Corso</label>
          <input type="text" placeholder="Es. AFC Impiegato di commercio" autocomplete="off"
            value="${escapeAttr(edu.titolo)}"
            oninput="updateEdu(${idx}, 'titolo', this.value)">
        </div>
        <div class="form-group full no-margin">
          <label>Scuola / Istituto e Località</label>
          <input type="text" placeholder="Es. Scuola professionale commerciale, Bellinzona" autocomplete="off"
            value="${escapeAttr(edu.istituto)}"
            oninput="updateEdu(${idx}, 'istituto', this.value)">
        </div>
      </div>
    </div>
  `).join("");
}

function updateEdu(idx, field, val) {
  state.educations[idx][field] = val;
  updateCV();
}

function addEducation() {
  state.educations.push({ periodo: "", titolo: "", istituto: "" });
  renderEducations();
  updateCV();
}

function removeEducation(idx) {
  state.educations.splice(idx, 1);
  renderEducations();
  updateCV();
}

// =========================================================================
// STEP 4: COMPETENZE PER SETTORE
// =========================================================================
function renderSectorChips() {
  const sectorEl = document.getElementById("sector-select");
  const container = document.getElementById("sector-chips");
  if (!sectorEl || !container) return;

  const list = CV_DATA.SECTOR_SKILLS[sectorEl.value] || [];
  container.innerHTML = list.map(skill => {
    const isSel = state.skills.includes(skill);
    return `
      <button type="button" class="chip-btn ${isSel ? "selected" : ""}"
        data-skill="${escapeAttr(skill)}"
        onclick="toggleSkill(this.dataset.skill)">
        ${isSel ? "✓ " : "+ "}${escapeHtml(skill)}
      </button>
    `;
  }).join("");
}

function renderSelectedSkills() {
  const container = document.getElementById("selected-skills");
  if (!container) return;

  if (state.skills.length === 0) {
    container.innerHTML = `<span class="empty-skills-msg">Nessuna competenza selezionata. Clicca sui bottoni qui sopra per aggiungerle.</span>`;
    return;
  }

  container.innerHTML = state.skills.map(skill => `
    <button type="button" class="chip-btn selected"
      data-skill="${escapeAttr(skill)}"
      onclick="toggleSkill(this.dataset.skill)"
      title="Clicca per rimuovere">
      ✕ ${escapeHtml(skill)}
    </button>
  `).join("");
}

function toggleSkill(skill) {
  const idx = state.skills.indexOf(skill);
  if (idx >= 0) {
    state.skills.splice(idx, 1);
  } else {
    state.skills.push(skill);
  }
  renderSectorChips();
  renderSelectedSkills();
  updateCV();
}

function addCustomSkill() {
  const input = document.getElementById("custom-skill");
  if (!input) return;
  const val = input.value.trim();
  if (val && !state.skills.includes(val)) {
    state.skills.push(val);
    input.value = "";
    renderSectorChips();
    renderSelectedSkills();
    updateCV();
  }
  input.focus();
}

// =========================================================================
// STEP 4: LINGUE (PORTFOLIO EUROPEO DELLE LINGUE - PEL + COMPLEMENTO)
// =========================================================================
function renderLanguages() {
  const container = document.getElementById("lang-list");
  if (!container) return;

  container.innerHTML = state.languages.map((l, idx) => `
    <div class="item-card compact">
      <div class="lang-grid">
        <div class="form-group no-margin">
          <label>Lingua</label>
          <input type="text" list="common-langs" placeholder="Es. Italiano, Tedesco..." autocomplete="off"
            value="${escapeAttr(l.lingua)}"
            oninput="updateLang(${idx}, 'lingua', this.value)">
        </div>
        <div class="form-group no-margin">
          <label>Livello Europeo (PEL)</label>
          <select onchange="updateLang(${idx}, 'pel', this.value)">
            ${CV_DATA.PEL_LEVELS.map(p =>
              `<option value="${escapeAttr(p.value)}" ${p.value === l.pel ? "selected" : ""}>${escapeHtml(p.label)}</option>`
            ).join("")}
          </select>
        </div>
        <div class="form-group no-margin">
          <label>Complemento <span class="opt">(opz.)</span></label>
          <select onchange="updateLang(${idx}, 'complemento', this.value)">
            ${CV_DATA.LANG_COMPLEMENTS.map(c =>
              `<option value="${escapeAttr(c.value)}" ${c.value === l.complemento ? "selected" : ""}>${escapeHtml(c.label)}</option>`
            ).join("")}
          </select>
        </div>
        <div>
          ${state.languages.length > 1
            ? `<button type="button" class="btn-remove icon-only" onclick="removeLanguage(${idx})" title="Rimuovi lingua">✕</button>`
            : ""}
        </div>
      </div>
    </div>
  `).join("");
}

function updateLang(idx, field, val) {
  state.languages[idx][field] = val;
  updateCV();
}

function addLanguage() {
  state.languages.push({
    lingua: "",
    pel: "B1",
    complemento: "Buono (parlato e scritto)"
  });
  renderLanguages();
  updateCV();
}

function removeLanguage(idx) {
  state.languages.splice(idx, 1);
  renderLanguages();
  updateCV();
}

// =========================================================================
// STEP 5: TEMPO LIBERO
// =========================================================================
function appendHobby(text) {
  const el = document.getElementById("tempo_libero");
  if (!el) return;
  const cur = el.value.trim();
  if (!cur) {
    el.value = text;
  } else if (!cur.toLowerCase().includes(text.toLowerCase())) {
    el.value = cur + ", " + text;
  }
  updateCV();
}

// =========================================================================
// FORMATTAZIONE SNAPSHOT CV (CONDIVISO CON js/export.js) E ANTEPRIMA LIVE
// =========================================================================
function formatExpDate(exp) {
  const start = [exp.meseInizio, exp.annoInizio].filter(Boolean).join(" ");
  const end = exp.inCorso ? "Corrente" : [exp.meseFine, exp.annoFine].filter(Boolean).join(" ");
  if (start && end) return `${start} – ${end}`;
  return start || end || "";
}

function formatLangLabel(l) {
  const name = (l.lingua || "").trim();
  if (!name) return "";
  const details = [];
  if (l.pel) {
    details.push(l.pel === "Madrelingua" ? "Madrelingua" : `Livello ${l.pel}`);
  }
  if (l.complemento && l.complemento !== l.pel) {
    details.push(l.complemento);
  }
  return details.length ? `${name}: ${details.join(" - ")}` : name;
}

function getCVSnapshot() {
  const nome = getVal("nome");
  const cognome = getVal("cognome");
  const fullName = [nome, cognome].filter(Boolean).join(" ") || "Nome Cognome";
  const ruolo = getVal("ruolo");

  const indirizzoCompleto = [getVal("indirizzo"), getVal("localita")].filter(Boolean).join(", ");
  const contatti = [
    getVal("email"),
    getVal("telefono"),
    indirizzoCompleto,
    getVal("nazionalita") ? `Nazionalità: ${getVal("nazionalita")}` : "",
    getVal("permesso"),
    getVal("patente"),
    getVal("linkedin")
  ].filter(Boolean);

  const validExps = state.experiences
    .filter(e => e.ruolo.trim() || e.azienda.trim() || e.mansioni.trim())
    .map(exp => ({
      dateStr: formatExpDate(exp),
      titleLine: [exp.ruolo.trim(), exp.azienda.trim()].filter(Boolean).join(" — "),
      mansioni: exp.mansioni.trim()
    }));

  const validEdus = state.educations
    .filter(ed => ed.titolo.trim() || ed.istituto.trim() || ed.periodo.trim())
    .map(edu => ({
      periodo: edu.periodo.trim(),
      line: [edu.titolo.trim(), edu.istituto.trim()].filter(Boolean).join(", ")
    }));

  const validLangs = state.languages
    .filter(l => l.lingua.trim())
    .map(formatLangLabel);

  return {
    fullName,
    ruolo,
    contatti,
    validExps,
    validEdus,
    skills: state.skills.slice(),
    validLangs,
    tempoLibero: getVal("tempo_libero")
  };
}

function updateCV() {
  const preview = document.getElementById("cv-preview");
  if (!preview) return;

  const cv = getCVSnapshot();
  setExportFeedback("", "");

  let html = `
    <h1 class="cv-header-name">${escapeHtml(cv.fullName)}</h1>
    ${cv.ruolo ? `<div class="cv-header-role">${escapeHtml(cv.ruolo)}</div>` : `<div style="height:8px;"></div>`}
    <div class="cv-contact-bar">
      ${cv.contatti.length
        ? cv.contatti.map(c => `<div>${escapeHtml(c)}</div>`).join("")
        : `<div>email@esempio.ch</div><div>079 000 00 00</div><div>Bellinzona</div>`}
    </div>
  `;

  if (cv.validExps.length > 0) {
    html += `
      <div class="cv-section">
        <h2 class="cv-section-title">Esperienza</h2>
        ${cv.validExps.map(exp => `
          <div class="cv-entry">
            ${exp.dateStr ? `<div class="cv-entry-dates">${escapeHtml(exp.dateStr)}</div>` : ""}
            ${exp.titleLine ? `<div class="cv-entry-title">${escapeHtml(exp.titleLine)}</div>` : ""}
            ${exp.mansioni ? `<div class="cv-entry-desc">${escapeHtml(exp.mansioni)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    `;
  }

  if (cv.validEdus.length > 0) {
    html += `
      <div class="cv-section">
        <h2 class="cv-section-title">Istruzione e Formazione</h2>
        ${cv.validEdus.map(edu => `
          <div class="cv-entry">
            ${edu.periodo ? `<div class="cv-entry-dates">${escapeHtml(edu.periodo)}</div>` : ""}
            ${edu.line ? `<div class="cv-entry-title">${escapeHtml(edu.line)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    `;
  }

  if (cv.skills.length > 0) {
    html += `
      <div class="cv-section">
        <h2 class="cv-section-title">Competenze</h2>
        <div class="cv-grid-3">
          ${cv.skills.map(s => `<div>• ${escapeHtml(s)}</div>`).join("")}
        </div>
      </div>
    `;
  }

  if (cv.validLangs.length > 0) {
    html += `
      <div class="cv-section">
        <h2 class="cv-section-title">Conoscenze Linguistiche</h2>
        <div class="cv-grid-2">
          ${cv.validLangs.map(l => `<div>• ${escapeHtml(l)}</div>`).join("")}
        </div>
      </div>
    `;
  }

  if (cv.tempoLibero) {
    html += `
      <div class="cv-section">
        <h2 class="cv-section-title">Tempo Libero e Interessi</h2>
        <div class="cv-entry-desc">${escapeHtml(cv.tempoLibero)}</div>
      </div>
    `;
  }

  preview.innerHTML = html;
}

// =========================================================================
// RESET POSTAZIONE KIOSK E CARICAMENTO ESEMPIO
// =========================================================================
function resetAll() {
  if (!confirm("Vuoi cancellare tutti i dati inseriti per preparare la postazione a un nuovo utente?")) {
    return;
  }

  PERSONAL_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  state = cloneData(CV_DATA.INITIAL_STATE);
  state.skills = [];
  renderAllDynamicSections();
  goToStep(1);
}

function loadDemoData() {
  const demo = CV_DATA.DEMO_DATA;
  Object.keys(demo.fields).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = demo.fields[id];
  });

  state = {
    experiences: cloneData(demo.experiences),
    educations: cloneData(demo.educations),
    skills: cloneData(demo.skills),
    languages: cloneData(demo.languages)
  };

  renderAllDynamicSections();
}

window.addEventListener("DOMContentLoaded", initApp);
