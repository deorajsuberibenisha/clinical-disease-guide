/* Tatton-Brown-Rahman syndrome — NEW (batch N-448, 22 Dec 2026). Related: sotos-syndrome, weaver-syndrome, malan-syndrome, tall-stature, intellectual-disability-adult, devdelay-child, genetic-counselling, scoliosis, epilepsy-child, microdeletion-syndromes. Sources (search summaries): GeneReviews Tatton-Brown-Rahman syndrome NBK581652 (cardinal features of overgrowth and mild-to-severe intellectual disability, present in essentially all cases; common hypotonia requiring physical therapy; seizures in around 20%; kyphoscoliosis in about 30%; diagnosis by heterozygous pathogenic DNMT3A variant; 50% risk to each child; a malignant tumours section whose content was not retrieved); NORD overview (symptom-based management with a treatment plan); case report of percutaneous epiphysiodesis for extreme tall stature; MedlinePlus DNMT3A overgrowth syndrome; Tatton-Brown et al., Wellcome Open Res 2018 (PMC5964628, original 55-patient series). The differing cancer risk with reported haematological malignancy and the resulting practical advice, the facial gestalt, adolescent and adult obesity and psychiatric problems, adult diagnosis after exome sequencing, and joint hypermobility recalled, marked.  Calculator: tbrscalc. */
registerPage({
id: "tatton-brown-rahman-syndrome",
title: "Tatton-Brown-Rahman syndrome",
subtitle: "GeneReviews and studies (via search summary): the cardinal features are overgrowth and mild-to-severe intellectual disability, with intellectual disability reported in essentially all cases, most often in the mild-to-moderate range; hypotonia is common and may require physical therapy, seizures occur in around 20%, and kyphoscoliosis is present in about 30% of affected individuals; the diagnosis is established in a proband with suggestive findings and a heterozygous pathogenic DNMT3A variant identified by molecular genetic testing, and each child of an affected individual has a 50% chance of inheriting the variant; current therapies involve the management of symptoms, with creation of a treatment plan to aid the process, and percutaneous epiphysiodesis surgery has been described to mitigate extreme tall stature; the GeneReviews entry has a malignant tumours heading whose content was not retrieved, and the only cancer link in the retrieved material is indirect, in that somatic DNMT3A mutations are commonly identified in acute myeloid leukaemia, which refers to acquired mutations in leukaemia rather than cancer predisposition in the syndrome itself. Recalled: this is the overgrowth syndrome whose risk profile differs from the others, and that is the point to hold — unlike Sotos, Weaver and Malan syndromes, where cancer risk is low, there are repeated reports of acute myeloid leukaemia and other haematological malignancy arising in people with germline DNMT3A variants, which fits the well-known role of somatic DNMT3A mutations in clonal haematopoiesis and leukaemia, so although no surveillance protocol is agreed, unexplained pallor, bruising, bone pain, recurrent infection or persistent fatigue in a person with this syndrome warrants a full blood count and prompt haematological advice rather than reassurance; the phenotype is tall stature with macrocephaly, a rather heavy, coarse facial appearance with a round face, thick horizontal eyebrows, narrow palpebral fissures and prominent upper central incisors, which is distinct from the long narrow face of Sotos syndrome; obesity and psychiatric and behavioural problems including autism, anxiety and mood disorder are common in adolescence and adulthood, and since many people with this condition were diagnosed only as adults after exome sequencing, it should be considered in adults with unexplained tall stature and intellectual disability; joint hypermobility and scoliosis need orthopaedic attention.",
age: "Children and adults", specs: ["paeds","onc","neuro"],
keywords: ["tatton-brown-rahman syndrome","dnmt3a overgrowth syndrome","tall stature with intellectual disability","round face with thick horizontal eyebrows","leukaemia risk in overgrowth syndrome","kyphoscoliosis with overgrowth","adult diagnosis after exome sequencing","joint hypermobility with tall stature"],
related: ["sotos-syndrome","weaver-syndrome","malan-syndrome","tall-stature","intellectual-disability-adult","devdelay-child","genetic-counselling","scoliosis","epilepsy-child","microdeletion-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tall stature with macrocephaly, intellectual disability and a round, rather heavy face with thick horizontal eyebrows, narrow palpebral fissures and prominent upper incisors is Tatton-Brown-Rahman syndrome; unlike the other overgrowth syndromes its cancer risk is NOT low, with reported haematological malignancy, so unexplained pallor, bruising, bone pain or persistent fatigue needs a full blood count, not reassurance.${r(1,2)}</p>
<div class="glance">
<div><h4>Height</h4><p>Tall.</p></div>
<div><h4>Brows</h4><p>Thick, horizontal.</p></div>
<div><h4>Learning</h4><p>Affected in all.</p></div>
<div><h4>Spine</h4><p>Curves in a third.</p></div>
<div><h4>Blood</h4><p>Check it.</p></div>
<div><h4>Gene</h4><p>DNMT3A.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider this in an adult with unexplained tall stature and intellectual disability — many are diagnosed only in adult life. Do a full blood count for unexplained pallor, bruising, bone pain, recurrent infection or persistent fatigue rather than reassuring, since haematological malignancy has been reported. Review the spine for kyphoscoliosis and treat anxiety and mood disorder actively ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant overgrowth and intellectual disability syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>DNMT3A encodes a DNA methyltransferase; germline loss of function disturbs methylation patterns governing growth, neural development and haematopoiesis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether tumour surveillance is warranted; no protocol is agreed.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Tall stature with macrocephaly; intellectual disability in essentially all, usually mild to moderate.</li><li>Round heavy face, thick horizontal eyebrows, narrow palpebral fissures, prominent upper central incisors.</li><li>Hypotonia, joint hypermobility, kyphoscoliosis in about 30%, seizures in about 20%; obesity, autism, anxiety and mood disorder.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sotos syndrome", "Long narrow face; NSD1"],["Weaver syndrome", "Camptodactyly and hoarse cry; EZH2"],["Malan syndrome", "Slender build and anxiety; NFIX"],["Marfan syndrome", "Lens dislocation, aortic root dilatation"],["Klinefelter syndrome", "Tall with hypogonadism; karyotype"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DNMT3A sequencing, usually within an overgrowth panel or exome sequencing.</li><li>Spine assessment; EEG if seizures; developmental and psychiatric assessment.</li><li>Full blood count for any unexplained pallor, bruising, bone pain, infection or fatigue.</li></ul>
` },

{ id: "staging", title: "Tatton-Brown-Rahman tool", html: `
<p>Enter height Z and age, and note features: the tool guides assessment and flags haematological concerns.</p>
<div class="calc" data-calc="tbrscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptom-based care with an explicit written plan.${r(1,2)}</li><li>Physical therapy for hypotonia; orthopaedic review for kyphoscoliosis and hypermobility.</li><li>Educational support; active treatment of autism, anxiety and mood disorder; weight management.</li><li>Prompt haematological advice for suggestive symptoms; counsel on the 50% risk to each child.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug. Percutaneous epiphysiodesis has been described for extreme tall stature.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: often diagnosed late; obesity and psychiatric problems dominate.</li><li>Children: growth, development and spine are the focus.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unexplained bruising or fatigue", "Full blood count and haematology advice"],["Extreme projected adult height", "Discuss epiphysiodesis with orthopaedics"],["Severe anxiety or mood disorder", "Treat actively; it is common"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haematological malignancy, scoliosis with respiratory compromise, seizures, obesity and its consequences.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual growth, spine, development, mental health and weight review, with a low threshold for a blood count.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tall person with intellectual disability and macrocephaly", [F.s("Overgrowth panel or exome sequencing including DNMT3A"), F.a, F.d("DNMT3A pathogenic variant found?"), F.b([["Yes", F.e("Tatton-Brown-Rahman syndrome: symptom care, spine review, haematological vigilance")], ["No", F.e("Sotos, Weaver, Malan syndrome or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming low cancer risk as in Sotos syndrome", "Haematological malignancy missed", "Investigate suggestive symptoms"],["Not considering it in adults", "Diagnosis delayed for decades", "Test unexplained tall stature with disability"],["Ignoring the spine", "Progressive curve", "Orthopaedic review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "DNMT3A.")}
${qa("Intern/MO", "What proportion have kyphoscoliosis?", "About 30 per cent.")}
${qa("Specialist", "How does its cancer risk differ?", "Haematological malignancy has been reported, unlike the low risk in Sotos and Weaver syndromes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Tatton-Brown-Rahman syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK581652/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Tatton-Brown et al. DNMT3A overgrowth syndrome series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5964628" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cardinal features and proportions, diagnosis and inheritance, symptom-based management, epiphysiodesis", "<span class='warn'>Search summary</span>", "GeneReviews/series"],["Cancer risk framing and practical advice, facial gestalt, adult presentation, hypermobility", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tbrscalc"]], "qc")}
` }
]
});
