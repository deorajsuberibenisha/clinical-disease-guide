/* N-262 calculators: ectcalc, adtapercalc, ofccalc, allergyeyecalc, fieldcalc. Sources on each page (NICE TA59/NG222, RCPsych, WHO growth standards, AAO/NICE CKS, neuro-ophthalmology/DVLA). */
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
    ectcalc(el, U) {
      build(el, U, "ECT indication and readiness", [["age", "Age (years)", "e.g. 58"], ["sess", "Sessions completed", "e.g. 0"]], [["sevdep", "Severe depression with psychosis, stupor or food/fluid refusal"], ["trd", "Failed ≥ 2 adequate antidepressant trials"], ["cata", "Catatonia"], ["mania", "Severe treatment-resistant mania"], ["cap", "Has capacity and consents"], ["icp", "Raised ICP / intracranial mass / aneurysm"], ["mi", "MI < 3 months, unstable angina or uncontrolled heart failure"], ["benzo", "On high-dose benzodiazepine or antiseizure drug"], ["li", "On lithium"]], (v, g) => {
        const a = v("age"), s = v("sess"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(s) || s < 0 || s > 60 || s % 1 !== 0) return null;
        const ind = [g("sevdep") && "severe/psychotic depression (urgent)", g("trd") && "treatment-resistant depression", g("cata") && "catatonia", g("mania") && "refractory mania"].filter(Boolean);
        L.push(ind.length ? "Indication(s): " + ind.join(", ") + "." : "No standard ECT indication selected — consider other treatments.");
        L.push(g("cap") ? "Consent: informed consent documented (can withdraw at any time)." : "Capacity/consent not confirmed: assess capacity; if lacking, use legal framework and second opinion.");
        if (g("icp") || g("mi")) L.push("HIGH RISK: " + [g("icp") && "intracranial pathology", g("mi") && "recent cardiac event"].filter(Boolean).join(", ") + " — anaesthetic/cardiology/neurology review; weigh against risk of untreated illness.");
        if (g("benzo")) L.push("Reduce benzodiazepines/antiseizure drugs if possible (raise seizure threshold, shorter seizures).");
        if (g("li")) L.push("Lithium: increased post-ictal confusion — consider holding/reducing during course.");
        if (a >= 65) L.push("Older adult: good response, more cognitive effects — consider right unilateral placement, monitor cognition.");
        L.push(s === 0 ? "Pre-ECT: ECG, FBC, U&E, glucose, dental check, anaesthetic review, baseline cognition (MoCA)." : s >= 12 ? s + " sessions: review response; if remitted, plan maintenance (antidepressant ± lithium or continuation ECT)." : s + " sessions: continue twice weekly, assess mood and cognition each week (usual course 6–12).");
        return L;
      });
    },
    adtapercalc(el, U) {
      build(el, U, "Antidepressant taper planner", [["dose", "Current daily dose (mg)", "e.g. 20"], ["months", "Months on treatment", "e.g. 18"], ["step", "Reduction per step (% of current dose, 10–50)", "e.g. 25"]], [["short", "Short half-life drug (paroxetine, venlafaxine, duloxetine)"], ["fluox", "Fluoxetine"], ["prev", "Withdrawal symptoms on previous attempts"]], (v, g) => {
        const d = v("dose"), m = v("months"), st = v("step"), L = [];
        if (!n(d) || d <= 0 || d > 600 || !n(m) || m < 0 || m > 600 || !n(st) || st < 10 || st > 50) return null;
        let pct = st;
        if (g("short") || g("prev")) pct = Math.min(pct, 25);
        if (g("prev")) pct = Math.min(pct, 10);
        const interval = g("fluox") ? "2–4 weeks (long half-life; can often taper faster)" : m > 12 || g("prev") ? "4 weeks or more" : "2–4 weeks";
        const steps = []; let x = d, k = 0;
        while (x > d * 0.05 && k < 30) { steps.push(x < 1 ? x.toFixed(2) : x < 10 ? x.toFixed(1) : Math.round(x)); x = x * (1 - pct / 100); k++; }
        L.push("Hyperbolic taper: reduce by ~" + pct + "% of the CURRENT dose every " + interval + ".");
        L.push("Suggested doses (mg): " + steps.slice(0, 12).join(" → ") + (steps.length > 12 ? " → …" : "") + " → stop (" + steps.length + " steps; use liquid/smaller tablets at low doses).");
        L.push("Estimated duration: ~" + Math.round(steps.length * (m > 12 || g("prev") ? 4 : 3)) + " weeks (adjust to symptoms).");
        if (g("short")) L.push("Short half-life drug: highest withdrawal risk — small steps; switching to fluoxetine is a specialist option.");
        L.push("If FINISH symptoms (flu-like, insomnia, nausea, imbalance, sensory 'zaps', hyperarousal): return to last tolerated dose, then smaller steps. Watch for relapse for months.");
        return L;
      });
    },
    ofccalc(el, U) {
      build(el, U, "Head circumference interpretation", [["z", "Current OFC z-score (SD)", "e.g. 2.4"], ["zp", "Previous OFC z-score (SD)", "e.g. 2.2"], ["months", "Age (months, corrected if preterm)", "e.g. 8"], ["pz", "Larger parent's OFC z-score (0 if unknown)", "e.g. 2.0"]], [["icp", "Bulging fontanelle, vomiting, sunsetting eyes"], ["dev", "Developmental delay/regression or seizures"], ["dysm", "Dysmorphic features"], ["infx", "Maternal infection/rash or Zika exposure in pregnancy"], ["bruise", "Bruises, retinal haemorrhages or unexplained injury"]], (v, g) => {
        const z = v("z"), zp = v("zp"), mo = v("months"), pz = v("pz"), L = [];
        if (!n(z) || z < -8 || z > 8 || !n(zp) || zp < -8 || zp > 8 || !n(mo) || mo < 0 || mo > 216 || !n(pz) || pz < -6 || pz > 6) return null;
        const ch = z - zp;
        if (z < -3) L.push("SEVERE MICROCEPHALY (< −3 SD).");
        else if (z < -2) L.push("Microcephaly (< −2 SD).");
        else if (z > 2) L.push("Macrocephaly (> +2 SD).");
        else L.push("OFC within normal range (−2 to +2 SD).");
        if (Math.abs(ch) >= 1) L.push("Crossing centiles " + (ch > 0 ? "UPWARDS" : "DOWNWARDS") + " by " + Math.abs(ch).toFixed(1) + " SD — needs evaluation.");
        if (z > 2) {
          if (g("icp") || ch >= 1) L.push("Possible hydrocephalus/subdural collection: URGENT cranial ultrasound (open fontanelle) or MRI/CT; neurosurgery.");
          else if (pz > 2 && !g("dev")) L.push("Parent also macrocephalic, normal development, parallel growth: likely benign familial macrocephaly — follow serially.");
          else if (mo <= 18 && !g("dev")) L.push("Infant with normal development: consider benign enlargement of subarachnoid spaces — ultrasound, follow.");
        }
        if (z < -2) {
          L.push("Microcephaly work-up: maternal history, congenital CMV PCR (urine < 3 weeks), " + (g("infx") ? "Zika/TORCH testing, " : "") + "MRI brain, genetics (microarray/exome), hearing and vision tests.");
          if (ch <= -1) L.push("Acquired (falling centiles): consider HIE, CNS infection, Rett syndrome, malnutrition, metabolic disease.");
        }
        if (g("dev") || g("dysm")) L.push("Developmental/dysmorphic features: genetics and paediatric neurology referral.");
        if (g("bruise")) L.push("Injuries/retinal haemorrhages: abusive head trauma — urgent imaging and safeguarding.");
        return L;
      });
    },
    allergyeyecalc(el, U) {
      build(el, U, "Allergic eye disease", [["age", "Age (years)", "e.g. 9"], ["wks", "Duration (weeks)", "e.g. 3"]], [["itch", "Itching (main symptom)"], ["bilat", "Both eyes"], ["rhin", "Allergic rhinitis"], ["vision", "Reduced vision"], ["photo", "Severe pain or photophobia"], ["cobble", "Giant papillae under upper lid / ropy mucus"], ["eczema", "Atopic eczema (adult)"], ["steroid", "Using steroid eye drops without specialist"], ["cl", "Contact lens wearer"]], (v, g) => {
        const a = v("age"), w = v("wks"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 0 || w > 520) return null;
        if (!g("itch") || !g("bilat")) L.push((!g("itch") ? "No itch: " : "Unilateral: ") + "allergy less likely — consider infection, foreign body, dry eye, keratitis, uveitis.");
        const refer = g("vision") || g("photo") || g("cobble") || g("steroid");
        if (refer) L.push("REFER to ophthalmology: " + [g("vision") && "reduced vision", g("photo") && "pain/photophobia (corneal involvement?)", g("cobble") && (a < 20 ? "possible vernal keratoconjunctivitis" : "giant papillae"), g("steroid") && "unsupervised steroid use (IOP/cataract check)"].filter(Boolean).join(", ") + ".");
        if (g("eczema") && a >= 18) L.push("Atopic keratoconjunctivitis possible: ophthalmology review (scarring, keratoconus, HSV risk).");
        if (g("cl")) L.push("Contact lens wearer: giant papillary conjunctivitis — stop lenses until settled.");
        if (!refer) L.push("Treat: allergen avoidance, cold compresses, preservative-free lubricants, dual-action drops (olopatadine/ketotifen) or sodium cromoglicate" + (w > 4 ? " regularly through the season" : "") + ".");
        if (g("rhin")) L.push("Rhinitis: intranasal steroid ± oral non-sedating antihistamine (cetirizine).");
        L.push("Advise against eye rubbing (keratoconus risk); avoid long-term vasoconstrictor drops.");
        return L;
      });
    },
    fieldcalc(el, U) {
      build(el, U, "Visual field localisation", [["age", "Age (years)", "e.g. 55"], ["hrs", "Onset (hours ago; 0 if gradual)", "e.g. 0"]], [["mono", "Defect in one eye only"], ["central", "Central scotoma / colour loss"], ["alt", "Altitudinal (upper or lower half)"], ["bitemp", "Bitemporal hemianopia"], ["homo", "Homonymous hemianopia"], ["sup", "Superior homonymous quadrant"], ["inf", "Inferior homonymous quadrant"], ["blind", "Enlarged blind spot / disc swelling"], ["tunnel", "Constricted (tunnel) fields"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 0 || h > 100000) return null;
        if (g("mono") || g("central")) L.push("Monocular/central: retina or optic nerve (optic neuritis, ischaemic optic neuropathy, compression, glaucoma) — acuity, colour, RAPD, fundoscopy.");
        if (g("alt")) L.push("Altitudinal: anterior ischaemic optic neuropathy or branch retinal artery occlusion" + (a >= 50 ? " — check ESR/CRP for giant cell arteritis urgently." : "."));
        if (g("bitemp")) L.push("Bitemporal: optic chiasm — pituitary MRI, pituitary hormones (prolactin, IGF-1, cortisol, TFT).");
        if (g("homo")) L.push("Homonymous hemianopia: lesion behind chiasm (opposite side) — stroke, tumour, trauma; MRI brain.");
        if (g("sup")) L.push("Superior quadrantanopia ('pie in the sky'): temporal lobe (Meyer's loop).");
        if (g("inf")) L.push("Inferior quadrantanopia ('pie on the floor'): parietal lobe.");
        if (g("blind")) L.push("Enlarged blind spot/disc swelling: papilloedema — measure BP, urgent imaging, consider IIH/venous sinus thrombosis.");
        if (g("tunnel")) L.push("Constricted fields: advanced glaucoma, retinitis pigmentosa, vigabatrin, or functional (tubular) loss.");
        if (h > 0 && h <= 24 && (g("homo") || g("sup") || g("inf") || g("mono"))) L.push("SUDDEN onset (" + h + " h): stroke/retinal artery occlusion pathway — emergency assessment.");
        if (g("homo") || g("bitemp") || g("tunnel")) L.push("Driving: likely below licensing standard (≥ 120° horizontal field) — advise not to drive pending formal perimetry.");
        if (!L.length) L.push("Select the field pattern found on confrontation/perimetry.");
        return L;
      });
    }
  });
})();
