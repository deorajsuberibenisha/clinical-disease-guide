/* N-271 calculators: lprcalc, pectuscalc, contactdermcalc, molecalc, csomcalc. Sources on each page (RSI Belafsky 2002/AAO-HNS hoarseness, Haller index/APSA, ESCD hand eczema 2022, NICE NG12 weighted 7-point checklist, Cochrane CSOM 2020). */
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
    lprcalc(el, U) {
      build(el, U, "Reflux Symptom Index (RSI)", [["i1", "Hoarseness / voice problem (0–5)", "e.g. 3"], ["i2", "Throat clearing (0–5)", "e.g. 4"], ["i3", "Excess throat mucus / postnasal drip (0–5)", "e.g. 3"], ["i4", "Difficulty swallowing (0–5)", "e.g. 1"], ["i5", "Coughing after eating or lying down (0–5)", "e.g. 2"], ["i6", "Breathing difficulty / choking episodes (0–5)", "e.g. 0"], ["i7", "Troublesome cough (0–5)", "e.g. 2"], ["i8", "Lump in throat sensation (0–5)", "e.g. 3"], ["i9", "Heartburn, chest pain, indigestion (0–5)", "e.g. 1"], ["wk", "Hoarseness duration (weeks; 0 if none)", "e.g. 4"]], [["smoker", "Smoker / heavy alcohol"], ["alarm", "Dysphagia, weight loss, haemoptysis, neck lump or stridor"], ["ppi", "Already had 8–12 weeks of PPI without benefit"]], (v, g) => {
        const it = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => v("i" + i)), wk = v("wk"), L = [];
        if (!it.every(x => n(x) && x >= 0 && x <= 5) || !n(wk) || wk < 0 || wk > 1000) return null;
        const t = it.reduce((a, b) => a + b, 0);
        L.push("RSI = " + t + "/45" + (t > 13 ? " — abnormal (> 13), consistent with LPR (non-specific)." : " — within normal range (≤ 13)."));
        if (g("alarm")) L.push("RED FLAGS: urgent ENT/laryngoscopy (and endoscopy for dysphagia/weight loss) — exclude cancer before treating reflux.");
        else if (wk >= 3 && (g("smoker") || wk >= 6)) L.push("Hoarseness " + wk + " weeks" + (g("smoker") ? " in a smoker" : "") + ": laryngoscopy before attributing to reflux.");
        if (g("ppi")) L.push("PPI failure: stop PPI; reconsider diagnosis (postnasal drip, cough hypersensitivity, muscle tension dysphonia); consider impedance-pH testing.");
        else if (t > 13 && !g("alarm")) L.push("Plan: no meals within 3 h of bed, raise bed head, weight loss, stop smoking, reduce alcohol/caffeine/fizzy/spicy foods; alginate after meals and bedtime; omeprazole 20 mg bd for 8–12 weeks then stop if no benefit.");
        return L;
      });
    },
    pectuscalc(el, U) {
      build(el, U, "Pectus assessment", [["haller", "Haller index (CT/MRI; 0 if not done)", "e.g. 3.6"], ["age", "Age (years)", "e.g. 14"]], [["carin", "Pectus carinatum (protrusion) rather than excavatum"], ["flex", "Chest compressible / flexible"], ["symp", "Exercise intolerance, breathlessness, chest pain or palpitations"], ["echo", "Cardiac compression or MVP on echo / restrictive spirometry"], ["psych", "Significant body-image distress / avoids activities"], ["marfan", "Marfanoid features (tall, long arms, lens problems, joint laxity)"], ["prog", "Progressing during growth"]], (v, g) => {
        const h = v("haller"), a = v("age"), L = [];
        if (!n(h) || h < 0 || h > 20 || !n(a) || a < 0 || a > 90) return null;
        if (g("marfan")) L.push("Marfanoid features: echo (aortic root), ophthalmology, genetics; involve cardiology before any surgery.");
        if (g("carin")) {
          L.push(g("flex") && a < 19 ? "Carinatum, flexible, still growing: dynamic compression bracing first line (many hours/day for months)." : "Carinatum, rigid or growth complete: bracing less effective — surgical opinion (modified Ravitch) if significant distress.");
          return L;
        }
        if (h > 0) L.push("Haller index " + h + (h > 3.25 ? " — significant (> 3.25)." : " — below surgical threshold (≤ 3.25)."));
        const physio = g("symp") || g("echo");
        if ((h > 3.25 && (physio || g("psych") || g("prog"))) || g("echo")) L.push("Refer to paediatric/thoracic surgery: minimally invasive Nuss repair (ideal ~12–18 y; bars 2–3 years) or open Ravitch; plan cryoablation/epidural analgesia.");
        else L.push("Conservative: reassurance, posture and chest-expansion exercises, swimming; consider vacuum bell for mild–moderate; reassess through growth spurt.");
        if (physio && h === 0) L.push("Symptomatic: obtain CT/MRI Haller index, ECG, echo, spirometry ± CPET.");
        if (g("psych")) L.push("Address body image and mood — psychological support regardless of treatment.");
        return L;
      });
    },
    contactdermcalc(el, U) {
      build(el, U, "Contact dermatitis helper", [["wks", "Duration (weeks)", "e.g. 8"], ["wash", "Hand washes per day", "e.g. 20"]], [["wet", "Wet work / detergents / solvents at work"], ["atopy", "History of atopic eczema"], ["vesic", "Itchy vesicles, sharply at a contact site (jewellery, watch, shoes, cosmetics)"], ["delay", "Flares 1–3 days after a specific product"], ["dye", "Reaction after hair dye / black henna"], ["gloves", "Worse with rubber gloves"], ["face", "Face/eyelid swelling or widespread spread"], ["weekend", "Improves on holidays/weekends"], ["infect", "Crusting, pus or painful fissures"]], (v, g) => {
        const w = v("wks"), hw = v("wash"), L = [];
        if (!n(w) || w < 0 || w > 2000 || !n(hw) || hw < 0 || hw > 200) return null;
        const acd = ["vesic", "delay", "dye", "gloves"].filter(g).length, icd = (g("wet") ? 1 : 0) + (hw >= 20 ? 1 : 0) + (g("atopy") ? 1 : 0);
        L.push(acd >= 2 ? "Features favour ALLERGIC contact dermatitis — patch testing (European baseline + own products)." : icd >= 1 && acd === 0 ? "Features favour IRRITANT contact dermatitis (wet work/frequent washing" + (g("atopy") ? ", atopic skin" : "") + ")." : "Mixed/uncertain — consider patch testing if not improving with avoidance and skin care.");
        if (g("weekend")) L.push("Improvement away from work suggests occupational cause — occupational health referral, workplace adjustment.");
        if (hw >= 20) L.push(hw + " washes/day: use alcohol hand rub when hands are not visibly soiled, soap substitute, emollient after each wash.");
        if (g("gloves")) L.push("Rubber accelerator allergy likely: switch to accelerator-free nitrile/vinyl; cotton liners.");
        if (g("dye")) L.push("PPD (hair dye) allergy: avoid dyes and black henna; severe facial swelling needs urgent care.");
        if (g("face")) L.push("Facial swelling/spread: urgent review, potent/systemic steroid may be needed.");
        if (g("infect")) L.push("Secondary infection: swab, oral flucloxacillin/topical antiseptic.");
        L.push("Treat: potent topical steroid for hands 2–4 weeks (moderate for face/flexures), then taper or twice-weekly maintenance; frequent emollients; avoid the cause.");
        if (w >= 12) L.push("Chronic (≥ 3 months): dermatology — phototherapy, alitretinoin, delgocitinib or systemic therapy.");
        return L;
      });
    },
    molecalc(el, U) {
      build(el, U, "Weighted 7-point checklist", [["diam", "Largest diameter (mm)", "e.g. 8"], ["age", "Age (years)", "e.g. 45"]], [["size", "Change in size (major, 2)"], ["shape", "Irregular shape / border (major, 2)"], ["colour", "Irregular colour (major, 2)"], ["inflam", "Inflammation (minor, 1)"], ["ooze", "Oozing / bleeding (minor, 1)"], ["sens", "Change in sensation / itch (minor, 1)"], ["ugly", "Ugly duckling — looks different from other moles"], ["acral", "On palm, sole or nail (pigmented band)"], ["risk", "Previous melanoma / family history / > 100 moles"]], (v, g) => {
        const d = v("diam"), a = v("age"), L = [];
        if (!n(d) || d <= 0 || d > 300 || !n(a) || a < 0 || a > 115) return null;
        let s = ["size", "shape", "colour"].filter(g).length * 2 + ["inflam", "ooze", "sens"].filter(g).length + (d >= 7 ? 1 : 0);
        L.push("7-point score = " + s + (d >= 7 ? " (includes 1 for diameter ≥ 7 mm)" : "") + (s >= 3 ? " — ≥ 3: URGENT suspected cancer referral (2-week pathway)." : " — < 3."));
        if (s < 3 && (g("ugly") || g("acral"))) L.push((g("acral") ? "Acral/nail lesion" : "Ugly duckling sign") + ": refer despite low score (acral melanoma is commonest type in Asians; Hutchinson sign on nail fold).");
        if (s >= 3 || g("ugly") || g("acral")) L.push("Do NOT shave or partially remove — complete excision biopsy with 2 mm margin by experienced clinician; histology.");
        else L.push("Likely benign: reassure; photograph/measure and review in 8–12 weeks if any doubt; monthly self-examination.");
        if (g("risk")) L.push("High-risk patient: full skin examination, dermoscopy and photographic monitoring in dermatology.");
        L.push("Sun protection: shade, clothing, SPF 30+ broad-spectrum sunscreen, no sunbeds (high-altitude UV).");
        return L;
      });
    },
    csomcalc(el, U) {
      build(el, U, "CSOM management", [["wks", "Duration of ear discharge (weeks)", "e.g. 6"], ["age", "Age (years)", "e.g. 8"]], [["perf", "Perforation seen"], ["attic", "Attic/marginal perforation, foul scanty discharge or keratin (cholesteatoma)"], ["fail", "Persisting after 2 weeks of topical quinolone + cleaning"], ["hear", "Hearing difficulty / school problems"], ["facial", "Facial weakness"], ["vert", "Vertigo"], ["intra", "Severe headache, fever, vomiting, neck stiffness or drowsiness"], ["mast", "Post-auricular swelling/tenderness"]], (v, g) => {
        const w = v("wks"), a = v("age"), L = [];
        if (!n(w) || w < 0 || w > 2000 || !n(a) || a < 0 || a > 110) return null;
        if (g("intra") || g("facial") || g("vert") || g("mast")) { L.push("DANGER: possible complication (" + ["intra", "facial", "vert", "mast"].filter(g).map(k => ({ intra: "intracranial", facial: "facial palsy", vert: "labyrinthitis", mast: "mastoiditis" })[k]).join(", ") + ") — urgent ENT, CT temporal bone/brain, IV antibiotics (e.g. ceftriaxone + metronidazole)."); }
        L.push(w >= 2 && g("perf") ? "CSOM (discharge " + w + " weeks with perforation)." : w >= 2 ? "Chronic discharge — confirm perforation; exclude otitis externa." : "< 2 weeks: manage as acute otitis media with perforation/otorrhoea.");
        L.push("Aural toilet: dry mop with tissue wicks 3–4 times daily (teach carer) or microsuction, then ciprofloxacin/ofloxacin drops twice daily for 10–14 days; avoid aminoglycoside drops with a perforation; keep ear dry.");
        if (g("attic")) L.push("Unsafe ear (cholesteatoma suspected): ENT referral for CT and mastoid surgery.");
        if (g("fail")) L.push("Treatment failure: swab for culture (Pseudomonas/MRSA/fungi), ENT review; systemic antibiotics guided by culture.");
        if (g("hear") || a < 18) L.push("Audiometry; school seating/hearing support; tympanoplasty once dry.");
        return L;
      });
    }
  });
})();
