/* N-305 calculators: oddcalc, cbscalc, cvicalc, lhoncalc, cicalc. Sources on each page (ODDS 2018, CBS reviews, NIH CVI 2024, LHON consensus 2017, CITT). */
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
    oddcalc(el, U) {
      build(el, U, "ODD tool", [["age", "Age (years)", "e.g. 12"]], [["elev", "Elevated/blurred disc margins"], ["octpos", "EDI-OCT/B-scan shows drusen"], ["headache", "New/worsening headache"], ["tvo", "Transient visual obscurations/pulsatile tinnitus"], ["cn6", "Diplopia/CN VI palsy"], ["field", "Visual field defect"], ["sudden", "Sudden vision loss"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 110) return null;
        const icp = g("headache") || g("tvo") || g("cn6");
        if (icp) L.push("Red flags for raised ICP: urgent MRI/MRV ± lumbar puncture even if drusen suspected.");
        if (g("octpos")) L.push("Optic disc drusen confirmed" + (icp ? " — but drusen can coexist with papilloedema." : "."));
        else if (g("elev")) L.push("Elevated disc: EDI-OCT (or B-scan/autofluorescence) to look for drusen.");
        if (g("field")) L.push("Field defect: baseline + serial perimetry; specialist review" + (a >= 18 ? " (common in adults)." : "."));
        if (g("sudden")) L.push("Sudden loss: consider NAION, vascular occlusion, CNV — same-day eye review.");
        if (!icp && g("octpos")) L.push("Follow-up perimetry/OCT every 1–2 years; no treatment usually needed.");
        if (!L.length) L.push("Examine discs; no features entered.");
        return L;
      });
    },
    cbscalc(el, U) {
      build(el, U, "CBS check tool", [["va", "Best-eye visual acuity (Snellen denominator, e.g. 60 for 6/60)", "e.g. 36"]], [["hall", "Visual hallucinations"], ["insight", "Knows images are not real"], ["other", "Auditory/other sensory hallucinations"], ["confus", "Confusion/fluctuating attention"], ["cog", "Cognitive decline"], ["park", "Parkinsonism"], ["distress", "Significant distress"]], (v, g) => {
        const va = v("va"), L = [];
        if (!n(va) || va < 5 || va > 600) return null;
        if (!g("hall")) { L.push("No hallucinations reported — ask routinely in sight loss" + (va >= 18 ? " (acuity 6/" + va + ")." : ".")); return L; }
        const red = g("other") || g("confus") || g("cog") || g("park") || !g("insight");
        if (!red) L.push("Consistent with Charles Bonnet syndrome (sight loss, insight, visual only). Explain and reassure; optimise vision; coping strategies.");
        else {
          L.push("Atypical features — not typical CBS:");
          if (g("confus")) L.push("• Delirium screen (infection, drugs, metabolic).");
          if (g("cog") || g("park")) L.push("• Assess for dementia (Lewy body if parkinsonism).");
          if (g("other") || !g("insight")) L.push("• Consider psychosis, drug effects; psychiatry.");
        }
        if (va < 12) L.push("Acuity 6/" + va + ": hallucinations less likely due to sight loss — look for other causes.");
        if (g("distress")) L.push("Distress: support, low-vision services; medication only if severe (specialist).");
        return L;
      });
    },
    cvicalc(el, U) {
      build(el, U, "CVI screening tool", [["age", "Age (years)", "e.g. 5"]], [["risk", "Neurological risk (preterm, CP, HIE, hydrocephalus, meningitis)"], ["eyes", "Eye exam normal or doesn't explain vision"], ["variable", "Vision variable (tired, unfamiliar places)"], ["clutter", "Difficulty in clutter/crowded scenes"], ["faces", "Poor face recognition"], ["lower", "Trips on steps/lower field problems"], ["light", "Light gazing / looks away when reaching"], ["mri", "MRI shows posterior/periventricular injury"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 25) return null;
        const hist = ["variable", "clutter", "faces", "lower", "light"].filter(k => g(k)).length;
        const el3 = [g("risk") || g("mri"), g("eyes"), hist >= 2].filter(Boolean).length;
        L.push("Elements positive: " + el3 + "/3 (neurological basis, ocular cause excluded, functional history " + hist + "/5).");
        if (el3 >= 2) L.push("CVI likely — refer for specialist CVI assessment; classroom/home adaptations now (declutter, high contrast, extra time).");
        else if (el3 === 1) L.push("Possible CVI — full eye exam and structured history.");
        else L.push("CVI unlikely on entered features.");
        L.push("Always refract and treat strabismus/refractive error.");
        return L;
      });
    },
    lhoncalc(el, U) {
      build(el, U, "LHON tool", [["age", "Age (years)", "e.g. 22"], ["months", "Months since first-eye vision loss", "e.g. 3"]], [["painless", "Painless central vision loss"], ["second", "Second eye affected"], ["maternal", "Maternal-line relatives with vision loss"], ["variant", "Primary mtDNA variant confirmed"], ["smoke", "Smokes / heavy alcohol"], ["neuro", "Other neurological symptoms"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(m) || m < 0 || m > 600) return null;
        if (g("variant")) L.push("LHON confirmed.");
        else if (g("painless") && (g("second") || g("maternal"))) L.push("LHON suspected: mtDNA testing (m.11778, m.3460, m.14484); MRI to exclude other causes.");
        else L.push("Consider optic neuritis, compressive, toxic causes; MRI.");
        if (g("variant") || (g("painless") && g("second")))
          L.push(m <= 12 ? "Within 1 year (" + m + " months): idebenone (specialist) as early as possible." : "Beyond 1 year: idebenone benefit uncertain — rehabilitation focus.");
        if (g("smoke")) L.push("Stop smoking; moderate alcohol, avoid binges.");
        if (g("neuro")) L.push("LHON-plus/MS-like illness: neurology, MRI.");
        L.push("Genetic counselling (maternal transmission); ECG; low-vision services.");
        return L;
      });
    },
    cicalc(el, U) {
      build(el, U, "CI tool", [["npc", "Near point of convergence (cm)", "e.g. 9"], ["nearx", "Near exophoria (prism dioptres)", "e.g. 8"], ["distx", "Distance exophoria (prism dioptres)", "e.g. 2"], ["ciss", "CISS score (0–60)", "e.g. 20"]], [["refr", "Refractive error corrected"], ["conc", "Recent concussion"], ["neuro", "Ptosis, pupil change or other neuro signs"]], (v, g) => {
        const p = v("npc"), nx = v("nearx"), dx = v("distx"), c = v("ciss"), L = [];
        if (![p, nx, dx, c].every(n) || p < 0 || p > 50 || nx < -40 || nx > 60 || dx < -40 || dx > 60 || c < 0 || c > 60) return null;
        if (g("neuro")) { L.push("Neurological signs: urgent assessment (CN III palsy, myasthenia)."); return L; }
        const signs = [p > 6, nx - dx >= 4].filter(Boolean).length;
        L.push("NPC " + p + " cm" + (p > 6 ? " (receded)" : "") + "; near exophoria exceeds distance by " + (nx - dx) + " PD.");
        if (signs === 2 && c >= 16) L.push("Symptomatic convergence insufficiency (CISS " + c + ").");
        else if (signs >= 1) L.push("CI signs present" + (c >= 16 ? "" : "; symptoms mild (CISS " + c + ")") + ".");
        else L.push("CI unlikely.");
        if (!g("refr")) L.push("Correct refractive error first.");
        if (signs >= 1 && c >= 16) L.push("Office-based vergence/accommodative therapy 12–16 weeks (~75% success); base-in prism no better than placebo.");
        if (g("conc")) L.push("Post-concussion CI: include in recovery plan.");
        return L;
      });
    }
  });
})();
