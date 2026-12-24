/* N-314 calculators: akacalc, mlkalkcalc, cswcalc, pgacalc, hypophcalc. Sources on each page (StatPearls/Merck AKA, MAS reviews, CSW reviews/NCS 2023, pyroglutamic reviews, ICI hypophysitis reviews). */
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
    akacalc(el, U) {
      build(el, U, "AKA tool", [["na", "Sodium (mmol/L)", "e.g. 138"], ["cl", "Chloride (mmol/L)", "e.g. 98"], ["hco3", "Bicarbonate (mmol/L)", "e.g. 12"], ["glu", "Glucose (mmol/L)", "e.g. 5.5"], ["bhb", "β-hydroxybutyrate (mmol/L)", "e.g. 5"], ["k", "Potassium (mmol/L)", "e.g. 3.4"]], [["alc", "Recent heavy drinking then vomiting/starvation"], ["dm", "Known diabetes"], ["osm", "Raised osmolar gap"]], (v, g) => {
        const na = v("na"), cl = v("cl"), b = v("hco3"), gl = v("glu"), k = v("bhb"), kk = v("k"), L = [];
        if (![na, cl, b, gl, k, kk].every(n) || na < 90 || na > 190 || cl < 50 || cl > 150 || b < 1 || b > 50 || gl < 0.5 || gl > 100 || k < 0 || k > 20 || kk < 1 || kk > 10) return null;
        const ag = na - cl - b;
        L.push("Anion gap " + ag + (ag > 16 ? " (high)." : "."));
        if (g("osm")) L.push("Raised osmolar gap: exclude methanol/ethylene glycol urgently.");
        if (gl >= 14 || g("dm")) L.push("Glucose " + gl + (g("dm") ? " with diabetes" : "") + ": consider DKA — DKA protocol if glucose high.");
        else if (k >= 3 && g("alc")) L.push("AKA likely (BHB " + k + ", glucose " + gl + "): thiamine IV then 5% dextrose in 0.9% saline; no insulin.");
        else L.push("Ketosis " + (k >= 3 ? "significant" : "mild") + ": consider starvation ketosis/other causes.");
        if (kk < 3) L.push("K " + kk + ": replace potassium before/with dextrose.");
        L.push("Check Mg, PO₄ (replace), lipase, lactate; screen withdrawal and refeeding risk.");
        return L;
      });
    },
    mlkalkcalc(el, U) {
      build(el, U, "MAS tool", [["ca", "Adjusted calcium (mmol/L)", "e.g. 3.3"], ["hco3", "Bicarbonate (mmol/L)", "e.g. 32"], ["cr", "Creatinine (µmol/L)", "e.g. 180"], ["pth", "PTH (pmol/L)", "e.g. 0.8"]], [["calc", "Calcium carbonate/antacid use"], ["vitd", "Vitamin D/alfacalcidol"], ["thz", "Thiazide/ACE inhibitor"], ["malig", "Malignancy suspected"]], (v, g) => {
        const ca = v("ca"), b = v("hco3"), cr = v("cr"), p = v("pth"), L = [];
        if (![ca, b, cr, p].every(n) || ca < 1 || ca > 6 || b < 1 || b > 60 || cr < 10 || cr > 2000 || p < 0 || p > 300) return null;
        if (ca <= 2.6) { L.push("Calcium " + ca + " not raised."); return L; }
        L.push("Hypercalcaemia " + ca + (ca >= 3.5 ? " (severe)." : ca >= 3 ? " (moderate)." : " (mild)."));
        if (p > 3) L.push("PTH not suppressed (" + p + "): primary hyperparathyroidism/FHH more likely.");
        else if (b > 29 && g("calc")) L.push("Suppressed PTH + alkalosis (HCO₃ " + b + ") + calcium intake: milk-alkali syndrome.");
        else L.push("Suppressed PTH: malignancy, vitamin D excess, granulomatous disease, MAS — investigate.");
        if (g("malig")) L.push("Malignancy suspected: PTHrP, myeloma screen, imaging.");
        L.push("Stop calcium/antacids" + (g("vitd") ? ", vitamin D" : "") + (g("thz") ? ", thiazide/ACEi" : "") + "; IV 0.9% saline; recheck Ca 12–24 h.");
        if (cr > 300 || ca >= 3.5) L.push("Severe: monitor ECG; avoid early bisphosphonate (rebound hypocalcaemia); renal team if AKI worsens.");
        return L;
      });
    },
    cswcalc(el, U) {
      build(el, U, "CSW vs SIADH tool", [["na", "Serum sodium (mmol/L)", "e.g. 127"], ["una", "Urine sodium (mmol/L)", "e.g. 80"], ["bal", "24-h fluid balance (mL; negative if loss)", "e.g. -800"]], [["hypo", "Clinical hypovolaemia (postural drop, ↓CVP)"], ["sah", "Subarachnoid haemorrhage"], ["cort", "Low cortisol"], ["sympt", "Seizure/reduced GCS"]], (v, g) => {
        const na = v("na"), u = v("una"), bl = v("bal"), L = [];
        if (![na, u, bl].every(n) || na < 90 || na > 180 || u < 0 || u > 400 || bl < -20000 || bl > 20000) return null;
        if (na >= 135) { L.push("Sodium normal."); return L; }
        if (g("sympt") && na < 130) L.push("Symptomatic: 3% saline 150 mL bolus (repeat up to ×2), aim +4–6 mmol/L.");
        if (g("cort")) L.push("Low cortisol: hydrocortisone — glucocorticoid deficiency can mimic SIADH.");
        if (u < 30) L.push("Urine Na < 30: extrarenal loss or low intake — not CSW/SIADH.");
        else if (g("hypo") || bl < -500) L.push("High urine Na + hypovolaemia/negative balance: cerebral salt wasting — isotonic/hypertonic saline, salt tablets, consider fludrocortisone.");
        else L.push("High urine Na + euvolaemia: SIADH" + (g("sah") ? " — but do NOT fluid-restrict after SAH; use saline/salt." : " — fluid restriction."));
        L.push("Correct ≤ 8–10 mmol/L per 24 h; check sodium 6-hourly.");
        return L;
      });
    },
    pgacalc(el, U) {
      build(el, U, "Pyroglutamic tool", [["na", "Sodium (mmol/L)", "e.g. 140"], ["cl", "Chloride (mmol/L)", "e.g. 105"], ["hco3", "Bicarbonate (mmol/L)", "e.g. 12"], ["lac", "Lactate (mmol/L)", "e.g. 1.2"]], [["para", "Regular paracetamol"], ["fluc", "Flucloxacillin/β-lactamase-resistant penicillin or vigabatrin"], ["ket", "Ketones raised"], ["osm", "Osmolar gap raised"], ["uraem", "Severe renal failure (urea > 30)"], ["risk", "Frail/malnourished/septic/female"]], (v, g) => {
        const na = v("na"), cl = v("cl"), b = v("hco3"), la = v("lac"), L = [];
        if (![na, cl, b, la].every(n) || na < 90 || na > 190 || cl < 50 || cl > 150 || b < 1 || b > 50 || la < 0 || la > 30) return null;
        const ag = na - cl - b;
        L.push("Anion gap " + ag + ".");
        if (ag <= 16) { L.push("Not high anion gap."); return L; }
        const expl = [];
        if (la >= 4) expl.push("lactate"); if (g("ket")) expl.push("ketones"); if (g("osm")) expl.push("toxic alcohol"); if (g("uraem")) expl.push("uraemia");
        if (expl.length) L.push("Explained by: " + expl.join(", ") + " — treat accordingly.");
        if (!expl.length && g("para")) L.push("Unexplained HAGMA on paracetamol" + (g("fluc") ? " + flucloxacillin" : "") + ": likely pyroglutamic acidosis — stop paracetamol" + (g("fluc") ? ", switch antibiotic if possible" : "") + "; urine organic acids; consider NAC.");
        else if (!expl.length) L.push("Unexplained HAGMA: salicylate, D-lactate, 5-oxoproline (drug history), iron, metformin.");
        if (g("risk")) L.push("Glutathione-depletion risk factors present.");
        return L;
      });
    },
    hypophcalc(el, U) {
      build(el, U, "Hypophysitis tool", [["cort", "9 am cortisol (nmol/L)", "e.g. 90"], ["na", "Sodium (mmol/L)", "e.g. 130"]], [["ici", "On checkpoint inhibitor (anti-CTLA-4)"], ["pd1", "On PD-1/PD-L1 inhibitor"], ["peri", "Late pregnancy/postpartum"], ["lowt4", "Low fT4 with low/normal TSH"], ["vis", "Visual field loss/severe headache"], ["di", "Polyuria/dilute urine"]], (v, g) => {
        const c = v("cort"), na = v("na"), L = [];
        if (!n(c) || c < 0 || c > 2000 || !n(na) || na < 90 || na > 190) return null;
        if (c < 100) L.push("Cortisol " + c + ": adrenal insufficiency — start hydrocortisone now (IV if unwell).");
        else if (c < 350) L.push("Cortisol " + c + ": equivocal — ACTH, short Synacthen (if > 4–6 weeks), cover if symptomatic.");
        else L.push("Cortisol " + c + ": ACTH axis likely intact.");
        if (g("lowt4")) L.push("Central hypothyroidism: start thyroxine only AFTER glucocorticoid.");
        if (g("ici") || g("pd1") || g("peri")) L.push((g("ici") ? "Anti-CTLA-4" : g("pd1") ? "PD-1/PD-L1 (often isolated ACTH deficiency)" : "Peripartum lymphocytic") + " hypophysitis likely if deficits: MRI pituitary (may be normal).");
        if (g("vis")) L.push("Mass effect: high-dose glucocorticoid, urgent visual fields, neurosurgery.");
        if (g("di")) L.push("Diabetes insipidus: paired osmolalities; desmopressin.");
        if (na < 133) L.push("Na " + na + ": often corrects with hydrocortisone.");
        L.push("Steroid emergency card + sick-day rules; ACTH deficit usually permanent.");
        return L;
      });
    }
  });
})();
