/* N-435 calculators: lpicalc, danoncalc, barthcalc, laldcalc, gacalc */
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
    lpicalc(el, U) {
      build(el, U, "Lysinuric protein intolerance", [["nh3", "Ammonia (µmol/L)", "e.g. 120"], ["fer", "Ferritin (µg/L)", "e.g. 900"], ["wt", "Weight (kg)", "e.g. 15"]], [["avers", "Aversion to meat, fish, eggs or milk"], ["vom", "Vomiting or drowsiness after protein"], ["aa", "Urine lysine, arginine and ornithine high with low plasma levels"], ["cyto", "Cytopenias"], ["lung", "Cough, breathlessness or abnormal chest imaging"], ["ivaa", "Intravenous amino acids being considered"]], (v, g) => {
        const a = v("nh3"), f = v("fer"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 3000 || !n(f) || f < 0 || f > 100000 || !n(w) || w <= 0 || w > 150) return null;
        if (g("ivaa")) L.push("STOP: do not give protein or amino acid boluses, including intravenous amino acids, without metabolic cover — they precipitate hyperammonaemic crisis.");
        if (a > 100) L.push("Ammonia " + a + " µmol/L: stop protein, give intravenous glucose, intravenous arginine chloride and nitrogen scavengers (sodium benzoate, sodium phenylacetate), and seek metabolic advice now.");
        else L.push("Ammonia " + a + " µmol/L is acceptable — recheck after any protein load or intercurrent illness.");
        if (g("aa")) L.push("Characteristic amino acid pattern: confirm with SLC7A7 sequencing.");
        else if (g("avers") || g("vom")) L.push("Protein aversion or post-protein symptoms: send paired plasma and urine amino acids and urinary orotic acid.");
        const lo = (w * 1).toFixed(0), hi = (w * 1.5).toFixed(0);
        L.push("Maintenance: protein about 1–1.5 g/kg/day (roughly " + lo + "–" + hi + " g/day at this weight) with oral citrulline, L-lysine and carnitine.");
        if (f > 500 || g("cyto")) L.push("Ferritin " + f + " µg/L or cytopenias: check lactate dehydrogenase, triglycerides and blood film — an HLH-like crisis can be fatal and needs urgent haematology.");
        if (g("lung")) L.push("Respiratory symptoms: imaging and lung function for pulmonary alveolar proteinosis.");
        L.push("Annual surveillance: renal function, lung imaging and function, ferritin, lactate dehydrogenase and bone density.");
        return L;
      });
    },
    danoncalc(el, U) {
      build(el, U, "Danon disease", [["age", "Age (years)", "e.g. 16"], ["wall", "Maximum wall thickness (mm)", "e.g. 30"], ["ef", "Ejection fraction (%)", "e.g. 45"], ["ck", "Creatine kinase (U/L)", "e.g. 600"]], [["male", "Male patient"], ["pre", "Pre-excitation on ECG"], ["volt", "Very high QRS voltages"], ["arr", "Syncope or ventricular arrhythmia"], ["lamp", "LAMP2 variant confirmed"], ["fam", "Family screened"]], (v, g) => {
        const a = v("age"), wl = v("wall"), e = v("ef"), c = v("ck"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(wl) || wl < 5 || wl > 60 || !n(e) || e < 5 || e > 80 || !n(c) || c < 0 || c > 20000) return null;
        if (c > 200 && wl >= 15) L.push("Wall thickness " + wl + " mm with creatine kinase " + c + " U/L: raised creatine kinase points away from sarcomeric hypertrophic cardiomyopathy — test LAMP2.");
        else if (wl >= 15) L.push("Wall thickness " + wl + " mm with a normal creatine kinase: sarcomeric disease is more likely, but test LAMP2 if the ECG shows pre-excitation or very high voltages.");
        if (g("pre") || g("volt")) L.push("High voltages with pre-excitation is the characteristic Danon ECG.");
        if (g("arr")) L.push("Syncope or ventricular arrhythmia: urgent assessment for an implantable defibrillator and transplant listing.");
        if (g("male") && (g("lamp") || (g("pre") && c > 200))) L.push("Male with Danon disease: refer for transplantation assessment early — males typically reach heart failure or transplant by the third decade, and waiting for usual thresholds loses patients. Transplant outcomes are acceptable and cognition usually stays stable.");
        else if (!g("male") && g("lamp")) L.push("Female carrier: presentation is later and often dilated rather than hypertrophic — continue annual surveillance.");
        if (e < 50) L.push("Ejection fraction " + e + "%: start heart failure treatment and escalate the transplant discussion.");
        if (!g("fam")) L.push("Screen all first-degree relatives with ECG, echocardiogram and creatine kinase.");
        L.push("Arrange ophthalmology review for pigmentary retinopathy.");
        return L;
      });
    },
    barthcalc(el, U) {
      build(el, U, "Barth syndrome", [["anc", "Neutrophil count (x10^9/L)", "e.g. 0.4"], ["ef", "Ejection fraction (%)", "e.g. 40"], ["age", "Age (years)", "e.g. 2"]], [["fever", "Fever now"], ["mlcl", "Raised monolysocardiolipin to cardiolipin ratio"], ["mgc", "3-methylglutaconic aciduria"], ["gcsf", "On granulocyte colony-stimulating factor"], ["ulcer", "Mouth ulcers or gingivitis"], ["growth", "Short stature or poor growth"]], (v, g) => {
        const c = v("anc"), e = v("ef"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 50 || !n(e) || e < 5 || e > 80 || !n(a) || a < 0 || a > 70) return null;
        if (g("fever")) L.push("Fever: take cultures and start broad-spectrum antibiotics now — treat as febrile neutropenia until the count is known.");
        if (c < 1.5) L.push("Neutrophils " + c + " x10^9/L: neutropenia may be persistent, intermittent or cyclical; granulocyte colony-stimulating factor is effective.");
        if (g("ulcer")) L.push("Mouth ulcers or gingivitis: dental review and oral hygiene programme.");
        if (g("mlcl") || g("mgc")) L.push("Raised cardiolipin ratio or 3-methylglutaconic aciduria: confirm with TAFAZZIN sequencing. A dried blood spot can be posted to a referral laboratory.");
        else L.push("Send a dried blood spot for the monolysocardiolipin to cardiolipin ratio and urine organic acids.");
        if (e < 50) L.push("Ejection fraction " + e + "%: heart failure treatment, arrhythmia monitoring and consideration of a defibrillator; transplant assessment if refractory.");
        else L.push("Ejection fraction " + e + "%: continue surveillance — function may improve in childhood and deteriorate again in adolescence.");
        if (!g("gcsf") && c < 1.0) L.push("Discuss starting granulocyte colony-stimulating factor.");
        if (g("growth")) L.push("Growth failure is characteristic with a late catch-up spurt: dietetic support and frequent feeds, which also prevent hypoglycaemia.");
        if (a < 1) L.push("Infancy carries the highest mortality from heart failure — intensive cardiac care.");
        return L;
      });
    },
    laldcalc(el, U) {
      build(el, U, "Lysosomal acid lipase deficiency", [["age", "Age (years)", "e.g. 12"], ["ldl", "LDL cholesterol (mmol/L)", "e.g. 5"], ["hdl", "HDL cholesterol (mmol/L)", "e.g. 0.8"], ["alt", "ALT (U/L)", "e.g. 90"]], [["hep", "Hepatomegaly or splenomegaly"], ["adr", "Adrenal calcification on imaging"], ["ftt", "Vomiting, diarrhoea or failure to thrive in infancy"], ["enz", "Dried blood spot enzyme activity low"], ["fib", "Fibrosis or cirrhosis on imaging or biopsy"], ["ert", "On sebelipase alfa"]], (v, g) => {
        const a = v("age"), l = v("ldl"), h = v("hdl"), t = v("alt"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(l) || l < 0 || l > 30 || !n(h) || h <= 0 || h > 5 || !n(t) || t < 0 || t > 5000) return null;
        if (g("adr")) L.push("Adrenal calcification is nearly diagnostic in an infant with hepatosplenomegaly — send a dried blood spot enzyme assay urgently.");
        if (l > 3.5 && h < 1.0 && t > 40) L.push("LDL " + l + " with HDL " + h + " mmol/L and ALT " + t + " U/L: this pattern — high LDL, low HDL and liver enzyme rise — should prompt an enzyme assay rather than a diagnosis of fatty liver with familial hypercholesterolaemia.");
        else L.push("Lipid and liver pattern recorded; test the enzyme anyway if hepatomegaly is unexplained.");
        if (g("enz")) L.push("Low enzyme activity: confirm with LIPA sequencing and start sebelipase alfa — urgently in infants.");
        else L.push("Send a dried blood spot for lysosomal acid lipase activity; it is simple and decisive.");
        if (g("ftt") && a < 2) L.push("Infantile form: treat as an emergency — enzyme replacement plus nutritional support; untreated it is usually fatal within the first year.");
        if (g("fib")) L.push("Fibrosis or cirrhosis: hepatology review, surveillance for portal hypertension, and transplant assessment if decompensated.");
        L.push(g("ert") ? "On enzyme replacement: monitor liver enzymes, elastography and lipids." : "Lipid-lowering with a statin and ezetimibe helps the lipids but does not stop liver progression.");
        if (g("hep")) L.push("Assess spleen size, blood counts and nutrition at each visit.");
        return L;
      });
    },
    gacalc(el, U) {
      build(el, U, "Gyrate atrophy", [["orn", "Plasma ornithine (µmol/L)", "e.g. 700"], ["age", "Age (years)", "e.g. 12"]], [["night", "Night blindness"], ["scal", "Scalloped chorioretinal atrophy"], ["myop", "High myopia"], ["cat", "Cataract"], ["b6", "Pyridoxine trial given"], ["diet", "Arginine-restricted diet in place"]], (v, g) => {
        const o = v("orn"), a = v("age"), L = [];
        if (!n(o) || o < 0 || o > 3000 || !n(a) || a < 0 || a > 90) return null;
        if (o > 300) L.push("Plasma ornithine " + o + " µmol/L is markedly raised (normal is well under 100): this confirms ornithine aminotransferase deficiency — send OAT sequencing.");
        else if (g("night") && g("scal")) L.push("Ornithine " + o + " µmol/L: repeat fasting, because the clinical picture fits; if it stays normal, consider retinitis pigmentosa and choroideremia.");
        else L.push("Ornithine " + o + " µmol/L is not raised: look for other retinal dystrophies.");
        L.push(g("b6") ? "Pyridoxine trialled: continue only if plasma ornithine falls — about 30% of genotypes respond, and responders have a notably better prognosis." : "Trial high-dose pyridoxine now and measure ornithine before and after; it is cheap and a third of genotypes respond.");
        L.push(g("diet") ? "Arginine-restricted diet in place: monitor ornithine, growth and nutrition; protein restriction lowers ornithine by anywhere from 16% to over 90%." : "Start an arginine-restricted diet with an arginine-free amino acid mixture; a natural low-protein diet is an acceptable alternative if the semisynthetic one is refused.");
        if (g("cat")) L.push("Cataract: ophthalmic assessment for surgery — it is a treatable cause of visual decline here.");
        if (g("myop")) L.push("High myopia: refraction and retinal review; watch for retinal detachment.");
        if (a < 16) L.push("Childhood treatment gives the best chance of preserving visual field — start now.");
        L.push("Add creatine for myopathy, consider lysine as an adjunct, and arrange low-vision support and counselling.");
        return L;
      });
    }
  });
})();
