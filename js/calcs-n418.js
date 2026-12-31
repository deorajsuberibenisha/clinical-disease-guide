/* N-418 calculators: kfscalc, sprcalc, amccalc, nlecalc, jxgcalc */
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
    kfscalc(el, U) {
      build(el, U, "Klippel–Feil syndrome", [["lev", "Number of fused cervical levels", "e.g. 2"], ["top", "Highest fused level (C number, 1–7)", "e.g. 3"]], [["inst", "Instability on flexion–extension"], ["neuro", "Neurological symptoms/signs"], ["chiari", "Chiari/stenosis on MRI"], ["renal", "Renal screen not done"], ["hear", "Hearing not tested"]], (v, g) => {
        const l = v("lev"), t = v("top"), L = [];
        if (!n(l) || l < 1 || l > 7 || l !== Math.round(l) || !n(t) || t < 1 || t > 7 || t !== Math.round(t)) return null;
        if (g("neuro")) L.push("Neurological signs: urgent MRI and spinal surgery referral.");
        if (g("inst")) L.push("Instability: spinal surgery review; avoid contact sports.");
        else if (t <= 3) L.push("Upper cervical fusion (C" + t + "): advise against contact/collision sports (thresholds vary — MDT).");
        else L.push(l >= 3 ? "Multiple-level fusion: limit collision sports; periodic review." : "Single low fusion without instability: most activities allowed.");
        if (g("chiari")) L.push("Chiari/stenosis: neurosurgery opinion.");
        if (g("renal")) L.push("Arrange renal ultrasound.");
        if (g("hear")) L.push("Arrange audiology.");
        L.push("Warn anaesthetists: possible difficult intubation.");
        return L;
      });
    },
    sprcalc(el, U) {
      build(el, U, "Sprengel deformity", [["age", "Age (years)", "e.g. 5"], ["cav", "Cavendish grade (1–4)", "e.g. 3"]], [["func", "Abduction markedly limited"], ["omo", "Omovertebral bone on imaging"], ["kf", "Klippel–Feil/cervical anomaly"], ["scol", "Scoliosis"]], (v, g) => {
        const a = v("age"), c = v("cav"), L = [];
        if (!n(a) || a < 0 || a > 60 || !n(c) || c < 1 || c > 4 || c !== Math.round(c)) return null;
        const sx = c >= 3 || g("func");
        if (!sx) L.push("Cavendish " + c + " without functional limit: observe, physiotherapy.");
        else if (a < 3) L.push("Surgery candidate: physiotherapy now; plan surgery around age 3–8.");
        else if (a <= 8) L.push("Surgery candidate in ideal window: Woodward or Green procedure.");
        else L.push("Older child: limited correction; consider superior angle excision ± clavicle osteotomy (plexus protection).");
        if (g("omo")) L.push("Excise omovertebral bone at surgery.");
        if (g("kf")) L.push("Assess cervical stability (flexion–extension).");
        if (g("scol")) L.push("Spine review/monitoring.");
        L.push("Renal ultrasound if not done.");
        return L;
      });
    },
    amccalc(el, U) {
      build(el, U, "Arthrogryposis", [["areas", "Number of body areas with contractures", "e.g. 4"], ["wk", "Age (weeks)", "e.g. 2"]], [["cns", "Abnormal neurology/encephalopathy"], ["dys", "Dysmorphic features"], ["symm", "Symmetric limbs, internally rotated shoulders, extended elbows"], ["distal", "Mainly hands and feet"], ["club", "Clubfeet"], ["resp", "Respiratory/feeding difficulty"]], (v, g) => {
        const ar = v("areas"), w = v("wk"), L = [];
        if (!n(ar) || ar < 1 || ar > 10 || !n(w) || w < 0 || w > 520) return null;
        if (ar < 2) { L.push("Single area: not AMC — treat isolated contracture (e.g. clubfoot)."); return L; }
        if (g("cns")) L.push("Neurogenic/syndromic AMC likely: MRI brain/spine, genetics; guarded prognosis.");
        else if (g("dys")) L.push("Syndromic AMC: genetics (microarray/exome).");
        else if (g("symm")) L.push("Pattern fits amyoplasia: normal cognition expected.");
        else if (g("distal")) L.push("Distal arthrogryposis: family history, genetics.");
        if (g("resp")) L.push("Respiratory/feeding support; airway assessment.");
        L.push(w <= 12 ? "Start physiotherapy and serial casting now (best early)." : "Physiotherapy, orthoses; surgical release for fixed deformity.");
        if (g("club")) L.push("Clubfeet: Ponseti casting ± tenotomy; expect recurrence.");
        return L;
      });
    },
    nlecalc(el, U) {
      build(el, U, "Neonatal lupus / anti-Ro pregnancy", [["ga", "Gestation (weeks)", "e.g. 20"], ["fhr", "Fetal heart rate (bpm)", "e.g. 140"]], [["prior", "Previous affected child"], ["hcq", "On hydroxychloroquine"], ["avb2", "Second-degree block on echo"], ["avb3", "Complete block on echo"], ["hydrops", "Hydrops/cardiomyopathy"]], (v, g) => {
        const ga = v("ga"), f = v("fhr"), L = [];
        if (!n(ga) || ga < 4 || ga > 42 || !n(f) || f < 30 || f > 220) return null;
        if (!g("hcq")) L.push("Start hydroxychloroquine (ideally before 10 weeks).");
        if (g("avb3") || f < 70) L.push("Complete block likely" + (f < 55 ? " (HR " + f + " < 55: high risk)" : "") + ": fetal medicine/cardiology, plan delivery and neonatal pacing.");
        else if (g("avb2")) L.push("Second-degree block: urgent specialist — consider dexamethasone; close echo.");
        else if (f < 110) L.push("Fetal bradycardia: urgent fetal echo.");
        if (g("hydrops")) L.push("Hydrops/cardiomyopathy: poor prognosis — tertiary care.");
        if (ga >= 16 && ga <= 26) L.push("In risk window: fetal echo " + (g("prior") ? "weekly" : "weekly or every 2 weeks") + ".");
        else if (ga < 16) L.push("Start fetal echo surveillance at 16 weeks.");
        L.push("ECG every exposed newborn.");
        return L;
      });
    },
    jxgcalc(el, U) {
      build(el, U, "Juvenile xanthogranuloma", [["age", "Age (months)", "e.g. 8"], ["num", "Number of lesions", "e.g. 1"]], [["cal", "≥ 6 café-au-lait macules/NF1"], ["eye", "Red eye/hyphaema/heterochromia"], ["sys", "Systemic symptoms/organomegaly"], ["darier", "Lesion urticates when rubbed"]], (v, g) => {
        const a = v("age"), k = v("num"), L = [];
        if (!n(a) || a < 0 || a > 240 || !n(k) || k < 1 || k > 500 || k !== Math.round(k)) return null;
        if (g("darier")) { L.push("Darier sign: consider mastocytoma rather than JXG."); return L; }
        if (g("eye")) L.push("Urgent ophthalmology: iris JXG (steroids, IOP control).");
        else if (k > 1 && a < 24) L.push("Multiple lesions under 2 years: eye examination recommended.");
        if (g("cal")) L.push("NF1 + JXG: higher JMML risk — FBC and clinical review.");
        if (g("sys")) L.push("Systemic JXG possible: imaging, oncology.");
        L.push("Skin lesions usually regress over years: reassure, observe.");
        return L;
      });
    }
  });
})();
