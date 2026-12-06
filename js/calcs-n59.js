/* Calculators for batch N-59 (6 Dec 2026): crpsbudapest, buddplan, erythrocheck, handderm, dropcheck.
   Every threshold comes from the sources named on the matching page (Merck Manual Professional; MedlinePlus; DermNet). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    crpsbudapest(el, U) {
      const cats = [["sen", "Sensory: hyperaesthesia / allodynia"], ["vas", "Vasomotor: temperature or colour asymmetry"], ["sud", "Sudomotor/oedema: sweating change or swelling"], ["mot", "Motor/trophic: weakness, tremor, dystonia, stiffness, skin/hair/nail change"]];
      el.innerHTML = `<h4>Budapest clinical criteria for CRPS</h4>
<div class="checks">${chk("disp", "Continuing pain disproportionate to the inciting event")}${chk("other", "Another diagnosis better explains it")}${chk("nerve", "Known peripheral nerve injury")}</div>
<p style="margin:8px 0 4px"><b>Symptoms the patient reports</b></p><div class="checks">${cats.map(([k, t]) => chk("s" + k, t)).join("")}</div>
<p style="margin:8px 0 4px"><b>Signs you find on examination</b> (e.g. allodynia to light touch; > 1 °C temperature difference)</p><div class="checks">${cats.map(([k, t]) => chk("g" + k, t)).join("")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const ks = ["sen", "vas", "sud", "mot"];
        const s = ks.filter(k => g("s" + k)).length, sg = ks.filter(k => g("g" + k)).length;
        const L = [`Symptom categories: <b>${s}/4</b> (need ≥ 3). Sign categories: <b>${sg}/4</b> (need ≥ 2) (Merck; Harden 2007).`];
        const meets = g("disp") && s >= 3 && sg >= 2;
        if (meets && !g("other")) {
          L.push(`<b>Meets Budapest criteria — CRPS type ${g("nerve") ? "II (nerve injury)" : "I (no nerve injury)"}.</b>`);
          L.push("Start early: education, physiotherapy/occupational therapy aimed at using the limb (desensitisation, graded movement, mirror therapy 30 min/day for 4 weeks), neuropathic analgesic (amitriptyline, gabapentin) or short NSAID course; consider bisphosphonate in early CRPS with abnormal bone scan; psychological support; pain-clinic referral for blocks or neuromodulation if not improving (Merck; MedlinePlus).");
        } else if (meets && g("other")) {
          L.push("Criteria met, but another disorder may explain it — treat that first; CRPS is 'possible/probable' (Merck).");
        } else {
          L.push(g("disp") ? "Does not meet the criteria — look for other causes (infection, DVT, fracture, arthritis, neuropathy) and re-examine." : "Tick whether pain is disproportionate to the injury.");
        }
        L.push("Symptoms that are bilateral from the start suggest a different diagnosis (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    buddplan(el, U) {
      el.innerHTML = `<h4>Budd-Chiari syndrome: next steps</h4>
<div class="row">${sel("tempo", "Onset", [["acute", "Acute (≤ 4 weeks)"], ["chronic", "Weeks–months / chronic"]])}</div>
<div class="checks" style="margin-top:8px">${chk("cirr", "Cirrhosis already present")}${chk("alf", "Liver failure: encephalopathy, high INR")}${chk("enceph", "Hepatic encephalopathy now")}${chk("web", "IVC web or short stenosis on imaging")}${chk("mpn", "Polycythaemia / myeloproliferative disorder")}${chk("preg", "Pregnancy or oral contraceptive")}${chk("thromb", "Known thrombophilia / antiphospholipid / PNH")}${chk("bleed", "Variceal bleeding")}${chk("hcc", "Liver mass (tumour invading vein)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const acute = U.$("[data-k=tempo]", el).value === "acute";
        const L = ["Confirm with Doppler ultrasound of hepatic veins and IVC; MRA/CT if unclear (Merck; MedlinePlus)."];
        if (g("hcc")) L.push("Tumour invasion (HCC, renal cell carcinoma): oncology pathway; anticoagulation decisions are individual (Merck).");
        L.push("Find the cause: CBC (polycythaemia), JAK2 where available, antiphospholipid antibodies, protein C/S, antithrombin, factor V Leiden, PNH screen; stop oestrogen pill (Merck; MedlinePlus).");
        L.push("<b>Anticoagulate</b> (heparin then warfarin) unless contraindicated — long-term anticoagulation prevents recurrence (Merck; MedlinePlus).");
        if (g("bleed")) L.push("Control variceal bleeding first (endoscopic therapy) before full anticoagulation decisions.");
        if (acute && !g("cirr")) L.push("Acute (within about 4 weeks) without cirrhosis: refer for thrombolysis ± angioplasty/stent (Merck).");
        if (g("web")) L.push("IVC web or short stenosis: percutaneous balloon angioplasty with stent (common in Asia) (Merck).");
        if (!g("web")) L.push("If angioplasty is not feasible: TIPS or surgical shunt (Merck).");
        if (g("enceph")) L.push("Encephalopathy present: portosystemic shunts usually avoided — may worsen liver function (Merck).");
        if (g("alf") || g("cirr")) L.push("Fulminant failure or decompensated cirrhosis: liver transplant assessment (Merck; MedlinePlus).");
        L.push("Treat ascites (diuretics, paracentesis) and varices as in cirrhosis. Untreated complete obstruction is usually fatal in 3–5 years (Merck).");
        if (g("mpn")) L.push("Myeloproliferative disorder: haematology for cytoreduction.");
        if (g("preg")) L.push("Pregnancy: LMWH (warfarin is teratogenic); obstetric and hepatology care.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    erythrocheck(el, U) {
      el.innerHTML = `<h4>Red, scaling skin all over: erythroderma check</h4>
<div class="row">${num("bsa", "Body surface red (%)", "e.g. 85")}${num("temp", "Temperature (°C)", "e.g. 36.0")}${num("hr", "Heart rate (/min)", "e.g. 110")}${num("sez", "Sézary cells on film (%)", "if known")}</div>
<div class="checks" style="margin-top:8px">${chk("drug", "New medicine in the last 2 months")}${chk("pso", "Psoriasis — recently stopped oral steroid")}${chk("atop", "Known eczema")}${chk("nodes", "Enlarged lymph nodes / weight loss")}${chk("dry", "Dehydrated / low urine output")}${chk("inf", "Crusting, pus, fever")}${chk("hiv", "HIV risk / positive")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const bsa = numv(el, U, "bsa"), t = numv(el, U, "temp"), hr = numv(el, U, "hr"), sz = numv(el, U, "sez");
        if ([bsa, t, hr, sz].some(x => Number.isNaN(x) || (x !== null && x < 0)) || (bsa !== null && bsa > 100) || (sz !== null && sz > 100)) { out.innerHTML = ul(["Enter valid numbers (percentages 0–100)."]); return; }
        const L = [];
        if (bsa === null) { out.innerHTML = ul(["Enter the % of body surface that is red."]); return; }
        if (bsa > 70) L.push(`${bsa}% red: <b>erythroderma</b> (Merck > 70%; DermNet ≥ 90%${bsa < 90 ? " — meets Merck but not DermNet definition" : ""}).`);
        else L.push(`${bsa}% red: below the erythroderma threshold (> 70%) — manage the underlying rash, but watch for spread.`);
        const unwell = (t !== null && (t < 36 || t >= 38)) || (hr !== null && hr > 100) || g("dry") || g("inf");
        if (bsa > 70) {
          L.push(unwell ? "<b>Admit</b> — temperature, fluid, cardiac and infection risk (Merck; DermNet)." : "Admission is often needed; erythroderma can be life-threatening (Merck).");
          if (t !== null && t < 36) L.push("Hypothermia: heat loss through dilated skin — warm room, blankets (DermNet).");
          if (hr !== null && hr > 100) L.push("Tachycardia: dehydration or high-output heart failure (DermNet) — fluids, check albumin and electrolytes.");
          L.push("Supportive: fluid and electrolyte balance, nutrition, emollient (white soft paraffin), wet wraps, mild topical steroid such as 1–2.5% hydrocortisone ointment; antibiotics only for infection (Merck; DermNet).");
          if (g("drug")) L.push("<b>Stop the suspect medicine(s)</b> — drug eruption is a leading cause (Merck; DermNet). Check for DRESS (fever, eosinophilia, liver).");
          if (g("pso")) L.push("Psoriatic erythroderma after steroid withdrawal: avoid systemic steroids; specialist — acitretin or methotrexate (DermNet).");
          if (g("atop")) L.push("Atopic erythroderma: topical ± systemic steroids (DermNet).");
          if (g("nodes") || (sz !== null && sz > 20)) L.push(`Possible cutaneous T-cell lymphoma / Sézary syndrome${sz !== null && sz > 20 ? ` (Sézary cells ${sz}% > 20%)` : ""}: skin biopsy, T-cell receptor studies — haematology/dermatology (DermNet; Merck).`);
          if (g("hiv")) L.push("Test for HIV — listed systemic cause (DermNet).");
          L.push("Blood tests: CBC with eosinophils, electrolytes, albumin, CRP; skin biopsy (may need repeating) (Merck; DermNet). About 30% stay idiopathic (DermNet).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    handderm(el, U) {
      el.innerHTML = `<h4>Hand and foot dermatitis / pompholyx helper</h4>
<div class="row">${sel("sev", "Severity", [["mild", "Mild: few vesicles, scaling"], ["mod", "Moderate: many vesicles, cracks, sleep disturbed"], ["sev", "Severe: large blisters (pompholyx), cannot work"]])}</div>
<div class="checks" style="margin-top:8px">${chk("annular", "Ring-shaped edge, one hand / feet with toe-web scaling")}${chk("plaque", "Sharp-edged plaques, sterile pustules, nail pits")}${chk("wet", "Frequent water / detergent / wet work")}${chk("metal", "Cement, nickel, chromium or cobalt exposure")}${chk("inf", "Pus, crusts, spreading redness")}${chk("chemo", "On capecitabine / 5-FU / other chemotherapy")}${chk("atopy", "Eczema, hay fever or asthma")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const sev = U.$("[data-k=sev]", el).value;
        const L = [];
        if (g("annular")) L.push("Annular edge or one-hand pattern: think tinea — skin scraping/KOH before steroids (Merck).");
        if (g("plaque")) L.push("Sharply demarcated plaques with sterile pustules: palmoplantar psoriasis (Merck) — see psoriasis page.");
        if (g("chemo")) L.push("Tender symmetrical palm/sole redness on chemotherapy: hand-foot syndrome — oncology team (Merck).");
        L.push("All: avoid irritants — gloves (cotton under rubber) for wet work, soap substitute, frequent emollient such as white soft paraffin (Merck; MedlinePlus).");
        if (g("wet") || g("metal")) L.push("Wet work or metal/cement exposure: patch testing for allergic contact dermatitis; occupational advice (Merck; MedlinePlus).");
        if (sev === "mild") L.push("Mild: moderate-potency topical steroid for 1–2 weeks; antihistamine at night for itch (Merck; MedlinePlus).");
        if (sev === "mod") L.push("Moderate: potent topical steroid (betamethasone dipropionate 0.05%, NEML) on hands/feet for up to 2 weeks, then step down; cool compresses on blisters (Merck).");
        if (sev === "sev") L.push("Severe pompholyx: potent/very potent steroid (clobetasol 0.05%, NEML) short course; short course of oral prednisolone for severe flares; dermatology for phototherapy (narrow-band UVB / soak PUVA) or ciclosporin, methotrexate, mycophenolate if recurrent (Merck).");
        if (g("inf")) L.push("Secondary infection: topical or oral antibiotic (e.g. cloxacillin) (Merck).");
        if (g("atopy")) L.push("Atopic background: long-term emollient and trigger control reduce flares.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    dropcheck(el, U) {
      el.innerHTML = `<h4>Foot drop or wrist drop: where is the lesion?</h4>
<div class="row">${sel("type", "Problem", [["none", "Choose…"], ["foot", "Foot drop (cannot lift foot)"], ["wrist", "Wrist drop (cannot lift wrist/fingers)"]])}${num("wk", "Weeks since onset", "e.g. 3")}</div>
<div class="checks" style="margin-top:8px">${chk("hipab", "Weak hip abduction (foot drop)")}${chk("inv", "Weak foot inversion (foot drop)")}${chk("back", "Back pain / sciatica")}${chk("triceps", "Weak elbow extension (wrist drop)")}${chk("neck", "Neck pain / reflex change")}${chk("press", "Leg crossing, squatting, cast, coma, arm over chair, crutch")}${chk("frac", "Fracture of fibula / humerus shaft")}${chk("thin", "Recent weight loss / very thin")}${chk("dm", "Diabetes / leprosy patch / other neuropathy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const t = U.$("[data-k=type]", el).value, wk = numv(el, U, "wk");
        if (Number.isNaN(wk) || (wk !== null && wk < 0)) { out.innerHTML = ul(["Enter valid weeks."]); return; }
        if (t === "none") { out.innerHTML = ul(["Choose foot drop or wrist drop."]); return; }
        const L = [];
        if (t === "foot") {
          if (g("hipab") || g("inv") || g("back")) L.push("Hip-abduction or inversion weakness or back pain points to <b>L5 radiculopathy</b> rather than a peroneal palsy (Merck) — spine examination ± MRI.");
          else L.push("Ankle dorsiflexion + eversion weakness with numb dorsum of foot/first web space: <b>common peroneal palsy</b> at the fibular neck (Merck).");
          L.push("Care: stop leg crossing and prolonged squatting, pad the knee, loosen tight casts/boots; ankle-foot brace or splint for foot drop; physiotherapy (MedlinePlus; Merck).");
        } else {
          if (g("triceps") || g("neck")) L.push("Weak triceps or neck signs: lesion higher — axilla (crutch) or C7 radiculopathy (Merck; MedlinePlus).");
          else L.push("Wrist and finger extensor weakness with numb back of thumb web: <b>radial palsy</b> at the spiral groove ('Saturday night palsy') (Merck).");
          L.push("Care: wrist splint in extension to keep function and prevent contracture; avoid pressure on the upper arm; physiotherapy (MedlinePlus; Merck).");
        }
        if (g("frac")) L.push("After fracture: orthopaedic review — nerve may be trapped or injured.");
        if (g("dm") || g("thin")) L.push("Look for a systemic cause: diabetes, weight loss, leprosy (thickened nerves, skin patches), vasculitis, alcohol (MedlinePlus).");
        if (g("press") && !g("frac")) L.push("Pressure palsy: most recover over weeks to months once pressure stops (Merck; MedlinePlus).");
        if (wk !== null && wk >= 6) L.push(`${wk} weeks without recovery: nerve conduction / EMG; refer — surgery if a fixed compression or axonal damage is found (Merck; MedlinePlus).`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
