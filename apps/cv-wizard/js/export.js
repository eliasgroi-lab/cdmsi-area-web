/* ==========================================================================
   CV WIZARD - CDMSI (Città dei Mestieri della Svizzera italiana)
   Modulo: js/export.js
   Gestisce la stampa diretta A4 (printCV) e la generazione nativa del file
   Microsoft Word (.docx) tramite docx.js con tabelle a bordi invisibili
   e feedback visivo chiaro per postazioni Windows Kiosk.
   ========================================================================== */

// =========================================================================
// STAMPA DIRETTA IN FORMATO A4
// =========================================================================
function printCV() {
  setExportFeedback(
    "✓ Finestra di stampa pronta. Seleziona la stampante e conferma per stampare il tuo CV in formato A4.",
    "success"
  );
  window.print();
}

// =========================================================================
// GENERAZIONE E DOWNLOAD FILE WORD (.DOCX)
// =========================================================================
async function downloadDocx() {
  if (typeof docx === "undefined") {
    setExportFeedback(
      "Impossibile generare il file Word: verifica la connessione internet del PC oppure usa il pulsante verde 'Stampa subito il CV'.",
      "warning"
    );
    return;
  }

  const btnDocx = document.getElementById("btn-docx");
  if (btnDocx) btnDocx.disabled = true;

  try {
    const {
      Document,
      Packer,
      Paragraph,
      TextRun,
      Table,
      TableRow,
      TableCell,
      WidthType,
      BorderStyle
    } = docx;

    const cv = getCVSnapshot();

    const noBorders = {
      top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }
    };

    function makeGridTable(items, cols) {
      const rows = [];
      for (let i = 0; i < items.length; i += cols) {
        const cells = [];
        for (let c = 0; c < cols; c++) {
          const text = items[i + c] || "";
          cells.push(
            new TableCell({
              width: { size: Math.floor(100 / cols), type: WidthType.PERCENTAGE },
              borders: noBorders,
              children: [
                new Paragraph({
                  spacing: { after: 80 },
                  children: [
                    new TextRun({ text: text, size: 20, font: "Calibri", color: "111827" })
                  ]
                })
              ]
            })
          );
        }
        rows.push(new TableRow({ children: cells }));
      }

      return new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: noBorders,
        rows: rows
      });
    }

    function sectionHeader(title) {
      return new Paragraph({
        spacing: { before: 280, after: 120 },
        border: {
          bottom: { color: "1E3A5F", space: 4, style: BorderStyle.SINGLE, size: 8 }
        },
        children: [
          new TextRun({
            text: title.toUpperCase(),
            bold: true,
            size: 24,
            color: "1E3A5F",
            font: "Calibri"
          })
        ]
      });
    }

    const children = [];

    // 1. Intestazione Nome e Cognome
    children.push(
      new Paragraph({
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: cv.fullName,
            bold: true,
            size: 48,
            color: "111827",
            font: "Calibri"
          })
        ]
      })
    );

    // 2. Ruolo / Professione ricercata
    if (cv.ruolo) {
      children.push(
        new Paragraph({
          spacing: { after: 160 },
          children: [
            new TextRun({
              text: cv.ruolo.toUpperCase(),
              bold: true,
              size: 26,
              color: "1E3A5F",
              font: "Calibri"
            })
          ]
        })
      );
    }

    // 3. Barra contatti e permesso (Tabella invisibile a 3 colonne)
    if (cv.contatti.length > 0) {
      children.push(makeGridTable(cv.contatti, 3));
    }

    // 4. Esperienze lavorative
    if (cv.validExps.length > 0) {
      children.push(sectionHeader("Esperienza"));
      cv.validExps.forEach(exp => {
        if (exp.dateStr) {
          children.push(
            new Paragraph({
              spacing: { before: 120, after: 20 },
              children: [
                new TextRun({
                  text: exp.dateStr,
                  bold: true,
                  size: 19,
                  color: "4B5563",
                  font: "Calibri"
                })
              ]
            })
          );
        }

        if (exp.titleLine) {
          children.push(
            new Paragraph({
              spacing: { after: 40 },
              children: [
                new TextRun({
                  text: exp.titleLine,
                  bold: true,
                  size: 22,
                  color: "111827",
                  font: "Calibri"
                })
              ]
            })
          );
        }

        if (exp.mansioni) {
          exp.mansioni.split(/\r?\n/).forEach(line => {
            if (line.trim()) {
              children.push(
                new Paragraph({
                  spacing: { after: 60 },
                  children: [
                    new TextRun({
                      text: line.trim(),
                      size: 20,
                      color: "1F2937",
                      font: "Calibri"
                    })
                  ]
                })
              );
            }
          });
        }
      });
    }

    // 5. Istruzione e Formazione
    if (cv.validEdus.length > 0) {
      children.push(sectionHeader("Istruzione e Formazione"));
      cv.validEdus.forEach(edu => {
        if (edu.periodo) {
          children.push(
            new Paragraph({
              spacing: { before: 100, after: 20 },
              children: [
                new TextRun({
                  text: edu.periodo,
                  bold: true,
                  size: 19,
                  color: "4B5563",
                  font: "Calibri"
                })
              ]
            })
          );
        }

        if (edu.line) {
          children.push(
            new Paragraph({
              spacing: { after: 80 },
              children: [
                new TextRun({
                  text: edu.line,
                  bold: true,
                  size: 22,
                  color: "111827",
                  font: "Calibri"
                })
              ]
            })
          );
        }
      });
    }

    // 6. Competenze lavorative (Tabella invisibile a 3 colonne)
    if (cv.skills.length > 0) {
      children.push(sectionHeader("Competenze"));
      children.push(makeGridTable(cv.skills.map(s => "• " + s), 3));
    }

    // 7. Conoscenze Linguistiche (Tabella invisibile a 2 colonne con livello PEL)
    if (cv.validLangs.length > 0) {
      children.push(sectionHeader("Conoscenze Linguistiche"));
      children.push(makeGridTable(cv.validLangs.map(l => "• " + l), 2));
    }

    // 8. Tempo Libero e Interessi
    if (cv.tempoLibero) {
      children.push(sectionHeader("Tempo Libero e Interessi"));
      children.push(
        new Paragraph({
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: cv.tempoLibero,
              size: 20,
              color: "1F2937",
              font: "Calibri"
            })
          ]
        })
      );
    }

    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              margin: { top: 900, right: 900, bottom: 900, left: 900 }
            }
          },
          children: children
        }
      ]
    });

    const blob = await Packer.toBlob(doc);
    const cleanName = cv.fullName
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "_")
      .replace(/^_+|_+$/g, "") || "Curriculum";
    const fileName = `CV_${cleanName}.docx`;

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    setExportFeedback(
      `✓ File Word scaricato con successo (${fileName})! Lo trovi nella cartella Download: ricordati di salvarlo sulla tua chiavetta USB o inviarlo via email prima di lasciare il PC.`,
      "success"
    );
  } catch (err) {
    console.error("Errore generazione .docx:", err);
    setExportFeedback(
      "Si è verificato un errore durante la creazione del file Word. Riprova oppure usa 'Stampa subito il CV'.",
      "warning"
    );
  } finally {
    if (btnDocx) btnDocx.disabled = false;
  }
}
