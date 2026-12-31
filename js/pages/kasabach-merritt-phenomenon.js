/* Kasabach–Merritt phenomenon — NEW (batch N-402, 22 Dec 2026). Related: infantile-haemangioma, vascular-malformations, thrombocytopenia-approach, dic-adult, itp, neonatal-thrombocytopenia, lymphoedema, neonatal-anaemia, soft-tissue-sarcoma, rare-bleeding-disorders. Sources (search summaries): PMC5428202 review (KMP definition, KHE/TA, management); PubMed 28579853 (classic presentation and options); Orphanet J Rare Dis 2020 (s13023-020-1320-1); PMC6039087, PubMed 30002799, World J Pediatr 2018 (s12519-018-0171-5), PMC4538165 (platelet range, 70% of KHE, sirolimus responses, vincristine/steroid induction then sirolimus); GOSH patient information (platelet trapping). Age, appearance, distinction from infantile haemangioma, transfusion caution, cryoprecipitate, first-line practice, late sequelae and mortality recalled, marked. Calculator: kmpcalc. */
registerPage({
id: "kasabach-merritt-phenomenon",
title: "Kasabach–Merritt phenomenon",
subtitle: "Reviews and case reports (via search summary): consumptive coagulopathy with profound thrombocytopenia and hypofibrinogenaemia occurring only with the vascular tumours kaposiform haemangioendothelioma (KHE) and, less often, tufted angioma (same spectrum); KMP in about 70% of KHE; platelets often 3,000–60,000/µL, fibrinogen low, D-dimer high; platelets trapped within the growing tumour; older treatments — corticosteroids, vincristine, interferon, embolisation, surgery, radiotherapy; sirolimus (mTOR inhibitor) increasingly used with fast responses, including when vincristine/steroids fail, and for consolidation; propranolol also used; evidence mainly case series, no head-to-head trials. Recalled: infants (often first months or at birth); rapidly enlarging, firm, purple, warm, tender vascular mass (limbs, trunk, retroperitoneum); not seen with common infantile haemangioma (which is GLUT-1 positive and responds to propranolol); bleeding, anaemia; MRI to define extent; avoid biopsy if bleeding risk high unless needed; platelet transfusion only for active bleeding or before surgery (may enlarge tumour); cryoprecipitate/fibrinogen for bleeding; first-line in many centres — sirolimus ± prednisolone; residual tumour, lymphoedema, pain, musculoskeletal problems later; mortality historically 10–30%.",
age: "Infants and young children", specs: ["paeds","neo","onc","derm"],
keywords: ["kasabach merritt","kasabach-merritt phenomenon","kaposiform haemangioendothelioma","tufted angioma","vascular tumour low platelets infant","consumptive coagulopathy infant","purple mass thrombocytopenia baby","kmp"],
related: ["infantile-haemangioma","vascular-malformations","thrombocytopenia-approach","dic-adult","itp","neonatal-thrombocytopenia","lymphoedema","neonatal-anaemia","soft-tissue-sarcoma","rare-bleeding-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with a rapidly growing, firm, purple, warm vascular mass together with very low platelets, low fibrinogen and high D-dimer has Kasabach–Merritt phenomenon from a kaposiform haemangioendothelioma or tufted angioma (not an ordinary infantile haemangioma); refer urgently to a vascular anomalies/haematology team, define the tumour with MRI, treat with sirolimus with or without steroids (vincristine in some centres), and give platelets only for active bleeding or surgery, because transfused platelets are trapped and can enlarge the tumour.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Infants.</p></div>
<div><h4>Mass</h4><p>Purple, firm.</p></div>
<div><h4>Labs</h4><p>Platelets ↓↓, fibrinogen ↓.</p></div>
<div><h4>Tumour</h4><p>KHE, tufted.</p></div>
<div><h4>Treat</h4><p>Sirolimus ± steroid.</p></div>
<div><h4>Platelets</h4><p>Only if bleeding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an infant with a growing purple mass and bruising needs urgent blood count, coagulation tests and referral to JDWNRH paediatrics; sirolimus and specialist vascular anomaly care usually require referral abroad; start ${dr("prednisolone")} only after specialist advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; historically 10–30% mortality from bleeding and local invasion (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal, tortuous vessels in KHE/tufted angioma trap and activate platelets, consuming platelets and clotting factors within the tumour.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sirolimus vs vincristine as first line differs between centres; evidence is from case series.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Rapidly enlarging, tense, purple-red, warm mass; may be deep (retroperitoneal) with no skin sign.</li><li>Petechiae, bruising, bleeding, pallor.</li><li>Pain, swelling of limb, breathing problems if neck/chest.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Infantile haemangioma", "Normal platelets, bright red, GLUT-1 positive"],["Venous malformation with LIC", "Low fibrinogen, raised D-dimer but platelets near normal"],["Congenital haemangioma (RICH)", "Present at birth, mild transient thrombocytopenia"],["Neonatal sepsis/DIC", "Unwell, no mass"],["Soft-tissue sarcoma", "Mass, normal coagulation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood count, fibrinogen, D-dimer, PT/APTT, blood film.</li><li>Ultrasound and MRI of the mass.</li><li>Biopsy only when diagnosis unclear and safe.</li></ul>
` },

{ id: "staging", title: "KMP tool", html: `
<p>Enter labs and findings: the tool suggests severity and actions.</p>
<div class="calc" data-calc="kmpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent referral to vascular anomalies/haematology team.${r(1,2)}</li><li>Sirolimus (target trough levels) ± ${dr("prednisolone")}/${dr("methylprednisolone")}; vincristine as alternative.</li><li>Platelets for active bleeding or procedures only; cryoprecipitate/fibrinogen for bleeding with low fibrinogen.</li><li>Surgery/embolisation in selected cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sirolimus: infection risk (consider cotrimoxazole prophylaxis — ${dr("cotrimoxazole")}), mouth ulcers, lipid changes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: may present at birth; deep lesions can be missed.</li><li>Neck/chest lesions: airway risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 8 with no bleeding", "Avoid routine transfusion; start treatment"],["Active bleeding", "Platelets, cryoprecipitate, urgent specialist care"],["Mass thought to be haemangioma not responding to propranolol, low platelets", "Reconsider KHE with KMP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, anaemia, local destruction, heart failure, chronic pain, lymphoedema, joint contractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term vascular anomaly clinic; residual tumour often persists.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with vascular mass + low platelets", [F.s("FBC, fibrinogen, D-dimer, MRI"), F.a, F.d("KMP (platelets low, fibrinogen low)?"), F.b([["Yes", F.e("Sirolimus ± steroid; transfuse only if bleeding")], ["No", F.e("Other vascular anomaly pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it infantile haemangioma", "Delay", "Check platelets in atypical lesions"],["Routine platelet transfusions", "Tumour enlargement", "Bleeding/procedures only"],["Biopsy without correcting coagulopathy", "Haemorrhage", "Specialist plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which tumours cause KMP?", "Kaposiform haemangioendothelioma and tufted angioma.")}
${qa("Intern/MO", "Typical labs?", "Severe thrombocytopenia, low fibrinogen, high D-dimer.")}
${qa("Specialist", "Increasingly used first-line drug?", "Sirolimus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kasabach–Merritt phenomenon review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5428202" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">KHE and KMP: Orphanet J Rare Dis 2020 (via search summary). <a href="https://link.springer.com/doi/10.1186/s13023-020-1320-1" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, tumours, labs, treatments", "<span class='warn'>Search summary</span>", "Reviews/case series"],["Distinction, transfusion caution, sequelae", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kmpcalc"]], "qc")}
` }
]
});
