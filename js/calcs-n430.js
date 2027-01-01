/* N-430 calculators: nethcalc, rtscalc, clcalc, hgpscalc, ht1calc */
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
    nethcalc(el, U) {
      build(el, U, "Netherton syndrome", [["na", "Serum sodium (mmol/L)", "e.g. 152"], ["gain", "Weight gain (g/day)", "e.g. 10"], ["ige", "Serum IgE (kU/L)", "e.g. 4000"]], [["ery", "Generalised redness and scaling"], ["hair", "Bamboo hairs on eyebrow microscopy"], ["inf", "Recurrent skin or bloodstream infection"], ["top", "Potent topical steroid or calcineurin inhibitor being used"], ["allergy", "Food allergy or anaphylaxis"], ["circ", "Migratory plaques with double-edged scale"]], (v, g) => {
        const s = v("na"), w = v("gain"), i = v("ige"), L = [];
        if (!n(s) || s < 100 || s > 200 || !n(w) || w < -100 || w > 200 || !n(i) || i < 0 || i > 100000) return null;
        if (s > 148) L.push("Hypernatraemia (" + s + " mmol/L) from transepidermal water loss: rehydrate carefully, humidify the incubator and apply bland emollient thickly.");
        if (w < 15) L.push("Poor weight gain (" + w + " g/day): high-energy feeds and dietetic input; weigh daily.");
        if (g("hair")) L.push("Bamboo hairs confirm Netherton syndrome; SPINK5 testing if available.");
        else if (g("ery") || g("circ")) L.push("Examine plucked eyebrow hairs under the microscope and repeat in a few months if normal — the sign can appear late.");
        if (g("inf")) L.push("Recurrent infection: antiseptic bathing, prompt cultures and antibiotics; consider IVIG if repeated sepsis.");
        if (g("top")) L.push("Stop potent topical steroids and calcineurin inhibitors over large areas — they are absorbed to toxic levels; check drug levels if they must be used.");
        if (i > 1000) L.push("IgE " + i + " kU/L: allergy assessment; biologics only in a specialist centre.");
        if (g("allergy")) L.push("Food allergy: dietetic review and an adrenaline auto-injector plan.");
        return L;
      });
    },
    rtscalc(el, U) {
      build(el, U, "Rothmund–Thomson syndrome", [["age", "Age (years)", "e.g. 10"]], [["poik", "Poikiloderma on face, limbs or buttocks"], ["skel", "Absent or hypoplastic thumb, radius or patella"], ["cat", "Cataract found or suspected"], ["pain", "New limb pain or swelling"], ["recql", "RECQL4 variant confirmed"], ["sun", "Photosensitivity"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 90) return null;
        if (g("pain")) { L.push("New limb pain or swelling: X-ray and, if abnormal or still suspicious, MRI this week — osteosarcoma presents around age 10–12 and may be multifocal."); }
        if (g("poik")) L.push("Poikiloderma with sparing of the trunk fits Rothmund–Thomson; test RECQL4 (positive in about 60%; a panel if negative).");
        L.push(g("skel") ? "Skeletal defects (type II pattern): highest osteosarcoma risk — keep an extremely low threshold for imaging any bone symptom." : "No skeletal defect recorded: type I pattern — cataract and skin surveillance are the priorities.");
        L.push(a >= 2 && a <= 10 ? "Cataracts typically appear between 2 and 7 years: arrange ophthalmology review now and yearly." : "Continue annual ophthalmology review.");
        if (g("cat")) L.push("Cataract: ophthalmic assessment for surgery to protect visual development.");
        if (g("sun")) L.push("Photosensitivity: strict sun protection, clothing and high-factor sunscreen.");
        if (a >= 18) L.push("Adult: annual skin examination for squamous cell carcinoma.");
        if (g("recql")) L.push("Tell any oncology team that these cells are radiosensitive — radiotherapy should be avoided or reduced.");
        return L;
      });
    },
    clcalc(el, U) {
      build(el, U, "Cutis laxa", [["onset", "Age at onset (years)", "e.g. 1"], ["fev", "FEV1 (% predicted)", "e.g. 70"], ["root", "Aortic root diameter (mm)", "e.g. 38"]], [["fold", "Skin hangs in loose folds and does not recoil"], ["smoke", "Smoker or exposed to indoor smoke"], ["hern", "Hernia or prolapse"], ["drug", "Taking penicillamine or isoniazid"], ["para", "Known paraprotein or myeloma"], ["dev", "Developmental delay or seizures"]], (v, g) => {
        const o = v("onset"), f = v("fev"), r = v("root"), L = [];
        if (!n(o) || o < 0 || o > 90 || !n(f) || f < 5 || f > 150 || !n(r) || r < 10 || r > 90) return null;
        if (g("fold")) L.push("Loose skin that does not spring back: cutis laxa rather than Ehlers–Danlos — biopsy with elastic stains.");
        L.push(o >= 18 ? "Adult onset: about 20% of cases are acquired — send serum protein electrophoresis and light chains, screen for amyloid and lymphoma, and review drugs." : "Childhood onset: arrange a gene panel (ELN dominant; FBLN5, EFEMP2, LTBP4, ATP6V0A2, PYCR1, ALDH18A1 recessive).");
        if (g("drug")) L.push("Review penicillamine or isoniazid as a possible cause.");
        if (g("para")) L.push("Paraprotein present: refer to haematology — treating the plasma cell disorder is part of management.");
        L.push(f < 80 ? "FEV1 " + f + "% predicted: emphysema — respiratory review, vaccination, pulmonary rehabilitation." : "Lung function preserved — repeat yearly.");
        L.push(r >= 40 ? "Aortic root " + r + " mm: cardiology review and interval imaging." : "Aortic root " + r + " mm: annual echocardiogram.");
        if (g("smoke")) L.push("Stop smoking and avoid smoke completely — cardiorespiratory failure is the commonest cause of death.");
        if (g("hern")) L.push("Hernia or prolapse: surgical repair, but counsel about high recurrence.");
        if (g("dev")) L.push("Developmental delay or seizures: consider ATP6V0A2-related disease; early intervention and eye review.");
        return L;
      });
    },
    hgpscalc(el, U) {
      build(el, U, "Progeria care", [["age", "Age (years)", "e.g. 7"], ["wt", "Weight centile", "e.g. 1"], ["pwv", "Carotid-femoral pulse wave velocity (m/s; 0 if not measured)", "e.g. 12"]], [["lmna", "LMNA variant confirmed"], ["lona", "On lonafarnib"], ["asp", "On low-dose aspirin and a statin"], ["cont", "Joint contractures"], ["chest", "Chest pain, breathlessness or collapse"], ["surg", "Surgery or anaesthesia planned"]], (v, g) => {
        const a = v("age"), w = v("wt"), p = v("pwv"), L = [];
        if (!n(a) || a < 0 || a > 40 || !n(w) || w < 0 || w > 100 || !n(p) || p < 0 || p > 40) return null;
        if (g("chest")) { L.push("Chest pain, breathlessness or collapse: treat as an acute cardiac event — ECG, troponin, urgent cardiology."); return L; }
        if (!g("lmna")) L.push("Confirm with LMNA sequencing; most cases are de novo, so recurrence risk is very low.");
        L.push(w < 3 ? "Weight centile " + w + ": high-calorie feeding and dietetic support; avoid prolonged fasting." : "Continue nutrition monitoring at every visit.");
        L.push(g("lona") ? "On lonafarnib — continue; it lowers progerin, reduces arterial stiffness and extends life by around 2.5 years on cohort data." : "Refer for lonafarnib where it can be obtained.");
        L.push(g("asp") ? "Aspirin and statin in place." : "Start low-dose aspirin and a statin for vascular protection, even though lipids are normal.");
        if (p >= 10) L.push("Pulse wave velocity " + p + " m/s indicates stiff arteries: cardiology review and annual echocardiography with tissue Doppler.");
        else if (a >= 5) L.push("From age 5, annual echocardiography with tissue Doppler for diastolic dysfunction.");
        if (g("cont")) L.push("Contractures: physiotherapy and occupational therapy; hip surveillance.");
        if (g("surg")) L.push("Before anaesthesia: cardiac assessment, difficult airway plan, avoid long fasting and dehydration.");
        L.push("Intelligence is normal — full schooling with adapted physical activity.");
        return L;
      });
    },
    ht1calc(el, U) {
      build(el, U, "Tyrosinaemia type 1", [["afp", "Alpha-fetoprotein (kU/L)", "e.g. 4000"], ["tyr", "Plasma tyrosine (µmol/L)", "e.g. 500"], ["dose", "Nitisinone dose (mg/kg/day; 0 if not started)", "e.g. 1"]], [["sa", "Urinary succinylacetone raised"], ["liver", "Jaundice, ascites or coagulopathy"], ["rick", "Rickets or hypophosphataemia"], ["crisis", "Severe limb pain or weakness"], ["diet", "Tyrosine-restricted diet in place"], ["eye", "Eye pain or photophobia"]], (v, g) => {
        const a = v("afp"), t = v("tyr"), d = v("dose"), L = [];
        if (!n(a) || a < 0 || a > 500000 || !n(t) || t < 0 || t > 3000 || !n(d) || d < 0 || d > 5) return null;
        if (g("sa")) L.push("Raised urinary succinylacetone is diagnostic of tyrosinaemia type 1.");
        else L.push("Send urine for succinylacetone — tyrosine alone can be normal or only mildly raised.");
        if (g("crisis")) L.push("Neurological crisis: this mimics Guillain–Barré — give nitisinone, provide analgesia and monitor respiratory muscle strength.");
        if (g("liver")) L.push("Liver failure features: vitamin K, correct hypoglycaemia, protein restriction, urgent metabolic referral.");
        L.push(d === 0 ? "Start nitisinone immediately (typically about 1 mg/kg/day in divided doses), titrated to suppress succinylacetone." : "On nitisinone " + d + " mg/kg/day: use the lowest dose that keeps succinylacetone suppressed, and monitor tyrosine, phenylalanine and nitisinone levels.");
        L.push(g("diet") ? "Diet in place — review with a metabolic dietitian regularly." : "Add a tyrosine- and phenylalanine-restricted diet with an amino acid supplement; nitisinone alone raises tyrosine.");
        if (t > 400 || g("eye")) L.push("Tyrosine " + t + " µmol/L or eye symptoms: tighten the diet and arrange slit-lamp examination for corneal crystals.");
        if (g("rick")) L.push("Rickets from renal Fanconi syndrome: phosphate and active vitamin D.");
        L.push(a > 100 ? "Alpha-fetoprotein " + a + " kU/L: follow it with liver imaging every 6–12 months; a rising level means imaging for hepatocellular carcinoma and transplant assessment." : "Alpha-fetoprotein acceptable: continue 6–12-monthly monitoring with imaging.");
        return L;
      });
    }
  });
})();
