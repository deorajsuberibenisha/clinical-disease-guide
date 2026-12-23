/* Acute myeloid leukaemia (AML) — NEW (batch N-178, 22 Dec 2026). Related: leukaemia-lymphoma, febrile-neutropenia, oncology-emergencies, dic-adult, myelodysplastic-syndromes, pancytopenia-aplastic, transfusion-adult, peripheral-blood-film, chemo-symptoms, palliative-care. Sources (search summaries): Döhner H, et al. ELN 2022 recommendations (Blood 2022) via validation studies (PubMed 39504561; PMC10079544 Alliance; PMC10244159; Leukemia s41375-023-01884-2): favourable t(8;21), inv(16), NPM1 without FLT3-ITD... (2022: NPM1 favourable unless adverse cytogenetics; bZIP CEBPA favourable); intermediate FLT3-ITD regardless of NPM1, t(9;11); adverse t(6;9), KMT2A-r, t(8;16), MECOM, complex/monosomal karyotype, TP53, myelodysplasia-related mutations (ASXL1, BCOR, EZH2, RUNX1, SF3B1, SRSF2, STAG2, U2AF1, ZRSR2); ELN-2022 identifies larger adverse group; TP53+complex "very adverse". 20% blast threshold (10% for defining lesions in ICC/WHO 2022), 7+3, midostaurin for FLT3, venetoclax+azacitidine (VIALE-A), APL ATRA+ATO (APL0406), differentiation syndrome, leukapheresis, tumour lysis prophylaxis recalled, marked. Calculator: amlcheck. */
registerPage({
id: "acute-myeloid-leukaemia",
title: "Acute myeloid leukaemia (AML)",
subtitle: "Acute myeloid leukaemia is an aggressive cancer of myeloid precursors, mostly in older adults. It presents with marrow failure (anaemia, infection, bleeding) and sometimes very high white counts (leukostasis) or DIC. The diagnosis needs at least 20% blasts (lower thresholds for some genetic subtypes), with flow cytometry, cytogenetics and molecular testing. Risk is graded by ELN 2022 genetics. Fit patients receive intensive induction (7+3), and unfit patients receive venetoclax with azacitidine. Acute promyelocytic leukaemia (APL) is a medical emergency, treated with ATRA immediately and then arsenic.",
age: "Adults (median ~68 years); also children", specs: ["onc","medicine"],
keywords: ["acute myeloid leukaemia","AML","acute myeloblastic leukaemia","acute promyelocytic leukaemia","APL","ATRA","Auer rods","ELN 2022 risk","7+3 induction","venetoclax azacitidine","leukostasis","FLT3 NPM1"],
related: ["leukaemia-lymphoma","febrile-neutropenia","oncology-emergencies","dic-adult","myelodysplastic-syndromes","pancytopenia-aplastic","transfusion-adult","peripheral-blood-film","chemo-symptoms","palliative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ELN 2022 genetics define favourable, intermediate and adverse risk;${r(1,2)} suspected APL: start ATRA immediately ${LB.exp()}.</p>
<div class="glance">
<div><h4>Marrow</h4><p>≥ 20% blasts.</p></div>
<div><h4>Genetics</h4><p>ELN 2022 risk.</p></div>
<div><h4>APL</h4><p>ATRA now.</p></div>
<div><h4>Fit</h4><p>7+3 induction.</p></div>
<div><h4>Unfit</h4><p>Ven + aza.</p></div>
<div><h4>Support</h4><p>Blood, antibiotics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Induction chemotherapy is given abroad (India) or at JDWNRH oncology where available; stabilise first — treat infection, transfuse, correct DIC, hydrate and start allopurinol ${LB.loc()}. If the film shows abnormal promyelocytes with bleeding, give ATRA if available and arrange urgent transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~4 per 100 000, rising with age; secondary AML follows MDS, MPN or prior chemotherapy/radiotherapy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal myeloid precursors with arrested differentiation crowd out normal haematopoiesis; driver mutations (NPM1, FLT3, CEBPA, TP53) shape behaviour.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ELN 2022 versus 2017 changes enlarge the adverse group; blast thresholds differ between WHO 2022 and ICC 2022.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, pallor, infections, bleeding/bruising, gum hypertrophy and skin infiltration (monocytic), bone pain; leukostasis (hypoxia, confusion) with very high blasts; DIC especially in APL.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ALL, MDS, aplastic anaemia, leukaemoid reaction, megaloblastic anaemia, infection (EBV), marrow infiltration.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film (blasts, Auer rods), coagulation (PT, fibrinogen, D-dimer), LDH, urate, renal function.</li><li>Bone marrow: morphology, flow cytometry, cytogenetics, molecular (NPM1, FLT3, CEBPA, TP53, others).${r(1)}</li><li>HLA typing for transplant candidates; echo before anthracycline; infection screen.</li></ul>
` },

{ id: "staging", title: "AML risk tool", html: `
<p>Tick genetic findings and features: the tool gives ELN 2022 risk and immediate actions.</p>
<div class="calc" data-calc="amlcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>APL: ATRA at first suspicion, plus arsenic trioxide; aggressive platelet/fibrinogen support; watch for differentiation syndrome (dexamethasone) ${LB.exp()}.</li><li>Fit: induction (cytarabine + anthracycline "7+3", ± midostaurin if FLT3), then consolidation (high-dose cytarabine) or allogeneic transplant by risk.${r(1)}</li><li>Unfit/older: venetoclax + azacitidine or low-intensity therapy; best supportive care.</li><li>Hyperleukocytosis: hydroxycarbamide, hydration, leukapheresis; avoid unnecessary red cell transfusion.</li><li>Tumour lysis prophylaxis; antifungal and antiviral prophylaxis during neutropenia.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("allopurinol")}; ${dr("dexamethasone")} (differentiation syndrome); ${dr("fluconazole")}; ${dr("aciclovir")}; chemotherapy, ATRA, arsenic, venetoclax (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: first-trimester induction raises fetal risk — MDT; APL treatable.</li><li>Older adults: geriatric assessment guides intensity.</li><li>Children: protocol-based therapy; cure ~65–70% ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bleeding, low fibrinogen, abnormal promyelocytes", "APL — ATRA now, cryoprecipitate, platelets"],["WBC 180, hypoxia, confusion", "Leukostasis — cytoreduction, leukapheresis"],["85-year-old frail with AML", "Ven/aza or supportive care — shared decision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neutropenic sepsis, invasive fungal infection, bleeding, tumour lysis, differentiation syndrome, relapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Marrow/MRD after induction; FBC monitoring; survivorship and late effects.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blasts on film", [F.s("Coagulation screen, urate, LDH"), F.a, F.d("APL features (promyelocytes, DIC)?"), F.b([["Yes", F.e("ATRA immediately, blood products, transfer")], ["No", F.e("Marrow + genetics → ELN risk → induction or ven/aza")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for genetics before ATRA in APL", "Early haemorrhagic death", "Treat on suspicion"],["Transfusing red cells in leukostasis", "Worse viscosity", "Cytoreduce first"],["Delaying antibiotics in fever", "Sepsis death", "Within 1 hour"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inclusion in blasts?", "Auer rods suggest myeloid lineage.")}
${qa("Intern/MO", "Emergency AML subtype?", "Acute promyelocytic leukaemia (DIC).")}
${qa("Specialist", "ELN 2022 group for FLT3-ITD?", "Intermediate, regardless of NPM1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Validation of the revised 2022 ELN risk stratification in AML (PubMed 39504561) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39504561/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Outcome prediction by ELN 2022 genetic risk: Alliance study (PMC10079544) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10079544/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Validation and refinement of ELN 2022 (PMC10244159) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10244159/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ELN 2022 risk groups", "<span class='warn'>Search summary</span>", "Validation studies"],["Induction, APL, ven/aza details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "amlcheck"]], "qc")}
` }
]
});
