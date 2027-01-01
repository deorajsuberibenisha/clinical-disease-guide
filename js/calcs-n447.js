/* N-447 calculators: pmscalc, kleefcalc, clscalc, weavercalc, amecalc */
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
    pmscalc(el, U) {
      build(el, U, "Phelan-McDermid syndrome", [["age", "Age (years)", "e.g. 14"], ["words", "Number of spoken words", "e.g. 3"]], [["behav", "New behaviour change"], ["pain", "High pain threshold or reduced sweating"], ["lost", "Loss of speech or self-care skills"], ["still", "Mute, immobile or posturing"], ["swell", "Leg swelling"], ["tested", "Microarray done"]], (v, g) => {
        const a = v("age"), w = v("words"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(w) || w < 0 || w > 2000) return null;
        if (w <= 10) L.push("Only " + w + " spoken words: speech is the least developed skill here, out of proportion to the rest. Provide alternative communication from infancy.");
        if (g("pain")) L.push("High pain threshold with reduced sweating: serious illness presents WITHOUT fever and WITHOUT complaint. Temperature regulation is impaired.");
        if (g("behav")) L.push("NEW BEHAVIOUR CHANGE: search physically for an occult cause — fracture, appendicitis, dental abscess, otitis, constipation or another infection — before treating the behaviour.");
        if (g("lost") || g("still")) L.push("LOSS OF SKILLS" + (g("still") ? " WITH MUTISM OR POSTURING" : "") + ": assess urgently for catatonia and for a medical trigger. This is treatable — catatonia responds to benzodiazepines and to electroconvulsive therapy where available — and delay causes permanent loss. Do NOT accept it as the natural course.");
        else if (a >= 10) L.push("Aged " + a + " years: regression typically appears in the teens or twenties, often with catatonia and a bipolar-like picture. Review skills at every visit and warn the family what to report.");
        if (g("swell")) L.push("Leg swelling: assess for lymphoedema, which develops in adolescence.");
        L.push(g("tested") ? "Microarray done: the diagnosis rests on a 22q13 deletion including part or all of SHANK3, or a pathogenic SHANK3 variant." : "Send chromosomal microarray; SHANK3 sequencing if that is negative.");
        L.push("Also monitor for epilepsy, sleep apnoea and sleep disturbance, anxiety, attention problems, aggression and self-injury.");
        return L;
      });
    },
    kleefcalc(el, U) {
      build(el, U, "Kleefstra syndrome", [["age", "Age (years)", "e.g. 17"]], [["apathy", "New apathy or withdrawal"], ["mute", "Mute, immobile or posturing"], ["trigger", "Recent illness, bereavement or change of placement"], ["anti", "On an antipsychotic"], ["echo", "Echocardiogram done"], ["renal", "Renal ultrasound done"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (a < 12) L.push("Aged " + a + " years: the childhood picture is severe hypotonia with feeding difficulty, intellectual disability with severe expressive speech delay and a placid temperament.");
        else L.push("Aged " + a + " years: from adolescence a substantial minority develop apathy deepening into regression and catatonia, sometimes with psychosis. Review mental state at every visit.");
        if (g("apathy") || g("mute")) L.push("DETERIORATION: assess formally for catatonia and screen for a medical cause. This is NOT inevitable decline from the underlying disability — catatonia responds to benzodiazepines and to electroconvulsive therapy.");
        if (g("trigger")) L.push("A recent illness, bereavement or change of placement is a recognised precipitant — address it alongside treatment.");
        if (g("anti")) L.push("On an antipsychotic: antipsychotics may WORSEN catatonia. Reassess the diagnosis and consider a benzodiazepine trial.");
        L.push(g("echo") ? "Echocardiogram done: congenital heart disease affects about a quarter." : "ARRANGE AN ECHOCARDIOGRAM: congenital heart disease affects about a quarter.");
        L.push(g("renal") ? "Renal ultrasound done." : "Arrange a renal ultrasound for renal and urological anomalies.");
        L.push("Confirm with chromosomal microarray for a 9q34.3 deletion, then EHMT1 sequencing; the two causes are roughly equal in frequency.");
        L.push("Forewarn the family about the risk of adolescent deterioration and give them a written plan.");
        return L;
      });
    },
    clscalc(el, U) {
      build(el, U, "Coffin-Lowry syndrome", [["age", "Age (years)", "e.g. 11"], ["drops", "Drop episodes per month", "e.g. 6"]], [["trigger", "Triggered by noise, startle or emotion"], ["loc", "Loss of consciousness during episodes"], ["post", "Confusion afterwards"], ["asm", "On antiseizure medication for the episodes"], ["hands", "Soft puffy hands with tapering fingers"], ["mother", "Mother has mild learning difficulty or coarse features"]], (v, g) => {
        const a = v("age"), d = v("drops"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(d) || d < 0 || d > 1000) return null;
        if (g("trigger") && !g("loc") && !g("post")) L.push(d + " episodes a month, triggered by noise, startle or emotion, WITHOUT loss of consciousness and WITHOUT confusion afterwards: these are stimulus-induced drop episodes, which are NON-EPILEPTIC. They occur in about 20% of people with this syndrome.");
        else if (g("loc") || g("post")) L.push("Loss of consciousness or postictal confusion suggests seizures rather than drop episodes: arrange EEG and treat accordingly.");
        else L.push("Characterise the episodes carefully: triggered collapse without loss of consciousness or postictal confusion points to drop episodes.");
        if (g("asm")) L.push("On antiseizure medication for the episodes: these drugs do not treat non-epileptic drop episodes. Reassess before escalating further.");
        L.push("SAFETY is the mainstay: protective headgear, walking aids, supervision near stairs and water, and avoidance of sudden stimuli. Drug trials may be tried cautiously but response is variable and often disappointing.");
        if (g("hands")) L.push("Soft, fleshy, puffy hands with short tapering fingers are the physical signature, with a coarse face that becomes more marked with age.");
        L.push("Confirm with RPS6KA3 sequencing. The condition is X-linked: males are severely affected, females variably and usually mildly.");
        if (g("mother")) L.push("Assess and test the mother — carrier females may have mild learning difficulty and coarse features.");
        L.push("Surveillance: spine radiographs for progressive kyphoscoliosis, echocardiography for mitral and aortic valve disease, audiology, and assessment for sleep apnoea.");
        if (a >= 18) L.push("Aged " + a + " years: cardiac death from valve disease is a real risk — ensure cardiological review.");
        return L;
      });
    },
    weavercalc(el, U) {
      build(el, U, "Weaver syndrome", [["htz", "Height Z score", "e.g. 2.5"], ["age", "Age (years)", "e.g. 3"]], [["campto", "Camptodactyly or fixed finger flexion"], ["skin", "Soft doughy skin"], ["cry", "Low hoarse cry in infancy"], ["round", "Round face with small dimpled chin"], ["ezh2", "EZH2 variant found"], ["mass", "Unexplained mass, bone pain, pallor or bruising"]], (v, g) => {
        const h = v("htz"), a = v("age"), L = [];
        if (!n(h) || h < -10 || h > 10 || !n(a) || a < 0 || a > 120) return null;
        L.push("Height Z " + h + " at " + a + " years: growth is accelerated before birth, so babies are large, with advanced bone age; final adult height is often only modestly increased.");
        const pts = (g("campto") ? 1 : 0) + (g("skin") ? 1 : 0) + (g("cry") ? 1 : 0) + (g("round") ? 1 : 0);
        if (pts >= 2) L.push(pts + " of four discriminating features present. Camptodactyly, soft doughy skin, a low hoarse cry and a round face with a small dimpled chin separate this from Sotos syndrome, which has a long narrow face. Test EZH2 and NSD1 together.");
        else L.push("Few discriminating features: examine the hands and skin and ask about the cry in infancy, and review younger-childhood photographs, since facial features are subtle and change with age.");
        L.push(g("ezh2") ? "EZH2 variant confirmed: autosomal dominant, with a 50% risk to each child. A variant of uncertain significance neither establishes nor excludes the diagnosis." : "Send EZH2 sequencing or an overgrowth multigene panel including NSD1.");
        if (g("mass")) L.push("UNEXPLAINED MASS, BONE PAIN, PALLOR OR BRUISING: investigate promptly rather than watching. The tumour risk, including neuroblastoma and haematological malignancy, is higher than in Sotos syndrome.");
        else L.push("Tell the family which symptoms to report: an unexplained mass, bone pain, pallor or bruising needs prompt investigation.");
        L.push("Management is supportive: physical therapy for camptodactyly and hypotonia, surgery for finger, toe or foot problems where needed, and regular follow-up of young children.");
        if (a < 1) L.push("Warn the family in advance that the baby may be large, so delivery can be planned.");
        L.push("Do not give a confident developmental prognosis early: many have only mild learning difficulty and some have normal intelligence.");
        return L;
      });
    },
    amecalc(el, U) {
      build(el, U, "Apparent mineralocorticoid excess", [["k", "Serum potassium (mmol/L)", "e.g. 2.8"], ["ratio", "Urinary cortisol to cortisone ratio", "e.g. 8"], ["age", "Age (years)", "e.g. 9"]], [["lowrenin", "Renin low"], ["lowaldo", "Aldosterone low"], ["liquorice", "Liquorice, carbenoxolone or liquorice-containing tobacco"], ["nephro", "Nephrocalcinosis"], ["lvh", "Left ventricular hypertrophy"], ["spiro", "On spironolactone"]], (v, g) => {
        const k = v("k"), r = v("ratio"), a = v("age"), L = [];
        if (!n(k) || k < 0 || k > 10 || !n(r) || r < 0 || r > 200 || !n(a) || a < 0 || a > 120) return null;
        if (g("lowrenin") && g("lowaldo")) L.push("Renin AND aldosterone both low: the mineralocorticoid receptor cannot tell cortisol from aldosterone, and when the renal enzyme that destroys cortisol fails, the patient's own cortisol floods the receptor. That is why aldosterone is LOW, which confuses screening for primary aldosteronism.");
        else L.push("Measure renin and aldosterone together: both low is the pattern here.");
        if (r > 1.5) L.push("Cortisol to cortisone ratio " + r + " is high: this is the key test and separates this condition from Liddle syndrome, in which the ratio is normal.");
        else L.push("Cortisol to cortisone ratio " + r + ": if both renin and aldosterone are low with a normal ratio, consider Liddle syndrome instead.");
        if (k < 3.5) L.push("Potassium " + k + " mmol/L: hypokalaemic alkalosis with polyuria and polydipsia from hypokalaemic nephropathy is typical. Replace potassium.");
        if (g("liquorice")) L.push("LIQUORICE, CARBENOXOLONE OR LIQUORICE-CONTAINING TOBACCO: this acquired form is far commoner than the genetic one and reverses when the product stops. Glycyrrhetinic acid inhibits the same enzyme.");
        else L.push("Ask specifically about liquorice, carbenoxolone and chewing tobacco containing liquorice — a product history costs nothing.");
        if (g("nephro") || g("lvh")) L.push("End-organ damage already present: treat vigorously. Stroke, left ventricular hypertrophy, retinopathy and nephrocalcinosis can appear before adolescence.");
        L.push("Treatment: low-salt diet, since this is salt-sensitive hypertension, with spironolactone or eplerenone, amiloride added or substituted, and potassium replacement." + (g("spiro") ? " Already on spironolactone: add amiloride if control is inadequate, and consider dexamethasone second line." : ""));
        L.push("Confirm with HSD11B2 sequencing; renal transplantation corrects the defect, since the enzyme deficiency is renal.");
        if (a < 18) L.push("Aged " + a + " years: monitor renal function, nephrocalcinosis, the heart and the fundi.");
        return L;
      });
    }
  });
})();
