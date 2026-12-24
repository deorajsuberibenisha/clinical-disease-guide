/* Calculators for batch N-151 (22 Dec 2026, session fac334e4): skintb, yfvax, isolationpick, eosmen, vzvadult.
   Sources as named on each page: ICMR STW cutaneous TB 2022 (sinus over node/bone/joint; red-brown lesion > 6 months with scarring;
   warty lesion > 6 months; biopsy for histology/culture; no steroids) and Bhutan STG §16.7; IHPOE/CDC/NHS/TravelHealthPro yellow fever
   vaccine (single 0.5 mL SC; valid from day 10; contraindications < 6 months, immunosuppression, egg anaphylaxis; 6–8 months case by case);
   CDC/HICPAC isolation guideline (contact/droplet/airborne examples); CDC/Merck angiostrongyliasis (CSF eosinophils ≥ 10% or ≥ 10/µL,
   blood eosinophils > 5%; steroids 2 weeks); NHS Scotland 2025 / HSE 2023 varicella (aciclovir 800 mg ×5/day × 7 d within 24 h;
   IV 10 mg/kg 8-hourly for severe disease) and Bhutan STG §16.1.3.2. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    skintb(el, U) {
      el.innerHTML = `<h4>Could this skin lesion be TB?</h4>
<div class="checks">${chk("sinus", "Ulcer or discharging sinus over a lymph node, bone or joint")}${chk("plaque", "Red-brown plaque > 6 months that heals with scarring")}${chk("warty", "Warty lesion > 6 months (knee, hand, foot)")}${chk("contact", "TB contact or past TB")}${chk("pulm", "Cough > 2 weeks, weight loss or night sweats")}${chk("hiv", "HIV or immunosuppression")}${chk("noheal", "New ulcer or lump inside an old scar")}${chk("noresp", "On ATT > 2 months without improvement")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const core = ["sinus", "plaque", "warty"].filter(g).length, sup = ["contact", "pulm", "hiv"].filter(g).length;
        let lvl = "Low";
        if (core) lvl = sup ? "High" : "Moderate";
        L.push(`Suspicion: <b>${lvl}</b>${core ? " — matches an ICMR 'suspect cutaneous TB' feature" : ""}.`);
        if (core) L.push("Skin biopsy (refer if needed) for histology and tissue culture/Xpert — not a surface swab; pus from a sinus for Xpert/culture.");
        if (core || g("pulm")) L.push("Chest X-ray and sputum; HIV test.");
        if (core) L.push("If confirmed: standard 6-month ATT as extrapulmonary TB (STG); notify; trace contacts. No steroids.");
        if (g("noheal")) L.push("<b>Biopsy for squamous cell carcinoma</b> in an old lupus vulgaris scar.");
        if (g("noresp")) L.push("Not improving on ATT: culture and drug-susceptibility testing for drug-resistant TB; reconsider diagnosis.");
        if (!core && !g("noheal") && !g("noresp")) L.push("No core feature ticked — consider other causes; biopsy any chronic unexplained lesion.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    yfvax(el, U) {
      el.innerHTML = `<h4>Yellow fever vaccine — give, defer or exempt?</h4>
<div class="grid">${num("age", "Age (months)", "e.g. 300")}${num("days", "Days until departure", "e.g. 21")}</div>
<div class="checks">${chk("egg", "Severe (anaphylactic) egg, chicken or gelatin allergy")}${chk("imm", "Immunosuppressive drugs, chemotherapy, thymus disease")}${chk("hiv", "HIV")}${chk("preg", "Pregnant or breastfeeding")}${chk("prev", "Previous severe reaction to this vaccine")}${chk("had", "Already vaccinated (any year)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, a = U.$("[data-k=age]", el).value, d = U.$("[data-k=days]", el).value, L = [];
        const age = a === "" ? null : +a, days = d === "" ? null : +d;
        if (g("had")) { L.push("Already vaccinated: one dose gives lifelong protection and the certificate is valid for life. A booster is considered only if first dosed in pregnancy, under 2 years, with HIV or immunosuppression."); out.innerHTML = ul(L); return; }
        const contra = g("egg") || g("imm") || g("prev") || (age !== null && age < 6);
        if (contra) {
          L.push("<b>Contraindicated</b> — do not vaccinate.");
          if (age !== null && age < 6) L.push("Infant under 6 months.");
          L.push("Issue a medical exemption (ICVP exemption section, official stamp); strict mosquito-bite avoidance; advise against travel to high-risk areas.");
        } else if ((age !== null && age < 9) || g("hiv") || g("preg") || (age !== null && age >= 720)) {
          L.push("<b>Specialist decision</b> — weigh travel risk against vaccine risk:");
          if (age !== null && age < 9) L.push("Age 6–8 months: case by case.");
          if (g("hiv")) L.push("HIV: avoid if symptomatic or low CD4; booster later if vaccinated.");
          if (g("preg")) L.push("Pregnant/breastfeeding: only if travel cannot be avoided.");
          if (age !== null && age >= 720) L.push("Age ≥ 60 at first dose: higher risk of serious reactions.");
        } else {
          L.push("<b>Vaccinate</b>: single 0.5 mL subcutaneous dose of live 17D vaccine; issue ICVP.");
        }
        if (!contra && days !== null) L.push(days >= 10 ? "Certificate becomes valid before departure (10 days after vaccination)." : `<b>Only ${days} day(s) left</b> — the certificate is not valid until 10 days after vaccination; entry may be refused or quarantine applied.`);
        L.push("Always: insect repellent, long clothes, bed nets.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    isolationpick(el, U) {
      const opts = [["", "— choose —"], ["tb", "Pulmonary/laryngeal TB (suspected)"], ["measles", "Measles"], ["vzv", "Chickenpox or disseminated zoster"], ["flu", "Influenza or other respiratory virus"], ["mening", "Meningococcal disease"], ["pert", "Pertussis"], ["diar", "Acute diarrhoea (Shigella, Salmonella, norovirus)"], ["cdiff", "C. difficile"], ["scab", "Scabies or lice"], ["mdr", "MRSA/ESBL/carbapenem-resistant organism"], ["wound", "Uncontained draining wound"], ["bbv", "HIV, hepatitis B or C"]];
      el.innerHTML = `<h4>Which isolation precautions?</h4>
<div class="grid">${sel("inf", "Infection or syndrome", opts)}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const P = {
        contact: "<b>Contact</b>: gloves and gown on entry; dedicated equipment; single room or cohort.",
        droplet: "<b>Droplet</b>: surgical mask on entry; single room or > 1 m spacing with curtains.",
        airborne: "<b>Airborne</b>: fit-tested N95 for staff; single room with door closed (negative pressure if available, otherwise ventilated to outside); limit entry; non-immune staff stay out for measles/chickenpox."
      };
      const map = { tb: ["airborne"], measles: ["airborne"], vzv: ["airborne", "contact"], flu: ["droplet"], mening: ["droplet"], pert: ["droplet"], diar: ["contact"], cdiff: ["contact"], scab: ["contact"], mdr: ["contact"], wound: ["contact"], bbv: [] };
      const note = { tb: "Continue until TB is excluded or after effective treatment per the TB programme.", vzv: "Until all lesions are crusted.", mening: "Until 24 h of effective antibiotics; prophylaxis for close contacts.", cdiff: "Soap-and-water hand washing (alcohol rub does not kill spores); chlorine cleaning.", diar: "Chlorine cleaning for norovirus; exclude food handlers.", bbv: "Standard precautions only — no isolation needed; safe sharps practice." };
      const go = () => {
        const v = U.$("[data-k=inf]", el).value;
        if (!v) { out.innerHTML = "Choose an infection."; return; }
        const L = ["<b>Standard precautions</b> for everyone: hand hygiene, PPE for expected exposure, sharps safety, cough etiquette, cleaning."];
        map[v].forEach(k => L.push(P[k]));
        if (map[v].some(k => k !== "contact")) L.push("Mask the patient for transport and tell the receiving area.");
        if (note[v]) L.push(note[v]);
        L.push("Start on suspicion; stop only when treated or ruled out and the room is cleaned.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    eosmen(el, U) {
      el.innerHTML = `<h4>Eosinophilic meningitis check</h4>
<div class="grid">${num("wbc", "CSF white cells (/µL)", "e.g. 400")}${num("eos", "CSF eosinophils (%)", "e.g. 25")}${num("beos", "Blood eosinophils (%)", "e.g. 8")}</div>
<div class="checks">${chk("snail", "Ate raw snails, slugs, freshwater prawns/crabs or unwashed greens")}${chk("fish", "Ate raw or undercooked fish/frogs/poultry")}${chk("skin", "Burning/tingling skin or hyperaesthesia")}${chk("focal", "Focal lesion or cysts on CT/MRI")}${chk("seiz", "Reduced consciousness, seizures or focal deficit")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, v = k => { const x = U.$(`[data-k=${k}]`, el).value; return x === "" ? null : +x; };
        const wbc = v("wbc"), eos = v("eos"), beos = v("beos"), L = [];
        if (wbc === null || eos === null) { out.innerHTML = "Enter CSF white cells and eosinophil percentage."; return; }
        const abs = Math.round(wbc * eos / 100), met = eos >= 10 || abs >= 10;
        L.push(`CSF eosinophils ≈ <b>${abs}/µL</b> (${eos}%) — ${met ? "<b>meets</b>" : "does not meet"} eosinophilic meningitis (≥ 10% or ≥ 10/µL).`);
        if (beos !== null) L.push(`Blood eosinophils ${beos}% ${beos > 5 ? "(raised — supports parasitic cause)" : "(not raised)"}.`);
        if (met) {
          if (g("focal")) L.push("Focal lesion/cysts: think <b>neurocysticercosis</b>, gnathostomiasis, other parasites — specialist imaging review.");
          else if (g("snail")) L.push("Pattern fits <b>angiostrongyliasis</b>: corticosteroids for 2 weeks, analgesia, repeat LP for raised pressure; albendazole only with steroids at specialist discretion.");
          else if (g("fish")) L.push("Consider <b>gnathostomiasis</b> (raw fish/frogs) — risk of haemorrhage; specialist care.");
          else L.push("Take an exposure history; consider parasites, fungal infection, lymphoma and drugs.");
          if (g("skin")) L.push("Hyperaesthesia is typical of Angiostrongylus.");
        } else L.push("Not eosinophilic: manage as bacterial/viral/TB meningitis per the meningitis pages.");
        if (g("seiz")) L.push("<b>Encephalitic features</b> — admit to a high-dependency area; urgent specialist referral.");
        L.push("Always exclude and empirically cover bacterial meningitis until results are back.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vzvadult(el, U) {
      el.innerHTML = `<h4>Chickenpox in an adult — what treatment?</h4>
<div class="grid">${num("wt", "Weight (kg)", "e.g. 60")}${num("hrs", "Hours since rash appeared", "e.g. 18")}</div>
<div class="checks">${chk("preg", "Pregnant")}${chk("imm", "Immunosuppressed (HIV, steroids, chemotherapy)")}${chk("resp", "Cough, breathlessness, chest pain or SpO₂ < 94%")}${chk("neuro", "Confusion, ataxia, severe headache or seizures")}${chk("haem", "Bleeding into spots, bruising or very many lesions")}${chk("smoke", "Smoker or chronic lung disease")}${chk("newl", "New lesions still appearing")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, w = U.$("[data-k=wt]", el).value, h = U.$("[data-k=hrs]", el).value, L = [];
        const wt = w === "" ? null : +w, hrs = h === "" ? null : +h;
        const severe = g("resp") || g("neuro") || g("haem") || g("imm");
        if (severe) {
          const dose = wt ? Math.round(wt * 10) : null;
          L.push(`<b>Admit — IV aciclovir 10 mg/kg 8-hourly</b>${dose ? ` (≈ ${dose} mg per dose for ${wt} kg)` : ""}; hydrate; adjust for kidney function; refer to higher centre.`);
          if (g("resp")) L.push("Possible varicella pneumonia: SpO₂, chest X-ray, oxygen.");
          if (g("neuro")) L.push("Possible encephalitis/cerebellitis: neurological assessment.");
        } else if (hrs === null || hrs <= 24 || g("newl") || g("preg") || g("smoke")) {
          L.push("<b>Oral aciclovir 800 mg five times daily for 7 days</b>.");
          if (hrs !== null && hrs > 24) L.push("Beyond 24 h: still reasonable because of new lesions or risk factors (case by case).");
        } else {
          L.push("Rash > 24 h, no new lesions, no risk factors: benefit of aciclovir is small — supportive care; review if worse.");
        }
        if (g("preg")) L.push("<b>Pregnant</b>: refer to gynaecology/obstetrics the same day (STG); if rash near delivery, plan VZIG/aciclovir for the baby.");
        L.push("Paracetamol for fever (avoid NSAIDs); calamine, short nails, daily bathing.");
        L.push("Airborne + contact precautions until all lesions are crusted; return at once if breathless.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
