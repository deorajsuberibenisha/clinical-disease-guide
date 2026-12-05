/* Calculators for batch N-50 (6 Dec 2026): rpplan, skinparasite, mycetomaplan, netcheck, mesocheck.
   Every threshold comes from the sources named on the matching page. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    rpplan(el, U) {
      el.innerHTML = `<h4>Relapsing polychondritis: features and treatment tier</h4>
<div class="checks">${chk("ear", "Both ears: auricular chondritis")}${chk("joint", "Non-erosive seronegative polyarthritis")}${chk("nose", "Nasal chondritis")}${chk("eye", "Eye inflammation")}${chk("airway", "Larynx/trachea/bronchi (hoarseness, stridor, cough)")}${chk("cochlear", "Hearing loss or vertigo")}${chk("heart", "Valve regurgitation, aortitis or aneurysm")}${chk("kidney", "Kidney involvement")}${chk("vexas", "Older man with fever and macrocytosis")}${chk("steroidfail", "Not controlled on steroids")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const n = ["ear", "joint", "nose", "eye", "airway", "cochlear"].filter(g).length;
        const L = [`McAdam features: <b>${n} of 6</b> — ${n >= 3 ? "meets the McAdam threshold (≥ 3)" : "below the McAdam threshold; RP is still a clinical diagnosis after excluding infection and GPA (Merck)"}.`];
        const severe = g("airway") || g("eye") || g("heart") || g("kidney");
        if (n === 0 && !severe) { L.push("Tick the involved sites."); out.innerHTML = ul(L); return; }
        if (g("airway")) L.push("<b>Airway involvement</b>: urgent ENT/respiratory review — spirometry, expiratory CT, laryngoscopy/bronchoscopy. Avoid intubation where possible; be ready for cricothyrotomy (Merck).");
        if (severe) {
          L.push("Severe organ involvement: corticosteroids plus an immunosuppressant (cyclophosphamide, cyclosporine) or a biologic (TNF inhibitor preferred in the Zhou review) — specialist (Merck).");
        } else if (g("steroidfail")) {
          L.push("Steroid-refractory: methotrexate 15–25 mg once weekly (Merck).");
        } else {
          L.push("Mild ear/nose disease: NSAID, colchicine 0.6 mg twice daily, or dapsone 50–100 mg daily; steroids if no response (Merck).");
        }
        if (g("steroidfail") && severe) L.push("Not controlled on steroids: add methotrexate 15–25 mg weekly or escalate as above (Merck).");
        if (g("heart")) L.push("Echocardiogram for aortic root and valves (Merck).");
        if (g("vexas")) L.push("Consider VEXAS: bone marrow (vacuoles) and UBA1 testing; risk of MDS or myeloma (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    skinparasite(el, U) {
      el.innerHTML = `<h4>Skin parasite treatment helper</h4>
<div class="row">${sel("type", "Picture", [["none", "Choose…"], ["clm", "Itchy winding track that moves (larva migrans)"], ["furuncle", "Boil with central hole, feels movement (furuncular myiasis)"], ["wound", "Maggots in a wound or ear"], ["tunga", "White lump with black dot on the foot (tungiasis)"]])}</div>
<div class="checks" style="margin-top:8px">${chk("infected", "Pus, spreading redness or fever")}${chk("tet", "Tetanus vaccination not up to date / unknown")}${chk("cough", "Cough or wheeze")}${chk("many", "Many lesions / household members affected")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const t = U.$("[data-k=type]", el).value;
        const L = [];
        if (t === "none") { out.innerHTML = ul(["Choose the picture."]); return; }
        if (t === "clm") {
          L.push("Cutaneous larva migrans: oral albendazole (NEML) or ivermectin — dose per local formulary; topical thiabendazole 10–15% up to 1 week is an alternative (Merck).");
          L.push("Antihistamine for itch; footwear to prevent re-infection.");
          if (g("cough")) L.push("Cough/wheeze: consider Löffler syndrome — eosinophil count and chest X-ray (Merck).");
        } else if (t === "furuncle") {
          L.push("Furuncular myiasis: occlude the opening (petroleum jelly or adhesive film), then remove the larva with forceps; small incision under local anaesthetic if needed; single-dose ivermectin may help (Merck).");
        } else if (t === "wound") {
          L.push("Wound myiasis: remove all visible larvae, debride and irrigate, clean daily (Merck; CDC). Look for why the wound was neglected.");
        } else {
          L.push("Tungiasis: extract the whole flea with sterile instruments by trained staff, then dress the wound; never share pins (HBV, HCV, HIV risk) (WHO).");
          if (g("many")) L.push("Household and community: daily foot washing with soap, sealing earthen floors, treating animals; coconut-oil repellent twice daily on feet (WHO).");
        }
        if (g("infected")) L.push("Secondary infection: antibiotic (e.g. cloxacillin) and wound care; septicaemia and gangrene can follow (WHO).");
        L.push(g("tet") ? "<b>Give tetanus protection</b> per tetanus guidance (WHO)." : "Confirm tetanus status (WHO).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mycetomaplan(el, U) {
      el.innerHTML = `<h4>Mycetoma / sporotrichosis plan</h4>
<div class="row">${sel("dx", "Condition", [["none", "Choose…"], ["myc", "Mycetoma (sinuses with grains)"], ["spo", "Sporotrichosis"]])}
${sel("grain", "Grain colour (mycetoma)", [["unk", "Not known"], ["black", "Black"], ["red", "Red"], ["white", "White / yellow"]])}
${sel("form", "Sporotrichosis form", [["lc", "Skin / lymphocutaneous"], ["oa", "Bone or joint"], ["severe", "Severe / disseminated / lung"]])}
${num("wt", "Child's weight (kg), if a child", "e.g. 20")}</div>
<div class="checks" style="margin-top:8px">${chk("preg", "Pregnant")}${chk("bone", "Bone involvement on X-ray")}${chk("noresp", "Not responding to first-line")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const dx = v("dx"), wt = numv(el, U, "wt");
        const L = [];
        if (dx === "none") { out.innerHTML = ul(["Choose the condition."]); return; }
        if (wt !== null && (isNaN(wt) || wt < 3 || wt > 80)) { out.innerHTML = ul(["Child's weight must be 3–80 kg."]); return; }
        if (dx === "myc") {
          const gr = v("grain");
          if (gr === "black") L.push("Black grains usually mean <b>eumycetoma</b> (Madurella) (Hoekstra).");
          else if (gr === "red") L.push("Red grains suggest <b>actinomycetoma</b> (Actinomadura pelletieri) (Hoekstra).");
          else if (gr === "white") L.push("White/yellow grains occur with several bacteria and fungi — stains, FNA/biopsy and culture needed (Hoekstra).");
          else L.push("Examine the grains (colour, KOH, Gram, ZN), FNA or deep biopsy, culture (Hoekstra; WHO).");
          if (gr === "black") L.push("Eumycetoma: itraconazole about 6 months, surgical excision, then ≥ 6 more months (Hoekstra); ≥ 12 months total (Merck). LFT monitoring.");
          else if (gr === "red") L.push("Actinomycetoma: long antibiotic combination — co-trimoxazole + amoxicillin-clavulanate; co-trimoxazole + amikacin (Welsh regimen) for severe disease (Hoekstra). Cure up to 90%.");
          if (g("bone")) L.push("Bone involvement: surgical team; advanced disease may need amputation (WHO; Merck).");
          if (g("preg")) L.push("Pregnancy: itraconazole contraindicated unless essential (Hussein).");
          if (g("noresp")) L.push("Not responding: specialist centre; check adherence and organism.");
          if (wt !== null) L.push("No paediatric mycetoma doses in the sources read — specialist.");
        } else {
          const f = v("form");
          if (g("preg")) {
            L.push("<b>Pregnancy: avoid azoles.</b> Local heat (hyperthermia) for skin disease; lipid amphotericin B 3–5 mg/kg/day if severe (IDSA).");
          } else if (wt !== null && f === "lc") {
            const lo = Math.round(wt * 6), hi = Math.min(400, Math.round(wt * 10));
            L.push(`Child: itraconazole 6–10 mg/kg/day = <b>${lo}–${hi} mg/day</b> (max 400 mg) (IDSA).`);
          } else if (f === "lc") {
            L.push(g("noresp") ? "Poor response: itraconazole 200 mg twice daily, or terbinafine 500 mg twice daily, or SSKI 5 drops three times daily rising to 40–50 drops three times daily (IDSA)." : "Itraconazole <b>200 mg once daily</b> until 2–4 weeks after all lesions heal — usually 3–6 months (IDSA; Merck).");
            L.push("Fluconazole 400–800 mg daily only if other drugs not tolerated (IDSA).");
          } else if (f === "oa") {
            L.push("Bone/joint: itraconazole 200 mg twice daily for at least 12 months; check itraconazole level after ≥ 2 weeks (IDSA).");
          } else {
            L.push("Severe/disseminated/lung: lipid amphotericin B 3–5 mg/kg/day, then itraconazole 200 mg twice daily to complete ≥ 12 months (IDSA).");
          }
          if (wt !== null && f !== "lc" && !g("preg")) L.push("Child with severe disease: amphotericin B 0.7 mg/kg/day, then itraconazole 6–10 mg/kg/day (max 400 mg) (IDSA).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    netcheck(el, U) {
      el.innerHTML = `<h4>Neuroendocrine tumour test interpreter</h4>
<div class="row">${sel("q", "Question", [["none", "Choose…"], ["hiaa", "Carcinoid syndrome — 24-h urine 5-HIAA"], ["ins", "Insulinoma — result during the fast"], ["gas", "Gastrinoma — fasting gastrin"]])}
${num("v1", "5-HIAA (mg/24 h) / glucose (mg/dL) / gastrin (pg/mL)", "value")}
${num("v2", "Insulin (µU/mL) — insulinoma only", "e.g. 8")}
${num("v3", "C-peptide (ng/mL) — insulinoma only", "e.g. 0.9")}</div>
<div class="checks" style="margin-top:8px">${chk("sym", "Symptoms at the time (insulinoma)")}${chk("ppi", "Taking a PPI (gastrinoma)")}${chk("acid", "Gastric acid hypersecretion shown")}${chk("proc", "Procedure or surgery planned")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const q = U.$("[data-k=q]", el).value;
        const a = numv(el, U, "v1"), b = numv(el, U, "v2"), c = numv(el, U, "v3");
        const L = [];
        if (q === "none") { out.innerHTML = ul(["Choose the question."]); return; }
        const bad = (x, max) => x !== null && (isNaN(x) || x < 0 || x > max);
        if (q === "hiaa") {
          if (a === null) L.push("Enter the 24-h urine 5-HIAA in mg.");
          else if (bad(a, 2000)) L.push("5-HIAA must be 0–2000 mg/24 h.");
          else if (a < 10) L.push(`${a} mg/24 h: <b>normal</b> (< 10 mg/day; Merck). Sensitivity can be as low as 35% (NCI) — a normal result does not exclude a NET.`);
          else if (a <= 50) L.push(`${a} mg/24 h: raised but below the usual carcinoid-syndrome level (> 50 mg/day; Merck). Check diet and drugs; add chromogranin A and imaging.`);
          else L.push(`${a} mg/24 h: <b>consistent with carcinoid syndrome</b> (> 50 mg/day; Merck). Image the liver and primary; echocardiogram for carcinoid heart disease.`);
          L.push("Prepare: 3 days without bananas, tomatoes, plums, avocado, pineapple, eggplant, walnuts (Merck).");
        } else if (q === "ins") {
          if (a === null) L.push("Enter the glucose (mg/dL) taken when hypoglycaemic.");
          else if (bad(a, 600) || bad(b, 1000) || bad(c, 50)) L.push("Check values: glucose 0–600 mg/dL, insulin 0–1000 µU/mL, C-peptide 0–50 ng/mL.");
          else {
            const hypo = (g("sym") && a < 55) || a < 40;
            L.push(hypo ? `Glucose ${a} mg/dL: <b>significant hypoglycaemia</b> (< 55 with symptoms or < 40 without; Merck).` : `Glucose ${a} mg/dL: does not meet the fast hypoglycaemia threshold (< 55 mg/dL with symptoms; Merck).`);
            if (hypo && b !== null) {
              if (b > 6) {
                L.push(`Insulin ${b} µU/mL (> 6): insulin-mediated hypoglycaemia (Merck).`);
                if (c !== null) L.push(c >= 0.6 ? `C-peptide ${c} ng/mL (≥ 0.6): own insulin — <b>insulinoma</b> or sulfonylurea; do a drug screen (Merck).` : `C-peptide ${c} ng/mL (< 0.6): suggests <b>injected insulin</b> (Merck).`);
                else L.push("Add C-peptide (and proinsulin) to separate insulinoma from injected insulin.");
              } else L.push(`Insulin ${b} µU/mL: not raised — look for non-insulin causes.`);
            }
          }
        } else {
          if (a === null) L.push("Enter fasting gastrin (pg/mL).");
          else if (bad(a, 100000)) L.push("Gastrin must be 0–100000 pg/mL.");
          else if (a <= 150) L.push(`Gastrin ${a} pg/mL: below 150 — gastrinoma unlikely (all patients exceed 150; Merck).`);
          else if (a > 1000 && g("acid")) L.push(`Gastrin ${a} pg/mL with acid hypersecretion: <b>diagnostic of gastrinoma</b> (Merck). Check calcium for MEN1; localise.`);
          else L.push(`Gastrin ${a} pg/mL: raised but not diagnostic — secretin test; exclude PPI use, atrophic gastritis, renal failure (Merck).`);
          if (g("ppi")) L.push("PPIs raise gastrin — interpret with care (Merck).");
          L.push("Treatment: omeprazole 40 mg twice daily, reduce when settled (Merck).");
        }
        if (g("proc") && q === "hiaa") L.push("<b>Give octreotide before the procedure</b> to prevent carcinoid crisis (NCI).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mesocheck(el, U) {
      el.innerHTML = `<h4>Pleural effusion: should I think of mesothelioma?</h4>
<div class="checks">${chk("asb", "Past asbestos exposure (work, household or environment)")}${chk("uni", "One-sided effusion")}${chk("blood", "Blood-stained fluid")}${chk("nod", "Nodular pleural thickening on CXR/CT")}${chk("pain", "Dull chest pain")}${chk("cyto", "Cytology negative")}${chk("tb", "TB tests (ADA/AFB/culture) positive")}${chk("recur", "Effusion keeps coming back")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const n = ["asb", "uni", "blood", "nod", "pain"].filter(g).length;
        const L = [];
        if (g("tb")) L.push("TB tests positive: treat tuberculous pleurisy; reconsider if it does not settle.");
        if (n === 0) L.push("Tick the features present.");
        else if (g("asb") && (g("nod") || n >= 3)) L.push(`<b>High suspicion of mesothelioma</b> (${n} features). CT chest and <b>thoracoscopic pleural biopsy</b> — fluid cytology is usually non-diagnostic (Merck; NCI).`);
        else if (n >= 2) L.push(`Possible (${n} features). CT chest; if no diagnosis from fluid, pleural biopsy (Merck).`);
        else L.push("Low suspicion from these features alone — usual effusion work-up.");
        if (g("cyto") && n >= 2) L.push("Negative cytology does not exclude mesothelioma (Merck; NCI).");
        if (g("recur")) L.push("Recurrent effusion: pleurodesis (chest tube or thoracoscopic) (Merck; NCI).");
        if (g("asb")) L.push("Asbestos latency is 30–50 years — record the exposure history (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
