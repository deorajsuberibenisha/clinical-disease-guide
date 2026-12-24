/* Anti-TB drug adverse effects (overview) — NEW (batch N-286, 22 Dec 2026). Related: att-hepatotoxicity, tb-adult, tb-child, drug-resistant-tb, toxic-nutritional-optic-neuropathy, drug-induced-qt-prolongation, sjs-adult, dress-syndrome, neuropathy-adult, ototoxicity. Sources: no search run for this topic this batch — content recalled from WHO Treatment of tuberculosis guidelines (4th ed., symptom-based table of adverse effects), WHO consolidated guidelines Module 4 (drug-resistant TB, 2022 — QT, linezolid monitoring), International Union Against TB and Lung Disease clinical guide, BNF interactions (rifampicin), marked. Calculator: attaecalc. */
registerPage({
id: "att-adverse-effects",
title: "Anti-TB drug adverse effects (overview)",
subtitle: "First-line drugs are isoniazid (H), rifampicin (R), pyrazinamide (Z) and ethambutol (E). Most adverse effects are minor, but some need the drug stopped. Hepatotoxicity has its own chapter. Minor effects (continue drugs, treat symptoms; recalled from WHO and Union guidance): Anorexia, nausea, abdominal pain: give drugs with food or at bedtime; check LFTs; Joint pain (Z): NSAIDs or aspirin; Burning feet, peripheral neuropathy (H): pyridoxine 50–100 mg/day for treatment (prophylaxis 10–25 mg/day for at-risk groups: diabetes, HIV, alcohol, pregnancy, malnutrition, CKD); Orange or red urine, tears and secretions (R): reassure; it stains contact lenses; Itch without rash: antihistamine; Flu-like syndrome with intermittent rifampicin; Major effects (stop the drug or drugs and refer): Skin rash with or without itch: stop all drugs. If severe (SJS/TEN or DRESS, with mucosal involvement, fever or blisters), never rechallenge the culprit. If mild, reintroduce drugs one at a time once resolved (e.g. H, then R, then Z or E, over about 3 days each) to find the culprit; Jaundice or hepatitis (H, R, Z): stop; see ATT hepatotoxicity; Visual impairment (E): reduced acuity or red–green colour vision loss. Stop ethambutol permanently and refer to ophthalmology. Check baseline acuity and colour vision (Ishihara); dose 15–25 mg/kg; take extra care in renal impairment and in children too young to report symptoms; Hearing loss, vertigo or renal failure (aminoglycosides or capreomycin, now rarely used): stop; Thrombocytopenia, haemolytic anaemia, acute kidney injury or shock (R, especially intermittent dosing): stop rifampicin permanently; Psychosis, seizures (H, cycloserine): stop the drug, pyridoxine, anticonvulsant; Second-line (MDR/RR-TB) drugs: QT prolongation with bedaquiline, fluoroquinolones and clofazimine (ECG monitoring, potassium and magnesium); myelosuppression, peripheral and optic neuropathy with linezolid (FBC, vision checks; dose reduction); skin hyperpigmentation with clofazimine; hypothyroidism with ethionamide and PAS; psychiatric effects with cycloserine. Drug interactions with rifampicin, a potent enzyme inducer: it reduces levels of hormonal contraceptives (use a copper IUD or DMPA), warfarin, DOACs, antiretrovirals (dolutegravir needs twice-daily dosing), azoles, steroids (double the prednisolone dose), methadone, sulfonylureas and others.",
age: "All ages", specs: ["id","resp","medicine"],
keywords: ["anti-TB drug adverse effects","isoniazid peripheral neuropathy pyridoxine","rifampicin orange urine","pyrazinamide arthralgia","ethambutol optic neuritis colour vision","TB drug rash rechallenge","rifampicin thrombocytopenia flu-like","bedaquiline QT prolongation","linezolid myelosuppression neuropathy","clofazimine skin pigmentation","rifampicin drug interactions contraceptives","ATT minor and major side effects"],
related: ["att-hepatotoxicity","tb-adult","tb-child","drug-resistant-tb","toxic-nutritional-optic-neuropathy","drug-induced-qt-prolongation","sjs-adult","dress-syndrome","neuropathy-adult","ototoxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Minor ATT effects (nausea, arthralgia, burning feet, orange urine, itch) are managed while continuing treatment — food, NSAIDs, pyridoxine, reassurance; major effects (rash, jaundice, vision loss, thrombocytopenia/AKI, psychosis) require stopping the culprit (rash: stop all, rechallenge one by one only if mild; never after SJS/DRESS); monitor QT, FBC and vision on second-line drugs, and remember rifampicin's interactions (contraceptives, warfarin, ART, steroids).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Neuropathy</h4><p>H → pyridoxine.</p></div>
<div><h4>Vision</h4><p>E → stop.</p></div>
<div><h4>Joints</h4><p>Z → NSAID.</p></div>
<div><h4>Rash</h4><p>Stop all.</p></div>
<div><h4>QT</h4><p>Bdq, FQ, Cfz.</p></div>
<div><h4>Interactions</h4><p>Rifampicin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>DOT providers in Bhutan should ask about vision, burning feet, rash, jaundice and joint pain at each visit; test colour vision with an Ishihara chart before ethambutol, and advise women on rifampicin to use DMPA or a copper IUD rather than the pill ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Symptom-based approach ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pyridoxine antagonism (H), mitochondrial toxicity (linezolid), immune reactions (R, rash).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Rechallenge sequences; pyridoxine dose.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>See lists above.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Underlying disease progression, HIV-related conditions, IRIS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFT, FBC, creatinine, visual acuity/colour, ECG (second-line), TSH.</li></ul>
` },

{ id: "staging", title: "ATT adverse effect checker", html: `
<p>Tick symptoms: the tool sorts minor from major and suggests action.</p>
<div class="calc" data-calc="attaecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Continue for minor; stop culprit for major; specialist rechallenge.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("pyridoxine")}; ${dr("ibuprofen")}; ${dr("cetirizine")}; ${dr("ethambutol")}; ${dr("bedaquiline")}; ${dr("linezolid")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: ethambutol safe at 20 mg/kg.</li><li>Pregnancy: avoid aminoglycosides; pyridoxine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blurred vision month 3", "Stop ethambutol, ophthalmology"],["Mild maculopapular rash", "Stop all, sequential rechallenge"],["QTcF 510 ms on bedaquiline", "Stop QT drugs, electrolytes, specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, SJS, liver failure, treatment interruption.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly review; ECG schedule on second-line drugs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symptom on ATT", [F.s("Minor or major?"), F.a, F.d("Major?"), F.b([["Yes", F.e("Stop culprit/all, refer")], ["No", F.e("Symptomatic care, continue")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping ATT for orange urine", "Interruption", "Reassure"],["No baseline colour vision", "Missed optic neuropathy", "Ishihara"],["Pill on rifampicin", "Pregnancy", "DMPA/IUD"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Drug causing orange urine?", "Rifampicin.")}
${qa("Intern/MO", "Burning feet on ATT?", "Isoniazid — pyridoxine.")}
${qa("Specialist", "Linezolid toxicities?", "Myelosuppression, peripheral and optic neuropathy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Treatment of tuberculosis guidelines (recalled, not searched). <a href="https://www.who.int/publications/i/item/9789241547833" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO consolidated guidelines Module 4 (recalled). <a href="https://www.who.int/publications/i/item/9789240063129" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">The Union. Clinical TB guide (recalled). <a href="https://theunion.org/" target="_blank" rel="noopener">The Union</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "attaecalc"]], "qc")}
` }
]
});
