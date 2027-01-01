/* N-457 calculators: priscalc, pepcalc, sall4calc, umscalc, feingoldcalc */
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
    priscalc(el, U) {
      build(el, U, "Propofol-related infusion syndrome", [["dose", "Propofol dose (mg/kg/hour)", "e.g. 5"], ["hours", "Duration of infusion (hours)", "e.g. 60"], ["lactate", "Lactate (mmol/L)", "e.g. 4.5"], ["ck", "Creatine kinase (U/L)", "e.g. 3000"]], [["acidosis", "Unexplained metabolic acidosis or widening base deficit"], ["ecg", "New right bundle branch block or right precordial ST elevation"], ["brady", "Bradycardia not responding to atropine or pacing"], ["cat", "Rising catecholamine requirement"], ["tbi", "Traumatic brain injury or fever"], ["carb", "Adequate carbohydrate calories being given"]], (v, g) => {
        const d = v("dose"), h = v("hours"), x = v("lactate"), ck = v("ck"), L = [];
        if (!n(d) || d < 0 || d > 50 || !n(h) || h < 0 || h > 2000 || !n(x) || x < 0 || x > 40 || !n(ck) || ck < 0 || ck > 500000) return null;
        let stop = false;
        if (g("ecg")) { stop = true; L.push("NEW RIGHT BUNDLE BRANCH BLOCK OR RIGHT PRECORDIAL ST ELEVATION: this Brugada-like pattern is characteristic. STOP THE PROPOFOL NOW rather than seeking a cardiology opinion first."); }
        if (x > 2.5 && g("acidosis")) { stop = true; L.push("Lactate " + x + " mmol/L with unexplained acidosis: this is the earliest usable warning and appears before the florid picture. Stop the propofol and look hard for sepsis or ischaemia as alternatives, since this is a diagnosis of exclusion."); }
        else if (x > 2.5) L.push("Lactate " + x + " mmol/L: track it daily. A rising lactate on propofol is the single most useful monitor.");
        if (ck > 1000) { stop = true; L.push("Creatine kinase " + ck + " U/L indicates rhabdomyolysis: stop the propofol, protect the kidneys and watch the potassium."); }
        if (g("brady")) { stop = true; L.push("BRADYCARDIA REFRACTORY TO ATROPINE OR PACING: characteristic and ominous. Support with mechanical circulatory means including extracorporeal membrane oxygenation in refractory cases."); }
        if (g("cat")) L.push("RISING CATECHOLAMINE REQUIREMENT: do not escalate further. Catecholamines worsen this syndrome, and the instinct to increase inotropes is harmful — stop the propofol instead.");
        if (d > 4) L.push("Dose " + d + " mg/kg/hour exceeds the 4 mg/kg/hour ceiling usually advised. Note that the syndrome also occurs BELOW that dose.");
        if (h > 48) L.push("Duration " + h + " hours: beyond 48 hours, change to an alternative sedative where deep sedation is still needed. Infusion rate and duration are independently associated with mortality.");
        if (g("tbi")) L.push("Traumatic brain injury or fever: both are independently associated with mortality in this syndrome.");
        L.push(g("carb") ? "Carbohydrate calories being given: continue, since carbohydrate depletion predisposes through impaired mitochondrial fatty acid oxidation." : "Provide adequate carbohydrate calories, around 6 to 8 mg/kg per minute of glucose: carbohydrate depletion predisposes to the syndrome.");
        L.push(stop ? "STOP THE PROPOFOL, change sedative, consider early continuous haemofiltration or haemodialysis, and treat hyperkalaemia and rhabdomyolysis. Mortality is high, so prevention matters more than treatment." : "No stopping criterion met today. Check lactate, blood gas, creatine kinase and triglycerides DAILY while the infusion continues, and note that normal triglycerides do not exclude the syndrome.");
        return L;
      });
    },
    pepcalc(el, U) {
      build(el, U, "Post-ERCP pancreatitis", [["age", "Age (years)", "e.g. 34"], ["bili", "Bilirubin (micromol/L)", "e.g. 12"], ["lipase", "Lipase at 24 hours (times upper limit)", "e.g. 4"]], [["female", "Female"], ["sod", "Suspected sphincter of Oddi dysfunction with a non-dilated duct"], ["difficult", "Difficult cannulation, pancreatic duct injection or precut"], ["nsaid", "Rectal diclofenac or indometacin given BEFORE or during the procedure"], ["pain", "New or worsened abdominal pain needing admission"], ["contra", "Peptic ulcer or renal disease"]], (v, g) => {
        const a = v("age"), b = v("bili"), lp = v("lipase"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(b) || b < 0 || b > 1000 || !n(lp) || lp < 0 || lp > 200) return null;
        let risk = 0;
        if (g("female")) risk++;
        if (a < 50) risk++;
        if (g("sod")) risk += 2;
        if (g("difficult")) risk += 2;
        if (b < 20) risk++;
        L.push("Risk points: " + risk + ". The highest-risk patient is a YOUNG WOMAN with suspected sphincter of Oddi dysfunction, a normal bilirubin and a non-dilated duct — exactly the patient in whom ERCP is least likely to help.");
        if (g("sod") && b < 20) L.push("BEFORE PROCEEDING, ask whether magnetic resonance cholangiopancreatography or endoscopic ultrasound would answer the question instead. Not doing the ERCP is the most effective prevention of all.");
        L.push(g("nsaid") ? "Rectal non-steroidal drug given before or during the procedure: correct. Giving it afterwards in recovery loses the prophylaxis." : (g("contra") ? "Peptic ulcer or renal disease: avoid the rectal non-steroidal drug and rely on prophylactic pancreatic stenting and hydration instead." : "GIVE RECTAL DICLOFENAC OR INDOMETACIN 100 mg BEFORE OR DURING the procedure — more than 30 minutes before, or during. This is routinely recommended for everyone without a contraindication."));
        if (g("difficult")) L.push("Difficult cannulation, pancreatic duct injection or guidewire passage, or precut: place a PROPHYLACTIC PANCREATIC STENT, which is recommended in selected high-risk patients including inadvertent guidewire insertion, duct opacification and double-guidewire cannulation.");
        L.push("Use lactated Ringer's solution: a 20 mL/kg bolus then 3 mL/kg per hour for 8 hours, as advised in the American guidance — not normal saline. Use wire-guided cannulation.");
        if (lp >= 3 && g("pain")) L.push("Lipase " + lp + " times the upper limit at 24 hours WITH new or worsened pain needing admission: this meets the definition of post-ERCP pancreatitis. Treat as acute pancreatitis with fluids, analgesia and early enteral feeding. Salvage pancreatic stenting is advised AGAINST.");
        else if (lp >= 3) L.push("Lipase " + lp + " times the upper limit without pain or a need for admission: this is asymptomatic hyperamylasaemia, which is common after ERCP and is NOT pancreatitis. Do not treat it as such.");
        else L.push("Lipase " + lp + " times the upper limit: below the threshold of three times normal required for the diagnosis.");
        return L;
      });
    },
    sall4calc(el, U) {
      build(el, U, "SALL4-related disorders", [["creat", "Creatinine (micromol/L)", "e.g. 70"], ["age", "Age (years)", "e.g. 6"]], [["duane", "Eye cannot abduct, with globe retraction on adduction"], ["radial", "Radial ray defect: thumb or radius anomaly"], ["renal", "Renal anomaly on ultrasound"], ["deaf", "Hearing loss"], ["tbx5", "TBX5 testing already negative"], ["renalus", "Renal ultrasound done"]], (v, g) => {
        const c = v("creat"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 3000 || !n(a) || a < 0 || a > 120) return null;
        if (g("duane")) L.push("DUANE ANOMALY: the eye cannot abduct and the globe retracts with narrowing of the palpebral fissure on adduction. In a child with a squint this sign should send the examiner straight to the thumbs and forearms.");
        if (g("duane") && g("radial")) L.push("Duane anomaly WITH a radial ray defect is a SALL4-related disorder, not Holt-Oram syndrome. The radial defect is identical, which is why these children are frequently mislabelled and investigated only for heart disease.");
        if (g("deaf") && g("radial")) L.push("Hearing loss beside a radial defect should also redirect testing from TBX5 to SALL4.");
        if (g("radial") && !g("duane") && !g("deaf") && !g("renal")) L.push("A radial defect alone with no eye, ear or kidney feature favours Holt-Oram syndrome: send TBX5, and remember that conduction disease there needs annual electrocardiography.");
        L.push(g("renalus") ? "Renal ultrasound done: look for malrotation, ectopia, horseshoe kidney, hypoplasia, vesicoureteric reflux and bladder diverticula." : "ARRANGE A RENAL ULTRASOUND. This is the difference that matters: a Holt-Oram label leads to cardiac surveillance alone, while a SALL4 diagnosis needs eye, ear, kidney and heart follow-up together.");
        if (c > 110 && a < 18) L.push("Creatinine " + c + " micromol/L at " + a + " years is raised: refer to nephrology or urology.");
        if (g("tbx5")) L.push("TBX5 negative: send SALL4 sequencing, which detects small intragenic deletions, insertions and missense, nonsense and splice-site changes. A variant of uncertain significance settles nothing either way.");
        L.push("Manage each manifestation: surgery for strabismus, forearm malformation and heart defects; nephrology or urology for renal anomalies; antiarrhythmic drugs or a pacemaker for conduction defects.");
        L.push("This phenotype is the closest genetic mimic of thalidomide embryopathy — worth remembering when a radial defect is blamed on a drug. About 40 to 50% of cases are de novo, so examine apparently unaffected parents for a subtle thumb or unnoticed eye movement limitation.");
        return L;
      });
    },
    umscalc(el, U) {
      build(el, U, "Ulnar-mammary syndrome", [["age", "Age (years)", "e.g. 15"], ["lh", "LH (IU/L)", "e.g. 0.8"]], [["ulnar", "Ulnar-side defect: absent or hypoplastic fourth and fifth fingers"], ["sweat", "Absent axillary sweating, hair or odour"], ["breast", "Hypoplastic nipples, areolas or breast tissue"], ["puberty", "Delayed or absent puberty"], ["echo", "Echocardiogram done"], ["preg", "Pregnancy planned or current"]], (v, g) => {
        const a = v("age"), lh = v("lh"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(lh) || lh < 0 || lh > 200) return null;
        if (g("ulnar")) L.push("Defect on the ULNAR, little finger side: this is the mirror image of Holt-Oram syndrome, and since the thumb is usually normal the condition is not confused with the radial ray syndromes once the side is noted.");
        else L.push("CHECK WHICH SIDE OF THE HAND is affected: ulnar-side defects point here, radial-side defects to Holt-Oram syndrome.");
        if (g("sweat")) L.push("ABSENT AXILLARY SWEATING, HAIR OR ODOUR: this apocrine defect is unique among the limb syndromes and is the diagnostic question that costs nothing to ask.");
        else L.push("Ask whether the patient sweats under the arms and has axillary hair — absent apocrine function is the distinguishing feature.");
        if (g("breast")) L.push("Breast and nipple hypoplasia ranges from athelia, with no nipple at all, to mild hypoplasia. An adolescent with failure of breast development and odd hands has the diagnosis in front of the examiner.");
        if (g("puberty") && lh < 2 && a >= 13) L.push("Delayed puberty with LH " + lh + " IU/L at " + a + " years suggests hypogonadotropic hypogonadism, which is well described here and needs sex steroid induction. Do not simply watch — measure gonadotrophins and treat.");
        else if (g("puberty")) L.push("Delayed or absent puberty: measure gonadotrophins and sex steroids rather than waiting, particularly in boys.");
        L.push(g("echo") ? "Echocardiogram done: continue cardiac surveillance, since TBX3 lies in the same developmental pathway as TBX5." : "ARRANGE AN ECHOCARDIOGRAM: congenital heart disease is part of the spectrum.");
        if (g("preg")) L.push("PREGNANCY PLANNED OR CURRENT: discuss now that lactation may not be possible. Discovering it after delivery causes avoidable distress.");
        L.push("Also screen for dental anomalies, short stature with possible growth hormone deficiency, obesity, pyloric stenosis and imperforate anus.");
        L.push("Send TBX3 sequencing. Inheritance is autosomal dominant through haploinsufficiency with INCOMPLETE PENETRANCE, so an apparently unaffected parent may still carry the variant.");
        return L;
      });
    },
    feingoldcalc(el, U) {
      build(el, U, "Feingold syndrome type 1", [["oc", "Head circumference centile", "e.g. 2"], ["age", "Age (months)", "e.g. 6"]], [["brachy", "Brachymesophalangy of the second and fifth fingers"], ["toes", "Cutaneous syndactyly of the toes"], ["atresia", "Oesophageal or duodenal atresia"], ["fissures", "Short palpebral fissures"], ["parents", "Parents examined and measured"], ["vacterl", "Being investigated as VACTERL association"]], (v, g) => {
        const oc = v("oc"), m = v("age"), L = [];
        if (!n(oc) || oc < 0 || oc > 100 || !n(m) || m < 0 || m > 1200) return null;
        let core = 0;
        if (oc < 3) core++;
        if (g("brachy")) core++;
        if (g("toes")) core++;
        if (g("atresia")) core++;
        L.push("Core features present: " + core + " of 4 (microcephaly, brachymesophalangy of the second and fifth fingers, toe syndactyly, oesophageal or duodenal atresia). THREE OR MORE were used as diagnostic criteria in the published series.");
        if (oc < 3) L.push("Head circumference centile " + oc + ": microcephaly, present in about 86%. Note it is POSTNATAL — the head can be normal at birth, so measure serially and do not exclude the diagnosis on a normal newborn measurement.");
        else L.push("Head circumference centile " + oc + " at " + m + " months: microcephaly here is postnatal, so a normal measurement now does not exclude the diagnosis. Measure serially.");
        if (g("brachy")) L.push("Brachymesophalangy, a short middle phalanx of the second and fifth fingers, makes the index and little fingers look short with clinodactyly. With toe syndactyly, classically second-third and fourth-fifth, this is the pattern that should prompt MYCN testing.");
        if (g("atresia")) L.push("GASTROINTESTINAL ATRESIA: repair it immediately. A newborn with oesophageal or duodenal atresia whose head is small and whose toes are webbed has a syndromic diagnosis that changes the counselling entirely.");
        if (g("vacterl")) L.push("Being investigated as VACTERL association: look deliberately at the middle phalanges and the toes. That is the step most often omitted.");
        L.push(g("parents") ? "Parents examined and measured: about 60% of affected individuals have an affected parent, so this often makes the diagnosis in the same visit without a test." : "EXAMINE AND MEASURE BOTH PARENTS' hands, feet and head circumference — about 60% have an affected parent.");
        L.push("Confirm with MYCN sequencing, adding chromosomal microarray for large deletions or duplications that sequencing cannot detect. A variant of uncertain significance neither establishes nor rules out the diagnosis.");
        L.push("Tell the family that learning difficulty is usually MILD and intelligence is frequently normal. Inheritance is autosomal dominant, and prenatal or preimplantation testing is possible once the familial variant is known.");
        return L;
      });
    }
  });
})();
