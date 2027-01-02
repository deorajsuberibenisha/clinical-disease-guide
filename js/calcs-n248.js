/* N-248 calculators: capacitycalc, lamaxcalc, jointinjcalc, mrisafecalc, paracalc. Sources on each page (MCA 2005/NHS England, RCEM/AAGBI, NICE NG226/BSR, ACR/RCR MR safety, EASL/BSG ascites). */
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
    capacitycalc(el, U) {
      build(el, U, "Mental capacity (two-stage test)", [["age", "Age (years)", "e.g. 78"]], [["help", "All practicable help given (interpreter, aids, simple info, best time)"], ["imp", "Impairment/disturbance of mind or brain present"], ["und", "Cannot understand the relevant information"], ["ret", "Cannot retain it long enough"], ["weigh", "Cannot use or weigh it"], ["comm", "Cannot communicate a decision by any means"], ["wait", "Decision can wait / capacity may return"], ["adrt", "Valid advance decision or attorney/deputy exists"], ["emerg", "Life-threatening emergency"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 16 || a > 120) return null;
        if (!g("help")) L.push("First give all practicable help to support the person to decide (and treat reversible causes such as delirium).");
        const fail = [g("und") && "understand", g("ret") && "retain", g("weigh") && "use/weigh", g("comm") && "communicate"].filter(Boolean);
        if (!g("imp")) { L.push("No impairment of mind/brain: presume CAPACITY — respect the decision, even if unwise."); return L; }
        if (!fail.length) { L.push("Impairment present but all functional elements met: HAS CAPACITY for this decision."); return L; }
        L.push("LACKS CAPACITY for this specific decision (cannot " + fail.join(", ") + ").");
        if (g("emerg")) L.push("Emergency: give necessary treatment in best interests now.");
        else if (g("wait")) L.push("If the decision can wait, delay and reassess when capacity may return.");
        if (g("adrt")) L.push("Follow a valid, applicable advance decision; involve attorney/deputy for the decision.");
        else L.push("Best-interests decision: consult family/carers, consider past wishes and values, least restrictive option; independent advocate if no one to consult.");
        L.push("Document: decision, impairment, failed element(s), support given, who was consulted, reasoning (follow local law and hospital policy).");
        return L;
      });
    },
    lamaxcalc(el, U) {
      build(el, U, "Local anaesthetic maximum dose", [["wt", "Weight (kg; lean weight if obese)", "e.g. 60"], ["conc", "Concentration (%)", "e.g. 0.5"], ["vol", "Planned volume (mL, optional)", "e.g. 20"]], [["lido", "Lidocaine"], ["bupi", "Bupivacaine/levobupivacaine"], ["prilo", "Prilocaine"], ["adr", "With adrenaline"], ["frail", "Older/frail, hepatic or cardiac disease"]], (v, g) => {
        const w = v("wt"), c = v("conc"), vol = v("vol"), L = [];
        if (!n(w) || w < 3 || w > 250 || !n(c) || c <= 0 || c > 10 || (n(vol) && (vol < 0 || vol > 500))) return null;
        const drugs = [g("lido") && "lido", g("bupi") && "bupi", g("prilo") && "prilo"].filter(Boolean);
        if (drugs.length !== 1) { L.push("Select one local anaesthetic."); return L; }
        const d = drugs[0], mgkg = d === "lido" ? (g("adr") ? 7 : 3) : d === "bupi" ? (g("adr") ? 2.5 : 2) : 6;
        let max = mgkg * w; const cap = d === "bupi" ? 150 : d === "lido" ? (g("adr") ? 500 : 200) : 400;
        if (max > cap) max = cap;
        if (g("frail")) max *= 0.7;
        const mgml = c * 10, mlmax = max / mgml;
        L.push("Maximum " + max.toFixed(0) + " mg (" + mgkg + " mg/kg, never above " + cap + " mg" + (g("frail") ? ", reduced ~30%" : "") + ") = " + mlmax.toFixed(1) + " mL of " + c + "% (" + mgml + " mg/mL).");
        if (n(vol)) L.push(vol > mlmax ? "Planned " + vol + " mL EXCEEDS the maximum — reduce volume or concentration." : "Planned " + vol + " mL (" + (vol * mgml).toFixed(0) + " mg) is within the limit.");
        if (d === "prilo") { const b = Math.min(3 * w, 240); L.push("This limit is for a nerve block or the skin. BIER BLOCK IS LOWER: 3 mg/kg of plain 0.5% = " + b.toFixed(0) + " mg = " + (b / 5).toFixed(0) + " mL of 0.5% (never above 240 mg). No adrenaline and no preservative."); }
        L.push("Aspirate, inject incrementally, monitor ≥ 30 min; have 20% lipid emulsion available (1.5 mL/kg bolus for LAST).");
        return L;
      });
    },
    jointinjcalc(el, U) {
      build(el, U, "Joint aspiration/injection check", [["wcc", "Synovial WCC (/µL, optional)", "e.g. 60000"], ["inj", "Injections in this joint in past 12 months", "e.g. 1"]], [["hot", "Hot, red joint or fever"], ["skin", "Overlying skin infection/cellulitis"], ["prost", "Prosthetic joint"], ["bact", "Bacteraemia"], ["warf", "On warfarin (INR in range) or DOAC"], ["dm", "Diabetes"], ["needle", "Negatively birefringent needles"], ["rhomb", "Positively birefringent rhomboids"], ["gram", "Organisms on Gram stain"]], (v, g) => {
        const w = v("wcc"), i = v("inj"), L = [];
        if (!n(i) || i < 0 || i > 50 || (n(w) && (w < 0 || w > 500000))) return null;
        if (g("prost")) { L.push("Prosthetic joint: do NOT aspirate/inject outside orthopaedics — refer."); return L; }
        if (g("skin") || g("bact")) { L.push("CONTRAINDICATED: overlying infection or bacteraemia — do not inject; aspirate only via a clean site/orthopaedics."); return L; }
        if (g("hot")) L.push("Hot joint: aspirate BEFORE antibiotics; Gram, culture, cell count, crystals; no steroid until infection excluded.");
        if (g("gram") || (n(w) && w > 50000)) L.push("Septic arthritis likely (" + (g("gram") ? "organisms seen" : "WCC " + w) + "): IV antibiotics, orthopaedic washout.");
        else if (n(w) && w > 2000) L.push("Inflammatory fluid (WCC " + w + "): crystal or inflammatory arthritis — septic not excluded by count alone.");
        if (g("needle")) L.push("Monosodium urate: gout (crystals can coexist with sepsis).");
        if (g("rhomb")) L.push("CPPD (pseudogout).");
        if (!g("hot") && !g("gram") && !(n(w) && w > 50000)) {
          L.push(i >= 3 ? "≥ 3 injections in 12 months: avoid further — consider other treatments." : "Steroid injection acceptable for short-term relief (e.g. methylprednisolone acetate 40–80 mg knee).");
          if (g("warf")) L.push("Anticoagulated: generally proceed (INR in range; DOAC usually continued for large joints).");
          if (g("dm")) L.push("Diabetes: glucose may rise for 2–3 days — monitor and adjust.");
          L.push("Warn: post-injection flare 24–48 h; seek urgent care for increasing pain, redness or fever (infection ~1 in 10,000–50,000).");
        }
        return L;
      });
    },
    mrisafecalc(el, U) {
      build(el, U, "MRI safety screen", [["egfr", "eGFR (mL/min, optional)", "e.g. 55"]], [["pace", "Pacemaker or ICD"], ["cond", "Device system labelled MR Conditional (generator + leads)"], ["leads", "Abandoned/fractured leads"], ["coch", "Cochlear implant / neurostimulator / programmable shunt"], ["clip", "Intracranial aneurysm clip (type unknown)"], ["orbit", "Metalworker / possible metal fragment in eye"], ["bullet", "Bullet or shrapnel"], ["pump", "Insulin pump, CGM or medication patch"], ["preg", "Pregnant"], ["gad", "Gadolinium planned"], ["claus", "Claustrophobia"]], (v, g) => {
        const e = v("egfr"), L = [];
        if (n(e) && (e < 1 || e > 200)) return null;
        if (g("pace")) L.push(g("leads") ? "Abandoned/fractured leads: specialist device-MRI assessment — usually avoid." : g("cond") ? "MR Conditional system: scan under protocol — cardiology reprogramming before/after, monitoring, resuscitation available." : "Non-conditional device: scan only in an experienced centre with a device-MRI protocol (RCR/BHRS); consider alternative imaging.");
        if (g("coch")) L.push("Cochlear implant/neurostimulator/shunt: check exact model conditions; shunt settings must be checked after scan.");
        if (g("clip")) L.push("Aneurysm clip of unknown type: do NOT scan until the clip is identified as MR Safe/Conditional.");
        if (g("orbit")) L.push("Possible orbital metal: orbital X-ray (or CT) before MRI.");
        if (g("bullet")) L.push("Bullet/shrapnel: radiologist review — location and composition (near vital structures = risk).");
        if (g("pump")) L.push("Remove insulin pump/CGM and metal-backed patches before entering Zone IV.");
        if (g("preg")) L.push("Pregnancy: MRI without gadolinium acceptable when indicated.");
        if (g("gad")) {
          if (g("preg")) L.push("Avoid gadolinium in pregnancy unless essential.");
          if (n(e) && e < 30) L.push("eGFR < 30: avoid group I gadolinium (NSF risk); use group II macrocyclic agent only if essential.");
          else if (!n(e)) L.push("Check eGFR before gadolinium in at-risk patients.");
        }
        if (g("claus")) L.push("Claustrophobia: preparation, wide-bore/open scanner, or anxiolysis per policy.");
        if (!L.length) L.push("No listed hazards: complete the full screening form; proceed.");
        return L;
      });
    },
    paracalc(el, U) {
      build(el, U, "Ascitic fluid and paracentesis", [["pmn", "Ascitic neutrophils (/mm³, optional)", "e.g. 320"], ["salb", "Serum albumin (g/L, optional)", "e.g. 28"], ["aalb", "Ascitic albumin (g/L, optional)", "e.g. 10"], ["prot", "Ascitic total protein (g/L, optional)", "e.g. 12"], ["vol", "Volume drained (L, optional)", "e.g. 7"], ["wt", "Weight (kg, for SBP albumin)", "e.g. 60"]], [["cirr", "Cirrhosis"], ["dic", "DIC or clinically evident fibrinolysis"]], (v, g) => {
        const p = v("pmn"), sa = v("salb"), aa = v("aalb"), pr = v("prot"), vol = v("vol"), w = v("wt"), L = [];
        if ((n(p) && (p < 0 || p > 100000)) || (n(sa) && (sa < 5 || sa > 60)) || (n(aa) && (aa < 0 || aa > 60)) || (n(pr) && (pr < 0 || pr > 100)) || (n(vol) && (vol < 0 || vol > 30)) || !n(w) || w < 20 || w > 250) return null;
        if (g("dic")) L.push("DIC/fibrinolysis: correct before paracentesis (otherwise routine INR/platelet correction is not needed).");
        if (n(p)) L.push(p >= 250 ? "Neutrophils " + p + ": SPONTANEOUS BACTERIAL PERITONITIS — IV third-generation cephalosporin + albumin " + Math.min(150, 1.5 * w).toFixed(0) + " g day 1 and " + Math.min(100, w).toFixed(0) + " g day 3." : "Neutrophils " + p + ": no SBP.");
        if (n(sa) && n(aa)) { const s = sa - aa; L.push("SAAG " + s.toFixed(0) + " g/L: " + (s >= 11 ? "portal hypertension (cirrhosis, heart failure, Budd-Chiari)." : "non-portal — malignancy, TB (send ADA, cytology), pancreatitis, nephrotic.")); }
        if (n(pr) && g("cirr") && pr < 15) L.push("Ascitic protein < 15 g/L in cirrhosis: higher SBP risk — consider primary prophylaxis per specialist.");
        if (n(vol)) L.push(vol > 5 ? "Drained " + vol + " L: give human albumin " + (8 * vol).toFixed(0) + " g (8 g/L) to prevent circulatory dysfunction." : "Drained " + vol + " L (≤ 5 L): albumin not routinely needed (consider if AKI/ACLF).");
        if (!L.length) L.push("Enter fluid results or volume drained.");
        return L;
      });
    }
  });
})();
