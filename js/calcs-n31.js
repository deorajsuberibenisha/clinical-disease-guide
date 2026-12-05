/* New-disease batch N-31 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n31.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  sarcstage(el, U) {
    el.innerHTML = `<h4>Sarcoidosis: chest X-ray stage and need for treatment (Merck 2025)</h4><div class="row">${sel("st", "Chest X-ray (Scadding) stage", [["0", "0 — normal"], ["1", "I — bilateral hilar nodes only"], ["2", "II — nodes + lung infiltrates"], ["3", "III — infiltrates, no nodes"], ["4", "IV — fibrosis"]])}</div><div class="checks"><p style="margin:4px 0"><b>Before any steroid</b></p>${chk("tbx", "TB excluded (AFB/culture/GeneXpert on tissue, IGRA or tuberculin test)")}<p style="margin:4px 0"><b>Treatment indications</b></p>${chk("sym", "Worsening symptoms or activity limitation")}${chk("pft", "Markedly abnormal or falling lung function")}${chk("img", "Cavities, fibrosis, conglomerate mass or pulmonary hypertension")}${chk("org", "Heart, nervous system or eye involvement")}${chk("rf", "Renal or hepatic failure")}${chk("ca", "Moderate–severe hypercalcaemia")}${chk("skin", "Disfiguring skin (lupus pernio) or joint disease")}<p style="margin:4px 0"><b>Löfgren</b></p>${chk("lof", "Erythema nodosum + ankle arthritis + hilar nodes")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const st = +g("st").value, rem = ["Normal X-ray — does not exclude cardiac/neuro sarcoid", "60–80%", "50–65%", "< 30%", "0%"][st];
      L.push(`Stage ${["0", "I", "II", "III", "IV"][st]}: spontaneous remission ${rem}.`);
      const ind = ["sym", "pft", "img", "org", "rf", "ca", "skin"].filter(c);
      if (!c("tbx")) L.push("<b>Exclude TB (and fungi, lymphoma) before starting steroids.</b>");
      if (ind.length) L.push(`<b>Treatment indicated</b> (${ind.length} indication${ind.length > 1 ? "s" : ""}): prednisolone 20–40 mg daily (higher for heart/brain), review at 6–12 weeks, taper to 10–15 mg and continue 6–9 months. PJP prophylaxis if > 20 mg > 1 month; bone protection.` + (c("org") ? " Cardiac/neuro/eye involvement: specialist care; pacemaker/ICD for block or VT." : ""));
      else if (c("lof")) L.push("Löfgren syndrome: NSAID; self-limiting, low relapse — no steroid needed.");
      else L.push("No treatment indication: observe — chest X-ray, spirometry with DLCO, calcium, renal/liver tests, yearly eye exam.");
      if (c("ca")) L.push("Hypercalcaemia: fluids, stop calcium/vitamin D supplements, avoid sun; hydroxychloroquine is an option.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  testca(el, U) {
    el.innerHTML = `<h4>Testicular cancer: referral, marker band (S) and next step (NICE NG12 1.6.7–8; Merck 2025 / AJCC)</h4><div class="checks">${chk("lump", "Non-painful enlargement or change in shape/texture of testis")}${chk("pers", "Unexplained or persistent testicular symptoms")}${chk("us", "Ultrasound: solid intratesticular mass")}</div><div class="row"><label>AFP (ng/mL)<input type="number" data-k="afp" min="0" step="any"></label><label>beta-hCG (mIU/mL)<input type="number" data-k="hcg" min="0" step="any"></label><label>LDH (× upper limit of normal)<input type="number" data-k="ldh" min="0" step="0.1"></label></div><div class="row">${sel("stg", "Stage after CT", [["", "— not staged —"], ["1", "Stage I (no nodes/metastases)"], ["2", "Nodes ≤ 5 cm, below diaphragm"], ["3", "Nodes > 5 cm, above diaphragm, visceral, or markers not falling"]])}${sel("hist", "Histology", [["", "—"], ["s", "Pure seminoma"], ["n", "Nonseminoma / mixed"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, v = k => g(k).value === "" ? null : +g(k).value, out = U.$(".out", el), L = [];
      if (c("lump")) L.push("Consider suspected-cancer referral (NG12 1.6.7).");
      if (c("pers")) L.push("Consider urgent direct-access scrotal ultrasound (NG12 1.6.8).");
      if (c("us")) L.push("<b>Solid intratesticular mass:</b> AFP, hCG, LDH and chest X-ray, then radical inguinal orchiectomy (never scrotal). Offer sperm banking.");
      const a = v("afp"), h = v("hcg"), l = v("ldh");
      if (a !== null || h !== null || l !== null) {
                const s3 = (l !== null && l > 10) || (h !== null && h > 50000) || (a !== null && a > 10000);
        const s2 = (l !== null && l >= 1.5) || (h !== null && h >= 5000) || (a !== null && a >= 1000);
        L.push(`Marker band: <b>${s3 ? "S3" : s2 ? "S2" : "S0 or S1"}</b>${s3 || s2 ? "" : " (S0 only if all three are within your lab normal range)"}<b></b>.` + (a !== null && a > 0 ? " Raised AFP: nonseminomatous elements present even if histology says seminoma." : ""));
      }
      const st = g("stg").value, hi = g("hist").value;
      if (st === "1") L.push("Stage I: active surveillance preferred. High risk: " + (hi === "s" ? "single-dose carboplatin." : hi === "n" ? "RPLND or 1–2 cycles chemotherapy." : "seminoma — carboplatin; nonseminoma — RPLND or 1–2 cycles chemo."));
      if (st === "2") L.push(hi === "n" ? "Nonseminoma, small nodes: RPLND or platinum chemotherapy (no radiotherapy)." : "Seminoma, small nodes: para-aortic radiotherapy 20–40 Gy or chemotherapy.");
      if (st === "3") L.push("<b>Advanced:</b> platinum combination (bleomycin, etoposide, cisplatin), then surgery for residual masses once markers normalise. Still often curable.");
      if (!L.length) L.push("Tick findings or enter markers.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  bullous(el, U) {
    el.innerHTML = `<h4>Blistering skin disease: pemphigus vs pemphigoid and first treatment (Merck 2026)</h4><div class="checks"><p style="margin:4px 0"><b>Emergency first</b></p>${chk("sjs", "New drug in last 1–4 weeks, fever, skin peeling with mucosal involvement")}<p style="margin:4px 0"><b>Features</b></p>${chk("flac", "Flaccid blisters / raw erosions")}${chk("oral", "Mouth erosions")}${chk("nik", "Nikolsky positive")}${chk("tense", "Tense intact blisters")}${chk("itch", "Marked itch / urticarial plaques")}${chk("old", "Age over 60")}${chk("gli", "On a gliptin, diuretic, penicillin, NSAID, ACE inhibitor or antipsychotic")}</div><div class="row">${sel("ext", "Extent", [["l", "Localised"], ["g", "Generalised / extensive"]])}<label>Weight (kg)<input type="number" data-k="wt" min="20" max="200" step="0.5"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const w = +g("wt").value || 0, gen = g("ext").value === "g";
      if (c("sjs")) { L.push("<b>Possible SJS/TEN — stop the drug, emergency care.</b> Do not wait for biopsy."); }
      const pv = ["flac", "oral", "nik"].filter(c).length, bp = ["tense", "itch", "old"].filter(c).length;
      if (pv + bp === 0 && !c("sjs")) L.push("Tick features.");
      else if (!c("sjs")) {
        L.push(`Pemphigus features ${pv}/3, pemphigoid features ${bp}/3 → ${pv > bp ? "<b>favours pemphigus vulgaris</b>" : bp > pv ? "<b>favours bullous pemphigoid</b>" : "unclear"}. Confirm: lesional biopsy + perilesional direct immunofluorescence; serum ELISA.`);
        if (pv > bp) L.push("Pemphigus: dermatology referral; admit unless minor. Prednisolone " + (gen ? "1–1.5 mg/kg/day" : "0.5–1 mg/kg/day") + (w ? ` (≈ ${Math.round(w * (gen ? 1 : 0.5))}–${Math.round(w * (gen ? 1.5 : 1))} mg/day)` : "") + " ± rituximab; azathioprine or mycophenolate as bridge/steroid-sparing. Burns-type wound care.");
        if (bp > pv) L.push(gen ? "Pemphigoid, generalised: prednisolone 0.5 mg/kg/day" + (w ? ` (≈ ${Math.round(w * 0.5)} mg/day)` : "") + ", taper to ≤ 0.1 mg/kg/day; doxycycline as steroid-sparing; severe — methotrexate/azathioprine/mycophenolate." : "Pemphigoid, localised: clobetasol 0.05% cream to lesions; doxycycline if needed.");
        if (c("gli") && bp >= pv) L.push("Review possible trigger drug (e.g. gliptin) with the prescriber.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  hipkid(el, U) {
    el.innerHTML = `<h4>Child's hip: which condition and what now (Bhutan IMNCI 2024; Merck 2025–26)</h4><div class="row"><label>Age (years; infants as decimal, e.g. 0.25)<input type="number" data-k="age" min="0" max="18" step="0.05"></label></div><div class="checks"><p style="margin:4px 0"><b>Red flags</b></p>${chk("fev", "Fever or unwell")}${chk("nwb", "Cannot bear weight")}<p style="margin:4px 0"><b>Infant</b></p>${chk("bo", "Positive Barlow or Ortolani (clunk)")}${chk("abd", "Limited abduction, uneven folds or short leg")}${chk("risk", "Breech, family history, oligohydramnios, torticollis or foot deformity")}<p style="margin:4px 0"><b>Older child</b></p>${chk("limp", "Limp / hip, thigh or knee pain")}${chk("ir", "Limited internal rotation; leg turns out on hip flexion")}${chk("obese", "Overweight")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const a = g("age").value === "" ? null : +g("age").value;
      if (c("fev") || (c("nwb") && (a === null || a < 10))) L.push("<b>Fever or refusal to bear weight: exclude septic arthritis now</b> — FBC, CRP/ESR, blood culture, ultrasound ± aspiration (Kocher criteria on the bone & joint infection page).");
      if (a !== null && a < 1) {
        if (c("bo") || c("abd")) L.push("<b>Possible DDH:</b> hip ultrasound (X-ray if over ~4 months) and orthopaedic referral; Pavlik harness under 6 months.");
        else if (c("risk")) L.push("Risk factors: hip ultrasound before 6 months (IMNCI) — around 6 weeks (Merck) — even with a normal exam.");
        else L.push("Normal screen: re-check abduction and leg length at each visit in the first year.");
      }
      if (a !== null && a >= 1 && a < 4 && (c("abd") || c("limp"))) L.push("Walking child with limp/short leg: consider late DDH — X-ray pelvis, orthopaedics.");
      if (a !== null && a >= 4 && a < 11 && c("limp") && !c("fev")) L.push("Age 4–10 with limp: transient synovitis (well, recent virus) or <b>Perthes</b> — AP + frog-leg X-ray; MRI if X-ray normal and symptoms persist.");
      if (a !== null && a >= 9 && (c("limp") || c("ir"))) L.push((c("obese") || c("ir") ? "<b>Suspect SCFE:</b> " : "Consider SCFE: ") + "stop weight-bearing, AP + frog-leg X-ray of BOTH hips (Klein's line), urgent orthopaedic screw fixation.");
      if (!L.length) L.push("Enter age and findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  endohtn(el, U) {
    el.innerHTML = `<h4>Should this hypertensive patient be tested for an adrenal cause? (Merck 2026)</h4><div class="checks"><p style="margin:4px 0"><b>Aldosteronism clues</b></p>${chk("lowk", "Low potassium (spontaneous or on diuretic)")}${chk("res", "Resistant hypertension (≥ 3 drugs incl. diuretic)")}${chk("mass", "Adrenal mass on imaging")}<p style="margin:4px 0"><b>Phaeochromocytoma clues</b></p>${chk("spell", "Spells: headache, sweating, palpitations, pallor")}${chk("parox", "Sudden, severe or paroxysmal BP; young onset")}${chk("bb", "BP surge with beta-blocker or anaesthesia")}${chk("fam", "MEN2, NF1, VHL or family history")}</div><div class="row"><label>Aldosterone (ng/dL)<input type="number" data-k="ald" min="0" step="any"></label><label>Plasma renin activity (ng/mL/h)<input type="number" data-k="pra" min="0" step="any"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const pa = ["lowk", "res", "mass"].some(c), ph = ["spell", "parox", "bb", "fam", "mass"].some(c);
      if (pa) L.push("<b>Test for primary aldosteronism:</b> correct potassium; morning aldosterone + renin (stop interfering drugs if safe).");
      if (ph) L.push("<b>Test for phaeochromocytoma:</b> plasma free or 24-h urine metanephrines. Do not start a beta-blocker alone; avoid provocative tests.");
      const a = g("ald").value === "" ? null : +g("ald").value, p = g("pra").value === "" ? null : +g("pra").value;
      if (a !== null && p !== null && p > 0) {
        const rr = a / p;
        L.push(`Aldosterone/renin ratio = <b>${rr.toFixed(1)}</b> (ng/dL per ng/mL/h). ` + (a > 15 && rr > 20 ? "Above Merck's example threshold (aldosterone > 15 and ratio > 20) — confirm with saline or salt loading, then adrenal CT and adrenal vein sampling." : "Below Merck's example threshold — but cut-offs are assay-dependent; use your lab's."));
      } else if (a !== null && p === 0) L.push("Renin of 0 cannot be used — enter the lab's lower detection limit.");
      if (!L.length) L.push("No clue ticked: routine hypertension care; check potassium in all.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
