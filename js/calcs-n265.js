/* N-265 calculators: inhalercalc, pncalc, allergytestcalc, attdilicalc, pregvaxcalc. Sources on each page (GINA/GOLD/ERS-ISAM, NICE CG32/ESPEN, NICE CG116/EAACI, ATS 2006, WHO/handbook maternal immunisation). */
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
    inhalercalc(el, U) {
      build(el, U, "Inhaler device selector", [["age", "Age (years)", "e.g. 8"]], [["fast", "Can take a fast, forceful, deep breath (≥ 30–60 L/min)"], ["coord", "Can coordinate pressing and breathing in slowly"], ["acute", "Acute attack / very breathless now"], ["dex", "Poor hand strength or dexterity (arthritis)"], ["cog", "Cognitive impairment"], ["ics", "Device contains inhaled corticosteroid"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 110) return null;
        if (g("acute")) L.push("Acute: pMDI + spacer (salbutamol 4–10 puffs, one at a time, 5–6 tidal breaths each) — as effective as a nebuliser for most; nebuliser if unable or life-threatening.");
        if (a < 4) L.push("Under 4: pMDI + spacer with tight-fitting face mask; tidal breathing 5–6 breaths per puff (or 30 s).");
        else if (a < 6 || g("cog")) L.push((a < 6 ? "Age 4–5" : "Cognitive impairment") + ": pMDI + spacer with mouthpiece (mask if unable to seal), carer-assisted.");
        else if (g("fast") && !g("acute")) L.push("Dry powder inhaler suitable (fast, deep breath; don't exhale into device); pMDI + spacer remains an alternative.");
        else L.push("pMDI + spacer (slow deep breath, 10-s hold) or soft mist inhaler; DPI not suitable without a strong inspiratory flow.");
        if (a >= 6 && !g("coord") && !g("acute")) L.push("Coordination problem: always use a spacer, or a breath-actuated MDI / soft mist inhaler.");
        if (g("dex")) L.push("Dexterity: breath-actuated device, soft mist with aid, or inhaler grip aid (Haleraid).");
        if (g("ics")) L.push("After ICS: rinse mouth and spit (thrush, hoarseness).");
        L.push("Use the same device type for all inhalers where possible; watch technique (teach-back) at every visit; wash spacer monthly and air-dry.");
        return L;
      });
    },
    pncalc(el, U) {
      build(el, U, "PN daily requirements (adult)", [["wt", "Weight (kg)", "e.g. 60"], ["bmi", "BMI (kg/m²)", "e.g. 17"], ["days", "Days with little or no intake", "e.g. 7"]], [["icu", "Critically ill / burns / major sepsis"], ["refeed", "Low K, PO₄ or Mg before feeding, or > 15% weight loss in 3–6 months"], ["renal", "Fluid restriction (heart/renal failure)"]], (v, g) => {
        const w = v("wt"), b = v("bmi"), d = v("days"), L = [];
        if (!n(w) || w < 25 || w > 250 || !n(b) || b < 10 || b > 70 || !n(d) || d < 0 || d > 365) return null;
        const high = b < 16 || d > 10 || g("refeed") || (b < 18.5 && d > 5);
        const kcal = high ? [10, 20] : [25, 30], prot = g("icu") ? [1.3, 2.0] : [0.8, 1.5];
        L.push("Energy: " + Math.round(w * kcal[0]) + "–" + Math.round(w * kcal[1]) + " kcal/day (" + kcal[0] + "–" + kcal[1] + " kcal/kg" + (high ? ", REFEEDING RISK — start low, build up over 4–7 days" : "") + ").");
        L.push("Protein: " + Math.round(w * prot[0]) + "–" + Math.round(w * prot[1]) + " g/day (" + prot[0] + "–" + prot[1] + " g/kg).");
        L.push("Fluid: " + Math.round(w * (g("renal") ? 25 : 30)) + "–" + Math.round(w * (g("renal") ? 25 : 35)) + " mL/day (" + (g("renal") ? "restricted — adjust to balance" : "30–35 mL/kg") + "). Na and K ≈ " + Math.round(w) + " mmol/day each.");
        L.push("Glucose ceiling ≈ " + Math.round(w * 5 * 1.44) + " g/day (5 mg/kg/min); lipid ≤ " + Math.round(w * 1.5) + " g/day.");
        if (high) L.push("Before feeding: thiamine 200–300 mg daily (+ vitamin B co-strong); replace K, PO₄, Mg; check PO₄/K/Mg daily for the first week.");
        if (b < 16 || (b < 18.5 && d > 5)) L.push("Malnourished: PN warranted if gut unusable for > 3–5 days.");
        L.push("Dedicated central lumen; glucose 4–6-hourly initially; weekly LFT, TG, FBC. Prefer enteral if the gut works.");
        return L;
      });
    },
    allergytestcalc(el, U) {
      build(el, U, "Allergy test interpreter", [["spt", "Skin prick wheal minus negative control (mm; 0 if not done)", "e.g. 5"], ["sige", "Specific IgE (kU/L; 0 if not done)", "e.g. 2.5"]], [["hist", "Reaction within 2 h of exposure (hives, vomiting, wheeze, anaphylaxis)"], ["tol", "Currently eats the food without symptoms"], ["ah", "Took antihistamine in last 3–7 days before SPT"], ["poscon", "Histamine positive control was negative"], ["peanut", "Peanut: Ara h 2 positive"], ["severe", "Previous anaphylaxis to it"]], (v, g) => {
        const s = v("spt"), e = v("sige"), L = [];
        if (!n(s) || s < 0 || s > 50 || !n(e) || e < 0 || e > 1000) return null;
        const sens = s >= 3 || e >= 0.35;
        if (g("poscon") || g("ah")) L.push("SPT INVALID (" + (g("poscon") ? "negative histamine control" : "recent antihistamine") + ") — repeat off antihistamines or use specific IgE.");
        if (g("tol")) { L.push("Tolerates the food: " + (sens ? "sensitised but NOT allergic — keep eating it regularly." : "not allergic.")); return L; }
        if (!g("hist")) L.push("No IgE-type history: positive tests likely reflect sensitisation only — avoid testing/panels; do not exclude foods on test alone.");
        if (g("hist") && sens) {
          const strong = s >= 8 || e >= 15 || g("peanut");
          L.push(strong ? "Consistent history + strongly positive test: IgE-mediated allergy confirmed — avoid, written emergency plan" + (g("severe") || g("peanut") ? ", adrenaline auto-injector" : "") + "." : "History + positive test: allergy likely — avoid; oral food challenge if uncertain or to check resolution.");
        } else if (g("hist") && !sens && (s > 0 || e > 0)) L.push("Suggestive history but negative test: consider non-IgE reaction, other trigger, or supervised oral food challenge (false negatives occur).");
        if (!sens && s === 0 && e === 0) L.push("No results entered: choose SPT (in facility with adrenaline) or sIgE if extensive eczema, dermatographism or antihistamines.");
        L.push("Never use IgG/IgG4 food panels. After anaphylaxis: tryptase at 1–2 h and baseline ≥ 24 h.");
        return L;
      });
    },
    attdilicalc(el, U) {
      build(el, U, "TB drug liver injury", [["alt", "ALT (IU/L)", "e.g. 160"], ["uln", "ALT upper limit of normal (IU/L)", "e.g. 40"], ["bili", "Bilirubin (µmol/L)", "e.g. 15"]], [["sym", "Symptoms: nausea, vomiting, abdominal pain, anorexia"], ["jaund", "Jaundice"], ["inr", "INR > 1.5 or confusion (liver failure)"], ["severe", "Severe/infectious TB (smear-positive, miliary, CNS)"], ["stopped", "Drugs already stopped — ALT now falling"]], (v, g) => {
        const a = v("alt"), u = v("uln"), b = v("bili"), L = [];
        if (!n(a) || a < 0 || a > 20000 || !n(u) || u < 10 || u > 100 || !n(b) || b < 0 || b > 1000) return null;
        const x = a / u;
        L.push("ALT = " + x.toFixed(1) + " × ULN.");
        if (g("inr")) { L.push("ACUTE LIVER FAILURE: stop all hepatotoxic TB drugs, urgent transfer to liver unit; never rechallenge the culprit."); }
        if (g("stopped")) {
          if (x < 2 && b <= 21) L.push("ALT < 2× ULN, bilirubin normal: reintroduce one drug at a time every 3–7 days with LFT before each — rifampicin (+ ethambutol) first, then isoniazid; consider omitting pyrazinamide (then 9 months RH(E)).");
          else L.push("Not yet: wait until ALT < 2× ULN and bilirubin normal; repeat LFT weekly.");
          return L;
        }
        const stop = (x >= 3 && (g("sym") || g("jaund"))) || x >= 5 || g("jaund") || b > 40;
        if (stop) {
          L.push("STOP isoniazid, rifampicin and pyrazinamide (" + (x >= 5 ? "ALT ≥ 5× ULN" : g("jaund") || b > 40 ? "jaundice/bilirubin > 2× ULN" : "ALT ≥ 3× ULN with symptoms") + ").");
          L.push("Exclude viral hepatitis (HAV, HBV, HCV, HEV), alcohol, other drugs; ultrasound.");
          if (g("severe")) L.push("Severe/infectious TB: interim non-hepatotoxic regimen — ethambutol + levofloxacin/moxifloxacin + streptomycin/amikacin (or linezolid); specialist advice.");
          else L.push("Non-severe TB: can hold all TB drugs until LFT recovers.");
        } else if (x >= 2) L.push("ALT 2–5× ULN without symptoms/jaundice: continue treatment, repeat LFT in 1 week, counsel to report symptoms.");
        else L.push("ALT < 2× ULN: continue; routine monitoring if high risk.");
        return L;
      });
    },
    pregvaxcalc(el, U) {
      build(el, U, "Vaccines in pregnancy", [["ga", "Gestation (weeks)", "e.g. 24"], ["td", "Previous tetanus doses (lifetime, incl. childhood)", "e.g. 3"]], [["flu", "Influenza season / vaccine available"], ["rsv", "Maternal RSV vaccine available"], ["rubneg", "Rubella or varicella non-immune"], ["bite", "Dog/animal bite (rabies exposure)"], ["hbv", "Hepatitis B non-immune with risk factors"], ["mmr", "Received MMR/varicella vaccine recently (inadvertent)"]], (v, g) => {
        const ga = v("ga"), t = v("td"), L = [];
        if (!n(ga) || ga < 1 || ga > 42 || !n(t) || t < 0 || t > 10) return null;
        if (t === 0) L.push("Tetanus: unimmunised — Td now, 2nd dose ≥ 4 weeks later (≥ 2 weeks before delivery); then boosters to complete 5 doses.");
        else if (t < 5) L.push("Tetanus: " + t + " previous dose(s) — give Td booster now (aim for 5 lifetime doses; per national schedule).");
        else L.push("Tetanus: 5 doses — protected; no further Td needed (Tdap for pertussis still recommended).");
        if (g("flu")) L.push("Influenza (inactivated): give now — any trimester.");
        if (ga < 16) L.push("Pertussis (Tdap): due from ~16 weeks (ideally 20–32; US 27–36) — plan at a later visit.");
        else if (ga <= 36) L.push("Pertussis (Tdap): give now (each pregnancy" + (ga > 32 ? "; late but still worthwhile" : "") + ").");
        else L.push("Pertussis: > 36 weeks — still give (less infant protection), and vaccinate household/infant on schedule.");
        if (g("rsv")) L.push(ga >= 28 && ga <= 36 ? "RSV vaccine: give now (single dose, product window ~28–36 weeks)." : ga < 28 ? "RSV vaccine: due at ~28–36 weeks." : "RSV vaccine: window passed — infant nirsevimab instead.");
        L.push("COVID-19 (mRNA): offer per current national guidance.");
        if (g("hbv")) L.push("Hepatitis B vaccine: safe — give 3-dose course.");
        if (g("bite")) L.push("Rabies: full post-exposure prophylaxis (vaccine ± immunoglobulin) — never withhold in pregnancy.");
        if (g("rubneg")) L.push("Rubella/varicella non-immune: live vaccines contraindicated now — MMR/varicella vaccine postpartum.");
        if (g("mmr")) L.push("Inadvertent live vaccine: no indication for termination; reassure, report to programme.");
        L.push("Avoid live vaccines (MMR, varicella, BCG, LAIV, yellow fever unless essential).");
        return L;
      });
    }
  });
})();
