/* Mulibrey nanism — NEW (batch N-445, 22 Dec 2026). Related: constrictive-pericarditis, pericardial-effusion, wilms-tumour, short-stature, dilated-cardiomyopathy, genetic-counselling, primary-immunodeficiency, devdelay-child, intellectual-disability-adult, cornelia-de-lange-syndrome. Sources (search summaries): NORD mulibrey nanism (extremely rare disorder with severe progressive growth delays and multi-organ abnormalities from TRIM37 variants, prenatal onset of growth problems, modest long-term benefit from growth hormone, pericardial fibrotic thickening as a common complication strongly affecting prognosis, pericardiectomy in symptomatic patients, surveillance for Wilms tumour in all and ovarian tumours in females, standard cancer treatment); PubMed 29731032 and a Japanese case series (early diagnosis and total pericardiectomy before adherence for better prognosis; growth hormone stopped when a Wilms tumour was diagnosed); Front Immunol 2023 10.3389/fimmu.2023.1303251 and PMC10728670 (progressive lymphopenia and hypogammaglobulinaemia with immunoglobulin replacement and prophylaxis; congestive heart failure as a cardinal feature). The meaning of the acronym, the way constrictive pericarditis presents as hepatomegaly and ascites rather than chest pain and is misattributed, the characteristic fundal dots and other features, premature ovarian insufficiency, and the practical surveillance and treatment plan recalled, marked. Calculator: mulibreycalc. */
registerPage({
id: "mulibrey-nanism",
title: "Mulibrey nanism",
subtitle: "Reviews and case reports (via search summary): this is an extremely rare genetic disorder characterised by severe progressive growth delays and abnormalities in multiple organs, stemming from TRIM37 variants, with growth problems typically beginning before birth, and growth hormone helping in the short term while its effectiveness on long-term growth is modest; fibrotic thickening of the pericardium is a common complication that strongly affects prognosis, constrictive pericarditis may be treated with surgery in symptomatic patients, and one case series suggests that early diagnosis and total pericardiectomy before adherence of the pericardium might provide clinical benefit and better prognosis; surveillance is recommended for all patients, with females monitored closely for ovarian tumours and all patients monitored for Wilms tumour, cancer treated by standard practice with chemotherapy, surgery and multi-specialty care, and in one case report a child's growth hormone therapy was stopped when a Wilms tumour of the left kidney was diagnosed a few months after it started; a 2023 case report describes progressive lymphopenia and hypogammaglobulinaemia leading to immunoglobulin replacement and infection prophylaxis, its authors noting that congestive heart failure is a cardinal feature occurring in a significant proportion of patients and influencing prognosis. Recalled: the name is an acronym of the organs involved — MUscle, LIver, BRain and EYe — and the reason the condition is so often missed is that the child simply looks like a very small, otherwise well proportioned child with a triangular face, a high forehead and a scaphocephalic skull, and the lethal problem is hidden in the chest; the constrictive pericarditis does not present as chest pain but as slowly progressive hepatomegaly, ascites, peripheral oedema and raised jugular venous pressure in a small child, which is repeatedly attributed to liver disease, nephrotic syndrome or malnutrition, so the single most useful act is to examine the neck veins and arrange echocardiography in any child with this growth pattern and unexplained hepatomegaly or ascites; other features are yellowish dots in the ocular fundus, which are characteristic and easily seen, cutaneous naevi flammei, a squeaky high-pitched voice, hepatomegaly from the cardiac cause, and in women premature ovarian insufficiency with infertility; the practical plan is early echocardiography with a low threshold for referral for total pericardiectomy before the pericardium becomes adherent, renal ultrasound surveillance for Wilms tumour through childhood, ovarian surveillance in females, and caution with growth hormone, which gives only modest long-term benefit and has been stopped where tumours appeared.",
age: "Newborns, children and adults", specs: ["paeds","cardio"],
keywords: ["mulibrey nanism","trim37","constrictive pericarditis in a small child","severe prenatal growth restriction","yellow dots in the fundus","wilms tumour surveillance","triangular face with high forehead","raised jugular venous pressure child"],
related: ["constrictive-pericarditis","pericardial-effusion","wilms-tumour","short-stature","dilated-cardiomyopathy","genetic-counselling","primary-immunodeficiency","devdelay-child","intellectual-disability-adult","cornelia-de-lange-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A very small, well-proportioned child with a triangular face and high forehead who has hepatomegaly, ascites or oedema is not malnourished or nephrotic — examine the neck veins and echocardiogram, because constrictive pericarditis is the hidden and lethal feature of mulibrey nanism; total pericardiectomy before the pericardium becomes adherent changes the prognosis, and Wilms tumour surveillance is needed throughout childhood.${r(1,2)}</p>
<div class="glance">
<div><h4>Small</h4><p>From before birth.</p></div>
<div><h4>Face</h4><p>Triangular.</p></div>
<div><h4>Hidden</h4><p>Pericardium.</p></div>
<div><h4>Look</h4><p>Neck veins.</p></div>
<div><h4>Fundus</h4><p>Yellow dots.</p></div>
<div><h4>Screen</h4><p>Wilms tumour.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a small child with hepatomegaly and ascites is easily labelled as having liver disease or malnutrition. Raised jugular venous pressure with a quiet heart and hepatomegaly in a very small child should prompt an echocardiogram for constrictive pericarditis. Look in the fundus: yellowish dots are characteristic and cost nothing to find. Arrange renal ultrasound surveillance ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Extremely rare autosomal recessive disorder; the name stands for muscle, liver, brain and eye ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of TRIM37, a peroxisomal and nuclear ubiquitin ligase, disturbs growth regulation and promotes pericardial fibrosis and tumour formation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of pericardiectomy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe prenatal-onset growth restriction with normal proportions; triangular face, high forehead, scaphocephaly.</li><li>Constrictive pericarditis presenting as hepatomegaly, ascites, oedema and raised jugular venous pressure.</li><li>Yellow dots in the fundus; naevi flammei; high-pitched voice; premature ovarian insufficiency in women.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Silver-Russell syndrome", "Asymmetry, feeding difficulty; no pericardial disease"],["Tuberculous constrictive pericarditis", "Acquired; exposure history and imaging"],["Chronic liver disease", "Liver synthetic failure; normal neck veins"],["Nephrotic syndrome", "Proteinuria, low albumin"],["Cornelia de Lange syndrome", "Synophrys, limb defects, different facies"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echocardiography for pericardial thickening and constrictive physiology; examine jugular venous pressure.</li><li>TRIM37 sequencing; fundal examination.</li><li>Renal ultrasound surveillance for Wilms tumour; pelvic imaging in females; immunoglobulins if recurrent infection.</li></ul>
` },

{ id: "staging", title: "Mulibrey nanism tool", html: `
<p>Enter age, height centile and signs: the tool guides cardiac assessment and surveillance.</p>
<div class="calc" data-calc="mulibreycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early referral for total pericardiectomy where constriction is present, before the pericardium becomes adherent.${r(1,2)}</li><li>Heart failure management meanwhile.</li><li>Renal ultrasound surveillance for Wilms tumour through childhood; ovarian surveillance in females.</li><li>Cautious use of growth hormone, with only modest long-term benefit and reports of discontinuation when tumours appeared.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivig")} replacement has been used where progressive lymphopenia and hypogammaglobulinaemia develop.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: premature ovarian insufficiency and infertility; ovarian tumour surveillance.</li><li>Children on growth hormone: monitor for tumours and review the indication.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ascites attributed to liver disease", "Examine the neck veins and echocardiogram"],["Recurrent infection", "Check immunoglobulins and lymphocyte counts"],["Tumour found on growth hormone", "Stop the hormone and treat the tumour"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Constrictive heart failure, Wilms and ovarian tumours, infertility, infection, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly echocardiography and growth review; renal ultrasound surveillance as advised.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Very small child with hepatomegaly or ascites", [F.s("Examine jugular venous pressure; echocardiography; fundal examination"), F.a, F.d("Pericardial thickening with constrictive physiology?"), F.b([["Yes", F.e("Mulibrey nanism: TRIM37 testing, early pericardiectomy, tumour surveillance")], ["No", F.e("Liver, renal and nutritional causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it malnutrition or liver disease", "Fatal constriction missed", "Examine neck veins and echocardiogram"],["Delaying pericardiectomy", "Pericardium becomes adherent", "Refer early"],["No tumour surveillance", "Wilms tumour found late", "Renal ultrasound through childhood"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does the name stand for?", "Muscle, liver, brain and eye.")}
${qa("Intern/MO", "How does the cardiac disease present?", "Hepatomegaly, ascites and raised jugular venous pressure, not chest pain.")}
${qa("Specialist", "Which tumour needs surveillance?", "Wilms tumour, and ovarian tumours in females.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NORD. Mulibrey nanism (via search summary). <a href="https://rarediseases.org/rare-diseases/mulibrey-nanism/" target="_blank" rel="noopener">NORD</a></li>
<li id="ref-2">Mulibrey nanism and immunological complications (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10728670/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics and growth, pericardial disease and pericardiectomy, tumour surveillance, immune findings", "<span class='warn'>Search summary</span>", "NORD/case reports"],["Acronym, presentation of constriction and its misattribution, fundal dots, ovarian insufficiency", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mulibreycalc"]], "qc")}
` }
]
});
