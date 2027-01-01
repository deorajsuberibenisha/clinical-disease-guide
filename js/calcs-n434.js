/* N-434 calculators: nkhcalc, mocdcalc, pdecalc, ccdscalc, zsdcalc */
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
    nkhcalc(el, U) {
      build(el, U, "Nonketotic hyperglycinaemia", [["csf", "CSF glycine (µmol/L)", "e.g. 150"], ["pl", "Plasma glycine (µmol/L)", "e.g. 900"]], [["blood", "CSF sample was blood-stained"], ["enc", "Lethargy, hypotonia or coma in the first days"], ["myo", "Erratic myoclonic jerks or hiccups"], ["burst", "Burst suppression on EEG"], ["vpa", "On valproate"], ["vent", "Ventilated"]], (v, g) => {
        const c = v("csf"), p = v("pl"), L = [];
        if (!n(c) || c < 0 || c > 2000 || !n(p) || p <= 0 || p > 5000) return null;
        const r = c / p;
        L.push("CSF-to-plasma glycine ratio " + r.toFixed(3) + " (CSF " + c + ", plasma " + p + " µmol/L); normal is under about 0.02.");
        if (g("blood")) L.push("The sample was blood-stained, which falsely raises CSF glycine — repeat the tap before relying on the ratio.");
        else if (r > 0.08) L.push("Ratio above about 0.08 with raised CSF glycine: this is classic nonketotic hyperglycinaemia — confirm with GLDC and AMT testing.");
        else if (r > 0.02) L.push("Ratio mildly raised: consider the attenuated form; repeat and send GLDC and AMT sequencing.");
        else L.push("Ratio within the normal range: look for other causes of neonatal encephalopathy.");
        if (g("vpa")) L.push("STOP valproate — it raises glycine and worsens the disease.");
        if (g("enc") || g("myo") || g("burst")) L.push("Clinical picture fits: also exclude molybdenum cofactor deficiency (urate, urine sulphite) and pyridoxine-dependent epilepsy (pyridoxine trial).");
        L.push("Treatment: sodium benzoate to lower plasma glycine, plus dextromethorphan or ketamine at the NMDA glycine site; neither is curative.");
        if (g("vent")) L.push("Ventilated infant: discuss goals of care early — many breathe spontaneously again but are left with severe disability.");
        return L;
      });
    },
    mocdcalc(el, U) {
      build(el, U, "Molybdenum cofactor deficiency", [["ur", "Serum urate (µmol/L)", "e.g. 30"], ["day", "Age (days)", "e.g. 3"]], [["sz", "Intractable seizures"], ["sulf", "Urine sulphite dipstick positive on fresh urine"], ["typea", "Type A (MOCS1) confirmed"], ["fos", "Fosdenopterin available"], ["lens", "Dislocated lens"], ["b6", "Pyridoxine trial already given"]], (v, g) => {
        const u = v("ur"), d = v("day"), L = [];
        if (!n(u) || u < 0 || u > 1000 || !n(d) || d < 0 || d > 400) return null;
        if (u < 60) L.push("Serum urate " + u + " µmol/L is very low: in an encephalopathic newborn this points to molybdenum cofactor deficiency (or xanthinuria) — test urine sulphite now.");
        else L.push("Serum urate " + u + " µmol/L is not low: molybdenum cofactor deficiency is unlikely, but isolated sulphite oxidase deficiency has a normal urate and looks identical.");
        L.push(g("sulf") ? "Positive sulphite on fresh urine supports the diagnosis: send S-sulphocysteine and MOCS1, MOCS2 and GPHN sequencing urgently." : "Dipstick fresh urine at the cot side — sulphite degrades quickly, so a laboratory sample may be falsely negative.");
        if (d <= 14) L.push("Age " + d + " days: outcomes are better when treatment begins within 14 days of birth — expedite genotyping.");
        else L.push("Age " + d + " days: treatment beyond two weeks is still worthwhile but injury already sustained will not reverse.");
        if (g("typea")) L.push(g("fos") ? "Type A with fosdenopterin available: start immediately." : "Type A confirmed: arrange fosdenopterin urgently through a referral centre — it is the only replacement therapy.");
        else L.push("Genotype first: only type A (MOCS1) responds to fosdenopterin; types B and C need supportive and palliative care.");
        if (!g("b6")) L.push("Give a pyridoxine trial while awaiting results — pyridoxine-dependent epilepsy is a treatable mimic.");
        if (g("lens")) L.push("Dislocated lens: ophthalmology review.");
        L.push("Counsel the family and arrange prenatal diagnosis for future pregnancies.");
        return L;
      });
    },
    pdecalc(el, U) {
      build(el, U, "Pyridoxine-dependent epilepsy", [["wt", "Weight (kg)", "e.g. 3.2"], ["age", "Age (years)", "e.g. 0"]], [["refr", "Seizures resistant to standard antiseizure medicines"], ["resp", "Seizures stopped after pyridoxine"], ["apn", "Apnoea or hypotonia after the first dose"], ["aasa", "Alpha-aminoadipic semialdehyde raised"], ["diet", "Lysine-restricted diet and arginine in place"], ["sick", "Written sick-day plan given"]], (v, g) => {
        const w = v("wt"), a = v("age"), L = [];
        if (!n(w) || w <= 0 || w > 120 || !n(a) || a < 0 || a > 60) return null;
        if (g("refr") && !g("resp")) L.push("Give a pyridoxine trial where ventilation is available — in the newborn typically 100 mg intravenously, repeated if needed.");
        const lo = Math.round(w * 15), hi = Math.round(w * 30);
        L.push("Maintenance pyridoxine at 15–30 mg/kg/day for this weight is about " + lo + "–" + hi + " mg/day in divided doses; use the lowest effective dose, since very high doses risk sensory neuropathy.");
        if (g("apn")) L.push("Apnoea or hypotonia after the first dose supports the diagnosis — support breathing and continue treatment.");
        if (g("resp")) L.push("Response to pyridoxine: continue it lifelong and send alpha-aminoadipic semialdehyde and ALDH7A1 sequencing.");
        else L.push("No response yet: repeat doses and consider pyridoxal-5-phosphate for PNPO deficiency; a single negative trial does not exclude the diagnosis.");
        if (g("aasa")) L.push("Raised alpha-aminoadipic semialdehyde confirms the diagnosis; it stays raised on treatment, so timing of the sample does not matter.");
        L.push(g("diet") ? "Lysine restriction and arginine in place: monitor growth, nutrition and development with a metabolic dietitian." : "Discuss adding a lysine-restricted diet with pharmacological arginine — pyridoxine alone often leaves developmental delay, though the evidence is limited and the diet is burdensome.");
        if (!g("sick")) L.push("Give the family a written sick-day plan with an extra pyridoxine dose during fever, and an emergency letter stating the diagnosis.");
        if (a >= 1) L.push("Arrange developmental and speech assessment — cognitive problems are common despite seizure control.");
        return L;
      });
    },
    ccdscalc(el, U) {
      build(el, U, "Cerebral creatine deficiency", [["gaa", "Plasma guanidinoacetate (µmol/L)", "e.g. 4"], ["ratio", "Urinary creatine:creatinine ratio (mmol/mol)", "e.g. 2000"]], [["mrs", "Creatine peak absent or low on spectroscopy"], ["speech", "Speech much more affected than other skills"], ["sz", "Seizures"], ["male", "Male patient"], ["tx", "On creatine monohydrate"], ["orn", "On ornithine with arginine restriction"]], (v, g) => {
        const q = v("gaa"), r = v("ratio"), L = [];
        if (!n(q) || q < 0 || q > 200 || !n(r) || r < 0 || r > 100000) return null;
        if (g("mrs")) L.push("Reduced or absent creatine peak on spectroscopy confirms cerebral creatine deficiency — note that heterozygous females with transporter deficiency may have a normal peak.");
        if (q > 5) L.push("Guanidinoacetate " + q + " µmol/L is high: GAMT deficiency — start creatine monohydrate AND ornithine with arginine or protein restriction; this is the most severe form and responds best when treated early.");
        else if (q < 0.5) L.push("Guanidinoacetate " + q + " µmol/L is low: AGAT deficiency — creatine monohydrate alone usually works well.");
        else L.push("Guanidinoacetate " + q + " µmol/L is in the middle range: check the urinary creatine-to-creatinine ratio for transporter deficiency.");
        if (r > 1000 && g("male")) L.push("Urinary creatine-to-creatinine ratio " + r + " in a male: creatine transporter (SLC6A8) deficiency — expect benefit in only about a third, since creatine cannot enter the brain.");
        if (g("speech")) L.push("Disproportionate speech impairment with relatively better comprehension is typical.");
        if (g("sz")) L.push("Seizures: treat conventionally; control improves as guanidinoacetate falls in GAMT deficiency.");
        if (g("tx")) L.push("On creatine: check renal function yearly for creatine-associated nephropathy and repeat spectroscopy periodically.");
        if (g("orn")) L.push("On ornithine and arginine restriction: monitor guanidinoacetate, growth and nutrition with a dietitian.");
        L.push("Arrange speech therapy and educational support, and counsel the family including carrier testing.");
        return L;
      });
    },
    zsdcalc(el, U) {
      build(el, U, "Zellweger spectrum disorder", [["age", "Age (years)", "e.g. 3"], ["vlcfa", "Plasma C26:0 as multiple of upper limit (1 = normal)", "e.g. 3"]], [["floppy", "Profound hypotonia or poor feeding in the newborn"], ["chol", "Cholestatic jaundice or coagulopathy"], ["sens", "Hearing loss or retinal dystrophy"], ["stip", "Stippled calcification on knee X-ray"], ["adr", "Adrenal function checked"], ["pex", "PEX variant confirmed"]], (v, g) => {
        const a = v("age"), f = v("vlcfa"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(f) || f < 0 || f > 100) return null;
        L.push(f > 1.5 ? "Plasma C26:0 raised at " + f + " times the upper limit: send red cell plasmalogens, phytanic and pipecolic acid, and a PEX gene panel." : "Very long chain fatty acids near normal: Zellweger spectrum is unlikely, but repeat if the clinical picture is strong and consider rhizomelic chondrodysplasia punctata.");
        if (g("floppy") && g("chol")) L.push("Floppy newborn with cholestasis: examine the forehead and fontanelle, and X-ray the knees for stippled calcification — a cheap and striking clue.");
        if (g("stip")) L.push("Chondrodysplasia punctata supports the diagnosis.");
        if (g("pex")) L.push("PEX variant confirmed: begin the surveillance programme — annual liver function and clotting with liver imaging, annual audiology and ophthalmology, six-monthly dental review, and head MRI for white matter change.");
        if (!g("adr")) L.push("Check ACTH and cortisol by the first birthday and annually thereafter — adrenal insufficiency is common and treatable.");
        if (g("sens")) L.push("Sensory loss is the main handicap in survivors: arrange hearing aids and low-vision support now, not later.");
        if (a < 1) L.push("Severe neonatal form: feeding support and gastrostomy, fat-soluble vitamins, and palliative planning alongside active care.");
        else L.push("Milder form: fat-soluble vitamins, vitamin D and bone protection, and rehabilitation for progressive sensory and neurological loss.");
        L.push("There is no curative therapy; care is supportive and surveillance-based.");
        return L;
      });
    }
  });
})();
