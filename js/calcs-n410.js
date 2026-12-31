/* N-410 calculators: cpamcalc, bpscalc, iphcalc, vaecalc, pavmcalc */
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
    cpamcalc(el, U) {
      build(el, U, "CPAM volume ratio", [["l", "Lesion length (cm)", "e.g. 3"], ["h", "Lesion height (cm)", "e.g. 2.5"], ["w", "Lesion width (cm)", "e.g. 2"], ["hc", "Fetal head circumference (cm)", "e.g. 22"], ["ga", "Gestational age (weeks)", "e.g. 24"]], [["hydrops", "Hydrops (ascites, skin oedema, effusions)"], ["sys", "Systemic feeding artery on Doppler"], ["shift", "Marked mediastinal shift"], ["postnatal", "Baby born — respiratory distress"]], (v, g) => {
        const l = v("l"), h = v("h"), w = v("w"), hc = v("hc"), ga = v("ga"), L = [];
        if (!n(l) || l <= 0 || l > 30 || !n(h) || h <= 0 || h > 30 || !n(w) || w <= 0 || w > 30 || !n(hc) || hc < 5 || hc > 45 || !n(ga) || ga < 12 || ga > 42) return null;
        const cvr = Math.round(l * h * w * 0.52 / hc * 100) / 100;
        L.push("CVR " + cvr + " at " + ga + " weeks: " + (cvr > 1.6 ? "HIGH risk of hydrops (~80% if > 1.6)." : "lower risk (~2% hydrops)."));
        if (g("sys")) L.push("Systemic artery: bronchopulmonary sequestration or hybrid lesion.");
        if (g("hydrops")) L.push("Hydrops: maternal steroids now; fetal intervention if no response.");
        else if (cvr > 1.6) L.push("Maternal betamethasone/dexamethasone; scans 1–2 times weekly.");
        else L.push("Serial ultrasound every 2–4 weeks; many lesions regress after 28 weeks.");
        if (g("postnatal")) L.push("Symptomatic newborn: stabilise, urgent CT and surgical resection.");
        else L.push("Plan delivery near paediatric surgery; postnatal CT at 1–6 months even if X-ray normal.");
        if (g("shift") && !g("hydrops")) L.push("Mediastinal shift: closer surveillance.");
        return L;
      });
    },
    bpscalc(el, U) {
      build(el, U, "Bronchopulmonary sequestration", [["age", "Age (years)", "e.g. 8"], ["epi", "Pneumonia episodes in same lobe", "e.g. 3"]], [["sys", "CT: systemic feeding artery"], ["pleura", "Own pleural covering / systemic venous drainage"], ["haemo", "Haemoptysis"], ["hf", "Heart failure / large shunt"], ["neonate", "Neonate / antenatal finding"]], (v, g) => {
        const a = v("age"), e = v("epi"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(e) || e < 0 || e > 50) return null;
        if (!g("sys")) { L.push(e >= 2 ? e + " same-lobe pneumonias: CT angiography for sequestration/CPAM/foreign body." : "Select findings."); return L; }
        const type = g("pleura") ? "extralobar" : "intralobar";
        L.push("Sequestration — likely " + type + ".");
        if (g("haemo")) L.push("Haemoptysis: embolisation then resection.");
        if (g("hf")) L.push("High-flow shunt/heart failure: embolisation of feeding artery or resection.");
        if (type === "intralobar") L.push(e >= 1 ? "Infected intralobar: elective lobectomy/segmentectomy after infection treated." : "Intralobar asymptomatic: resection usually advised (infection risk).");
        else L.push(g("hf") || e >= 1 ? "Symptomatic extralobar: resection." : "Asymptomatic extralobar: observe or elective resection.");
        L.push("Map the systemic artery (may arise below diaphragm) before surgery.");
        return L;
      });
    },
    iphcalc(el, U) {
      build(el, U, "Pulmonary haemosiderosis", [["hb", "Haemoglobin (g/L)", "e.g. 75"], ["fer", "Ferritin (µg/L)", "e.g. 6"], ["spo2", "SpO₂ (%)", "e.g. 93"]], [["inf", "Lung infiltrates on imaging"], ["hsm", "Haemosiderin-laden macrophages (BAL/gastric)"], ["renal", "Haematuria/renal impairment or positive ANCA/anti-GBM"], ["coeliac", "Positive coeliac serology"], ["milk", "Infant with cow's milk protein allergy"], ["relapse", "Relapse on steroid taper"]], (v, g) => {
        const h = v("hb"), f = v("fer"), s = v("spo2"), L = [];
        if (!n(h) || h < 20 || h > 220 || !n(f) || f < 0 || f > 5000 || !n(s) || s < 40 || s > 100) return null;
        if (g("renal")) { L.push("Renal/antibody involvement: pulmonary-renal syndrome (vasculitis/anti-GBM) — urgent nephrology/rheumatology."); return L; }
        if (h < 110 && f < 15 && g("inf")) L.push("Iron deficiency (Hb " + h + ", ferritin " + f + ") + infiltrates: suspect alveolar haemorrhage — BAL/gastric aspirate.");
        if (g("hsm")) L.push("Haemosiderin macrophages: alveolar haemorrhage confirmed; exclude cardiac and coagulation causes.");
        if (s < 92 || h < 70) L.push("Acute bleed (SpO₂ " + s + "%, Hb " + h + "): oxygen, transfusion, IV methylprednisolone.");
        if (g("hsm")) L.push(g("relapse") ? "Relapse: add hydroxychloroquine or azathioprine (cyclophosphamide if refractory)." : "Prednisolone with taper; consider steroid-sparing agent early.");
        if (g("coeliac")) L.push("Coeliac (Lane–Hamilton): gluten-free diet.");
        if (g("milk")) L.push("Cow's milk (Heiner): strict milk-free diet.");
        if (!g("inf") && !g("hsm")) L.push(h < 110 ? "Anaemia: if refractory to iron, image chest." : "Select findings.");
        return L;
      });
    },
    vaecalc(el, U) {
      build(el, U, "Air embolism", [["etco2", "Fall in end-tidal CO₂ (mmHg; 0 if not monitored)", "e.g. 10"], ["sbp", "Systolic BP (mmHg)", "e.g. 85"], ["spo2", "SpO₂ (%)", "e.g. 88"]], [["proc", "Central line insertion/removal, surgery, endoscopy, dialysis"], ["sudden", "Sudden dyspnoea/chest pain/collapse"], ["mill", "Mill-wheel murmur"], ["neuro", "Neurological signs (confusion, seizure, focal deficit)"], ["arrest", "Cardiac arrest"], ["hbo", "Hyperbaric chamber accessible"]], (v, g) => {
        const e = v("etco2"), b = v("sbp"), s = v("spo2"), L = [];
        if (!n(e) || e < 0 || e > 60 || !n(b) || b < 0 || b > 300 || !n(s) || s < 30 || s > 100) return null;
        const f = (g("proc") ? 1 : 0) + (g("sudden") ? 1 : 0) + (g("mill") ? 1 : 0) + (e >= 5 ? 1 : 0);
        if (f >= 2) L.push("Air embolism likely: stop air entry (clamp line, occlusive dressing, flood field).");
        else { L.push("Air embolism less likely: consider PE, pneumothorax, anaphylaxis, MI."); if (!g("arrest")) return L; }
        L.push("Left lateral head-down position, 100% oxygen; aspirate air via central catheter if in right atrium.");
        if (b < 90) L.push("SBP " + b + ": fluids and vasopressors.");
        if (s < 90) L.push("SpO₂ " + s + "%: high-flow oxygen, prepare airway.");
        if (g("arrest")) L.push("Cardiac arrest: CPR (compressions may break airlock), standard ALS.");
        if (g("neuro")) L.push("Neurological signs (arterial/paradoxical gas): " + (g("hbo") ? "urgent hyperbaric oxygen." : "hyperbaric referral; keep flat, 100% O₂, CT head."));
        return L;
      });
    },
    pavmcalc(el, U) {
      build(el, U, "Pulmonary AVM", [["fad", "Largest feeding artery diameter (mm; 0 if no CT)", "e.g. 3"], ["spo2", "SpO₂ at rest (%)", "e.g. 92"]], [["bubble", "Positive bubble echo (pulmonary shunt)"], ["hht", "HHT (definite/possible)"], ["event", "Stroke/TIA or brain abscess"], ["haem", "Haemoptysis/haemothorax"], ["preg", "Pregnant or planning pregnancy"], ["treated", "Previously embolised"]], (v, g) => {
        const fd = v("fad"), s = v("spo2"), L = [];
        if (!n(fd) || fd < 0 || fd > 30 || !n(s) || s < 50 || s > 100) return null;
        if (!g("bubble") && fd === 0) { L.push(g("hht") || g("event") ? "Screen with transthoracic contrast (bubble) echocardiography." : "Select findings."); return L; }
        if (g("bubble") && fd === 0) L.push("Positive bubble study: CT chest to locate PAVMs; antibiotic prophylaxis meanwhile.");
        if (fd >= 2 || g("event") || g("haem") || s < 90) L.push("Embolisation indicated" + (fd > 0 ? " (feeding artery " + fd + " mm)" : "") + ".");
        else if (fd > 0) L.push("Feeding artery < 2 mm, asymptomatic: CT surveillance.");
        L.push("Antibiotic prophylaxis before dental/bacteraemic procedures; IV air filters; avoid scuba diving.");
        if (g("haem")) L.push("Haemoptysis/haemothorax: emergency embolisation.");
        if (g("preg")) L.push("Pregnancy: screen/treat — embolise in second trimester if needed; deliver at specialist centre.");
        if (g("treated")) L.push("After embolisation: CT 6–12 months then every 3–5 years (bubble echo may stay positive).");
        if (!g("hht")) L.push("Assess for HHT (epistaxis, telangiectasia, family history).");
        return L;
      });
    }
  });
})();
