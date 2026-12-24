/* N-300 calculators: lphscalc, divisumcalc, nlcalc, ffacalc, dmskincalc. Sources on each page (LPHS reviews, pancreatitis guidance recalled, PCDS NL, FFA reviews, ADA recalled). */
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
    lphscalc(el, U) {
      build(el, U, "LPHS criteria tool", [["months", "Duration of pain + haematuria (months)", "e.g. 9"], ["mme", "Daily opioid dose (oral morphine mg equivalent)", "e.g. 30"]], [["stones", "Stones excluded (CT)"], ["infect", "Infection excluded"], ["tumour", "Tumour excluded (CT urography/cystoscopy)"], ["vasc", "Nutcracker/vascular cause excluded (Doppler/CTA)"], ["glom", "Glomerular features (dysmorphic RBCs, proteinuria, low eGFR)"], ["psych", "Psychological assessment done"], ["surg", "Requesting surgery/nephrectomy"]], (v, g) => {
        const m = v("months"), o = v("mme"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(o) || o < 0 || o > 2000) return null;
        const excl = [g("stones"), g("infect"), g("tumour"), g("vasc")].filter(Boolean).length;
        if (g("glom")) L.push("Glomerular features: nephrology review ± biopsy (IgA, thin basement membrane, Alport) before LPHS label.");
        L.push("Exclusions completed " + excl + "/4; duration " + m + " months" + (m >= 6 ? " (meets ≥ 6 months)." : " (< 6 months — not yet criteria)."));
        if (excl === 4 && m >= 6 && !g("glom")) L.push("Consistent with LPHS: MDT pain clinic, neuropathic agents, CBT/psychology.");
        else if (excl < 4) L.push("Complete exclusions first.");
        if (o >= 50) L.push("Opioid " + o + " mg MME/day: high — opioid stewardship, taper plan, addiction support.");
        if (!g("psych")) L.push("Arrange psychological assessment (common contributor).");
        if (g("surg")) L.push("Surgery (denervation/autotransplant/nephrectomy) only as last resort — frequent recurrence.");
        return L;
      });
    },
    divisumcalc(el, U) {
      build(el, U, "Pancreas divisum tool", [["age", "Age (years)", "e.g. 28"], ["episodes", "Acute pancreatitis episodes (lipase > 3× ULN)", "e.g. 3"], ["tg", "Triglycerides (mmol/L)", "e.g. 1.5"]], [["div", "Divisum on secretin-MRCP/EUS"], ["alc", "Significant alcohol use"], ["gs", "Gallstones/microlithiasis on EUS"], ["ca", "Hypercalcaemia"], ["drug", "Causative drug"], ["mass", "Pancreatic mass/IPMN"], ["gen", "CFTR/SPINK1/PRSS1 variant"], ["painonly", "Pain without documented pancreatitis"]], (v, g) => {
        const a = v("age"), e = v("episodes"), t = v("tg"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(e) || e < 0 || e > 100 || !n(t) || t < 0 || t > 100) return null;
        const other = g("alc") || g("gs") || g("ca") || g("drug") || g("mass") || t >= 11.3;
        if (t >= 11.3) L.push("Triglycerides " + t + " mmol/L: hypertriglyceridaemic pancreatitis — treat.");
        if (other) L.push("Other cause present — treat it; divisum likely incidental.");
        if (!g("div")) { L.push("No divisum confirmed."); return L; }
        if (g("painonly") && e === 0) L.push("Pain alone with divisum: avoid ERCP (poor benefit, post-ERCP pancreatitis risk).");
        else if (e >= 2 && !other) L.push("Idiopathic recurrent acute pancreatitis + divisum: consider minor papilla sphincterotomy ± stent (best response group); rectal indometacin + pancreatic stent prophylaxis.");
        else if (e === 1) L.push("Single episode: observe; complete work-up.");
        if (a < 35 && e >= 2) L.push("Young with recurrent pancreatitis: genetic testing" + (g("gen") ? " (variant found — cofactor)." : "."));
        return L;
      });
    },
    nlcalc(el, U) {
      build(el, U, "NL management tool", [["hba1c", "HbA1c (mmol/mol; 0 if non-diabetic)", "e.g. 64"], ["abpi", "ABPI (0 if not done)", "e.g. 1.0"]], [["active", "Active violaceous edge"], ["burnt", "Burnt-out atrophic plaque only"], ["ulcer", "Ulceration"], ["nodule", "Nodule/non-healing ulcer > 3 months"], ["fail", "Failed potent topical steroid/tacrolimus"], ["preg", "Pregnant"]], (v, g) => {
        const h = v("hba1c"), ab = v("abpi"), L = [];
        if (!n(h) || h < 0 || h > 200 || !n(ab) || ab < 0 || ab > 2) return null;
        if (g("nodule")) L.push("URGENT biopsy to exclude squamous cell carcinoma.");
        if (h === 0) L.push("Check HbA1c/glucose (NL may precede diabetes).");
        else if (h > 58) L.push("HbA1c " + h + ": optimise diabetes control.");
        if (g("ulcer")) L.push("Ulcer: wound care, avoid trauma, no intralesional steroid" + (ab > 0 && ab < 0.8 ? "; ABPI " + ab + " — arterial disease, avoid compression." : ab >= 0.8 ? "; compression if venous disease." : "; check ABPI."));
        if (g("active") && !g("fail")) L.push("Potent topical steroid to active edge only (or tacrolimus 0.1%).");
        if (g("burnt")) L.push("Burnt-out lesions: steroids unhelpful (atrophy) — camouflage, protection.");
        if (g("fail")) L.push(g("preg") ? "Pregnancy: limit to topical/phototherapy options." : "Refractory: refer — PUVA/PDT, pentoxifylline, short-term ciclosporin, HCQ, TNF inhibitor.");
        return L;
      });
    },
    ffacalc(el, U) {
      build(el, U, "FFA assessment tool", [["age", "Age (years)", "e.g. 60"], ["dist", "Glabella–hairline distance now (cm)", "e.g. 7.5"], ["prev", "Distance 6 months ago (cm; 0 if none)", "e.g. 7"]], [["brow", "Eyebrow loss"], ["lonely", "Lonely hairs/absent follicular openings"], ["erythema", "Perifollicular erythema/scale (active)"], ["papules", "Facial papules"], ["childbear", "Could become pregnant"], ["biopsy", "Biopsy confirms lymphocytic scarring alopecia"]], (v, g) => {
        const a = v("age"), d = v("dist"), p = v("prev"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(d) || d < 0 || d > 20 || !n(p) || p < 0 || p > 20) return null;
        const sc = [g("brow"), g("lonely"), g("erythema"), g("papules"), g("biopsy")].filter(Boolean).length;
        L.push("FFA features " + sc + "/5" + (sc >= 3 ? " — FFA likely." : " — trichoscopy/biopsy to confirm."));
        if (p > 0) { const ch = d - p; L.push("Hairline change " + (ch >= 0 ? "+" : "") + ch.toFixed(1) + " cm in 6 months" + (ch > 0.2 ? " — PROGRESSING: escalate." : " — stable.")); }
        if (sc >= 3) {
          L.push(g("childbear") ? "Childbearing potential: avoid 5-ARIs unless reliable contraception — HCQ/doxycycline + topical/intralesional steroid." : "Start 5-ARI (finasteride/dutasteride) ± hydroxychloroquine; topical/intralesional steroid to active margin.");
          if (g("brow")) L.push("Eyebrows: intralesional triamcinolone.");
          if (g("erythema")) L.push("Active inflammation present — treat promptly; lost hair won't regrow.");
        }
        return L;
      });
    },
    dmskincalc(el, U) {
      build(el, U, "Diabetes skin tool", [["hba1c", "HbA1c (mmol/mol)", "e.g. 70"], ["tg", "Triglycerides (mmol/L)", "e.g. 2.0"]], [["shin", "Brown atrophic shin macules"], ["yellow", "Crops of yellow papules on buttocks/extensors"], ["back", "Woody thickening of upper back/neck"], ["blister", "Tense blisters on feet/legs"], ["dpp4", "On DPP-4 inhibitor (gliptin)"], ["sglt2", "On SGLT2 inhibitor"], ["genital", "Genital itch/rash"], ["perineum", "Perineal pain, swelling, fever"], ["velvet", "Velvety dark neck/axillae"], ["lumps", "Lumps at injection sites"]], (v, g) => {
        const h = v("hba1c"), t = v("tg"), L = [];
        if (!n(h) || h < 20 || h > 200 || !n(t) || t < 0 || t > 100) return null;
        if (g("perineum") && g("sglt2")) L.push("EMERGENCY: possible Fournier gangrene — stop SGLT2i, urgent surgical review, broad-spectrum antibiotics.");
        if (g("yellow") || t >= 10) L.push("Eruptive xanthomas/TG " + t + ": severe hypertriglyceridaemia — pancreatitis risk; urgent TG lowering (glycaemic control, fibrate).");
        if (g("blister")) L.push(g("dpp4") ? "Blisters on gliptin: biopsy for bullous pemphigoid; consider stopping DPP-4 inhibitor." : "Bullosis diabeticorum likely: protect, aspirate, exclude pemphigoid.");
        if (g("genital")) L.push("Genital candidiasis" + (g("sglt2") ? " (SGLT2i-related)" : "") + ": topical/oral antifungal, hygiene advice.");
        if (g("shin")) L.push("Diabetic dermopathy: benign; screen for retinopathy/nephropathy/neuropathy.");
        if (g("back")) L.push("Scleroedema diabeticorum: associated with poor control; phototherapy options.");
        if (g("velvet")) L.push("Acanthosis nigricans: insulin resistance — weight, metformin.");
        if (g("lumps")) L.push("Lipohypertrophy: rotate sites, new needles (erratic absorption).");
        if (h > 58) L.push("HbA1c " + h + ": intensify glycaemic control.");
        if (!L.length) L.push("Tick findings.");
        return L;
      });
    }
  });
})();
