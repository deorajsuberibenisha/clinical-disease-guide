/* Calculators for batch N-186 (23 Dec 2026): smacheck, hscheck, pascheck, refeedcalc, wecheck.
   Sources as named on each page: SMA newborn screening algorithm; BCSH hereditary spherocytosis;
   RCOG GTG 27a / FIGO PAS; NICE CG32 / ASPEN refeeding; EFNS Wernicke (Caine criteria). */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    smacheck(el, U) {
      build(el, U, "SMA helper", [["copies", "SMN2 copy number", "e.g. 2"], ["age", "Age (months)", "e.g. 1"]],
        [["sym", "Symptomatic (hypotonia, weakness, areflexia)"], ["resp", "Paradoxical breathing / respiratory distress"], ["feed", "Poor feeding / choking"], ["screen", "Identified by newborn screening"]],
        (v, g) => {
          const c = v("copies"), a = v("age"), L = [];
          if ((!isNaN(c) && (c < 1 || c > 8 || c % 1)) || (!isNaN(a) && (a < 0 || a > 900))) return null;
          if (g("resp")) L.push("<b>Respiratory compromise: urgent airway clearance/NIV assessment</b>.");
          if (g("feed")) L.push("Feeding difficulty: swallow assessment, NG/gastrostomy to prevent aspiration.");
          if (isNaN(c)) { if (!L.length) L.push("Enter SMN2 copy number (after confirmed homozygous SMN1 deletion)."); return L; }
          const t = c <= 1 ? "type 0/1 (severe)" : c === 2 ? "most often type 1" : c === 3 ? "type 2 or 3" : "type 3/4 (milder)";
          L.push(`${c} SMN2 copies: predicted <b>${t}</b> (copy number is the main but not sole predictor).`);
          if (c <= 3) L.push(`<b>Treat as early as possible</b> (nusinersen, risdiplam or onasemnogene${!isNaN(a) && a > 24 ? "; gene therapy weight/age limits apply" : ""}) — ideally before symptoms.`);
          else L.push("≥ 4 copies: treatment or close surveillance per local policy (practice varies).");
          if (g("screen") && !g("sym")) L.push("Presymptomatic: best outcomes with immediate treatment.");
          L.push("MDT standards of care: respiratory, nutrition, orthopaedic, rehabilitation, palliative support; genetic counselling.");
          return L;
        });
    },

    hscheck(el, U) {
      build(el, U, "Hereditary spherocytosis severity", [["hb", "Haemoglobin (g/L)", "e.g. 95"], ["ret", "Reticulocytes (%)", "e.g. 8"], ["bili", "Bilirubin (µmol/L)", "e.g. 45"], ["age", "Age (years)", "e.g. 7"]],
        [["dat", "DAT negative"], ["ema", "EMA binding reduced"], ["tx", "Transfusion-dependent / repeated transfusions"], ["stones", "Gallstones"], ["aplastic", "Sudden fall in Hb with low reticulocytes"]],
        (v, g) => {
          const h = v("hb"), r = v("ret"), b = v("bili"), a = v("age"), L = [];
          if ((!isNaN(h) && (h < 20 || h > 220)) || (!isNaN(r) && (r < 0 || r > 60)) || (!isNaN(b) && (b < 0 || b > 1000)) || (!isNaN(a) && (a < 0 || a > 110))) return null;
          if (g("aplastic")) L.push("<b>Aplastic crisis (likely parvovirus B19): transfuse, check siblings.</b>");
          if (!g("dat")) L.push("Confirm DAT negative (exclude autoimmune haemolysis).");
          if (g("ema")) L.push("Reduced EMA binding supports HS.");
          let sev = "";
          if (g("tx") || (!isNaN(h) && h < 80)) sev = "severe";
          else if (!isNaN(h) && h < 110) sev = "moderate";
          else if (!isNaN(h)) sev = (!isNaN(r) && r > 6) || (!isNaN(b) && b > 51) ? "moderate" : "mild";
          if (sev) L.push(`Estimated severity: <b>${sev}</b>.`);
          if (sev === "mild") L.push("Mild: observation; folate and splenectomy usually not needed.");
          if (sev === "moderate" || sev === "severe") {
            L.push("Folic acid; consider splenectomy (partial if young)" + (!isNaN(a) && a < 6 ? " — defer until ≥ 6 years if possible." : "") + " with pneumococcal, Hib, meningococcal vaccines and fever plan.");
          }
          if (g("stones")) L.push("Gallstones: cholecystectomy (consider at time of splenectomy).");
          else L.push("Periodic gallbladder ultrasound.");
          if (!L.length) L.push("Enter values.");
          return L;
        });
    },

    pascheck(el, U) {
      build(el, U, "Placenta accreta spectrum planning", [["cs", "Number of previous caesareans", "e.g. 2"], ["ga", "Gestation (weeks)", "e.g. 30"]],
        [["praevia", "Placenta praevia / low-lying over scar"], ["us", "Ultrasound signs (lacunae, loss of clear zone, bridging vessels)"], ["other", "Other uterine surgery / IVF / previous PAS"], ["bleed", "Antepartum bleeding"], ["haem", "Haematuria"]],
        (v, g) => {
          const c = v("cs"), w = v("ga"), L = [];
          if ((!isNaN(c) && (c < 0 || c > 10 || c % 1)) || (!isNaN(w) && (w < 4 || w > 44))) return null;
          if (g("bleed")) L.push("<b>APH: resuscitate, senior team, blood ready</b>; steroids if &lt; 35 weeks; prepare for delivery.");
          if (g("praevia") && !isNaN(c)) {
            const risk = c === 0 ? "~3%" : c === 1 ? "~3–11%" : c === 2 ? "~11–40%" : "≥ 40%";
            L.push(`Praevia with ${c} previous CS: approximate PAS risk ${risk}.`);
          }
          const susp = g("us") || g("haem") || (g("praevia") && c >= 1);
          if (susp) {
            L.push("<b>Refer to specialist PAS MDT</b>: expert ultrasound ± MRI; correct anaemia; consent including hysterectomy.");
            L.push("Plan caesarean (± hysterectomy, placenta left in situ) at ~35–37 weeks in tertiary centre: cross-matched blood, cell salvage, tranexamic acid, ICU, IR/urology.");
          } else if (g("praevia")) L.push("Praevia without prior CS: rescan by TVS at 32 (and 36) weeks; delivery 36–37 weeks if uncomplicated.");
          else L.push("Check placental site at anomaly scan in all women with prior caesarean.");
          if (!isNaN(w) && w < 32 && g("praevia")) L.push("Rescan at 32 weeks to confirm persistence.");
          if (g("other")) L.push("Additional risk factors present.");
          return L;
        });
    },

    refeedcalc(el, U) {
      build(el, U, "Refeeding risk (NICE CG32)", [["bmi", "BMI (kg/m²)", "e.g. 15.5"], ["wl", "Unintentional weight loss in 3–6 months (%)", "e.g. 12"], ["days", "Days with little/no intake", "e.g. 8"], ["wt", "Weight (kg)", "e.g. 40"]],
        [["lowlytes", "Low K⁺, PO₄ or Mg before feeding"], ["alc", "Alcohol misuse or drugs (insulin, chemotherapy, antacids, diuretics)"]],
        (v, g) => {
          const b = v("bmi"), w = v("wl"), d = v("days"), kg = v("wt"), L = [];
          if ((!isNaN(b) && (b < 8 || b > 80)) || (!isNaN(w) && (w < 0 || w > 70)) || (!isNaN(d) && (d < 0 || d > 365)) || (!isNaN(kg) && (kg < 2 || kg > 300))) return null;
          const major = [b < 16, w > 15, d > 10, g("lowlytes")].filter(Boolean).length;
          const minor = [b < 18.5, w > 10, d > 5, g("alc")].filter(Boolean).length;
          const extreme = (b < 14) || (d > 15);
          const high = major >= 1 || minor >= 2;
          if (isNaN(b) && isNaN(w) && isNaN(d) && !g("lowlytes") && !g("alc")) return ["Enter values."];
          if (extreme) L.push("<b>Extreme risk</b> (BMI &lt; 14 or &gt; 15 days negligible intake).");
          else if (high) L.push("<b>High risk</b> of refeeding problems (NICE criteria).");
          else L.push("Not high risk by NICE criteria — still monitor electrolytes.");
          if (high || extreme) {
            const kcal = extreme ? 5 : 10;
            L.push(`Thiamine before feeding (and B-vitamins/multivitamin for 10 days). Start ${kcal} kcal/kg/day${!isNaN(kg) ? ` ≈ ${Math.round(kcal * kg)} kcal/day` : ""}, increase to full needs over 4–7 days.`);
            L.push("Check PO₄, K⁺, Mg²⁺ daily for 3–5 days; replace; daily weight/fluid balance; cardiac monitoring if extreme.");
          }
          return L;
        });
    },

    wecheck(el, U) {
      build(el, U, "Wernicke encephalopathy (Caine criteria)", [],
        [["diet", "Dietary deficiency (alcohol, malnutrition, vomiting, bariatric surgery, hyperemesis)"], ["eye", "Eye signs (nystagmus, ophthalmoplegia)"], ["cereb", "Cerebellar dysfunction (ataxia, unsteadiness)"], ["mental", "Altered mental state or mild memory impairment"], ["he", "Co-existing liver disease (hepatic encephalopathy possible)"], ["gluc", "About to receive IV glucose/feeding"]],
        (v, g) => {
          const n = ["diet", "eye", "cereb", "mental"].filter(g).length, L = [];
          L.push(`Caine criteria: ${n}/4.`);
          if (n >= 2) L.push("<b>Suspected Wernicke: thiamine ≥ 200 mg IV three times daily (2–3 days), then daily parenteral until no further improvement, then oral.</b> Don't wait for MRI.");
          else if (g("diet")) L.push("At risk: give prophylactic thiamine (parenteral if unwell/vomiting).");
          else L.push("Tick features.");
          if (g("gluc")) L.push("Give thiamine before or with glucose/feeding.");
          if (g("he")) L.push("Caine criteria less sensitive with hepatic encephalopathy — low threshold to treat both.");
          if (n >= 1) L.push("Check and correct magnesium.");
          return L;
        });
    }
  });
})();
