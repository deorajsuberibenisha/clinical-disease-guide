/* Muscular dystrophy (Duchenne and Becker) and spinal muscular atrophy (SMA) — the weak or floppy child.
   NEW page (batch N-43, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Duchenne and Becker muscular dystrophy (Jan 2024, updated Apr 2025: X-linked
   recessive, dystrophin gene Xp21.2; DMD ~70% deletions, ~10% duplications, ~20% point mutations; dystrophin < 5% in DMD; DMD + BMD ~1/5000–6000
   male births, mostly DMD; DMD ~20/100,000 male births, onset 2–3 y; proximal leg weakness, toe-walking, waddling, lordosis, difficulty running/
   stairs/rising (Gowers), falls with fractures ~20%; contractures and scoliosis in nearly all; calf pseudohypertrophy; wheelchair by ~12; without
   ventilation most die of respiratory causes by 20, ventilation adds 10–20 years; cardiomyopathy/conduction/arrhythmia in ~1/3 by 14 and all
   > 18, usually silent; ~1/3 mild nonprogressive intellectual impairment (verbal); BMD later, walking at least to 15, survival 30s–40s; CK up to
   100× normal; EMG myopathic; MLPA first, then full sequencing, then biopsy dystrophin immunostaining; ECG + echo at diagnosis or by 6 y;
   carrier females high CK ± calf hypertrophy; multidisciplinary; gentle submaximal exercise; night AFOs; braces; scoliosis surgery; avoid
   obesity; NIV, tracheostomy; ACE inhibitor and/or beta-blocker for cardiomyopathy; daily prednisone or deflazacort for > 4 y no longer gaining
   or declining motor skills — works within 10 days, peaks 3 months; delays wheelchair 1.4–2.5 y, improves lung function, less scoliosis surgery,
   delays cardiomyopathy, survival + 5–15 y; alternate-day NOT effective; weight gain, cushingoid, fractures; deflazacort more cataracts;
   exon-skipping (eteplirsen 51 ~13%, golodirsen/viltolarsen 53 ~8%, casimersen 45 ~8%) — benefit unproven, costly; ataluren for nonsense
   mutations ≥ 2 y ambulant (EU/UK); genetic counselling). Merck — Spinal muscular atrophies (May 2026: AR SMN1 deletion exon 7 on 5q; SMN2
   copies modify severity; type 0 prenatal, death < 6 months; type 1 (Werdnig-Hoffmann) symptomatic by ~6 months — hypotonia, areflexia,
   tongue fasciculations, sucking/swallowing/breathing difficulty, 95% die within 1 y untreated, all by 4 y; type 2 onset 3–15 months, < 25%
   sit, none walk, scoliosis; type 3 (Kugelberg-Welander) 15 months–19 y, slower, some normal life span; type 4 adult; Kennedy disease;
   EMG/NCS — normal conduction, denervation; genetic test detects ~95%; CK slightly up; physio, braces, adaptive devices; nusinersen
   intrathecal; onasemnogene abeparvovec single IV dose — liver injury risk; risdiplam oral daily from 2 months). Bhutan STG: no section
   (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "neuromuscular-child",
title: "Duchenne Muscular Dystrophy and Spinal Muscular Atrophy",
subtitle: "A boy who climbs up his legs to stand, or a floppy baby with a tongue that quivers — check CK, send genetic tests, and set up heart, lung, bone and family care early",
age: "Child (infant to adolescent)", specs: ["paeds", "neuro", "rehab"],
keywords: ["Duchenne muscular dystrophy", "DMD", "Becker muscular dystrophy", "BMD", "muscular dystrophy", "dystrophin", "Gowers sign", "calf pseudohypertrophy", "toe walking", "waddling gait", "creatine kinase high child", "CK", "deflazacort", "prednisolone Duchenne", "exon skipping", "eteplirsen", "ataluren", "spinal muscular atrophy", "SMA", "SMN1", "SMN2", "Werdnig-Hoffmann", "floppy infant", "hypotonia", "tongue fasciculations", "nusinersen", "risdiplam", "onasemnogene", "Zolgensma", "neuromuscular disease", "cardiomyopathy child", "non-invasive ventilation"],
related: ["devdelay-child", "cerebral-palsy", "scoliosis", "cardiomyopathy-adult", "apnoea-child", "osteoporosis-adult", "pneumonia-child", "myositis-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "May 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect DMD</h4><p>Boy aged 2–5 with clumsiness, toe-walking, waddling, frequent falls, difficulty with stairs, <b>Gowers sign</b>, big firm calves ${r(1)}.</p></div>
<div><h4>Suspect SMA</h4><p>Floppy, weak infant with absent reflexes, <b>tongue fasciculations</b>, poor suck, swallowing and breathing; older child with proximal weakness ${r(2)}.</p></div>
<div><h4>Test</h4><p>DMD: CK (up to 100× normal), then dystrophin gene MLPA/sequencing. SMA: SMN1 genetic test (~95% detected); CK normal or slightly up ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>DMD: daily prednisolone or deflazacort from age ~4 when motor skills plateau; heart and breathing surveillance. SMA: nusinersen, risdiplam or gene therapy where available ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section ${r(3)}. CK can be measured locally; dystrophin and SMN1 genetic tests need referral abroad ${LB.exp("BHUTAN GENETIC TESTING ACCESS")}. Prednisolone is on the NEML; deflazacort and SMA disease-modifying drugs are not ${LB.loc()}. Physiotherapy, orthotics and wheelchairs through the national rehabilitation services ${LB.exp("BHUTAN REHAB SERVICES")} ${P("devdelay-child", "Developmental delay")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Feature", "Duchenne (DMD)", "Becker (BMD)", "SMA"], [
["Inheritance", "X-linked recessive (boys); dystrophin absent " + r(1), "X-linked; dystrophin reduced/abnormal " + r(1), "Autosomal recessive; SMN1 deletion; SMN2 copies modify severity " + r(2)],
["Frequency", "~20 per 100,000 male births " + r(1), "Less common " + r(1), "—"],
["Onset", "2–3 years " + r(1), "Later; walks beyond 15 " + r(1), "Type 0 prenatal; type 1 ≤ 6 months; type 2 3–15 months; type 3 15 months–19 years; type 4 adult " + r(2)],
["Course", "Wheelchair ~12 y; respiratory death by ~20 without ventilation " + r(1), "Survival to 30s–40s " + r(1), "Type 1: 95% die in first year untreated; type 3: some normal life span " + r(2)],
["Reflexes / tongue", "Reduced late", "—", "Absent reflexes; tongue fasciculations " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p><b>DMD/BMD:</b> dystrophin anchors the muscle membrane; without it fibres tear, die and are replaced by fat and fibrous tissue (calf pseudohypertrophy). Heart muscle is affected too. Most DMD mutations are deletions (~70%) ${r(1)}. <b>SMA:</b> loss of SMN protein kills anterior horn cells and brainstem motor neurons, causing denervation weakness; more SMN2 copies mean milder disease, and SMA drugs work by boosting SMN2 output or replacing SMN1 ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Exon-skipping drugs (DMD)", "Approved in some countries; benefit unproven; very costly — shared decision " + r(1)],
["Deflazacort vs prednisone", "Both effective; deflazacort more cataracts " + r(1)],
["Ataluren", "Nonsense mutations, ≥ 2 y, ambulant — EU/UK only " + r(1)],
["SMA drugs", "Nusinersen modest benefit; gene therapy one-off with liver risk; risdiplam oral " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>DMD:</b> proximal leg weakness, toe-walking, waddling, lordosis, trouble running, jumping, climbing stairs and rising from the floor; fractures from falls (~20%); calf pseudohypertrophy; contractures and scoliosis; mild verbal learning difficulty in ~1/3 ${r(1)}.</li>
<li><b>DMD heart:</b> cardiomyopathy, conduction disease and arrhythmia in ~1/3 by 14 and all after 18 — usually silent because the boy cannot exercise ${r(1)}.</li>
<li><b>SMA type 1:</b> floppy from birth or early months, areflexia, tongue fasciculations, difficulty sucking, swallowing and breathing failure ${r(2)}.</li>
<li><b>SMA type 2–3:</b> never walks (type 2) or proximal weakness from childhood (type 3); scoliosis ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Cerebral palsy", "Upper motor neuron signs (brisk reflexes, spasticity); non-progressive " + P("cerebral-palsy", "Cerebral palsy")],
["Central hypotonia (brain, genetic syndromes)", "Floppy but strong-ish, reflexes present, dysmorphism " + P("devdelay-child", "Developmental delay")],
["Other dystrophies (limb-girdle, myotonic, FSH)", "Girls affected; distribution; genetics " + r(1)],
["Inflammatory myositis", "Rash, rapid onset, high CK " + P("myositis-adult", "Myositis")],
["Hypothyroidism, rickets", "Metabolic tests " + LB.exp("METABOLIC MIMICS")]
])}
<p>Raised liver enzymes (ALT/AST) in a boy may come from muscle — check CK before a liver work-up ${LB.exp("ALT FROM MUSCLE IN DMD")}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>CK</b>: up to 100× normal in DMD; normal or slightly raised in SMA ${r(1)} ${r(2)}.</li>
<li><b>DMD:</b> dystrophin gene MLPA, then full sequencing if negative; muscle biopsy dystrophin staining only if genetics negative ${r(1)}.</li>
<li><b>SMA:</b> SMN1 genetic test; EMG/NCS — normal conduction with denervation ${r(2)}.</li>
<li>DMD: <b>ECG and echocardiogram</b> at diagnosis or by age 6 ${r(1)}.</li>
<li>Spirometry/sleep study as weakness progresses; spine X-ray for scoliosis; bone health ${LB.exp("DMD RESPIRATORY / BONE SURVEILLANCE SCHEDULE")}.</li>
<li>Carrier testing for mothers and sisters; prenatal diagnosis on request ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Weak or floppy child helper", html: `<div class="calc" data-calc="nmchild"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Duchenne</h4>
<ul>
<li>Multidisciplinary care; gentle submaximal exercise and passive stretching; night ankle–foot orthoses; braces; scoliosis surgery when needed; avoid obesity ${r(1)}.</li>
<li><b>Daily corticosteroid</b> (prednisone/prednisolone or deflazacort) from age &gt; 4 when motor skills stop improving or decline. Benefit starts in ~10 days, peaks at 3 months; delays wheelchair by 1.4–2.5 years; adds 5–15 years of life. Alternate-day dosing does not work. Watch weight, cushingoid change, fractures, cataracts (deflazacort) ${r(1)}.</li>
<li>Cardiomyopathy: ACE inhibitor and/or beta-blocker ${r(1)}.</li>
<li>Respiratory failure: non-invasive ventilation; tracheostomy in selected patients ${r(1)}.</li>
<li>Genetic therapies (exon skipping, ataluren) by specialist decision ${r(1)}.</li>
</ul>
<h4>SMA</h4>
<ul>
<li>Supportive: physiotherapy, braces, adaptive devices, nutrition (feeding tube if unsafe swallow), respiratory support ${r(2)}.</li>
<li>Disease-modifying: nusinersen (intrathecal), risdiplam (oral daily from 2 months), onasemnogene abeparvovec (single IV dose; liver monitoring) ${r(2)}.</li>
</ul>
<p>All families: genetic counselling ${r(1)}.</p>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("prednisolone"), "DMD — daily (not alternate-day) " + r(1)],
[dr("enalapril"), "DMD cardiomyopathy " + r(1)],
[dr("bisoprolol") + " / " + dr("carvedilol"), "DMD cardiomyopathy (beta-blocker) " + r(1)],
[dr("calcium_vitd"), "Bone health on steroids " + LB.exp("BONE PROTECTION ON STEROIDS")],
["Deflazacort", "DMD — alternative steroid " + r(1)],
["Nusinersen / risdiplam / onasemnogene", "SMA " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Female carriers of DMD:</b> raised CK, sometimes calf enlargement; cardiac risk ${r(1)} ${LB.exp("CARRIER CARDIAC SCREENING")}.</li>
<li><b>Surgery/anaesthesia in DMD:</b> specialist anaesthetic plan ${LB.exp("ANAESTHESIA RISK IN DMD")}.</li>
<li><b>Adolescents and young adults:</b> transition to adult cardiology and respiratory care ${LB.loc()}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Boy, 4, 'lazy walker' with high ALT", "Check CK before liver tests " + LB.exp("ALT")],
["Floppy 3-month-old with poor suck and fasciculating tongue", "SMA type 1 — urgent genetics, feeding and breathing plan " + r(2)],
["Boy on steroids gaining weight fast", "Diet, activity; do not stop steroids abruptly " + r(1) + " " + LB.exp("ADRENAL SUPPRESSION")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>DMD: contractures, scoliosis, fractures, respiratory failure, cardiomyopathy and arrhythmia; ventilation extends life by 10–20 years; steroids add 5–15 years ${r(1)}. SMA: respiratory failure, aspiration, scoliosis; prognosis depends on type and access to disease-modifying therapy ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>DMD: function, weight, steroid effects, spine, ECG/echo, lung function at regular visits ${r(1)} ${LB.exp("DMD VISIT INTERVALS")}.</li><li>SMA: motor milestones, swallow, breathing, spine; liver tests after gene therapy ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Weak or floppy child", [F.s("Reflexes · tongue · calves · Gowers · milestones · family history"), F.a, F.s("CK"), F.a, F.b([["CK very high (boy)", F.s("Dystrophin MLPA → sequencing → biopsy")], ["CK normal/slight, areflexia, fasciculations", F.s("SMN1 genetic test ± EMG")], ["Brisk reflexes", F.s("Central cause / cerebral palsy")]]), F.a, F.e("Multidisciplinary plan + genetic counselling")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Alternate-day steroids in DMD", "Not effective", "Daily dosing " + r(1)],
["No cardiac screening because the boy has no symptoms", "Silent cardiomyopathy", "ECG + echo by age 6 " + r(1)],
["Muscle biopsy before genetics", "Unnecessary procedure", "Genetics first " + r(1)],
["Labelling an areflexic floppy infant as 'central'", "SMA missed", "Check reflexes and tongue " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Sign of proximal weakness when rising from the floor?", "Gowers sign.")}
${qa("Intern/MO", "First genetic test for suspected DMD?", "MLPA of the dystrophin gene.")}
${qa("Registrar", "When are corticosteroids started in DMD?", "Usually after age 4 when motor skills plateau or decline — daily, not alternate-day.")}
${qa("Specialist", "Gene that modifies SMA severity?", "SMN2 (more copies, milder disease).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Duchenne muscular dystrophy and Becker muscular dystrophy. Jan 2024 (updated Apr 2025). <a href="https://www.merckmanuals.com/professional/pediatrics/inherited-muscular-disorders/duchenne-muscular-dystrophy-and-becker-muscular-dystrophy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Spinal muscular atrophies (SMAs). May 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/spinal-muscular-atrophies-smas" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no neuromuscular disease section.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck DMD/BMD, SMA", "<span class='pass'>Read</span>", "2025–2026"], ["DMD Care Considerations 2018 (bone, respiratory schedules)", "<span class='unv'>Not read</span>", "Surveillance intervals marked"], ["Bhutan STG / access", "<span class='unv'>No section</span>", "Marked"]], "qc")}` }
]
});
})();
