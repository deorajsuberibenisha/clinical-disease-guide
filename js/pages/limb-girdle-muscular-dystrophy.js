/* Limb-girdle muscular dystrophies (LGMD) — NEW (batch N-313, 22 Dec 2026). Related: duchenne-muscular-dystrophy, facioscapulohumeral-dystrophy, myositis-adult, neuromuscular-child, spinal-muscular-atrophy, myotonic-dystrophy, dilated-cardiomyopathy, bradycardia-heart-block, raised-ck-approach, scoliosis. Sources (search summaries): AAN/AANEM Evidence-based guideline: diagnosis and treatment of limb-girdle and distal dystrophies (Narayanaswami, Neurology 2014, PubMed 25313375/PMC4206155 — phenotype-guided genetic testing; cardiology referral for high-risk subtypes; periodic PFTs — Level B); MDA summary (LGMD2I high respiratory risk; 2B, 2L rarely); NHS Scotland LGMD sheet (surveillance in 1B, 2C–F, 2I). LGMDR/D nomenclature, dysferlin misdiagnosis, supportive care recalled, marked. Calculator: lgmdcalc. */
registerPage({
id: "limb-girdle-muscular-dystrophy",
title: "Limb-girdle muscular dystrophies (LGMD)",
subtitle: "A genetically heterogeneous group of dystrophies with predominantly proximal pelvic and shoulder girdle weakness, onset from childhood to adulthood, and normal or raised CK (recalled). Nomenclature (recalled; 2018 ENMC): LGMDR (recessive, e.g. R1 calpain-3, R2 dysferlin, R3–6 sarcoglycans, R9 FKRP) and LGMDD (dominant). Cardiac and respiratory risk (via search summary): high respiratory risk in LGMD2I/FKRP; dysferlinopathy (2B) rarely has respiratory involvement. Cardiac and respiratory surveillance is especially important in LGMD1B (lamin A/C), sarcoglycanopathies (2C–F) and 2I. AAN/AANEM 2014 guideline (via search summary): use phenotype-guided genetic testing. Refer high-risk subtypes for cardiology even if asymptomatic, and do periodic PFTs in those at respiratory risk. Recalled: dysferlinopathy is often misdiagnosed as polymyositis (very high CK, poor steroid response); physiotherapy; avoid overexertion; scoliosis and contracture care; NIV when needed; anaesthetic precautions.",
age: "Children to adults", specs: ["neuro","rehab","paeds"],
keywords: ["limb-girdle muscular dystrophy","LGMD proximal weakness","calpainopathy LGMDR1","dysferlinopathy misdiagnosed myositis","sarcoglycanopathy","FKRP LGMDR9 respiratory","lamin A/C cardiac conduction","raised CK proximal weakness","muscle MRI pattern","neuromuscular gene panel","cardiac surveillance dystrophy","NIV muscular dystrophy"],
related: ["duchenne-muscular-dystrophy","facioscapulohumeral-dystrophy","myositis-adult","neuromuscular-child","spinal-muscular-atrophy","myotonic-dystrophy","dilated-cardiomyopathy","bradycardia-heart-block","raised-ck-approach","scoliosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Progressive hip and shoulder girdle weakness with raised CK and no dystrophin defect suggests limb-girdle muscular dystrophy — use a neuromuscular gene panel (with muscle MRI pattern), beware labelling dysferlinopathy as polymyositis, and give subtype-guided surveillance: ECG/echo for lamin A/C, sarcoglycan and FKRP forms, regular spirometry where respiratory failure is a risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Proximal girdles.</p></div>
<div><h4>CK</h4><p>Often high.</p></div>
<div><h4>Test</h4><p>Gene panel.</p></div>
<div><h4>Cardiac</h4><p>LMNA, SG, FKRP.</p></div>
<div><h4>Lungs</h4><p>FKRP.</p></div>
<div><h4>Pitfall</h4><p>'Myositis'.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CK, ECG and echo are available at JDWNRH; genetic panels require referral — avoid prolonged steroids for presumed myositis without biopsy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Combined prevalence ~1 in 15,000–20,000 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defects in sarcolemmal, sarcomeric, enzymatic or glycosylation proteins.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals by subtype.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Waddling gait, difficulty climbing stairs, Gowers, scapular winging, calf hypertrophy (some).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Becker, Pompe, myositis, SMA type 3, FSHD, myasthenia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CK, gene panel, muscle MRI, biopsy, ECG, echo, Holter, FVC sitting/supine.</li></ul>
` },

{ id: "staging", title: "LGMD tool", html: `
<p>Enter subtype: the tool lists surveillance.</p>
<div class="calc" data-calc="lgmdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; subtype surveillance.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cardiac drugs per cardiomyopathy guidance.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: cardiac review in high-risk subtypes.</li><li>Children: growth and scoliosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CK 10,000, 'myositis' not responding", "Dysferlin testing"],["LMNA with palpitations", "Holter; ICD assessment"],["FVC falling", "Sleep study, NIV"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiomyopathy, arrhythmia, respiratory failure, contractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual neuromuscular, cardiac and respiratory review per subtype.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Proximal weakness + raised CK", [F.s("Exclude DMD/BMD, myositis, Pompe"), F.a, F.d("Gene panel positive?"), F.b([["Yes", F.e("Subtype-guided surveillance")], ["No", F.e("MRI/biopsy; extended genetics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids for dysferlinopathy", "Harm", "Genetics/biopsy"],["No cardiac screen", "Sudden death", "ECG/echo"],["Missing Pompe", "Treatable missed", "Dried blood spot GAA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Weakness pattern?", "Proximal girdle.")}
${qa("Intern/MO", "Treatable mimic?", "Pompe disease.")}
${qa("Specialist", "Subtype with respiratory failure?", "FKRP (LGMDR9).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAN/AANEM LGMD guideline (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25313375/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">LGMD guideline (PMC) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4206155/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">LGMD at a glance (via search summary). <a href="https://www.smn.scot.nhs.uk/wp-content/uploads/sites/25/2021/08/LGMD-at-a-glance-sheet.pdf" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline, surveillance", "<span class='warn'>Search summary</span>", "AAN"],["Nomenclature, pitfalls", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lgmdcalc"]], "qc")}
` }
]
});
