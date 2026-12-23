/* Calculators for batch N-176 (23 Dec 2026): hclcheck, gvhdcalc, bocheck, ltxcheck, sihcheck.
   Sources as named on each page: NCI PDQ HCL / FILO 2024; MAGIC aGVHD staging (PMC8791180), REACH2; paediatric BO reviews;
   AASLD/AST liver transplant 2012/2026; JNNP 2023 SIH consensus. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    hclcheck(el, U) {
      build(el, U, "Hairy cell leukaemia tool", [["hb", "Haemoglobin (g/L)", "e.g. 95"], ["plt", "Platelets (×10⁹/L)", "e.g. 70"], ["anc", "Neutrophils (×10⁹/L)", "e.g. 0.8"], ["mono", "Monocytes (×10⁹/L)", "e.g. 0.05"]],
        [["spleen", "Splenomegaly"], ["flow", "Flow: CD11c+, CD25+, CD103+, CD123+"], ["braf", "BRAF V600E detected"], ["cd25neg", "CD25-negative / BRAF wild-type"], ["sympspl", "Symptomatic spleen / recurrent infections"], ["inf", "Active infection now"]],
        (v, g) => {
          const hb = v("hb"), p = v("plt"), n = v("anc"), m = v("mono"), L = [];
          if ((!isNaN(hb) && (hb < 20 || hb > 220)) || (!isNaN(p) && (p < 0 || p > 2000)) || (!isNaN(n) && (n < 0 || n > 100)) || (!isNaN(m) && (m < 0 || m > 50))) return null;
          if (!isNaN(m) && m < 0.2) L.push(`Monocytes ${m} — <b>monocytopenia</b>, a classic HCL clue.`);
          if (g("flow") && g("braf")) L.push("<b>Classic hairy cell leukaemia</b> (immunophenotype + BRAF V600E).");
          else if (g("flow")) L.push("Immunophenotype typical of HCL — test BRAF V600E.");
          else if (g("cd25neg")) L.push("CD25−/BRAF wild-type: <b>HCL variant or splenic marginal zone lymphoma</b> — haematology; responds poorly to cladribine alone.");
          else if (g("spleen") && ((!isNaN(m) && m < 0.2) || (!isNaN(p) && p < 100))) L.push("Splenomegaly + cytopenias: blood film and flow cytometry; exclude cirrhosis, leishmaniasis, malaria.");
          const need = (!isNaN(hb) && hb < 110) || (!isNaN(p) && p < 100) || (!isNaN(n) && n < 1.0) || g("sympspl");
          if (g("flow") || g("braf")) {
            if (g("inf")) L.push("<b>Control infection before purine analogue.</b>");
            L.push(need ? "<b>Treatment indicated</b>: cladribine (5-day course) ± rituximab; then co-trimoxazole + aciclovir prophylaxis, irradiated blood products." : "Counts adequate, asymptomatic: observe with FBC every 3 months.");
          }
          if (!isNaN(n) && n < 0.5) L.push("ANC &lt; 0.5: high infection risk — febrile neutropenia precautions.");
          if (!L.length) L.push("Enter counts or tick findings.");
          return L;
        });
    },

    gvhdcalc(el, U) {
      el.innerHTML = `<h4>Acute GVHD (MAGIC) grading</h4><div class="row">
        <label>Skin rash (% body surface)<input type="number" inputmode="decimal" data-k="bsa" placeholder="e.g. 30"></label>
        <label>Bilirubin (µmol/L)<input type="number" inputmode="decimal" data-k="bili" placeholder="e.g. 40"></label>
        <label>Stool volume (mL/day)<input type="number" inputmode="decimal" data-k="stool" placeholder="e.g. 800"></label></div>
        <div class="checks"><label class="chk"><input type="checkbox" data-k="bul">Bullae / desquamation</label>
        <label class="chk"><input type="checkbox" data-k="ileus">Severe pain ± ileus or grossly bloody stool</label>
        <label class="chk"><input type="checkbox" data-k="ugi">Upper GI: persistent nausea/anorexia</label>
        <label class="chk"><input type="checkbox" data-k="nr">No improvement after 5 days of steroids (or progression at 3)</label></div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
      const go = () => {
        const b = v("bsa"), bi = v("bili"), st = v("stool");
        if ((!isNaN(b) && (b < 0 || b > 100)) || (!isNaN(bi) && (bi < 0 || bi > 1000)) || (!isNaN(st) && (st < 0 || st > 10000))) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(b) && isNaN(bi) && isNaN(st) && !g("bul") && !g("ileus") && !g("ugi")) { out.innerHTML = ul(["Enter organ findings."]); return; }
        const sk = g("bul") ? 4 : isNaN(b) || b === 0 ? 0 : b < 25 ? 1 : b <= 50 ? 2 : 3;
        const lv = isNaN(bi) || bi < 34 ? 0 : bi <= 50 ? 1 : bi <= 102 ? 2 : bi <= 255 ? 3 : 4;
        const gi = g("ileus") ? 4 : isNaN(st) || st < 500 ? 0 : st < 1000 ? 1 : st <= 1500 ? 2 : 3;
        const u = g("ugi") ? 1 : 0;
        let gr = 0;
        if (sk === 4 || lv === 4 || gi === 4) gr = 4;
        else if (lv === 3 || gi === 3) gr = 3;
        else if (sk === 3 || lv === 2 || gi === 2 || u === 1 || lv === 1 || gi === 1) gr = 2;
        else if (sk >= 1) gr = 1;
        const L = [`Stages — skin ${sk}, liver ${lv}, lower GI ${gi}, upper GI ${u}.`, `<b>Overall grade ${["0", "I", "II", "III", "IV"][gr]}</b>.`];
        if (gr === 1) L.push("Grade I: topical steroids, optimise calcineurin inhibitor level.");
        if (gr >= 2) L.push("Grade II–IV: systemic methylprednisolone (1–2 mg/kg/day); exclude infection (CMV, C. difficile); infection prophylaxis.");
        if (g("nr") && gr >= 2) L.push("<b>Steroid-refractory: ruxolitinib</b> (REACH2) — transplant centre.");
        out.innerHTML = ul(L);
      };
      el.addEventListener("input", go); el.addEventListener("change", go); go();
    },

    bocheck(el, U) {
      build(el, U, "Bronchiolitis obliterans checker", [["wks", "Weeks since acute illness/transplant event", "e.g. 8"], ["spo2", "SpO2 on air (%)", "e.g. 91"], ["fev1", "FEV1 % predicted (or % of baseline)", "e.g. 60"]],
        [["adeno", "Severe adenovirus / Mycoplasma / measles pneumonia"], ["hsct", "Allogeneic HSCT or lung transplant"], ["wheeze", "Persistent wheeze/crackles, tachypnoea"], ["mosaic", "HRCT mosaic attenuation / air trapping"], ["norev", "No bronchodilator response"], ["cf", "CF, immunodeficiency, foreign body excluded"]],
        (v, g) => {
          const w = v("wks"), s = v("spo2"), f = v("fev1"), L = [];
          if ((!isNaN(w) && (w < 0 || w > 1000)) || (!isNaN(s) && (s < 50 || s > 100)) || (!isNaN(f) && (f < 5 || f > 150))) return null;
          const persist = !isNaN(w) && w >= 6;
          if (g("adeno") && g("wheeze") && persist) L.push(g("mosaic") ? "<b>Post-infectious BO likely</b> — oxygen, azithromycin, steroids (pulse methylprednisolone early), physiotherapy." : "Persistent symptoms ≥ 6 weeks after severe infection: <b>HRCT with expiratory views</b>.");
          if (g("hsct") && !isNaN(f) && f < 80 && g("norev")) L.push("<b>Bronchiolitis obliterans syndrome</b> (fixed obstruction post-transplant) — FAM (fluticasone, azithromycin, montelukast) + transplant team.");
          else if (g("hsct") && (g("wheeze") || g("mosaic"))) L.push("Transplant recipient with airway symptoms: spirometry and HRCT; exclude infection.");
          if (!g("cf") && (g("mosaic") || g("wheeze"))) L.push("Exclude CF (sweat test), immunodeficiency, aspiration, foreign body.");
          if (!isNaN(s)) L.push(s < 92 ? `SpO2 ${s}%: <b>supplemental oxygen</b> (target ≥ 92–94%); consider home oxygen.` : `SpO2 ${s}%: adequate.`);
          if (!isNaN(f) && f < 80 && !g("hsct")) L.push(`FEV1 ${f}%: obstructive defect${g("norev") ? " — fixed, consistent with BO" : ""}.`);
          if (!L.length) L.push("Enter values or tick features.");
          return L;
        });
    },

    ltxcheck(el, U) {
      build(el, U, "Liver transplant recipient checker", [["tac", "Tacrolimus trough (µg/L)", "e.g. 6"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 55"], ["k", "Potassium (mmol/L)", "e.g. 5.0"], ["mo", "Months since transplant", "e.g. 24"]],
        [["fever", "Fever or new cough"], ["lft", "Rising ALT/bilirubin/ALP"], ["inter", "New macrolide, azole, diltiazem or rifampicin/phenytoin"], ["live", "Live vaccine planned"], ["nsaid", "NSAID prescribed"], ["dm", "Diabetes, obesity or hypertension"], ["preg", "Planning pregnancy on mycophenolate"]],
        (v, g) => {
          const t = v("tac"), e = v("egfr"), k = v("k"), m = v("mo"), L = [];
          if ((!isNaN(t) && (t < 0 || t > 60)) || (!isNaN(e) && (e < 2 || e > 200)) || (!isNaN(k) && (k < 1.5 || k > 9)) || (!isNaN(m) && (m < 0 || m > 600))) return null;
          if (g("fever")) L.push("<b>Fever in recipient: low threshold for admission</b> — cultures, CXR; consider CMV, PCP, fungal; inform transplant centre.");
          if (g("lft")) L.push("<b>Rising LFTs</b>: Doppler US (hepatic artery/biliary), tacrolimus level, CMV/HEV — contact transplant centre (rejection vs biliary vs recurrence).");
          if (!isNaN(t)) {
            const hi = !isNaN(m) && m > 12 ? 8 : 10, lo = !isNaN(m) && m > 12 ? 3 : 5;
            L.push(t > hi ? `Tacrolimus ${t}: <b>above typical target</b> — toxicity risk (AKI, tremor, hyperkalaemia); discuss dose.` : t < lo ? `Tacrolimus ${t}: below typical target — rejection risk; check adherence/interactions.` : `Tacrolimus ${t}: within typical range (centre targets vary).`);
          }
          if (g("inter")) L.push("<b>Interaction</b>: macrolides/azoles/diltiazem raise tacrolimus; rifampicin/phenytoin/carbamazepine lower it — choose alternative or check level in 3–5 days.");
          if (!isNaN(e) && e < 60) L.push(`eGFR ${e}: CKD — consider CNI minimisation (transplant centre), BP/ACR control, avoid nephrotoxins.`);
          if (!isNaN(k) && k > 5.5) L.push(`K ${k}: hyperkalaemia (CNI effect) — review drugs, diet; treat if &gt; 6.`);
          if (g("nsaid")) L.push("Avoid NSAIDs with calcineurin inhibitors — use paracetamol.");
          if (g("live")) L.push("<b>Live vaccines contraindicated</b> — use inactivated vaccines (influenza, pneumococcal, recombinant zoster, COVID, HBV).");
          if (g("dm")) L.push("Metabolic risk: lifestyle, statin, BP control (amlodipine fine); GLP-1 RA/SGLT2i in high-risk (AASLD/AST 2026).");
          if (g("preg")) L.push("<b>Stop mycophenolate before conception</b> (teratogenic) — switch with transplant team.");
          if (!L.length) L.push("Enter values or tick issues. Annually: HbA1c, lipids, BP, ACR, skin check, cancer screening.");
          return L;
        });
    },

    sihcheck(el, U) {
      build(el, U, "Spontaneous intracranial hypotension checker", [["weeks", "Duration of headache (weeks)", "e.g. 3"]],
        [["orth", "Headache worse within minutes–hours upright, better lying"], ["dp", "Dural puncture/epidural in last 5 days"], ["neck", "Neck pain, tinnitus, muffled hearing, nausea"], ["ctd", "Connective tissue disorder (Marfan, EDS, joint hypermobility)"], ["mri", "Brain MRI: pachymeningeal enhancement / sagging / venous distension"], ["sdh", "Subdural collections without trauma"], ["low", "Reduced consciousness / cognitive decline"], ["rebound", "After patch: headache worse lying, better upright"]],
        (v, g) => {
          const w = v("weeks"), L = [];
          if (!isNaN(w) && (w < 0 || w > 520)) return null;
          if (g("rebound")) return ["<b>Rebound intracranial hypertension</b> after treatment — consider acetazolamide; neurology review."];
          if (g("dp")) L.push("Recent dural puncture: <b>post-dural puncture headache</b> (see PDPH chapter) rather than SIH.");
          if (g("low")) L.push("<b>Reduced consciousness: emergency</b> — urgent imaging, neurosurgery/neurology; severe brain sag.");
          let s = 0; ["orth", "neck", "ctd", "mri", "sdh"].forEach(k => g(k) && s++);
          if (g("mri") || (g("orth") && g("sdh"))) L.push("<b>SIH likely</b> — early non-targeted epidural blood patch (UK consensus 2023); avoid lumbar puncture; whole-spine MRI.");
          else if (g("orth") && !g("dp")) L.push("Orthostatic headache: <b>brain MRI with contrast</b> (normal MRI does not exclude SIH).");
          if (g("sdh")) L.push("Subdurals without trauma: treat the leak — burr holes alone may worsen sag.");
          if (!isNaN(w) && w > 12 && s) L.push("Long-standing symptoms: headache may lose orthostatic character — keep SIH in mind; specialist centre for myelography.");
          if (g("ctd")) L.push("Connective tissue disorder: higher risk and recurrence.");
          if (!L.length) L.push("Tick features.");
          return L;
        });
    }
  });
})();
