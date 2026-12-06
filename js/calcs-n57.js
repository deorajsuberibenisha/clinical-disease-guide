/* Calculators for batch N-57 (6 Dec 2026): t1318plan, pagetplan, dupplan, bursaplan, onrisk.
   Every threshold comes from the sources named on the matching page (Merck Manual Professional; DailyMed labels;
   Khodaee AFP 2017; Cereda & Carey 2012; Kepple 2021 via Merck; AAOS OrthoInfo). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    t1318plan(el, U) {
      el.innerHTML = `<h4>Trisomy 13 / 18: care and surveillance checklist</h4>
<div class="row">${sel("type", "Diagnosis", [["none", "Choose…"], ["t18", "Trisomy 18 (Edwards)"], ["t13", "Trisomy 13 (Patau)"], ["sus", "Suspected — not yet confirmed"]])}
${sel("age", "Age now", [["new", "Newborn (first days)"], ["inf", "1–12 months"], ["tod", "1–4 years"], ["sch", "4–7 years"], ["old", "7–12 years"], ["teen", "12 years or older"]])}
${sel("goal", "Family's chosen plan", [["undec", "Not yet discussed"], ["comfort", "Comfort-focused care"], ["full", "Life-prolonging care"]])}</div>
<div class="checks" style="margin-top:8px">${chk("apnoea", "Apnoea spells")}${chk("feed", "Feeding difficulty / poor suck")}${chk("heart", "Heart defect")}${chk("seiz", "Seizures")}${chk("airway", "Noisy breathing / airway obstruction")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const t = v("type"), a = v("age"), goal = v("goal");
        if (t === "none") { out.innerHTML = ul(["Choose the diagnosis."]); return; }
        const L = [];
        if (t === "sus") L.push("Confirm by karyotype (± FISH or chromosomal microarray) on a peripheral blood sample — do not rely on appearance or a screening result alone (Merck).");
        if (goal === "undec") L.push("<b>Plan care with the family first.</b> Both comfort-focused and life-prolonging pathways are accepted; decisions are individual (Merck; Cereda 2012). Offer palliative-care team support.");
        if (goal === "comfort") L.push("Comfort-focused plan: keep the baby warm and fed (cup, spoon or nasogastric tube), treat pain and seizures, support the family; avoid invasive procedures the family has declined (Merck).");
        if (goal === "full") L.push("Life-prolonging plan: noninvasive feeding support (NG or gastrostomy), respiratory support, treat seizures; many children survive cardiac surgery (82–91% in reported series) — refer to a paediatric cardiac centre (Cereda 2012).");
        if (g("apnoea")) L.push("Apnoea: central apnoea is a leading cause of death in trisomy 18 (Cereda 2012); discuss home plan and monitoring with the family.");
        if (g("airway")) L.push("Airway: upper airway obstruction is under-recognised — airway assessment ± sleep study (Merck; Cereda 2012).");
        if (g("feed")) L.push("Feeding: feeding problems are almost universal — early speech/feeding therapy; enteral (tube) feeding often needed (Merck; Cereda 2012).");
        if (g("heart")) L.push("Heart defect: echocardiogram and paediatric cardiology review.");
        if (g("seiz")) L.push("Seizures (about 30% in trisomy 18): standard anticonvulsant treatment usually controls them (Merck; Cereda 2012).");
        if (t === "t18" || t === "sus") {
          const S = {
            new: "Newborn (trisomy 18 protocol): examination for anomalies, full blood count, echocardiogram, abdominal ultrasound incl. kidneys at 48–72 h, cranial ultrasound/MRI, eye screening, airway assessment, baseline serum AFP.",
            inf: "0–12 months: abdominal ultrasound and serum AFP at 3, 6, 9 and 12 months (hepatoblastoma, Wilms tumour); frequent feeding assessment; hearing test at 6–8 months; dental screening.",
            tod: "1–4 years: annual eye review; serum AFP every 3–4 months; abdominal ultrasound every 3 months until 4 years; dental review every 6 months; after age 2 annual orthopaedic examination and spine X-ray.",
            sch: "4–7 years: annual eye and orthopaedic review with spine X-ray; abdominal ultrasound every 6 months; kidney ultrasound every 3 months until 7 years; dental review every 6 months.",
            old: "7–12 years: annual eye and orthopaedic review; abdominal ultrasound every 6 months until 12 years.",
            teen: "Puberty / ≥ 12 years: watch for seizures, behaviour change and menses (amenorrhoea risk); annual eye and orthopaedic review."
          };
          L.push(`<b>Surveillance</b> — ${S[a]} (Kepple 2021 protocol, quoted by Merck; expert opinion).`);
        } else {
          L.push("Trisomy 13: no published surveillance protocol was found in the sources read — check eyes (microphthalmia, coloboma), hearing (loss common), heart (57–80% defects), kidneys and genitalia, and screen for apnoea (Merck).");
        }
        L.push("Recurrence risk after a child with full trisomy 18 is about 1%; a translocation needs parental karyotypes (Cereda 2012; Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pagetplan(el, U) {
      el.innerHTML = `<h4>Paget disease of bone: treat or watch?</h4>
<div class="row">${num("alp", "Alkaline phosphatase (× upper limit of normal)", "e.g. 2.5")}${num("crcl", "Creatinine clearance (mL/min)", "e.g. 60")}${num("vitd", "25-OH vitamin D (ng/mL)", "e.g. 30")}</div>
<div class="checks" style="margin-top:8px">${chk("pain", "Bone pain clearly from the pagetic site")}${chk("risk", "Site at risk: skull (hearing), spine, long bone or next to a major joint")}${chk("surg", "Orthopaedic surgery planned on pagetic bone")}${chk("ggt", "GGT also raised (ALP may be from liver)")}${chk("newpain", "New or severe pain / swelling at a pagetic site")}${chk("ca", "Serum calcium high")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const alp = numv(el, U, "alp"), cr = numv(el, U, "crcl"), vd = numv(el, U, "vitd");
        const L = [];
        if ([alp, cr, vd].some(x => Number.isNaN(x)) || (alp !== null && alp < 0) || (cr !== null && cr < 0) || (vd !== null && vd < 0)) { out.innerHTML = ul(["Enter valid positive numbers."]); return; }
        if (g("newpain")) L.push("<b>Red flag:</b> new or severe pain at a pagetic site — repeat X-ray, CT/MRI and consider biopsy to exclude osteosarcoma or giant cell tumour (Merck).");
        if (g("ca")) L.push("High calcium in a walking patient suggests coexisting hyperparathyroidism — check PTH (Merck).");
        if (g("ggt")) L.push("GGT raised in proportion: measure bone-specific ALP before attributing ALP to Paget (Merck).");
        const high = alp !== null && alp >= 2;
        const treat = g("pain") || g("risk") || g("surg") || high;
        if (!treat) {
          L.push(alp === null ? "Enter ALP or tick the indications." : `ALP ${alp} × ULN with no symptoms and no site at risk: localized asymptomatic disease may not need treatment; recheck ALP periodically (Merck).`);
          out.innerHTML = ul(L); return;
        }
        const why = [g("pain") && "pagetic pain", g("risk") && "site at risk of complications", g("surg") && "planned surgery (reduce bleeding)", high && "ALP ≥ 2 × ULN"].filter(Boolean).join(", ");
        L.push(`Treatment indicated (${why}) (Merck; zoledronic acid and alendronate labels).`);
        if (cr !== null && cr < 35) {
          L.push(`<b>CrCl ${cr} mL/min (&lt; 35):</b> zoledronic acid is contraindicated and alendronate is not recommended — analgesia; calcitonin is the listed alternative (Merck; labels). Specialist advice.`);
        } else {
          if (vd !== null && vd <= 25) L.push(`Vitamin D ${vd} ng/mL: replete first — hypocalcaemia after zoledronic acid occurred with levels ≤ 10 ng/mL; > 25 ng/mL is suggested (Merck).`);
          L.push("First line: <b>zoledronic acid 5 mg IV once</b>, infused over at least 15 minutes; then calcium 1500 mg/day (divided) + vitamin D 800 IU/day, especially for 2 weeks after (label; Merck first-line). Paracetamol may reduce the flu-like reaction (25% in trials). Not on Bhutan NEML.");
          L.push("Oral alternative (on NEML as 70 mg weekly — the Paget dose needs 40 mg tablets): alendronate 40 mg once daily for 6 months, taken fasting with a full glass of water, upright 30 minutes (label).");
          if (cr === null) L.push("Check creatinine clearance (Cockcroft-Gault) before any bisphosphonate.");
        }
        L.push("Before treatment: dental check (osteonecrosis of the jaw warning). Follow ALP; re-treatment may be considered if ALP rises again or fails to normalise (labels).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    dupplan(el, U) {
      el.innerHTML = `<h4>Dupuytren disease: stage and options</h4>
<div class="row">${sel("stage", "What is present", [["none", "Choose…"], ["nod", "Palm nodule or pit only (no bent finger)"], ["cord", "Cord, finger bends a little, hand flat on table"], ["fail", "Cannot place hand flat on a table"]])}
${sel("joint", "Main joint bent", [["mcp", "Knuckle (MCP) joint"], ["pip", "Middle finger joint (PIP)"], ["both", "Both / several fingers"]])}</div>
<div class="checks" style="margin-top:8px">${chk("young", "Onset before about 50 / strong family history")}${chk("ect", "Garrod knuckle pads, Peyronie disease or plantar nodules")}${chk("tender", "Tender nodule")}${chk("dm", "Diabetes, alcohol use or epilepsy")}${chk("mimic", "Tendon locks or clicks / numbness / skin tightness elsewhere")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const s = v("stage"), j = v("joint");
        if (s === "none") { out.innerHTML = ul(["Choose what is present."]); return; }
        const L = [];
        if (g("mimic")) L.push("Check for mimics: locked trigger finger, ulnar claw hand, diabetic stiff hand, systemic sclerosis, complex regional pain syndrome (Merck).");
        if (s === "nod") {
          L.push("Early disease: watch and review; nodule tenderness usually settles without treatment (Merck). Teach the table-top test — return when the hand cannot lie flat.");
          if (g("tender")) L.push("Persistent tender nodule: corticosteroid injection into the nodule (e.g. triamcinolone 40 mg/mL, on NEML) may help before contracture forms (Merck).");
        } else if (s === "cord") {
          L.push("Cord with mild bend and hand still flat: observe, review every few months; surgery is not yet needed (Merck: surgery when the hand cannot be placed flat).");
          if (j !== "mcp") L.push("PIP involvement progresses and recovers less well — earlier referral to a hand surgeon (Merck).");
        } else {
          L.push("<b>Positive table-top test — refer to a hand / orthopaedic surgeon.</b> Options (Merck): percutaneous needle fasciotomy (quick recovery, more recurrence), collagenase injection (best for MCP; not available in Bhutan), open fasciectomy (best for severe multi-finger disease; fewest recurrences).");
          if (j === "pip" || j === "both") L.push("Significant PIP contracture is a firm indication for surgery (Merck).");
        }
        if (g("young") || g("ect")) L.push("Dupuytren diathesis features (young onset, family history, Garrod pads, Peyronie, plantar disease): higher recurrence after any treatment — counsel (Merck).");
        if (g("dm")) L.push("Associations: diabetes, alcohol use, epilepsy — review glucose and alcohol (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bursaplan(el, U) {
      el.innerHTML = `<h4>Swollen bursa: septic or not?</h4>
<div class="row">${sel("site", "Bursa", [["ole", "Olecranon (elbow)"], ["pre", "Prepatellar (front of knee)"], ["tro", "Greater trochanter (side of hip)"], ["sub", "Subacromial (shoulder)"], ["pes", "Pes anserine (inner knee)"], ["ilio", "Iliopsoas (groin)"], ["retro", "Retrocalcaneal (heel)"]])}
${num("wbc", "Bursal fluid WBC (/mm³), if aspirated", "e.g. 3000")}${num("glu", "Fluid : serum glucose ratio, if known", "e.g. 0.8")}</div>
<div class="checks" style="margin-top:8px">${chk("fever", "Fever")}${chk("warm", "Warm, red, tender with pitting oedema")}${chk("skin", "Skin break, abrasion or cellulitis over the bursa")}${chk("imm", "Diabetes, CKD, steroids or other immunosuppression")}${chk("pus", "Aspirate cloudy or pus")}${chk("gout", "Gout or rheumatoid arthritis")}${chk("blood", "Blow / anticoagulant — sudden swelling")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const site = U.$("[data-k=site]", el).value;
        const wbc = numv(el, U, "wbc"), glu = numv(el, U, "glu");
        if ([wbc, glu].some(x => Number.isNaN(x)) || (wbc !== null && wbc < 0) || (glu !== null && glu < 0)) { out.innerHTML = ul(["Enter valid positive numbers."]); return; }
        const superficial = site === "ole" || site === "pre";
        const L = [];
        let flags = ["fever", "warm", "skin", "pus"].filter(g).length;
        const fluidSeptic = (glu !== null && glu < 0.5) || g("pus");
        if (fever_or(g)) L.push("Fever with bursitis = septic bursitis until proven otherwise; absence of fever does not exclude it (Khodaee AFP 2017).");
        if (wbc !== null) {
          if (wbc >= 20000) L.push(`Fluid WBC ${wbc}/mm³: above the usual non-septic ranges (< 1,500 traumatic, < 20,000 crystal) — treat as septic unless crystals explain it (AFP 2017).`);
          else if (wbc >= 1500) L.push(`Fluid WBC ${wbc}/mm³: overlaps septic (from 1,000) and crystal/haemorrhagic ranges — decide with Gram stain, culture, crystals and glucose ratio (AFP 2017).`);
          else L.push(`Fluid WBC ${wbc}/mm³: fits microtraumatic bursitis, but septic fluid can start at 1,000 — check Gram stain and culture (AFP 2017).`);
        }
        if (glu !== null) L.push(`Fluid : serum glucose ${glu} — ${glu < 0.5 ? "&lt; 0.5 suggests infection" : "≥ 0.5 fits non-septic bursitis"} (AFP 2017).`);
        const septic = fluidSeptic || flags >= 2 || (wbc !== null && wbc >= 20000 && !g("gout"));
        if (septic) {
          L.push("<b>Likely septic bursitis</b> (S. aureus causes 80–85%): aspirate first with an 18–22 G needle (Z-track), send Gram stain, culture, cell count, crystals, glucose; then anti-staphylococcal antibiotic — e.g. cloxacillin or cefazolin (on NEML); penicillin allergy: clindamycin or cotrimoxazole; usual course 10–14 days (AFP 2017; Merck).");
          if (g("imm") || g("fever")) L.push("Systemic signs or immunosuppression: admit for IV antibiotics; oral-only treatment failed in 39–50% (AFP 2017).");
          L.push("Drainage or bursectomy if not improving with antibiotics and aspiration (Merck; AAOS).");
        } else if (superficial && (g("warm") || g("skin") || g("imm"))) {
          L.push("Possible infection of a superficial bursa — aspirate before antibiotics (Merck: olecranon and prepatellar are most prone to infection; aspirate especially if immunosuppressed).");
        } else if (g("blood")) {
          L.push("Likely haemorrhagic bursitis after a blow or anticoagulant: ice, compression, rest; check INR if on warfarin; aspirate only if infection or crystals are suspected (Merck; AFP 2017).");
        } else if (g("gout")) {
          L.push("Inflammatory (gout or RA) bursitis: aspirate to confirm crystals and exclude infection; treat the gout flare; intrabursal steroid is reasonable once infection is excluded (AFP 2017; Merck).");
        } else {
          L.push("Non-septic bursitis: activity change, padding, ice, NSAID (e.g. ibuprofen), compression; physiotherapy as pain settles (Merck; AFP 2017). Do not aspirate a non-inflamed superficial bursa — risk of introducing infection (AFP 2017).");
          if (!superficial) L.push("Deep bursa (trochanteric, subacromial, pes anserine) not settling: triamcinolone 40 mg/mL 0.5–1 mL ± 1 mL lidocaine 2% into the bursa once infection is excluded — short-term relief; limit repeat injections (Merck; AAOS).");
          else L.push("Superficial bursa: steroid injection should not be routine (skin atrophy, infection) (AFP 2017); AAOS allows aspiration + injection for olecranon bursitis not settling after 3–6 weeks.");
        }
        out.innerHTML = ul(L);
        function fever_or(gg) { return gg("fever"); }
      };
      wire(el, go);
    },

    onrisk(el, U) {
      el.innerHTML = `<h4>Osteonecrosis: risk factors and next step</h4>
<div class="row">${num("pred", "Prednisolone (or equivalent) mg/day", "e.g. 30")}${num("wk", "For how many weeks", "e.g. 8")}${num("eth", "Alcohol, mL ethanol per week", "e.g. 500")}
${sel("xr", "Plain X-ray of the painful joint", [["none", "Not done yet"], ["norm", "Normal"], ["scl", "Sclerosis / lucency only"], ["cres", "Crescent sign (subchondral fracture)"], ["col", "Collapse / flattening or arthritis"]])}
${sel("joint", "Joint", [["hip", "Hip (groin pain)"], ["knee", "Knee"], ["sh", "Shoulder"]])}</div>
<div class="checks" style="margin-top:8px">${chk("frac", "Displaced femoral neck fracture or hip dislocation")}${chk("scd", "Sickle cell disease")}${chk("sle", "SLE / inflammatory disease")}${chk("other", "HIV, transplant, chemo, radiation, Gaucher, decompression sickness")}${chk("eth6", "Heavy drinking for more than 6 months")}${chk("old", "Older adult, sudden knee pain, no trauma")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const pred = numv(el, U, "pred"), wk = numv(el, U, "wk"), eth = numv(el, U, "eth");
        if ([pred, wk, eth].some(x => Number.isNaN(x) || (x !== null && x < 0))) { out.innerHTML = ul(["Enter valid positive numbers."]); return; }
        const L = [], R = [];
        if (pred !== null && wk !== null) {
          const cum = Math.round(pred * wk * 7);
          L.push(`Cumulative steroid ≈ <b>${cum} mg</b> prednisolone-equivalent.`);
          if (cum > 2000 || (pred > 20 && wk >= 3)) R.push("glucocorticoid (> 20 mg/day for weeks or > 2000 mg cumulative)");
          else if (pred > 0) R.push("glucocorticoid exposure (lower dose — osteonecrosis still reported)");
        }
        if (eth !== null && eth > 400 && g("eth6")) R.push("alcohol > 400 mL ethanol/week for > 6 months");
        else if (eth !== null && eth > 400) R.push("alcohol > 400 mL ethanol/week (risk rises after 6 months)");
        if (g("frac")) R.push("trauma (displaced subcapital fracture / dislocation — the commonest cause)");
        if (g("scd")) R.push("sickle cell disease");
        if (g("sle")) R.push("SLE / inflammatory disease");
        if (g("other")) R.push("other listed risk factor");
        L.push(R.length ? `Risk factors: ${R.join("; ")} (Merck).` : "No listed risk factor ticked — at least 20% of cases are idiopathic (Merck).");
        const xr = v("xr"), j = v("joint");
        if (g("old") && j === "knee") L.push("Older adult with sudden knee pain and no trauma: think SONK (an insufficiency fracture) — usually non-operative: analgesia, crutches, progressive weight bearing (Merck).");
        if (xr === "none") L.push("Next: plain X-ray of the joint (Merck; ACR).");
        else if (xr === "norm" || xr === "scl") L.push(`X-ray ${xr === "norm" ? "normal" : "early changes"} with suspicion: <b>MRI${j === "hip" ? " of both hips" : ""}</b> early — far more sensitive; nontraumatic hip disease is bilateral in about 60% (Merck).`);
        else if (xr === "cres") L.push("Crescent sign = subchondral fracture: urgent orthopaedic referral; joint-preserving surgery works best before collapse (Merck; AAOS).");
        else L.push("Collapse or arthritis: joint-saving procedures rarely succeed; total joint replacement relieves pain reliably (Merck; AAOS).");
        if (xr === "norm" || xr === "scl") L.push("Pre-collapse symptomatic or medium-to-large lesion: refer for core decompression (protected weight bearing 4–6 weeks) (Merck). Reduce steroids and alcohol where possible.");
        L.push("Pain relief: paracetamol / NSAID, crutches; drugs such as bisphosphonates or anticoagulants are not routine (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
