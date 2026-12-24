/* N-364 calculators: campycalc, steccalc, norocalc, tdcalc, foodpcalc. Sources on each page (CDC Campylobacter, UKHSA/CDC STEC, CDC norovirus, ISTM 2017, CDC foodborne incubation tables). */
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
    campycalc(el, U) {
      build(el, U, "Campylobacter: treat or not", [["days", "Days of symptoms", "e.g. 3"], ["stools", "Stools per day", "e.g. 6"]], [["blood", "Bloody stools"], ["fever", "High fever / septic"], ["preg", "Pregnant"], ["immuno", "Immunocompromised"], ["weak", "New leg weakness or tingling"]], (v, g) => {
        const d = v("days"), s = v("stools"), L = [];
        if (!n(d) || d < 0 || d > 90 || !n(s) || s < 0 || s > 50) return null;
        if (g("weak")) L.push("Possible Guillain-Barré: urgent neurology, FVC monitoring.");
        const tr = g("blood") || g("fever") || g("preg") || g("immuno") || d > 7 || s >= 8;
        L.push(tr ? "Treat: azithromycin 500 mg daily 3 days (children 10 mg/kg); avoid ciprofloxacin unless sensitive." : "No antibiotic needed: fluids, ORS; usually settles within a week.");
        if (g("fever")) L.push("Septic: blood cultures; consider IV therapy.");
        return L;
      });
    },
    steccalc(el, U) {
      build(el, U, "STEC: HUS screen", [["plt", "Platelets (×10⁹/L)", "e.g. 180"], ["hb", "Haemoglobin (g/L)", "e.g. 120"], ["cr", "Creatinine rise from baseline (%)", "e.g. 10"]], [["hbur", "Urine dipstick blood/haemoglobin positive"], ["oligo", "Reduced urine output"], ["neuro", "Seizure, confusion or drowsiness"], ["ldh", "LDH raised / haptoglobin low"]], (v, g) => {
        const p = v("plt"), h = v("hb"), c = v("cr"), L = [];
        if (!n(p) || p < 0 || p > 2000 || !n(h) || h < 20 || h > 250 || !n(c) || c < -50 || c > 2000) return null;
        let f = 0; if (p < 150) f++; if (h < 100 || g("ldh")) f++; if (c >= 50 || g("oligo")) f++;
        if (f === 3) L.push("HUS criteria met (low platelets, haemolysis, kidney injury): admit, paediatric/adult nephrology, fluid balance, avoid platelets unless bleeding.");
        else if (f > 0 || g("hbur")) L.push("Early warning (" + f + "/3 criteria" + (g("hbur") ? ", haemoglobinuria" : "") + "): repeat FBC, film, LDH, creatinine within 12–24 h; IV fluids.");
        else L.push("No HUS features now: continue oral/IV hydration, daily urine dipstick, avoid antibiotics/NSAIDs/loperamide.");
        if (g("neuro")) L.push("Neurological involvement: PICU/ICU, consider plasma exchange/eculizumab (specialist).");
        return L;
      });
    },
    norocalc(el, U) {
      build(el, U, "Norovirus outbreak actions", [["cases", "Number of ill residents/patients", "e.g. 3"], ["staff", "Number of ill staff", "e.g. 1"], ["hrs", "Hours since last new case", "e.g. 24"]], [["frail", "Frail/elderly patients affected"], ["kitchen", "Food handler affected"]], (v, g) => {
        const c = v("cases"), s = v("staff"), h = v("hrs"), L = [];
        if (!n(c) || c < 0 || c > 1000 || !n(s) || s < 0 || s > 1000 || !n(h) || h < 0 || h > 1000) return null;
        const tot = c + s;
        if (tot >= 2) L.push("Outbreak likely (" + tot + " cases): notify infection control/public health; cohort or isolate; close area to admissions; soap-and-water hand-washing; chlorine 1000 ppm cleaning.");
        else if (tot === 1) L.push("Single case: isolate with contact precautions until 48 h symptom-free; heightened surveillance.");
        else L.push("No current cases: standard precautions.");
        if (s > 0) L.push("Exclude ill staff until 48 h after last symptom.");
        if (g("kitchen")) L.push("Food handler: exclude 48 h after symptoms; review food safety.");
        if (g("frail")) L.push("Frail patients: monitor fluid intake, U&E; review diuretics/ACE inhibitors.");
        if (tot >= 2 && h >= 72) L.push("72 h since last case: outbreak can be declared over after terminal clean.");
        return L;
      });
    },
    tdcalc(el, U) {
      build(el, U, "Travellers' diarrhoea advice", [["age", "Age (years)", "e.g. 30"], ["days", "Days of diarrhoea", "e.g. 2"]], [["disabling", "Incapacitating / stops activities"], ["blood", "Blood in stool"], ["fever", "Fever ≥ 38.5 °C"], ["preg", "Pregnant"], ["malaria", "Fever after malaria-area travel"]], (v, g) => {
        const a = v("age"), d = v("days"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(d) || d < 0 || d > 365) return null;
        if (g("malaria")) L.push("Malaria test urgently (RDT/film) before attributing fever to diarrhoea.");
        if (d > 14) { L.push("Persistent (> 14 days): stool microscopy/PCR for Giardia, Cyclospora, amoeba; consider post-infectious IBS."); return L; }
        const sev = g("disabling") || g("blood") || g("fever");
        if (sev) L.push("Severe: azithromycin " + (a < 16 ? "10 mg/kg (max 1 g) single dose" : "1 g single dose (or 500 mg daily 3 days)") + (g("blood") || g("fever") ? "; avoid loperamide alone." : "; loperamide may be added (adults)."));
        else L.push("Mild/moderate: fluids/ORS" + (a >= 12 && !g("preg") ? "; loperamide 4 mg then 2 mg after each loose stool (max 16 mg/day) if moderate." : "; avoid loperamide (child/pregnant)."));
        return L;
      });
    },
    foodpcalc(el, U) {
      build(el, U, "Food poisoning: likely cause", [["hrs", "Hours from eating to symptoms", "e.g. 3"], ["n", "Number of people ill", "e.g. 5"]], [["vomit", "Vomiting predominant"], ["diarr", "Diarrhoea/cramps predominant"], ["flush", "Flushing, burning mouth, headache (fish)"], ["neuro", "Weakness, double vision, swallowing difficulty"], ["mush", "Wild mushrooms eaten"], ["blood", "Bloody diarrhoea"]], (v, g) => {
        const h = v("hrs"), k = v("n"), L = [];
        if (!n(h) || h < 0 || h > 500 || !n(k) || k < 1 || k > 10000) return null;
        if (g("neuro")) L.push("Neurological: botulism (or ciguatera/mushroom) — urgent admission, antitoxin, airway watch.");
        if (g("mush")) L.push("Mushrooms: " + (h >= 6 ? "delayed onset ≥ 6 h — suspect Amanita: LFT, INR, poison centre." : "early onset usually less dangerous; still check LFT."));
        if (g("flush") && h <= 2) L.push("Scombroid (histamine): antihistamine; not an allergy.");
        else if (h < 8 && (g("vomit") || !g("diarr"))) L.push("Onset " + h + " h, vomiting: preformed toxin — S. aureus or B. cereus (rice); fluids, usually settles < 24 h.");
        else if (h >= 6 && h <= 24) L.push("Onset " + h + " h, diarrhoea: C. perfringens or diarrhoeal B. cereus; fluids.");
        else if (h > 24) L.push("Onset > 24 h: infective — Salmonella, Campylobacter, Shigella, STEC, norovirus; stool culture" + (g("blood") ? "; bloody — consider STEC/Shigella." : "."));
        else L.push("Onset " + h + " h: fluids; observe.");
        if (k >= 2) L.push(k + " people ill: report to public health; keep food and stool samples.");
        return L;
      });
    }
  });
})();
