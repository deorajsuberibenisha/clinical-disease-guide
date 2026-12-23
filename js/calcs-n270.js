/* N-270 calculators: acbcalc, droolcalc, tastecalc, podcalc, osteomalaciacalc. Sources on each page (Beers 2023/ACB scale, NICE NG42/NG71/NG62, smell-taste reviews, ESAIC POD 2023, rickets/osteomalacia consensus 2016). */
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
    acbcalc(el, U) {
      build(el, U, "Anticholinergic Cognitive Burden", [["s3", "Number of ACB-3 drugs (e.g. oxybutynin, amitriptyline, chlorphenamine, paroxetine, olanzapine)", "e.g. 1"], ["s2", "Number of ACB-2 drugs (e.g. carbamazepine, cyproheptadine)", "e.g. 0"], ["s1", "Number of ACB-1 drugs (e.g. furosemide, codeine, warfarin, digoxin, prednisolone)", "e.g. 2"], ["age", "Age (years)", "e.g. 80"]], [["dementia", "Dementia or cognitive impairment"], ["falls", "Recent falls"], ["delirium", "Recent delirium"], ["chei", "On cholinesterase inhibitor (donepezil etc.)"], ["retention", "Urinary retention / constipation / glaucoma"]], (v, g) => {
        const a3 = v("s3"), a2 = v("s2"), a1 = v("s1"), age = v("age"), L = [];
        if (![a3, a2, a1].every(x => n(x) && x >= 0 && x <= 20) || !n(age) || age < 18 || age > 115) return null;
        const t = a3 * 3 + a2 * 2 + a1;
        L.push("ACB total = " + t + (t >= 3 ? " — clinically relevant (↑ cognitive impairment, falls, mortality)." : " — low burden."));
        if (t >= 3 || g("dementia") || g("falls") || g("delirium")) {
          if (a3 > 0) L.push("Target ACB-3 drugs first: oxybutynin/tolterodine → bladder training or mirabegron; amitriptyline/paroxetine → SSRI (sertraline/citalopram) or mirtazapine; chlorphenamine/promethazine → cetirizine/loratadine; olanzapine/clozapine → specialist review.");
          L.push("Taper TCAs/antipsychotics gradually; avoid adding new anticholinergics; reassess cognition after changes.");
        }
        if (g("chei") && a3 > 0) L.push("Cholinesterase inhibitor + strong anticholinergic: opposing actions — likely prescribing cascade; review indication of each.");
        if (g("retention")) L.push("Peripheral effects present: anticholinergics worsen retention, constipation and angle-closure glaucoma — deprescribe.");
        if (age >= 65) L.push("Age " + age + ": use Beers/STOPP criteria at every medication review; include OTC sleep and cold remedies.");
        return L;
      });
    },
    droolcalc(el, U) {
      build(el, U, "Drooling management", [["sev", "Severity (1 dry – 5 profuse, clothes/hands wet)", "e.g. 4"], ["age", "Age (years)", "e.g. 72"]], [["pd", "Parkinson's disease"], ["mnd", "MND/ALS"], ["cp", "Cerebral palsy / child neurodisability"], ["cog", "Cognitive impairment"], ["aspir", "Coughing, chest infections (posterior drooling)"], ["thick", "Thick, sticky secretions"], ["cloz", "On clozapine or cholinesterase inhibitor"], ["glauc", "Glaucoma, urinary retention or severe constipation"]], (v, g) => {
        const s = v("sev"), a = v("age"), L = [];
        if (!n(s) || s < 1 || s > 5 || !n(a) || a < 1 || a > 110) return null;
        if (s <= 2 && !g("aspir")) { L.push("Mild: posture/head support, prompting to swallow, chewing gum (PD), oral hygiene."); return L; }
        L.push("Step 1: seating/head posture, behavioural cues, treat nasal obstruction and dental problems, SLT swallow review.");
        if (g("aspir")) L.push("Posterior drooling/aspiration: SLT assessment (VFSS/FEES), chest physiotherapy, suction.");
        if (g("thick")) L.push("Thick secretions: avoid further drying; humidification, saline nebulisers, carbocisteine; reduce anticholinergics.");
        else {
          const ac = g("glauc") ? "Anticholinergics: caution (glaucoma/retention/constipation) — consider botulinum toxin first." : (g("cog") || g("pd") || a >= 65) ? "Step 2: glycopyrronium (least CNS effect) or sublingual atropine 1% drops 1–2 drops up to qds; avoid hyoscine patch (confusion)." : g("cp") ? "Step 2: glycopyrronium oral solution (licensed in CP), or hyoscine patch." : g("mnd") ? "Step 2: glycopyrronium, hyoscine patch, sublingual atropine drops, or amitriptyline (also helps mood/sleep)." : "Step 2: glycopyrronium, hyoscine patch or sublingual atropine drops.";
          L.push(ac);
        }
        if (g("cloz")) L.push("Drug-induced hypersalivation (clozapine/ChEI): hyoscine or glycopyrronium, raise head at night; review dose.");
        L.push("Step 3: ultrasound-guided botulinum toxin to parotid ± submandibular glands (3–4 months effect) if persistent; radiotherapy or surgery (CP) in selected cases.");
        return L;
      });
    },
    tastecalc(el, U) {
      build(el, U, "Taste disorder helper", [["weeks", "Duration (weeks)", "e.g. 6"]], [["smell", "Smell also reduced"], ["drug", "Started metronidazole, clarithromycin, terbinafine, ACEi, lithium, metformin, chemo, allopurinol"], ["dry", "Dry mouth"], ["oral", "Poor dental health, dentures, white plaques"], ["viral", "Began with cold/COVID"], ["bell", "Facial weakness / ear surgery / tonsillectomy"], ["neuro", "Other cranial nerve signs, hearing loss or facial numbness"], ["wtloss", "Weight loss / poor intake"]], (v, g) => {
        const w = v("weeks"), L = [];
        if (!n(w) || w < 0 || w > 1000) return null;
        if (g("neuro")) L.push("RED FLAG: cranial nerve signs/hearing loss — MRI brain/IAMs (vestibular schwannoma, skull base lesion).");
        if (g("smell")) L.push("Smell also reduced: flavour loss is likely olfactory — smell testing, smell training; ENT if persistent > 3 months.");
        if (g("drug")) L.push("Drug-induced dysgeusia likely: stop/switch culprit if possible; resolves over weeks.");
        if (g("dry")) L.push("Dry mouth: review anticholinergics, Sjögren screen, saliva substitutes, hydration.");
        if (g("oral")) L.push("Oral cause: dental review, treat candidiasis, denture care, oral hygiene.");
        if (g("viral")) L.push("Post-viral: usually recovers over weeks–months.");
        if (g("bell")) L.push("Chorda tympani involvement (Bell's/surgery): unilateral anterior tongue; often recovers.");
        L.push("Bloods if unexplained: FBC, glucose, U&E, LFT, TFT, B12, zinc (zinc only helps if deficient).");
        if (g("wtloss")) L.push("Nutrition: flavour enhancement (herbs, spices, citrus), varied textures/temperatures; monitor weight; avoid excess salt/sugar.");
        if (w > 12 && !L.some(x => x.indexOf("RED FLAG") === 0)) L.push("Persistent > 3 months unexplained: ENT/taste testing; consider MRI.");
        return L;
      });
    },
    podcalc(el, U) {
      build(el, U, "Postoperative delirium risk", [["age", "Age (years)", "e.g. 82"], ["cfs", "Clinical Frailty Scale (1–9)", "e.g. 5"]], [["cog", "Dementia / cognitive impairment"], ["prev", "Previous delirium"], ["sensory", "Hearing or vision impairment"], ["emerg", "Emergency surgery / hip fracture"], ["major", "Major (cardiac, vascular, abdominal) surgery"], ["poly", "Benzodiazepines, anticholinergics or ≥ 5 drugs"], ["alcohol", "Heavy alcohol use"], ["anaemia", "Anaemia / malnutrition / dehydration"]], (v, g) => {
        const a = v("age"), c = v("cfs"), L = [];
        if (!n(a) || a < 18 || a > 115 || !n(c) || c < 1 || c > 9) return null;
        let pts = (a >= 80 ? 2 : a >= 65 ? 1 : 0) + (c >= 5 ? 2 : c >= 4 ? 1 : 0);
        ["cog", "prev"].forEach(k => { if (g(k)) pts += 2; });
        ["sensory", "emerg", "major", "poly", "alcohol", "anaemia"].forEach(k => { if (g(k)) pts += 1; });
        const risk = pts >= 5 ? "HIGH" : pts >= 3 ? "MODERATE" : "LOW";
        L.push("Risk points " + pts + " → " + risk + " risk of postoperative delirium (indicative, not validated score).");
        if (risk !== "LOW") {
          L.push("Before surgery: discuss risk with patient/family; optimise anaemia, nutrition, hydration; minimise fasting; review drugs (stop/reduce benzodiazepines" + (g("alcohol") ? "; plan alcohol withdrawal prophylaxis" : "") + ", anticholinergics).");
          L.push("Intraoperative: avoid excessive depth (processed EEG), opioid-sparing multimodal/regional analgesia, haemodynamic stability; consider dexmedetomidine after benefit–risk discussion.");
          L.push("After: multicomponent bundle — glasses/hearing aids, reorientation, family presence, early mobilisation, sleep, bowel/bladder care, avoid catheters/restraints.");
        }
        L.push("Screen with 4AT/CAM at least once per shift until day 5; if positive, look for pain, hypoxia, infection, retention, constipation, glucose/electrolytes, drugs.");
        return L;
      });
    },
    osteomalaciacalc(el, U) {
      build(el, U, "Osteomalacia helper", [["ca", "Adjusted calcium (mmol/L)", "e.g. 2.15"], ["po4", "Phosphate (mmol/L)", "e.g. 0.7"], ["alp", "ALP (U/L)", "e.g. 250"], ["vitd", "25-OH vitamin D (nmol/L)", "e.g. 18"], ["egfr", "eGFR (mL/min)", "e.g. 80"]], [["pain", "Bone pain / proximal weakness / waddling gait"], ["looser", "Looser zones on X-ray"], ["iviron", "Recent IV ferric carboxymaltose"], ["tdf", "On tenofovir/adefovir"], ["malab", "Malabsorption (coeliac, bariatric)"], ["bisph", "Planned bisphosphonate"]], (v, g) => {
        const ca = v("ca"), p = v("po4"), al = v("alp"), d = v("vitd"), e = v("egfr"), L = [];
        if (!n(ca) || ca < 1 || ca > 4 || !n(p) || p < 0.1 || p > 4 || !n(al) || al < 10 || al > 5000 || !n(d) || d < 1 || d > 500 || !n(e) || e < 1 || e > 200) return null;
        const highAlp = al > 130, lowP = p < 0.8, lowD = d < 30;
        if (highAlp && lowD && (g("pain") || g("looser") || lowP)) L.push("Pattern consistent with VITAMIN D–DEFICIENT OSTEOMALACIA (ALP " + al + ", 25-OH-D " + d + ", PO₄ " + p + ").");
        else if (lowP && !lowD) L.push("Low phosphate with adequate vitamin D: consider renal phosphate wasting — measure urine phosphate (TmP/GFR), FGF23" + (g("iviron") ? "; IV ferric carboxymaltose is a likely cause" : "") + (g("tdf") ? "; tenofovir/adefovir Fanconi syndrome" : "") + "; tumour-induced osteomalacia if unexplained.");
        else if (lowD) L.push("Vitamin D deficiency (" + d + " nmol/L) without clear osteomalacia features.");
        else L.push("Pattern not typical of osteomalacia — consider other causes of high ALP/bone pain (Paget's, metastases, myeloma, liver).");
        if (e < 30) L.push("eGFR " + e + ": CKD-MBD — activated vitamin D (alfacalcidol/calcitriol) under nephrology.");
        if (lowD && e >= 30) L.push("Treat: colecalciferol loading ~300,000 IU over 6–10 weeks (e.g. 50,000 IU weekly) then 800–2000 IU daily" + (g("malab") ? " (higher doses/calcifediol for malabsorption; treat cause)" : "") + " + calcium 1000–1200 mg/day.");
        if (ca < 2.1) L.push("Hypocalcaemia: calcium supplementation; recheck calcium in 1–2 weeks.");
        if (g("bisph")) L.push("Do NOT start bisphosphonate until vitamin D/osteomalacia corrected (risk of hypocalcaemia, worse mineralisation).");
        L.push("Recheck Ca, PO₄, ALP, PTH at 3 months (ALP may rise before falling).");
        return L;
      });
    }
  });
})();
