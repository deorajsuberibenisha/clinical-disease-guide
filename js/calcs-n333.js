/* N-333 calculators: arachcalc, sbmacalc, plscalc, llpcalc, mscalc. Sources on each page (arachnoiditis reviews, Kennedy disease reviews, PLS 2020 consensus, late-onset psychosis consensus, myeloid sarcoma reviews). */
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
    arachcalc(el, U) {
      build(el, U, "Arachnoiditis tool", [["pain", "Pain score (0–10)", "e.g. 7"], ["ops", "Number of previous spinal operations", "e.g. 2"]], [["intrathecal", "Myelogram / intrathecal or epidural injection"], ["mening", "Previous meningitis (incl. TB) or SAH"], ["burning", "Constant burning leg pain/paraesthesia"], ["mri", "MRI: clumped roots / empty sac"], ["sphincter", "New bladder/bowel loss or saddle anaesthesia"]], (v, g) => {
        const p = v("pain"), o = v("ops"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(o) || o < 0 || o > 20) return null;
        if (g("sphincter")) L.push("New sphincter loss/saddle anaesthesia: emergency MRI — cauda equina pathway.");
        const risk = (o > 0 ? 1 : 0) + (g("intrathecal") ? 1 : 0) + (g("mening") ? 1 : 0);
        if (g("mri")) L.push("MRI features of adhesive arachnoiditis: multidisciplinary pain programme; avoid further spinal surgery and intrathecal procedures.");
        else if (risk && g("burning")) L.push(risk + " risk exposure(s) with burning pain: MRI lumbar spine with contrast.");
        else L.push("Arachnoiditis less likely: assess for disc, stenosis or other causes.");
        if (p >= 7) L.push("Severe pain: neuropathic agents (gabapentinoid/TCA), physiotherapy, psychology; consider pain clinic (e.g. neuromodulation).");
        return L;
      });
    },
    sbmacalc(el, U) {
      build(el, U, "Kennedy disease tool", [["age", "Age at onset (years)", "e.g. 42"], ["ck", "CK (U/L)", "e.g. 800"]], [["male", "Male"], ["lmn", "LMN weakness/wasting, no UMN signs"], ["fasc", "Perioral/tongue fasciculations"], ["gyn", "Gynaecomastia / testicular atrophy"], ["sens", "Reduced sensory potentials on NCS"], ["family", "Affected maternal male relative"]], (v, g) => {
        const a = v("age"), ck = v("ck"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(ck) || ck < 0 || ck > 100000) return null;
        const pts = [g("male"), g("lmn"), g("fasc"), g("gyn"), g("sens"), g("family"), ck > 200].filter(Boolean).length;
        L.push(pts >= 5 ? "Strong SBMA pattern (" + pts + "/7): androgen receptor CAG repeat test; genetic counselling." : pts >= 3 ? "Possible SBMA (" + pts + "/7): consider AR gene testing alongside ALS/myopathy workup." : "SBMA unlikely (" + pts + "/7).");
        if (!g("male")) L.push("Women are usually asymptomatic carriers.");
        L.push("Avoid testosterone; screen glucose, lipids, liver; SLT if bulbar.");
        return L;
      });
    },
    plscalc(el, U) {
      build(el, U, "PLS consensus criteria tool (2020)", [["age", "Age (years)", "e.g. 55"], ["yrs", "Years of progressive UMN symptoms", "e.g. 3"], ["regions", "Regions with UMN signs (0–3: legs, arms, bulbar)", "e.g. 2"]], [["sensory", "Unexplained sensory symptoms"], ["lmn", "Active LMN degeneration on EMG"], ["mimic", "Mimic found (myelopathy, MS, B12/copper, HTLV, HSP)"]], (v, g) => {
        const a = v("age"), y = v("yrs"), r = v("regions"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(y) || y < 0 || y > 60 || !n(r) || r < 0 || r > 3) return null;
        if (g("mimic")) { L.push("Mimic found: treat that cause; not PLS."); return L; }
        if (g("lmn")) { L.push("Active LMN degeneration: consider UMN-predominant ALS — neuromuscular specialist."); return L; }
        const ok = a >= 25 && y >= 2 && r >= 2 && !g("sensory");
        L.push(ok ? "Meets 2020 consensus criteria for PLS." : "Does not yet meet criteria" + (y < 2 ? " (< 2 years)" : "") + (r < 2 ? " (< 2 regions)" : "") + (g("sensory") ? " (sensory symptoms)" : "") + (a < 25 ? " (age < 25)" : "") + ".");
        L.push("Spasticity care (baclofen, physiotherapy); repeat EMG if wasting/fasciculations appear.");
        return L;
      });
    },
    llpcalc(el, U) {
      build(el, U, "Late-life psychosis tool", [["age", "Age (years)", "e.g. 72"], ["mmse", "Cognitive score (MMSE or equivalent, /30)", "e.g. 27"]], [["acute", "Acute onset / fluctuating attention"], ["visual", "Visual hallucinations + parkinsonism or fluctuations"], ["mood", "Marked depressed mood"], ["drugs", "Dopaminergic, steroid or anticholinergic drug / alcohol"], ["sensory", "Hearing or vision impairment"]], (v, g) => {
        const a = v("age"), m = v("mmse"), L = [];
        if (!n(a) || a < 18 || a > 115 || !n(m) || m < 0 || m > 30) return null;
        if (g("acute")) L.push("Acute/fluctuating: treat as delirium until proven otherwise — find medical cause.");
        if (g("visual")) L.push("Suspect Lewy body dementia/Parkinson's psychosis: avoid typical antipsychotics (severe sensitivity); specialist.");
        if (m < 24) L.push("Cognitive impairment: assess for dementia-related psychosis; antipsychotics raise stroke/mortality risk.");
        if (g("mood")) L.push("Consider psychotic depression (antidepressant ± antipsychotic).");
        if (g("drugs")) L.push("Review and reduce causative drugs/alcohol.");
        if (g("sensory")) L.push("Correct hearing/vision (aids, cataract surgery).");
        if (!g("acute") && !g("visual") && m >= 24 && !g("mood") && a >= 60) L.push("If no other cause: very-late-onset schizophrenia-like psychosis — low-dose antipsychotic (≈ half adult dose), monitor TD, falls and cognition.");
        if (!L.length) L.push("Complete organic workup before diagnosing primary psychosis.");
        return L;
      });
    },
    mscalc(el, U) {
      build(el, U, "Myeloid sarcoma pathway tool", [["blasts", "Marrow blasts (%)", "e.g. 5"]], [["confirmed", "Biopsy: myeloid blasts (MPO/CD117/CD34)"], ["compress", "Cord/airway/orbital compression"], ["cml", "Known CML or MDS"], ["posttx", "After allogeneic transplant"], ["fit", "Fit for intensive therapy"]], (v, g) => {
        const b = v("blasts"), L = [];
        if (!n(b) || b < 0 || b > 100) return null;
        if (!g("confirmed")) { L.push("Confirm with biopsy, myeloid IHC (MPO, CD117, CD34, lysozyme) and genetics — often misread as lymphoma."); return L; }
        if (g("compress")) L.push("Compression: dexamethasone and urgent radiotherapy/surgery, then systemic therapy.");
        L.push(b >= 20 ? "Concurrent AML (marrow blasts " + b + "%): AML induction per risk." : "Isolated myeloid sarcoma (marrow < 20% blasts): still treat with AML-type systemic chemotherapy (progression to AML common).");
        if (g("cml")) L.push("CML/MDS: this signals blast transformation — tailor therapy (e.g. TKI for CML).");
        if (g("posttx")) L.push("Post-transplant: extramedullary relapse — specialist salvage.");
        L.push(g("fit") ? "Fit: consider allogeneic transplant according to AML genetic risk." : "Less fit: lower-intensity AML regimens ± radiotherapy.");
        return L;
      });
    }
  });
})();
