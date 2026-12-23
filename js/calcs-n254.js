/* N-254 calculators: ctrcdcalc, brainmetcalc, mpecalc, abscesscalc, akcalc. Sources on each page (ESC 2022 cardio-oncology, EANO-ESMO 2021, BTS 2023/LENT, IDSA 2014, BAD 2017). */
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
    ctrcdcalc(el, U) {
      build(el, U, "Cancer therapy-related cardiac dysfunction", [["ef0", "Baseline LVEF (%)", "e.g. 62"], ["ef1", "Current LVEF (%)", "e.g. 48"], ["gls", "Relative GLS fall from baseline (%, optional)", "e.g. 12"]], [["hf", "Symptoms/signs of heart failure"], ["bio", "New rise in troponin or NT-proBNP"], ["ici", "On immune checkpoint inhibitor with troponin rise/ECG change"], ["anth", "Anthracycline-based therapy"]], (v, g) => {
        const a = v("ef0"), b = v("ef1"), s = v("gls"), L = [];
        if (!n(a) || a < 10 || a > 85 || !n(b) || b < 5 || b > 85 || (n(s) && (s < -50 || s > 100))) return null;
        if (g("ici")) L.push("Suspected ICI MYOCARDITIS: stop ICI, admit, ECG monitoring, CMR, IV methylprednisolone 500–1000 mg/day for 3–5 days — high mortality.");
        const drop = a - b, glsd = n(s) && s > 15;
        let grade;
        if (g("hf")) grade = "SYMPTOMATIC CTRCD (heart failure): interrupt cardiotoxic therapy, guideline-directed HF therapy, MDT decision on restart.";
        else if (b < 40) grade = "SEVERE asymptomatic CTRCD (LVEF < 40%): interrupt therapy, start ACEi/ARB + beta-blocker, cardio-oncology MDT.";
        else if (b < 50 && (drop >= 10 || glsd || g("bio"))) grade = "MODERATE CTRCD (LVEF " + b + "%, fall " + drop + " points): continue therapy with ACEi/ARB + beta-blocker and closer monitoring (MDT).";
        else if (b >= 50 && (glsd || g("bio"))) grade = "MILD CTRCD (LVEF preserved; GLS fall > 15% and/or biomarker rise): continue therapy; consider cardioprotection; repeat imaging.";
        else grade = "No CTRCD criteria met (fall " + drop + " points" + (n(s) ? ", GLS fall " + s + "%" : "") + "): continue surveillance per risk.";
        L.push(grade);
        if (g("anth")) L.push("Anthracycline: track cumulative dose (doxorubicin ≥ 250 mg/m² high risk); consider dexrazoxane/liposomal formulation; echo at end of therapy and 12 months.");
        return L;
      });
    },
    brainmetcalc(el, U) {
      build(el, U, "Brain metastases treatment category", [["kps", "Karnofsky performance status (%)", "e.g. 80"], ["num", "Number of brain metastases", "e.g. 2"], ["size", "Largest lesion diameter (cm)", "e.g. 3.5"]], [["oedema", "Symptomatic oedema / raised ICP"], ["seizure", "Has had a seizure"], ["mass", "Mass effect / hydrocephalus"], ["target", "Actionable target with CNS-active drug (EGFR, ALK, HER2, BRAF melanoma)"], ["extra", "Uncontrolled extracranial disease"]], (v, g) => {
        const k = v("kps"), m = v("num"), s = v("size"), L = [];
        if (!n(k) || k < 10 || k > 100 || !n(m) || m < 1 || m > 100 || !n(s) || s < 0.1 || s > 10) return null;
        if (g("oedema")) L.push("Dexamethasone 4–8 mg/day (higher if severe), taper to lowest dose; PPI; monitor glucose.");
        L.push(g("seizure") ? "Levetiracetam (seizure occurred)." : "No prophylactic antiseizure medicine.");
        if (k < 50 || (k < 70 && g("extra"))) { L.push("Poor performance (KPS " + k + "): best supportive care, palliative care; WBRT unlikely to help (QUARTZ)."); return L; }
        if ((g("mass") || s >= 3) && m <= 3) L.push("Large/symptomatic lesion: surgical resection + cavity SRS (neurosurgery).");
        if (g("target")) L.push("CNS-active systemic therapy may be first (osimertinib, alectinib/lorlatinib, tucatinib/T-DXd, ipilimumab + nivolumab) with close MRI, if asymptomatic.");
        L.push(m <= 4 ? "Limited (" + m + "): stereotactic radiosurgery." : m <= 10 ? "Several (" + m + "): SRS in selected centres or WBRT (hippocampal-avoidance + memantine)." : "Multiple (" + m + "): WBRT with hippocampal avoidance + memantine, or systemic therapy.");
        return L;
      });
    },
    mpecalc(el, U) {
      build(el, U, "Malignant pleural effusion (LENT)", [["ldh", "Pleural fluid LDH (IU/L)", "e.g. 1800"], ["ecog", "ECOG performance status (0–4)", "e.g. 1"], ["nlr", "Serum neutrophil:lymphocyte ratio", "e.g. 6"]], [["lowrisk", "Mesothelioma or haematological malignancy"], ["midrisk", "Breast, gynaecological or renal cancer"], ["highrisk", "Lung cancer or other tumour types"], ["sympt", "Breathless from the effusion"], ["recur", "Re-accumulated after aspiration"], ["trapped", "Lung did not re-expand after drainage"]], (v, g) => {
        const l = v("ldh"), e = v("ecog"), r = v("nlr"), L = [];
        if (!n(l) || l < 10 || l > 20000 || !n(e) || e < 0 || e > 4 || e % 1 !== 0 || !n(r) || r < 0 || r > 100) return null;
        const t = g("highrisk") ? 2 : g("midrisk") ? 1 : 0;
        const sc = (l > 1500 ? 1 : 0) + (e >= 3 ? 3 : e === 2 ? 2 : e === 1 ? 1 : 0) + (r > 9 ? 1 : 0) + t;
        L.push("LENT score " + sc + "/7: " + (sc <= 1 ? "low risk (median survival ~10 months)." : sc <= 4 ? "moderate risk (~4 months)." : "high risk (~1 month) — favour least invasive options."));
        if (!g("sympt")) { L.push("Asymptomatic: observe."); return L; }
        if (!g("recur")) L.push("Therapeutic aspiration first (≤ 1.5 L); assess relief and re-expansion.");
        else if (g("trapped")) L.push("Non-expandable lung: indwelling pleural catheter.");
        else L.push(sc >= 5 ? "Recurrent, poor prognosis: IPC or repeat aspiration (avoid admission)." : "Recurrent with expandable lung: talc pleurodesis or IPC by preference.");
        L.push("Exclude TB if cytology negative (ADA, biopsy); opioids/fan for breathlessness.");
        return L;
      });
    },
    abscesscalc(el, U) {
      build(el, U, "Skin abscess", [["size", "Abscess diameter (cm)", "e.g. 3"], ["temp", "Temperature (°C)", "e.g. 37.4"], ["n6m", "Abscesses in past 6 months", "e.g. 1"]], [["cell", "Extensive surrounding cellulitis"], ["immuno", "Diabetes / immunosuppression"], ["site", "Face, hand or genital site"], ["nf", "Pain out of proportion, rapid spread, crepitus, toxicity"], ["pwid", "Injects drugs"], ["mrsa", "MRSA risk/known carrier"], ["fluct", "Fluctuant or collection on ultrasound"]], (v, g) => {
        const s = v("size"), t = v("temp"), r = v("n6m"), L = [];
        if (!n(s) || s < 0.2 || s > 40 || !n(t) || t < 33 || t > 43 || !n(r) || r < 0 || r > 50) return null;
        if (g("nf")) { L.push("POSSIBLE NECROTISING INFECTION: urgent surgical review, IV broad-spectrum antibiotics, resuscitation."); return L; }
        L.push(g("fluct") ? "Incision and drainage (local anaesthetic, break loculations, irrigate); packing usually not needed for small abscesses." : "No drainable collection: warm compresses; treat as cellulitis if spreading; re-examine/ultrasound.");
        const abx = t >= 38 || g("cell") || s >= 2 || g("immuno") || g("site") || g("pwid");
        L.push(abx ? "Antibiotics indicated after drainage: " + (g("mrsa") ? "cotrimoxazole or doxycycline (MRSA cover)." : "cloxacillin/flucloxacillin (or cotrimoxazole if MRSA common).") : "Simple small abscess: drainage alone is usually adequate.");
        if (g("pwid")) L.push("PWID: consider deep abscess, septic thrombophlebitis, endocarditis (blood cultures).");
        if (r >= 2) L.push("Recurrent boils: glucose/HbA1c, HIV, PVL testing; decolonise (nasal mupirocin + chlorhexidine wash 5 days), household if needed.");
        return L;
      });
    },
    akcalc(el, U) {
      build(el, U, "Actinic keratosis", [["num", "Number of lesions", "e.g. 8"]], [["red", "Induration, tenderness, bleeding, ulceration, rapid growth or > 1 cm"], ["lip", "On the lip (actinic cheilitis)"], ["tx", "Organ transplant / immunosuppressed"], ["thick", "Thick hyperkeratotic lesions"], ["cosm", "Cosmetic outcome important"]], (v, g) => {
        const k = v("num"), L = [];
        if (!n(k) || k < 0 || k > 500) return null;
        if (g("red")) L.push("HIGH-RISK features: biopsy or refer — exclude squamous cell carcinoma.");
        if (g("lip")) L.push("Actinic cheilitis: higher SCC risk — dermatology referral.");
        if (k === 0) { L.push("No lesions: sun protection and skin awareness."); return L; }
        if (k <= 3) L.push("Few lesions: cryotherapy" + (g("thick") ? " or curettage for thick lesions." : ".") + " Mild lesions may be watched with emollient/sunscreen.");
        else L.push("Multiple lesions (field cancerisation): " + (g("cosm") ? "photodynamic therapy (best cosmesis) or " : "") + "5-fluorouracil cream 3–4 weeks or imiquimod 4 weeks; diclofenac 3% gel for mild AK. Warn about expected inflammation.");
        if (g("tx")) L.push("Immunosuppressed: dermatology surveillance every 3–6 months, field therapy, consider nicotinamide 500 mg twice daily, review immunosuppression.");
        L.push("All: daily broad-spectrum sunscreen, hats, avoid midday sun.");
        return L;
      });
    }
  });
})();
