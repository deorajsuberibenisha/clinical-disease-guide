/* N-324 calculators: pddcalc, cyclothcalc, seasadcalc, atpdcalc, selectscalc. Sources on each page (EPA chronic depression, MSD cyclothymia, AAFP SAD, ATPD meta-analyses, NICE epilepsies). */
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
    pddcalc(el, U) {
      build(el, U, "Persistent depressive disorder tool", [["years", "Duration of low mood (years)", "e.g. 3"], ["phq", "PHQ-9 score (0–27)", "e.g. 14"]], [["mde", "Currently meets major depression"], ["hypo", "Past hypomania/mania"], ["suic", "Suicidal thoughts with plan/intent"], ["prior", "Adequate SSRI trial already failed"], ["teen", "Under 18"]], (v, g) => {
        const y = v("years"), p = v("phq"), L = [];
        if (!n(y) || y < 0 || y > 80 || !n(p) || p < 0 || p > 27) return null;
        if (g("suic")) L.push("Suicide risk: same-day psychiatric assessment and safety plan.");
        if (g("hypo")) { L.push("Past hypomania/mania: bipolar spectrum — avoid antidepressant monotherapy; psychiatry."); return L; }
        const need = g("teen") ? 1 : 2;
        L.push(y >= need ? (g("mde") ? "Double depression (MDE on PDD)." : "Meets duration for persistent depressive disorder.") : "Duration < " + need + " years: not PDD — assess as depressive episode/adjustment.");
        if (g("teen")) L.push("Under 18: psychotherapy first; fluoxetine if needed.");
        else if (g("prior")) L.push("Failed SSRI: optimise/switch (another SSRI or venlafaxine) and add CBASP/IPT.");
        else L.push("SSRI (sertraline/escitalopram/fluoxetine)" + (p >= 15 ? " plus psychotherapy (CBASP/IPT)." : "; offer psychotherapy."));
        L.push("Check TSH, alcohol; continue treatment long-term after remission.");
        return L;
      });
    },
    cyclothcalc(el, U) {
      build(el, U, "Cyclothymia tool", [["years", "Duration of mood swings (years)", "e.g. 3"], ["pct", "% of days with symptoms", "e.g. 60"]], [["fullhypo", "Ever met full hypomania/mania"], ["fullmde", "Ever met major depression"], ["impair", "Significant functional impairment"], ["ssri", "Currently on antidepressant alone"], ["preg", "Woman who could become pregnant"], ["subs", "Substance use"]], (v, g) => {
        const y = v("years"), pc = v("pct"), L = [];
        if (!n(y) || y < 0 || y > 80 || !n(pc) || pc < 0 || pc > 100) return null;
        if (g("fullhypo") || g("fullmde")) L.push("Full episodes present: not cyclothymia — assess for bipolar I/II or MDD.");
        else if (y >= 2 && pc > 50) L.push("Pattern consistent with cyclothymic disorder.");
        else L.push("Criteria not met (needs ≥ 2 years, symptoms > half the time): keep mood chart.");
        L.push("Psychoeducation, mood chart, regular sleep, psychotherapy.");
        if (g("ssri")) L.push("Antidepressant alone: risk of hypomania/rapid cycling — review; add stabiliser or taper.");
        if (g("impair")) L.push("Impairment: low-dose " + (g("preg") ? "lamotrigine (avoid valproate)." : "lamotrigine, valproate or quetiapine."));
        if (g("subs")) L.push("Treat substance use; it destabilises mood.");
        return L;
      });
    },
    seasadcalc(el, U) {
      build(el, U, "Seasonal depression tool", [["winters", "Consecutive winters with episodes", "e.g. 2"], ["phq", "PHQ-9 score (0–27)", "e.g. 12"]], [["remit", "Full remission in spring/summer"], ["bip", "Bipolar disorder / past hypomania"], ["eye", "Retinal disease or photosensitising drug"], ["prefer", "Prefers to avoid medication"], ["recur", "≥ 3 previous winter episodes"]], (v, g) => {
        const w = v("winters"), p = v("phq"), L = [];
        if (!n(w) || w < 0 || w > 80 || !n(p) || p < 0 || p > 27) return null;
        L.push(w >= 2 && g("remit") ? "Seasonal pattern confirmed (≥ 2 winters with remission)." : "Seasonal pattern not established: treat as depression; keep monitoring seasons.");
        if (g("bip")) L.push("Bipolar: light therapy/antidepressants only with mood stabiliser — psychiatry.");
        if (g("eye")) L.push("Eye disease/photosensitiser: ophthalmology review before light therapy.");
        if (!g("bip")) L.push(g("prefer") || p < 15 ? "Morning bright light 10,000 lux ~30 min after waking, all winter; or CBT." : "SSRI or bright light; CBT; combine if severe.");
        if (g("recur")) L.push("Recurrent: bupropion XL from early autumn to prevent recurrence.");
        return L;
      });
    },
    atpdcalc(el, U) {
      build(el, U, "Acute psychosis tool", [["days", "Days from first symptom to full psychosis", "e.g. 5"], ["weeks", "Weeks of illness so far", "e.g. 2"], ["age", "Age (years)", "e.g. 28"]], [["organic", "Fever, confusion, seizures or focal signs"], ["drugs", "Recent drug/steroid use"], ["post", "Within 6 weeks postpartum"], ["schiz", "Prominent schizophrenic symptoms"], ["risk", "Risk to self/others"]], (v, g) => {
        const d = v("days"), w = v("weeks"), a = v("age"), L = [];
        if (!n(d) || d < 0 || d > 365 || !n(w) || w < 0 || w > 520 || !n(a) || a < 5 || a > 110) return null;
        if (g("risk")) L.push("Risk: supervision, safe environment; lorazepam for agitation.");
        if (g("organic") || a >= 60) L.push("Organic cause likely/possible: delirium workup (bloods, CT/MRI, LP, EEG).");
        if (g("drugs")) L.push("Substance/steroid-induced psychosis: drug screen, stop agent if possible.");
        if (g("post")) L.push("Postpartum: psychiatric emergency — mother-baby unit pathway.");
        if (d <= 14 && w <= 13 && !g("organic")) L.push("Fits acute and transient psychosis" + (g("schiz") ? " (schizophreniform features → higher transition risk)." : "."));
        else if (w > 13) L.push("Illness > 3 months: revise diagnosis (schizophrenia spectrum).");
        else L.push("Gradual onset: consider first-episode schizophrenia/other psychosis.");
        L.push("Low-dose antipsychotic (olanzapine/risperidone); continue months after remission then taper; follow 12 months.");
        return L;
      });
    },
    selectscalc(el, U) {
      build(el, U, "SeLECTS tool", [["age", "Age (years)", "e.g. 7"], ["sz", "Seizures in last 6 months", "e.g. 2"], ["free", "Months seizure-free (if on treatment)", "e.g. 0"]], [["noct", "Seizures mainly from sleep/on waking"], ["face", "Hemifacial/oropharyngeal with speech arrest"], ["eeg", "Centrotemporal spikes on EEG"], ["atyp", "Cognitive regression/daytime clusters"], ["onrx", "Currently on antiseizure drug"]], (v, g) => {
        const a = v("age"), s = v("sz"), f = v("free"), L = [];
        if (!n(a) || a < 0 || a > 25 || !n(s) || s < 0 || s > 500 || !n(f) || f < 0 || f > 240) return null;
        if (g("atyp")) { L.push("Atypical features: urgent paediatric neurology, sleep EEG for ESES, MRI; avoid carbamazepine."); return L; }
        const typ = a >= 3 && a <= 14 && g("noct") && g("face");
        L.push(typ && g("eeg") ? "Typical SeLECTS." : typ ? "Clinically typical: arrange sleep EEG." : "Not typical: consider other focal epilepsy; MRI.");
        if (g("onrx")) L.push(f >= 18 ? "Seizure-free ≥ 18 months: plan weaning." : "Continue treatment; review at 18–24 months seizure-free.");
        else L.push(s >= 4 ? "Frequent seizures: offer levetiracetam, lamotrigine or sulthiame." : "Infrequent seizures: no drug usually needed; safety advice and rescue plan.");
        if (a >= 14) L.push("Remission expected by ~16 years.");
        return L;
      });
    }
  });
})();
