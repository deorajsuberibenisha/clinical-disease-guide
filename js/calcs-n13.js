/* New-disease batch N-13 calculators (4 Dec 2026, session f75a768b). File: js/calcs-n13.js
   sleclass: 2019 EULAR/ACR SLE classification (weights from Merck table) + EULAR 2023 HCQ dose. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  sleclass(el, U) {
    const D = [
      ["con", "Constitutional", [["0", "—"], ["2", "Fever &gt;38 °C (2)"]], 1],
      ["hae", "Haematologic", [["0", "—"], ["3", "Leucopenia &lt;4000 (3)"], ["4", "Platelets &lt;100,000 or autoimmune haemolysis (4)"]], 1],
      ["neu", "Neuropsychiatric", [["0", "—"], ["2", "Delirium (2)"], ["3", "Psychosis (3)"], ["5", "Seizure (5)"]], 1],
      ["muc", "Mucocutaneous", [["0", "—"], ["2", "Alopecia or oral ulcers (2)"], ["4", "Subacute cutaneous / discoid (4)"], ["6", "Acute cutaneous lupus (6)"]], 1],
      ["ser", "Serosal", [["0", "—"], ["5", "Pleural or pericardial effusion (5)"], ["6", "Acute pericarditis (6)"]], 1],
      ["msk", "Musculoskeletal", [["0", "—"], ["6", "Joint involvement (6)"]], 1],
      ["ren", "Renal", [["0", "—"], ["4", "Proteinuria &gt;0.5 g/24 h (4)"], ["8", "Biopsy class II or V (8)"], ["10", "Biopsy class III or IV (10)"]], 1],
      ["apl", "Antiphospholipid antibodies", [["0", "—"], ["2", "Positive (2)"]], 0],
      ["com", "Complement", [["0", "—"], ["3", "Low C3 or C4 (3)"], ["4", "Low C3 and C4 (4)"]], 0],
      ["ab", "SLE-specific antibody", [["0", "—"], ["6", "Anti-dsDNA or anti-Smith (6)"]], 0]];
    el.innerHTML = `<h4>2019 EULAR/ACR SLE classification + hydroxychloroquine dose (EULAR 2023)</h4><div class="row">${sel("ana", "ANA ≥1:80 (entry)", [["y", "Yes"], ["n", "No / not done"]])}<label>Weight kg<input type="number" step="any" data-k="wt" placeholder="e.g. 52"></label></div><div class="row" style="margin-top:8px">${D.map(([k, t, o]) => sel(k, t, o)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), wt = U.num(g("wt")), out = U.$(".out", el);
      const L = [];
      if (g("ana").value !== "y") { L.push("Entry criterion not met: classification requires ANA ≥1:80. A negative ANA makes SLE very unlikely."); }
      else {
        const s = D.reduce((a, [k]) => a + +g(k).value, 0), clin = D.some(([k, , , cl]) => cl && +g(k).value > 0);
        L.push(`Score <b>${s}</b>${clin ? "" : " (no clinical criterion yet)"}: ${s >= 10 && clin ? "<b>classifies as SLE</b>" : "does not meet classification — consider other diagnoses or review"}. (Classification criteria support, not replace, clinical diagnosis.)`);
        if (+g("ren").value >= 4) L.push("Renal involvement: urine protein:creatinine, creatinine, BP; urgent nephrology/biopsy.");
        if (+g("neu").value >= 3 || +g("hae").value >= 4 || +g("ren").value >= 8) L.push("<b>Organ-threatening features</b>: urgent specialist; IV methylprednisolone ± cyclophosphamide/mycophenolate — exclude infection first.");
      }
      if (wt > 0) { const d = Math.min(400, wt * 5); L.push(`Hydroxychloroquine 5 mg/kg/day = <b>${Math.round(d)} mg/day</b> (max 400 mg; with 200 mg tablets use the nearest practical weekly regimen); baseline and yearly eye exam.`); }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ibpcheck(el, U) {
    el.innerHTML = `<h4>Chronic back pain: inflammatory features? (ASAS IBP features — standard; ASAS-EULAR 2022 / Merck 2026)</h4><div class="checks">${chk("age", "Onset before age 40")}${chk("ins", "Insidious onset")}${chk("ex", "Improves with exercise")}${chk("rest", "No improvement with rest")}${chk("night", "Pain at night (improves on getting up)")}${chk("dur", "Present ≥3 months")}${chk("uv", "Past anterior uveitis")}${chk("ent", "Heel/Achilles pain or dactylitis")}${chk("pso", "Psoriasis or inflammatory bowel disease")}${chk("fam", "Family history of SpA")}${chk("red", "Fever, weight loss, night sweats, focal spinal tenderness")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const L = [];
      const ibp = ["age", "ins", "ex", "rest", "night"].filter(c).length, sp = ["uv", "ent", "pso", "fam"].filter(c).length;
      if (c("red")) L.push("<b>Red flags</b>: exclude TB spine, brucellosis, infection or malignancy first (imaging, CRP, cultures).");
      L.push(`Inflammatory back pain features: <b>${ibp}/5</b>${ibp >= 4 ? " — <b>inflammatory back pain</b>" : ""}; other SpA features: ${sp}.`);
      if (c("dur") && (ibp >= 4 || sp >= 1)) L.push("Suspect <b>axial spondyloarthritis</b>: ESR/CRP, FBC, HLA-B27, sacroiliac X-ray (MRI if normal); refer to rheumatology.");
      else if (!c("dur")) L.push("Symptoms under 3 months: review; SpA criteria need chronic back pain.");
      else L.push("Pattern not typical of inflammatory back pain — manage as mechanical back pain and review.");
      if (ibp >= 4 || sp >= 1) L.push("Start: daily exercise/physiotherapy and a full-dose NSAID (e.g. indomethacin or diclofenac) with stomach protection if needed; avoid long-term steroids.");
      if (c("uv")) L.push("Uveitis history: same-day ophthalmology for any recurrence.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  reacheck(el, U) {
    el.innerHTML = `<h4>Acute arthritis: septic, crystal, gonococcal or reactive? (Merck 2026; septic exclusion standard)</h4><div class="checks">${chk("fev", "Fever, very hot single joint, unable to bear weight")}${chk("org", "Aspirate: organisms on Gram stain / culture positive")}${chk("cry", "Aspirate: crystals")}${chk("mig", "Migratory joint pains, wrist/hand tenosynovitis, skin pustules")}${chk("dia", "Diarrhoea in past 1–4 weeks")}${chk("ure", "Urethral/vaginal discharge or dysuria recently")}${chk("asym", "Asymmetric knees/ankles/toes")}${chk("dac", "Dactylitis or heel/Achilles pain")}${chk("eye", "Red eye / conjunctivitis")}${chk("ski", "Mouth ulcers, balanitis or scaly palms/soles")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const L = [];
      if (c("org")) L.push("<b>Septic arthritis</b>: IV antibiotics and drainage — see Bone & joint infection.");
      else if (c("fev")) L.push("<b>Treat as septic until proven otherwise</b>: aspirate before antibiotics if possible; blood cultures; IV antibiotics.");
      if (c("cry")) L.push("Crystals: gout or pseudogout pathway.");
      if (c("mig")) L.push("Possible <b>disseminated gonococcal infection</b>: cultures (blood, genital, joint), ceftriaxone; treat partner.");
      const trig = c("dia") || c("ure"), feat = ["asym", "dac", "eye", "ski"].filter(c).length;
      if (!c("org") && !c("cry") && trig && feat >= 1) L.push(`<b>Reactive arthritis likely</b> (${c("ure") ? "sexually acquired" : "post-dysenteric"}): NSAID (e.g. indomethacin 25–50 mg three times daily), joint injection if resistant after infection excluded${c("ure") ? "; test/treat chlamydia and gonorrhoea, HIV and syphilis; treat partner" : ""}.`);
      else if (!L.length) L.push("Not enough features — aspirate the joint and reassess.");
      if (c("eye")) L.push("Red eye: check for anterior uveitis — same-day ophthalmology if painful or vision reduced.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  pmrgca(el, U) {
    el.innerHTML = `<h4>PMR or GCA? First steps (EULAR 2025 / Merck 2024–26)</h4><div class="row"><label>Age<input type="number" data-k="age" placeholder="e.g. 74"></label><label>ESR mm/h<input type="number" data-k="esr" placeholder="e.g. 95"></label><label>CRP mg/L<input type="number" step="any" data-k="crp" placeholder="e.g. 40"></label></div><div class="checks" style="margin-top:8px">${chk("ha", "New headache")}${chk("jaw", "Jaw or tongue pain on chewing")}${chk("scalp", "Scalp tenderness / tender thick temporal artery")}${chk("vis", "Visual disturbance (blur, double, transient loss)")}${chk("girdle", "Bilateral shoulder ± hip aching with morning stiffness")}${chk("arm", "Arm claudication, unequal arm BP, bruits")}${chk("dm", "Diabetes / osteoporosis risk")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), esr = U.num(g("esr")), crp = U.num(g("crp")), out = U.$(".out", el);
      const L = [];
      const gca = c("ha") || c("jaw") || c("scalp") || c("vis") || c("arm");
      if (age > 0 && age < 50) L.push("Under 50: PMR/GCA unlikely — consider other diagnoses (Takayasu if large-vessel signs).");
      const infl = esr > 0 || crp > 0 ? `ESR ${esr || "—"}, CRP ${crp || "—"} (compare with your lab range)` : "not entered";
      if (gca) {
        L.push(c("vis") ? "<b>Suspected GCA with visual symptoms</b>: IV methylprednisolone 500–1000 mg daily for 3–5 days (or prednisolone 60 mg now if IV unavailable); <b>same-day ophthalmology</b>; rheumatology within 24 h." : "<b>Suspected GCA</b>: prednisolone <b>40–60 mg today</b> without waiting for tests; refer within 24 h; ESR, CRP, FBC; biopsy/ultrasound within 2 weeks.");
        L.push("ESR/CRP usually raised, but a normal result does not exclude GCA — clinical suspicion drives treatment.");
      } else if (c("girdle")) {
        L.push(`<b>Possible PMR</b> (${infl}; usually raised in PMR): exclude mimics (RA, myeloma, thyroid, myositis, infection); once confirmed, prednisolone <b>15–25 mg/day</b> then slow taper; ask about GCA symptoms at every visit.`);
      } else L.push("Tick the features present.");
      if (gca || c("girdle")) L.push("Steroid protection: calcium/vitamin D, bone assessment, PPI if GI risk" + (c("dm") ? ", close glucose monitoring" : "") + ".");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  jiacheck(el, U) {
    el.innerHTML = `<h4>Child with joint swelling: JIA or a mimic? (Merck 2025; mimic red flags standard)</h4><div class="row"><label>Age (years)<input type="number" step="any" data-k="age" placeholder="e.g. 3"></label><label>Duration (weeks)<input type="number" step="any" data-k="wk" placeholder="e.g. 8"></label><label>Number of swollen joints<input type="number" data-k="n" placeholder="e.g. 1"></label></div><div class="checks" style="margin-top:8px">${chk("hot", "Fever with hot, very painful joint")}${chk("blood", "Night bone pain, pallor, bruising or abnormal blood count")}${chk("throat", "Migratory arthritis after sore throat / new murmur")}${chk("dia", "Recent diarrhoea or urethritis")}${chk("quot", "Daily fever spikes with fleeting rash")}${chk("mas", "Persistent fever with falling platelets/ESR, rising ferritin")}${chk("ent", "Heel/hip pain, HLA-B27, older boy")}${chk("pso", "Psoriasis, dactylitis, nail pits")}${chk("ana", "ANA positive")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), wk = U.num(g("wk")), n = U.num(g("n")), out = U.$(".out", el);
      const L = [];
      if (c("hot")) L.push("<b>Septic arthritis until proven otherwise</b>: aspirate, blood cultures, IV antibiotics.");
      if (c("blood")) L.push("<b>Exclude leukaemia</b>: FBC and blood film before any steroid.");
      if (c("throat")) L.push("Consider <b>rheumatic fever</b>: ASO, ECG, echo.");
      if (c("dia")) L.push("Recent infection: <b>reactive arthritis</b> possible.");
      if (c("mas")) L.push("<b>Macrophage activation syndrome</b> suspected: emergency paediatric/ICU care.");
      const chronic = wk > 6, young = age > 0 && age < 16;
      if (!c("hot") && !c("blood") && chronic && young) {
        let type = c("quot") ? "systemic JIA" : c("ent") ? "enthesitis-related JIA" : c("pso") ? "psoriatic JIA" : n >= 5 ? "polyarticular JIA" : n >= 1 ? "oligoarticular JIA" : "JIA (type unclear)";
        L.push(`Chronic arthritis &gt;6 weeks, onset &lt;16: <b>${type}</b> likely — refer to paediatric rheumatology; methotrexate/joint injection per specialist; NSAID for symptoms.`);
        L.push(c("ana") || type === "oligoarticular JIA" ? "<b>High uveitis risk</b>: slit-lamp now and every 3–4 months." : "Eye screening by slit lamp at diagnosis and regularly.");
      } else if (young && wk > 0 && !chronic && !c("hot") && !c("blood")) L.push("Under 6 weeks: not yet JIA — review; consider viral/reactive causes.");
      if (!L.length) L.push("Enter age, duration and joints, and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
