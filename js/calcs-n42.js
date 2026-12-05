/* New-disease batch N-42 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n42.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  mpoxcheck(el, U) {
    el.innerHTML = `<h4>Mpox — suspect case and triage (WHO 2024; Merck 2026)</h4><div class="row">${sel("grp", "Patient", [["adult", "Adult, not pregnant"], ["child", "Child"], ["preg", "Pregnant"], ["hiv", "HIV not virally suppressed / other immunosuppression"]])}</div><div class="checks">${chk("rash", "Vesicles/pustules, deep or umbilicated, or genital/perianal/oral ulcers")}${chk("nodes", "Swollen lymph nodes")}${chk("fev", "Fever, headache, back pain or myalgia")}${chk("exp", "Contact with a case, new sexual partner(s), or travel to an affected area in last 21 days")}${chk("eye", "Eye pain, red eye or lesion near the eye")}${chk("drink", "Cannot eat or drink / dehydrated")}${chk("procto", "Severe rectal pain or bleeding (proctitis)")}${chk("ext", "Extensive, confluent or necrotic lesions")}${chk("sys", "Breathless, confused, low BP or septic")}${chk("sec", "Spreading redness/pus around lesions")}${chk("contact", "This is a well CONTACT (no symptoms) of a confirmed case")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [], grp = g("grp").value;
      if (c("contact")) {
        L.push("<b>Contact:</b> check temperature and skin daily for 21 days; isolation not needed while well.");
        L.push("Offer MVA-BN vaccine ideally within 4 days of exposure (up to 14 days if still well), where available.");
        L.push("If fever, nodes or rash appear → isolate and swab for PCR.");
      } else {
        const sus = c("rash") && (c("nodes") || c("fev") || c("exp"));
        if (!c("rash")) L.push("No typical lesions yet — if contact/exposure plus fever or nodes, isolate and review daily for rash.");
        else L.push(sus ? "<b>Suspected mpox</b> — isolate, wear gloves, gown, eye protection and respirator; swab lesions for PCR; notify." : "Lesions alone: still consider mpox; swab for PCR alongside HSV/VZV/syphilis tests.");
        L.push("Test every patient for HIV and syphilis; STI swabs for genital or rectal lesions.");
        const sev = ["eye", "drink", "procto", "ext", "sys"].filter(c);
        const hr = grp !== "adult";
        if (c("sys")) L.push("<b>Emergency:</b> resuscitate; treat for sepsis; admit to a high-dependency area.");
        if (sev.length || hr) {
          L.push("<b>Admit / specialist care</b>" + (hr ? " — high-risk group (" + ({ child: "child", preg: "pregnancy", hiv: "immunosuppression" })[grp] + ")" : "") + (sev.length ? " — severity features present" : "") + ". Discuss antiviral (tecovirimat) with a specialist; benefit unproven.");
          if (c("eye")) L.push("Same-day eye review; topical trifluridine for ocular lesions.");
          if (c("drink")) L.push("IV or NG fluids; analgesia before feeds; mouth rinses and lidocaine gel.");
          if (c("procto")) L.push("Proctitis: opioid if needed, stool softener, sitz baths; check for gonorrhoea/chlamydia/syphilis.");
          if (grp === "hiv") L.push("Continue ART, or start within 7 days if new diagnosis; CD4 count.");
          if (grp === "preg") L.push("Obstetric review — risk of miscarriage, stillbirth and fetal infection.");
        } else if (c("rash")) L.push("<b>Home isolation</b> if a separate room is possible: pain relief, skin care, fluids; review if eye symptoms, breathlessness or poor intake.");
        if (c("sec")) L.push("Bacterial superinfection — oral antistaphylococcal antibiotic (e.g. cefalexin); IV if spreading fast.");
        L.push("Isolation ends only when all crusts have fallen off and new skin has formed; condoms for 12 weeks after recovery.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  cfsweat(el, U) {
    el.innerHTML = `<h4>Cystic fibrosis — sweat chloride and care checklist (Merck 2026)</h4><div class="row"><label>Sweat chloride (mmol/L)<input type="number" data-k="cl" min="0" max="200" step="1" placeholder="e.g. 72"></label>${sel("age", "Age at test", [["late", "≥ 2 weeks"], ["early", "48 h – 2 weeks"], ["tooearly", "< 48 h of life"]])}${sel("var", "CF-causing CFTR variants found", [["u", "Not tested"], ["0", "None"], ["1", "One"], ["2", "Two"]])}</div><div class="checks">${chk("rep", "This is a second sweat test, also ≥ 60")}${chk("irt", "Positive newborn IRT screen")}${chk("clin", "Typical features (meconium ileus, chronic wet cough, steatorrhoea, failure to thrive)")}${chk("dx", "CF already confirmed — show care checklist")}${chk("f508", "Has at least one F508del variant")}${chk("exac", "More cough/sputum, falling FEV1 or weight loss now")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const cl = parseFloat(g("cl").value), v = g("var").value, age = g("age").value;
      if (!c("dx")) {
        if (age === "tooearly") L.push("<b>Too early:</b> sweat test is not reliable before 48 h of life — repeat later (ideally 2–4 weeks).");
        if (isNaN(cl)) L.push("Enter the sweat chloride value.");
        else if (cl < 0 || cl > 200) L.push("Check the value — outside the plausible range.");
        else if (cl >= 60) L.push(c("rep") || v === "2" ? "<b>Consistent with CF — diagnosis confirmed</b> (two tests ≥ 60 or two CF-causing variants). Refer to a CF centre." : "<b>Consistent with CF</b> — confirm with a second sweat test or CFTR genotyping.");
        else if (cl >= 30) L.push("<b>Intermediate (30–59)</b> — CF possible: repeat sweat test, CFTR genotyping" + (v === "2" ? "; two CF-causing variants with an intermediate value confirm CF" : "") + ". Follow in clinic.");
        else L.push("<b>≤ 29: CF unlikely.</b>" + (c("clin") || c("irt") ? " Strong clinical suspicion or positive screen — discuss with a CF specialist before excluding." : ""));
        if (age === "early" && !isNaN(cl)) L.push("Samples are often inadequate before 2 weeks of age; an inadequate sample is not a result.");
      } else {
        L.push("Airway clearance once or twice daily plus exercise; mucolytic (dornase alfa or 7% hypertonic saline after a bronchodilator).");
        L.push("Pancreatic enzymes with every meal and snack (avoid very high doses — fibrosing colonopathy); 30–50% extra calories; vitamins A, D, E, K; salt in infancy/heat.");
        L.push("Cultures about every 3 months; spirometry from about age 5; vaccines incl. yearly influenza.");
        L.push(c("f508") ? "Eligible for elexacaftor/tezacaftor/ivacaftor from age 2 (vanzacaftor triple from age 6) — specialist." : "Check genotype for modulator eligibility — modulators cover ~90% of people with CF.");
        if (c("exac")) L.push("<b>Exacerbation:</b> antibiotics guided by last culture; IV antipseudomonal combination (e.g. tobramycin + beta-lactam) usually for 2 weeks if moderate–severe; intensify airway clearance.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  scdcrisis(el, U) {
    el.innerHTML = `<h4>Sickle cell disease — acute presentation (Merck 2026)</h4><div class="row"><label>Hb now (g/dL)<input type="number" data-k="hb" min="1" max="20" step="0.1"></label><label>Usual (baseline) Hb (g/dL)<input type="number" data-k="base" min="1" max="20" step="0.1"></label><label>Reticulocytes (%)<input type="number" data-k="ret" min="0" max="60" step="0.1"></label><label>Temperature (°C)<input type="number" data-k="t" min="30" max="43" step="0.1"></label></div><div class="checks">${chk("pain", "Bone / back / joint pain")}${chk("ill", "Looks ill or toxic")}${chk("chest", "Chest pain, breathless, cough or new infiltrate")}${chk("hyp", "Hypoxaemia (SpO₂ low / PO₂ < 65 mm Hg)")}${chk("neuro", "New weakness, speech change, seizure or severe headache")}${chk("spl", "Spleen enlarging")}${chk("liv", "RUQ pain with enlarging liver")}${chk("pri", "Priapism")}${chk("ckd", "Kidney disease")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const hb = n("hb"), base = n("base"), ret = n("ret"), t = n("t");
      const drop = !isNaN(hb) && !isNaN(base) ? base - hb : NaN, tx = [];
      if (!isNaN(drop)) L.push("Hb change from baseline: " + (drop > 0.05 ? "−" : drop < -0.05 ? "+" : "") + Math.abs(drop).toFixed(1) + " g/dL.");
      if (c("neuro")) { L.push("<b>Possible stroke</b> — urgent imaging and <b>exchange transfusion</b>."); tx.push("stroke"); }
      if (c("chest") || c("hyp")) { L.push("<b>Acute chest syndrome</b> until proven otherwise — chest X-ray, SpO₂, broad-spectrum antibiotics, oxygen, analgesia; transfuse early, exchange if severe. New hypoxaemia without infiltrate → consider PE."); tx.push("ACS/hypoxaemia"); }
      if ((!isNaN(t) && t > 38) || c("ill")) L.push("<b>Fever / ill-looking</b> — " + (c("ill") || t > 38 ? "admit, blood cultures, IV broad-spectrum antibiotics now" : "") + " (functional asplenia: pneumococcus, Salmonella).");
      if (c("spl") && drop >= 2) { L.push("<b>Splenic sequestration</b> (Hb fall ≥ 2 g/dL + enlarging spleen) — resuscitate; transfuse cautiously (risk of hyperviscosity as blood returns)."); tx.push("sequestration"); }
      else if (c("spl")) L.push("Enlarging spleen — repeat Hb soon; sequestration if Hb falls ≥ 2 g/dL.");
      if (c("liv") && drop >= 2) { L.push("<b>Hepatic sequestration</b> — cautious transfusion; check LFT, bilirubin, coagulation (intrahepatic cholestasis)."); tx.push("hepatic sequestration"); }
      if (!isNaN(ret) && ret < 1 && (isNaN(drop) || drop > 0)) { L.push("<b>Aplastic crisis</b> (retic < 1%) — likely parvovirus B19; simple transfusion."); tx.push("aplastic crisis"); }
      if (c("pri")) { L.push("<b>Priapism</b> — emergency; transfusion is an indication; urology review."); tx.push("priapism"); }
      if (c("pain")) L.push("<b>Pain crisis:</b> rapid opioid analgesia" + (c("ckd") ? "; avoid NSAIDs (kidney disease)" : " ± NSAID to spare opioids") + "; keep normal hydration; O₂ only if hypoxic. Transfusion does not help uncomplicated pain.");
      L.push(tx.length ? "Transfusion indicated for: " + tx.join(", ") + "." : "No transfusion indication from the entries above.");
      if (L.length === 1 && !c("pain")) L.push("Tick features to see the plan.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  phptsurg(el, U) {
    el.innerHTML = `<h4>Hypercalcaemia severity + parathyroidectomy criteria (Merck 2025–2026; Fifth International Workshop)</h4><div class="row"><label>Corrected calcium (mmol/L)<input type="number" data-k="ca" min="1" max="6" step="0.01" placeholder="e.g. 2.85"></label><label>Lab upper limit (mmol/L)<input type="number" data-k="uln" min="2" max="3" step="0.01" value="2.60"></label>${sel("pth", "Intact PTH", [["u", "Not done"], ["hi", "High"], ["nl", "Normal (inappropriate)"], ["lo", "Low / suppressed"]])}${sel("sex", "Sex", [["f", "Female"], ["m", "Male"]])}<label>24-h urine calcium (mg/day)<input type="number" data-k="uca" min="0" max="1500" step="1"></label><label>Creatinine clearance / eGFR (mL/min)<input type="number" data-k="gfr" min="1" max="200" step="1"></label><label>Lowest T-score<input type="number" data-k="t" min="-6" max="4" step="0.1"></label><label>Age (years)<input type="number" data-k="age" min="1" max="110" step="1"></label></div><div class="checks">${chk("sym", "Symptomatic (stones passed, fractures, confusion, marked symptoms)")}${chk("stone", "Kidney stones or nephrocalcinosis on imaging")}${chk("vfx", "Vertebral fracture")}${chk("fu", "Follow-up unlikely to be reliable")}${chk("lowu", "Urine calcium LOW for the lab range")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const ca = n("ca"), uln = n("uln"), pth = g("pth").value, uca = n("uca"), gfr = n("gfr"), t = n("t"), age = n("age");
      if (isNaN(ca)) { out.innerHTML = "Enter corrected calcium."; return; }
      if (ca < 1 || ca > 6) { out.innerHTML = "Check the calcium value (expected mmol/L)."; return; }
      if (ca >= 4.5) L.push("<b>Severe hypercalcaemia (≥ 4.5 mmol/L)</b> — risk of shock, renal failure, death: IV saline, consider haemodialysis, senior help now.");
      else if (ca >= 2.9) L.push("<b>Moderate hypercalcaemia (2.9–4.5)</b> — IV 0.9% saline 1–2 L over 2–4 h, furosemide only after volume repletion; bisphosphonate (zoledronic acid 4 mg IV) / calcitonin depending on cause.");
      else if (!isNaN(uln) && ca > uln) L.push("Mild hypercalcaemia (< 2.9) — treat the cause; fluids if symptomatic.");
      else L.push("Calcium is not above the entered upper limit.");
      if (ca > 3.25) L.push("Calcium > 3.25 mmol/L suggests a cause other than hyperparathyroidism (e.g. cancer) — look for it.");
      const high = isNaN(uln) || ca > uln;
      if (!high) L.push("PTH interpretation applies only when calcium is high.");
      else if (pth === "lo") L.push("PTH suppressed → not PTH-driven: malignancy, vitamin D excess, granulomatous disease, drugs.");
      else if (pth === "hi" || pth === "nl") {
        L.push("PTH " + (pth === "nl" ? "inappropriately normal" : "high") + " with high calcium → PTH-mediated (primary HPT or FHH).");
        if (c("lowu")) L.push("Urine calcium is low — consider <b>FHH</b> before any surgery (surgery does not help FHH).");
        else if (isNaN(uca)) L.push("Measure 24-h urine calcium to exclude FHH.");
        const cr = [];
        if (c("sym")) cr.push("symptomatic");
        if (!isNaN(uln) && ca - uln > 0.25) cr.push("calcium > 0.25 mmol/L above upper limit");
        if (!isNaN(uca) && uca > (g("sex").value === "f" ? 250 : 300)) cr.push("hypercalciuria > " + (g("sex").value === "f" ? 250 : 300) + " mg/day");
        if (c("stone")) cr.push("stones / nephrocalcinosis");
        if (!isNaN(gfr) && gfr < 60) cr.push("CrCl < 60 mL/min");
        if ((!isNaN(t) && t <= -2.5) || c("vfx")) cr.push("T-score ≤ −2.5 or vertebral fracture");
        if (!isNaN(age) && age < 50) cr.push("age < 50");
        if (c("fu")) cr.push("unreliable follow-up");
        L.push(cr.length ? "<b>Parathyroidectomy indicated</b> — " + cr.join("; ") + ". Refer to an experienced surgeon; localisation imaging only after this decision." : "No surgical criterion met (with data entered): observe — calcium and creatinine every 6 months, DXA yearly, fluids, avoid thiazides; surgery remains an option.");
      } else L.push("Measure intact PTH to classify.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  shuntcheck(el, U) {
    el.innerHTML = `<h4>Large head / hydrocephalus shunt problem (Merck 2025)</h4><div class="row">${sel("sh", "Child has", [["none", "No shunt"], ["vp", "VP (or VA) shunt"], ["etv", "ETV done"]])}${sel("font", "Anterior fontanelle", [["open", "Open"], ["closed", "Closed"]])}</div><div class="checks">${chk("ofc", "Head circumference crossing centiles upward")}${chk("bulge", "Bulging fontanelle / split sutures")}${chk("vom", "Vomiting")}${chk("head", "Headache")}${chk("leth", "Lethargy, drowsiness or irritability")}${chk("eye", "Upward-gaze palsy ('sunsetting'), new squint or poor vision")}${chk("sz", "Seizure")}${chk("fev", "Fever")}${chk("red", "Redness or swelling along the shunt tubing")}${chk("sch", "Gradual decline in school performance / behaviour")}${chk("dev", "Normal development and large parental head size")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [], sh = g("sh").value;
      const icp = ["bulge", "vom", "head", "leth", "eye", "sz"].filter(c).length;
      if (sh !== "none") {
        if (c("leth") || c("eye") || c("sz") || icp >= 2) L.push("<b>Possible " + (sh === "vp" ? "shunt malfunction" : "ETV failure") + " — EMERGENCY.</b> ABC, treat seizures, urgent neurosurgical contact; neuroimaging" + (sh === "vp" ? " + shunt series" : "") + ". Do not rely on pumping the bulb.");
        else if (icp === 1 || c("sch")) L.push("Possible slow " + (sh === "vp" ? "shunt blockage" : "ETV failure") + " — same-day review with imaging; school decline can be the only sign.");
        if (sh === "vp" && (c("fev") || c("red"))) L.push("<b>Possible shunt infection</b> — blood cultures, neurosurgeon to sample CSF; antibiotics; shunt usually removed and replaced.");
        if (!icp && !c("fev") && !c("red") && !c("sch")) L.push("No warning features ticked — give parents written warning signs of shunt failure.");
      } else {
        if (c("ofc") || c("bulge") || icp) {
          L.push((icp >= 2 || c("leth") || c("eye") || c("sz")) ? "<b>Raised pressure features — image today</b> and refer to paediatric neurosurgery." : "Suspected hydrocephalus — arrange imaging and plot head circumference serially.");
          L.push(g("font").value === "open" ? "Imaging: cranial ultrasound through the open fontanelle." : "Imaging: CT or MRI (fontanelle closed — pressure can rise quickly without head growth).");
          if (c("fev")) L.push("Fever — consider meningitis (cause of communicating hydrocephalus) or subdural effusion.");
        } else L.push("No hydrocephalus warning features ticked.");
        if (c("dev") && !icp && !c("bulge")) L.push("Normal development + large parental heads suggests benign familial macrocephaly — still image once if crossing centiles.");
        L.push("Papilloedema is a late sign — its absence does not exclude hydrocephalus.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
