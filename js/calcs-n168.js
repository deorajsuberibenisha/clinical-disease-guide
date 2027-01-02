/* Calculators for batch N-168 (23 Dec 2026): ironcalc, egfrcalc, filmcheck, nh3check, capcheck.
   Sources as named on each page: BSG 2021 iron; NIDDK CKD-EPI 2021 (creatinine equation coefficients recalled from Inker 2021) and Cockcroft-Gault;
   WikEM/Clinical Methods blood film; Pract Neurol 2021 ammonia; GMC consent (4-part capacity test recalled). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ironcalc(el, U) {
      el.innerHTML = `<h4>Iron studies interpreter</h4>
<div class="row">${num("fer", "Ferritin (µg/L)", "e.g. 25")}${num("tsat", "Transferrin saturation (%)", "e.g. 12")}${num("crp", "CRP (mg/L)", "e.g. 4")}${num("hb", "Haemoglobin (g/dL)", "e.g. 10.5")}${num("mcv", "MCV (fL)", "e.g. 74")}</div>
<div class="checks">${chk("ckd", "CKD or heart failure")}${chk("preg", "Pregnant")}${chk("man", "Man or post-menopausal woman")}${chk("liver", "Liver disease / alcohol / metabolic syndrome")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const f = v("fer"), t = v("tsat"), c = v("crp"), hb = v("hb"), mcv = v("mcv"), L = [];
        if ((!isNaN(f) && (f < 0 || f > 100000)) || (!isNaN(t) && (t < 0 || t > 100)) || (!isNaN(c) && (c < 0 || c > 500)) || (!isNaN(hb) && (hb < 2 || hb > 25)) || (!isNaN(mcv) && (mcv < 40 || mcv > 140))) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(f)) { out.innerHTML = ul(["Enter ferritin (and TSAT/CRP if available)."]); return; }
        const infl = !isNaN(c) && c > 5;
        const lowT = !isNaN(t) && t < 20;
        const cut = g("ckd") ? 100 : g("preg") ? 30 : 30;
        if (f < 15) L.push(`Ferritin ${f}: <b>iron deficiency</b> (definite).`);
        else if (f < cut) L.push(`Ferritin ${f}: <b>iron deficiency likely</b> (below ${cut}).`);
        else if (f < 100 && (infl || g("ckd")) && (lowT || isNaN(t))) L.push(`Ferritin ${f} with ${g("ckd") ? "CKD/HF" : "inflammation"}${lowT ? " and low TSAT" : ""}: <b>iron deficiency probable</b> despite 'normal' ferritin.`);
        else if (g("ckd") && f < 300 && lowT) L.push(`CKD/HF: ferritin 100–299 with TSAT &lt; 20% = <b>iron deficiency</b> — IV iron often used.`);
        else if (f > 300) {
          if (!isNaN(t) && t > 45) L.push(`Ferritin ${f}, TSAT ${t}%: <b>possible iron overload</b> — test HFE genotype, liver assessment.`);
          else L.push(`Ferritin ${f} with ${!isNaN(t) ? "TSAT " + t + "%" : "unknown TSAT"}: likely <b>inflammation, liver disease, alcohol or metabolic</b> hyperferritinaemia${infl ? " (CRP raised)" : ""}${g("liver") ? " — fits liver/metabolic cause" : ""}; check TSAT.`);
        } else L.push(lowT ? "Normal ferritin but low TSAT: anaemia of inflammation or early deficiency — check CRP." : "Iron stores appear adequate.");
        const def = L[0] && /deficiency/.test(L[0]) && !/adequate/.test(L[0]);
        if (def) {
          L.push(g("man") ? "<b>Investigate GI loss</b>: OGD + colonoscopy (or per local pathway), coeliac serology." : "Find the cause: menstrual loss, diet, pregnancy, worms, GI loss if symptoms or age ≥ 50.");
          L.push(g("ckd") ? "Treatment: IV iron often preferred in CKD/HF." : "Treatment: oral iron daily or alternate days; recheck Hb in 2–4 weeks.");
        }
        if (!isNaN(mcv) && mcv < 80 && !def && f >= 30) L.push("Microcytosis with normal ferritin: consider thalassaemia trait (Hb electrophoresis) or anaemia of inflammation.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    egfrcalc(el, U) {
      el.innerHTML = `<h4>eGFR (CKD-EPI 2021) and creatinine clearance</h4>
<div class="row">${num("cr", "Creatinine", "e.g. 110")}${sel("unit", "Unit", [["um", "µmol/L"], ["mg", "mg/dL"]])}${num("age", "Age (years)", "e.g. 60")}${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}${num("wt", "Weight (kg), for CrCl", "e.g. 65")}${num("prev", "Previous creatinine (same unit), optional", "e.g. 90")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value);
        const mg = U.$("[data-k=unit]", el).value === "mg", fem = U.$("[data-k=sex]", el).value === "f";
        let cr = v("cr"), prev = v("prev"); const age = v("age"), wt = v("wt"), L = [];
        if (isNaN(cr) || isNaN(age)) { out.innerHTML = ul(["Enter creatinine and age."]); return; }
        const scr = mg ? cr : cr / 88.4, ps = isNaN(prev) ? NaN : (mg ? prev : prev / 88.4);
        if (scr < 0.1 || scr > 25 || age < 18 || age > 110 || (!isNaN(wt) && (wt < 25 || wt > 300)) || (!isNaN(ps) && (ps < 0.1 || ps > 25))) { out.innerHTML = ul(["Check values (adults 18+; children need Schwartz formula)."]); return; }
        const k = fem ? 0.7 : 0.9, a = fem ? -0.241 : -0.302;
        const egfr = 142 * Math.pow(Math.min(scr / k, 1), a) * Math.pow(Math.max(scr / k, 1), -1.2) * Math.pow(0.9938, age) * (fem ? 1.012 : 1);
        const st = egfr >= 90 ? "G1" : egfr >= 60 ? "G2" : egfr >= 45 ? "G3a" : egfr >= 30 ? "G3b" : egfr >= 15 ? "G4" : "G5";
        L.push(`eGFR (CKD-EPI 2021) ≈ <b>${Math.round(egfr)} mL/min/1.73 m²</b> — category ${st}${egfr < 60 ? " (CKD only if persistent ≥ 3 months)" : ""}.`);
        if (!isNaN(wt)) { const crcl = (140 - age) * wt * (fem ? 0.85 : 1) / (72 * scr); L.push(`Cockcroft–Gault CrCl ≈ <b>${Math.round(crcl)} mL/min</b> (use for many drug labels).`); }
        if (!isNaN(ps)) {
          const r = scr / ps, d = (scr - ps) * 88.4;
          if (r >= 1.5 || d >= 26.5) L.push(`Creatinine rise ${Math.round(d)} µmol/L (×${r.toFixed(1)}): <b>meets AKI criteria</b> if within 48 h / 7 days — eGFR unreliable while changing.`);
          else L.push("Stable compared with previous.");
        }
        L.push("Low muscle mass (frail, amputee, malnourished) overestimates eGFR; high muscle mass underestimates — cystatin C if available.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    filmcheck(el, U) {
      el.innerHTML = `<h4>Blood film findings — causes and urgency</h4>
<div class="row">${num("plt", "Platelets (×10⁹/L), optional", "e.g. 150")}</div>
<div class="checks">${chk("schis", "Schistocytes")}${chk("blast", "Blasts")}${chk("para", "Malaria parasites")}${chk("sph", "Spherocytes")}${chk("bite", "Bite/blister cells")}${chk("target", "Target cells")}${chk("tear", "Tear-drop cells")}${chk("hyper", "Hypersegmented neutrophils")}${chk("roul", "Rouleaux")}${chk("hj", "Howell–Jolly bodies")}${chk("clump", "Platelet clumps")}${chk("leuko", "Leukoerythroblastic picture")}${chk("atyp", "Atypical lymphocytes")}${chk("sickle", "Sickle cells")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const p = parseFloat(U.$("[data-k=plt]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(p) && (p < 0 || p > 3000)) { out.innerHTML = ul(["Check values."]); return; }
        if (g("schis")) L.push(!isNaN(p) && p < 100 ? "<b>Schistocytes + thrombocytopenia: thrombotic microangiopathy</b> — urgent haematology (TTP: plasma exchange; avoid platelet transfusion); check LDH, creatinine, coagulation (DIC)." : "Schistocytes: TMA, DIC, HELLP, mechanical valve, malignant hypertension — check platelets, LDH.");
        if (g("blast")) L.push("<b>Blasts: suspected acute leukaemia</b> — same-day haematology; check coagulation, urate, potassium.");
        if (g("para")) L.push("<b>Malaria parasites</b>: species and parasitaemia %; treat per national guideline (artesunate if severe).");
        if (g("sph")) L.push("Spherocytes: DAT — positive = autoimmune haemolysis; negative = hereditary spherocytosis/burns.");
        if (g("bite")) L.push("Bite/blister cells: oxidative haemolysis — G6PD deficiency.");
        if (g("sickle")) L.push("Sickle cells: sickle cell disease — confirm with Hb electrophoresis/HPLC.");
        if (g("target")) L.push("Target cells: thalassaemia/HbE, liver disease, post-splenectomy.");
        if (g("tear") || g("leuko")) L.push("Tear drops / leukoerythroblastic: marrow infiltration or fibrosis — haematology, consider marrow biopsy.");
        if (g("hyper")) L.push("Hypersegmented neutrophils: B12/folate deficiency — check levels.");
        if (g("roul")) L.push("Rouleaux: myeloma or high globulins — serum protein electrophoresis, free light chains.");
        if (g("hj")) L.push("Howell–Jolly bodies: hyposplenism — vaccines and infection advice.");
        if (g("clump")) L.push("Platelet clumps: pseudothrombocytopenia — repeat count in citrate tube.");
        if (g("atyp")) L.push("Atypical lymphocytes: viral (EBV, CMV, dengue), drug reaction.");
        if (!L.length) L.push("Tick film findings.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nh3check(el, U) {
      el.innerHTML = `<h4>Raised ammonia — cause and action</h4>
<div class="row">${num("nh3", "Ammonia (µmol/L)", "e.g. 120")}${sel("gcs", "Conscious level", [["a", "Alert / mild confusion"], ["d", "Drowsy"], ["c", "Coma / seizures"]])}</div>
<div class="checks">${chk("liver", "Known cirrhosis")}${chk("alf", "Acute liver failure (no known cirrhosis)")}${chk("vpa", "On valproate")}${chk("prot", "Recent protein load / TPN / steroids / surgery / postpartum")}${chk("uti", "Urinary retention / UTI (Proteus)")}${chk("gib", "GI bleed")}${chk("const", "Constipation")}${chk("tour", "Sample taken with tourniquet / delayed")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = parseFloat(U.$("[data-k=nh3]", el).value), lvl = U.$("[data-k=gcs]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(n) && (n < 0 || n > 3000)) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(n)) { out.innerHTML = ul(["Enter ammonia level."]); return; }
        if (g("tour")) L.push("Sampling error possible — repeat free-flowing sample on ice, analysed within 30 min.");
        if (n <= 50) { L.push("Ammonia within/near normal (&lt; ~50 µmol/L): look for other causes of encephalopathy."); out.innerHTML = ul(L); return; }
        L.push(`Ammonia ${n} µmol/L — ${n > 200 ? "severely" : n > 100 ? "markedly" : "mildly"} raised.`);
        if (lvl === "c" || n > 200) L.push("<b>Severe: ICU, airway protection, urgent haemodialysis/haemofiltration</b> while treating the cause.");
        if (g("liver")) L.push("Hepatic encephalopathy in cirrhosis: lactulose to 2–3 soft stools/day, rifaximin; find precipitant (infection, bleed, drugs, constipation, electrolytes).");
        if (g("alf")) L.push("<b>Acute liver failure: no lactulose</b> (no proven benefit, can swell the bowel). Glucose, no sedatives, urgent ICU and liver team.");
        if (g("vpa")) L.push("Valproate: stop it, check level and LFTs, levocarnitine (specialist), switch antiseizure drug.");
        if (!g("liver") && !g("alf") && (g("prot") || (!g("vpa") && !g("uti")))) L.push("No liver disease: <b>screen for urea cycle disorder</b> (plasma amino acids, urine orotic acid) — stop protein 24–48 h, IV 10% dextrose, metabolic team.");
        if (g("uti")) L.push("Urease-producing UTI with retention: catheterise, antibiotics.");
        if (g("gib")) L.push("GI bleed: treat bleed; protein load from blood.");
        if (g("const")) L.push(g("alf") ? "Constipation: ask the liver team; avoid lactulose." : "Treat constipation (lactulose/enemas).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    capcheck(el, U) {
      const q = (k, t) => sel(k, t, [["", "—"], ["y", "Yes"], ["n", "No"]]);
      el.innerHTML = `<h4>Decision-making capacity — four questions</h4>
<div class="row">${q("und", "Understands the relevant information?")}${q("ret", "Retains it long enough?")}${q("wei", "Uses/weighs it to decide?")}${q("com", "Communicates a decision?")}</div>
<div class="checks">${chk("delir", "Possible delirium / hypoglycaemia / intoxication")}${chk("lang", "Language or hearing barrier")}${chk("emerg", "Emergency — delay would cause serious harm")}${chk("unwise", "Decision seems unwise to staff")}${chk("proxy", "Advance directive or legal proxy exists")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const s = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ans = ["und", "ret", "wei", "com"].map(s);
        if (ans.every(a => !a)) { L.push("Answer the four questions for this specific decision (assume capacity unless shown otherwise)."); }
        else if (ans.includes("")) L.push("Complete all four questions.");
        else if (ans.every(a => a === "y")) {
          L.push("<b>Has capacity for this decision</b>: the patient decides — share information, respect the choice, record.");
          if (g("unwise")) L.push("An unwise decision is not evidence of incapacity — explore reasons and values.");
        } else {
          L.push("<b>Lacks capacity for this decision (at present)</b>.");
          if (g("delir") || g("lang")) L.push("Treat reversible causes / use interpreter or aids, then reassess.");
          if (g("proxy")) L.push("Follow valid advance directive / legal proxy.");
          L.push(g("emerg") ? "Emergency: give treatment necessary to save life or prevent serious harm; inform family; document." : "Decide in best interests: involve family and team, least restrictive option, consider the patient's known wishes; document.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
