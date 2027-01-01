/* N-440 calculators: pycnocalc, opkcalc, ccdcalc2, agucalc, serinecalc */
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
    pycnocalc(el, U) {
      build(el, U, "Pycnodysostosis", [["age", "Age (years)", "e.g. 14"], ["fx", "Fractures per year", "e.g. 0.3"]], [["short", "Short stature"], ["font", "Fontanelle still open"], ["acro", "Acro-osteolysis of fingertips"], ["snore", "Snoring or daytime sleepiness"], ["dental", "Dental extraction or surgery planned"], ["scol", "Scoliosis"]], (v, g) => {
        const a = v("age"), f = v("fx"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(f) || f < 0 || f > 20) return null;
        if (g("short") && g("font") && g("acro")) L.push("Short stature with a persistently open fontanelle and acro-osteolysis: this combination is nearly diagnostic — sequence CTSK.");
        else if (g("short") || g("acro")) L.push("Radiograph skull, hands and chest: look for wormian bones, hypoplastic clavicle tips, an obtuse mandibular angle and resorbed terminal phalanges.");
        if (f > 0.2) L.push("Fracture rate " + f + " a year is above the reported average of about 0.2: review activity, protective measures and orthopaedic follow-up. Many fractures here are spontaneous or follow minor trauma.");
        else L.push("Fracture rate " + f + " a year: close to the reported average. First fracture is typically around age ten.");
        if (g("snore")) L.push("Snoring or daytime sleepiness: arrange a sleep study — obstructive sleep apnoea from midface and mandibular structure is common, under-recognised and treatable.");
        else L.push("Ask about snoring at every visit; sleep apnoea is easily missed.");
        if (g("dental")) L.push("WARNING: the mandible fractures easily and the airway is difficult — short neck, limited mouth opening. Arrange anaesthetic consultation and an experienced dental operator before the procedure.");
        if (g("scol")) L.push("Scoliosis: orthopaedic assessment and monitoring.");
        if (a < 18) L.push("Growth hormone therapy may be considered in childhood; discuss with endocrinology.");
        L.push("Reassure the family that the marrow cavity is preserved, so the anaemia and cranial nerve compression of osteopetrosis do not occur and life expectancy is normal.");
        return L;
      });
    },
    opkcalc(el, U) {
      build(el, U, "Osteopoikilosis", [["les", "Number of sclerotic foci seen", "e.g. 20"], ["age", "Age (years)", "e.g. 45"]], [["sym", "Symmetrical and around joints"], ["axial", "Skull, ribs or spine involved"], ["old", "Old films available and unchanged"], ["hot", "Hot on bone scan"], ["skin", "Firm skin-coloured papules"], ["cancer", "Known or suspected cancer"]], (v, g) => {
        const l = v("les"), a = v("age"), L = [];
        if (!n(l) || l < 0 || l > 1000 || !n(a) || a < 0 || a > 110) return null;
        if (g("sym") && !g("axial") && !g("hot")) L.push(l + " symmetrical periarticular foci sparing skull, ribs and spine, without increased uptake: this is osteopoikilosis, not metastatic disease.");
        else if (g("axial") || g("hot")) L.push("Axial involvement or increased uptake on bone scan is against osteopoikilosis — investigate for metastatic or other sclerotic bone disease.");
        else L.push("Assess symmetry and distribution carefully: osteopoikilosis is symmetrical, periarticular and spares the axial skeleton.");
        L.push(g("old") ? "Old films unchanged: this is the single most valuable finding — metastases change over months, osteopoikilosis does not." : "Find any older radiographs: absolute stability over years confirms the diagnosis and avoids biopsy.");
        if (g("cancer")) L.push("Cancer patient: this is the group in whom misdiagnosis causes real harm — do not change treatment or biopsy on these lesions alone.");
        if (g("skin")) L.push("Firm skin-coloured or yellowish papules: this is Buschke–Ollendorff syndrome. The naevi are benign and may be excised for cosmetic reasons only.");
        else L.push("Examine the skin for connective tissue naevi, which complete the syndrome.");
        L.push("No treatment is needed. Record the diagnosis prominently so the films are not re-investigated elsewhere, and consider examining relatives, since inheritance is autosomal dominant with variable expression.");
        return L;
      });
    },
    ccdcalc2(el, U) {
      build(el, U, "Cleidocranial dysplasia", [["age", "Age (years)", "e.g. 9"], ["ret", "Retained deciduous teeth", "e.g. 8"]], [["clav", "Shoulders approximate in front"], ["font", "Fontanelle still open"], ["supern", "Supernumerary teeth on radiograph"], ["ear", "Recurrent ear infections or hearing loss"], ["preg", "Pregnant or planning pregnancy"], ["pano", "Panoramic radiograph done"]], (v, g) => {
        const a = v("age"), r = v("ret"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(r) || r < 0 || r > 32) return null;
        if (g("clav") && g("font")) L.push("Clavicular hypoplasia with a persistently open fontanelle: sequence RUNX2, remembering that about 30% have no identified mutation, which does not exclude the diagnosis.");
        if (!g("pano")) L.push("Arrange a panoramic dental radiograph — it is the investigation that makes the diagnosis in a child with retained primary teeth.");
        if (r > 0) L.push(r + " retained deciduous teeth: do NOT extract them without a plan. Refer for a staged surgical and orthodontic programme to expose and bring down the permanent teeth.");
        if (g("supern")) L.push("Supernumerary teeth confirmed: these crowd the jaws and must be managed as part of the staged programme.");
        if (a <= 12) L.push("Aged " + a + ": the right time to start the dental programme — results are much better when it begins in childhood.");
        else L.push("Aged " + a + ": staged treatment is still worthwhile, though results are poorer than when started young.");
        if (g("ear")) L.push("Recurrent otitis or hearing loss: audiology and ENT review; conductive loss is common.");
        if (g("preg")) L.push("Pregnancy: the pelvis is narrow and caesarean section is often needed — record this in the antenatal notes early.");
        L.push("Arrange orthopaedic review for scoliosis and coxa vara, and protect the skull while the fontanelle is open.");
        L.push("Reassure the family that intelligence and life expectancy are normal.");
        return L;
      });
    },
    agucalc(el, U) {
      build(el, U, "Aspartylglucosaminuria", [["age", "Age (years)", "e.g. 12"], ["onset", "Age when progress stopped (years)", "e.g. 6"]], [["reg", "Skills lost after normal early development"], ["coarse", "Facial coarsening on old photographs"], ["oligo", "Urinary oligosaccharides abnormal"], ["behav", "Behavioural change or mood disorder"], ["joint", "Joint hypermobility or joint pain"], ["ear", "Recurrent ear infections or hearing loss"]], (v, g) => {
        const a = v("age"), o = v("onset"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(o) || o < 0 || o > 90 || o > a) return null;
        if (g("reg")) L.push("Skills lost after normal early development, from about " + o + " years: this pattern is the clue, and is why the diagnosis is usually delayed for years. Send urinary oligosaccharides.");
        else L.push("Ask carefully whether the child ever spoke in sentences and then lost ground — lifelong delay is a different problem.");
        if (g("coarse")) L.push("Facial coarsening visible on old photographs: gradual and far subtler than in the mucopolysaccharidoses.");
        L.push(g("oligo") ? "Urinary oligosaccharides abnormal: confirm with white-cell aspartylglucosaminidase activity or AGA sequencing, with deletion and duplication analysis if needed." : "Urinary oligosaccharide chromatography is the cheap screening test — send it.");
        if (a >= 12 && g("behav")) L.push("Behavioural change in adolescence, later apathy and mood disorder, is the feature families find hardest: treat it actively with psychiatric support rather than dismissing it.");
        if (g("joint")) L.push("Joint hypermobility with osteopenia and early osteoarthritis: physiotherapy and bone health review.");
        if (g("ear")) L.push("Recurrent infections and hearing loss: audiology and prompt treatment.");
        L.push("Management is symptomatic — educational and behavioural support, dental care, physiotherapy and genetic counselling. Stem cell transplantation has not proved effective.");
        if (a >= 18) L.push("Adults usually need full support; plan long-term care with the family.");
        return L;
      });
    },
    serinecalc(el, U) {
      build(el, U, "Serine biosynthesis defects", [["wt", "Weight (kg)", "e.g. 5"], ["ser", "Plasma serine (µmol/L)", "e.g. 40"], ["age", "Age (months)", "e.g. 4"]], [["micro", "Congenital microcephaly"], ["fits", "Seizures"], ["csf", "CSF amino acids sent"], ["started", "Already on L-serine"], ["preg", "Family planning another pregnancy"], ["gly", "Plasma glycine also low"]], (v, g) => {
        const w = v("wt"), s = v("ser"), a = v("age"), L = [];
        if (!n(w) || w <= 0 || w > 150 || !n(s) || s < 0 || s > 500 || !n(a) || a < 0 || a > 900) return null;
        if (g("micro") && g("fits")) L.push("Congenital microcephaly with early seizures: this is one of the few treatable causes — do not label it cerebral palsy without testing.");
        if (s < 70) L.push("Plasma serine " + s + " µmol/L is low" + (g("gly") ? " with low glycine, which fits a serine biosynthesis defect." : ": send cerebrospinal fluid amino acids and sequence PHGDH, PSAT1 and PSPH."));
        else L.push("Plasma serine " + s + " µmol/L is not clearly low, but plasma can be borderline while cerebrospinal fluid serine is markedly reduced.");
        if (!g("csf")) L.push("Send cerebrospinal fluid amino acids — they are more sensitive than plasma and the lumbar puncture is worthwhile in a microcephalic epileptic infant.");
        const lo = (w * 400 / 1000).toFixed(1), hi = (w * 500 / 1000).toFixed(1);
        L.push("L-serine about 400–500 mg/kg/day in divided doses: roughly " + lo + "–" + hi + " g a day at this weight.");
        if (!g("started")) L.push("Start on the biochemistry without waiting for genetics — delay costs irreversible brain damage, and L-serine controls seizures better than antiseizure medication here.");
        else L.push("Already on L-serine: monitor seizures, head circumference, development and plasma amino acids; responses vary and some patients do not improve.");
        if (a > 12) L.push("Treatment started late gives less benefit, but juvenile and adult phenotypes can respond well.");
        if (g("preg")) L.push("Next pregnancy: refer to a metabolic centre — antenatal maternal supplementation has prevented microcephaly in reported families, which is the strongest reason to confirm the diagnosis.");
        return L;
      });
    }
  });
})();
