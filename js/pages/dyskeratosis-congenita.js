/* Dyskeratosis congenita and telomere biology disorders — NEW (batch N-429, 22 Dec 2026). Related: inherited-bone-marrow-failure, pancytopenia-aplastic, myelodysplastic-syndromes, idiopathic-pulmonary-fibrosis, oral-cancer, nail-disorders, cirrhosis-adult, osteoporosis-adult, genetic-counselling, liver-transplant-recipient. Sources (search summaries): GeneReviews Dyskeratosis congenita and related telomere biology disorders (PubMed 20301779 — triad, broadened criteria, spectrum including Hoyeraal–Hreidarsson, Revesz, Coats plus and familial pulmonary fibrosis, prenatal testing); Updates on the biology and management of DC and related TBDs (PubMed 23782086); PMC9400112, PMC3208805, PMC8953471, PMC4145822, PMC7948428 (at least 14 genes, 40–50% uncharacterised with short telomeres); Molecular mechanisms of telomere biology disorders (PubMed 33482595). Inheritance patterns and anticipation, detailed clinical features, flow-FISH diagnosis, marrow failure and cancer risks, androgen therapy, transplant conditioning cautions, surveillance programme and donor screening recalled, marked. Calculator: dyskcalc. */
registerPage({
id: "dyskeratosis-congenita",
title: "Dyskeratosis congenita and telomere biology disorders",
subtitle: "Reviews and GeneReviews (via search summary): a cancer-prone inherited bone marrow failure syndrome caused by aberrant telomere biology; telomere biology disorders (TBDs) are inherited conditions from germline mutations in genes regulating telomere maintenance, resulting in very short telomeres; the classic diagnostic triad is abnormal skin pigmentation, dysplastic nails and oral leukoplakia, with increased risk of bone marrow failure, and recognition as a multisystem disorder has broadened the diagnostic criteria beyond the classic triad; the spectrum includes Hoyeraal–Hreidarsson syndrome, Revesz syndrome, Coats plus, adult presentations with only one or two features, and familial pulmonary fibrosis; at least 14 genes are responsible, and roughly 40–50% of genetically uncharacterised cases still show short age-adjusted telomeres; once the pathogenic variant is identified in a family member, prenatal and preimplantation genetic testing are possible; danazol and transplant specifics were not retrieved. Recalled: inheritance may be X-linked (DKC1 — commonest, boys), autosomal dominant (TERC, TERT, RTEL1) or recessive; onset in childhood in classic cases, with anticipation in dominant families (earlier, more severe disease in later generations); clinical features — lacy reticulate grey-brown pigmentation of the neck and upper chest, nail ridging, thinning and pterygium, white patches in the mouth (which may become squamous cell carcinoma), epiphora from blocked tear ducts, premature grey hair, alopecia, taurodontism, oesophageal and urethral strictures, osteoporosis, avascular necrosis, liver cirrhosis, enteropathy, pulmonary fibrosis and emphysema, immunodeficiency; bone marrow failure occurs in most by age 30 and is the commonest cause of death, with myelodysplastic syndrome, acute myeloid leukaemia, and head, neck and anogenital squamous cell carcinoma the main cancers; diagnosis — flow-FISH telomere length in lymphocyte subsets (below the first centile is highly suggestive) plus gene panel; management — avoid smoking and alcohol, annual blood counts and marrow assessment, androgens such as danazol or oxandrolone for cytopenias (monitor liver and lipids, risk of splenic peliosis), haematopoietic stem cell transplantation with reduced-intensity conditioning and avoidance of irradiation and alkylating agents because of extreme sensitivity, lung and liver surveillance, annual ENT and dental examination with oral cancer screening, eye and dental care, bone density monitoring, counselling and careful related-donor screening (donors must be tested — an affected relative must not donate).",
age: "Children and adults", specs: ["onc","derm","resp"],
keywords: ["dyskeratosis congenita","telomere biology disorder","nail dystrophy white mouth patches pigmentation","inherited bone marrow failure","short telomeres","hoyeraal hreidarsson","familial pulmonary fibrosis young","oral leukoplakia young person"],
related: ["inherited-bone-marrow-failure","pancytopenia-aplastic","myelodysplastic-syndromes","idiopathic-pulmonary-fibrosis","oral-cancer","nail-disorders","cirrhosis-adult","osteoporosis-adult","genetic-counselling","liver-transplant-recipient"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lacy grey-brown pigmentation over the neck and chest, ridged or absent nails and white patches in the mouth — especially with cytopenias, early grey hair or young-onset pulmonary fibrosis — point to dyskeratosis congenita, a telomere biology disorder confirmed by very short telomeres on flow-FISH and a gene panel; most develop bone marrow failure by age 30, with a high risk of myelodysplasia, leukaemia and oral cancer, so care means lifelong surveillance, androgens such as danazol for cytopenias, and transplantation with reduced-intensity conditioning, never irradiation, and never a relative who shares the variant as donor.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Lacy pigment.</p></div>
<div><h4>Nails</h4><p>Dystrophic.</p></div>
<div><h4>Mouth</h4><p>Leukoplakia.</p></div>
<div><h4>Marrow</h4><p>Fails.</p></div>
<div><h4>Test</h4><p>Telomere length.</p></div>
<div><h4>Transplant</h4><p>Reduced intensity.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a young person with unexplained low blood counts plus nail and mouth changes should be referred to haematology at JDWNRH rather than treated as nutritional anaemia. Flow-FISH telomere testing and transplantation require referral abroad; locally, stop tobacco and alcohol, screen the mouth yearly, and check relatives before anyone donates marrow ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; a multisystem disorder, not only a skin condition ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Faulty telomerase or shelterin components fail to maintain telomeres, so rapidly dividing tissues — marrow, skin, mucosa, gut and lung — exhaust their replicative capacity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria beyond the triad; androgen versus early transplant.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Reticulate pigmentation, nail dystrophy, oral leukoplakia.</li><li>Cytopenias, infections, bleeding; early grey hair, epiphora.</li><li>Pulmonary fibrosis, liver disease, strictures, osteoporosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Fanconi anaemia", "Radial ray anomalies, chromosome breakage test"],["Aplastic anaemia (acquired)", "Normal telomeres, no dysmorphic features"],["Graft-versus-host disease", "Transplant history"],["Poikiloderma (Rothmund–Thomson)", "Photosensitive poikiloderma, RECQL4"],["Idiopathic pulmonary fibrosis", "Older, no mucocutaneous features — but check telomeres"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full blood count, reticulocytes, bone marrow aspirate and trephine.</li><li>Flow-FISH telomere length in lymphocyte subsets; gene panel.</li><li>Lung function and imaging, liver tests, bone density, dental and ENT review.</li></ul>
` },

{ id: "staging", title: "Telomere disorder tool", html: `
<p>Enter age, blood counts and telomere percentile: the tool sets out surveillance and treatment.</p>
<div class="calc" data-calc="dyskcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No smoking or alcohol; annual counts and marrow assessment.${r(1,2)}</li><li>Androgens (danazol, oxandrolone) for cytopenias, with liver monitoring.</li><li>Transplant with reduced-intensity conditioning; avoid irradiation and alkylating agents.</li><li>Annual oral, ENT, lung, liver and bone surveillance; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Androgens can cause liver adenoma and peliosis; avoid growth factors long term.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Related donors: must be tested for the family variant.</li><li>Children (Hoyeraal–Hreidarsson): cerebellar hypoplasia, immunodeficiency, early failure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Standard conditioning planned", "Stop — needs reduced intensity, no irradiation"],["New oral white patch", "Biopsy — squamous cell carcinoma risk"],["Progressive breathlessness", "Lung function, imaging — pulmonary fibrosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Marrow failure, myelodysplasia and leukaemia, squamous cell carcinoma, pulmonary fibrosis, cirrhosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual (or more frequent) haematology, ENT, dental, respiratory and liver review for life.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cytopenia with nail, skin or mouth changes", [F.s("Flow-FISH telomere length, gene panel, marrow"), F.a, F.d("Telomeres below the first centile?"), F.b([["Yes", F.e("Telomere biology disorder: surveillance, androgens, transplant planning")], ["No", F.e("Other marrow failure causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Standard transplant conditioning", "Fatal toxicity", "Reduced intensity, no irradiation"],["Using an untested sibling donor", "Graft failure, donor harm", "Test relatives for the variant"],["Treating as acquired aplastic anaemia", "Wrong therapy", "Measure telomere length"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the triad.", "Reticulate pigmentation, nail dystrophy, oral leukoplakia.")}
${qa("Intern/MO", "Commonest cause of death?", "Bone marrow failure.")}
${qa("Specialist", "Diagnostic test?", "Flow-FISH telomere length plus gene panel.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Dyskeratosis congenita and related telomere biology disorders (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301779/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Updates on biology and management of DC and related TBDs (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23782086/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, spectrum, gene count, telomere findings", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Inheritance, full features, androgens, transplant cautions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dyskcalc"]], "qc")}
` }
]
});
