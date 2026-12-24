/* N-312 calculators: pacnscalc, ihcalc, uctdcalc, sdavfcalc, jdmcalc. Sources on each page (PACNS reviews, ICSD-3 IH, UCTD reviews, SDAVF reviews, SHARE JDM). */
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
    pacnscalc(el, U) {
      build(el, U, "PACNS vs RCVS tool", [["wbc", "CSF white cells (/µL)", "e.g. 15"], ["prot", "CSF protein (g/L)", "e.g. 0.9"]], [["thunder", "Thunderclap headache"], ["trigger", "Postpartum/vasoactive drug/exertion trigger"], ["multi", "Multiple infarcts of different ages"], ["cog", "Subacute cognitive decline"], ["sah", "Convexity SAH"], ["systemic", "Systemic vasculitis features"], ["infect", "Infection (VZV/TB/syphilis/HIV) not excluded"]], (v, g) => {
        const w = v("wbc"), p = v("prot"), L = [];
        if (!n(w) || w < 0 || w > 5000 || !n(p) || p < 0 || p > 20) return null;
        const inflam = w > 5 || p > 0.6;
        let rcvs = (g("thunder") ? 2 : 0) + (g("trigger") ? 1 : 0) + (g("sah") ? 1 : 0) + (inflam ? 0 : 1);
        let pac = (inflam ? 2 : 0) + (g("multi") ? 1 : 0) + (g("cog") ? 1 : 0) + (g("thunder") ? 0 : 1);
        L.push("CSF " + (inflam ? "inflammatory" : "bland") + " (WBC " + w + ", protein " + p + ").");
        if (rcvs > pac) L.push("Favours RCVS: calcium-channel blocker, remove triggers, AVOID steroids; repeat angiography at 12 weeks.");
        else if (pac > rcvs) L.push("Favours PACNS: angiography + brain/leptomeningeal biopsy; induction GC + cyclophosphamide.");
        else L.push("Indeterminate: specialist MDT; vessel wall MRI; biopsy.");
        if (!inflam && !g("multi")) L.push("Normal CSF makes PACNS unlikely.");
        if (g("infect")) L.push("Exclude infection before immunosuppression.");
        if (g("systemic")) L.push("Systemic features: secondary CNS vasculitis (ANCA, SLE, etc.).");
        return L;
      });
    },
    ihcalc(el, U) {
      build(el, U, "IH tool", [["msl", "MSLT mean sleep latency (min)", "e.g. 7"], ["sorem", "SOREMPs (PSG + MSLT)", "e.g. 0"], ["tst", "24-h total sleep time (min; 0 if not done)", "e.g. 0"], ["ess", "Epworth score", "e.g. 16"]], [["cata", "Cataplexy"], ["insuff", "Insufficient sleep on diary/actigraphy"], ["osa", "Untreated OSA (AHI ≥ 15)"], ["drugs", "Sedating drugs/depression explains"], ["inertia", "Severe sleep inertia"]], (v, g) => {
        const m = v("msl"), s = v("sorem"), t = v("tst"), e = v("ess"), L = [];
        if (![m, s, t, e].every(n) || m < 0 || m > 30 || s < 0 || s > 6 || t < 0 || t > 1440 || e < 0 || e > 24) return null;
        L.push("Epworth " + e + (e > 10 ? " — excessive sleepiness." : " — normal range."));
        if (g("insuff") || g("osa") || g("drugs")) L.push("Treat/exclude insufficient sleep, OSA, drugs/mood first, then retest.");
        else if (g("cata") || s >= 2) L.push("Cataplexy or ≥ 2 SOREMPs: narcolepsy (type " + (g("cata") ? "1" : "2") + "), not IH.");
        else if (m <= 8 || t >= 660) L.push("Meets IH criteria (" + (m <= 8 ? "MSL " + m + " min" : "") + (m <= 8 && t >= 660 ? "; " : "") + (t >= 660 ? "TST " + t + " min" : "") + "): modafinil first-line; scheduled sleep; driving advice.");
        else L.push("Criteria not met: consider 24-h PSG if long sleeper" + (g("inertia") ? " (sleep inertia suggests IH)." : "."));
        return L;
      });
    },
    uctdcalc(el, U) {
      build(el, U, "UCTD tool", [["years", "Years since symptom onset", "e.g. 1"], ["ana", "ANA titre denominator (e.g. 320)", "e.g. 320"]], [["raynaud", "Raynaud's"], ["arth", "Arthralgia/arthritis"], ["sicca", "Sicca"], ["dsdna", "Anti-dsDNA positive"], ["sm", "Anti-Sm positive"], ["ro", "Anti-Ro positive"], ["acl", "Antiphospholipid antibodies"], ["organ", "Organ involvement (renal, lung, serositis, cytopenia)"]], (v, g) => {
        const y = v("years"), a = v("ana"), L = [];
        if (!n(y) || y < 0 || y > 80 || !n(a) || a < 0 || a > 100000) return null;
        if (a < 160 && !g("raynaud") && !g("arth") && !g("sicca")) { L.push("Low-titre ANA without features: likely incidental — no UCTD label."); return L; }
        if (g("organ")) L.push("Organ involvement: reassess for defined CTD (SLE classification) — specialist review.");
        const pred = ["dsdna", "sm", "ro", "acl"].filter(g).length;
        L.push(pred ? pred + " SLE-predictive antibody(ies): higher risk of evolution — review 6-monthly." : "No predictive antibodies: likely stable UCTD — annual review.");
        if (y < 5) L.push("Within first 5 years: highest evolution risk (20–40% overall).");
        L.push("Symptomatic: hydroxychloroquine, NSAIDs; sun protection; bloods + urinalysis each review.");
        if (g("ro")) L.push("Anti-Ro: pregnancy counselling (congenital heart block); HCQ in pregnancy.");
        return L;
      });
    },
    sdavfcalc(el, U) {
      build(el, U, "SDAVF tool", [["age", "Age (years)", "e.g. 62"], ["months", "Symptom duration (months)", "e.g. 10"]], [["male", "Male"], ["prog", "Progressive/stepwise leg weakness or numbness"], ["sph", "Bladder/bowel/erectile dysfunction"], ["t2", "Long-segment T2 cord hyperintensity (often conus)"], ["voids", "Perimedullary flow voids"], ["steroid", "Worsened after steroids"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(m) || m < 0 || m > 600) return null;
        let s = (g("male") ? 1 : 0) + (a >= 50 ? 1 : 0) + (g("prog") ? 1 : 0) + (g("sph") ? 1 : 0) + (g("t2") ? 2 : 0) + (g("voids") ? 3 : 0) + (g("steroid") ? 2 : 0);
        L.push("Score " + s + "/11.");
        if (s >= 6) L.push("High suspicion: catheter spinal angiography; avoid steroids; neurosurgery/neurointervention for closure.");
        else if (s >= 3) L.push("Possible: contrast MRI/MRA spine; angiography if T2 changes.");
        else L.push("Low suspicion: other myelopathy causes (stenosis, B12, tumour, myelitis).");
        if (m >= 12) L.push("Long duration (" + m + " months): treat urgently — outcome depends on pre-treatment disability.");
        return L;
      });
    },
    jdmcalc(el, U) {
      build(el, U, "JDM tool", [["wt", "Weight (kg)", "e.g. 25"], ["ck", "CK (U/L)", "e.g. 1500"]], [["rash", "Heliotrope/Gottron rash"], ["weak", "Proximal weakness"], ["dysph", "Dysphagia/dysphonia/aspiration"], ["ulcer", "Skin ulceration"], ["ild", "Interstitial lung disease"], ["gi", "Abdominal pain/GI bleeding"], ["calc", "Calcinosis"]], (v, g) => {
        const w = v("wt"), c = v("ck"), L = [];
        if (!n(w) || w < 2 || w > 150 || !n(c) || c < 0 || c > 200000) return null;
        if (g("rash") && (g("weak") || c > 300)) L.push("Consistent with JDM (CK " + c + "): MRI thighs, myositis antibodies, capillaroscopy.");
        else { L.push("Incomplete: need characteristic rash + weakness/raised enzymes — consider viral myositis, dystrophy, overlap."); return L; }
        const severe = g("dysph") || g("ulcer") || g("ild") || g("gi");
        if (severe) L.push("SEVERE: IV methylprednisolone 30 mg/kg/day (max 1 g) × 3 + methotrexate; consider cyclophosphamide (ulcers/ILD/GI) or IVIG.");
        else L.push("Typical: prednisolone 1–2 mg/kg/day (max 60 mg ≈ " + Math.min(60, Math.round(w * 2)) + " mg) + methotrexate 15 mg/m² weekly (SC).");
        if (g("dysph")) L.push("Swallow assessment; nil by mouth if aspiration.");
        if (g("gi")) L.push("GI vasculopathy: surgical review — perforation risk.");
        if (g("calc")) L.push("Calcinosis: indicates ongoing activity — intensify therapy.");
        L.push("Sun protection, physiotherapy, calcium/vitamin D.");
        return L;
      });
    }
  });
})();
