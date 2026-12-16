/* Calculators for batch N-132 (16 Dec 2026): haemchild, mutismchk, rmdchk, ddichk, naschk.
   Sources as named on each page: paediatric haematuria reviews via search (glomerular — brown urine, RBC casts, dysmorphic RBCs, proteinuria,
   hypertension, renal impairment; non-glomerular — red/pink, clots; gross haematuria commonest causes urethrorrhagia, UTI, trauma, congenital
   anomalies; post-infectious GN commonest glomerulonephritis; persistent microscopic — thin basement membrane, IgA, hypercalciuria; sudden gross
   haematuria with AKI, hypertension, oliguria, oedema = emergency; ~1% of school children have 2 positive dipsticks but only a third persist at
   6 months; biopsy if persistent 6–12 months; routine screening urinalysis not recommended). Selective mutism reviews via search (DSM-5 anxiety
   disorder; prevalence ~0.7–2%; onset when starting school; school-based CBT effective — 21/30 full remission at 5 years; fluoxetine trials).
   Sleep-related rhythmic movement disorder reviews via search (ICSD-3 criteria; prevalence 59–67% at 9 months, 33% at 18 months, 6% at 5 years;
   usually resolves in early childhood; differential nocturnal epilepsy — tonic-clonic, incontinence, tongue biting, cannot be interrupted;
   stereotypies in autism usually while awake). Merck Drug interactions (Mar 2025 — narrow-margin drugs, extensively metabolised drugs, CYP
   inhibitors and inducers table; therapeutic duplication; know all medicines incl. OTC/herbal; fewest drugs; induction effects take ≥ 1 week;
   consider interactions for any unexpected problem). NAS protocols via search (Finnegan or Eat-Sleep-Console; score from 2–3 h of age;
   non-pharmacological first — low stimulation, swaddling, cuddling, breastfeeding; morphine 0.05–0.1 mg/kg every 3–4 h for severe withdrawal,
   wean). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  const PAIRS = [
    [["warfarin"], ["metronidazole", "cotrimoxazole", "fluconazole", "ciprofloxacin", "clarithromycin", "erythromycin", "amiodarone"], "↑ INR / bleeding — check INR in 3–5 days or choose another drug (Merck: warfarin narrow margin + enzyme inhibitors)."],
    [["warfarin"], ["rifampicin", "carbamazepine", "phenytoin", "phenobarbital"], "↓ INR — warfarin fails; may need much higher dose, rebound when stopped (Merck: inducers)."],
    [["warfarin"], ["ibuprofen", "diclofenac", "aspirin"], "Bleeding risk (pharmacodynamic) — avoid NSAIDs; paracetamol instead (expert)."],
    [["rifampicin"], ["oral contraceptive", "dolutegravir", "nevirapine", "prednisolone", "fluconazole", "methadone"], "Rifampicin is a strong inducer — partner drug levels fall (contraceptive failure; dolutegravir twice daily) (Merck: inducers; specifics expert)."],
    [["carbamazepine", "phenytoin", "phenobarbital"], ["oral contraceptive"], "Enzyme inducer — pill failure; use IUD/injectable (Merck)."],
    [["isoniazid"], ["phenytoin", "carbamazepine"], "Isoniazid raises phenytoin/carbamazepine levels — toxicity (expert)."],
    [["clarithromycin", "erythromycin", "fluconazole"], ["simvastatin", "atorvastatin"], "CYP3A4 inhibition — statin myopathy/rhabdomyolysis; pause statin (Merck table)."],
    [["clarithromycin", "erythromycin", "fluconazole", "ciprofloxacin"], ["amiodarone", "haloperidol", "ondansetron", "domperidone", "chlorpromazine"], "QT prolongation — torsades risk; ECG or avoid combination (expert)."],
    [["fluoxetine", "sertraline", "amitriptyline"], ["tramadol", "ondansetron", "metoclopramide"], "Serotonin syndrome risk (tramadol especially) — avoid/monitor (expert)."],
    [["enalapril", "losartan"], ["spironolactone", "potassium", "cotrimoxazole"], "Hyperkalaemia — check potassium (expert)."],
    [["enalapril", "losartan"], ["ibuprofen", "diclofenac", "furosemide"], "'Triple whammy' (ACEi/ARB + diuretic + NSAID) — acute kidney injury (expert)."],
    [["lithium"], ["enalapril", "losartan", "hydrochlorothiazide", "ibuprofen", "diclofenac"], "Raises lithium level — toxicity (see lithium-toxicity) (Merck: lithium narrow margin)."],
    [["digoxin"], ["amiodarone", "verapamil", "clarithromycin", "furosemide"], "Digoxin toxicity (levels ↑ or low K) — reduce dose, check K (Merck: digoxin narrow margin)."],
    [["metformin"], ["contrast"], "Iodinated contrast with low eGFR — hold metformin 48 h (expert)."],
    [["methotrexate"], ["cotrimoxazole", "ibuprofen"], "Methotrexate toxicity (marrow) — avoid (Merck: narrow margin)."],
    [["diazepam", "lorazepam", "alprazolam", "midazolam", "morphine", "tramadol", "amitriptyline", "promethazine", "chlorphenamine"], ["diazepam", "lorazepam", "alprazolam", "midazolam", "morphine", "tramadol", "alcohol", "promethazine", "chlorphenamine"], "Additive sedation/respiratory depression (pharmacodynamic; therapeutic duplication) — especially in older people (Merck)."],
    [["theophylline"], ["ciprofloxacin", "erythromycin", "clarithromycin"], "Theophylline toxicity (seizures, arrhythmia) — avoid or reduce (Merck)."]
  ];

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    haemchild(el, U) {
      el.innerHTML = `<h4>Blood in a child's urine</h4>
<div class="row">${sel("t", "Type", [["gross", "Visible (red/brown urine)"], ["micro", "Dipstick/microscopy only"]])}${num("age", "Age (years)", "e.g. 7")}${num("sbp", "Systolic BP", "e.g. 118")}</div>
<div class="checks">${chk("brown", "Cola/brown urine, no clots")}${chk("prot", "Proteinuria on dipstick (≥ 1+)")}${chk("oed", "Oedema / low urine output")}${chk("htn", "BP high for age")}${chk("throat", "Sore throat or skin sores 1–3 weeks ago")}${chk("uri", "Visible haematuria during a cold (same day)")}${chk("uti", "Dysuria, frequency, fever")}${chk("trauma", "Recent trauma")}${chk("purp", "Purpuric rash on legs, joint/abdominal pain")}${chk("mass", "Abdominal mass")}${chk("fam", "Family history of kidney disease/deafness")}${chk("pers", "Microscopic haematuria on repeat tests > 6 months")}${chk("stone", "Colicky pain / stones in family")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const glom = g("brown") || g("prot") || g("htn") || g("oed");
        if (g("oed") && (g("htn") || g("brown"))) L.push("<b>Nephritic picture (haematuria + oedema/oliguria/high BP) — nephrological emergency</b>: admit, BP, fluid restriction, creatinine, potassium (review; see agn-child).");
        if (g("throat") && glom) L.push("Post-infectious (post-streptococcal) glomerulonephritis — commonest childhood GN; ASO, C3 (review; see agn-child).");
        if (g("uri") && glom === false) L.push("Visible haematuria during a cold — think IgA nephropathy; refer if recurrent or with proteinuria (review; expert).");
        if (g("purp")) L.push("Henoch–Schönlein purpura (IgA vasculitis) nephritis — urine and BP follow-up for 6 months (expert; see hsp-child).");
        if (g("uti")) L.push("UTI — urine culture and treat (review: common cause; see uti-child).");
        if (g("trauma")) L.push("Trauma — haematuria after minor trauma can reveal a congenital anomaly (hydronephrosis); ultrasound (review; expert).");
        if (g("mass")) L.push("<b>Abdominal mass + haematuria</b> — Wilms tumour until excluded: urgent ultrasound, paediatric surgery (expert).");
        if (g("stone")) L.push("Stones / hypercalciuria — urine calcium:creatinine, ultrasound (review).");
        if (g("fam")) L.push("Family history of kidney disease or deafness — Alport syndrome / thin basement membrane (review; see alport-syndrome).");
        L.push(glom ? "Features suggest a <b>glomerular</b> source (brown urine, proteinuria, high BP) — urine microscopy for RBC casts, creatinine, albumin, C3, ASO (review)." : "Features suggest a <b>non-glomerular</b> source (red urine, clots) — UTI, trauma, stones, urethrorrhagia, anomalies; ultrasound (review).");
        if (v("t") === "micro" && !glom && !g("pers")) L.push("Isolated microscopic haematuria: repeat urinalysis twice over 2–3 weeks; only about one-third persist at 6 months; check BP (review).");
        if (g("pers")) L.push("Persistent > 6–12 months, or with proteinuria/hypertension → paediatric nephrology; biopsy may be considered (review).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mutismchk(el, U) {
      el.innerHTML = `<h4>Child who will not speak at school</h4>
<div class="row">${num("age", "Age", "e.g. 6")}${num("mo", "Months it has lasted", "e.g. 4")}</div>
<div class="checks">${chk("home", "Speaks normally at home with family")}${chk("first", "Only the first month of starting school")}${chk("lang", "New language at school (English/Dzongkha) not yet learnt")}${chk("delay", "Speech/language delay or hearing concern")}${chk("soc", "Poor eye contact, repetitive play, little interest in others")}${chk("anx", "Very shy, clingy, anxious in new places")}${chk("trauma", "Stopped speaking suddenly after a frightening event")}${chk("impair", "Affects learning / friendships")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], mo = v("mo");
        if (!isNaN(mo) && !(mo >= 0 && mo <= 200)) { out.innerHTML = ul(["Check months."]); return; }
        if (g("delay")) L.push("<b>Check hearing and language first</b> — refer for audiology and speech assessment (expert; see speech-language-delay).");
        if (g("soc")) L.push("Social communication difficulties across all settings — assess for <b>autism</b> (expert; see adhd-autism-child).");
        if (g("trauma")) L.push("Sudden mutism after a frightening event — consider trauma/abuse; safeguarding (expert).");
        if (g("first")) L.push("Silence only in the first month of school is common and expected (DSM-5 excludes the first month — expert).");
        if (g("lang")) L.push("Not speaking because the school language is new is not selective mutism (DSM-5 — expert); support language learning.");
        const sm = g("home") && !g("first") && !g("lang") && !g("soc") && mo >= 1;
        if (sm) L.push(`Speaks at home but not at school for ${mo} months${g("impair") ? ", affecting school" : ""}: <b>selective mutism</b> likely — an anxiety disorder (reviews).`);
        if (sm || g("anx")) {
          L.push("Plan: no pressure or rewards for talking in front of class; teacher and parent work together; <b>graded exposure / 'stimulus fading'</b> — start with whispering, one trusted adult, then small groups (school-based CBT effective — review; steps expert).");
          L.push("Non-verbal participation allowed (nodding, writing, pointing) without removing the goal of speech (expert).");
          L.push("Persistent/severe after 3–6 months of school-based help: child psychiatry; fluoxetine has trial evidence in older children (review; expert).");
        }
        if (!L.length) L.push("Tick features to get advice.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rmdchk(el, U) {
      el.innerHTML = `<h4>Head banging / body rocking at sleep</h4>
<div class="row">${num("age", "Age (months)", "e.g. 14")}</div>
<div class="checks">${chk("sleep", "Mainly at sleep onset or night awakenings")}${chk("stop", "Stops when spoken to / touched")}${chk("inj", "Bruises, scalp injury, damage to furniture")}${chk("day", "Daytime sleepiness / disturbed family sleep")}${chk("dev", "Delayed milestones, poor social interaction")}${chk("szf", "Stiffening/jerking, incontinence, tongue bite, cannot be stopped")}${chk("snore", "Loud snoring, pauses in breathing")}${chk("neglect", "Little stimulation / institutional care / neglect concerns")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = v("age");
        if (!isNaN(age) && !(age >= 0 && age <= 240)) { out.innerHTML = ul(["Check age (months)."]); return; }
        if (g("szf")) L.push("<b>Seizure features</b> (tonic–clonic, incontinence, tongue biting, cannot be interrupted) — EEG/neurology (review; see epilepsy-child).");
        if (g("dev")) L.push("Developmental delay or social difficulties — developmental assessment; stereotypies in autism occur mainly while awake (review; see adhd-autism-child).");
        if (g("snore")) L.push("Snoring/apnoeas can trigger arousals — assess for obstructive sleep apnoea (adenotonsillar) (expert; see adenoid-snoring-child).");
        if (g("neglect")) L.push("Consider understimulation/neglect — social assessment (expert).");
        if (g("sleep") && !g("szf")) {
          L.push(`<b>Sleep-related rhythmic movement</b> — very common in infancy (about 60% at 9 months, 33% at 18 months, 6% at 5 years) and usually resolves in early childhood (review)${age > 60 ? "; persistence beyond 5 years is less common — review sleep and development" : ""}.`);
          L.push(g("inj") || g("day") ? "It counts as a <b>disorder</b> (ICSD-3) when it injures the child or disturbs sleep/daytime function — safety: move cot away from wall, tighten screws, pad cot sides; regular bedtime routine (ICSD-3; safety expert)." : "Without injury or sleep disruption it is a normal developmental behaviour — reassure; do not punish (review; expert).");
        }
        if (!L.length) L.push("Tick features to get advice.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ddichk(el, U) {
      const opts = ["warfarin", "rifampicin", "isoniazid", "carbamazepine", "phenytoin", "phenobarbital", "metronidazole", "cotrimoxazole", "fluconazole", "ciprofloxacin", "clarithromycin", "erythromycin", "amiodarone", "digoxin", "lithium", "enalapril", "losartan", "spironolactone", "hydrochlorothiazide", "furosemide", "ibuprofen", "diclofenac", "aspirin", "simvastatin", "atorvastatin", "fluoxetine", "sertraline", "amitriptyline", "tramadol", "morphine", "diazepam", "lorazepam", "alprazolam", "midazolam", "promethazine", "chlorphenamine", "haloperidol", "chlorpromazine", "ondansetron", "domperidone", "metoclopramide", "metformin", "methotrexate", "theophylline", "dolutegravir", "nevirapine", "prednisolone", "methadone", "oral contraceptive", "potassium", "alcohol", "contrast"];
      el.innerHTML = `<h4>Common dangerous drug interactions (check two medicines)</h4>
<div class="row">${sel("a", "Medicine A", opts.map(o => [o, o]))}${sel("b", "Medicine B", opts.map(o => [o, o]))}</div>
<div class="checks">${chk("old", "Older adult / kidney or liver disease")}${chk("herb", "Also takes herbal / traditional medicines")}</div>
<div class="out" aria-live="polite"></div>`;
      U.$("[data-k=b]", el).value = "metronidazole";
      const out = U.$(".out", el);
      const go = () => {
        const a = U.$("[data-k=a]", el).value, b = U.$("[data-k=b]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (a === b) { out.innerHTML = ul(["Choose two different medicines."]); return; }
        const hits = PAIRS.filter(([x, y]) => (x.includes(a) && y.includes(b)) || (x.includes(b) && y.includes(a))).map(p => p[2]);
        if (hits.length) hits.forEach(h => L.push(`<b>${a} + ${b}</b>: ${h}`));
        else L.push(`No major interaction in this short list for ${a} + ${b} — <b>this tool covers only common dangerous pairs</b>; check the drug monograph (Merck: consult a reliable interaction source).`);
        if (g("old")) L.push("Older age/organ impairment magnifies interactions — lower doses, closer monitoring (Merck).");
        if (g("herb")) L.push("Ask about herbal/traditional products — they also interact (e.g. St John's wort is an inducer) (Merck).");
        L.push("Interactions from enzyme induction can take ≥ 1 week to appear — monitor after any change (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    naschk(el, U) {
      el.innerHTML = `<h4>Newborn of a mother using opioids/sedatives: withdrawal</h4>
<div class="row">${sel("drug", "Maternal drug", [["short", "Heroin / tramadol / codeine syrup / SP+ (short-acting)"], ["long", "Methadone / buprenorphine (long-acting)"], ["benz", "Benzodiazepines (N10, diazepam)"], ["alc", "Alcohol"], ["mix", "Several"]])}${num("h", "Baby's age (hours)", "e.g. 30")}${num("wt", "Weight (kg)", "e.g. 2.8")}</div>
<div class="checks">${chk("eat", "Not feeding well (cannot finish feeds / < 1 oz per feed)")}${chk("sleep", "Cannot sleep ≥ 1 hour after feeds")}${chk("console", "Cannot be consoled within 10 min")}${chk("seiz", "Seizure")}${chk("vom", "Vomiting / diarrhoea / weight loss > 10%")}${chk("pre", "Preterm")}${chk("bf", "Mother stable on treatment and wants to breastfeed")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], d = v("drug"), h = parseFloat(v("h")), wt = parseFloat(v("wt"));
        if (!isNaN(wt) && !(wt >= 0.5 && wt <= 6)) { out.innerHTML = ul(["Check weight (0.5–6 kg)."]); return; }
        L.push(`Expected onset: ${d === "long" ? "methadone/buprenorphine — often 2–4 days, can be up to a week" : d === "benz" ? "benzodiazepines — can be delayed up to 1–2 weeks" : d === "alc" ? "alcohol — within 24–48 h" : "short-acting opioids — within 24–48 h"}; observe in hospital accordingly (expert).`);
        L.push("Score from 2–3 hours of age every 3–4 h: <b>Finnegan</b> or <b>Eat, Sleep, Console</b> (protocols via summary).");
        const esc = ["eat", "sleep", "console"].filter(g).length;
        L.push(esc ? `ESC not met (${esc} of 3) — first increase non-drug care: rooming-in with mother, skin-to-skin, swaddling, quiet dim room, small frequent feeds (review: first line).` : "Eating, sleeping and consoling well — continue non-drug care (review).");
        if (g("seiz")) L.push("<b>Seizures</b> — exclude hypoglycaemia, hypocalcaemia, sepsis; phenobarbital for seizures (expert).");
        if ((esc >= 2 && h > 0) || g("vom")) L.push(`Persistent failure despite optimal non-drug care${d === "benz" || d === "alc" ? " (non-opioid withdrawal: phenobarbital preferred — expert)" : ""}: <b>oral morphine 0.05–0.1 mg/kg every 3–4 h</b>${wt > 0 ? ` (${(wt * 0.05).toFixed(2)}–${(wt * 0.1).toFixed(2)} mg)` : ""}, then wean (protocol via summary).`);
        if (g("bf")) L.push("Breastfeeding/expressed milk is encouraged when the mother is stable on treatment and HIV-negative — it reduces withdrawal (NSW via summary; conditions expert).");
        if (g("pre")) L.push("Preterm babies: Finnegan is validated mainly in term babies — interpret carefully (review).");
        L.push("Hepatitis B/C, HIV screening; social support and safeguarding plan before discharge (expert; see substance-use-adult).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
