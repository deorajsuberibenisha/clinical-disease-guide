/* N-448 calculators: gordoncalc, malancalc, tbrscalc, fdhcalc, nmecalc */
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
    gordoncalc(el, U) {
      build(el, U, "Gordon syndrome", [["k", "Serum potassium (mmol/L)", "e.g. 6.2"], ["hco3", "Bicarbonate (mmol/L)", "e.g. 18"], ["egfr", "eGFR (mL/min/1.73m2)", "e.g. 95"]], [["htn", "Hypertension"], ["drugs", "On an ACE inhibitor, ARB, spironolactone or potassium supplement"], ["lowrenin", "Renin suppressed"], ["chloride", "Chloride high"], ["child", "Child with short stature or dental anomalies"], ["thiazide", "Already on a thiazide"]], (v, g) => {
        const k = v("k"), b = v("hco3"), e = v("egfr"), L = [];
        if (!n(k) || k < 0 || k > 12 || !n(b) || b < 0 || b > 60 || !n(e) || e < 0 || e > 200) return null;
        if (k > 5.5 && e >= 60) L.push("Potassium " + k + " mmol/L with an eGFR of " + e + ": hyperkalaemia out of proportion to kidney function is the finding that should start this work-up. Do NOT dismiss it as a haemolysed sample.");
        else if (e < 60) L.push("eGFR " + e + ": reduced kidney function alone can explain hyperkalaemia. Exclude chronic kidney disease first.");
        if (b < 22) L.push("Bicarbonate " + b + " mmol/L" + (g("chloride") ? " with a high chloride: hyperchloraemic metabolic acidosis" : ": acidosis") + " completes the pattern.");
        if (g("drugs")) L.push("ON A CAUSATIVE DRUG: stop the ACE inhibitor, angiotensin receptor blocker, spironolactone or potassium supplement and repeat. These are all HAZARDOUS in this condition and can precipitate dangerous hyperkalaemia.");
        if (g("lowrenin")) L.push("Renin suppressed with an aldosterone that is normal or only mildly raised rather than suppressed: this is the characteristic hormonal pattern.");
        if (g("htn")) L.push("Hypertension present. Note that the hypertension often appears YEARS after the biochemistry, so a child may have only hyperkalaemia for a long time.");
        else L.push("No hypertension yet: this does not exclude the diagnosis, since the biochemistry comes first.");
        if (g("child")) L.push("Short stature and dental anomalies are described in affected children.");
        L.push("This is the MIRROR IMAGE of Gitelman syndrome: gain of function of the thiazide-sensitive cotransporter instead of loss.");
        L.push(g("thiazide") ? "Already on a thiazide: titrate by potassium and blood pressure. Sensitivity is often marked, and a standard adult dose risks severe hypokalaemia and hypotension." : "TREAT WITH A LOW-DOSE THIAZIDE: start at a small fraction of the usual dose and titrate. Correction of both the potassium and the blood pressure supports the diagnosis.");
        L.push("Send WNK1, WNK4, KLHL3 and CUL3 sequencing, and test relatives with unexplained hyperkalaemia.");
        return L;
      });
    },
    malancalc(el, U) {
      build(el, U, "Malan syndrome", [["htz", "Height Z score", "e.g. 2.5"], ["ofcz", "Head circumference Z score", "e.g. 2.5"], ["age", "Age (years)", "e.g. 6"]], [["slender", "Slender build with triangular face and pointed chin"], ["anxiety", "Marked anxiety or noise sensitivity"], ["eyes", "Ophthalmology assessment done"], ["fracture", "Unexpected fracture"], ["feed", "Feeding or swallowing difficulty"], ["seiz", "Seizures or abnormal EEG"]], (v, g) => {
        const h = v("htz"), o = v("ofcz"), a = v("age"), L = [];
        if (!n(h) || h < -10 || h > 10 || !n(o) || o < -10 || o > 10 || !n(a) || a < 0 || a > 120) return null;
        L.push("Height Z " + h + " with head circumference Z " + o + " at " + a + " years: postnatal overgrowth with macrocephaly. Final height is less dramatically increased than early growth suggests — tell the family.");
        if (g("slender") && g("anxiety")) L.push("Slender build with a triangular face AND marked anxiety: this is what separates it from Sotos syndrome, where children are heavier with a long narrow face and a placid temperament. Test NFIX and NSD1 together.");
        else if (g("slender")) L.push("Slender build with a triangular face, prominent forehead and pointed chin points to NFIX rather than NSD1.");
        if (g("anxiety")) L.push("Anxiety can be disabling and noise sensitivity is recognised. Treat the anxiety actively and manage noise environmentally rather than accepting it as behaviour.");
        L.push(g("eyes") ? "Ophthalmology done: optic nerve hypoplasia and strabismus are important and treatable causes of visual impairment here." : "ARRANGE OPHTHALMOLOGY: optic nerve hypoplasia is a recognised feature and is easily missed.");
        if (g("fracture")) L.push("UNEXPECTED FRACTURE: a high risk of childhood fractures is described in this syndrome. Assess bone health; do not conclude non-accidental injury on the fracture alone.");
        if (g("feed")) L.push("Feeding or swallowing difficulty: arrange feeding therapy with a low threshold for a clinical feeding evaluation or a radiographic swallowing study, and a gastrostomy tube where needed.");
        if (g("seiz")) L.push("Seizures and EEG anomalies are common and more frequent with 19p13.2 microdeletions than with point variants.");
        L.push("Diagnosis: an NFIX pathogenic variant in about three-quarters, or a 19p13.2 deletion including NFIX in about a quarter.");
        L.push("Cancer risk is low, as in Sotos and Weaver syndromes: no intensive surveillance is needed. Consider Chiari malformation type 1 if there is headache or neck pain.");
        return L;
      });
    },
    tbrscalc(el, U) {
      build(el, U, "Tatton-Brown-Rahman syndrome", [["htz", "Height Z score", "e.g. 2.5"], ["age", "Age (years)", "e.g. 22"]], [["brows", "Thick horizontal eyebrows with a round heavy face"], ["blood", "Pallor, bruising, bone pain, infection or persistent fatigue"], ["spine", "Kyphoscoliosis"], ["seiz", "Seizures"], ["psych", "Autism, anxiety or mood disorder"], ["adult", "Diagnosed as an adult"]], (v, g) => {
        const h = v("htz"), a = v("age"), L = [];
        if (!n(h) || h < -10 || h > 10 || !n(a) || a < 0 || a > 120) return null;
        L.push("Height Z " + h + " at " + a + " years, with intellectual disability in essentially all cases, usually mild to moderate.");
        if (g("brows")) L.push("A round, rather heavy face with thick horizontal eyebrows, narrow palpebral fissures and prominent upper central incisors is the gestalt, distinct from the long narrow face of Sotos syndrome.");
        if (g("blood")) L.push("PALLOR, BRUISING, BONE PAIN, INFECTION OR PERSISTENT FATIGUE: do a full blood count and seek haematological advice promptly. Unlike Sotos, Weaver and Malan syndromes, haematological malignancy has been reported with germline DNMT3A variants. Do not reassure.");
        else L.push("Keep a low threshold for a full blood count: this syndrome does NOT share the low cancer risk of the other overgrowth syndromes.");
        if (g("spine")) L.push("Kyphoscoliosis affects about 30%: orthopaedic review, and watch for respiratory compromise.");
        else L.push("Examine the spine at every visit; about 30% develop kyphoscoliosis.");
        if (g("seiz")) L.push("Seizures occur in around 20%; treat conventionally.");
        if (g("psych")) L.push("Autism, anxiety and mood disorder are common, particularly in adolescence and adulthood: treat actively.");
        if (g("adult") || a >= 18) L.push("Many people are diagnosed only as adults after exome sequencing. Consider this in any adult with unexplained tall stature and intellectual disability; obesity is common.");
        L.push("Diagnosis is by a heterozygous pathogenic DNMT3A variant. Each child of an affected person has a 50% chance of inheriting it.");
        L.push("Management is symptom-based with a written plan: physical therapy for hypotonia, orthopaedics for spine and hypermobility, educational support and weight management. Percutaneous epiphysiodesis has been described for extreme tall stature.");
        return L;
      });
    },
    fdhcalc(el, U) {
      build(el, U, "Focal dermal hypoplasia", [["age", "Age (years)", "e.g. 1"]], [["streaks", "Linear or whorled atrophic skin streaks along the lines of Blaschko"], ["fat", "Soft yellowish-pink fat nodules"], ["limb", "Ectrodactyly, syndactyly or absent digits"], ["xray", "Long bone radiograph done"], ["eyes", "Ophthalmology assessment done"], ["papilloma", "Papillomas around the mouth, anus or vulva"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        const core = (g("streaks") ? 1 : 0) + (g("fat") ? 1 : 0) + (g("limb") ? 1 : 0);
        if (core >= 2) L.push(core + " of three core features present. Atrophic streaks following the lines of Blaschko, with subcutaneous fat herniating through absent dermis as soft yellowish-pink nodules, alongside limb defects, is the diagnosis.");
        else L.push("Look for all three: Blaschko-line atrophic streaks, herniated fat nodules, and hand or foot defects such as ectrodactyly or syndactyly.");
        L.push(g("xray") ? "Long bone radiograph done: fine longitudinal striations, osteopathia striata, confirm the diagnosis cheaply." : "REQUEST A LONG BONE RADIOGRAPH: osteopathia striata is a simple confirmatory sign and is under-used.");
        L.push(g("eyes") ? "Ophthalmology done: colobomas, microphthalmia and anophthalmia occur in a large minority." : "ARRANGE OPHTHALMOLOGY in every infant: ocular colobomas and microphthalmia are common.");
        if (g("papilloma")) L.push("PAPILLOMAS: these belong to the condition. Do not mistake them for viral warts or for signs of abuse, which causes real harm. They can bleed and obstruct the airway, so assess the airway and upper digestive tract with a specialist.");
        L.push("The condition is X-linked dominant from PORCN variants, lethal in most males, so almost all patients are female and affected males are generally mosaic. About 95% of affected females have a new variant. Test skin fibroblasts if blood testing is negative.");
        L.push("Dermatological care: painful and itchy erosive lesions prone to infection, laser therapy for atrophic areas and granulation tissue, lotion for pruritus, and annual review. Monitor reflux and swallowing; hand therapy and hand surgery for limb malformations.");
        L.push("Tell the family plainly that intelligence is usually NORMAL.");
        return L;
      });
    },
    nmecalc(el, U) {
      build(el, U, "Necrolytic migratory erythema", [["glucagon", "Fasting serum glucagon (pg/mL)", "e.g. 1400"], ["zinc", "Serum zinc (micromol/L)", "e.g. 11"]], [["migrate", "Rash moves site to site with central clearing"], ["flex", "Groins, perineum, buttocks or perioral involvement"], ["tongue", "Beefy red sore tongue or angular cheilitis"], ["weight", "Weight loss or new diabetes"], ["thrombosis", "Unprovoked venous thrombosis"], ["treated", "Treated for months as eczema, psoriasis or candidiasis"]], (v, g) => {
        const gl = v("glucagon"), z = v("zinc"), L = [];
        if (!n(gl) || gl < 0 || gl > 100000 || !n(z) || z < 0 || z > 100) return null;
        if (gl > 1000) L.push("Glucagon " + gl + " pg/mL: most glucagonomas exceed 1000 pg/mL. IMAGE THE PANCREAS with computed tomography and endoscopic ultrasound now.");
        else if (gl > 150) L.push("Glucagon " + gl + " pg/mL is raised but below the usual tumour range: moderate elevations occur in renal insufficiency, acute pancreatitis, severe stress and fasting. Repeat fasting and image if the clinical picture fits.");
        else L.push("Glucagon " + gl + " pg/mL: if the rash is typical, repeat fasting before abandoning the diagnosis.");
        if (g("migrate") && g("flex")) L.push("An annular eroded crusted rash in the groins, perineum and perioral skin that MIGRATES with central clearing is the characteristic appearance, and it usually precedes every other sign by months or years.");
        if (g("tongue") || g("weight")) L.push("A beefy red sore tongue, angular cheilitis, weight loss or new mild diabetes alongside the rash makes the diagnosis likely.");
        if (g("thrombosis")) L.push("Unprovoked venous thrombosis with this rash raises the suspicion further: thrombotic risk is high.");
        if (z < 11) L.push("Zinc " + z + " micromol/L is low, but treating this as zinc deficiency alone is the classic trap.");
        else L.push("Zinc " + z + " micromol/L is not low: a NORMAL ZINC DOES NOT EXCLUDE the diagnosis. The rash can clear with hydration or amino acid infusion alone, so zinc deficiency is not its sole cause.");
        if (g("treated")) L.push("Months of antifungal or steroid cream is the usual error and lets a curable tumour grow. A non-specific biopsy should NOT stop the endocrine work-up.");
        L.push("Treatment: surgical resection for localised disease, which is curable when detected early; octreotide or lanreotide to suppress glucagon, which also reverses anorexia and weight loss, with pancreatic enzyme supplements; chemotherapy for metastatic disease.");
        L.push("Zinc, amino acid and fatty acid supplementation helps the rash, mainly in metastatic disease, but is not a substitute for removing the tumour.");
        return L;
      });
    }
  });
})();
