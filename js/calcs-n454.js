/* N-454 calculators: slscalc, jeunecalc, mksyncalc, ofdcalc, sengerscalc */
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
    slscalc(el, U) {
      build(el, U, "Senior-Loken syndrome", [["creat", "Creatinine (micromol/L)", "e.g. 120"], ["age", "Age (years)", "e.g. 9"]], [["retina", "Pigmentary retinopathy or early severe visual loss"], ["nyst", "Nystagmus from the first months"], ["poly", "Polydipsia, polyuria or secondary enuresis"], ["renaldone", "Renal function and ultrasound done"], ["erg", "Electroretinogram done"], ["del", "Genetic test able to detect deletions"]], (v, g) => {
        const c = v("creat"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 3000 || !n(a) || a < 0 || a > 120) return null;
        if (g("retina") && !g("renaldone")) L.push("RETINOPATHY WITHOUT RENAL TESTING: every child with an early pigmentary retinopathy needs creatinine, early morning urine osmolality and a renal ultrasound. The kidney disease is silent and is otherwise found only in renal failure.");
        if (!g("retina") && g("poly") && !g("erg")) L.push("NEPHRONOPHTHISIS WITHOUT EYE TESTING: arrange an electroretinogram and retinal examination. The two halves reach different clinics years apart, which is why this diagnosis is missed.");
        if (g("nyst")) L.push("Nystagmus with poor vision from the first months amounts to Leber congenital amaurosis, seen with CEP290 or IQCB1 variants. A blind infant with wandering eyes needs the kidneys checked.");
        if (g("poly")) L.push("Polyuria, nocturia or secondary enuresis reflects the concentrating defect of nephronophthisis. The urine dipstick is typically BLAND, and the kidneys are small or normal rather than enlarged.");
        if (c > 150) L.push("Creatinine " + c + " micromol/L at " + a + " years: plan dialysis or transplantation. Transplantation works well because nephronophthisis does NOT recur in the graft.");
        else L.push("Creatinine " + c + " micromol/L: renal function can be normal at first, so repeat it on schedule. Early diagnosis allows measures that delay progression.");
        L.push(g("renaldone") ? "Renal assessment done: ultrasound may show normal-sized echogenic kidneys with corticomedullary cysts." : "Arrange renal ultrasound and function now.");
        L.push(g("del") ? "Deletion-capable genetic testing used: correct, since the commonest variant is a deletion of NPHP1. The panel should also cover IQCB1, NPHP4, CEP290 and SDCCAG8." : "ENSURE THE GENETIC TEST DETECTS DELETIONS — the commonest variant is an NPHP1 deletion and sequencing alone will miss it.");
        L.push("No treatment prevents the progression of vision loss. Arrange low-vision services, braille teaching and educational support BEFORE sight is lost, and screen siblings.");
        return L;
      });
    },
    jeunecalc(el, U) {
      build(el, U, "Jeune syndrome", [["age", "Age (years)", "e.g. 2"], ["creat", "Creatinine (micromol/L)", "e.g. 60"]], [["chest", "Narrow bell-shaped chest with short horizontal ribs"], ["trident", "Trident acetabular roof on pelvic radiograph"], ["distress", "Respiratory distress or oxygen requirement"], ["poly", "Postaxial polydactyly"], ["renaldone", "Kidney and liver function checked in the last year"], ["eye", "Retinal assessment done"]], (v, g) => {
        const a = v("age"), c = v("creat"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(c) || c < 0 || c > 3000) return null;
        if (g("chest") && g("trident")) L.push("Narrow bell-shaped chest with short horizontal ribs AND a trident acetabular roof: this is Jeune syndrome. The pelvic film is the single most useful diagnostic image.");
        else if (g("chest")) L.push("RADIOGRAPH THE PELVIS: a trident appearance of the acetabular roof supports the diagnosis and helps separate this from truly lethal skeletal dysplasias.");
        if (g("distress")) L.push("The lungs here are CONSTRAINED, not primarily diseased, so the baby looks worse than the lung tissue warrants. Do not write the child off as having lethal lung disease — refer for assessment for thoracic expansion surgery, which in reported series improved survival substantially.");
        if (g("poly")) L.push("Postaxial polydactyly supports the diagnosis; consider Ellis-van Creveld syndrome, which also has nail, tooth and heart defects.");
        if (a >= 2) L.push("Aged " + a + " years: the chest narrowing characteristically IMPROVES relatively with growth, so a survivor of the first two years often breathes much better later. That is the argument for aggressive early support.");
        if (c > 100 && a < 18) L.push("Creatinine " + c + " micromol/L at " + a + " years is raised for age: renal and hepatic abnormalities occur in about 30%, with renal failure in 38% of those affected. Plan renal replacement therapy.");
        L.push(g("renaldone") ? "Kidney and liver checked within the year: continue annually for life." : "CHECK CREATININE, URINE CONCENTRATING ABILITY AND LIVER FUNCTION. The kidney disease is silent and is what kills survivors, so test at least annually even in a child breathing normally.");
        L.push(g("eye") ? "Retina assessed." : "Arrange retinal assessment for the associated dystrophy.");
        L.push("Expansion procedures continue until growth stops, generally between 10 and 16 years. Life-threatening adverse events occurred in 9% of one operated cohort, so counsel the family honestly.");
        return L;
      });
    },
    mksyncalc(el, U) {
      build(el, U, "Meckel-Gruber syndrome", [["gest", "Gestation at scan (weeks)", "e.g. 13"]], [["kidneys", "Large echogenic cystic kidneys"], ["fluid", "Severe oligohydramnios or anhydramnios"], ["enceph", "Occipital encephalocele"], ["digits", "Postaxial polydactyly"], ["tissue", "Tissue or blood taken for genetic testing"], ["prev", "Previous affected pregnancy"]], (v, g) => {
        const w = v("gest"), L = [];
        if (!n(w) || w < 0 || w > 45) return null;
        let s = 0;
        if (g("kidneys")) s++;
        if (g("enceph")) s++;
        if (g("digits")) s++;
        L.push("Stigmata present: " + s + " of 3 (cystic renal dysplasia, occipital encephalocele, postaxial polydactyly). TWO of the three suffice for the diagnosis — do not wait for all three, since the encephalocele may be small and extra digits are easily missed.");
        if (g("kidneys") && g("fluid")) L.push("Large bright cystic kidneys WITH severe oligohydramnios: this combination should raise the diagnosis before the full triad is sought. The oligohydramnios is also the mechanism of death, since without amniotic fluid the lungs cannot develop.");
        if (w < 15) L.push("At " + w + " weeks: most cases can be diagnosed before 14 weeks and the condition can be confidently detected at the 11 to 14 week scan — but kidney and liver changes may not yet be visible, and no anomaly is obligatory for the diagnosis.");
        L.push("The outcome is fatal: the baby dies of pulmonary hypoplasia within minutes to hours of birth whatever is done. Explain this plainly and kindly; in a European registry 75.9% of pregnancies with a known outcome were terminated after prenatal diagnosis, 6.8% were fetal deaths and 17.3% live births.");
        L.push(g("tissue") ? "Tissue or blood taken: this is the only route to prenatal diagnosis in the next pregnancy. Test MKS1, TMEM67, CEP290 and related genes." : "TAKE BLOOD OR TISSUE at delivery or termination for genetic confirmation — without it there is no prenatal test next time. Request post-mortem examination with consent.");
        if (g("prev")) L.push("Previous affected pregnancy: recurrence is about one in four. Arrange testing before conception and an early scan.");
        L.push("Prescribe high-dose folic acid before the next pregnancy, offer an 11 to 14 week scan with early genetic testing, and provide bereavement support and genetic counselling. The same genes cause survivable Joubert and Bardet-Biedl phenotypes, so precise genetic diagnosis matters.");
        return L;
      });
    },
    ofdcalc(el, U) {
      build(el, U, "Oral-facial-digital syndrome type 1", [["sbp", "Systolic blood pressure (mmHg)", "e.g. 118"], ["age", "Age (years)", "e.g. 14"]], [["frenula", "Multiple thick accessory frenula"], ["tongue", "Lobulated or clefted tongue, with or without nodules"], ["lip", "Median pseudocleft of the upper lip or cleft palate"], ["digits", "Brachydactyly, clinodactyly, syndactyly or polydactyly"], ["renal", "Kidney ultrasound and function done"], ["cns", "Learning difficulty or seizures"]], (v, g) => {
        const s = v("sbp"), a = v("age"), L = [];
        if (!n(s) || s < 40 || s > 300 || !n(a) || a < 0 || a > 120) return null;
        if (g("frenula") && g("tongue")) L.push("Multiple thick accessory frenula WITH a lobulated tongue make this diagnosis at the bedside in seconds. Tongue nodules, usually hamartomas or lipomas, occur in at least a third and can be removed surgically.");
        else L.push("LIFT THE UPPER LIP AND LOOK UNDER THE TONGUE: thick accessory frenula with a lobulated tongue are the findings that settle this diagnosis.");
        if (g("lip")) L.push("Median pseudocleft of the upper lip, a high arched or cleft palate and missing or malpositioned teeth complete the oral picture. Arrange surgical and dental assessment.");
        if (g("digits")) L.push("Digital anomalies are often ASYMMETRICAL, because X-linked genes act in a mosaic fashion in females.");
        if (s >= 140 || (a < 18 && s >= 130)) L.push("Systolic blood pressure " + s + " mmHg is raised: hypertension is how the polycystic kidney disease usually declares itself. Assess renal function now.");
        L.push(g("renal") ? "Kidney ultrasound and function done: repeat annually FOR LIFE. Cystic kidney disease appears in adulthood in up to about half, behaving like the dominant form." : "ARRANGE KIDNEY ULTRASOUND AND RENAL FUNCTION. This is a ciliopathy, and polycystic kidney disease is the adult problem that is forgotten until it is too late.");
        if (g("cns")) L.push("Learning difficulty or seizures: image the brain for agenesis of the corpus callosum, posterior fossa cysts or porencephaly. Intelligence is normal in most.");
        L.push("Confirm with OFD1 molecular testing. Screen female relatives for renal disease EVEN IF they have no oral, facial or digital anomalies.");
        L.push("Counsel carefully: an affected woman transmits to half her children, and affected male pregnancies usually miscarry, so recurrent male pregnancy loss in the family is a clue. Monitor blood pressure and renal function closely in pregnancy.");
        return L;
      });
    },
    sengerscalc(el, U) {
      build(el, U, "Sengers syndrome", [["lactate", "Lactate (mmol/L)", "e.g. 5.2"], ["age", "Age (years)", "e.g. 1"], ["wall", "Interventricular septal thickness (mm)", "e.g. 12"]], [["cat", "Congenital or early cataracts"], ["hcm", "Hypertrophic cardiomyopathy on echocardiography"], ["ill", "Intercurrent illness now"], ["myo", "Exercise intolerance or mild weakness"], ["plan", "Written emergency regimen in place"], ["anaes", "Anaesthetic planned"]], (v, g) => {
        const x = v("lactate"), a = v("age"), w = v("wall"), L = [];
        if (!n(x) || x < 0 || x > 40 || !n(a) || a < 0 || a > 120 || !n(w) || w < 0 || w > 60) return null;
        if (g("cat") && g("hcm")) L.push("CONGENITAL CATARACTS WITH HYPERTROPHIC CARDIOMYOPATHY: this combination is Sengers syndrome until proved otherwise. The two findings usually sit in different sets of notes — the eye clinic's and cardiology's — and are never joined, which is why the diagnosis is missed.");
        else if (g("cat")) L.push("Congenital cataracts: arrange an ECHOCARDIOGRAM. Cataract alone goes to the eye clinic and the diagnosis is lost.");
        else if (g("hcm")) L.push("Hypertrophic cardiomyopathy: EXAMINE THE LENSES. Cataracts with cardiomyopathy make this diagnosis.");
        if (x > 2.2) L.push("Lactate " + x + " mmol/L is raised. It is high at rest in this disease and rises steeply with illness, stress or fasting.");
        if (g("ill")) L.push("ILLNESS NOW: the acidosis accompanying an infection is easily mistaken for sepsis and treated with fluids that the failing hypertrophied heart cannot take. Be cautious with volume, check lactate and gas, and use the emergency regimen rather than letting the child fast.");
        if (w > 10) L.push("Septal thickness " + w + " mm: treat as hypertrophic cardiomyopathy and watch for rapid progression, which happens in the infantile form. Heart failure is the main cause of death.");
        if (g("myo")) L.push("Exercise intolerance and mild weakness fit the skeletal myopathy, which is usually mild rather than the severe hypotonia of other mitochondrial cytopathies. Intellect is typically NORMAL — say so to the family.");
        L.push(g("plan") ? "Emergency regimen in place: review it at each visit." : "WRITE AN EMERGENCY REGIMEN and avoid fasting.");
        if (g("anaes")) L.push("ANAESTHETIC PLANNED: avoid it where possible, as it is poorly tolerated. Discuss with cardiology and anaesthesia in advance.");
        if (a < 1) L.push("Under a year: mortality is highest in the first year in the severe neonatal form, though benign forms with 20-year follow-up are reported.");
        L.push("Confirm with AGK sequencing. In a systematic review, homozygous nonsense variants carried higher infant mortality — useful before counselling. Remove cataracts early so vision can develop.");
        return L;
      });
    }
  });
})();
