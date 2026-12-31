/* N-374 calculators: vhcalc, ccatcalc, fkcalc, ggcalc, necalc. Sources on each page (EyeWiki VH, RCOphth/IATS, MUTT, StatPearls/MSD gas gangrene, MSD NTIS). */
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
    vhcalc(el, U) {
      build(el, U, "Vitreous haemorrhage urgency", [["va", "Visual acuity (Snellen denominator at 6 m, e.g. 60 for 6/60)", "e.g. 60"], ["days", "Days since onset", "e.g. 2"]], [["dm", "Known proliferative diabetic retinopathy (or PDR in fellow eye)"], ["flash", "Flashes / new floaters before the bleed"], ["trauma", "Eye trauma"], ["noview", "Retina cannot be seen"], ["rd", "B-scan or exam shows retinal detachment"], ["child", "Child (< 16 years)"]], (v, g) => {
        const a = v("va"), d = v("days"), L = [];
        if (!n(a) || a < 5 || a > 600 || !n(d) || d < 0 || d > 3650) return null;
        L.push("Acuity 6/" + a + (a >= 60 ? " — severe loss." : "."));
        if (g("rd")) L.push("Retinal detachment: emergency vitreoretinal surgery.");
        if (g("child")) L.push("Child: consider trauma including abusive head trauma — examine fully, safeguarding.");
        if (g("trauma")) L.push("Trauma: exclude open globe and foreign body (no pressure on eye; CT if needed).");
        if (!g("dm") || g("flash")) L.push("Non-diabetic or flashes: assume retinal tear — same-day ophthalmology" + (g("noview") ? " with B-scan ultrasound." : " for dilated exam."));
        else L.push("Diabetic: urgent eye clinic (days) — laser when view allows, anti-VEGF bridge; vitrectomy if not clearing" + (d > 30 ? " (already " + d + " days — discuss vitrectomy)." : "."));
        L.push("Sleep head-up, avoid heavy exertion; control glucose and BP.");
        return L;
      });
    },
    ccatcalc(el, U) {
      build(el, U, "Infant cataract / red reflex", [["wks", "Baby's age (weeks)", "e.g. 6"]], [["abn", "Absent, white or asymmetric red reflex"], ["bil", "Both eyes affected"], ["dense", "Dense/central opacity (no fundus view)"], ["nyst", "Nystagmus or poor fixation"], ["fam", "Family history of childhood cataract"], ["sick", "Jaundice, poor feeding, vomiting"], ["dys", "Dysmorphic features, deafness or heart defect"]], (v, g) => {
        const w = v("wks"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        if (!g("abn")) { L.push("Normal red reflex: repeat at 6–8-week check" + (g("fam") ? "; family history — refer for formal eye exam." : ".")); return L; }
        L.push("Abnormal red reflex: urgent ophthalmology (within 1 week) — cataract or retinoblastoma.");
        if (g("dense")) {
          const lim = g("bil") ? 12 : 8;
          L.push((g("bil") ? "Bilateral" : "Unilateral") + " dense cataract at " + w + " weeks: " + (w <= lim ? "surgery should be done by about " + lim + " weeks." : "past the ideal window (~" + lim + " weeks) — operate as soon as possible; amblyopia risk higher."));
        }
        if (g("nyst")) L.push("Nystagmus suggests long-standing visual deprivation — very urgent.");
        if (g("bil")) L.push("Bilateral: TORCH serology, urine reducing substances/galactose screen, calcium, glucose" + (g("dys") ? ", karyotype/genetics." : "."));
        if (g("sick")) L.push("Jaundice/poor feeding: suspect galactosaemia — stop milk feeds, urgent metabolic tests.");
        L.push("After surgery: contact lens/glasses, patching, lifelong glaucoma checks.");
        return L;
      });
    },
    fkcalc(el, U) {
      build(el, U, "Corneal ulcer: fungal or bacterial?", [["size", "Ulcer size (mm)", "e.g. 3"], ["days", "Days of symptoms", "e.g. 7"]], [["plant", "Plant/vegetable or soil trauma"], ["feath", "Feathery edges or satellite lesions"], ["koh", "KOH/calcofluor shows hyphae"], ["yeast", "Yeast seen (Candida)"], ["ster", "Using steroid eye drops"], ["cl", "Contact lens wearer"], ["hyp", "Hypopyon"], ["perf", "Thinning or perforation"]], (v, g) => {
        const s = v("size"), d = v("days"), L = [];
        if (!n(s) || s < 0 || s > 15 || !n(d) || d < 0 || d > 365) return null;
        const f = [g("plant"), g("feath"), d >= 5].filter(Boolean).length;
        if (g("perf")) L.push("Thinning/perforation: emergency corneal surgeon (glue or therapeutic graft).");
        if (g("ster")) L.push("Stop steroid drops now.");
        if (g("koh") || g("yeast")) L.push(g("yeast") ? "Yeast (Candida): topical amphotericin or voriconazole; check eyelids, dry eye, diabetes." : "Filamentous fungus confirmed: natamycin 5% hourly day and night; add topical voriconazole only if worsening.");
        else if (f >= 2) L.push("Features suggest fungal keratitis: scrape for KOH and culture, start natamycin 5% while awaiting results.");
        else L.push("Bacterial more likely" + (g("cl") ? " (contact lens — cover Pseudomonas; consider Acanthamoeba)" : "") + ": scrape, culture, hourly fluoroquinolone.");
        if (s >= 6 || g("hyp")) L.push("Severe ulcer (" + s + " mm" + (g("hyp") ? ", hypopyon" : "") + "): admit, daily review.");
        L.push("Atropine 1% for pain; no patching; review daily initially.");
        return L;
      });
    },
    ggcalc(el, U) {
      build(el, U, "Gas gangrene suspicion", [["hr", "Heart rate (/min)", "e.g. 130"], ["sbp", "Systolic BP (mmHg)", "e.g. 90"], ["hrs", "Hours since injury/surgery", "e.g. 24"]], [["pain", "Pain out of proportion to wound"], ["crep", "Crepitus or gas on X-ray"], ["skin", "Bronze/purple skin, bullae, brown discharge"], ["dirty", "Deep contaminated wound, crush, open fracture or septic abortion"], ["conf", "Confusion"], ["nowound", "No wound (spontaneous)"], ["allergy", "Penicillin allergy"]], (v, g) => {
        const h = v("hr"), s = v("sbp"), t = v("hrs"), L = [];
        if (!n(h) || h < 20 || h > 250 || !n(s) || s < 30 || s > 260 || !n(t) || t < 0 || t > 2000) return null;
        const k = [g("pain"), g("crep"), g("skin"), g("dirty") || g("nowound")].filter(Boolean).length;
        const shock = s < 90 || h > 120 || g("conf");
        if (k >= 2) {
          L.push("High suspicion of clostridial myonecrosis (" + k + "/4 features): emergency surgery now — do not wait for imaging.");
          L.push(g("allergy") ? "Antibiotics: clindamycin 900 mg IV 8-hourly + metronidazole IV." : "Antibiotics: benzylpenicillin 2.4 g IV 4-hourly + clindamycin 900 mg IV 8-hourly.");
          L.push("Re-look surgery every 24 h; tetanus prophylaxis; hyperbaric oxygen only if no delay to surgery.");
          if (g("nowound")) L.push("Spontaneous: likely C. septicum — later colonoscopy, check for neutropenia.");
        } else L.push("Low–moderate suspicion: close observation, mark spreading edge, X-ray for gas, surgical review within hours.");
        if (shock) L.push("Shock/toxaemia (HR " + h + ", SBP " + s + "): resuscitate, ICU, lactate, haemolysis screen, creatinine.");
        return L;
      });
    },
    necalc(el, U) {
      build(el, U, "Thyroid tests during illness", [["tsh", "TSH (mU/L)", "e.g. 0.6"], ["ft4", "Free T4 (pmol/L)", "e.g. 9"], ["ft3", "Free T3 (pmol/L; 0 if not done)", "e.g. 2.5"]], [["ill", "Currently acutely/critically ill"], ["recov", "Recovering from illness in past 6 weeks"], ["drugs", "Steroids, dopamine, amiodarone or iodinated contrast"], ["pit", "Pituitary disease, headache/visual field loss, or low sodium with hypotension"], ["goitre", "Goitre or known thyroid disease"]], (v, g) => {
        const t = v("tsh"), f4 = v("ft4"), f3 = v("ft3"), L = [];
        if (!n(t) || t < 0 || t > 500 || !n(f4) || f4 < 1 || f4 > 150 || !n(f3) || f3 < 0 || f3 > 50) return null;
        if (t > 20) L.push("TSH " + t + " (> 20): true primary hypothyroidism likely — treat cautiously.");
        else if (t > 4.5 && g("recov")) L.push("TSH " + t + " during recovery: often transient — repeat in 4–6 weeks before treating.");
        else if (t > 4.5) L.push("TSH mildly raised " + t + ": repeat after recovery; check TPO antibodies.");
        if (f4 < 10 && t < 0.4 && (g("pit"))) L.push("Low T4 with low TSH and pituitary features: possible central hypothyroidism — check cortisol before any thyroxine; endocrinology.");
        else if ((f4 < 10 || (f3 > 0 && f3 < 3.1)) && t <= 20 && (g("ill") || g("recov"))) L.push("Pattern of non-thyroidal illness (low T3" + (f4 < 10 ? " and T4" : "") + "): treat the illness; no thyroid hormone.");
        else if ((f4 < 10 || (f3 > 0 && f3 < 3.1)) && t <= 4.5) L.push("Low thyroid hormones with normal/low TSH and no current illness: not typical NTIS — consider central hypothyroidism (cortisol, pituitary tests).");
        if (t < 0.1 && f4 > 22) L.push("Suppressed TSH with high T4: consider true hyperthyroidism or amiodarone/contrast effect.");
        if (g("drugs")) L.push("Drugs listed can lower TSH or alter T4/T3 — interpret with caution.");
        if (g("goitre")) L.push("Goitre/known thyroid disease: lower threshold to treat; specialist input.");
        L.push("Repeat TSH and free T4 4–6 weeks after recovery.");
        return L;
      });
    }
  });
})();
