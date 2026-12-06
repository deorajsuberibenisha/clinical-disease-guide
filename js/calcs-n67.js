/* New-disease batch N-67 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n67.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  cariesrisk(el, U) {
    const R = [["sug", "Sugary snacks/drinks or acidic drinks between meals"], ["bot", "Sleeps with milk, formula or juice bottle"], ["plq", "Visible plaque / brushing less than twice daily"], ["new", "New cavity or filling in the past year"], ["dry", "Dry mouth (medicines, radiotherapy, Sjögren)"], ["nof", "No fluoride toothpaste used"], ["pit", "Deep pits and fissures, not sealed"], ["app", "Braces, partial denture or other appliance"], ["root", "Gum recession with exposed roots"], ["meth", "Methamphetamine use"]];
    const S = [["sw", "Pain with cold or sweet that stops within seconds"], ["sp", "Spontaneous pain or pain lingering minutes after stimulus"], ["inf", "Facial swelling, fever, trismus or difficulty swallowing"], ["card", "Prosthetic valve, previous endocarditis, or high-risk congenital heart disease"]];
    el.innerHTML = `<h4>Caries risk and fluoride plan (Merck 2026, Bhutan STG 2024)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="0.5"></label></div><p><b>Risk factors</b></p><div class="checks">${R.map(([k, t]) => chk(k, t)).join("")}</div><p><b>Symptoms and safety</b></p><div class="checks">${S.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), n = R.filter(([k]) => c(k)).length;
      if (c("inf")) L.push("<b>Spreading dental infection:</b> same-day dental/surgical review; amoxicillin 250–500 mg 8-hourly for 5 days (STG); airway check if floor-of-mouth or neck swelling.");
      if (c("sp")) L.push("<b>Spontaneous or lingering pain</b> suggests irreversible pulpitis — root canal or extraction needed, not just a filling.");
      else if (c("sw")) L.push("Brief pain with cold/sweet fits dentine caries or reversible pulpitis — remove decay and fill.");
      const high = c("new") || c("dry") || c("meth") || n >= 3;
      L.push("Risk factors ticked: <b>" + n + "</b> → " + (high ? "<b>higher caries risk</b> — recall about every 3–6 months; consider 5000 ppm toothpaste (adults), dentist-applied fluoride varnish, sealants, short chlorhexidine 0.12% course, xylitol." : n ? "moderate — recall about 6 months; correct the factors ticked." : "lower risk — recall up to 12 months (STG: 6-monthly adult checks).") + " <i>(Teaching tally, not a validated score; the dentist sets the interval.)</i>");
      if (isNaN(age)) L.push("Enter age for toothpaste and supplement advice.");
      else {
        if (age < 3) L.push("Under 3 years: <b>smear</b> of fluoride toothpaste twice daily; wipe gums after feeds; supervise.");
        else if (age < 7) L.push("Age 3+: <b>pea-sized</b> fluoride toothpaste twice daily; supervise brushing until the child brushes correctly.");
        else L.push("Fluoride toothpaste twice daily for 2–3 minutes (manual 3–4 min, electric 2 min); floss daily.");
        if (age >= 0.5 && age <= 16) L.push("If drinking water is not fluoridated: oral fluoride supplement may be indicated (6 months–16 years) — dose by water fluoride, age and toothpaste use; see Fluoride page.");
      }
      if (c("bot")) L.push("Bedtime bottle: <b>water only</b>.");
      if (c("dry")) L.push("Dry mouth: review medicines; nightly fluoride trays (1.1% NaF or 0.4% SnF2); varnish 2–4 times a year.");
      if (c("pit")) L.push("Deep fissures: resin sealants.");
      if (c("root")) L.push("Root exposure: high-fluoride toothpaste; electric brush or water flosser if dexterity poor.");
      if (c("card")) L.push("<b>Endocarditis prophylaxis</b> before gum-manipulating procedures: single oral amoxicillin 30–60 min before; not clindamycin.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  pulpdx(el, U) {
    const F = [["fev", "Fever"], ["head", "Headache, eye swelling, double vision or cranial nerve palsy"], ["fom", "Floor-of-mouth swelling, tongue raised, drooling or trouble swallowing/breathing"], ["face", "Facial / cheek swelling (cellulitis)"], ["fluc", "Soft fluctuant swelling at the tooth base"], ["tris", "Trismus (cannot open fully)"], ["dent", "Dentist can remove the source today"], ["imm", "Diabetes or immunosuppression"]];
    el.innerHTML = `<h4>Pulp diagnosis and antibiotic decision (Merck 2026, Bhutan STG 2024)</h4><div class="row"><label>Pain pattern<select data-k="pat"><option value="">— choose —</option><option value="rev">Only with cold/sweet, stops within seconds</option><option value="irr">Lingers minutes after stimulus, or spontaneous</option><option value="nec">Severe pain has stopped; no response to cold</option><option value="api">Constant, worse biting, tender to tapping</option><option value="per">Around partly erupted lower wisdom tooth</option></select></label><label>Penicillin allergy<select data-k="all"><option value="no">None</option><option value="mild">Rash only (no anaphylaxis/urticaria/angioedema)</option><option value="sev">Anaphylaxis, angioedema or urticaria</option></select></label><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const pat = g("pat").value, all = g("all").value, age = parseFloat(g("age").value), child = !isNaN(age) && age < 12;
      if (c("fom")) L.push("<b>Possible Ludwig angina — airway emergency.</b> Admit, senior/anaesthetic help, CT, IV antibiotics, remove the tooth.");
      if (c("head")) L.push("<b>Possible cavernous sinus thrombosis or intracranial spread.</b> Admit, CT/MRI, IV culture-guided antibiotics.");
      const dx = { rev: "Reversible pulpitis / dentinal pain → remove decay and fill.", irr: "Irreversible pulpitis → root canal (pulpectomy) or extraction. Antibiotics alone: benefit unclear.", nec: "Pulp necrosis → root canal or extraction; abscess likely to follow.", api: "Apical periodontitis / periapical abscess → remove source (root canal or extraction); drain if fluctuant.", per: "Pericoronitis → chlorhexidine 0.12% or hot salt-water soaks 3–4 glasses/day; dental review." }[pat];
      L.push(dx ? "<b>Likely:</b> " + dx : "Choose the pain pattern.");
      if (c("fluc")) L.push("Fluctuant swelling: incise at the most dependent point (#15 blade) ± rubber drain.");
      const spread = c("fev") || c("face") || c("fom") || c("head") || (c("tris") && pat !== "per");
      const need = spread || ((pat === "nec" || pat === "api" || c("fluc")) && !c("dent")) || (c("imm") && pat && pat !== "rev");
      if (pat === "rev") L.push("No antibiotic.");
      else if (need) {
        let ab = "Amoxicillin (STG adult 250–500 mg every 8 h for 5 days)";
        if (all === "mild") ab = "Cefalexin (no anaphylaxis/urticaria/angioedema history), or azithromycin, clarithromycin, doxycycline or clindamycin";
        if (all === "sev") ab = "Azithromycin, clarithromycin, doxycycline or clindamycin — avoid penicillins and cephalosporins";
        if (all === "sev" && child) ab = "Azithromycin, clarithromycin or clindamycin — avoid penicillins and cephalosporins";
        L.push("<b>Antibiotic indicated</b>" + (spread ? " (spreading infection or systemic signs)" : " (abscess/necrosis without same-day dental care)") + ": " + ab + "." + (child ? " Child: weight-based dose from a paediatric formulary; doxycycline not for young children." : ""));
        L.push("Antibiotics buy time — the tooth still needs root canal or extraction.");
      } else if (pat) L.push("Antibiotic <b>not needed</b> if the source is removed and there is no spread.");
      L.push("Analgesia: paracetamol 250–1000 mg as needed (STG)" + (child ? "; child — weight-based paracetamol or ibuprofen; no benzocaine under 2 years" : "; ibuprofen if no contraindication") + ". Severe pain: bupivacaine 0.5% + epinephrine nerve block.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  xeroplan(el, U) {
    const D = [["anti", "Anticholinergic: tricyclic, antihistamine, antipsychotic, antiemetic, antispasmodic, anxiolytic"], ["park", "Antiparkinsonian drug"], ["chemo", "Chemotherapy now"], ["bp", "Antihypertensive, diuretic, bronchodilator, decongestant or opioid"], ["rec", "Cannabis, methamphetamine or tobacco"], ["rt", "Head-and-neck radiotherapy"]];
    const S = [["eye", "Dry eyes, dry skin, rash or joint pain"], ["hiv", "HIV risk factors"], ["dm", "Thirst/polyuria (diabetes) or dehydration"], ["wake", "Dry only on waking / mouth breathing / CPAP"], ["trau", "Abrupt onset after head or neck trauma"], ["car", "Extensive or unusual-site decay"], ["cand", "Red atrophic patches or white curds (candida)"], ["ci", "Uncontrolled asthma/COPD, cardiac disease or narrow-angle glaucoma/iritis"]];
    el.innerHTML = `<h4>Dry mouth cause and care planner (Merck 2026)</h4><div class="row"><label>Spit test whole saliva (mL/min)<input type="number" data-k="flow" min="0" max="3" step="0.05"></label></div><p><b>Possible causes</b></p><div class="checks">${D.map(([k, t]) => chk(k, t)).join("")}</div><p><b>Clues</b></p><div class="checks">${S.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const f = parseFloat(g("flow").value);
      if (!isNaN(f)) L.push("Flow " + f + " mL/min → " + (f <= 0.1 ? "<b>significant xerostomia</b> (≤ 0.1)." : f < 0.3 ? "reduced (normal 0.3–0.4)." : "within normal range (0.3–0.4) — consider subjective dryness or burning mouth syndrome."));
      const dr = D.filter(([k]) => c(k) && k !== "rt").length;
      if (dr) L.push("Drug cause likely: stop or switch where possible (SSRI instead of tricyclic; avoid antihistamines/decongestants); daytime dosing; liquid forms; no sublingual forms." + (c("chemo") ? " Chemotherapy dryness usually ends after therapy." : ""));
      if (c("rt")) L.push("Radiotherapy: ≥ 5200 cGy gives permanent dryness — lifelong fluoride trays and dental surveillance.");
      const red = [];
      if (c("eye")) red.push("Sjögren disease (serology, lip biopsy)");
      if (c("hiv")) red.push("HIV — test");
      if (c("car")) red.push("extensive decay — urgent dental plan; ask about methamphetamine");
      if (red.length) L.push("<b>Red flags:</b> " + red.join("; ") + ".");
      if (c("dm")) L.push("Check glucose and hydration.");
      if (c("wake")) L.push("Mouth breathing: cold-air humidifier; CPAP humidifier.");
      if (c("trau")) L.push("Post-traumatic: possible nerve damage.");
      if (!dr && !c("rt") && !c("wake") && !c("trau")) L.push("No obvious cause: sialometry, minor salivary gland (lower lip) biopsy, HIV test.");
      L.push("Symptoms: sugar-free sips, xylitol gum, saliva substitute (CMC/HEC/glycerin), petroleum jelly to lips and under dentures.");
      L.push(c("ci") ? "<b>Pilocarpine/cevimeline: check contraindications first</b> (eye and cardiorespiratory) — specialist advice." : "Saliva stimulant option: pilocarpine or cevimeline (sweating, flushing, polyuria; nausea).");
      L.push("Teeth: brush + floss before bed, daily fluoride rinse/gel; nightly trays with 1.1% NaF or 0.4% SnF2; 5% NaF varnish 2–4×/year; no sugar near bedtime.");
      if (c("cand")) L.push("Candida: nystatin 100,000 IU/mL 6-hourly 7–14 days (STG); fluconazole 150 mg daily 7 days if severe/immunocompromised.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  bmscheck(el, U) {
    const C = [["daily", "Pain occurs every day"], ["h2", "More than 2 hours per day"], ["m3", "Present for more than 3 months"], ["burn", "Burning quality, felt superficially in the mucosa"], ["norm", "Oral mucosa looks normal"]];
    const S = [["anae", "Pallor, smooth red tongue, angular cheilitis, heavy periods or poor diet"], ["cand", "Dentures, inhaled steroid, recent antibiotics, diabetes or immunosuppression"], ["dry", "Dry mouth medicines, Sjögren features or radiotherapy"], ["endo", "Diabetes or thyroid symptoms"], ["meno", "Peri/postmenopausal"], ["all", "Symptoms began after new toothpaste, food or dental work/metal"], ["refl", "Heartburn or acid reflux"], ["drug", "Started blood-pressure or other new medicine"], ["para", "Clenching, grinding, tongue thrusting"], ["mood", "Anxiety or low mood"]];
    el.innerHTML = `<h4>Burning mouth syndrome criteria and work-up (Merck 2026, NIDCR)</h4><p><b>Core criteria</b></p><div class="checks">${C.map(([k, t]) => chk(k, t)).join("")}</div><p><b>Clues to a secondary cause</b></p><div class="checks">${S.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (!c("norm")) L.push("<b>Mucosa not normal (or not yet confirmed)</b> — BMS requires a normal-looking mouth; look for candida, lichen planus, geographic tongue, OSMF, ulcers.");
      const core = c("daily") && c("m3") && c("burn") && c("norm");
      if (core) L.push("Core criteria met" + (c("h2") ? " (including > 2 h/day)" : " (the > 2 h/day criterion is omitted by some authors)") + " → <b>consistent with burning mouth syndrome</b> once secondary causes are excluded.");
      else if (c("norm")) L.push("Core criteria not all met (daily, > 3 months, burning, normal mucosa) — keep under review.");
      const T = ["Full blood count, ferritin, B12, folate, zinc", "Glucose/HbA1c and thyroid function", "Oral swab for candida", "Salivary flow (spit test)"];
      if (c("all")) T.push("Patch/allergy testing for foods, dental products or metals");
      L.push("<b>Tests:</b> " + T.join("; ") + ". Imaging/biopsy only if atypical.");
      const A = [];
      if (c("anae")) A.push("deficiency/anaemia — replace proven deficits");
      if (c("cand")) A.push("candida — nystatin or fluconazole if swab/appearance supports");
      if (c("dry")) A.push("xerostomia — see Dry mouth page");
      if (c("endo")) A.push("control diabetes/thyroid");
      if (c("refl")) A.push("treat reflux");
      if (c("drug")) A.push("consider switching the new medicine");
      if (c("para")) A.push("manage oral habits; night guard if bruxism");
      if (A.length) L.push("<b>Address:</b> " + A.join("; ") + ".");
      if (c("meno")) L.push("Postmenopausal women are the commonest group.");
      if (c("mood")) L.push("Screen and treat anxiety/depression; CBT helps.");
      L.push("Self-care: cold drinks, ice chips, sugarless gum; avoid tobacco, spicy/acidic food, alcohol and alcohol mouthwash.");
      L.push("If primary BMS: clonazepam (topical or systemic), tricyclic, gabapentin, alpha-lipoic acid, topical capsaicin, low-level laser — evidence limited; try one at a time.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  rasplan(el, U) {
    const F = [["ves", "Blisters/vesicles first, or gums involved, or ulcers on hard palate/top of tongue"], ["gen", "Genital ulcers, red eye or skin lesions"], ["gut", "Diarrhoea, abdominal pain or weight loss"], ["fev", "Recurrent clockwork fevers with sore throat and neck nodes (child)"], ["hiv", "HIV risk factors"], ["tob", "Tobacco, betel/areca or heavy alcohol use"], ["ind", "Ulcer hard/indurated or with a white/red patch"], ["node", "Swollen neck glands"], ["def", "Pale, tired, poor diet or heavy periods"], ["pro", "Still in the tingling prodrome"]];
    el.innerHTML = `<h4>Mouth ulcer type and treatment helper (Merck 2026, Bhutan STG 2024)</h4><div class="row"><label>Largest ulcer (mm)<input type="number" data-k="sz" min="0" max="50" step="1"></label><label>Number of ulcers now<input type="number" data-k="no" min="1" max="100" step="1"></label><label>Duration of oldest ulcer (days)<input type="number" data-k="d" min="0" max="365" step="1"></label><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const sz = n("sz"), no = n("no"), d = n("d"), age = n("age");
      if ((!isNaN(d) && d > 14) || c("ind") || (c("tob") && !isNaN(d) && d > 14)) L.push("<b>Refer for biopsy:</b> ulcer not healing beyond 2 weeks" + (c("ind") ? " / indurated" : "") + (c("tob") ? " in a tobacco/betel/alcohol user" : "") + " — exclude oral cancer (STG).");
      if (c("node")) L.push("Swollen glands: refer (STG).");
      if (c("ves")) L.push("<b>Viral pattern (herpes):</b> topical steroid contraindicated; supportive care; antiviral per herpes guidance.");
      let type = "";
      if (!isNaN(no) && no >= 10 && !isNaN(sz) && sz <= 3) type = "Herpetiform aphthae (many tiny ulcers; not herpesvirus).";
      else if (!isNaN(sz) && sz >= 10) type = "Major aphthae (> 1 cm): deep, heal over weeks–months with scarring — specialist care.";
      else if (!isNaN(sz)) type = sz < 8 ? "Minor aphthae (< 8 mm): heal in ~10 days without scarring." : "Between minor and major size (8–10 mm) — treat as minor, review at 2 weeks.";
      if (type && !c("ves")) L.push("<b>Pattern:</b> " + type);
      if (!isNaN(age) && age >= 40 && !isNaN(no) && no === 1) L.push("New single ulcer after 40: RAS usually begins young — keep cancer in mind.");
      const sys = [];
      if (c("gen")) sys.push("Behçet disease");
      if (c("gut")) sys.push("IBD or coeliac disease");
      if (c("fev")) sys.push("PFAPA");
      if (c("hiv")) sys.push("HIV (test)");
      if (c("def")) sys.push("iron, B12, folate or zinc deficiency (FBC, ferritin, B12, folate)");
      if (sys.length) L.push("<b>Look for systemic cause:</b> " + sys.join("; ") + ".");
      if (!c("ves")) {
        L.push((c("pro") ? "<b>Start now (prodrome):</b> " : "") + "Triamcinolone 0.1% oral paste (NEML) several times a day for up to ~2 weeks; watch for candida.");
        L.push("If topical fails: prednisolone 40 mg once daily for ≤ 5 days (adult dose).");
        if (!isNaN(sz) && sz >= 10) L.push("Major/continuous: oral medicine specialist — intralesional steroid, azathioprine, pentoxifylline, thalidomide (never in pregnancy).");
      }
      L.push("Comfort: lignocaine 2% gel or sucralfate" + (!isNaN(age) && age < 2 ? " — <b>no benzocaine under 2 years</b>" : "") + "; alcohol-free mouthwash; avoid acidic/spicy foods; stress management.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
