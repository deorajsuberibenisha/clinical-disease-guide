/* Calculators for batch N-134 (16 Dec 2026): mboplan, ascitesplan, palldyspnoea, lastdays, raddermplan.
   Sources as named on each page: Merck Symptom relief for the dying patient (obstruction common in abdominal cancer; dexamethasone may relieve
   obstruction temporarily; octreotide with antiemetics usually avoids NG suction; haloperidol for intractable nausea; low-dose morphine for
   breathlessness in opioid-naive, double usual dose if on opioids; benzodiazepines for anxiety; fan, sitting up; oxygen face mask may agitate,
   oxygen for hypoxaemia/comfort; anticholinergics (glycopyrrolate, scopolamine, atropine) for airway congestion; delirium prevention). NICE NG31
   Care of dying adults in the last days of life (assess and review ≥ 24-hourly; avoid unhelpful investigations; communication; individual
   care plan; support drinking, mouth care; clinically assisted hydration trial if thirst/delirium, review 12-hourly; review medicines; SC/IV not
   IM; syringe pump if > 2–3 PRN doses in 24 h; lowest effective dose; breathlessness — treat reversible causes, non-drug measures, no routine
   oxygen unless hypoxaemic, opioid and/or benzodiazepine; obstructive bowel — hyoscine butylbromide first line, octreotide if not improved in
   24 h; agitation — benzodiazepine trial, antipsychotic for delirium; noisy secretions — reassure, non-drug, atropine/glycopyrronium/hyoscine,
   review 4–12-hourly, stop if no effect after 12 h). Malignant ascites reviews via search (few guidelines; diuretics and paracentesis first
   line; SAAG < 11 g/L peritoneal carcinomatosis vs > 11 portal hypertension/liver metastases respond to diuretics; drain 1–3 L simple;
   indwelling peritoneal catheter for refractory; poor prognosis markers). MASCC 2023 radiation dermatitis via search (prevention — photo-
   biomodulation, Mepitel/Hydrofilm films (breast), mometasone, betamethasone, olive oil; management — Mepilex Lite dressings). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    mboplan(el, U) {
      el.innerHTML = `<h4>Malignant bowel obstruction: symptom plan</h4>
<div class="row">${sel("st", "Situation", [["early", "Fit, single site, not yet assessed by surgeon"], ["adv", "Advanced cancer, not for surgery"], ["last", "Last days of life"]])}</div>
<div class="checks">${chk("colic", "Colicky pain")}${chk("vom", "Vomiting (large volumes / faeculent)")}${chk("cont", "Continuous abdominal pain")}${chk("partial", "Still passing flatus/stool (partial)")}${chk("ng", "Nasogastric tube in place, wants it out")}${chk("thirst", "Thirst / dry mouth")}${chk("perit", "Peritonism, fever, shock")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], st = v("st");
        if (g("perit")) L.push("<b>Peritonism/sepsis — perforation or strangulation</b>: discuss goals; surgical opinion if consistent with wishes (expert).");
        if (st === "early") L.push("Fit patient with a single obstruction site: <b>surgical/stent opinion</b> before committing to medical management (expert; see bowel-obstruction-adult).");
        L.push("Stop stimulant laxatives and prokinetics (metoclopramide) if colic or complete obstruction; keep stool softener if partial (expert).");
        if (g("colic")) L.push("<b>Colic/secretions: hyoscine butylbromide</b> SC 20 mg PRN or 60–120 mg/24 h via syringe pump — NICE first line in obstructive bowel disorders (NICE NG31; doses expert).");
        if (g("vom")) L.push(`Vomiting: ${g("colic") ? "add " : ""}<b>octreotide</b> 100 mcg SC 8-hourly or 300–600 mcg/24 h if not improved in 24 h — with antiemetics often avoids NG suction (NICE; Merck; doses expert); haloperidol 0.5–1.5 mg SC for nausea (Merck; dose expert).`);
        if (g("partial")) L.push("Partial obstruction: metoclopramide may be used cautiously (no colic) (expert).");
        L.push("<b>Dexamethasone</b> 8–16 mg SC/IV daily for 5 days, stop if no benefit — may relieve obstruction temporarily (Merck; dose/trial expert).");
        if (g("cont")) L.push("Continuous pain: opioid SC (morphine) titrated (Merck; see palliative-care).");
        if (g("ng")) L.push("NG tube can often be removed once octreotide/antiemetics control vomiting (Merck); venting gastrostomy for refractory vomiting (expert).");
        if (g("thirst")) L.push("Mouth care and sips; small amounts of fluid allowed; SC fluids if thirsty and consistent with goals (NICE NG31).");
        if (st === "last") L.push("Last days: SC syringe pump combining analgesic, hyoscine butylbromide ± antiemetic; avoid IM (NICE).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ascitesplan(el, U) {
      el.innerHTML = `<h4>Malignant ascites</h4>
<div class="row">${num("salb", "Serum albumin (g/L)", "e.g. 30")}${num("aalb", "Ascitic albumin (g/L)", "e.g. 22")}${num("days", "Days since last drain", "e.g. 10")}</div>
<div class="checks">${chk("tense", "Tense, breathless, early satiety, pain")}${chk("liver", "Massive liver metastases / portal hypertension")}${chk("fever", "Fever, abdominal tenderness")}${chk("bp", "Low BP / kidney impairment")}${chk("freq", "Needs drainage more than every 2 weeks")}${chk("last", "Last days of life")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], s = v("salb"), a = v("aalb");
        if (!isNaN(s) && !isNaN(a)) {
          const saag = s - a;
          L.push(`SAAG = ${saag.toFixed(0)} g/L → ${saag >= 11 ? "<b>high</b> (portal hypertension, massive liver metastases) — <b>diuretics may work</b>: spironolactone 100–400 mg ± furosemide" : "<b>low</b> (peritoneal carcinomatosis) — diuretics rarely help; drainage is the mainstay"} (reviews/NHS Scotland; doses expert).`);
        } else L.push("Calculate SAAG (serum − ascitic albumin): ≥ 11 g/L suggests portal hypertension/liver metastases (diuretic-responsive); < 11 g/L peritoneal disease (reviews).");
        if (g("tense")) L.push("Symptomatic: <b>paracentesis</b> — 1–3 L is safe as simple drainage; larger volumes with clamp/monitoring (Japanese guideline via summary; larger volumes expert).");
        if (g("bp")) L.push("Low BP/kidney impairment: drain smaller volumes, watch BP; albumin replacement is less established in malignancy (expert).");
        if (g("fever")) L.push("Fever/tenderness — infection (bacterial peritonitis): cell count, culture, antibiotics (expert; see sbp-adult).");
        if (g("freq")) L.push("Frequent drainage: <b>indwelling peritoneal catheter</b> — effective alternative to repeated paracentesis (systematic review); risk of infection (summary).");
        L.push("Treat the cancer where possible (chemotherapy, especially ovarian) — oncology (expert).");
        if (g("last")) L.push("Last days: drain only for comfort; focus on symptom relief (NICE NG31 principles).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    palldyspnoea(el, U) {
      el.innerHTML = `<h4>Breathlessness in advanced illness</h4>
<div class="row">${num("sat", "SpO₂ (%)", "e.g. 91")}${sel("op", "Current opioid", [["none", "Opioid-naive"], ["on", "Already on regular morphine"]])}${num("mme", "Daily oral morphine dose (mg), if on", "e.g. 60")}</div>
<div class="checks">${chk("anx", "Panic / anxiety with breathlessness")}${chk("eff", "Pleural effusion")}${chk("oed", "Pulmonary oedema / heart failure")}${chk("inf", "Chest infection")}${chk("anae", "Severe anaemia")}${chk("pe", "Possible PE")}${chk("swallow", "Cannot swallow")}${chk("last", "Last days of life")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], sat = parseFloat(v("sat")), mme = parseFloat(v("mme"));
        if (!isNaN(sat) && !(sat >= 50 && sat <= 100)) { out.innerHTML = ul(["Check SpO₂."]); return; }
        const rev = ["eff", "oed", "inf", "anae", "pe"].filter(g);
        if (rev.length && !g("last")) L.push(`Treat reversible causes if consistent with goals: ${rev.map(k => ({ eff: "drain effusion", oed: "diuretic", inf: "antibiotic", anae: "transfusion", pe: "anticoagulation" }[k])).join(", ")} (NICE NG31; Merck).`);
        L.push("Non-drug: sit upright, fan to the face or open window, calm presence, breathing techniques (Merck; NICE).");
        L.push(sat < 90 ? `SpO₂ ${sat}% — oxygen may help hypoxaemia; use nasal cannula (masks may increase agitation) (Merck; NICE: oxygen only if hypoxaemic).` : "Do not start oxygen routinely if not hypoxaemic — a fan works as well (NICE NG31; fan expert).");
        const route = g("swallow") || g("last") ? "SC" : "oral";
        if (v("op") === "none") L.push(`Opioid-naive: <b>low-dose morphine</b> ${route === "oral" ? "1–2.5 mg orally 4-hourly PRN (or 10 mg/24 h modified release)" : "1–2 mg SC 4-hourly PRN"} — reduces breathlessness without harmful respiratory depression (Merck; NICE; doses expert).`);
        else L.push(`On regular morphine${mme > 0 ? ` (${mme} mg/day)` : ""}: a breakthrough dose of ~1/6–1/10 daily dose; dyspnoea may need doses higher than for pain — Merck notes double the usual dose${mme > 0 ? ` (PRN ~${Math.round(mme / 10)}–${Math.round(mme / 6)} mg oral)` : ""} (Merck; fractions expert).`);
        if (g("anx")) L.push(`Anxiety/panic: <b>benzodiazepine</b> — lorazepam 0.5–1 mg SL or midazolam 2.5 mg SC PRN (Merck; NICE: opioid ± benzodiazepine; doses expert).`);
        if (g("last")) L.push("Last days: SC morphine ± midazolam via syringe pump if > 2–3 PRN doses in 24 h (NICE).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lastdays(el, U) {
      el.innerHTML = `<h4>Last days of life: symptom and care checklist</h4>
<div class="row">${num("prn", "PRN doses given in last 24 h", "e.g. 3")}${sel("renal", "Kidney function", [["ok", "Normal / unknown"], ["poor", "Severely impaired (eGFR < 30)"]])}</div>
<div class="checks">${chk("pain", "Pain")}${chk("agit", "Agitation / restlessness")}${chk("delir", "Delirium (confused, hallucinating)")}${chk("secr", "Noisy breathing (secretions)")}${chk("nausea", "Nausea / vomiting")}${chk("breath", "Breathlessness")}${chk("thirst", "Thirst / dry mouth")}${chk("ret", "Distended bladder / constipation")}${chk("family", "Family not yet told death is near")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], prn = parseFloat(v("prn")), renal = v("renal") === "poor";
        if (g("family")) L.push("<b>Tell the person (if they wish) and family</b> that death may be near, explain uncertainty, agree a care plan and preferred place of death (NICE NG31).");
        L.push("Stop non-essential medicines and tests; review at least every 24 h; use SC or IV, never IM (NICE).");
        if (prn >= 3) L.push(`${prn} PRN doses in 24 h — <b>start a syringe pump</b> with the total 24-h dose (NICE: > 2–3 PRN doses).`);
        if (g("pain")) L.push(`Pain: ${renal ? "morphine accumulates in kidney failure — use lower doses/longer intervals or an alternative opioid" : "morphine 2.5–5 mg SC PRN (opioid-naive) or 1/6 of daily dose"}; check for urinary retention as a reversible cause (NICE; doses expert).`);
        if (g("ret")) L.push("Urinary retention or constipation can cause agitation — catheterise/relieve (NICE).");
        if (g("agit")) L.push("Agitation/anxiety: <b>midazolam</b> 2.5–5 mg SC PRN (trial of benzodiazepine) (NICE; dose expert).");
        if (g("delir")) L.push("Delirium: <b>haloperidol</b> 0.5–1.5 mg SC PRN (antipsychotic trial) (NICE; dose expert).");
        if (g("secr")) L.push("Noisy secretions: reassure family it is unlikely to distress the person; reposition; if needed atropine 1% eye drops sublingually, glycopyrronium or hyoscine butylbromide SC; review 4–12-hourly, stop if no effect after 12 h (NICE; sublingual atropine expert).");
        if (g("nausea")) L.push("Nausea: haloperidol 0.5–1.5 mg SC or metoclopramide 10 mg SC (if no obstruction) (Merck; NICE; doses expert).");
        if (g("breath")) L.push("Breathlessness: fan, positioning; morphine ± midazolam (see palliative-breathlessness) (NICE).");
        if (g("thirst")) L.push("Mouth care every 1–2 h, sips; family can help; consider SC fluids trial if thirst/delirium and oral intake inadequate, review 12-hourly (NICE).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    raddermplan(el, U) {
      el.innerHTML = `<h4>Radiation skin reaction</h4>
<div class="row">${sel("gr", "Appearance (RTOG-style)", [["0", "No change / planning prevention"], ["1", "Faint redness, dry peeling, itch"], ["2", "Bright redness, patchy moist peeling (in folds)"], ["3", "Confluent moist peeling outside folds, oedema"], ["4", "Ulceration, bleeding, necrosis"]])}${sel("site", "Site", [["breast", "Breast/chest wall"], ["hn", "Head and neck"], ["pelvis", "Pelvis/perineum"], ["other", "Other"]])}</div>
<div class="checks">${chk("inf", "Pus, spreading redness, fever")}${chk("pain", "Painful")}${chk("dm", "Diabetes / smoker")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], gr = +v("gr"), site = v("site");
        L.push("All patients: wash gently with water and mild soap, pat dry, loose cotton clothing, avoid sun, perfumed products and shaving with blades on the treated area (expert/common practice).");
        if (gr === 0) L.push(`Prevention options with consensus support: ${site === "breast" ? "barrier films (Mepitel/Hydrofilm) for breast, " : ""}topical mometasone or betamethasone, olive oil, photobiomodulation where available (MASCC 2023 via summary).`);
        if (gr === 1) L.push("Dry reaction: moisturiser (plain emollient), mild topical steroid (e.g. hydrocortisone 1% or mometasone) for itch/redness (MASCC; agents expert).");
        if (gr === 2 || gr === 3) L.push("Moist desquamation: non-adherent silicone foam dressings (e.g. Mepilex Lite) (MASCC); saline cleansing; avoid adhesive tapes on skin; analgesia (expert).");
        if (gr === 4) L.push("<b>Ulceration/necrosis</b>: urgent radiation oncology review; treatment may be paused; wound care specialist (expert).");
        if (g("inf")) L.push("Infection: swab, oral flucloxacillin/cloxacillin (expert; see ssti-adult).");
        if (g("pain")) L.push("Pain: paracetamol ± opioid; check fit of clothing/bra (expert).");
        if (site === "hn") L.push("Head and neck: watch for mucositis and swallowing — nutrition support (expert).");
        if (g("dm")) L.push("Diabetes/smoking slow healing — glucose control, stop smoking (expert).");
        L.push("Reactions peak 1–2 weeks after the last fraction and usually heal within 2–4 weeks; late effects (fibrosis, telangiectasia) months later (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
