/* N-445 calculators: liddlecalc, gracalc, rubtaycalc, cohencalc, mulibreycalc */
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
    liddlecalc(el, U) {
      build(el, U, "Liddle syndrome", [["k", "Serum potassium (mmol/L)", "e.g. 3.0"], ["age", "Age at onset (years)", "e.g. 18"], ["bic", "Bicarbonate (mmol/L)", "e.g. 30"]], [["lowrenin", "Plasma renin low"], ["lowaldo", "Plasma aldosterone low"], ["spiro", "No response to spironolactone"], ["family", "Family history of early hypertension or stroke"], ["amil", "On amiloride or triamterene"], ["resist", "Hypertension resistant to standard drugs"]], (v, g) => {
        const k = v("k"), a = v("age"), b = v("bic"), L = [];
        if (!n(k) || k < 0 || k > 10 || !n(a) || a < 0 || a > 120 || !n(b) || b < 0 || b > 60) return null;
        if (g("lowrenin") && g("lowaldo")) L.push("BOTH renin and aldosterone low: this pattern points to Liddle syndrome or apparent mineralocorticoid excess, not to primary aldosteronism, in which aldosterone is high.");
        else if (g("lowrenin")) L.push("Renin low but aldosterone not low: consider primary aldosteronism and glucocorticoid-remediable aldosteronism.");
        else L.push("Measure plasma renin AND aldosterone together — the pattern, not the potassium, makes the diagnosis.");
        if (k < 3.5) L.push("Potassium " + k + " mmol/L with bicarbonate " + b + " mmol/L: hypokalaemia with metabolic alkalosis fits.");
        else L.push("Potassium " + k + " mmol/L is normal — this does NOT exclude Liddle syndrome, in which potassium is normal in a substantial minority.");
        if (a < 35) L.push("Onset at " + a + " years: presentation under 35 is characteristic.");
        if (g("resist")) L.push("Resistance to standard drugs in a young hypertensive should prompt this diagnosis.");
        if (g("spiro")) L.push("No response to spironolactone is EXPECTED and is itself a clue: the sodium channel is constitutively open, independent of aldosterone.");
        L.push(g("amil") ? "On amiloride or triamterene: these block the channel directly and often normalise both blood pressure and potassium at modest dose. Continue lifelong with a low-salt diet." : "Start amiloride or triamterene with a low-salt diet; avoid spironolactone, which is ineffective.");
        L.push("Confirm with SCNN1B and SCNN1G sequencing.");
        if (g("family")) L.push("Family history present: test and treat first-degree relatives before end-organ damage. Stroke in the thirties is the usual family story.");
        return L;
      });
    },
    gracalc(el, U) {
      build(el, U, "Glucocorticoid-remediable aldosteronism", [["aldo", "Aldosterone (ng/dL)", "e.g. 28"], ["renin", "Plasma renin activity (ng/mL/h)", "e.g. 0.2"], ["k", "Serum potassium (mmol/L)", "e.g. 4.0"], ["age", "Age at onset (years)", "e.g. 12"]], [["family", "Family history of stroke or brain haemorrhage"], ["gene", "Chimeric gene confirmed"], ["imaged", "Cerebral imaging done"], ["steroid", "On a glucocorticoid"], ["cush", "Cushingoid features on treatment"], ["child", "Child on treatment"]], (v, g) => {
        const al = v("aldo"), r = v("renin"), k = v("k"), a = v("age"), L = [];
        if (!n(al) || al < 0 || al > 500 || !n(r) || r < 0 || r > 100 || !n(k) || k < 0 || k > 10 || !n(a) || a < 0 || a > 120) return null;
        if (r > 0) { const ratio = (al / r).toFixed(0); L.push("Aldosterone to renin ratio about " + ratio + ": a high ratio with aldosterone " + al + " indicates aldosterone excess. This screening is the right one — do NOT screen on hypokalaemia alone."); }
        else L.push("Renin fully suppressed with aldosterone " + al + ": aldosterone excess.");
        if (k >= 3.5) L.push("Potassium " + k + " mmol/L is normal, which is common here and is why the diagnosis is missed when hypokalaemia is used as the criterion.");
        if (a < 21) L.push("Onset at " + a + " years: hypertension from childhood or early adult life with a dominant family history is characteristic.");
        L.push(g("gene") ? "Chimeric CYP11B1/CYP11B2 gene confirmed: aldosterone synthase is under ACTH control, so glucocorticoid suppression of ACTH lowers aldosterone." : "Send genetic testing for the chimeric gene, which is definitive and now preferred; urinary 18-hydroxycortisol and 18-oxocortisol support the diagnosis.");
        if (g("family")) L.push("Family history of brain haemorrhage: roughly a fifth of affected families have a member with an intracranial bleed, often before forty and sometimes in pregnancy.");
        L.push(g("imaged") ? "Cerebral imaging done: review for aneurysm and repeat as advised." : "ARRANGE CEREBRAL IMAGING for aneurysms in affected family members.");
        L.push(g("steroid") ? "On a glucocorticoid: use the LOWEST dose at night that controls blood pressure, not a dose that suppresses the adrenal axis." : "Start a small night-time glucocorticoid dose, or use spironolactone, eplerenone or amiloride as an alternative.");
        if (g("cush")) L.push("Cushingoid features: reduce to the lowest effective dose or switch to a mineralocorticoid antagonist.");
        if (g("child")) L.push("Child on treatment: monitor growth carefully, since over-treatment suppresses it.");
        L.push("Test every first-degree relative.");
        return L;
      });
    },
    rubtaycalc(el, U) {
      build(el, U, "Rubinstein-Taybi syndrome", [["age", "Age (years)", "e.g. 3"]], [["thumbs", "Broad angulated thumbs or great toes"], ["reflux", "Reflux, aspiration or feeding failure"], ["snore", "Snoring or witnessed apnoea"], ["surg", "Operation planned"], ["keloid", "Keloid scarring"], ["regress", "New behavioural regression in an adult"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("thumbs")) L.push("Broad, often radially angulated thumbs with broad great toes, alongside downslanting palpebral fissures, a beaked nose and a grimacing smile, make the diagnosis clinically.");
        L.push("Test with chromosomal microarray FIRST, since a significant proportion of CREBBP variants are large deletions, then exome sequencing.");
        if (a < 1 || g("reflux")) L.push("Treat reflux aggressively and monitor growth and feeding closely: aspiration and feeding failure dominate the first year.");
        if (g("snore")) L.push("Snoring or apnoea: arrange a sleep study. Obstructive sleep apnoea is common because of micrognathia and hypotonia.");
        else L.push("Ask about snoring and daytime sleepiness at every visit.");
        if (g("surg")) L.push("OPERATION PLANNED: arrange anaesthetic review for a difficult airway, obstructive apnoea and a tendency to arrhythmia with some agents. Plan every operation explicitly.");
        if (g("keloid")) L.push("Keloid scarring present: weigh any non-essential surgery carefully.");
        L.push("Baseline assessment: echocardiogram, renal ultrasound, hearing and vision. Then annual eye and hearing review, with blood pressure from adolescence.");
        L.push("Manage constipation actively; provide early intervention, special education and behavioural support.");
        if (a >= 18 && g("regress")) L.push("New regression in an adult should be INVESTIGATED, not accepted: look for depression, sleep apnoea, pain and treatable illness. Mood disorder is recognised in the twenties and thirties.");
        L.push("Over 90% survive to adulthood; watch for benign and some malignant tumours including meningioma and pilomatrixoma.");
        return L;
      });
    },
    cohencalc(el, U) {
      build(el, U, "Cohen syndrome", [["anc", "Neutrophil count (x10^9/L)", "e.g. 1.0"], ["age", "Age (years)", "e.g. 8"], ["myop", "Spherical equivalent (dioptres, minus)", "e.g. 8"]], [["social", "Strikingly friendly sociable manner"], ["night", "Difficulty seeing at dusk"], ["headfall", "Head circumference falling across centiles"], ["habitus", "Truncal obesity with slender limbs"], ["infect", "Recurrent severe infections"], ["pw", "Previously labelled Prader-Willi syndrome"]], (v, g) => {
        const anc = v("anc"), a = v("age"), m = v("myop"), L = [];
        if (!n(anc) || anc < 0 || anc > 50 || !n(a) || a < 0 || a > 120 || !n(m) || m < 0 || m > 40) return null;
        if (anc < 1.5) L.push("Neutrophils " + anc + " x10^9/L: repeat the count, since the neutropenia here is often intermittent. Consider this diagnosis in any child with intellectual disability and unexplained neutropenia.");
        else L.push("Neutrophils " + anc + " x10^9/L today: repeat, because the neutropenia is intermittent in many patients.");
        if (g("night") || m >= 4) L.push("Night vision difficulty with myopia of about " + m + " dioptres: progressive retinal dystrophy is the feature that determines long-term independence. Arrange annual ophthalmology with electroretinography from DIAGNOSIS, not when vision has already gone.");
        if (g("headfall")) L.push("Head circumference falling across centiles: the microcephaly here is ACQUIRED, with a normal head at birth.");
        if (g("habitus")) L.push("Truncal obesity with slender limbs, small hands and feet and joint laxity is the characteristic habitus.");
        if (g("social")) L.push("A strikingly friendly sociable manner with intellectual disability completes the triggering triad with neutropenia and retinal dystrophy.");
        if (g("pw")) L.push("Previously labelled Prader-Willi syndrome: the distinguishing features are the neutropenia, the retinal dystrophy, the normal birth weight and the absence of the characteristic hyperphagia.");
        L.push("Confirm with VPS13B sequencing plus deletion and duplication analysis.");
        L.push(g("infect") ? "Recurrent SEVERE infections: reassess for another cause, since the neutropenia here is usually benign. Granulocyte colony-stimulating factor is rarely needed." : "The neutropenia is usually benign: treat infections promptly, but colony-stimulating factor is not routinely required.");
        L.push("Attend to oral and periodontal health, which is frequently poor, and give developmental, educational and weight advice.");
        if (a >= 16) L.push("Aged " + a + " years: most adults have severe visual impairment — plan low-vision rehabilitation, mobility training and employment support.");
        return L;
      });
    },
    mulibreycalc(el, U) {
      build(el, U, "Mulibrey nanism", [["age", "Age (years)", "e.g. 5"], ["htz", "Height Z score (negative)", "e.g. 4"]], [["jvp", "Raised jugular venous pressure"], ["hepat", "Hepatomegaly or ascites"], ["echo", "Echocardiogram done"], ["dots", "Yellow dots in the fundus"], ["gh", "On growth hormone"], ["infect", "Recurrent infections"]], (v, g) => {
        const a = v("age"), z = v("htz"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(z) || z < 0 || z > 15) return null;
        L.push("Height Z score about minus " + z + " at " + a + " years: growth restriction begins before birth and the child is usually well proportioned, with a triangular face, high forehead and scaphocephaly.");
        if (g("jvp") || g("hepat")) L.push("Raised jugular venous pressure, hepatomegaly or ascites in a very small child is constrictive pericarditis until proved otherwise — NOT malnutrition, liver disease or nephrotic syndrome. This is the hidden and lethal feature.");
        else L.push("Examine the jugular venous pressure and abdomen at every visit: the pericardial disease presents as hepatomegaly, ascites and oedema, not as chest pain.");
        L.push(g("echo") ? "Echocardiogram done: look specifically for pericardial thickening and constrictive physiology. If constriction is present, refer EARLY for total pericardiectomy, before the pericardium becomes adherent." : "ARRANGE ECHOCARDIOGRAPHY now for pericardial thickening and constrictive physiology.");
        if (g("dots")) L.push("Yellow dots in the fundus are characteristic and cost nothing to find.");
        else L.push("Examine the fundus for characteristic yellowish dots.");
        L.push("Confirm with TRIM37 sequencing.");
        L.push("SURVEILLANCE: renal ultrasound for Wilms tumour throughout childhood, and pelvic imaging for ovarian tumours in females.");
        if (g("gh")) L.push("On growth hormone: the long-term benefit is modest and therapy has been stopped where tumours appeared. Review the indication and keep tumour surveillance active.");
        if (g("infect")) L.push("Recurrent infections: check immunoglobulins and lymphocyte counts, since progressive lymphopenia and hypogammaglobulinaemia needing immunoglobulin replacement have been reported.");
        if (a >= 14) L.push("Aged " + a + " years: in women, expect premature ovarian insufficiency and infertility, and counsel accordingly.");
        return L;
      });
    }
  });
})();
