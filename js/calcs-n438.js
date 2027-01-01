/* N-438 calculators: ndicalc, lowecalc, agscalc, farbcalc, fhhnccalc */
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
    ndicalc(el, U) {
      build(el, U, "Nephrogenic diabetes insipidus", [["na", "Serum sodium (mmol/L)", "e.g. 152"], ["uosm", "Urine osmolality (mOsm/kg)", "e.g. 120"], ["wt", "Weight (kg)", "e.g. 8"]], [["ddavp", "Urine stayed dilute after desmopressin"], ["lith", "On lithium"], ["ca", "Hypercalcaemia or hypokalaemia"], ["infant", "Infant with recurrent hypernatraemia"], ["nbm", "Nil by mouth or procedure planned"], ["rx", "Already on a thiazide"]], (v, g) => {
        const na = v("na"), u = v("uosm"), w = v("wt"), L = [];
        if (!n(na) || na < 100 || na > 200 || !n(u) || u < 0 || u > 1400 || !n(w) || w <= 0 || w > 200) return null;
        if (na > 145 && u < 300) L.push("Sodium " + na + " mmol/L with urine osmolality " + u + " mOsm/kg: inappropriately dilute urine during hypernatraemia — this is diabetes insipidus until proved otherwise.");
        else if (u < 300) L.push("Urine osmolality " + u + " mOsm/kg is dilute: check paired serum osmolality and sodium.");
        else L.push("Urine osmolality " + u + " mOsm/kg: concentrating ability is partly preserved — consider partial or acquired forms.");
        L.push(g("ddavp") ? "Urine stayed dilute after desmopressin: nephrogenic, not central. Desmopressin will not help." : "Give desmopressin and recheck the urine osmolality — concentration means central disease instead.");
        if (g("lith")) L.push("On lithium: the commonest acquired cause. Discuss alternatives with psychiatry; some damage persists after stopping.");
        if (g("ca")) L.push("Correct hypercalcaemia or hypokalaemia — both cause a reversible concentrating defect.");
        if (g("infant")) L.push("Repeated hypernatraemia in infancy causes the intellectual disability once blamed on the gene — early diagnosis and prevention genuinely protect the brain.");
        if (g("nbm")) L.push("STOP: never restrict fluids. Plan intravenous fluids with close sodium monitoring through any procedure or illness.");
        L.push("Free access to water at all times, written into school and hospital plans; low-solute, low-sodium diet.");
        L.push(g("rx") ? "On a thiazide: adding amiloride is better tolerated and more effective than a thiazide alone; a non-steroidal anti-inflammatory drug is an alternative." : "Start hydrochlorothiazide, usually with amiloride; non-steroidal anti-inflammatory drugs are a third option.");
        L.push("Give a written sick-day plan — any illness that stops drinking causes rapid hypernatraemia.");
        return L;
      });
    },
    lowecalc(el, U) {
      build(el, U, "Lowe syndrome", [["hco3", "Bicarbonate (mmol/L)", "e.g. 16"], ["po4", "Phosphate (mmol/L)", "e.g. 0.7"], ["age", "Age (years)", "e.g. 3"]], [["cat", "Congenital cataracts"], ["hypo", "Hypotonia and developmental delay"], ["prot", "Low-molecular-weight proteinuria"], ["glauc", "Raised intraocular pressure"], ["fits", "Seizures"], ["surg", "Surgery planned"]], (v, g) => {
        const b = v("hco3"), p = v("po4"), a = v("age"), L = [];
        if (!n(b) || b < 2 || b > 45 || !n(p) || p < 0.1 || p > 4 || !n(a) || a < 0 || a > 90) return null;
        if (g("cat") && g("hypo")) L.push("Dense congenital cataracts with hypotonia: test the urine for protein and glucose and sequence OCRL. Examine the mother with a slit lamp for fine lenticular opacities.");
        if (g("prot")) L.push("Low-molecular-weight proteinuria with a proximal tubulopathy supports the diagnosis.");
        if (b < 20) L.push("Bicarbonate " + b + " mmol/L: replace bicarbonate — uncorrected acidosis worsens rickets and growth failure.");
        if (p < 1.0) L.push("Phosphate " + p + " mmol/L: replace phosphate with calcitriol, and monitor calcium, parathyroid hormone and urinary calcium.");
        else L.push("Phosphate " + p + " mmol/L: continue monitoring, since losses change as the child grows.");
        if (g("glauc")) L.push("Raised pressure: glaucoma treatment; aqueous tube shunts have the best reported outcomes, with trabeculectomy and goniotomy also used.");
        else L.push("Check intraocular pressure at every eye review — glaucoma surveillance is lifelong.");
        L.push("Remove cataracts in the first weeks and correct with glasses. Do not implant a lens, and avoid contact lenses because of keloid risk.");
        if (g("fits")) L.push("Seizures occur in about half: antiseizure treatment and EEG.");
        if (g("surg")) L.push("Before surgery, check platelet function and clotting — a bleeding tendency is described.");
        if (a >= 10) L.push("Watch for glomerulosclerosis: end-stage renal disease commonly arrives between the second and fourth decades, so plan renal follow-up.");
        L.push("Arrange physiotherapy, an individualised education plan and behavioural support.");
        return L;
      });
    },
    agscalc(el, U) {
      build(el, U, "Aicardi–Goutières syndrome", [["age", "Age (months)", "e.g. 9"], ["ifn", "Interferon score (z)", "e.g. 4"], ["neut", "Neutrophils (x10^9/L)", "e.g. 2"]], [["calc", "Intracranial calcification"], ["torch", "Congenital infection screens negative"], ["chil", "Chilblains"], ["csf", "CSF lymphocytosis or raised interferon alpha"], ["jak", "On a JAK inhibitor"], ["samhd", "SAMHD1 genotype"]], (v, g) => {
        const a = v("age"), i = v("ifn"), nt = v("neut"), L = [];
        if (!n(a) || a < 0 || a > 900 || !n(i) || i < -10 || i > 100 || !n(nt) || nt < 0 || nt > 50) return null;
        if (g("calc") && g("torch")) L.push("Intracranial calcification with negative congenital infection screens: stop repeating the screens and send a gene panel (TREX1, RNASEH2A/B/C, SAMHD1, ADAR1, IFIH1) with cerebrospinal fluid interferon alpha.");
        if (i >= 1.96) L.push("Interferon score " + i + ": positive at or above 1.96, supporting a type I interferonopathy.");
        else L.push("Interferon score " + i + " is below the 1.96 threshold: a single normal score does not exclude the diagnosis if the picture fits.");
        if (g("chil")) L.push("Chilblains are present in about 40% and are the most useful external clue: keep the hands, feet and ears warm and avoid cold exposure.");
        if (g("csf")) L.push("Cerebrospinal fluid lymphocytosis with raised interferon alpha fits the classic triad alongside calcification and white matter change.");
        if (g("samhd")) L.push("SAMHD1 genotype: image the cerebral vessels — large-vessel disease and moyamoya occur and cause stroke.");
        if (g("jak")) {
          L.push("On JAK inhibition: this is off-label. Monitor blood counts and watch for infection, thrombocytosis and leukopenia.");
          if (nt < 1.5) L.push("Neutrophils " + nt + " x10^9/L: neutropenia increases with exposure, most notably in SAMHD1 disease — consider dose reduction and discuss with the specialist centre.");
        } else L.push("Treatment is mainly symptomatic; JAK inhibition is used off-label in specialist centres and lowers interferon markers.");
        if (a < 12) L.push("First-year encephalopathy: expect irritability, unexplained fever and loss of skills; support feeding, tone, pain and sleep.");
        L.push("Arrange glaucoma and thyroid surveillance, physiotherapy and posture management.");
        return L;
      });
    },
    farbcalc(el, U) {
      build(el, U, "Farber disease", [["onset", "Age at onset (months)", "e.g. 8"], ["age", "Current age (months)", "e.g. 20"]], [["nod", "Periarticular subcutaneous nodules"], ["hoarse", "Hoarse voice or cry"], ["joint", "Painful swollen joints"], ["fail", "Arthritis not responding to treatment"], ["stridor", "Stridor or noisy breathing"], ["neuro", "Hypotonia, regression or seizures"]], (v, g) => {
        const o = v("onset"), a = v("age"), L = [];
        if (!n(o) || o < 0 || o > 900 || !n(a) || a < 0 || a > 900 || a < o) return null;
        if (g("joint") && g("nod") && g("hoarse")) L.push("The classic triad is present: joint involvement, subcutaneous nodules and hoarseness. Measure acid ceramidase activity and sequence ASAH1.");
        else if (g("joint") && g("fail")) L.push("Arthritis not responding to treatment: re-examine for firm periarticular nodules over wrists, fingers, elbows and ankles, and listen to the voice. More than a third of moderate cases are first labelled juvenile idiopathic arthritis.");
        if (g("stridor")) L.push("URGENT: stridor suggests laryngeal nodules — arrange airway assessment and a written plan, because obstruction is a real cause of death.");
        else if (g("hoarse")) L.push("Hoarseness comes from laryngeal nodules: arrange laryngoscopy and monitor the airway.");
        if (g("neuro")) L.push("Neurological involvement marks the severe classical form, in which death usually occurs by 2–3 years, and it also argues against stem cell transplantation.");
        else L.push("No neurological involvement: stem cell transplantation, described as the only curative option, can be considered — refer before central involvement develops.");
        if (o <= 12) L.push("Onset at " + o + " months: typical timing, within the first year.");
        else L.push("Onset at " + o + " months: later onset occurs and attenuated forms survive into adolescence or adulthood with joint and nodule disease.");
        L.push("Pain control and physiotherapy to limit contractures; nutritional and respiratory support.");
        L.push("Recombinant acid ceramidase and gene therapy remain investigational.");
        return L;
      });
    },
    fhhnccalc(el, U) {
      build(el, U, "Familial hypomagnesaemia with hypercalciuria", [["mg", "Serum magnesium (mmol/L)", "e.g. 0.5"], ["ucacr", "Urine calcium/creatinine (mmol/mmol)", "e.g. 1.2"], ["cr", "Creatinine (µmol/L)", "e.g. 90"]], [["nc", "Nephrocalcinosis on ultrasound"], ["stones", "Stones or recurrent urinary infections"], ["eye", "Myopia, nystagmus or macular coloboma"], ["tet", "Tetany, cramps or seizures"], ["supp", "On oral magnesium"], ["acid", "Metabolic acidosis"]], (v, g) => {
        const m = v("mg"), uc = v("ucacr"), c = v("cr"), L = [];
        if (!n(m) || m < 0.05 || m > 2 || !n(uc) || uc < 0 || uc > 20 || !n(c) || c < 10 || c > 1500) return null;
        if (m < 0.7 && uc > 0.7) L.push("Magnesium " + m + " mmol/L with urine calcium/creatinine " + uc + ": low magnesium WITH high urinary calcium is the reverse of most magnesium-wasting states and is nearly specific for this condition.");
        else if (m < 0.7) L.push("Magnesium " + m + " mmol/L is low but urinary calcium is not high: consider Gitelman syndrome and other causes.");
        else L.push("Magnesium " + m + " mmol/L: if creatinine is rising, remember the level climbs as filtration falls, which is not improvement.");
        if (g("nc")) L.push("Nephrocalcinosis present: sequence CLDN16 and CLDN19.");
        else L.push("Arrange renal ultrasound to look for bilateral nephrocalcinosis.");
        if (g("eye")) L.push("Eye disease points to CLDN19 (type 2): arrange ophthalmology, as severe myopia, nystagmus and macular colobomata occur and may be noticed first.");
        if (g("tet")) L.push("Tetany, cramps or seizures: intravenous magnesium, and correct calcium and potassium at the same time.");
        L.push(g("supp") ? "On oral magnesium: the serum level rarely normalises and diarrhoea limits the dose — divide doses, titrate to tolerance, and aim at symptoms rather than the number." : "Start high-dose divided oral magnesium salts, expecting incomplete correction.");
        if (g("acid")) L.push("Treat the acidosis, which is often an incomplete distal renal tubular acidosis.");
        if (c > 110) L.push("Creatinine " + c + " µmol/L: chronic kidney disease is progressive here, especially with two CLDN16 loss-of-function variants — plan renal replacement. Disease does not recur after transplantation.");
        L.push("Generous fluids and citrate to reduce stones; thiazides may be tried for hypercalciuria though response is poor; avoid nephrotoxic drugs.");
        return L;
      });
    }
  });
})();
