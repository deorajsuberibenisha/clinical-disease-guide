/* Calculators for batch N-100 (14 Dec 2026): masccfn, tlscheck, rhabdoplan, ahlille, spnplan.
   Sources as named on each page: NICE CG151 neutropenic sepsis + Merck neutropenia (MASCC weights from Klastersky 2000 — not read
   directly, marked on the page); Long 2026 CJEM "Just the facts: tumour lysis syndrome" (PMC13658288, Cairo-Bishop) + Merck hypercalcaemia;
   Merck rhabdomyolysis (CK > 5× ULN, AKI risk with CK > 15,000) — fluid targets marked expert; Merck alcohol-related liver disease
   (discriminant function ≥ 32, day-7 Lille); Merck solitary pulmonary nodule (Fleischner 2017 cited — size thresholds marked). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    masccfn(el, U) {
      el.innerHTML = `<h4>Neutropenic fever: MASCC risk score and first plan (NICE CG151; MASCC)</h4>
<div class="row">${num("anc", "Neutrophils (×10⁹/L)", "e.g. 0.3")}${num("t", "Temperature (°C)", "e.g. 38.4")}${sel("burden", "How unwell (burden of illness)", [["5", "No or mild symptoms"], ["3", "Moderate symptoms"], ["0", "Severe symptoms or moribund"]])}</div>
<div class="checks">${chk("bp", "Systolic BP above 90 mmHg")}${chk("copd", "No COPD")}${chk("solid", "Solid tumour, or blood cancer with no previous fungal infection")}${chk("dehyd", "No dehydration needing IV fluids")}${chk("outp", "Fever started at home (outpatient)")}${chk("age", "Age under 60 years")}${chk("sep", "Sepsis signs now (confused, RR ≥ 22, poor perfusion, lactate > 2)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const anc = parseFloat(v("anc")), t = parseFloat(v("t"));
        if ((v("anc") !== "" && !(anc >= 0 && anc < 100)) || (v("t") !== "" && !(t >= 30 && t <= 44))) { out.innerHTML = ul(["Check the values: neutrophils 0–100 ×10⁹/L, temperature 30–44 °C."]); return; }
        if (anc >= 0) {
          if (anc <= 0.5 && (t > 38 || g("sep"))) L.push("<b>Neutropenic sepsis</b> (neutrophils ≤ 0.5 and temperature > 38 °C or sepsis signs) — give IV antibiotics <b>within 1 hour</b> of arrival (NICE).");
          else if (anc <= 0.5) L.push("Neutrophils ≤ 0.5 without fever: watch closely, recheck temperature; any fever or sepsis sign → treat as neutropenic sepsis (NICE).");
          else if (anc < 1.0 && t > 38) L.push("Neutrophils 0.5–1.0 and fever: Merck calls this moderate neutropenia — treat as neutropenic sepsis if they are expected to fall further (recent chemotherapy) (expert view).");
          else L.push("Neutrophils above 0.5: not neutropenic sepsis by NICE definition; manage the fever on its own merits.");
        } else L.push("Enter the neutrophil count. Do not wait for it if the patient had chemotherapy in the last 6 weeks and is febrile — start antibiotics (NICE).");
        const s = parseInt(v("burden"), 10) + (g("bp") ? 5 : 0) + (g("copd") ? 4 : 0) + (g("solid") ? 4 : 0) + (g("dehyd") ? 3 : 0) + (g("outp") ? 3 : 0) + (g("age") ? 2 : 0);
        L.push(`MASCC score <b>${s}</b> / 26 → <b>${s >= 21 ? "low risk" : "high risk"}</b> of serious complications (≥ 21 = low risk).`);
        L.push("First dose for all: piperacillin-tazobactam 4.5 g IV every 6–8 h (NICE: monotherapy; no aminoglycoside unless local resistance or septic shock). Take ≥ 2 sets of blood cultures first, but do not delay the dose. Not stocked (not on Bhutan NEML)? Ceftriaxone 2 g + gentamicin 5–7 mg/kg IV (expert).");
        if (g("sep")) L.push("Septic: sepsis bundle — fluids, lactate, senior review; add gentamicin and vancomycin if shock or line infection/MRSA suspected (NICE; Merck).");
        else if (s >= 21) L.push("Low risk: after review (and usually 48 h IV if fever settles), consider oral step-down — e.g. ciprofloxacin + co-amoxiclav — and early discharge with a 24-h phone line (NICE).");
        else L.push("High risk: stay in hospital on IV antibiotics; reassess at 48 h.");
        L.push("Fever still present after 4–7 days of antibiotics: look for fungal infection (CT chest) and add an antifungal (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tlscheck(el, U) {
      el.innerHTML = `<h4>Tumour lysis syndrome: Cairo-Bishop check (Long 2026, CJEM)</h4>
<div class="row">${num("ua", "Uric acid (µmol/L)", "e.g. 520")}${num("k", "Potassium (mmol/L)", "e.g. 6.2")}${num("po4", "Phosphate (mmol/L)", "e.g. 1.8")}${num("ca", "Calcium (mmol/L, corrected)", "e.g. 1.9")}</div>
<div class="row">${num("cr", "Creatinine (µmol/L)", "e.g. 180")}${num("uln", "Creatinine upper normal (µmol/L)", "e.g. 110")}${sel("age", "Patient", [["a", "Adult"], ["c", "Child"]])}</div>
<div class="checks">${chk("arr", "Arrhythmia or sudden collapse")}${chk("sz", "Seizure")}${chk("g6pd", "G6PD deficiency known or not tested")}${chk("preg", "Pregnant or breastfeeding")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ua = parseFloat(v("ua")), k = parseFloat(v("k")), p = parseFloat(v("po4")), ca = parseFloat(v("ca")), cr = parseFloat(v("cr")), uln = parseFloat(v("uln")) || 110;
        if ([["ua", 0, 3000], ["k", 1, 12], ["po4", 0, 10], ["ca", 0.5, 5], ["cr", 10, 3000]].some(([key, a, b]) => v(key) !== "" && !(parseFloat(v(key)) >= a && parseFloat(v(key)) <= b))) { out.innerHTML = ul(["A value is out of range — check the units (µmol/L for urate and creatinine; mmol/L for the others)."]); return; }
        const pLim = v("age") === "c" ? 2.1 : 1.45, lab = [];
        if (ua >= 476) lab.push("uric acid ≥ 476 µmol/L");
        if (k >= 6.0) lab.push("potassium ≥ 6.0");
        if (p >= pLim) lab.push(`phosphate ≥ ${pLim}`);
        if (ca > 0 && ca <= 1.75) lab.push("calcium ≤ 1.75");
        const clin = [];
        if (cr >= 1.5 * uln) clin.push("creatinine ≥ 1.5 × upper normal");
        if (g("arr")) clin.push("arrhythmia");
        if (g("sz")) clin.push("seizure");
        if (lab.length >= 2 && clin.length) L.push(`<b>Clinical TLS</b> — laboratory TLS (${lab.join(", ")}) plus ${clin.join(", ")}.`);
        else if (lab.length >= 2) L.push(`<b>Laboratory TLS</b> (${lab.join(", ")}). Watch for clinical TLS.`);
        else L.push(`${lab.length ? "One abnormal value (" + lab.join(", ") + ") — " : ""}Not TLS by Cairo-Bishop (needs ≥ 2 lab changes within 3 days before to 7 days after starting treatment; a 25% change from baseline also counts).`);
        if (lab.length >= 2 || clin.length) {
          L.push("Cardiac monitor; IV fluids aiming for urine output 80–100 mL/h (adult, if no overload); no potassium, phosphate or calcium in the fluids; no urinary alkalinisation (Long 2026).");
          if (k >= 6.0) L.push("Hyperkalaemia: IV calcium gluconate if ECG changes, then insulin-dextrose and salbutamol (see potassium-adult).");
          if (ca > 0 && ca <= 1.75) L.push("Low calcium: give IV calcium <b>only if symptomatic</b> (tetany, seizure, arrhythmia) — extra calcium precipitates with phosphate.");
          if (ua >= 476) L.push(g("g6pd") || g("preg") ? "Rasburicase is <b>contraindicated</b> (G6PD deficiency/untested, pregnancy or breastfeeding) — use allopurinol and fluids; refer to dialysis if needed." : "Raised urate: rasburicase (not in Bhutan NEML — referral centre); allopurinol only for prevention or if rasburicase is not possible (Long 2026).");
          L.push("Dialysis if oliguria, fluid overload, refractory K⁺/phosphate/urate/acidosis, symptomatic low calcium or uraemia (Long 2026).");
        } else L.push("At-risk patient (bulky leukaemia/lymphoma, high LDH, poor kidneys): prevent with IV fluids and allopurinol before chemotherapy; check these tests every 6–12 h for the first days.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rhabdoplan(el, U) {
      el.innerHTML = `<h4>Rhabdomyolysis: severity and fluid plan (Merck; fluid targets expert)</h4>
<div class="row">${num("ck", "CK (IU/L)", "e.g. 25000")}${num("uln", "CK upper normal (IU/L)", "e.g. 200")}${num("cr", "Creatinine (µmol/L)", "e.g. 140")}${num("k", "Potassium (mmol/L)", "e.g. 5.4")}${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="checks">${chk("uo", "Urine output under 0.5 mL/kg/h despite fluids")}${chk("ov", "Fluid overload / heart failure / anuric kidney disease")}${chk("comp", "Tense, painful limb or pain on passive stretch (compartment)")}${chk("crush", "Crush injury / found down for hours")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ck = parseFloat(v("ck")), uln = parseFloat(v("uln")) || 200, cr = parseFloat(v("cr")), k = parseFloat(v("k")), wt = parseFloat(v("wt"));
        if ((v("ck") !== "" && !(ck >= 0 && ck < 2e6)) || (v("wt") !== "" && !(wt >= 2 && wt <= 250)) || (v("k") !== "" && !(k >= 1 && k <= 12))) { out.innerHTML = ul(["Check the values (CK 0–2,000,000; weight 2–250 kg; potassium 1–12)."]); return; }
        if (!(ck >= 0)) { out.innerHTML = ul(["Enter CK. Urine dipstick positive for blood but no red cells on microscopy suggests myoglobin (Merck)."]); return; }
        const x = ck / uln;
        if (x <= 5) L.push(`CK ${r1(x)} × upper normal — <b>below the usual threshold</b> for rhabdomyolysis (> 5 ×) (Merck). Repeat in 6–12 h if the cause continues.`);
        else L.push(`CK ${r1(x)} × upper normal — <b>rhabdomyolysis</b> (> 5 × ULN) (Merck).${ck > 15000 ? " CK above 15,000 carries a higher risk of acute kidney injury (Merck)." : ""}`);
        if (g("comp")) L.push("<b>Possible compartment syndrome — urgent surgical review for fasciotomy</b> (Merck; see compartment-adult).");
        if (k >= 6) L.push("<b>Potassium ≥ 6 — treat hyperkalaemia now</b> (ECG, IV calcium gluconate, insulin-dextrose; see potassium-adult); dialysis if refractory.");
        if (x > 5) {
          if (g("ov")) L.push("Fluid overload risk: give careful boluses with frequent review; early renal/dialysis referral.");
          else {
            const rate = wt > 0 ? (wt < 40 ? `${Math.round(wt * 3)}–${Math.round(wt * 4)} mL/h (≈ 3–4 mL/kg/h)` : "200–300 mL/h") : "200–300 mL/h (adult)";
            L.push(`IV 0.9% saline or Ringer's lactate: early, generous — e.g. 1–2 L bolus${g("crush") ? " (start before release of a crush if possible)" : ""}, then about ${rate}, aiming for urine output ${wt > 0 ? `${Math.round(wt * 1)}–${Math.round(wt * 2)} mL/h (1–2 mL/kg/h)` : "≥ 200 mL/h in adults"} (expert targets).`);
          }
          L.push("Recheck CK, creatinine, potassium, calcium, phosphate every 6–12 h; continue fluids until CK is falling and urine is clear (expert).");
          L.push("Do not treat low calcium unless symptomatic or hyperkalaemic — calcium rebounds in recovery (expert). Sodium bicarbonate and mannitol are not routinely needed (expert).");
          if (g("uo") || cr > 300) L.push("<b>AKI with low urine output</b> — stop pushing fluid, refer for dialysis (Merck: haemodialysis for AKI complications).");
          L.push("Stop statins and other causative drugs; treat infection, heat illness, seizures, alcohol, snakebite as the cause (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ahlille(el, U) {
      el.innerHTML = `<h4>Alcoholic hepatitis: Maddrey discriminant function and day-7 Lille score (Merck)</h4>
<div class="row">${num("pt", "Prothrombin time, patient (s)", "e.g. 22")}${num("ptc", "Control PT (s)", "e.g. 13")}${num("bil", "Bilirubin day 0 (µmol/L)", "e.g. 250")}${num("age", "Age (years)", "e.g. 45")}</div>
<div class="row">${num("alb", "Albumin (g/L)", "e.g. 28")}${num("bil7", "Bilirubin day 7 on steroids (µmol/L)", "optional")}${num("cr", "Creatinine (µmol/L)", "e.g. 90")}</div>
<div class="checks">${chk("inf", "Active infection or GI bleeding not controlled")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const pt = parseFloat(v("pt")), ptc = parseFloat(v("ptc")) || 13, bil = parseFloat(v("bil")), age = parseFloat(v("age")), alb = parseFloat(v("alb")), b7 = parseFloat(v("bil7")), cr = parseFloat(v("cr"));
        if ((v("pt") !== "" && !(pt >= 8 && pt <= 120)) || (v("bil") !== "" && !(bil >= 1 && bil <= 1500)) || (v("bil7") !== "" && !(b7 >= 1 && b7 <= 1500))) { out.innerHTML = ul(["Check the values: PT 8–120 s, bilirubin 1–1500 µmol/L (to convert mg/dL to µmol/L multiply by 17.1)."]); return; }
        if (!(pt > 0) || !(bil > 0)) { out.innerHTML = ul(["Enter PT and bilirubin. Maddrey DF = 4.6 × (PT − control PT) + bilirubin (mg/dL)."]); return; }
        const df = 4.6 * (pt - ptc) + bil / 17.1;
        L.push(`Maddrey discriminant function <b>${r1(df)}</b> → ${df >= 32 ? "<b>severe</b> alcoholic hepatitis (≥ 32; high early mortality)" : "not severe (< 32): abstinence, nutrition, thiamine, supportive care"} (Merck).`);
        if (df >= 32) {
          if (g("inf")) L.push("Treat infection/bleeding first; steroids can be considered once controlled (expert).");
          else L.push("Consider prednisolone 40 mg once daily for 28 days after excluding infection, GI bleeding and kidney failure; benefit is modest and short-term (Merck/STOPAH). Pentoxifylline is not effective (Merck).");
          L.push("Admit; nutrition 35–40 kcal/kg/day; thiamine before glucose; screen for infection (blood, urine, ascitic tap, CXR) (expert).");
        }
        if (b7 > 0 && age > 0 && alb > 0) {
          const ren = cr > 115 ? 1 : 0;
          const R = 3.19 - 0.101 * age + 0.147 * alb + 0.0165 * (bil - b7) - 0.206 * ren - 0.0065 * bil - 0.0096 * pt;
          const lille = Math.exp(-R) / (1 + Math.exp(-R));
          L.push(`Lille score <b>${Math.round(lille * 100) / 100}</b> → ${lille >= 0.45 ? "<b>non-responder</b> (≥ 0.45): stop prednisolone (Merck)" : "responder (< 0.45): complete the 28-day course"}. (Lille formula used: Louvet 2007, not read directly.)`);
        } else if (df >= 32) L.push("On day 7 of prednisolone, enter age, albumin, day-7 bilirubin and creatinine to calculate the Lille score.");
        L.push("Lasting abstinence is the single most important treatment (Merck). Offer alcohol-use support (see alcohol-adult).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    spnplan(el, U) {
      el.innerHTML = `<h4>Incidental lung nodule on CT: follow-up plan (Fleischner 2017, via Merck)</h4>
<div class="row">${sel("type", "Nodule type", [["solid", "Solid"], ["ggn", "Pure ground-glass"], ["ps", "Part-solid"]])}${num("mm", "Average diameter (mm)", "e.g. 7")}${num("solid", "Solid part (mm, part-solid only)", "e.g. 4")}${sel("n", "Number", [["1", "Single"], ["m", "Multiple"]])}${sel("risk", "Patient risk", [["low", "Low (non-smoker, young, no other risk)"], ["high", "High (smoker, older, asbestos, family history, upper lobe, spiculated)"]])}</div>
<div class="checks">${chk("age35", "Age 35 years or older and no known cancer (Fleischner applies)")}${chk("calc", "Benign calcification (central, laminated or popcorn) or fat in the nodule")}${chk("stable", "Solid nodule unchanged for ≥ 2 years on old films")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const mm = parseFloat(v("mm")), sm = parseFloat(v("solid")), t = v("type"), hi = v("risk") === "high", multi = v("n") === "m";
        if (v("mm") !== "" && !(mm > 0 && mm <= 60)) { out.innerHTML = ul(["Diameter must be 1–60 mm (> 30 mm is a mass, not a nodule)."]); return; }
        if (!(mm > 0)) { out.innerHTML = ul(["Enter the nodule size (average of long and short axis, in mm)."]); return; }
        if (mm > 30) { out.innerHTML = ul(["<b>> 30 mm = lung mass</b>, not a nodule — treat as probable cancer (or TB/abscess): contrast CT, sputum AFB/GeneXpert, refer for tissue diagnosis (see lung-cancer-adult)."]); return; }
        if (!g("age35")) L.push("Fleischner does not apply under 35 years, with known cancer, or in immunocompromise — in Bhutan think first of TB and infection; manage clinically.");
        if (g("calc")) { L.push("Benign pattern of calcification or fat (hamartoma) — <b>no follow-up needed</b> (Merck)."); out.innerHTML = ul(L); return; }
        if (t === "solid" && g("stable")) { L.push("Solid and stable for 2 years — benign; <b>no further follow-up</b> (Merck)."); out.innerHTML = ul(L); return; }
        if (t === "solid") {
          if (mm < 6) L.push(hi ? "Solid < 6 mm, high risk: optional CT at 12 months." : "Solid < 6 mm, low risk: <b>no routine follow-up</b>.");
          else if (mm <= 8) L.push(multi ? `Multiple solid 6–8 mm: CT at 3–6 months, then ${hi ? "18–24 months" : "consider 18–24 months"}.` : `Solid 6–8 mm: CT at 6–12 months, then ${hi ? "CT at 18–24 months" : "consider CT at 18–24 months"}.`);
          else L.push(multi ? "Multiple solid > 8 mm: CT at 3–6 months, then consider 18–24 months; manage the most suspicious." : "<b>Solid > 8 mm: consider CT at 3 months, PET-CT, or tissue sampling</b> — refer to a chest physician/surgeon.");
        } else if (t === "ggn") {
          L.push(mm < 6 ? "Ground-glass < 6 mm: no routine follow-up." : "Ground-glass ≥ 6 mm: CT at 6–12 months to confirm it persists, then every 2 years until 5 years.");
        } else {
          if (mm < 6) L.push("Part-solid < 6 mm: no routine follow-up.");
          else if (!(sm >= 6)) L.push("Part-solid ≥ 6 mm with solid part < 6 mm: CT at 3–6 months; if it persists and the solid part stays < 6 mm, yearly CT for 5 years.");
          else L.push("<b>Part-solid with solid part ≥ 6 mm: highly suspicious</b> — PET-CT/biopsy/resection; refer.");
        }
        L.push("Growth (doubling time 21–400 days), new solid part, spiculation or irregular edge → suspicious (Merck). Use thin-slice low-dose CT for follow-up.");
        L.push("In Bhutan, TB granulomas are common: send sputum for AFB/GeneXpert if symptoms; a calcified granuloma needs no follow-up (local view).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
