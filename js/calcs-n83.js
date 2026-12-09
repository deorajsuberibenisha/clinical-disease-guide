/* Calculators for batch N-83 (9 Dec 2026): onplan, rvoplan, craoplan, orbitplan, endoplan.
   Sources as named on each page: Merck optic neuritis (Apr 2026), EyeWiki demyelinating optic neuritis (ONTT), EyeWiki CRVO/BRVO
   (2026), Merck retinal artery occlusion (Jun 2026), Merck + EyeWiki orbital cellulitis, Bhutan STG/WHO meningitis doses,
   Merck + EyeWiki endophthalmitis (EVS). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r0 = x => Math.round(x);

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    onplan(el, U) {
      el.innerHTML = `<h4>Optic neuritis: typical or atypical?</h4>
<div class="checks">${chk("bilat", "Both eyes")}${chk("nopain", "No pain")}${chk("severe", "Severe loss (e.g. counting fingers or worse)")}${chk("norecov", "No recovery after 3 weeks")}${chk("age50", "Age over 50")}${chk("infect", "Signs of infection or systemic disease")}</div>
<div class="row">${sel("mri", "Baseline brain MRI", [["na", "Not done yet"], ["0", "No white-matter lesions"], ["1", "≥ 1 typical lesion"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, m = U.$("[data-k=mri]", el).value, L = [];
        const atyp = ["bilat", "nopain", "severe", "norecov", "age50", "infect"].filter(g);
        if (atyp.length) {
          L.push(`<b>Atypical features (${atyp.length})</b> — test AQP4 and MOG antibodies; look for infection, SLE, drugs (Merck).`);
          if (g("age50")) L.push("Over 50: think ischaemic optic neuropathy or giant cell arteritis — ESR/CRP.");
          if (g("severe") || g("norecov")) L.push("Severe or not recovering: high-dose steroids early; plasma exchange if no recovery (Merck).");
        } else L.push("<b>Typical optic neuritis</b> — most recover significantly in 2–3 months (Merck).");
        L.push("Steroid option: <b>methylprednisolone 1000 mg IV daily × 3 days, then 11-day oral taper</b> (EyeWiki) — faster recovery, same final vision. <b>Never low-dose oral prednisone alone</b> (Merck).");
        if (m === "na") L.push("Order gadolinium MRI brain and orbits (Merck).");
        else if (m === "0") L.push("No MRI lesions: MS risk 25% at 15 years (EyeWiki, ONTT).");
        else L.push("≥ 1 lesion: MS risk 72% at 15 years (EyeWiki, ONTT) — neurology referral.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rvoplan(el, U) {
      el.innerHTML = `<h4>Retinal vein occlusion: work-up and follow-up</h4>
<div class="row">${sel("type", "Type", [["crvo-n", "CRVO, non-ischaemic"], ["crvo-i", "CRVO, ischaemic (VA &lt; 20/200, RAPD)"], ["brvo", "BRVO"]])}</div>
<div class="checks">${chk("young", "Under 50 years")}${chk("bilat", "Both eyes / previous thrombosis / family history")}${chk("oedema", "Macular oedema on OCT")}${chk("ocp", "Young woman on oral contraceptive pill")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, t = U.$("[data-k=type]", el).value, L = [];
        L.push("All: blood pressure, glucose, cholesterol, FBC, ESR, renal function, thyroid, protein electrophoresis, ECG; eye pressure (EyeWiki).");
        if (g("young") || g("bilat")) L.push("Extended screen: thrombophilia, autoantibodies, homocysteine, syphilis serology, ACE, carotid duplex (EyeWiki).");
        if (g("ocp")) L.push("Oral contraceptive pill is the commonest association in young women (EyeWiki) — review with patient.");
        if (g("oedema")) L.push("<b>Anti-VEGF injections</b> first line; monthly OCT (EyeWiki).");
        if (t === "crvo-i") L.push("<b>Ischaemic CRVO</b>: monthly review for 6 months with gonioscopy — rubeosis in ~50% at 2–4 months ('90-day glaucoma'); follow up to 2 years (EyeWiki).");
        else if (t === "crvo-n") L.push((g("oedema") ? "" : "No oedema: review at 4–6 weeks. ") + "15% become ischaemic within 4 months (EyeWiki).");
        else L.push("BRVO: grid laser if perfused oedema with VA ≤ 20/40 not improving at 3 months; scatter laser if new vessels (EyeWiki).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    craoplan(el, U) {
      el.innerHTML = `<h4>Retinal artery occlusion: first steps</h4>
<div class="row">${num("hrs", "Hours since vision loss", "e.g. 3")}${num("age", "Age (years)", "e.g. 68")}</div>
<div class="checks">${chk("gca", "Headache, scalp tenderness, jaw claudication or fatigue")}${chk("plaque", "Embolic plaque seen in an artery")}${chk("af", "Irregular pulse / known AF or valve disease")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const h = numv(el, U, "hrs"), a = numv(el, U, "age");
        if (h === null || a === null) { out.innerHTML = ul(["Enter hours since onset and age."]); return; }
        if (isNaN(h) || h < 0 || h > 720) { out.innerHTML = ul(["Enter hours between 0 and 720."]); return; }
        if (isNaN(a) || a < 1 || a > 110) { out.innerHTML = ul(["Enter an age between 1 and 110 years."]); return; }
        if (a > 50 && !g("plaque")) L.push("<b>ESR, CRP, platelets now</b> (Merck)" + (g("gca") ? " — GCA symptoms: <b>high-dose steroids at once</b>." : "."));
        else if (a > 50 && g("gca")) L.push("GCA symptoms: ESR/CRP and high-dose steroids at once (Merck).");
        if (h <= 24) L.push("<b>Within 24 h</b>: timolol 0.5% drops, acetazolamide 500 mg IV or orally, intermittent ocular massage; urgent ophthalmology/stroke centre (Merck)." + (h <= 6 ? " Early hours: ask the stroke centre about thrombolysis (evidence limited — Merck)." : ""));
        else L.push("Beyond 24 h: eye-pressure measures not indicated (Merck); focus on cause and stroke prevention.");
        L.push("Stroke work-up: carotid Doppler, echocardiography, ECG, BP, glucose, lipids — stroke risk highest in first weeks (Merck).");
        if (g("af")) L.push("Cardiac source likely — anticoagulation decision with stroke team.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    orbitplan(el, U) {
      el.innerHTML = `<h4>Preseptal or orbital cellulitis?</h4>
<div class="checks">${chk("prop", "Eye pushed forward (proptosis)")}${chk("mov", "Painful or limited eye movement")}${chk("vis", "Reduced vision or RAPD")}${chk("cant", "Cannot examine (lids shut, young child)")}${chk("cns", "Headache, drowsiness, both eyes")}${chk("dental", "Dental source or trauma")}${chk("pen", "Penicillin allergy")}</div>
<div class="row">${num("age", "Age (years)", "e.g. 6")}${num("wt", "Weight (kg)", "e.g. 20")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const a = numv(el, U, "age"), w = numv(el, U, "wt");
        if (a === null || w === null) { out.innerHTML = ul(["Enter age and weight."]); return; }
        if (isNaN(a) || a < 0 || a > 110) { out.innerHTML = ul(["Enter an age between 0 and 110 years."]); return; }
        if (isNaN(w) || w < 1 || w > 200) { out.innerHTML = ul(["Enter a weight between 1 and 200 kg."]); return; }
        const orbital = g("prop") || g("mov") || g("vis") || g("cant") || g("cns");
        if (!orbital) {
          L.push("<b>Preseptal cellulitis</b> — eye white, vision and movement normal (Merck).");
          L.push(g("pen") ? "Penicillin allergy: discuss alternative with senior/pharmacist (sources read name amoxicillin–clavulanate only)." : "Oral amoxicillin–clavulanate (Merck); review in 24 h; admit for IV if unwell.");
        } else {
          L.push("<b>Orbital cellulitis likely</b> — admit, CT orbits/sinuses (Merck).");
          const cd = a >= 18 ? "2 g IV 12-hourly" : `${r0(Math.min(100 * w, 4000))} mg/day IV (100 mg/kg/day)`;
          L.push(`<b>Ceftriaxone ${cd}</b> — meningitis dose (Merck; Bhutan STG/WHO).` + (g("pen") ? " Severe penicillin allergy: senior advice before cephalosporin." : ""));
          if (g("dental")) L.push("Add metronidazole (anaerobes, dental — Merck); vancomycin if trauma/MRSA risk (Merck).");
          if (g("vis")) L.push("<b>Vision threatened</b> — urgent ENT/eye surgical opinion (Merck).");
          if (g("cns")) L.push("Cavernous sinus thrombosis or meningitis — MRI, lumbar puncture (Merck; EyeWiki).");
          L.push("Oral switch only after 48 h of clear improvement (EyeWiki).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    endoplan(el, U) {
      el.innerHTML = `<h4>Endophthalmitis: what next?</h4>
<div class="row">${sel("set", "Setting", [["postop", "After eye surgery"], ["trauma", "After penetrating injury"], ["endo", "No surgery — blood-borne (endogenous)"], ["prophyl", "Open-globe injury, no infection yet"]])}${sel("va", "Vision", [["hm", "Hand movements or better"], ["lp", "Light perception only"]])}</div>
<div class="checks">${chk("pen", "Penicillin allergy")}${chk("fungal", "Fungal suspected (plant injury, yeast in blood, IV drugs)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, s = U.$("[data-k=set]", el).value, v = U.$("[data-k=va]", el).value, L = [];
        if (s === "prophyl") { out.innerHTML = ul(["Prophylaxis: <b>cefazolin 1 g IV 6-hourly for 48–72 h, then oral moxifloxacin for 7 days</b> (EyeWiki); urgent repair."]); return; }
        L.push("<b>Same-day ophthalmologist</b>: vitreous tap for Gram stain and culture (Merck).");
        L.push(v === "lp" ? "<b>Light perception only → vitrectomy</b> + intravitreal antibiotics (EyeWiki, EVS)." : "Hand movements or better → <b>tap and inject</b> (EyeWiki, EVS).");
        L.push("Intravitreal: <b>vancomycin 1 mg/0.1 mL</b> + " + (g("pen") ? "<b>amikacin 400 µg/0.1 mL</b>" : "<b>ceftazidime 2.25 mg/0.1 mL</b>") + " (EyeWiki).");
        if (g("fungal")) L.push("Fungal: amphotericin 5–10 µg/0.1 mL or voriconazole 50–100 µg/0.1 mL intravitreal; <b>no steroids</b> (EyeWiki; Merck).");
        if (s === "endo") L.push("Endogenous: add IV antimicrobials; blood and urine cultures; find the source (Merck).");
        if (s === "postop") L.push("IV antibiotics added no benefit after cataract surgery in EVS (EyeWiki).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
