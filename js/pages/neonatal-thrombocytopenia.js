/* Neonatal thrombocytopenia (including NAIT) — NEW (batch N-214, 22 Dec 2026). Related: thrombocytopenia-approach, itp, neosepsis-child, nec-child, preeclampsia-preg, fetal-growth-restriction, vitamin-k-deficiency-bleeding, transfusion-adult, down-child, preterm-child. Sources (search summaries): Neonatal thrombocytopenia guidelines (CAHS WA neonatology thrombocytopenia guideline; Karger Neonatology 107/1/1 neonatal thrombocytopenia and platelet transfusion; Cochrane CD015341 platelet transfusion thresholds; Leiden thesis; Utrecht dynamic bleeding prediction; PMC7985577; RCH neonatal transfusions; Worcestershire neonatal guideline; ISBT platelet transfusion in paediatrics and neonates): NAIT platelet equivalent of HDN; severe thrombocytopenia in well term baby is NAIT until proven otherwise; request HPA-1a (PLA1) negative platelets until parental typing known, HPA-compatible where possible; ISBT early (≤ 72 h) vs late (≥ 72 h) cause table; maternal alloantibodies (NAIT) or autoantibodies (ITP); PlaNeT-2 50 vs 25 × 10⁹/L thresholds in preterm — 50 associated with increased major bleeding or mortality; NAIT thresholds &lt; 50 preterm, &lt; 30 term. Incidence, cause lists, ICH risk, antigen frequencies, ITP nadir recalled, marked. Calculator: neoplatcalc. */
registerPage({
id: "neonatal-thrombocytopenia",
title: "Neonatal thrombocytopenia (including NAIT)",
subtitle: "Neonatal thrombocytopenia (platelets < 150 × 10⁹/L) affects 1–5% of all newborns and 20–35% of NICU admissions, especially preterm infants. Early onset (< 72 hours) causes: placental insufficiency (maternal pre-eclampsia, IUGR, diabetes; usually mild and resolving within 10 days), perinatal asphyxia, early sepsis, congenital infection (CMV, toxoplasma), and immune causes. Immune causes are neonatal alloimmune thrombocytopenia (NAIT) and maternal ITP or SLE. Other early causes are aneuploidy (trisomy 13, 18, 21), and the rare congenital and inherited syndromes (TAR, Wiskott–Aldrich). Late onset (> 72 hours) causes: late-onset sepsis and NEC (the commonest, often severe), DIC, thrombosis, and heparin or other drugs. NAIT, the platelet equivalent of haemolytic disease of the newborn: maternal antibodies against paternal platelet antigens (HPA-1a in 80% of Caucasians, HPA-5b, and HPA-15 and -4 in Asians). It can occur in the first pregnancy. Severe thrombocytopenia in an otherwise well term baby is NAIT until proven otherwise, with a risk of intracranial haemorrhage (10–20% of severe cases, some in utero). Investigate with parental platelet antigen typing and maternal antibody screen, and cranial ultrasound. Transfuse HPA-compatible platelets (HPA-1a/5b negative) or random donor platelets if unavailable, ± IVIG. In subsequent pregnancies the mother gets antenatal IVIG ± steroids. Maternal ITP: the baby's nadir is at day 2–5. Monitor and give IVIG if severe. Transfusion thresholds (PlaNeT-2): in preterm infants without bleeding, a threshold of 25 × 10⁹/L caused less death or major bleeding than 50. Use higher thresholds for active bleeding, surgery or NAIT (< 30–50). Evaluate the baby: examine for petechiae, dysmorphism and hepatosplenomegaly, and send FBC/film, sepsis screen, coagulation and maternal platelet count.",
age: "Neonates", specs: ["neo","paeds"],
keywords: ["neonatal thrombocytopenia","NAIT","FNAIT","neonatal alloimmune thrombocytopenia","HPA-1a","platelet transfusion neonate","PlaNeT-2","maternal ITP newborn","petechiae newborn","late onset thrombocytopenia sepsis NEC","intracranial haemorrhage newborn platelets","congenital CMV thrombocytopenia"],
related: ["thrombocytopenia-approach","itp","neosepsis-child","nec-child","preeclampsia-preg","fetal-growth-restriction","vitamin-k-deficiency-bleeding","transfusion-adult","down-child","preterm-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe thrombocytopenia in a well term baby = NAIT until proven otherwise; HPA-compatible platelets; PlaNeT-2: threshold 25 safer than 50 in preterm infants; NAIT thresholds higher.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Early</h4><p>Placental, NAIT.</p></div>
<div><h4>Late</h4><p>Sepsis, NEC.</p></div>
<div><h4>Well term</h4><p>Think NAIT.</p></div>
<div><h4>Image</h4><p>Cranial USS.</p></div>
<div><h4>Threshold</h4><p>25 preterm.</p></div>
<div><h4>NAIT</h4><p>HPA-neg platelets.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HPA-typed platelets are not available locally — give random donor platelets plus IVIG for suspected NAIT and arrange parental antigen testing through the referral laboratory; send FBC from every septic neonate ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most neonatal thrombocytopenia is mild and transient ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced production (placental insufficiency), increased consumption (sepsis, NEC, DIC) or immune destruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>NAIT transfusion thresholds.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Petechiae, bruising, bleeding from puncture sites, IVH, or incidental finding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudothrombocytopenia (clumped sample), vitamin K deficiency (normal platelets), DIC.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC/film, CRP, cultures, coagulation; maternal platelet count.</li><li>Parental HPA typing and maternal antibodies; cranial USS; CMV PCR.</li></ul>
` },

{ id: "staging", title: "Neonatal platelet tool", html: `
<p>Enter details: the tool suggests cause and transfusion need.</p>
<div class="calc" data-calc="neoplatcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the cause (sepsis, NEC).</li><li>Transfuse per threshold (25 preterm stable).${r(3)}</li><li>NAIT: HPA-compatible platelets ± IVIG; counsel future pregnancies.${r(1)}</li><li>Maternal ITP: monitor to day 5, IVIG if &lt; 30.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivig")}; ${dr("vitamin_k")}; ${dr("gentamicin")}; ${dr("ampicillin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm: IVH risk.</li><li>Dysmorphic: karyotype.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Well term baby, platelets 12", "NAIT — platelets, IVIG, cranial USS"],["Preterm day 10, platelets 40, distension", "NEC/sepsis work-up"],["Mother with ITP, baby day 1 platelets 90", "Repeat days 2–5"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intracranial haemorrhage, death, neurodevelopmental impairment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Platelets until normal; NAIT family counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neonate platelets &lt; 150", [F.s("Repeat, examine, sepsis screen"), F.a, F.d("Well, term, severe?"), F.b([["Yes", F.e("NAIT pathway")], ["No", F.e("Cause by timing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring well baby with low platelets", "Missed NAIT/ICH", "Investigate"],["Transfusing at 50 routinely", "More harm", "PlaNeT-2"],["No maternal count", "Missed ITP", "Check mother"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest late cause?", "Sepsis/NEC.")}
${qa("Intern/MO", "Commonest NAIT antigen?", "HPA-1a.")}
${qa("Specialist", "PlaNeT-2 finding?", "Threshold 25 better than 50 in preterm.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CAHS WA. Neonatal thrombocytopenia guideline (via search summary). <a href="https://cahs.health.wa.gov.au/~/media/HSPs/CAHS/Documents/Health-Professionals/Neonatology-guidelines/Thrombocytopenia.pdf" target="_blank" rel="noopener">CAHS</a></li>
<li id="ref-2">ISBT. Platelet transfusion in paediatrics and neonates (via search summary). <a href="https://www.isbtweb.org/isbt-working-parties/clinical-transfusion/resources/patient-blood-management-resources/12-platelet-transfusion-in-paediatric-and-neonates.html" target="_blank" rel="noopener">ISBT</a></li>
<li id="ref-3">Cochrane CD015341. Neonatal platelet transfusion thresholds (via search summary). <a href="https://www.cochrane.org/CD015341/NEONATAL_platelet-transfusion-thresholds-thrombocytopenic-infants" target="_blank" rel="noopener">Cochrane</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NAIT definition/platelets, PlaNeT-2, thresholds", "<span class='warn'>Search summary</span>", "Guidelines"],["Causes, antigens, ICH risk", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "neoplatcalc"]], "qc")}
` }
]
});
