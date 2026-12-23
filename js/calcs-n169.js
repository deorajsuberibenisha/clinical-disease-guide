/* Calculators for batch N-169 (23 Dec 2026): pocuscheck, vhlcheck, cdcheck, wscheck, ascheck.
   Sources as named on each page: ACEP Sonoguide/PMC POCUS; VHL Alliance consensus (MSD/PubMed); CDCN Castleman guidelines;
   AAP 2020 Williams syndrome; GeneReviews/consensus Angelman syndrome. Rule structures are educational summaries. */
(function () {
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const box = (el, title, items, extra) => {
    el.innerHTML = `<h4>${title}</h4>${extra || ""}<div class="checks">${items.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    return { out: U2 => U2.$(".out", el), g: (U2, k) => U2.$(`[data-k=${k}]`, el).checked };
  };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pocuscheck(el, U) {
      const b = box(el, "POCUS findings interpreter", [["hypo", "Hypotension / shock"], ["trauma", "Trauma"], ["ff", "Free intraperitoneal fluid"], ["peri", "Pericardial effusion"], ["rvcol", "RA/RV diastolic collapse"], ["nosl", "Absent lung sliding (one side)"], ["lp", "Lung point seen"], ["bl", "Bilateral B-lines (≥ 3/zone)"], ["polv", "Poor LV contraction"], ["rv", "Dilated RV (RV ≥ LV)"], ["dvt", "Non-compressible leg vein"], ["ivcs", "Small collapsing IVC"], ["ivcp", "Plethoric non-collapsing IVC"], ["eff", "Pleural effusion"], ["preg", "Positive pregnancy test, no intrauterine sac"]]);
      const go = () => {
        const g = k => b.g(U, k), L = [];
        if (g("peri") && (g("rvcol") || g("hypo"))) L.push("<b>Pericardial effusion with collapse/shock: tamponade</b> — urgent pericardiocentesis.");
        else if (g("peri")) L.push("Pericardial effusion — assess size, tamponade signs, cause.");
        if (g("nosl") && (g("lp") || g("hypo") || g("trauma"))) L.push(`<b>Pneumothorax${g("hypo") ? " — possible tension: decompress" : ""}</b>${g("lp") ? " (lung point confirms)" : ""}.`);
        else if (g("nosl")) L.push("Absent sliding: pneumothorax possible (also bullae, intubation of other side, adhesions) — look for lung point.");
        if (g("ff")) L.push(g("trauma") && g("hypo") ? "<b>Positive FAST + hypotension: haemorrhage</b> — surgery/transfusion, do not delay for CT." : g("trauma") ? "Positive FAST — CT if stable; surgical review." : "Free fluid — ascites, ruptured ectopic, bleeding: correlate.");
        if (g("preg") && (g("ff") || g("hypo"))) L.push("<b>Possible ruptured ectopic pregnancy</b> — urgent gynaecology/surgery.");
        else if (g("preg")) L.push("No intrauterine pregnancy seen — ectopic not excluded: formal scan, serial hCG.");
        if (g("rv") && (g("dvt") || g("hypo"))) L.push("<b>RV dilatation" + (g("dvt") ? " + DVT" : "") + ": massive PE likely</b> — consider thrombolysis if shocked.");
        else if (g("dvt")) L.push("DVT — anticoagulate (see VTE).");
        if (g("bl") && (g("polv") || g("ivcp"))) L.push("Bilateral B-lines with poor LV/plethoric IVC: <b>cardiogenic pulmonary oedema</b>.");
        else if (g("bl")) L.push("Bilateral B-lines: interstitial syndrome — pulmonary oedema, ARDS, fibrosis, pneumonitis.");
        if (g("hypo") && g("ivcs") && !g("ff") && !g("peri")) L.push("Small collapsing IVC with shock: hypovolaemia/distributive — fluids and look for bleeding/sepsis.");
        if (g("hypo") && g("polv") && !g("bl")) L.push("Poor LV in shock: cardiogenic shock — cautious fluids, inotropes.");
        if (g("eff")) L.push("Pleural effusion — guided tap if diagnostic/therapeutic.");
        if (!L.length) L.push(g("hypo") || g("trauma") ? "No positive findings ticked — a negative scan does not exclude disease; repeat and correlate." : "Tick findings.");
        b.out(U).innerHTML = ul(L);
      };
      wire(el, go);
    },

    vhlcheck(el, U) {
      const b = box(el, "Von Hippel–Lindau — who to test", [["fam", "First-degree relative with VHL"], ["hb", "CNS haemangioblastoma"], ["rh", "Retinal haemangioblastoma"], ["rcc", "Clear cell RCC (esp. &lt; 47 y, multiple or bilateral)"], ["ph", "Phaeochromocytoma/paraganglioma"], ["pnet", "Pancreatic NET or multiple pancreatic cysts"], ["elst", "Endolymphatic sac tumour"], ["epi", "Epididymal/broad ligament cystadenoma"], ["known", "VHL already confirmed"]], num("age", "Age (years)", "e.g. 25"));
      const go = () => {
        const g = k => b.g(U, k), a = parseFloat(U.$("[data-k=age]", el).value), L = [];
        if (!isNaN(a) && (a < 0 || a > 110)) { b.out(U).innerHTML = ul(["Check values."]); return; }
        const tum = ["hb", "rh", "rcc", "ph", "pnet", "elst", "epi"].filter(g).length;
        if (g("known")) {
          L.push("<b>Confirmed VHL — lifelong surveillance</b> (VHL Alliance/international consensus):");
          const s = [];
          s.push("Annual history, exam, BP and eye (retinal) exam from age 1.");
          if (isNaN(a) || a >= 5) s.push("Annual plasma free or urine fractionated metanephrines.");
          if (isNaN(a) || a >= 11) s.push("Brain and spine MRI every 2 years; audiology; IAC MRI once.");
          if (isNaN(a) || a >= 15) s.push("Abdominal MRI every 2 years (kidneys, pancreas, adrenals).");
          L.push(ul(s));
          L.push("Check metanephrines before any surgery or pregnancy. Offer cascade testing to relatives.");
        } else if (tum >= 2 || (tum >= 1 && g("fam")) || g("hb") || g("rh") || g("elst") || g("ph")) {
          L.push(`<b>Germline VHL testing recommended</b>${tum >= 2 || (tum && g("fam")) ? " — meets clinical VHL criteria" : ""}.`);
        } else if (g("fam")) L.push("<b>At-risk relative: offer predictive VHL testing</b> (start surveillance in childhood if positive).");
        else if (tum === 1) L.push("Single VHL-type tumour: consider genetic testing, especially if young or multifocal.");
        else L.push("Tick features.");
        b.out(U).innerHTML = ul(L);
      };
      wire(el, go);
    },

    cdcheck(el, U) {
      const b = box(el, "Castleman disease — subtype and treatment", [["histo", "Castleman histology on excision biopsy"], ["multi", "Lymph nodes in ≥ 2 regions"], ["hhv8", "HHV-8 (LANA-1) positive"], ["hiv", "HIV positive"], ["neuro", "Peripheral neuropathy + monoclonal plasma cells"], ["plt", "Thrombocytopenia"], ["anas", "Anasarca / effusions"], ["fever", "Fever / systemic symptoms"], ["organ", "Organ dysfunction (renal, liver, respiratory)"], ["mimic", "Lymphoma, TB, SLE or other mimic not yet excluded"]]);
      const go = () => {
        const g = k => b.g(U, k), L = [];
        if (!g("histo")) { L.push("Diagnosis requires excision (not FNA) lymph node biopsy with Castleman histology."); if (g("multi") || g("fever")) L.push("Meanwhile, exclude lymphoma, TB, HIV, autoimmune disease."); b.out(U).innerHTML = ul(L); return; }
        if (g("mimic")) L.push("<b>Exclude mimics first</b> (lymphoma, infection incl. TB/EBV, SLE, IgG4 disease).");
        if (!g("multi")) L.push("<b>Unicentric Castleman disease</b>: complete surgical excision (curative); radiotherapy/embolisation if unresectable.");
        else if (g("hhv8")) L.push(`<b>HHV-8-associated MCD</b>${g("hiv") ? " (HIV)" : ""}: rituximab ± liposomal doxorubicin; ${g("hiv") ? "antiretroviral therapy; " : ""}watch for Kaposi sarcoma and lymphoma.`);
        else if (g("neuro")) L.push("<b>POEMS-associated MCD</b>: treat the plasma cell disorder (haematology).");
        else {
          const tafro = g("plt") && g("anas") && g("fever");
          L.push(tafro ? "<b>iMCD-TAFRO</b> (thrombocytopenia, anasarca, fever): severe — urgent specialist care, high-dose steroids + siltuximab/tocilizumab; escalate early." : "<b>Idiopathic MCD (iMCD-NOS)</b>: siltuximab (or tocilizumab) ± corticosteroids first line.");
          if (g("organ") && !tafro) L.push("Organ dysfunction = severe iMCD: add high-dose steroids; chemotherapy if no response.");
        }
        if (g("hiv") && !g("hhv8") && g("multi")) L.push("HIV positive: confirm HHV-8 staining — most HIV-associated MCD is HHV-8 driven.");
        b.out(U).innerHTML = ul(L);
      };
      wire(el, go);
    },

    wscheck(el, U) {
      const b = box(el, "Williams syndrome — testing and surveillance", [["svas", "Supravalvar aortic stenosis or peripheral pulmonary stenosis"], ["face", "Typical facial features"], ["dd", "Developmental delay / intellectual disability"], ["social", "Overfriendly / anxious personality"], ["ca", "Hypercalcaemia"], ["htn", "Hypertension"], ["ftt", "Feeding problems / failure to thrive"], ["conf", "7q11.23 deletion confirmed"], ["ga", "Planned sedation/anaesthesia"]], num("age", "Age (years)", "e.g. 1"));
      const go = () => {
        const g = k => b.g(U, k), a = parseFloat(U.$("[data-k=age]", el).value), L = [];
        if (!isNaN(a) && (a < 0 || a > 100)) { b.out(U).innerHTML = ul(["Check values."]); return; }
        const n = ["svas", "face", "dd", "social", "ca", "ftt"].filter(g).length;
        if (!g("conf")) {
          if (g("svas") || n >= 2) L.push("<b>Test for Williams syndrome</b>: chromosomal microarray or FISH for 7q11.23 deletion.");
          else if (n === 1) L.push("One feature only — consider testing if others develop.");
          else L.push("Tick features.");
        } else {
          L.push("<b>Confirmed WS — AAP health supervision:</b>");
          L.push(ul(["Cardiology with echo; lifelong cardiac follow-up.", "BP in both arms at every visit.", `Serum calcium ${!isNaN(a) && a < 2 ? "every 4–6 months (under 2 y)" : "every 2 years (more often if symptoms)"}; urine calcium:creatinine.`, "Thyroid function, renal ultrasound, hearing and eye checks; developmental/educational support.", "Avoid vitamin D/calcium supplements unless calcium is known normal."]));
        }
        if (g("ca")) L.push("Hypercalcaemia: stop vitamin D/calcium supplements, hydrate, low-calcium diet; nephrology if persistent (steroids, pamidronate).");
        if (g("htn")) L.push("Hypertension: look for renal artery stenosis, coarctation and hypercalcaemia before drug choice.");
        if (g("ga")) L.push("<b>Anaesthesia risk</b>: cardiology review; experienced team (risk of cardiac arrest).");
        b.out(U).innerHTML = ul(L);
      };
      wire(el, go);
    },

    ascheck(el, U) {
      const b = box(el, "Angelman syndrome — features and testing", [["dd", "Severe developmental delay"], ["sp", "Minimal or absent speech"], ["ax", "Ataxia / tremulous movements"], ["happy", "Happy demeanour, frequent laughter, excitability"], ["sz", "Seizures"], ["eeg", "Characteristic EEG"], ["mc", "Acquired microcephaly"], ["sleep", "Sleep problems"], ["meth", "Methylation test done and normal"], ["fam", "Affected sibling"]]);
      const go = () => {
        const g = k => b.g(U, k), L = [];
        const core = ["dd", "sp", "ax", "happy"].filter(g).length, sup = ["sz", "eeg", "mc", "sleep"].filter(g).length;
        if (!core && !sup && !g("meth") && !g("fam")) { b.out(U).innerHTML = ul(["Tick features."]); return; }
        L.push(`Core features: ${core}/4; supportive: ${sup}/4.`);
        if (core === 4) L.push("<b>All consensus core features present — Angelman likely</b>.");
        else if (core >= 2 || (core >= 1 && sup >= 2)) L.push("<b>Angelman possible</b> — test.");
        else L.push("Angelman less likely; consider other causes of delay (Rett, CP, autism, other syndromes).");
        if (core >= 2 || (core >= 1 && sup >= 2) || g("fam")) L.push(g("meth") ? "Methylation normal: next <b>UBE3A sequencing</b>; consider Rett (MECP2), Pitt–Hopkins, microarray." : "First test: <b>DNA methylation analysis of 15q11–q13</b> (detects deletion, UPD, imprinting defect).");
        if (g("fam")) L.push("Affected sibling suggests a heritable mechanism (UBE3A variant or imprinting centre deletion) — genetic counselling.");
        if (g("sz")) L.push("Seizures: broad-spectrum antiseizure drug; avoid carbamazepine/vigabatrin.");
        if (g("sleep")) L.push("Sleep: hygiene, melatonin.");
        b.out(U).innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
