/* Cartilage-hair hypoplasia — NEW (batch N-450, 22 Dec 2026). Related: primary-immunodeficiency, short-stature, neutropenia-approach, genetic-counselling, scoliosis, schimke-immunoosseous-dysplasia, hirschsprung-child, skin-cancer, asthma-child, microdeletion-syndromes. Sources (search summaries): GeneReviews cartilage-hair hypoplasia-anauxetic dysplasia spectrum NBK84550, last revised 7 August 2025 (PubMed 22420014 — spectrum of metaphyseal dysplasia without hypotrichosis, cartilage-hair hypoplasia and anauxetic dysplasia; confirmation by biallelic RMRP variants when clinical and radiographic findings are inconclusive; haematopoietic stem cell transplantation in some; bronchiectasis care; red cell transfusion for severe anaemia with iron chelation; anaesthetic care and surgery for cervical instability in anauxetic dysplasia; planned caesarean section for cephalopelvic disproportion; early diagnosis of at-risk relatives to manage infection, live-vaccine exposure and malignancy); J Hum Immun 2025 review (chondrodysplasia with short stature, hair hypoplasia, combined immunodeficiency and anaemia; RMRP often missed on whole-exome sequencing so coverage should be requested); MedlinePlus. The hair findings and the clinical question that detects them, the skeletal and radiographic pattern, the three major hazards with their practical rules, Hirschsprung disease and bronchiectasis, and the founder populations recalled, marked. Calculator: chhcalc. */
registerPage({
id: "cartilage-hair-hypoplasia",
title: "Cartilage-hair hypoplasia",
subtitle: "GeneReviews and a review (via search summary): the spectrum includes metaphyseal dysplasia without hypotrichosis, cartilage-hair hypoplasia and anauxetic dysplasia, and the diagnosis can be confirmed through biallelic pathogenic variants in RMRP by molecular genetic testing when clinical and radiographic findings are inconclusive; some patients may warrant haematopoietic stem cell transplantation, and management includes bronchiectasis care through a respiratory physician and red blood cell transfusions for severe anaemia with iron chelation as needed; in anauxetic dysplasia with cervical spinal instability special care is required during general anaesthesia and surgery may be needed, and planned caesarean section should be considered in term pregnancies in affected women because of cephalopelvic disproportion; early diagnosis in at-risk relatives allows management of complications such as infections, live-vaccine exposure and malignancy; a broader review adds that typical manifestations include chondrodysplasia with short stature, hair hypoplasia, combined immunodeficiency and anaemia, and that pathogenic RMRP variants may be missed on whole-exome sequencing so RMRP coverage should be requested specifically. Recalled: the hair is the clue that makes this diagnosis possible at the bedside, and it is easily dismissed — the scalp, eyebrow and eyelash hair is fine, sparse, light-coloured and of small calibre, so under a microscope the shaft is thin rather than broken, and a parent's comment that the child's hair has never needed cutting is as useful as any test; the skeletal picture is disproportionate short-limbed short stature with extreme shortening of the legs, a lumbar lordosis, joint laxity with limited elbow extension and a short neck, with metaphyseal irregularity rather than epiphyseal change on radiographs; the three things that kill or maim are the immune deficiency, the anaemia and the cancer risk, and each has a practical rule — a LIVE VACCINE, particularly BCG or oral polio, can cause disseminated disease in a child with undiagnosed combined immunodeficiency, so live vaccines must be withheld until immune function is assessed; varicella and other viral infections can be severe and need early antiviral treatment and consideration of immunoglobulin; the macrocytic anaemia ranges from mild to a Diamond-Blackfan-like picture needing transfusion; and lymphoma, basal cell carcinoma and other cancers occur at rates well above the population, so lymphadenopathy, unexplained weight loss or a non-healing skin lesion needs investigation rather than watching; Hirschsprung disease and bronchiectasis from recurrent infection complete the picture, and the condition is strikingly common in Finnish and Old Order Amish populations through founder variants.",
age: "Newborns, children and adults", specs: ["id","ortho","paeds"],
keywords: ["cartilage-hair hypoplasia","rmrp","short-limbed short stature with sparse light hair","combined immunodeficiency with skeletal dysplasia","hair that never needs cutting","live vaccine danger in immunodeficiency","macrocytic anaemia with dysplasia","lymphoma risk in immunodeficiency"],
related: ["primary-immunodeficiency","short-stature","neutropenia-approach","genetic-counselling","scoliosis","schimke-immunoosseous-dysplasia","hirschsprung-child","skin-cancer","asthma-child","microdeletion-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Disproportionate short-limbed short stature with fine, sparse, light hair that has never needed cutting is cartilage-hair hypoplasia — and the urgent point is the immune deficiency: WITHHOLD LIVE VACCINES, BCG above all, until immune function is assessed, because disseminated disease in an undiagnosed child is a catastrophe.${r(1,2)}</p>
<div class="glance">
<div><h4>Limbs</h4><p>Short.</p></div>
<div><h4>Hair</h4><p>Fine, sparse.</p></div>
<div><h4>Immunity</h4><p>Combined defect.</p></div>
<div><h4>BCG</h4><p>Hold it.</p></div>
<div><h4>Blood</h4><p>Macrocytic anaemia.</p></div>
<div><h4>Later</h4><p>Cancer risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where BCG is given early, this is the diagnosis in which a live vaccine can cause disseminated disease: hold live vaccines in any infant with short-limbed short stature and sparse light hair until immune function is checked. Treat varicella and other viral illness early and consider ${dr("ivig")}. Investigate lymphadenopathy, weight loss or a non-healing skin lesion rather than watching ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive RMRP disorder, strikingly common in Finnish and Old Order Amish populations ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>RMRP encodes the RNA component of RNase MRP; biallelic variants impair ribosomal RNA processing and cell cycle control in cartilage, hair follicle, marrow and lymphocytes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Who should be transplanted, and when.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Disproportionate short-limbed short stature with extreme leg shortening, lumbar lordosis, joint laxity, limited elbow extension, short neck; metaphyseal irregularity on radiographs.</li><li>Fine, sparse, light, small-calibre scalp, eyebrow and eyelash hair.</li><li>Combined immunodeficiency with recurrent and severe infection and bronchiectasis; macrocytic anaemia from mild to transfusion-dependent; Hirschsprung disease; increased lymphoma and skin cancer risk.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Schmid metaphyseal chondrodysplasia", "Normal hair and immunity; COL10A1"],["Schimke immuno-osseous dysplasia", "Spondyloepiphyseal dysplasia with nephropathy; SMARCAL1"],["Shwachman-Diamond syndrome", "Pancreatic insufficiency, neutropenia; SBDS"],["Adenosine deaminase deficiency", "Severe combined immunodeficiency with different skeletal changes"],["Achondroplasia", "Normal hair and immunity; FGFR3"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>RMRP sequencing, requesting coverage specifically, since it is often missed on whole-exome sequencing.</li><li>Lymphocyte subsets, immunoglobulins and vaccine responses BEFORE any live vaccine; full blood count with red cell indices.</li><li>Skeletal survey; chest imaging for bronchiectasis; cervical spine imaging before anaesthesia in the anauxetic form.</li></ul>
` },

{ id: "staging", title: "Cartilage-hair hypoplasia tool", html: `
<p>Note the features present: the tool weighs the diagnosis and flags the hazards.</p>
<div class="calc" data-calc="chhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Assess immune function before live vaccination; treat infections early and consider immunoglobulin replacement.${r(1,2)}</li><li>Haematopoietic stem cell transplantation in selected patients with severe immunodeficiency.</li><li>Respiratory care for bronchiectasis; red cell transfusion with iron chelation for severe anaemia.</li><li>Cancer vigilance; special anaesthetic care and possible surgery for cervical instability; planned caesarean section in affected women at term for cephalopelvic disproportion.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; transplantation is the only treatment for the immune defect.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>At-risk relatives: early diagnosis allows infection, vaccine and cancer management.</li><li>Pregnant women with the condition: plan delivery in advance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Live vaccine already given", "Monitor closely; seek immunology advice urgently"],["Severe varicella", "Early antiviral treatment and immunoglobulin"],["Lymphadenopathy or weight loss", "Investigate for lymphoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disseminated infection including vaccine strains, bronchiectasis, transfusion-dependent anaemia, lymphoma and skin cancer, cervical cord injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly immune, respiratory, haematological and growth review, with annual skin and lymph node examination.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short-limbed child with sparse light hair", [F.s("HOLD live vaccines; lymphocyte subsets and immunoglobulins; RMRP sequencing; skeletal survey"), F.a, F.d("Biallelic RMRP variants with metaphyseal dysplasia?"), F.b([["Yes", F.e("Cartilage-hair hypoplasia: immune, respiratory, haematological and cancer care")], ["No", F.e("Another metaphyseal dysplasia or immunodeficiency")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving BCG before immune assessment", "Disseminated vaccine disease", "Hold live vaccines"],["Dismissing the hair as a cosmetic matter", "Diagnosis missed", "Ask whether it has ever needed cutting"],["Relying on whole-exome sequencing alone", "RMRP missed", "Request RMRP coverage specifically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "RMRP.")}
${qa("Intern/MO", "Which vaccines must be withheld?", "Live vaccines, until immune function is assessed.")}
${qa("Specialist", "Why may exome sequencing miss it?", "RMRP is non-coding and often poorly covered.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Cartilage-hair hypoplasia-anauxetic dysplasia spectrum (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK84550/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Cartilage-hair hypoplasia: a comprehensive review (via search summary). <a href="https://rupress.org/jhi/article/1/4/e20250142/278347/Cartilage-hair-hypoplasia-A-comprehensive" target="_blank" rel="noopener">J Hum Immun</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Spectrum and genetics, transplantation, bronchiectasis and anaemia management, anaesthetic and obstetric points, relative testing, exome coverage caveat", "<span class='warn'>Search summary</span>", "GeneReviews 2025/review"],["Hair findings and the screening question, skeletal and radiographic pattern, the three hazards with practical rules, Hirschsprung disease, founder populations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chhcalc"]], "qc")}
` }
]
});
