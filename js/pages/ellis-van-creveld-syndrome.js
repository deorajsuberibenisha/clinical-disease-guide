/* Ellis-van Creveld syndrome — NEW (batch N-455, 22 Dec 2026). Related: congenital-hand-differences, septal-child, natal-teeth, tooth-development-anomalies, cleft-child, jeune-syndrome, short-stature, genetic-counselling, dental-caries, heterotaxy. Sources (search summaries): PMC11770385 case report of common atrium with partial atrioventricular septal defect and hypoplastic left ventricle (death after surgery); Journal of the ASEAN Federation of Endocrine Societies-indexed case report on common atrium in Ellis-van Creveld syndrome (about 40% of all patients with common atrium; about 60% of heart defects being single atrium); Clin Case Rep 2022 case report of atrioventricular septal defect repair with double-orifice mitral valve at 7 years; PMC12301331 (congenital heart disease in roughly half to 60%, contributing to the majority of infant deaths; EVC and EVC2 variants; multidisciplinary management with early diagnosis); a clinical summary site flagged as pending human review (cardiac evaluation at diagnosis, paramount neonatal respiratory management, restrictive lung disease from thoracic narrowness); largest cohort of 32 patients dates from 2011. The delivery-room examination of hands and mouth, the oral findings distinguishing it from other short-rib dysplasias, the better thoracic and renal prognosis than Jeune syndrome, the concentration in consanguineous and isolated communities, and the two practical actions recalled, marked. Calculator: evccalc. */
registerPage({
id: "ellis-van-creveld-syndrome",
title: "Ellis-van Creveld syndrome",
subtitle: "Case reports and reviews (via search summary): this is a rare autosomal recessive condition linked to variants in the EVC or EVC2 genes; congenital heart disease occurs in roughly half to 60% of patients and common atrium is the most frequent lesion, with one case report putting the common atrium share at about 40% of all patients and another saying about 60% of the heart defects are single atrium, and common atrium is described as an uncommon cardiac malformation that is nevertheless commonly found in these patients; a common atrium with an atrioventricular septal defect occurs frequently, congenital heart defects are reported to contribute to the majority of deaths in affected infants, management is described as multidisciplinary with early diagnosis important, and no published surgical algorithm for common atrium in this syndrome was found; a 2022 case report describes repair of an atrioventricular septal defect with a double-orifice mitral valve in a 7-year-old girl, and another report describes a patient with common atrium, partial atrioventricular septal defect and a hypoplastic left ventricle who died after surgical treatment; one clinical summary site, flagged as pending human review, states that cardiac evaluation should happen at diagnosis, that respiratory management is paramount in the neonatal period and that restrictive lung disease arises from thoracic narrowness; most sources are single case reports or small series and the largest cohort of 32 patients dates from 2011. Recalled: the diagnosis is made in the delivery room by looking at the hands and the mouth together — there is POSTAXIAL polydactyly of the hands, almost always bilateral and affecting the little finger side, with short limbs that shorten progressively towards the hands and feet, narrow chest with short ribs, and dysplastic nails; and in the mouth there are multiple accessory frenula obliterating the labial sulcus so the lip cannot be lifted freely, notching of the alveolar ridge, natal teeth, conical or missing teeth and enamel defects, which is the combination that distinguishes it from other short-rib dysplasias; the narrow chest causes respiratory distress in the newborn as in Jeune syndrome, but unlike Jeune the chest usually improves substantially and the kidneys are typically SPARED, so the prognosis for those who survive infancy is much better and the main determinant of survival is the heart; the group in which this syndrome is concentrated is consanguineous and isolated communities, classically the Old Order Amish, so a family history of cousin marriage or an isolated valley population raises the prior probability sharply; and the two practical actions that change outcome are an echocardiogram in every case looking specifically for a common atrium with an atrioventricular septal defect, and careful dental and oral surgical care from infancy, since the oral anomalies affect feeding and later speech.",
age: "Newborns, children and adults", specs: ["cardio","paeds","dental"],
keywords: ["ellis-van creveld syndrome","chondroectodermal dysplasia","evc evc2","postaxial polydactyly with short limbs","accessory frenula with notched alveolar ridge","common atrium","natal teeth with dysplastic nails","consanguinity"],
related: ["congenital-hand-differences","septal-child","natal-teeth","tooth-development-anomalies","cleft-child","jeune-syndrome","short-stature","genetic-counselling","dental-caries","heterotaxy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Postaxial polydactyly with short limbs, a narrow chest and dysplastic nails, PLUS multiple accessory frenula and a notched alveolar ridge in the mouth, is Ellis-van Creveld syndrome. Heart disease affects about half to 60%, usually a common atrium with an atrioventricular septal defect, and it determines survival — unlike Jeune syndrome the chest improves and the kidneys are usually spared.${r(1,2)}</p>
<div class="glance">
<div><h4>Hands</h4><p>Extra little finger.</p></div>
<div><h4>Mouth</h4><p>Frenula, notches.</p></div>
<div><h4>Nails</h4><p>Dysplastic.</p></div>
<div><h4>Heart</h4><p>Common atrium.</p></div>
<div><h4>Kidneys</h4><p>Usually spared.</p></div>
<div><h4>Family</h4><p>Often related.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, examine the hands and then lift the lip: postaxial polydactyly with accessory frenula and a notched alveolar ridge make this diagnosis without a test. Arrange an echocardiogram in every case, looking specifically for a common atrium with an atrioventricular septal defect, because the heart determines survival. Ask about cousin marriage, which raises the likelihood sharply ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive chondroectodermal dysplasia from EVC or EVC2 variants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>EVC and EVC2 act in hedgehog signalling at the ciliary base; their loss affects cartilage growth, ectodermal structures, tooth development and cardiac septation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported frequencies of common atrium vary and no surgical algorithm exists.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bilateral postaxial polydactyly of the hands, short limbs shortening towards the extremities, narrow chest with short ribs, dysplastic nails, sparse hair.</li><li>Multiple accessory frenula obliterating the labial sulcus, notched alveolar ridge, natal teeth, conical or missing teeth, enamel defects.</li><li>Congenital heart disease in about half to 60%, most often common atrium with an atrioventricular septal defect; neonatal respiratory distress from thoracic narrowness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Jeune syndrome", "Kidney and liver disease; no oral or nail findings"],["Weyers acrofacial dysostosis", "Allelic but dominant and milder"],["Short-rib polydactyly syndromes", "Usually lethal"],["Oral-facial-digital syndrome", "X-linked; lobulated tongue; renal cysts"],["McKusick-Kaufman syndrome", "Hydrometrocolpos with postaxial polydactyly"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECHOCARDIOGRAM in every case, looking for common atrium and atrioventricular septal defect.</li><li>Skeletal survey for short ribs, short limbs and pelvic changes; chest radiograph and oxygen saturation in the newborn.</li><li>EVC and EVC2 testing; dental and oral assessment; renal function, usually normal.</li></ul>
` },

{ id: "staging", title: "Ellis-van Creveld tool", html: `
<p>Note the features present: the tool confirms the pattern and sets the cardiac and oral priorities.</p>
<div class="calc" data-calc="evccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Neonatal respiratory support; the chest usually improves substantially with growth.${r(1,2)}</li><li>Cardiac assessment at diagnosis with surgical referral; heart disease contributes to most infant deaths.</li><li>Dental and oral surgical care from infancy for feeding and later speech.</li><li>Hand surgery for polydactyly; orthopaedic care for limb and knee deformity; genetic counselling about recessive recurrence.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters the skeletal or ectodermal disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: respiratory management is the immediate priority.</li><li>Consanguineous families: counsel about a one in four recurrence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Respiratory distress at birth", "Support; the chest improves unlike Jeune syndrome"],["Cyanosis or failure to thrive", "Echocardiogram for common atrium"],["Feeding difficulty", "Oral anomalies; dental and surgical review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death from heart disease in infancy, respiratory failure, dental loss and feeding difficulty, knee and limb deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cardiology review as indicated; annual dental, orthopaedic and growth review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with postaxial polydactyly and short limbs", [F.s("Examine the mouth for frenula and alveolar notching; echocardiogram; skeletal survey; EVC and EVC2 testing"), F.a, F.d("Oral anomalies with dysplastic nails?"), F.b([["Yes", F.e("Ellis-van Creveld syndrome: cardiac assessment, respiratory support, dental care")], ["No", F.e("Jeune syndrome or another short-rib dysplasia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not looking in the mouth", "Diagnosis confused with Jeune syndrome", "Lift the lip"],["Omitting the echocardiogram", "The main cause of infant death missed", "Echo every case"],["Expecting kidney disease", "Unnecessary worry", "The kidneys are usually spared here"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is the polydactyly?", "Postaxial, on the little finger side.")}
${qa("Intern/MO", "Which cardiac lesion is most frequent?", "Common atrium, often with an atrioventricular septal defect.")}
${qa("Specialist", "How does it differ from Jeune syndrome?", "Oral and nail findings, and the kidneys are usually spared.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Common atrium with partial atrioventricular septal defect in Ellis-van Creveld syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11770385/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Ellis-van Creveld syndrome and congenital heart defects (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12301331" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and inheritance, frequency of heart disease and common atrium, contribution to infant mortality, absence of surgical algorithms, weak evidence base", "<span class='warn'>Search summary</span>", "Case reports/reviews"],["Delivery-room examination of hands and mouth, oral findings distinguishing it from Jeune syndrome, better thoracic and renal outlook, consanguinity, practical actions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "evccalc"]], "qc")}
` }
]
});
