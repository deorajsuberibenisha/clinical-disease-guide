/* Calculators for batch N-61 (6 Dec 2026): itchcheck, aniitch, kpplan, corncheck, chilcheck.
   Every threshold comes from the sources named on the matching page (Merck Manual Professional; MedlinePlus; DermNet). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    itchcheck(el, U) {
      el.innerHTML = `<h4>Itch without an obvious rash: work-up</h4>
<div class="row">${num("age", "Age (years)", "e.g. 68")}${num("wk", "Weeks of itch", "e.g. 8")}</div>
<div class="checks" style="margin-top:8px">${chk("rash", "Primary rash present (not just scratch marks)")}${chk("family", "Family members also itchy / worse at night")}${chk("drug", "New medicine in recent months")}${chk("dry", "Dry skin, worse in winter, mainly legs")}${chk("wtloss", "Weight loss, night sweats, fatigue")}${chk("jaund", "Jaundice, dark urine, pale stool")}${chk("ckd", "Kidney disease / dialysis")}${chk("bath", "Itch after hot bath/shower, high Hb")}${chk("thyroid", "Heat/cold intolerance, palpitations")}${chk("neuro", "Limb numbness, weakness, visual loss")}${chk("thirst", "Thirst, frequent urination")}${chk("preg", "Pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const age = numv(el, U, "age"), wk = numv(el, U, "wk");
        if ([age, wk].some(x => Number.isNaN(x) || (x !== null && x < 0))) { out.innerHTML = ul(["Enter valid numbers."]); return; }
        const L = [];
        if (g("rash")) L.push("A primary rash is present — identify it (eczema, urticaria, scabies, psoriasis, lichen planus…); biopsy lesions of uncertain cause (Merck).");
        if (g("family")) L.push("Itchy household, worse at night: <b>scabies</b> (or lice) — look at finger webs, wrists, genitals; treat contacts together (Merck; MedlinePlus).");
        if (g("drug")) L.push("Recent medicine: stop or swap the suspect (opiates, antibiotics, others) (Merck; MedlinePlus).");
        if (g("dry")) L.push("Dry skin (xerosis/asteatotic eczema), especially older people's legs — emollients, lukewarm short baths (Merck).");
        if (g("preg")) L.push("Pregnancy itch (palms/soles, no rash): check bile acids and LFT for obstetric cholestasis.");
        const flags = ["wtloss", "jaund", "ckd", "thirst", "neuro"].filter(g);
        if (flags.length) L.push("<b>Red flags present</b> — search for a systemic cause (Merck).");
        if (!g("rash") || flags.length || (age !== null && age >= 60)) L.push("Baseline tests: CBC with film and ferritin, liver tests, creatinine/urea, glucose/HbA1c, TSH; consider HIV and hepatitis serology, chest X-ray (Merck: CBC, liver, renal, thyroid; evaluation for cancer).");
        if (g("wtloss") || (age !== null && age >= 60 && !g("dry") && !g("rash"))) L.push("Severe diffuse itch in an older adult or with B symptoms: look for lymphoma/cancer — nodes, spleen, CXR, LDH (Merck).");
        if (g("jaund")) L.push("Cholestatic itch: treat the liver cause; cholestyramine or naltrexone are used (Merck) — specialist.");
        if (g("ckd")) L.push("Uraemic itch: optimise dialysis; gabapentin after dialysis (low dose, titrate) (Merck).");
        if (g("bath")) L.push("Itch after bathing with high Hb: polycythaemia vera — JAK2 (Merck).");
        if (g("thyroid")) L.push("Check thyroid function (Merck).");
        if (g("neuro")) L.push("Neurological symptoms: consider multiple sclerosis or other neuropathic itch (Merck).");
        L.push("Symptom relief: cool/lukewarm baths, mild soap, emollient, avoid wool; non-sedating antihistamine by day (cetirizine) and sedating at night (hydroxyzine — care in older people: falls) (Merck; MedlinePlus).");
        if (wk !== null && wk >= 6) L.push(`${wk} weeks = chronic pruritus — complete the systemic work-up if not done.`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    aniitch(el, U) {
      el.innerHTML = `<h4>Anal itching (pruritus ani) helper</h4>
<div class="row">${sel("who", "Patient", [["adult", "Adult"], ["child", "Child"]])}${num("wk", "Weeks of itch", "e.g. 3")}</div>
<div class="checks" style="margin-top:8px">${chk("night", "Itch worse at night / family members too")}${chk("bleed", "Blood on paper / lump at anus")}${chk("fist", "Discharge, draining opening near anus")}${chk("diar", "Bloody diarrhoea / abdominal cramps")}${chk("wipes", "Uses wipes, scented soap, frequent scrubbing")}${chk("soil", "Leakage of stool / poor cleaning")}${chk("food", "Spicy food, coffee, beer, citrus, chocolate")}${chk("plaque", "Scaly/crusted patch or skin thickening")}${chk("dm", "Diabetes / recent antibiotics")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const who = U.$("[data-k=who]", el).value, wk = numv(el, U, "wk");
        if (Number.isNaN(wk) || (wk !== null && wk < 0)) { out.innerHTML = ul(["Enter valid weeks."]); return; }
        const L = [];
        if (who === "child" || g("night")) L.push("Think <b>pinworms</b> — early-morning sticky-tape test; albendazole (NEML) and treat the household (Merck; MedlinePlus).");
        const red = ["fist", "diar", "plaque"].filter(g);
        if (red.length || g("bleed")) L.push("Red flags (fistula, bloody diarrhoea, haemorrhoids/lump, thickened or scaly skin, soiling): examine, anoscopy/sigmoidoscopy; biopsy any persistent patch (Bowen, Paget disease) (Merck; MedlinePlus).");
        if (g("wipes")) L.push("Over-cleaning or wipes/scented soap: stop them — clean with water-moistened cotton or soft tissue, pat dry (Merck; MedlinePlus).");
        if (g("soil")) L.push("Soiling: improve cleaning after stool; treat haemorrhoids, incontinence; fibre for regular stool (Merck; MedlinePlus).");
        if (g("food")) L.push("Trial of eliminating suspected foods/drinks for 2–3 weeks (Merck; MedlinePlus).");
        if (g("dm")) L.push("Diabetes or antibiotics: look for candida — topical antifungal (e.g. clotrimazole).");
        L.push("General: loose cotton underwear, keep dry (plain cornstarch dusting), do not scratch; hydrocortisone 1% (NEML) ointment up to 4 times daily for &lt; 1 week (Merck); zinc oxide barrier (MedlinePlus).");
        if (wk !== null && wk >= 3) L.push(`${wk} weeks without improvement on self-care: see a doctor for examination and tests (MedlinePlus: 2–3 weeks).`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    kpplan(el, U) {
      el.innerHTML = `<h4>Keratosis pilaris options</h4>
<div class="row">${sel("age", "Age", [["child", "Young child"], ["teen", "Teen / adult"]])}${sel("goal", "Main concern", [["rough", "Rough bumps"], ["red", "Redness (face/arms)"], ["itch", "Itch"]])}</div>
<div class="checks" style="margin-top:8px">${chk("pus", "Pustules / tender red papules")}${chk("eczema", "Eczema or very dry skin")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const L = ["Harmless; often improves with age and in summer; treatment is optional and must be continued — bumps return when stopped (Merck; MedlinePlus)."];
        L.push("Emollient daily: petroleum jelly mixed 1:1 with water, or white soft paraffin (Merck).");
        if (v("age") === "child") L.push("Young children: avoid acid creams (lactic, salicylic) — they sting (Merck).");
        else L.push("Keratolytic: 3–6% salicylic acid in petrolatum/gel, urea or lactic acid cream (Merck; MedlinePlus). Retinoid (tretinoin 0.1%, adapalene) if available (Merck).");
        if (v("goal") === "red") L.push("Redness: short course of mild steroid cream (MedlinePlus); pulsed-dye laser for keratosis pilaris rubra on the face (Merck).");
        if (v("goal") === "itch") L.push("Itch: emollient, mild steroid for flares (MedlinePlus).");
        if (g("pus")) L.push("Pustules: folliculitis can complicate it rarely (Merck) — consider antibiotic if infected.");
        if (g("eczema")) L.push("Associated atopic dermatitis — treat eczema too (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    corncheck(el, U) {
      el.innerHTML = `<h4>Hard skin on the foot: corn, callus or wart?</h4>
<div class="row">${sel("what", "After paring the surface", [["none", "Not pared yet"], ["core", "Yellowish translucent central core, no bleeding"], ["smooth", "Smooth translucent skin, no core"], ["dots", "Black dots / pinpoint bleeding, skin lines interrupted"]])}</div>
<div class="checks" style="margin-top:8px">${chk("dm", "Diabetes, numb feet or poor circulation")}${chk("ulcer", "Broken skin, discharge, redness")}${chk("soft", "Soft white corn between toes")}${chk("bunion", "Bunion, hammer toe or bony prominence")}${chk("shoes", "Tight / narrow shoes")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const w = U.$("[data-k=what]", el).value;
        const L = [];
        if (g("dm")) L.push("<b>Diabetes / neuropathy / poor circulation:</b> no self-treatment with acids or blades — refer for professional foot care; inspect feet daily (Merck; MedlinePlus).");
        if (g("ulcer")) L.push("Ulcer or infection under a callus: professional debridement ± antibiotics; diabetic foot pathway if diabetic (MedlinePlus).");
        if (w === "none") L.push("Pare the surface to tell them apart: corn = yellow translucent core; callus = smooth skin; wart = black dots and bleeding, skin lines broken (Merck).");
        if (w === "dots") L.push("Plantar wart — see viral skin infections page; not a corn (Merck).");
        if (w === "core" || w === "smooth" || g("soft")) {
          L.push(`${w === "core" ? "Corn" : w === "smooth" ? "Callus" : "Soft corn"}: remove pressure — roomy toe-box shoes, doughnut corn pad, moleskin/foam padding, orthotic stopping just behind a plantar lesion (Merck; MedlinePlus).`);
          if (!g("dm")) L.push("Pare after bathing with pumice stone or file; keratolytic (salicylic acid 17–40% plasters, 40% urea) protecting surrounding skin with petroleum jelly (Merck).");
        }
        if (g("bunion")) L.push("Treat the underlying bunion/hammer toe — otherwise it recurs (MedlinePlus); surgery to offload bone rarely needed (Merck).");
        if (g("shoes")) L.push("Discard shoes that hurt the lesion (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    chilcheck(el, U) {
      el.innerHTML = `<h4>Chilblains (pernio) check — Mayo criteria</h4>
<div class="checks">${chk("major", "Red/purple swelling of fingers, toes or ears lasting ≥ 24 h")}${chk("cool", "Started or worse in cool, damp months")}${chk("warm", "Improves with warming and drying")}${chk("biopsy", "Biopsy consistent with pernio")}</div>
<p style="margin:8px 0 4px"><b>Other features</b></p><div class="checks">${chk("smoke", "Smoker")}${chk("thin", "Low weight / poor nutrition")}${chk("ctd", "Joint pain, photosensitive rash, mouth ulcers (lupus?)")}${chk("old", "Older adult, first episode")}${chk("ulcer", "Blistering or ulceration")}${chk("recur", "Recurs every winter")}${chk("wet", "Feet wet and cold for hours / days (trench foot)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const minor = ["cool", "warm", "biopsy"].filter(g).length;
        const L = [];
        if (g("wet")) L.push("Prolonged wet cold (< 15 °C): <b>immersion (trench) foot</b> — treat hypothermia first, passive rewarming, elevate, sterile dressings; neuropathic pain may follow (amitriptyline, then gabapentin) (Merck).");
        if (g("major") && minor >= 1) L.push(`<b>Meets Mayo criteria for chilblains</b> (major + ${minor} minor) (DermNet).`);
        else if (g("major")) L.push("Major criterion only — needs ≥ 1 minor criterion (cool months, improves with warming, histology) (DermNet).");
        else { L.push("Tick the major criterion if present."); out.innerHTML = ul(L); return; }
        L.push("Treat: keep warm and dry (gloves, socks, warm dry rooms), avoid smoking, exercise; usually resolves in 1–3 weeks (Merck; DermNet).");
        L.push("Itch/pain: topical steroid (e.g. betamethasone valerate 0.1% twice daily) (DermNet; Merck).");
        if (g("recur") || g("ulcer")) L.push("Severe or recurrent: nifedipine 20–60 mg daily (NEML 20 mg SR) through winter — speeds healing, reduces relapse (DermNet; Merck). Pentoxifylline is an alternative.");
        if (g("ctd") || g("old")) L.push("Look for secondary cause: CBC, ANA, RF, antiphospholipid antibodies, complement, protein electrophoresis, cold agglutinins/cryoglobulins — chilblain lupus, blood disorders (DermNet; Merck).");
        if (g("smoke")) L.push("Stop smoking — a vasoconstrictor and risk factor (DermNet; Merck).");
        if (g("thin")) L.push("Low body weight and poor nutrition are risk factors — address them (DermNet).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
