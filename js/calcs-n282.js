/* N-282 calculators: glyphosatecalc, packercalc, antihistcalc, intertrigocalc, nasalfxcalc. Sources on each page (glyphosate cohorts, Merck body packing, AAPCC/NPIS antihistamine, DermNet/AFP intertrigo, ENT UK nasal fracture). */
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
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    glyphosatecalc(el, U) {
      build(el, U, "Glyphosate severity tool", [["vol", "Volume of concentrate ingested (mL)", "e.g. 150"], ["age", "Age (years)", "e.g. 45"], ["hr", "Heart rate (/min)", "e.g. 110"], ["k", "Potassium (mmol/L; 0 if unknown)", "e.g. 5.6"], ["qtc", "QTc (ms; 0 if unknown)", "e.g. 470"]], [["acid", "Metabolic acidosis (pH < 7.3 or HCO3 < 18)"], ["resp", "Respiratory failure / need for ventilation"], ["cr", "Raised creatinine"], ["shock", "Hypotension (SBP < 90)"], ["tallow", "Tallowamine (POEA) formulation"]], (v, g) => {
        const vol = v("vol"), a = v("age"), hr = v("hr"), k = v("k"), q = v("qtc"), L = [];
        if (!n(vol) || vol < 0 || vol > 3000 || !n(a) || a < 0 || a > 110 || !n(hr) || hr < 20 || hr > 250 || !n(k) || k < 0 || k > 12 || !n(q) || q < 0 || q > 800) return null;
        const m = [];
        if (vol > 200) m.push("volume > 200 mL"); if (a > 40) m.push("age > 40"); if (hr > 100) m.push("tachycardia");
        if (k > 5.5) m.push("hyperkalaemia"); if (q >= 500) m.push("QTc ≥ 500"); if (g("acid")) m.push("acidosis");
        if (g("resp")) m.push("respiratory failure"); if (g("cr")) m.push("raised creatinine"); if (g("shock")) m.push("shock"); if (g("tallow")) m.push("POEA formulation");
        L.push(m.length ? "Severity markers: " + m.join(", ") + "." : "No severity markers.");
        const sev = g("shock") || g("resp") || g("acid") || k > 5.5 || vol > 200;
        L.push(sev ? "HIGH RISK: ICU; airway protection if needed, IV fluids ± vasopressors, serial VBG/K+/creatinine/ECG; consider early haemodialysis for severe acidosis, hyperkalaemia, AKI or refractory shock." : "Lower risk: observe 6–12 h with VBG, U&E and ECG; symptomatic care (mucosal irritation).");
        L.push("No antidote; do not give atropine/pralidoxime unless organophosphate co-exposure. Psychiatric assessment and pesticide-access restriction.");
        return L;
      });
    },
    packercalc(el, U) {
      build(el, U, "Body packer management", [["n", "Number of packets on CT (0 if unknown)", "e.g. 40"], ["hrs", "Hours since ingestion", "e.g. 12"]], [["coc", "Cocaine (or stimulant)"], ["her", "Heroin (or opioid)"], ["stuff", "Body stuffer (poorly wrapped, hasty ingestion)"], ["stim", "Agitation, tachycardia, hypertension, hyperthermia or seizure"], ["opi", "Drowsiness, miosis, respiratory depression"], ["obst", "Vomiting, distension, pain (obstruction/perforation)"], ["gastric", "Most packets in stomach on CT"]], (v, g) => {
        const nn = v("n"), h = v("hrs"), L = [];
        if (!n(nn) || nn < 0 || nn > 500 || !n(h) || h < 0 || h > 720) return null;
        if (nn === 0) L.push("Confirm with non-contrast CT abdomen/pelvis (oral contrast lowers sensitivity).");
        if (g("stim")) L.push("STIMULANT TOXICITY — likely cocaine leak: benzodiazepines, cooling, ECG; URGENT laparotomy (no antidote).");
        if (g("opi")) L.push("OPIOID TOXICITY: naloxone bolus then infusion (ongoing absorption); surgery if refractory.");
        if (g("obst")) L.push("Obstruction/perforation: surgical referral; whole bowel irrigation contraindicated.");
        if (!g("stim") && !g("opi") && !g("obst")) {
          if (g("stuff")) L.push("Body stuffer: observe ≥ 6 h (longer for cocaine/sustained release), activated charcoal if < 1 h, treat any toxidrome.");
          else L.push("Asymptomatic packer: monitored bed, whole bowel irrigation with polyethylene glycol after CT; observe until all " + (nn > 0 ? nn + " " : "") + "packets passed + several packet-free stools ± repeat CT.");
          if (g("gastric")) L.push("Most packets in stomach: endoscopic retrieval may be considered by experts (risk of rupture).");
          if (h > 48) L.push("Prolonged transit > 48 h: surgical review if leakage suspected (gastric retention alone is not an indication).");
        }
        L.push("Patient care first; confidentiality and consent apply in custody.");
        return L;
      });
    },
    antihistcalc(el, U) {
      build(el, U, "Antihistamine overdose tool", [["qrs", "QRS (ms; 0 if no ECG)", "e.g. 100"], ["qtc", "QTc (ms; 0 if no ECG)", "e.g. 460"], ["temp", "Temperature (°C)", "e.g. 38.2"], ["hrs", "Hours since ingestion", "e.g. 1"]], [["delir", "Agitated delirium / hallucinations"], ["seiz", "Seizure"], ["ret", "Urinary retention"], ["tca", "Possible tricyclic co-ingestion"], ["combo", "Combination product (paracetamol)"], ["second", "Second-generation only (cetirizine, loratadine, fexofenadine)"]], (v, g) => {
        const qrs = v("qrs"), qt = v("qtc"), t = v("temp"), h = v("hrs"), L = [];
        if (!n(qrs) || qrs < 0 || qrs > 300 || !n(qt) || qt < 0 || qt > 800 || !n(t) || t < 30 || t > 44 || !n(h) || h < 0 || h > 240) return null;
        if (g("second") && !g("delir") && !g("seiz")) { L.push("Second-generation antihistamine only: usually drowsiness only — observe, supportive."); return L; }
        if (qrs === 0) L.push("Do ECG now and repeat (QRS, QTc).");
        if (qrs >= 120) L.push("QRS " + qrs + " ms: sodium bicarbonate 1–2 mmol/kg IV, cardiac monitoring.");
        if (qt >= 500) L.push("QTc " + qt + " ms: correct K/Mg, monitor for torsades.");
        if (h <= 2) L.push("Within 2 h: activated charcoal if airway safe.");
        if (g("seiz")) L.push("Seizure: benzodiazepines.");
        if (g("delir")) L.push("Delirium: benzodiazepines, quiet room; avoid antipsychotics. Physostigmine only if QRS normal, no TCA" + (g("tca") || qrs >= 100 ? " — CONTRAINDICATED here" : "") + ", with toxicology advice.");
        if (t >= 38.5) L.push("Hyperthermia " + t + " °C: active cooling, CK, fluids.");
        if (g("ret")) L.push("Urinary retention: catheterise.");
        if (g("combo")) L.push("Combination product: paracetamol level.");
        L.push("Observe ≥ 6 h (longer if symptomatic/modified-release); psychiatric review if intentional.");
        return L;
      });
    },
    intertrigocalc(el, U) {
      build(el, U, "Intertrigo treatment helper", [["wk", "Duration (weeks)", "e.g. 2"]], [["sat", "Bright red with satellite papules/pustules (Candida)"], ["wood", "Brown-red, coral-red fluorescence on Wood's lamp (erythrasma)"], ["strep", "Bright red, foul smell, well demarcated (streptococcal)"], ["edge", "Scaly active edge with central clearing (tinea)"], ["psor", "Psoriasis elsewhere / shiny well-demarcated plaques"], ["unilat", "Persistent unilateral plaque"], ["dm", "Diabetes or obesity"]], (v, g) => {
        const w = v("wk"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        L.push("All: wash and dry folds, separate skin with cotton/moisture-wicking textile, loose clothing, barrier cream if incontinence.");
        if (g("sat")) L.push("Candida: topical clotrimazole/miconazole or nystatin 2 weeks (+ hydrocortisone 1% ≤ 7 days if inflamed); oral fluconazole if extensive.");
        if (g("wood")) L.push("Erythrasma: topical fusidic acid/clindamycin; oral macrolide if extensive.");
        if (g("strep")) L.push("Streptococcal intertrigo: oral penicillin/amoxicillin; swab.");
        if (g("edge")) L.push("Tinea: topical azole or terbinafine 2–4 weeks; avoid steroid alone.");
        if (g("psor")) L.push("Inverse psoriasis likely: mild steroid/calcineurin inhibitor; dermatology if persistent.");
        if (!g("sat") && !g("wood") && !g("strep") && !g("edge") && !g("psor")) L.push("Uncomplicated: hydrocortisone 1% + azole cream for up to 7 days.");
        if (g("dm")) L.push("Address weight and glucose control (check HbA1c).");
        if (g("unilat") || w >= 6) L.push("Persistent/unilateral: skin scraping/swab and consider biopsy (extramammary Paget's).");
        L.push("Avoid potent steroids in folds.");
        return L;
      });
    },
    nasalfxcalc(el, U) {
      build(el, U, "Nasal injury triage", [["days", "Days since injury", "e.g. 2"], ["age", "Age (years)", "e.g. 25"]], [["sept", "Boggy/fluctuant septal swelling"], ["csf", "Clear watery rhinorrhoea"], ["eye", "Diplopia, reduced eye movements or visual change"], ["occl", "Malocclusion or mobile midface"], ["head", "Loss of consciousness or head injury signs"], ["bleed", "Persistent epistaxis"], ["deform", "Visible deformity (after swelling settles)"], ["obst", "New nasal obstruction"], ["lac", "Laceration over fracture (open)"]], (v, g) => {
        const d = v("days"), a = v("age"), L = [];
        if (!n(d) || d < 0 || d > 3650 || !n(a) || a < 0 || a > 110) return null;
        if (g("head")) L.push("Head injury: assess per head-injury rules (CT head criteria), C-spine.");
        if (g("eye") || g("occl") || g("csf")) L.push("Possible complex facial fracture" + (g("csf") ? " with CSF leak" : "") + ": CT face, maxillofacial/ENT" + (g("eye") ? " + ophthalmology" : "") + " same day.");
        if (g("sept")) L.push("SEPTAL HAEMATOMA: same-day ENT incision and drainage (prevents abscess and saddle nose).");
        if (g("bleed")) L.push("Epistaxis: pressure 15 min, packing if persistent.");
        if (g("lac")) L.push("Open fracture: clean and close wound, consider antibiotics, tetanus.");
        const win = a < 16 ? 7 : 14;
        if (g("deform") || g("obst")) {
          if (d < 5) L.push("Deformity hard to judge while swollen: ENT review at day 5–7.");
          else if (d <= win + 7) L.push("Refer for closed manipulation now (ideal within " + win + " days" + (a < 16 ? " in children" : "") + ", up to ~3 weeks).");
          else L.push("Beyond manipulation window: elective septorhinoplasty assessment after 6 months.");
        } else L.push("No deformity/obstruction: analgesia, ice, head elevation; avoid contact sport 2–6 weeks; review if deformity appears.");
        if (a < 5) L.push("Young child: consider safeguarding if mechanism unclear.");
        return L;
      });
    }
  });
})();
