/* New-disease batch N-70 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n70.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  dentplan(el, U) {
    const F = [["night", "Denture worn day and night"], ["red", "Red velvety mucosa under the denture"], ["white", "White cotton-like patches or erosions"], ["loose", "Denture loose, rocking or old (bone resorption)"], ["sore", "Sore spot or ulcer at denture edge"], ["long", "Ulcer or patch persisting > 2 weeks after adjustment/treatment"], ["outside", "Red/white patch outside the denture-bearing area"], ["dm", "Diabetes, steroid inhaler, immunosuppression"], ["impl", "Implant: red, swollen, bleeding gum"], ["pus", "Implant: pus, mobility or bone loss on X-ray"], ["perio", "History of severe periodontitis"], ["ga", "Going for general anaesthesia, ECT or throat surgery"]];
    el.innerHTML = `<h4>Denture and implant problem plan (Merck 2026, Bhutan STG)</h4><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("long") || c("outside")) L.push("<b>Biopsy / refer</b>: persistent or outside-denture lesion — exclude leukoplakia, erythroplakia, cancer.");
      if (c("red") || c("white")) {
        L.push("<b>Denture stomatitis</b>: remove denture at night and for long periods; brush and soak in cleanser; brush gums and tongue.");
        L.push("Antifungal: nystatin 100,000 IU/mL on the denture fitting surface / 6-hourly 7–14 days" + (c("dm") ? "; risk factors present — fluconazole 150 mg daily 7 days if local measures fail; check glucose control" : "; fluconazole if local measures fail") + ".");
      }
      if (c("night") && !(c("red") || c("white"))) L.push("Wearing dentures 24 h/day is the commonest cause of denture stomatitis — take them out at night.");
      if (c("loose") || c("sore")) L.push("Refer to dentist to adjust, reline/rebase or remake the denture — a new well-made denture almost always helps." + (c("sore") && !c("long") ? " Review the ulcer in 2 weeks after adjustment." : ""));
      if (c("pus")) L.push("<b>Peri-implantitis</b>: dentist/periodontist — treat as periodontitis (debridement, surgery as needed)" + (c("perio") ? "; high risk with past severe periodontitis" : "") + ".");
      else if (c("impl")) L.push("Peri-implant mucositis: professional plaque removal and strict home hygiene — reversible; check for bone loss.");
      if (c("ga")) L.push("Before anaesthesia/ECT: remove removable dentures, label, store in water; record bridges and implants.");
      if (!L.length) L.push("Tick the features present.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  dentmedrisk(el, U) {
    const F = [["inv", "Invasive procedure (extraction, surgery, scaling, block)"], ["warf", "Warfarin"], ["ap", "Aspirin or clopidogrel"], ["haem", "Haemophilia / severe bleeding disorder"], ["inh", "Factor inhibitor present"], ["valve", "Prosthetic valve, previous endocarditis, cyanotic or repaired CHD with prosthetic material/residual defect, transplant valvulopathy"], ["unst", "Unstable angina, MI or stroke within 6 months, uncontrolled arrhythmia"], ["thy", "Uncontrolled hyperthyroidism or phaeochromocytoma"], ["card", "Other heart disease"], ["bp", "BP > 200 systolic or > 115 diastolic"], ["dm", "Diabetes on insulin"], ["ster", "Long-term steroids or adrenal insufficiency"], ["dial", "Haemodialysis"], ["bis", "Bisphosphonate / denosumab"], ["rt", "Head and neck radiotherapy"], ["chemo", "Chemotherapy planned"]];
    el.innerHTML = `<h4>Dental procedure medical risk checker (Merck 2026)</h4><div class="row"><label>INR<input type="number" data-k="inr" min="0.8" max="10" step="0.1"></label><label>Weeks since MI/stent<input type="number" data-k="wk" min="0" max="520" step="1"></label>${sel("st", "Event", [["none", "None"], ["mi", "MI"], ["bms", "Bare-metal stent"], ["des", "Drug-eluting stent"]])}</div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const inr = parseFloat(g("inr").value), wk = parseFloat(g("wk").value), st = g("st").value;
      if (st !== "none" && !isNaN(wk)) { const need = st === "des" ? 26 : 6; L.push(wk < need ? `<b>Defer elective dental care</b> — ${st === "des" ? "6 months after drug-eluting stent" : "4–6 weeks after MI / bare-metal stent"}; urgent care only with cardiology.` : "Event interval passed for elective care; keep antiplatelets."); }
      const noAdr = c("unst") || c("thy") || c("bp");
      if (noAdr) L.push("<b>No adrenaline</b> (absolute contraindication)" + (c("bp") ? "; defer elective work and treat BP" : "") + ".");
      else if (c("card") || c("valve") || st !== "none") L.push("Cardiac patient: plain anaesthetic for < 45 min; if adrenaline needed ≤ 0.04 mg (2 cartridges 1:100,000 — Bhutan cartridges are 1:80,000, so count carefully).");
      if (c("warf")) L.push(isNaN(inr) ? "Warfarin: check INR — stable INR < 4 means continue for outpatient extraction." : inr < 4 ? `INR ${inr}: continue warfarin; local haemostasis (gauze, suture, haemostatic agent).` : `<b>INR ${inr} ≥ 4</b>: discuss with prescriber before invasive procedure.`);
      if (c("ap")) L.push("Aspirin/clopidogrel: do not stop — thrombosis risk outweighs bleeding.");
      if (c("haem")) L.push(c("inh") ? "<b>Inhibitor</b>: dental work in hospital under general anaesthesia with haematologist." : "Haemophilia: haematologist; factor before, during and after extraction; infiltration rather than blocks.");
      if (c("valve") && c("inv")) L.push("<b>Endocarditis prophylaxis</b> before the procedure (AHA/ESC regimen) — do not withhold dental care.");
      if (c("dm")) L.push("Diabetes: insulin need may fall after infection cleared; reduce dose if not eating; check glucose.");
      if (c("ster") && c("inv")) L.push("Steroids/adrenal insufficiency: consider supplemental steroid for major procedures; slow healing.");
      if (c("dial")) L.push("Dialysis: treat the day after dialysis (heparin effect gone).");
      if (c("bis") && c("inv")) L.push("Antiresorptive: ONJ risk (mainly IV for cancer) — avoid extraction if alternative; stopping drug may not reduce risk.");
      if (c("rt")) L.push(c("inv") ? "<b>Irradiated jaw</b>: avoid extraction (osteoradionecrosis) — restoration/root canal; HBO 10–20 sessions if unavoidable." : "Post-radiotherapy: daily fluoride gel and rinse, chlorhexidine, 3–6-monthly dentist, trismus exercises.");
      if (c("chemo")) L.push("Before chemotherapy: complete dental cleaning and treatment; teach brushing.");
      if (!L.length) L.push("Enter the patient's conditions.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  jawdisloc(el, U) {
    const F = [["tr", "Trauma (fall, blow, accident)"], ["frac", "Fracture signs: step, bleeding, bruising, malocclusion"], ["odd", "Unusual position (not simply open forward)"], ["prev", "Previous jaw dislocations"], ["uncoop", "Very anxious / cannot relax"], ["fail", "Closed reduction attempt failed"], ["old", "Older or frail patient"], ["red", "Reduced successfully — mouth now closes"], ["pain", "Pain persists after reduction"]];
    el.innerHTML = `<h4>Jaw dislocation reduction checklist (Merck 2025–26)</h4><div class="row"><label>Hours dislocated<input type="number" data-k="h" min="0" max="720" step="0.5"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const h = parseFloat(g("h").value);
      if (c("red")) {
        L.push("Aftercare: moist heat, ibuprofen, Barton bandage 2–3 days, soft diet in small bites, fist under chin to yawn, no wide opening 4–6 weeks; OMFS/ENT review in 1–2 days.");
        if (c("pain")) L.push("<b>Persistent pain</b>: image for missed mandibular fracture.");
        if (c("prev")) L.push("Recurrent: OMFS — ligament tightening or eminectomy only if conservative care fails.");
      } else if (c("tr") || c("frac") || c("odd")) {
        L.push("<b>Do not attempt closed reduction</b>: " + (c("tr") || c("frac") ? "CT for fracture" : "panoramic radiograph") + "; refer to oral-maxillofacial surgeon (fracture or non-anterior dislocation are contraindications).");
      } else {
        L.push(c("prev") && !c("tr") ? "Non-traumatic, recurrent: radiograph not needed — reduce now." : "Uncomplicated anterior dislocation: reduce promptly.");
        L.push("Technique: head braced, thumbs on external oblique ridges, steady pressure DOWN, rock chin up, then BACK.");
        if (c("uncoop") || c("fail") || (!isNaN(h) && h > 3)) L.push("Consider lidocaine 2% (no adrenaline) ~1 mL into joint or procedural sedation" + (c("old") ? " — weigh sedation risk in older patient" : "") + (!isNaN(h) && h > 3 ? "; dislocated for hours — harder reduction, more recurrence" : "") + ".");
        if (c("fail")) L.push("Repeated failure: sedation/GA in theatre or critical care.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  tmjsort(el, U) {
    const F = [["click", "Click/pop on opening (± softer click on closing)"], ["pain", "Pain with chewing"], ["sudden", "Sudden reduced opening (often on waking) in a previous clicker"], ["defl", "Jaw deflects to one side on opening"], ["fever", "Fever, hot swollen joint, adjacent infection"], ["trauma", "After hard extraction, intubation or injury"], ["grate", "Grating/crepitus, stiffness"], ["poly", "Other joints inflamed (RA/JIA)"], ["painless", "Painless long-standing fixed restriction"], ["asym", "Progressive facial asymmetry / crossbite"], ["tender", "Exquisite joint tenderness"]];
    el.innerHTML = `<h4>TMJ joint problem sorter (Merck 2025)</h4><div class="row"><label>Max opening (mm)<input type="number" data-k="mm" min="0" max="70" step="1"></label><label>Age (years)<input type="number" data-k="age" min="1" max="100" step="1"></label><label>Onset (months)<input type="number" data-k="mo" min="0" max="600" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const mm = parseFloat(g("mm").value), age = parseFloat(g("age").value), mo = parseFloat(g("mo").value);
      if (!isNaN(mm)) L.push(`Opening ${mm} mm: ` + (mm >= 40 ? "adequate (normal 45–50)." : mm > 30 ? "mildly reduced." : "<b>≤ 30 mm — restricted.</b>"));
      if (c("fever")) L.push("<b>Possible septic arthritis</b>: urgent aspiration and culture, broad-spectrum IV antibiotics (vancomycin if MRSA), drain; later passive opening exercises.");
      if (c("trauma") && !c("fever")) L.push("Traumatic arthritis: short oral steroid, NSAID, heat, pain-free diet, restrict movement; image if fracture possible.");
      if (c("click") && !c("sudden")) L.push(c("pain") ? "Disc displacement with reduction (painful): ibuprofen 400 mg 6-hourly, passive jaw exercises" + (!isNaN(mo) && mo < 6 ? "; onset < 6 months — anterior repositioning appliance may capture the disc" : "") + "." : "Painless click (disc with reduction): reassure — no treatment if opening ~40 mm.");
      if (c("sudden") || (!c("click") && c("defl") && !isNaN(mm) && mm <= 30 && !c("painless"))) L.push("<b>Disc displacement without reduction</b>: NSAID, appliance (time-limited), stretching; MRI and specialist if not improving; may resolve in 6–12 months.");
      if (c("tender")) L.push("Capsulitis: NSAID or short oral steroid, jaw rest; injection or lavage if persistent.");
      if (c("grate")) L.push(!isNaN(age) && age > 50 ? "Osteoarthritis (usually bilateral, > 50): night splint, NSAIDs." : "Secondary degenerative arthritis (often unilateral; RA, JIA, trauma, derangement): imaging; appliance; surgery if severe.");
      if (c("poly")) L.push("RA/JIA of TMJ: treat systemic disease; NSAID; restrict function; night appliance; exercises" + (!isNaN(age) && age < 18 ? "; <b>child — watch mandibular growth, open bite and ankylosis</b>" : "") + ".");
      if (c("painless") && (isNaN(mm) || mm < 30)) L.push("<b>Ankylosis likely</b> (true or false): radiograph/CT; OMFS for condylectomy/ostectomy — forced opening does not work.");
      if (c("asym")) L.push(!isNaN(age) && age >= 12 && age <= 30 ? "Progressive asymmetry in late teens/young adult: consider condylar hyperplasia (chin to unaffected side) — CBCT, SPECT for active growth." : "Asymmetry: condylar hyperplasia (chin to unaffected side) vs hypoplasia (chin to affected side, after injury/infection/radiation in childhood) — panoramic radiograph, OMFS.");
      if (!L.length || (L.length === 1 && !isNaN(mm))) L.push("Tick findings. Primary care (STG): reassure, heat, splint, physiotherapy, amitriptyline 25 mg at night; refer if no help.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  eruptcheck(el, U) {
    const D = [["Lower central incisors", 2, 5, 10], ["Upper central incisors", 2, 8, 12], ["Upper lateral incisors", 2, 10, 14], ["Lower lateral incisors", 2, 14, 16], ["First molars", 4, 12, 20], ["Canines", 4, 16, 24], ["Second molars", 4, 22, 32]];
    const F = [["fev", "Temperature ≥ 38 °C"], ["dia", "Diarrhoea, poor feeding or unusually unwell"], ["syn", "Other signs: poor growth, dysmorphism, sparse hair, development delay, constipation/cold intolerance"], ["fam", "Family members with missing teeth"], ["gel", "Using a teething gel or necklace"]];
    el.innerHTML = `<h4>Tooth eruption checker (Merck 2026 table)</h4><div class="row"><label>Age (months)<input type="number" data-k="m" min="0" max="72" step="1"></label><label>Teeth visible<input type="number" data-k="n" min="0" max="20" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const m = parseFloat(g("m").value), n = parseFloat(g("n").value);
      if (!isNaN(m)) {
        let lo = 0, hi = 0; const next = [];
        D.forEach(([t, k, a, b]) => { if (b <= m) lo += k; if (a <= m) hi += k; if (a <= m + 3 && b > m) next.push(t + " (" + a + "–" + b + " mo)"); });
        L.push(`At ${m} months the usual range is <b>${lo}–${hi}</b> milk teeth (times vary greatly).` + (next.length ? " Due around now: " + next.join(", ") + "." : ""));
        if (!isNaN(n)) {
          if (n < lo) L.push((n === 0 && m >= 13) || lo - n >= 6 ? "<b>Clearly behind the range</b>: examine for syndrome, hypothyroidism, hypoparathyroidism; dental radiograph." : "Slightly behind the range: most delays are normal — review in 2–3 months" + (m >= 9 && n === 0 ? "; MedlinePlus advises a check if no teeth by 9 months" : "") + ".");
          else if (n > hi) L.push("More teeth than usual for age: early eruption — usually normal; natal/neonatal teeth need a dentist " + "(feeding, aspiration risk).");
          else L.push("Within the usual range.");
        }
      }
      if (c("fev")) L.push("<b>Fever ≥ 38 °C is not caused by teething</b> — examine for infection.");
      if (c("dia")) L.push("Diarrhoea/unwell: assess hydration and other causes (STG: seek care).");
      if (c("syn") || c("fam")) L.push("Look for a cause: Down syndrome, ectodermal dysplasia, cleidocranial dysostosis, hypothyroidism, hypoparathyroidism" + (c("fam") ? "; familial hypodontia" : "") + " — paediatric and dental review.");
      if (c("gel")) L.push("Stop benzocaine/lidocaine gels (methaemoglobinaemia) and necklaces; use cold teethers, gum massage, paracetamol by weight.");
      if (!L.length) L.push("Enter age and number of teeth.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
