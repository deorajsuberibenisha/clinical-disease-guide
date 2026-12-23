/* Drug-resistant tuberculosis (MDR/RR-TB) — NEW (batch N-221, 22 Dec 2026). Related: tb-adult, tb-child, latent-tb-infection, hiv-adult, ototoxicity, amr-stewardship, isolation-precautions, tb-pregnancy, ecg-interpretation, nutrition-adult. Sources (search summaries): WHO consolidated guidelines on tuberculosis Module 4: treatment — drug-resistant TB (2022 update and 2025 chapter, TB Knowledge Sharing Platform nodes 2976/2977/3036); WHO EURO VMC webinar on updated DR-TB recommendations; CIDRAP "WHO calls for shorter drug course for resistant TB": 6-month BPaLM for pulmonary MDR/RR-TB incl. pre-XDR (BPaL without moxifloxacin if FQ-resistant); TB-PRACTECAL success 89% vs 52%; eligibility &lt; 1 month prior exposure to bedaquiline, linezolid, pretomanid or delamanid (or resistance excluded); not in pregnancy/breastfeeding (pretomanid safety); FQ-DST guides moxifloxacin; extend to 9 months if culture positive months 4–6; 9-month all-oral regimen if FQ resistance excluded (2 months linezolid alternative to 4 months ethionamide); 2025 added 6-month BDLLfxC and modified 9-month regimens. Burden, definitions, monitoring, care model recalled, marked. Calculator: drtbcalc. */
registerPage({
id: "drug-resistant-tb",
title: "Drug-resistant tuberculosis (MDR/RR-TB)",
subtitle: "Rifampicin-resistant TB (RR-TB) and multidrug-resistant TB (MDR-TB: resistant to isoniazid and rifampicin) affect around 400,000 people a year. Pre-XDR adds fluoroquinolone resistance; XDR adds bedaquiline or linezolid resistance. Risk factors: previous TB treatment, failure or relapse, contact with DR-TB, poor adherence, and migration from high-burden settings. Diagnosis: rapid molecular tests at diagnosis for all TB (Xpert MTB/RIF Ultra detects rifampicin resistance; Xpert XDR or line probe assays detect FQ and isoniazid resistance), with phenotypic DST and culture. Treatment (WHO 2022/2025): BPaLM, 6 months (bedaquiline, pretomanid, linezolid, moxifloxacin), is preferred for MDR/RR-TB including pre-XDR (drop moxifloxacin = BPaL). Eligibility: age ≥ 14, not pregnant or breastfeeding, < 1 month prior exposure to these drugs. TB-PRACTECAL showed 89% success versus 52% with standard care; A 9-month all-oral bedaquiline-containing regimen if FQ-susceptible and BPaLM is unsuitable; Newer 6-month options (2025, e.g. BDLLfxC); Longer individualised regimens for complex cases; Monitoring: Monthly sputum smear and culture; ECG for QTc (bedaquiline, moxifloxacin, clofazimine, delamanid); FBC, peripheral and optic neuropathy, and lactic acidosis (linezolid myelosuppression); LFTs, electrolytes (K⁺, Mg²⁺), thyroid; audiometry if injectables (now largely abandoned); Patient-centred care: DOT or video-observed treatment, nutrition and social support, and infection control (masks, ventilation, isolation until culture conversion). Contact tracing, with levofloxacin TPT for contacts.",
age: "Adults and adolescents (children per paediatric guidance)", specs: ["id","resp","ph"],
keywords: ["MDR-TB","drug-resistant TB","rifampicin-resistant TB","BPaLM","bedaquiline","pretomanid","linezolid","pre-XDR TB","XDR-TB","Xpert MTB/RIF","TB-PRACTECAL","9-month all-oral regimen"],
related: ["tb-adult","tb-child","latent-tb-infection","hiv-adult","ototoxicity","amr-stewardship","tb-pregnancy","nutrition-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BPaLM 6 months is preferred for MDR/RR-TB (89% success in TB-PRACTECAL); 9-month all-oral regimen if FQ-susceptible and BPaLM unsuitable; monitor QTc, blood counts and neuropathy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Diagnose</h4><p>Xpert for all.</p></div>
<div><h4>Preferred</h4><p>BPaLM 6 months.</p></div>
<div><h4>FQ-R</h4><p>BPaL.</p></div>
<div><h4>Alternative</h4><p>9-month oral.</p></div>
<div><h4>Monitor</h4><p>QTc, FBC.</p></div>
<div><h4>Support</h4><p>DOT, nutrition.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has a notable MDR-TB burden relative to its size; all DR-TB is managed through the National TB Control Programme with GeneXpert diagnosis and programmatic regimens — refer every rifampicin-resistant result immediately ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Short all-oral regimens transformed DR-TB care ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chromosomal mutations (rpoB for rifampicin) selected by inadequate treatment.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Regimen choice evolving (2022 vs 2025).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As drug-sensitive TB; failure to improve on first-line treatment.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-adherence, NTM, malabsorption, IRIS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Xpert Ultra, Xpert XDR/LPA, culture and DST.</li><li>ECG, FBC, LFT, electrolytes, HIV.</li></ul>
` },

{ id: "staging", title: "DR-TB tool", html: `
<p>Enter details: the tool suggests a regimen pathway.</p>
<div class="calc" data-calc="drtbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>BPaLM or alternatives per eligibility.${r(1)}</li><li>Monitoring and adverse event management.</li><li>Infection control, contact tracing.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bedaquiline")}; ${dr("linezolid")}; ${dr("moxifloxacin")}; ${dr("levofloxacin")}; ${dr("pyridoxine")}; pretomanid, clofazimine, delamanid (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid BPaLM; individualised regimen.</li><li>Children: shorter regimens per paediatric guidance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["QTc 510 ms", "Hold QT drugs, correct K/Mg, expert review"],["Linezolid neuropathy", "Reduce/stop linezolid"],["Culture positive month 5", "Extend, DST, expert panel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Treatment failure, QT prolongation, myelosuppression, neuropathy, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-treatment review at 6 and 12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rifampicin resistance detected", [F.s("FQ resistance testing"), F.a, F.d("Eligible for BPaLM?"), F.b([["Yes", F.e("BPaLM (BPaL if FQ-R)")], ["No", F.e("9-month or individualised regimen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Adding single drug to failing regimen", "Amplified resistance", "Full regimen change"],["No baseline ECG", "Arrhythmia", "ECG"],["Ignoring nutrition", "Poor outcomes", "Support"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "MDR-TB definition?", "Resistant to isoniazid and rifampicin.")}
${qa("Intern/MO", "BPaLM drugs?", "Bedaquiline, pretomanid, linezolid, moxifloxacin.")}
${qa("Specialist", "Why not BPaLM in pregnancy?", "Limited pretomanid safety data.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Module 4: DR-TB treatment (TBKSP) (via search summary). <a href="https://tbksp.who.int/en/node/2976" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">CIDRAP. WHO calls for shorter drug course for resistant TB (via search summary). <a href="https://www.cidrap.umn.edu/who-calls-shorter-drug-course-resistant-tb" target="_blank" rel="noopener">CIDRAP</a></li>
<li id="ref-3">WHO EURO. Updated recommendations on DR-TB treatment (via search summary). <a href="https://vmc.euro.who.int/vmc/public/Files/Public/Webinars/1%20Updated%20WHO%20recommendations%20and%20guidance%20on%20treatment%20of%20DR-TB_EURO%20VMC%20ENG.pdf" target="_blank" rel="noopener">WHO EURO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BPaLM, eligibility, 9-month regimen, 2025 additions", "<span class='warn'>Search summary</span>", "WHO"],["Burden, definitions, monitoring", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "drtbcalc"]], "qc")}
` }
]
});
