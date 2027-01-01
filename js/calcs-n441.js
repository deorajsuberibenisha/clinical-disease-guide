/* N-441 calculators: ga1calc, cblccalc, thdcalc, drdcalc, seprcalc */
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
    ga1calc(el, U) {
      build(el, U, "Glutaric aciduria type 1", [["age", "Age (months)", "e.g. 10"], ["wt", "Weight (kg)", "e.g. 9"]], [["macro", "Macrocephaly"], ["ill", "Febrile illness or vomiting now"], ["crisis", "Loss of head control or new dystonia"], ["subdural", "Subdural collections on imaging"], ["screened", "Diagnosis confirmed"], ["plan", "Written emergency plan in place"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 900 || !n(w) || w <= 0 || w > 150) return null;
        if (g("crisis")) L.push("ADMIT NOW: loss of head control or new dystonia in a febrile child is an encephalopathic crisis. Give intravenous glucose, stop natural protein, double carnitine and involve the metabolic team — the striatal injury is not reversible once established.");
        if (g("subdural")) L.push("Subdural collections with macrocephaly: send urine organic acids and acylcarnitines BEFORE any safeguarding conclusion. This pattern is repeatedly and wrongly attributed to non-accidental injury.");
        if (g("macro") && !g("screened")) L.push("Macrocephaly in an otherwise well infant: send urine organic acids and plasma acylcarnitines. Low excretors exist, so sequence GCDH if suspicion is high despite a normal urine.");
        if (a <= 36 && a >= 3) L.push("Aged " + a + " months: inside the 3–36 month window when a crisis causes permanent dystonia. Vigilance during every illness matters most now.");
        else if (a < 3) L.push("Aged " + a + " months: start treatment immediately if the diagnosis is suspected, without waiting for confirmation.");
        else L.push("Aged " + a + " months: past the main crisis window — the diet can be relaxed, but carnitine and the emergency plan continue.");
        if (a <= 72) L.push("Maintenance: lysine-restricted diet with a lysine-free, arginine-enriched amino acid mixture, plus oral carnitine.");
        else L.push("Maintenance: relaxed diet with continued oral carnitine.");
        if (g("ill")) L.push("During illness: two-hourly high-energy carbohydrate feeds, natural protein stopped for no more than 24 hours, carnitine doubled, and admission for intravenous glucose if feeds are not tolerated.");
        if (!g("plan")) L.push("Give the family a written emergency plan and a supply of glucose polymer before they leave.");
        return L;
      });
    },
    cblccalc(el, U) {
      build(el, U, "Cobalamin C deficiency", [["hcy", "Total homocysteine (µmol/L)", "e.g. 90"], ["mma", "Methylmalonic acid (µmol/L)", "e.g. 20"], ["met", "Methionine (µmol/L)", "e.g. 12"]], [["b12norm", "Serum B12 normal"], ["eye", "Maculopathy or nystagmus"], ["tma", "Haemolytic uraemic syndrome or microangiopathy"], ["ph", "Pulmonary hypertension"], ["oral", "On oral B12"], ["treat", "On intramuscular hydroxocobalamin"]], (v, g) => {
        const h = v("hcy"), m = v("mma"), me = v("met"), L = [];
        if (!n(h) || h < 0 || h > 1000 || !n(m) || m < 0 || m > 5000 || !n(me) || me < 0 || me > 2000) return null;
        if (h > 15 && m > 0.5) L.push("Homocysteine " + h + " and methylmalonic acid " + m + " µmol/L both raised: this combined pattern, with methionine " + me + " µmol/L, points to cobalamin C deficiency rather than isolated methylmalonic acidaemia or classical homocystinuria.");
        else if (h > 15) L.push("Homocysteine " + h + " µmol/L raised with normal methylmalonic acid: consider MTHFR deficiency or classical homocystinuria, where methionine is high.");
        else L.push("Homocysteine " + h + " µmol/L: if clinical suspicion is high, repeat and check methylmalonic acid and methionine together.");
        if (g("b12norm")) L.push("Serum B12 is normal in this disease — it gives false reassurance and is the commonest reason for delayed diagnosis.");
        if (g("oral")) L.push("STOP oral B12 as the treatment: absorption and cellular uptake are inadequate. Hydroxocobalamin must be given intramuscularly.");
        L.push(g("treat") ? "On intramuscular hydroxocobalamin: add betaine, folic acid and carnitine; aim to lower homocysteine and methylmalonic acid while keeping methionine normal." : "Start intramuscular hydroxocobalamin with betaine, folic acid and carnitine; no formal dosing guideline exists, so involve a metabolic specialist.");
        if (g("tma") || g("ph")) L.push("Thrombotic microangiopathy, haemolytic uraemic syndrome or pulmonary hypertension: start or increase hydroxocobalamin and betaine, correct acidosis, and stabilise with metabolic specialist input.");
        if (g("eye")) L.push("Maculopathy or nystagmus: ophthalmology review; pigmentary retinal change is progressive.");
        L.push("Review at least twice a year in childhood and yearly in adolescence and adult life, with eye, neurological and cardiac assessment.");
        L.push("Do not protein-restrict routinely — methionine is already low.");
        return L;
      });
    },
    thdcalc(el, U) {
      build(el, U, "Tyrosine hydroxylase deficiency", [["wt", "Weight (kg)", "e.g. 7"], ["age", "Age (months)", "e.g. 8"], ["weeks", "Weeks on levodopa so far", "e.g. 4"]], [["diurnal", "Better after sleep"], ["rigid", "Truncal hypotonia with limb rigidity"], ["ptosis", "Ptosis or excessive sweating"], ["csf", "CSF monoamines sent"], ["dysk", "Dyskinesia on treatment"], ["cp", "Labelled as cerebral palsy"]], (v, g) => {
        const w = v("wt"), a = v("age"), wk = v("weeks"), L = [];
        if (!n(w) || w <= 0 || w > 150 || !n(a) || a < 0 || a > 900 || !n(wk) || wk < 0 || wk > 520) return null;
        if (g("diurnal")) L.push("Benefit after sleep is the strongest bedside clue and is easily elicited from parents.");
        if (g("cp")) L.push("A cerebral palsy label does not exclude this: a levodopa trial is cheap and can transform the child.");
        if (g("rigid") || g("ptosis")) L.push("Truncal hypotonia with limb rigidity, ptosis and sweating fit the severe infantile parkinsonism form, which typically begins between 3 and 12 months.");
        L.push(g("csf") ? "Cerebrospinal fluid monoamines sent: look for low homovanillic acid and 3-methoxy-4-hydroxyphenylethylene glycol with NORMAL 5-hydroxyindoleacetic acid and normal neopterin, which separates this from AADC and GTP cyclohydrolase deficiencies. Urinary measurement is not accurate." : "Send cerebrospinal fluid monoamine metabolites and pterins; urine testing is not reliable. Sequence TH including the promoter.");
        const lo = (w * 0.5).toFixed(1), hi = (w * 1).toFixed(1);
        L.push("Start levodopa very low: about " + lo + "–" + hi + " mg a day in divided doses at this weight, increasing over weeks. Starting at usual doses causes dyskinesia and vomiting and leads to the trial being abandoned wrongly.");
        if (g("dysk")) L.push("Dyskinesia: reduce the dose and increase more slowly — do not stop the trial.");
        if (wk < 12) L.push("Only " + wk + " weeks on treatment: judge the trial over at least three months before concluding it has failed.");
        else L.push(wk + " weeks on treatment: if there is still no response, reconsider the diagnosis and the severe encephalopathic phenotype, in which levodopa is poorly tolerated.");
        L.push("Arrange physiotherapy, feeding support and developmental input alongside the drug.");
        return L;
      });
    },
    drdcalc(el, U) {
      build(el, U, "Dopa-responsive dystonia", [["onset", "Age at onset (years)", "e.g. 7"], ["wt", "Weight (kg)", "e.g. 25"], ["weeks", "Weeks on levodopa so far", "e.g. 6"]], [["diurnal", "Worse through the day, better after sleep"], ["toe", "Toe-walking or foot inversion"], ["brisk", "Brisk reflexes suggesting spasticity"], ["gch1", "GCH1 variant found"], ["cp", "Diagnosed as cerebral palsy"], ["resp", "Clear improvement so far"]], (v, g) => {
        const o = v("onset"), w = v("wt"), wk = v("weeks"), L = [];
        if (!n(o) || o < 0 || o > 90 || !n(w) || w <= 0 || w > 200 || !n(wk) || wk < 0 || wk > 520) return null;
        if (o <= 16) L.push("Onset at " + o + " years with dystonia: early onset is one of the features that most suggests this diagnosis.");
        else L.push("Onset at " + o + " years: adult-onset cases occur and may present as parkinsonism, responding equally well.");
        if (g("toe") || g("brisk")) L.push("Toe-walking with brisk reflexes is why these children are called spastic diplegic — trial levodopa before any more bracing, botulinum toxin or surgery.");
        if (g("cp")) L.push("A cerebral palsy diagnosis that does not fit is itself an indication for a levodopa trial.");
        L.push(g("diurnal") ? "Diurnal variation present: classic, though it occurs in only about half of patients." : "No diurnal variation: this does NOT exclude the diagnosis — about half of patients lack it.");
        const lo = (w * 1).toFixed(0), hi = (w * 4).toFixed(0);
        L.push("Trial levodopa with a decarboxylase inhibitor, starting low and building to roughly " + lo + "–" + hi + " mg a day in divided doses at this weight.");
        if (wk < 4) L.push("Only " + wk + " weeks so far: continue for one to three months at an adequate dose before judging.");
        else if (!g("resp") && wk >= 12) L.push("No response after " + wk + " weeks at an adequate dose: reconsider tyrosine hydroxylase and sepiapterin reductase deficiencies, and other dystonias.");
        if (g("resp")) L.push("Clear response: continue lifelong. Unlike Parkinson disease there is no wearing-off or dose-related dyskinesia at these doses.");
        L.push(g("gch1") ? "GCH1 variant found: autosomal dominant with reduced penetrance, much lower in males — assess relatives, who may have only writer's cramp or restless legs." : "No GCH1 variant does not exclude the diagnosis: the syndrome is genetically heterogeneous. Consider a gene panel and cerebrospinal fluid neurotransmitters.");
        return L;
      });
    },
    seprcalc(el, U) {
      build(el, U, "Sepiapterin reductase deficiency", [["wt", "Weight (kg)", "e.g. 12"], ["age", "Age (years)", "e.g. 3"]], [["ogc", "Oculogyric crises"], ["diurnal", "Better after sleep"], ["screen", "Normal newborn screen quoted as reassurance"], ["csf", "CSF pterins and monoamines sent"], ["motoronly", "Movements improved but behaviour and sleep have not"], ["ldopa", "Already on levodopa"]], (v, g) => {
        const w = v("wt"), a = v("age"), L = [];
        if (!n(w) || w <= 0 || w > 150 || !n(a) || a < 0 || a > 90) return null;
        if (g("screen")) L.push("A normal newborn screen does NOT exclude this: blood phenylalanine is normal in sepiapterin reductase deficiency, unlike most other disorders of tetrahydrobiopterin metabolism.");
        if (g("ogc") || g("diurnal")) L.push("Oculogyric crises with diurnal variation and sleep benefit: this picture is repeatedly labelled cerebral palsy for years.");
        L.push(g("csf") ? "Cerebrospinal fluid sent: look for low homovanillic acid AND low 5-hydroxyindoleacetic acid with raised sepiapterin and dihydrobiopterin and normal neopterin, then sequence SPR." : "Send cerebrospinal fluid neurotransmitter metabolites and pterins; fibroblast enzyme and pterin testing are not widely available.");
        const lo = (w * 1).toFixed(0), hi = (w * 4).toFixed(0);
        L.push("Levodopa with a peripheral decarboxylase inhibitor, starting low and titrating slowly towards roughly " + lo + "–" + hi + " mg a day at this weight.");
        if (g("motoronly") || g("ldopa")) L.push("Add 5-hydroxytryptophan: serotonin synthesis fails as well as dopamine, so levodopa alone corrects the movement disorder but leaves behaviour, attention, mood and sleep problems.");
        else L.push("Plan for 5-hydroxytryptophan alongside levodopa, since cognitive and behavioural features are more refractory to levodopa.");
        L.push("Tetrahydrobiopterin and a monoamine oxidase inhibitor are used in some patients under specialist care.");
        if (a < 5) L.push("Treat promptly: early treatment may reduce or prevent irreversible neurological damage.");
        else L.push("Later diagnosis still brings worthwhile motor gains.");
        return L;
      });
    }
  });
})();
