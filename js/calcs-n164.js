/* Calculators for batch N-164 (22 Dec 2026): abpicalc, pncheck, striaecheck, hypigcheck, heelcheck.
   Sources as named on each page: NICE/NHS Scotland/Manchester ABPI bands; PN reviews; StatPearls/BJD striae; PIH reviews; BPAC/NHS heel fissures. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    abpicalc(el, U) {
      el.innerHTML = `<h4>ABPI and compression safety</h4>
<div class="row">${num("ra", "Right brachial systolic", "e.g. 140")}${num("la", "Left brachial systolic", "e.g. 136")}${num("dp", "Ankle DP systolic (ulcer leg)", "e.g. 130")}${num("pt", "Ankle PT systolic (ulcer leg)", "e.g. 126")}</div>
<div class="checks">${chk("dm", "Diabetes / CKD / rheumatoid (calcified arteries)")}${chk("rest", "Rest pain / night pain relieved by hanging leg")}${chk("gang", "Gangrene or necrotic base")}${chk("cell", "Spreading redness, fever")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const ra = v("ra"), la = v("la"), dp = v("dp"), pt = v("pt"), L = [];
        const all = [ra, la, dp, pt].filter(x => !isNaN(x));
        if (all.some(x => x < 20 || x > 300)) { out.innerHTML = ul(["Check values."]); return; }
        const arm = Math.max(isNaN(ra) ? 0 : ra, isNaN(la) ? 0 : la), ank = Math.max(isNaN(dp) ? 0 : dp, isNaN(pt) ? 0 : pt);
        if (g("rest") || g("gang")) L.push("<b>Arterial signs</b>: no compression; urgent vascular referral.");
        if (g("cell")) L.push("Spreading infection: treat cellulitis before compression.");
        if (!arm || !ank) { L.push("Enter highest brachial and ankle pressures."); out.innerHTML = ul(L); return; }
        const a = ank / arm;
        L.push(`ABPI = ${ank}/${arm} = <b>${a.toFixed(2)}</b>.`);
        if (a > 1.3) L.push("&gt; 1.3: incompressible (calcified) arteries — ABPI unreliable; toe pressures/duplex; vascular referral before compression.");
        else if (a >= 0.8) L.push(g("rest") || g("gang") ? "ABPI normal-range but arterial signs — do not compress until vascular review." : "0.8–1.3: <b>full compression</b> acceptable if venous ulcer and no arterial signs.");
        else if (a >= 0.6) L.push("0.6–0.79: mixed disease — <b>reduced compression only after specialist advice</b>; vascular referral.");
        else L.push("&lt; 0.6: significant arterial disease — <b>no compression</b>; vascular referral" + (a < 0.5 ? " (urgent; critical ischaemia possible)" : "") + ".");
        if (g("dm") && a >= 0.8) L.push("Diabetes/CKD: ABPI may be falsely normal — confirm with toe pressures or waveforms.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pncheck(el, U) {
      el.innerHTML = `<h4>Prurigo nodularis — workup and step-up</h4>
<div class="row">${num("itch", "Itch score (0–10)", "e.g. 8")}${num("wk", "Weeks on potent topical steroid", "e.g. 8")}</div>
<div class="checks">${chk("burrow", "Burrows / family itching")}${chk("atopy", "History of eczema/atopy")}${chk("ckd", "CKD / dialysis")}${chk("liver", "Liver disease / jaundice")}${chk("hiv", "HIV risk or positive")}${chk("dm", "Diabetes / thyroid disease")}${chk("mood", "Low mood / poor sleep")}${chk("sev", "Widespread nodules, disabling")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const it = parseFloat(U.$("[data-k=itch]", el).value), wk = parseFloat(U.$("[data-k=wk]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(it) && (it < 0 || it > 10)) || (!isNaN(wk) && (wk < 0 || wk > 520))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("burrow")) L.push("<b>Exclude nodular scabies</b> first — treat patient and contacts.");
        L.push("Workup: FBC, renal and liver function, HbA1c, TSH, ferritin, HIV, hepatitis B/C.");
        const causes = [["ckd", "CKD — gabapentin at reduced dose, check dialysis adequacy"], ["liver", "cholestasis — treat liver disease"], ["hiv", "HIV — ART often improves itch"], ["dm", "metabolic — control diabetes/thyroid"], ["atopy", "atopic background — emollients, eczema care"], ["mood", "mood/sleep — treat depression; sedating options at night"]].filter(c => g(c[0])).map(c => c[1]);
        if (causes.length) L.push("Address: " + causes.join("; ") + ".");
        let step = "Step 1: emollients, short nails, potent topical steroid ± occlusion or intralesional triamcinolone.";
        if ((!isNaN(wk) && wk >= 8 && (isNaN(it) || it >= 4)) || g("sev")) step = "Step 2: dermatology — narrowband UVB, gabapentin/pregabalin, low-dose antidepressant; methotrexate/ciclosporin; dupilumab or nemolizumab where available.";
        L.push(`<b>${step}</b>`);
        if (!isNaN(it)) L.push(`Itch ${it}/10 — ${it >= 7 ? "severe" : it >= 4 ? "moderate" : "mild"}; track at each visit.`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    striaecheck(el, U) {
      el.innerHTML = `<h4>Stretch marks — reassure or investigate?</h4>
<div class="checks">${chk("preg", "Pregnancy / recent pregnancy")}${chk("pub", "Puberty growth spurt")}${chk("wt", "Rapid weight gain / bodybuilding")}${chk("red", "Red-purple (early)")}${chk("wide", "Wide (&gt; 1 cm) purple striae")}${chk("ster", "Topical/oral steroid use (incl. fairness creams)")}${chk("htn", "Hypertension / diabetes")}${chk("bruise", "Easy bruising / thin skin")}${chk("prox", "Proximal weakness / moon face")}${chk("marf", "Tall, long fingers, lax joints")}${chk("bf", "Pregnant or breastfeeding now")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const cush = ["wide", "htn", "bruise", "prox"].filter(g).length;
        if (cush >= 2 && !g("ster")) L.push("<b>Screen for Cushing syndrome</b> (overnight dexamethasone suppression or 24-h urinary cortisol).");
        if (g("ster")) L.push("<b>Steroid-related striae</b>: stop unprescribed steroid creams; review steroid need" + (cush >= 2 ? "; iatrogenic Cushing likely" : "") + ".");
        if (g("marf")) L.push("Marfan/hypermobility features: refer for assessment (echo, eye check).");
        if (!L.length) L.push(["preg", "pub", "wt"].some(g) ? "Physiological striae: reassure — fade over time." : "Tick features.");
        if (g("red") && !g("bf")) L.push("Early red striae: topical tretinoin 0.05–0.1% nightly for months may improve (contraception advice).");
        if (g("red") && g("bf")) L.push("Pregnant/breastfeeding: avoid tretinoin; moisturiser for comfort only.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hypigcheck(el, U) {
      el.innerHTML = `<h4>Hyperpigmentation — likely cause</h4>
<div class="checks">${chk("gen", "Generalised darkening")}${chk("crease", "Palmar creases, gums or scars dark")}${chk("tired", "Tiredness, dizziness, weight loss, salt craving")}${chk("prev", "At site of previous rash/acne/injury")}${chk("face", "Symmetrical cheeks/forehead")}${chk("neck", "Velvety neck/armpits")}${chk("fde", "Same round patch recurs after a medicine")}${chk("drug", "Long-term amiodarone/minocycline/antimalarial/chemo")}${chk("cream", "Fairness/steroid cream use")}${chk("knuck", "Dark knuckles with anaemia/numbness")}${chk("change", "Irregular, changing or bleeding spot")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("change")) L.push("<b>Changing irregular pigmented lesion</b>: refer for dermoscopy/biopsy (melanoma).");
        if ((g("gen") && g("crease")) || (g("crease") && g("tired"))) L.push("<b>Addison disease possible</b>: Na, K, glucose, 9 am cortisol/short Synacthen; urgent if unwell.");
        if (g("knuck")) L.push("B12 deficiency: check B12, FBC.");
        if (g("drug")) L.push("Drug-induced pigmentation: review drug with prescriber; slow fading after stopping.");
        if (g("fde")) L.push("Fixed drug eruption: identify and avoid the drug (often NSAIDs, sulfonamides, tetracyclines).");
        if (g("neck")) L.push("Acanthosis nigricans: check weight, HbA1c, insulin resistance.");
        if (g("face")) L.push("Melasma: sunscreen, hydroquinone/azelaic acid; avoid triggers.");
        if (g("prev")) L.push("Post-inflammatory hyperpigmentation: control underlying condition, daily sunscreen; fades over months.");
        if (g("cream")) L.push("Stop fairness/steroid creams — they cause atrophy, acne, ochronosis and rebound pigment.");
        if (g("gen") && !g("crease") && !g("drug")) L.push("Generalised without obvious cause: check renal and liver function, ferritin/transferrin saturation, B12, cortisol.");
        if (!L.length) L.push("Tick features.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    heelcheck(el, U) {
      el.innerHTML = `<h4>Cracked heels — severity and care</h4>
<div class="checks">${chk("deep", "Deep cracks / bleeding")}${chk("pain", "Painful when walking")}${chk("dm", "Diabetes")}${chk("numb", "Numb feet / reduced sensation")}${chk("inf", "Redness, swelling or pus")}${chk("scale", "Scaly/itchy soles or between toes")}${chk("plaque", "Psoriasis/eczema elsewhere")}${chk("cold", "Cold intolerance, weight gain, constipation")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const risk = g("dm") || g("numb");
        if (g("inf")) L.push(`<b>Infected fissure</b>: oral antibiotic (cloxacillin)${risk ? "; treat as diabetic foot infection — same-day assessment" : ""}.`);
        if (risk && (g("deep") || g("inf"))) L.push("<b>High-risk foot</b>: foot clinic/podiatry; dressing; do not self-cut skin; daily inspection.");
        else if (risk) L.push("Diabetes/neuropathy: urea 10–25% daily, check feet daily, annual foot review.");
        L.push(g("deep") ? "Severe: urea 25% twice daily, pumice after soaking, consider liquid adhesive/hydrocolloid to close cracks; socks overnight." : "Mild: soak, pat dry, pumice gently, urea 10% twice daily, closed-heel shoes.");
        if (g("scale")) L.push("Possible tinea pedis: topical clotrimazole 2–4 weeks; KOH if unsure.");
        if (g("plaque")) L.push("Psoriasis/eczema: topical steroid plus emollient may be needed.");
        if (g("cold")) L.push("Check TSH (hypothyroidism worsens dry skin).");
        if (g("numb") && !g("dm")) L.push("Numbness without diabetes: check glucose and look for leprosy (thickened nerves, patches).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
