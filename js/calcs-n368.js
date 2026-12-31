/* N-368 calculators: ccmvcalc, nhsvcalc, niocalc, csyncalc, chtnpcalc. Sources on each page (CPS/2024 consensus cCMV, NEJM neonatal HSV, RRN 2018 bowel obstruction, AAFP craniosynostosis, CHAP trial). */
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
    ccmvcalc(el, U) {
      build(el, U, "Congenital CMV: test and treat", [["age", "Baby's age (days)", "e.g. 5"]], [["hear", "Failed newborn hearing screen"], ["sga", "Small for gestational age or microcephaly"], ["pet", "Petechiae, jaundice or hepatosplenomegaly"], ["pos", "Urine/saliva CMV PCR positive"], ["cns", "CNS involvement (abnormal cranial scan, chorioretinitis, seizures)"], ["mild", "Only one mild, transient sign"]], (v, g) => {
        const d = v("age"), L = [];
        if (!n(d) || d < 0 || d > 3650) return null;
        const sus = g("hear") || g("sga") || g("pet") || g("cns");
        if (!g("pos")) {
          if (!sus) return ["No signs entered: routine care. Test only if a sign appears."];
          L.push(d <= 21 ? "Test now: urine (or saliva, confirm with urine) CMV PCR — day " + d + " of 21." : "Day " + d + ": beyond 21 days a positive may be postnatal — test newborn dried blood spot for CMV.");
          return L;
        }
        L.push("cCMV confirmed" + (d > 21 ? " (if sample taken after 21 days, congenital origin uncertain unless DBS positive)" : "") + ": FBC, LFT, cranial ultrasound, eye exam, diagnostic hearing test.");
        const sev = g("cns") || [g("hear"), g("sga"), g("pet")].filter(Boolean).length >= 2;
        if (sev && !g("mild")) L.push(d <= 30 ? "Moderate–severe: valganciclovir 16 mg/kg orally twice daily for 6 months (specialist); neutrophils weekly × 6 weeks then monthly." : "Moderate–severe but over 1 month: treatment benefit uncertain — specialist decision.");
        else if (g("hear")) L.push("Isolated hearing loss: treatment evidence weak — discuss with specialist.");
        else L.push("Asymptomatic/mild: no routine antiviral; hearing follow-up.");
        L.push("Hearing every 3–6 months to age 3, then yearly to age 6.");
        return L;
      });
    },
    nhsvcalc(el, U) {
      build(el, U, "Neonatal HSV: action and duration", [["age", "Baby's age (days)", "e.g. 9"]], [["ves", "Vesicles, eye or mouth lesions"], ["seiz", "Seizures, lethargy or bulging fontanelle"], ["alt", "ALT raised / liver failure / DIC"], ["sick", "Sepsis-like illness not improving on antibiotics"], ["csf", "CSF HSV PCR positive or abnormal CSF"], ["mat", "Mother with genital lesions at delivery"]], (v, g) => {
        const d = v("age"), L = [];
        if (!n(d) || d < 0 || d > 90) return null;
        const sus = g("ves") || g("seiz") || g("alt") || g("sick") || g("csf");
        if (!sus) return [g("mat") ? "Exposed baby: surface swabs and blood HSV PCR at ~24 h; empirical acyclovir if maternal primary infection; review urgently if unwell." : "No features of HSV entered: routine care."];
        L.push("Suspected neonatal HSV" + (d >= 5 && d <= 21 ? " (typical age " + d + " days)" : "") + ": swabs, blood and CSF HSV PCR, ALT; start IV acyclovir 20 mg/kg every 8 h now.");
        if (g("csf") || g("seiz")) L.push("CNS disease: ≥ 21 days IV, repeat CSF PCR before stopping; MRI/EEG.");
        else if (g("alt") || g("sick")) L.push("Disseminated: ≥ 21 days IV; ICU support for shock/DIC.");
        else L.push("SEM only (if CSF and blood negative): 14 days IV.");
        L.push("Then oral acyclovir 300 mg/m² three times daily for 6 months; neutrophils at 2 and 4 weeks, then monthly.");
        if (g("ves")) L.push("Eye involvement: ophthalmology and topical antiviral.");
        return L;
      });
    },
    niocalc(el, U) {
      build(el, U, "Newborn bowel obstruction urgency", [["age", "Age (hours)", "e.g. 30"]], [["bil", "Bilious (green) vomiting"], ["shock", "Shock, poor perfusion"], ["blood", "Blood per rectum"], ["dist", "Abdominal distension"], ["mec", "No meconium passed"], ["dbub", "X-ray double bubble"], ["down", "Down syndrome features"]], (v, g) => {
        const h = v("age"), L = [];
        if (!n(h) || h < 0 || h > 2000) return null;
        if (!g("bil") && !g("dist") && !g("mec")) return ["No obstruction features entered: feed and observe; non-bilious projectile vomiting at 2–8 weeks suggests pyloric stenosis."];
        L.push("Stop feeds, NG/OG tube on free drainage, IV fluids (replace aspirates with 0.9% saline + KCl), keep warm, check glucose.");
        if (g("shock") || g("blood")) L.push("Possible midgut volvulus/ischaemia: resuscitate, antibiotics, EMERGENCY surgical call — theatre without delay.");
        else if (g("bil")) L.push("Bilious vomiting: urgent neonatal surgical review and upper GI contrast today to exclude malrotation.");
        if (g("dbub")) L.push("Double bubble: duodenal atresia likely (if no distal gas) — surgery after stabilisation" + (g("down") ? "; echo for heart defect." : "."));
        if (g("mec") && h >= 48) L.push("No meconium by " + h + " h: Hirschsprung or meconium ileus — contrast enema, rectal biopsy, sweat test/CF genetics.");
        else if (g("mec")) L.push("No meconium yet at " + h + " h: reassess at 48 h.");
        return L;
      });
    },
    csyncalc(el, U) {
      build(el, U, "Head shape: synostosis or positional?", [["age", "Age (months)", "e.g. 4"]], [["long", "Long, narrow head (scaphocephaly)"], ["tri", "Triangular forehead, close-set eyes"], ["brow", "Flat forehead with raised eyebrow one side"], ["earback", "Flat back of head, ear pulled back (trapezoid)"], ["earfwd", "Flat back of head, ear pushed forward (parallelogram)"], ["ridge", "Palpable bony ridge along a suture"], ["icp", "Vomiting, irritability, papilloedema or delay"]], (v, g) => {
        const m = v("age"), L = [];
        if (!n(m) || m < 0 || m > 216) return null;
        const t = g("long") ? "sagittal" : g("tri") ? "metopic" : g("brow") ? "unicoronal" : g("earback") ? "lambdoid" : "";
        if (g("icp")) L.push("Possible raised intracranial pressure: urgent fundoscopy and neurosurgical review.");
        if (t || g("ridge")) { L.push("Pattern suggests " + (t || "suture") + " craniosynostosis: refer to a craniofacial team" + (m <= 12 ? " now (best surgical window in first year; age " + m + " months)." : "; over 12 months — surgery depends on shape and ICP.")); L.push("CT with 3D reconstruction if diagnosis uncertain or for surgical planning."); }
        else if (g("earfwd")) L.push("Positional plagiocephaly: tummy time, alternate head position, treat torticollis; helmet only for severe cases at 4–6 months.");
        else L.push("No typical pattern entered: measure head circumference, view from above, review in 4–6 weeks.");
        return L;
      });
    },
    chtnpcalc(el, U) {
      build(el, U, "Chronic hypertension in pregnancy", [["sbp", "Systolic BP (mmHg)", "e.g. 148"], ["dbp", "Diastolic BP (mmHg)", "e.g. 94"], ["ga", "Gestation (weeks)", "e.g. 14"]], [["acei", "Taking ACE inhibitor, ARB or diuretic"], ["prot", "New proteinuria"], ["sym", "Headache, visual change or RUQ pain"], ["asth", "Asthma"], ["asp", "Already on aspirin"]], (v, g) => {
        const s = v("sbp"), d = v("dbp"), w = v("ga"), L = [];
        if (!n(s) || s < 60 || s > 300 || !n(d) || d < 30 || d > 200 || d >= s || !n(w) || w < 0 || w > 44) return null;
        if (g("acei")) L.push("Stop ACE inhibitor/ARB/diuretic now; switch to " + (g("asth") ? "nifedipine (avoid labetalol in asthma)" : "labetalol or nifedipine") + ".");
        if (s >= 160 || d >= 110) L.push("Severe BP " + s + "/" + d + ": treat within 15–60 min (oral nifedipine, labetalol or IV hydralazine) and assess for pre-eclampsia.");
        else if (s >= 140 || d >= 90) L.push("BP " + s + "/" + d + " above target: start or increase " + (g("asth") ? "nifedipine" : "labetalol/nifedipine") + "; target < 140/90.");
        else L.push("BP " + s + "/" + d + " at target" + (d < 80 ? " — diastolic below 80: consider reducing treatment." : "."));
        if (!g("asp") && w < 36) L.push(w >= 12 ? "Start aspirin 75–150 mg nightly until 36 weeks." : "Plan aspirin 75–150 mg nightly from 12 weeks.");
        if (w >= 20 && (g("prot") || g("sym"))) L.push("Possible superimposed pre-eclampsia: admit, labs (FBC, LFT, creatinine), fetal assessment.");
        if (w >= 28) L.push("Fetal growth scans every 4 weeks; plan birth 37–39 weeks if well controlled.");
        return L;
      });
    }
  });
})();
