/* Calculators for batch N-89 (9 Dec 2026): mccheck, hhtcrit, fourts, sathyro, emplan.
   Sources as named on each page: Egbo 2026 + Lagarteira 2026; Merck HHT (Curaçao); Merck HIT (4Ts, published Lo et al. scoring);
   Merck subacute thyroiditis; Merck erythema multiforme + DermNet. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    mccheck(el, U) {
      el.innerHTML = `<h4>Chronic watery diarrhoea: microscopic colitis?</h4>
<div class="checks">${chk("watery", "Watery, non-bloody diarrhoea > 4 weeks")}${chk("old", "Age over 50 / woman")}${chk("drug", "On PPI, NSAID or SSRI")}${chk("smoke", "Smoker")}${chk("normal", "Colonoscopy looked normal")}${chk("biopsy", "Biopsies taken and confirm microscopic colitis")}${chk("blood", "Blood in stool / weight loss / anaemia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("blood")) L.push("<b>Alarm features — not typical of microscopic colitis; investigate for IBD or cancer.</b>");
        if (g("biopsy")) {
          L.push("Confirmed: <b>budesonide 9 mg daily</b> (Egbo 2026; Lagarteira 2026).");
          if (g("drug")) L.push("Review and withdraw PPI/NSAID/SSRI if clinically appropriate (Egbo 2026).");
          if (g("smoke")) L.push("Stop smoking (Egbo 2026).");
          L.push("Persistent symptoms: check bile acid diarrhoea and coeliac disease (Egbo 2026).");
        } else if (g("watery")) {
          L.push(g("normal") ? "<b>Normal colonoscopy without biopsies does not exclude it — biopsy from several sites</b> (Egbo 2026)." : "Colonoscopy with biopsies from several colonic sites (Egbo 2026).");
          L.push("Also: stool infection tests, coeliac serology (Egbo 2026).");
          if (g("drug")) L.push("PPI/NSAID/SSRI use raises suspicion (Egbo 2026).");
        } else L.push("Tick the features.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hhtcrit(el, U) {
      el.innerHTML = `<h4>Curaçao criteria for HHT</h4>
<div class="checks">${chk("epi", "Spontaneous, recurrent nosebleeds")}${chk("tel", "Multiple telangiectases at typical sites (lips, mouth, fingers, nose)")}${chk("visc", "Visceral lesions (GI telangiectases; lung, brain, liver or spinal AVM)")}${chk("fam", "First-degree relative with HHT")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = ["epi", "tel", "visc", "fam"].filter(k => U.$(`[data-k=${k}]`, el).checked).length, L = [];
        L.push(`Criteria met: <b>${n}/4</b> — ` + (n >= 3 ? "<b>definite HHT</b>" : n === 2 ? "<b>possible HHT</b>" : "HHT unlikely") + " (Merck).");
        if (n >= 2) L.push("Iron/haemoglobin check; tranexamic acid for bleeding; screen for lung and brain AVMs; air filters on IV lines (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fourts(el, U) {
      el.innerHTML = `<h4>4Ts score for HIT</h4>
<div class="row">${sel("t1", "Thrombocytopenia", [["2", "Fall > 50% and nadir ≥ 20 ×10⁹/L (2)"], ["1", "Fall 30–50% or nadir 10–19 (1)"], ["0", "Fall < 30% or nadir < 10 (0)"]])}
${sel("t2", "Timing of fall", [["2", "Day 5–10, or ≤ 1 day if heparin in past 30 days (2)"], ["1", "Probably day 5–10 but unclear, after day 10, or ≤ 1 day with heparin 30–100 days ago (1)"], ["0", "Before day 4 with no recent heparin (0)"]])}
${sel("t3", "Thrombosis", [["2", "New confirmed thrombosis, skin necrosis, or systemic reaction after heparin bolus (2)"], ["1", "Progressive/recurrent or suspected thrombosis (1)"], ["0", "None (0)"]])}
${sel("t4", "Other cause of low platelets", [["2", "None apparent (2)"], ["1", "Possible (1)"], ["0", "Definite (0)"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        let s = 0; for (const k of ["t1", "t2", "t3", "t4"]) s += +U.$(`[data-k=${k}]`, el).value;
        const L = [];
        const band = s <= 3 ? "low" : s <= 5 ? "intermediate" : "high";
        L.push(`4Ts score <b>${s}/8 — ${band} probability</b> (Merck bands: 0–3 low, 4–5 intermediate, 6–8 high).`);
        if (s >= 4) L.push("<b>Stop all heparin (including LMWH and flushes); start non-heparin anticoagulant</b> (argatroban, bivalirudin, fondaparinux, apixaban or rivaroxaban); send PF4–heparin antibody; no routine platelets; warfarin only after recovery (Merck).");
        else L.push("HIT unlikely — look for another cause of thrombocytopenia (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    sathyro(el, U) {
      el.innerHTML = `<h4>Painful thyroid: subacute thyroiditis?</h4>
<div class="checks">${chk("tender", "Tender thyroid, pain to jaw/ears")}${chk("uri", "Recent viral upper respiratory infection")}${chk("t4", "High free T4 / low TSH")}${chk("esr", "High ESR")}${chk("severe", "High fever, marked tachycardia or severe pain")}${chk("palp", "Palpitations / tremor")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["tender", "uri", "t4", "esr"].filter(g).length;
        if (!g("tender")) L.push("Thyroid tenderness is the key finding — palpate the thyroid (Merck).");
        L.push(n >= 3 ? "<b>Fits subacute thyroiditis</b> (Merck)." : `${n}/4 typical features — consider other causes of neck pain/thyrotoxicosis.`);
        if (g("tender")) L.push(g("severe") ? "Moderate/severe: <b>prednisone 15–30 mg once daily, taper over 3–4 weeks</b> (Merck)." : "Mild: high-dose aspirin or NSAID (Merck).");
        if (g("palp")) L.push("Beta-blocker for hyperthyroid symptoms (Merck).");
        L.push("Recheck thyroid function — a transient hypothyroid phase may follow (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    emplan(el, U) {
      el.innerHTML = `<h4>Target rash: erythema multiforme or SJS?</h4>
<div class="checks">${chk("target", "Typical target/iris lesions")}${chk("hsv", "Cold sore before rash")}${chk("mucosa", "Mouth/genital/eye lesions")}${chk("trunk", "Widespread purpuric macules and blisters on trunk/face")}${chk("drug", "New drug in past weeks (e.g. allopurinol, anticonvulsant, sulfonamide)")}${chk("recur", "Frequent recurrences")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("trunk")) L.push("<b>Pattern suggests Stevens-Johnson syndrome — stop suspect drugs, urgent referral</b> (Merck).");
        else if (g("target")) L.push(`Erythema multiforme ${g("mucosa") ? "<b>major</b> (mucosal involvement)" : "minor"} (DermNet); usually resolves in ~4 weeks.`);
        else L.push("Look for target lesions with three zones (Merck).");
        if (g("drug")) L.push("Drug cause possible — stop the suspect drug (Merck).");
        if (g("mucosa")) L.push("Mouth care and fluids; eye involvement needs ophthalmology.");
        if (g("recur") && (g("hsv") || g("target"))) L.push("Recurrent: aciclovir 400 mg every 12 h (or valaciclovir 500 mg / famciclovir 250 mg every 12 h) for 6 months (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
