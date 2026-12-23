/* Calculators for batch N-209 (23 Dec 2026): phncalc, caspar, mirels, regiscar, gahmon.
   Sources as named on each page: NICE CG173; EULAR 2023/GRAPPA 2021 + CASPAR; Mirels 1989 (reviews);
   RegiSCAR (EAACI/MDCalc); WPATH SOC8 monitoring (recalled). */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    phncalc(el, U) {
      build(el, U, "Postherpetic neuralgia: drug choice helper", [["wks", "Weeks since rash onset", "e.g. 16"], ["age", "Age (years)", "e.g. 72"], ["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 55"], ["nrs", "Pain score (0–10)", "e.g. 7"]],
        [["falls", "Falls / cognitive impairment"], ["cardiac", "Heart disease / arrhythmia / glaucoma / urinary retention"], ["depr", "Depression"], ["sleep", "Poor sleep"], ["tried", "Already tried one first-line drug for 4–6 weeks without benefit"], ["oral", "Oral drugs unsuitable / not tolerated"]],
        (v, g) => {
          const w = v("wks"), a = v("age"), e = v("egfr"), p = v("nrs"), L = [];
          if ((!isNaN(w) && (w < 0 || w > 1000)) || (!isNaN(a) && (a < 10 || a > 110)) || (!isNaN(e) && (e < 1 || e > 200)) || (!isNaN(p) && (p < 0 || p > 10))) return null;
          if (!isNaN(w)) L.push(w >= 12 ? "≥ 3 months after rash: postherpetic neuralgia." : w >= 4 ? "Subacute herpetic neuralgia (30–120 days)." : "Acute herpetic neuralgia — aciclovir if within 72 h of rash; analgesia.");
          const tca = !g("falls") && !g("cardiac") && !(a >= 75);
          if (g("oral")) L.push("Lidocaine 5% plaster (up to 12 h on/12 h off) on the painful area; capsaicin 8% patch via specialist.");
          else {
            const opts = [];
            if (g("depr")) opts.push("duloxetine (also treats mood)");
            if (g("sleep") && tca) opts.push("amitriptyline 10 mg at night, titrate");
            opts.push(`gabapentin${!isNaN(e) && e < 60 ? " (reduced dose for eGFR " + e + ")" : ""} or pregabalin`);
            if (tca && !opts.some(o => o.startsWith("amitrip"))) opts.push("amitriptyline 10 mg at night");
            L.push("Suggested first line: " + opts.join("; ") + ".");
            if (!tca) L.push("Avoid/minimise amitriptyline (falls, cardiac, age ≥ 75).");
          }
          if (g("tried")) L.push("<b>Switch to another of the four first-line drugs; refer to pain services if still uncontrolled.</b>");
          if (!isNaN(p) && p >= 8) L.push("Severe pain: consider short-term rescue and early review; avoid long-term strong opioids.");
          return L;
        });
    },

    caspar(el, U) {
      build(el, U, "CASPAR criteria for psoriatic arthritis", [],
        [["infl", "Inflammatory articular disease (joint, spine or entheseal) — required"], ["pso", "Current psoriasis (2 points)"], ["hx", "Personal or family history of psoriasis (if no current psoriasis)"], ["nail", "Nail dystrophy (pitting, onycholysis, hyperkeratosis)"], ["rfneg", "Rheumatoid factor negative"], ["dact", "Dactylitis (current or history)"], ["xray", "Juxta-articular new bone formation on X-ray"], ["skin", "Significant skin psoriasis"], ["ibd", "IBD or uveitis"], ["axial", "Predominantly axial or entheseal disease"]],
        (v, g) => {
          const L = [];
          if (!g("infl")) { L.push("Entry criterion (inflammatory articular disease) not met."); return L; }
          const s = (g("pso") ? 2 : g("hx") ? 1 : 0) + ["nail", "rfneg", "dact", "xray"].filter(g).length;
          L.push(s >= 3 ? `<b>CASPAR ${s} points: meets classification for PsA (≥ 3).</b>` : `CASPAR ${s} points (need ≥ 3).`);
          if (s >= 3) {
            if (g("axial")) L.push("Axial/entheseal predominant: NSAID, then biologic (csDMARDs ineffective).");
            else L.push("Peripheral arthritis: start methotrexate promptly; biologic if target missed at 3–6 months.");
            if (g("ibd")) L.push("IBD/uveitis: prefer monoclonal TNF inhibitor.");
            else if (g("skin")) L.push("Significant skin disease: prefer IL-17 or IL-23 inhibitor when a biologic is needed.");
            L.push("Screen CV risk, fatty liver, mood.");
          }
          return L;
        });
    },

    mirels(el, U) {
      build(el, U, "Mirels score (long-bone metastasis)", [],
        [["site_ue", "Site: upper limb (1)"], ["site_le", "Site: lower limb (2)"], ["site_pt", "Site: peritrochanteric (3)"], ["pain_mod", "Pain: moderate (2)"], ["pain_func", "Pain: functional / mechanical (3)"], ["les_mix", "Lesion: mixed (2)"], ["les_lytic", "Lesion: lytic (3)"], ["size_mid", "Cortical involvement 1/3–2/3 (2)"], ["size_big", "Cortical involvement &gt; 2/3 (3)"], ["neuro", "Spinal lesion with neurological symptoms"]],
        (v, g) => {
          const L = [];
          if (g("neuro")) { L.push("<b>Spinal lesion with neurology: MSCC pathway — dexamethasone, MRI whole spine within 24 h, oncology/spinal surgery.</b>"); return L; }
          const pick = (a) => { const sel = a.filter(x => g(x[0])); return sel.length > 1 ? NaN : sel.length ? sel[0][1] : 1; };
          const site = pick([["site_ue", 1], ["site_le", 2], ["site_pt", 3]]);
          const pain = pick([["pain_mod", 2], ["pain_func", 3]]);
          const les = pick([["les_mix", 2], ["les_lytic", 3]]);
          const size = pick([["size_mid", 2], ["size_big", 3]]);
          if ([site, pain, les, size].some(isNaN)) { L.push("Tick only one option per category (unticked = 1 point: upper limb, mild pain, blastic, &lt; 1/3)."); return L; }
          const s = site + pain + les + size;
          L.push(`Mirels score ${s}/12 (site ${site}, pain ${pain}, lesion ${les}, size ${size}).`);
          L.push(s >= 9 ? "<b>High fracture risk (≥ 9): orthopaedic referral for prophylactic fixation before radiotherapy.</b>" : s === 8 ? "Borderline (8): clinical judgement; discuss with orthopaedics." : "Low risk (≤ 7): radiotherapy (e.g. single 8 Gy) and analgesia.");
          L.push("Bone-targeted agent (denosumab/zoledronic acid) if indicated — dental review first.");
          return L;
        });
    },

    regiscar(el, U) {
      build(el, U, "RegiSCAR score for DRESS", [["eos", "Eosinophils (×10⁹/L)", "e.g. 1.8"], ["temp", "Max temperature (°C)", "e.g. 38.9"]],
        [["lymph", "Enlarged lymph nodes ≥ 2 sites &gt; 1 cm"], ["atyp", "Atypical lymphocytes"], ["rash50", "Rash &gt; 50% BSA"], ["rashsug", "Rash suggestive (≥ 2: oedema, infiltration, purpura, scaling)"], ["bx", "Biopsy suggesting alternative diagnosis (−1)"], ["org1", "One internal organ involved"], ["org2", "Two or more organs involved"], ["res15", "Resolution ≥ 15 days"], ["neg3", "≥ 3 tests for other causes negative"]],
        (v, g) => {
          const e = v("eos"), t = v("temp"), L = [];
          if ((!isNaN(e) && (e < 0 || e > 50)) || (!isNaN(t) && (t < 33 || t > 43))) return null;
          let s = 0;
          s += !isNaN(t) && t < 38.5 ? -1 : 0;
          if (g("lymph")) s += 1;
          if (!isNaN(e)) s += e >= 1.5 ? 2 : e >= 0.7 ? 1 : 0;
          if (g("atyp")) s += 1;
          if (g("rash50")) s += 1;
          if (g("rashsug")) s += 1;
          if (g("bx")) s -= 1;
          s += g("org2") ? 2 : g("org1") ? 1 : 0;
          s += g("res15") ? 0 : -1;
          if (g("neg3")) s += 1;
          L.push(`RegiSCAR ${s}: ${s < 2 ? "DRESS excluded" : s <= 3 ? "possible DRESS" : s <= 5 ? "probable DRESS" : "definite DRESS"}.`);
          if (s >= 2) L.push("Stop all suspected culprit drugs; avoid new drugs; FBC, LFT, U&E, urine, troponin, TSH.");
          if (s >= 4 && (g("org1") || g("org2"))) L.push("<b>Organ involvement: systemic corticosteroids (e.g. prednisolone 0.5–1 mg/kg/day), slow taper; admit.</b>");
          else if (s >= 2) L.push("No organ involvement: potent topical steroid, emollients, close monitoring.");
          L.push("Note: resolution item scores −1 until ≥ 15 days are reached; reassess.");
          return L;
        });
    },

    gahmon(el, U) {
      build(el, U, "Gender-affirming hormone monitoring", [["hct", "Haematocrit (fraction, e.g. 0.48)", "e.g. 0.49"], ["k", "Potassium (mmol/L)", "e.g. 4.6"], ["prl", "Prolactin (× upper limit of normal)", "e.g. 1.5"], ["sbp", "Systolic BP (mmHg)", "e.g. 132"], ["age", "Age (years)", "e.g. 34"]],
        [["t", "On testosterone"], ["e", "On oestradiol"], ["oral", "Oral (not transdermal) oestrogen"], ["spiro", "On spironolactone"], ["smoke", "Smoker"], ["vte", "Previous VTE / thrombophilia"], ["mood", "Low mood / self-harm thoughts"]],
        (v, g) => {
          const h = v("hct"), k = v("k"), p = v("prl"), b = v("sbp"), a = v("age"), L = [];
          if ((!isNaN(h) && (h < 0.15 || h > 0.75)) || (!isNaN(k) && (k < 1.5 || k > 9)) || (!isNaN(p) && (p < 0 || p > 100)) || (!isNaN(b) && (b < 60 || b > 260)) || (!isNaN(a) && (a < 10 || a > 100))) return null;
          if (!g("t") && !g("e")) L.push("Tick the hormone being used.");
          if (g("t") && !isNaN(h)) L.push(h >= 0.54 ? "<b>Haematocrit ≥ 0.54: hold/reduce testosterone, exclude other causes, specialist review.</b>" : h >= 0.50 ? "Haematocrit 0.50–0.53: consider dose reduction, recheck." : "Haematocrit acceptable.");
          if (g("e")) {
            if (!isNaN(p) && p > 2) L.push("Prolactin &gt; 2× ULN: review dose; consider pituitary imaging if rising/symptoms.");
            if (g("vte") || g("smoke") || (!isNaN(a) && a >= 45) || g("oral")) L.push("VTE risk factors: prefer transdermal oestradiol; stop smoking; specialist review if previous VTE.");
          }
          if (g("spiro") && !isNaN(k)) L.push(k > 5.5 ? "<b>K⁺ &gt; 5.5 on spironolactone: hold, recheck, review.</b>" : "Potassium acceptable on spironolactone.");
          if (!isNaN(b) && b >= 140) L.push("BP ≥ 140: manage hypertension.");
          if (g("mood")) L.push("<b>Assess mood and suicide risk; safety plan; mental health referral.</b>");
          L.push("Monitor every 3 months in year 1, then 6–12 monthly (with specialist plan); lipids, HbA1c, LFT.");
          return L;
        });
    }
  });
})();
