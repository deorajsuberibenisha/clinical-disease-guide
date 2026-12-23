/* N-285 calculators: tlscalc, svccalc, mfwcalc, lymphvolcalc, pourcalc. Sources on each page (Cairo-Bishop/NHS Scotland, SVCO reviews, EONS palliative wound care, ISL 2023, POUR reviews). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    tlscalc(el, U) {
      build(el, U, "TLS criteria calculator (Cairo–Bishop)", [["ua", "Uric acid (µmol/L)", "e.g. 500"], ["k", "Potassium (mmol/L)", "e.g. 6.2"], ["po", "Phosphate (mmol/L)", "e.g. 1.6"], ["ca", "Corrected calcium (mmol/L)", "e.g. 1.8"], ["cr", "Creatinine as multiple of ULN", "e.g. 1.2"]], [["child", "Child"], ["chg", "Values changed ≥ 25% from baseline (count as abnormal)"], ["arr", "Arrhythmia/sudden death"], ["sz", "Seizure"], ["g6pd", "G6PD deficient/unknown"]], (v, g) => {
        const ua = v("ua"), k = v("k"), po = v("po"), ca = v("ca"), cr = v("cr"), L = [];
        if (!n(ua) || ua < 0 || ua > 3000 || !n(k) || k < 1 || k > 12 || !n(po) || po < 0 || po > 10 || !n(ca) || ca < 0.5 || ca > 5 || !n(cr) || cr < 0 || cr > 20) return null;
        const ab = [];
        if (ua >= 476) ab.push("urate"); if (k >= 6) ab.push("K"); if (po >= (g("child") ? 2.1 : 1.45)) ab.push("phosphate"); if (ca <= 1.75) ab.push("calcium");
        const lab = ab.length >= 2 || (g("chg") && ab.length >= 1);
        L.push("Abnormal: " + (ab.length ? ab.join(", ") : "none") + " (" + ab.length + "/4)" + (g("chg") ? " + ≥ 25% change reported" : "") + ".");
        const clin = lab && (cr >= 1.5 || g("arr") || g("sz"));
        L.push(clin ? "CLINICAL TLS: ICU/renal team; cardiac monitoring; consider renal replacement therapy." : lab ? "LABORATORY TLS: admit, treat as high risk — hydration, treatment-dose rasburicase, 6-hourly labs." : "TLS criteria not met — continue prophylaxis and monitoring per risk.");
        if (k >= 6) L.push("Hyperkalaemia " + k + ": ECG; calcium gluconate if ECG changes; insulin–glucose; salbutamol; binder" + (k >= 6.5 ? "; dialysis if refractory." : "."));
        if (ca <= 1.75) L.push("Hypocalcaemia: treat only if symptomatic (tetany, arrhythmia) — calcium may precipitate with phosphate.");
        if (g("g6pd") && (lab || ua >= 476)) L.push("G6PD deficient/unknown: AVOID rasburicase (haemolysis, methaemoglobinaemia) — use allopurinol, check G6PD.");
        L.push("No urine alkalinisation.");
        return L;
      });
    },
    svccalc(el, U) {
      build(el, U, "SVCO severity tool", [["age", "Age (years)", "e.g. 60"], ["wk", "Duration of symptoms (weeks)", "e.g. 2"]], [["face", "Facial/neck/arm swelling or distended veins"], ["strid", "Stridor or laryngeal oedema"], ["cns", "Confusion, reduced consciousness (cerebral oedema)"], ["hypo", "Syncope or hypotension"], ["line", "Central line, pacemaker or dialysis catheter"], ["tissue", "Histology already known"], ["lymph", "Lymphoma or germ cell tumour suspected/known"]], (v, g) => {
        const a = v("age"), w = v("wk"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 0 || w > 520) return null;
        const life = g("strid") || g("cns") || g("hypo");
        if (life) L.push("LIFE-THREATENING SVCO: sit upright, oxygen, airway team; urgent endovascular stenting (may precede histology); dexamethasone for airway oedema.");
        else if (g("face")) L.push("SVCO without life-threatening features: contrast CT chest, tissue diagnosis, then cause-directed treatment.");
        else L.push("Tick clinical features for a severity assessment.");
        if (!g("tissue") && !life) L.push("Obtain histology BEFORE steroids" + (g("lymph") ? " — especially important when lymphoma is suspected." : "."));
        if (g("tissue") && g("lymph")) L.push("Chemosensitive tumour: urgent chemotherapy ± steroids.");
        if (g("line")) L.push("Device-related: Doppler/CT venography, anticoagulation, consider line removal or catheter-directed thrombolysis.");
        if (w <= 1 && !g("line")) L.push("Rapid onset (< 1 week): fewer collaterals — higher risk; monitor closely.");
        return L;
      });
    },
    mfwcalc(el, U) {
      build(el, U, "Fungating wound care planner", [["pain", "Pain score at dressing change (0–10)", "e.g. 6"], ["chg", "Dressing changes per day", "e.g. 2"]], [["odour", "Malodour"], ["exud", "Heavy exudate"], ["bleed", "Bleeding/oozing"], ["vessel", "Wound near major vessel"], ["itch", "Pruritus"], ["inf", "Spreading erythema/fever (infection)"], ["psy", "Distress, isolation, body-image concerns"]], (v, g) => {
        const p = v("pain"), c = v("chg"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(c) || c < 0 || c > 10) return null;
        if (g("odour")) L.push("Odour: cleanse (saline/shower), topical metronidazole gel or oral metronidazole, charcoal dressing.");
        if (g("exud") || c >= 2) L.push("Exudate: superabsorbent/foam/alginate dressing; barrier film to surrounding skin" + (c >= 2 ? "; aim to reduce changes to ≤ 1/day." : "."));
        if (g("bleed")) L.push("Bleeding: non-adherent dressing, moisten before removal; alginate; tranexamic acid- or adrenaline (1:1000)-soaked gauze; oral tranexamic acid; palliative radiotherapy.");
        if (g("vessel")) L.push("Catastrophic bleed risk: plan with family — dark towels, crisis midazolam, stay with patient.");
        if (p >= 4) L.push("Pain " + p + "/10: short-acting opioid 20–30 min before dressing; consider topical morphine gel; neuropathic agents if burning.");
        if (g("itch")) L.push("Pruritus: emollient around wound; consider antihistamine.");
        if (g("inf")) L.push("Cellulitis: systemic antibiotics.");
        if (g("psy")) L.push("Psychosocial support; discreet dressings; palliative care team.");
        L.push("Consider oncology referral for palliative radiotherapy/systemic therapy.");
        return L;
      });
    },
    lymphvolcalc(el, U) {
      build(el, U, "Limb volume and stage calculator", [["aff", "Affected limb volume (mL)", "e.g. 2600"], ["un", "Unaffected limb volume (mL)", "e.g. 2100"]], [["pit", "Pitting oedema"], ["elev", "Reduces with elevation"], ["fib", "Fibrosis / non-pitting"], ["skin", "Papillomatosis, hyperkeratosis, elephantiasis"], ["cell", "≥ 2 cellulitis episodes in a year"], ["red", "New rapid swelling, pain or nodules (recurrence/DVT?)"]], (v, g) => {
        const a = v("aff"), u = v("un"), L = [];
        if (!n(a) || !n(u) || a <= 0 || u <= 0 || a > 50000 || u > 50000) return null;
        const ex = (a - u) / u * 100;
        L.push("Excess volume " + Math.round(a - u) + " mL (" + ex.toFixed(1) + "%): " + (ex < 0 ? "affected limb smaller — check measurements." : ex < 20 ? "mild (< 20%)." : ex <= 40 ? "moderate (20–40%)." : "severe (> 40%)."));
        const st = g("skin") ? "III" : g("fib") || (g("pit") && !g("elev")) ? "II" : g("pit") ? "I" : "0/I (subclinical or minimal)";
        L.push("ISL stage (clinical): " + st + ".");
        L.push(st === "III" || st === "II" ? "Complete decongestive therapy (MLD, multilayer bandaging, exercise, skin care) then compression garments." : "Compression garment, exercise, skin care, weight management.");
        if (g("cell")) L.push("Recurrent cellulitis: prophylactic penicillin; standby antibiotics.");
        if (g("red")) L.push("RED FLAG: exclude cancer recurrence and DVT before attributing to lymphoedema.");
        L.push("Avoid diuretics.");
        return L;
      });
    },
    pourcalc(el, U) {
      build(el, U, "POUR action tool", [["vol", "Bladder scan volume (mL)", "e.g. 650"], ["hrs", "Hours since surgery/catheter removal without voiding", "e.g. 6"], ["age", "Age (years)", "e.g. 68"]], [["sym", "Suprapubic discomfort/agitation"], ["male", "Male"], ["rep", "Second episode of retention"], ["spinal", "Spinal/epidural anaesthesia"], ["daycase", "Day-case surgery"]], (v, g) => {
        const vol = v("vol"), h = v("hrs"), a = v("age"), L = [];
        if (!n(vol) || vol < 0 || vol > 3000 || !n(h) || h < 0 || h > 96 || !n(a) || a < 16 || a > 110) return null;
        if (vol >= 1000 || (g("rep") && vol >= 600)) L.push("Indwelling catheter (volume " + vol + " mL" + (g("rep") ? ", repeat retention" : "") + "); TWOC in 24–72 h" + (g("male") ? "; start tamsulosin." : "."));
        else if (vol >= 600 || (g("sym") && vol >= 400)) L.push("In–out (intermittent) catheterisation; rescan in 4–6 h" + (g("male") ? "; consider tamsulosin." : "."));
        else L.push("Volume " + vol + " mL: encourage voiding (privacy, standing, analgesia); rescan in 1–2 h" + (h >= 8 ? " — no void ≥ 8 h: review, low threshold to catheterise." : "."));
        if (g("daycase") && vol < 600 && !g("sym") && !g("spinal")) L.push("Low-risk day case: may discharge per protocol with advice to return if unable to void within 8 h.");
        if (a >= 50 && g("male")) L.push("Older man: check BPH history, stop anticholinergics, urology follow-up if TWOC fails.");
        return L;
      });
    }
  });
})();
