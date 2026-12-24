/* N-358 calculators: cacalc, lmricalc, torchcalc, oradscalc, csvdcalc. Sources on each page (ACC/AHA CAC guidance, Brinjikji MRI review, SCORTCH/PathWest, ACR O-RADS, ESO covert SVD guideline). */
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
    cacalc(el, U) {
      build(el, U, "CAC score decision", [["cac", "CAC (Agatston) score", "e.g. 45"], ["age", "Age (years)", "e.g. 58"]], [["sympt", "Has chest pain or angina symptoms"], ["dm", "Diabetes"], ["smoke", "Current smoker"], ["fh", "Family history of premature CHD"], ["p75", "Score ≥ 75th centile for age/sex"]], (v, g) => {
        const s = v("cac"), a = v("age"), L = [];
        if (!n(s) || s < 0 || s > 10000 || !n(a) || a < 18 || a > 100) return null;
        if (g("sympt")) L.push("Symptomatic: CAC does not exclude obstructive or non-calcified disease — investigate symptoms (functional test / CT coronary angiography).");
        const enh = g("dm") || g("smoke") || g("fh");
        if (s === 0) L.push(enh ? "CAC 0 but diabetes/smoking/family history present: statin still reasonable; treat risk factors." : "CAC 0: deferring statin is reasonable; lifestyle; repeat in 5–10 years.");
        else if (s < 100 && !g("p75")) L.push("CAC " + s + " (1–99): statin favoured" + (a >= 55 ? " (age ≥ 55)." : "; discuss — risk-enhancing factors guide decision."));
        else L.push("CAC " + s + (g("p75") ? " (≥ 75th centile)" : "") + ": statin indicated; target LDL reduction ≥ 30–50%.");
        if (s >= 300) L.push("High burden (≥ 300): intensive LDL lowering; individual discussion of aspirin vs bleeding risk.");
        if (g("smoke")) L.push("Smoking cessation is the highest-yield step.");
        return L;
      });
    },
    lmricalc(el, U) {
      build(el, U, "Lumbar MRI significance", [["age", "Age (years)", "e.g. 45"]], [["deg", "Report: degeneration/bulge/protrusion/fissure"], ["root", "Report: nerve root compression"], ["match", "Leg pain in matching dermatome/side"], ["stenosis", "Report: severe central/foraminal stenosis"], ["cauda", "Saddle numbness, bladder/bowel change"], ["infect", "Report: endplate oedema/collection/enhancement"], ["mass", "Report: marrow lesion or mass"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 15 || a > 100) return null;
        if (g("cauda")) L.push("Cauda equina symptoms: emergency spinal surgical review.");
        if (g("infect")) L.push("Possible discitis/abscess: CRP, blood cultures, urgent spinal team.");
        if (g("mass")) L.push("Marrow lesion/mass: oncology/haematology work-up (myeloma, metastases).");
        if (g("root") && g("match")) L.push("Root compression matches symptoms: radiculopathy — conservative 6–8 weeks; spinal referral if severe/progressive deficit or persistent pain.");
        else if (g("root")) L.push("Root compression without matching symptoms: likely incidental.");
        if (g("stenosis")) L.push("Severe stenosis: significant if neurogenic claudication — physiotherapy, spinal referral if disabling.");
        if (g("deg")) { const pb = Math.round(30 + (Math.min(Math.max(a, 20), 80) - 20) * (54 / 60)); L.push("Degenerative findings: very common without pain (disc bulge ~" + pb + "% of asymptomatic people this age) — reassure, active rehabilitation."); }
        if (L.length === 0) L.push("No significant findings entered: manage clinically; avoid repeat imaging without red flags.");
        return L;
      });
    },
    torchcalc(el, U) {
      build(el, U, "Congenital infection tests", [["days", "Baby's age (days)", "e.g. 5"]], [["micro", "Microcephaly, IUGR or intracranial calcification"], ["hear", "Failed newborn hearing screen"], ["hsm", "Hepatosplenomegaly, petechiae, jaundice"], ["eye", "Cataract or chorioretinitis"], ["rash", "Snuffles, rash, bone changes or maternal syphilis risk"], ["vesic", "Vesicles, seizures or sepsis-like illness (week 1–4)"]], (v, g) => {
        const d = v("days"), L = [];
        if (!n(d) || d < 0 || d > 365) return null;
        if (g("vesic")) L.push("Possible neonatal HSV: HSV PCR (swabs, blood, CSF) and start IV aciclovir now — serology not useful.");
        const cmv = g("micro") || g("hear") || g("hsm") || g("eye");
        if (cmv) L.push(d <= 21 ? "CMV: urine or saliva CMV PCR now (≤ 21 days)." : "Over 21 days: CMV PCR on stored newborn dried blood spot to prove congenital infection.");
        if (g("rash") || g("hsm")) L.push("Syphilis: paired maternal and infant non-treponemal/treponemal serology; long-bone X-rays, CSF if indicated.");
        if (g("eye") || g("micro")) L.push("Toxoplasma: maternal serology (IgG/IgM/avidity) → infant specialist serology/PCR; ophthalmology.");
        if (g("eye") || g("hear")) L.push("Rubella: maternal immunity/vaccination history; infant rubella IgM/PCR if suspected.");
        if (cmv) L.push("Also: cranial ultrasound, ophthalmology, audiology.");
        if (L.length === 0) L.push("No features entered: targeted testing only — avoid blanket TORCH serology.");
        return L;
      });
    },
    oradscalc(el, U) {
      build(el, U, "O-RADS US next step", [["cat", "O-RADS category (0–5)", "e.g. 2"], ["size", "Lesion size (cm)", "e.g. 4"]], [["post", "Postmenopausal"], ["simple", "Simple cyst"], ["pain", "Acute severe pain"], ["preg", "Pregnancy test positive"]], (v, g) => {
        const c = v("cat"), s = v("size"), L = [];
        if (!n(c) || c < 0 || c > 5 || c % 1 !== 0 || !n(s) || s < 0 || s > 50) return null;
        if (g("preg")) L.push("Positive pregnancy test: exclude ectopic/assess corpus luteum first.");
        if (g("pain")) L.push("Acute pain: consider torsion/rupture — urgent gynaecology (normal Doppler does not exclude torsion).");
        if (c === 0) L.push("Incomplete: repeat or alternative imaging.");
        else if (c === 1) L.push("Physiological: no follow-up.");
        else if (c === 2) {
          if (g("simple")) L.push(s <= 3 ? "Simple cyst ≤ 3 cm: no follow-up." : s <= 5 ? (g("post") ? "Simple cyst 3–5 cm postmenopausal: follow-up ~1 year." : "Simple cyst 3–5 cm premenopausal: no follow-up.") : s <= 10 ? "Simple cyst 5–10 cm: follow-up ~1 year." : "Large cyst > 10 cm: gynaecology (O-RADS 3 by size).");
          else L.push("Classic benign lesion: management per lesion type (often 8–12 week or 1-year follow-up).");
        }
        else if (c === 3) L.push("Low risk (1–< 10%): gynaecology; ultrasound specialist or MRI if uncertain.");
        else if (c === 4) L.push("Intermediate risk (10–< 50%): gynaecology with gyn-oncology consultation; MRI, CA-125.");
        else L.push("High risk (≥ 50%): gynaecological oncology referral; CA-125, CT staging.");
        if (g("post") && c >= 3) L.push("Postmenopausal: CA-125 and RMI calculation.");
        return L;
      });
    },
    csvdcalc(el, U) {
      build(el, U, "Small vessel disease priorities", [["age", "Age (years)", "e.g. 70"], ["faz", "Fazekas grade (0–3)", "e.g. 2"], ["sbp", "Systolic BP (mmHg)", "e.g. 150"]], [["stroke", "Prior ischaemic stroke/TIA"], ["cog", "Memory or thinking complaints"], ["gait", "Gait slowing or falls"], ["mb", "Many or lobar microbleeds"], ["fam", "Family history of early stroke/dementia or migraine with aura"]], (v, g) => {
        const a = v("age"), f = v("faz"), b = v("sbp"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(f) || f < 0 || f > 3 || f % 1 !== 0 || !n(b) || b < 70 || b > 260) return null;
        L.push("Fazekas " + f + ": " + ["minimal", "mild", "moderate", "severe"][f] + " white matter change.");
        if (b >= 130) L.push("SBP " + b + ": treat hypertension; lower targets may slow progression (individualise in frail).");
        else L.push("BP controlled: continue; check ambulatory/home readings.");
        if (g("stroke")) L.push("Prior stroke/TIA: secondary prevention (antiplatelet, statin)."); else L.push("No stroke/TIA: no routine antiplatelet for scan finding alone.");
        if (g("mb")) L.push("Microbleeds: higher bleeding risk with antithrombotics; lobar pattern suggests amyloid angiopathy.");
        if (g("cog")) L.push("Cognitive complaints: formal cognitive assessment (MoCA).");
        if (g("gait")) L.push("Gait/falls: falls assessment, physiotherapy.");
        if ((a < 55 && f >= 2) || g("fam")) L.push("Young/familial: consider CADASIL (NOTCH3) or other genetic/inflammatory causes.");
        return L;
      });
    }
  });
})();
