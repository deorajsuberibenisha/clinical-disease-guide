/* Carpenter syndrome — NEW (batch N-456, 22 Dec 2026). Related: craniosynostosis, congenital-hand-differences, obesity-child, hearing-loss, genetic-counselling, greig-cephalopolysyndactyly, intellectual-disability-adult, dry-eye, ellis-van-creveld-syndrome, scoliosis. Sources (search summaries): MedlinePlus Genetics Carpenter syndrome (most cases from RAB23 variants, a smaller number from MEGF8 as type 2; craniosynostosis almost always present; childhood-onset obesity, umbilical hernia, hearing loss and heart defects, most often a septal opening); University of North Carolina craniofacial resource (surgical correction of craniosynostosis most often initiated between 6 and 12 months; heart surgery shortly after birth for serious defects; diagnosis confirmed genetically under a geneticist familiar with craniofacial syndromes); Cleveland Clinic (treatment goals of correcting skeletal abnormalities and preventing heart complications; shorter lifespan from heart defects; no cure; variable independence in adulthood); NORD; PubMed 17503333. No obesity management plan was found and sources are mostly patient-education material. The combination of multiple-suture craniosynostosis with fused short fingers and preaxial foot polydactyly as the distinction from Apert and Crouzon syndromes, the urgency of raised intracranial pressure and sleep apnoea, corneal exposure, associated hernia and cryptorchidism, variable intellect, and the first-week echocardiogram recalled, marked. Calculator: carpentercalc. */
registerPage({
id: "carpenter-syndrome",
title: "Carpenter syndrome",
subtitle: "Reference sources and a centre resource (via search summary): this is a rare autosomal recessive disorder, most often caused by variants in RAB23 with a smaller number involving MEGF8, described as Carpenter syndrome type 2, and diagnosis is usually confirmed with genetic testing often overseen by a geneticist familiar with craniofacial syndromes; craniosynostosis is almost always present, and other features include obesity that begins in childhood, umbilical hernia, hearing loss and heart defects, the heart defects most often involving an abnormal opening in the septum separating the lower or upper chambers; surgery is the main treatment and mirrors the treatment of craniosynostosis, with surgical correction most often initiated between 6 and 12 months of age, and if serious heart defects such as a hole in the heart are present then heart surgery may also be necessary shortly after birth; treatment goals are described as correcting skeletal abnormalities to improve appearance and reduce disability and preventing complications from heart defects, lifespan can be shorter because of heart defects, there is no cure, some people live independently as adults while others need lifelong medical and social support, and no specific management plan for the obesity was found; the sources are mostly patient-education material. Recalled: the physical combination that identifies this condition is a tower-shaped or asymmetrical skull from multiple-suture craniosynostosis TOGETHER with short fingers that are fused, so the examiner finds brachydactyly with cutaneous syndactyly of the hands and, most characteristically, PREAXIAL polydactyly of the feet with duplicated or broad great toes, and that foot finding is the one that separates it from Apert and Crouzon syndromes, where the skull may look similar but the feet do not carry extra digits; the urgent issues in infancy are the same as in any syndromic craniosynostosis and should be actively sought rather than waited for, namely raised intracranial pressure, which may present only as irritability, vomiting or papilloedema and needs fundoscopy and imaging, and obstructive sleep apnoea from midface hypoplasia, which needs a sleep study because it is the commonest reversible cause of failure to thrive and behavioural difficulty in these children; the corneal exposure from shallow orbits requires lubrication and vigilance; umbilical hernia, cryptorchidism and genu valgum are common and easily managed once looked for; intellectual outcome is VARIABLE, with a substantial proportion having normal intelligence, so early surgery and hearing aids are worth pursuing vigorously rather than assuming a poor outcome; and the heart lesion is usually a septal defect that determines survival, so an echocardiogram belongs in the first week of life.",
age: "Newborns, children and adults", specs: ["surg","paeds","cardio"],
keywords: ["carpenter syndrome","acrocephalopolysyndactyly","rab23","craniosynostosis with fused short fingers","preaxial polydactyly of the feet","obesity beginning in childhood","septal defect determining survival","raised intracranial pressure"],
related: ["craniosynostosis","congenital-hand-differences","obesity-child","hearing-loss","genetic-counselling","greig-cephalopolysyndactyly","intellectual-disability-adult","dry-eye","ellis-van-creveld-syndrome","scoliosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Multiple-suture craniosynostosis with short fused fingers AND preaxial polydactyly of the feet is Carpenter syndrome — the extra great toes are what separate it from Apert and Crouzon syndromes. Seek raised intracranial pressure and obstructive sleep apnoea actively rather than waiting, and get an echocardiogram in the first week, because the septal defect determines survival.${r(1,2)}</p>
<div class="glance">
<div><h4>Skull</h4><p>Fused sutures.</p></div>
<div><h4>Hands</h4><p>Short, webbed.</p></div>
<div><h4>Feet</h4><p>Extra great toe.</p></div>
<div><h4>Heart</h4><p>Septal defect.</p></div>
<div><h4>Sleep</h4><p>Apnoea.</p></div>
<div><h4>Weight</h4><p>Rises in childhood.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, look at the feet of any baby with craniosynostosis and fused short fingers: duplicated or broad great toes point to Carpenter syndrome. Arrange an echocardiogram in the first week, do fundoscopy for raised intracranial pressure at every visit, and request a sleep study — obstructive sleep apnoea is the commonest reversible cause of poor growth and difficult behaviour in these children ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive RAB23 disorder; MEGF8 causes type 2 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>RAB23 is a negative regulator of hedgehog signalling at the cilium; its loss disturbs suture closure, limb patterning and laterality.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No obesity management plan exists and the sources are mainly patient-education material.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Multiple-suture craniosynostosis with a tower-shaped or asymmetrical skull; midface hypoplasia with shallow orbits.</li><li>Brachydactyly with cutaneous syndactyly of the hands; PREAXIAL polydactyly of the feet with duplicated or broad great toes.</li><li>Septal heart defects, childhood-onset obesity, umbilical hernia, cryptorchidism, genu valgum, hearing loss; variable intellectual outcome.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Apert syndrome", "Bony syndactyly of hands; no foot polydactyly; FGFR2"],["Crouzon syndrome", "Craniosynostosis with normal limbs; FGFR2"],["Greig cephalopolysyndactyly syndrome", "Macrocephaly without craniosynostosis; GLI3"],["Pfeiffer syndrome", "Broad thumbs and great toes, no polydactyly; FGFR1/2"],["Bardet-Biedl syndrome", "Postaxial polydactyly, retinal dystrophy, no synostosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECHOCARDIOGRAM in the first week; electrocardiogram.</li><li>Fundoscopy at every visit and skull imaging for raised intracranial pressure; sleep study for obstructive sleep apnoea.</li><li>Hand and foot radiographs; RAB23 and MEGF8 testing; audiometry; growth monitoring.</li></ul>
` },

{ id: "staging", title: "Carpenter syndrome tool", html: `
<p>Note the findings and enter body mass index centile: the tool sets the urgent priorities.</p>
<div class="calc" data-calc="carpentercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cranial vault surgery, most often initiated between 6 and 12 months, to correct the skull and protect the brain.${r(1,2)}</li><li>Cardiac surgery shortly after birth for significant septal defects.</li><li>Treat obstructive sleep apnoea; lubricate the eyes for corneal exposure; repair umbilical hernia and manage cryptorchidism.</li><li>Hearing aids and developmental support, pursued vigorously since a substantial proportion have normal intelligence; weight management from childhood.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters the condition; management is surgical and supportive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: cardiac and intracranial pressure issues dominate.</li><li>Older children: obesity, sleep apnoea and schooling dominate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Irritability and vomiting", "Consider raised intracranial pressure; fundoscopy and imaging"],["Poor growth or difficult behaviour", "Sleep study for obstructive apnoea"],["Assumed poor intellectual outcome", "Outcome is variable; pursue surgery and hearing aids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death from heart disease, raised intracranial pressure with visual loss, corneal exposure, sleep apnoea, obesity-related disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Craniofacial, cardiology, ophthalmology, audiology and growth review on a regular schedule.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with craniosynostosis and short fused fingers", [F.s("Examine the feet; echocardiogram; fundoscopy and skull imaging; RAB23 and MEGF8 testing"), F.a, F.d("Preaxial polydactyly of the feet?"), F.b([["Yes", F.e("Carpenter syndrome: cardiac assessment, cranial surgery planning, sleep and eye care")], ["No", F.e("Apert, Crouzon or Pfeiffer syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not looking at the feet", "Confused with Apert or Crouzon syndrome", "Extra great toes point here"],["Waiting for signs of raised pressure", "Visual loss", "Fundoscopy at every visit"],["Missing sleep apnoea", "Poor growth and behaviour", "Arrange a sleep study"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which limb finding is characteristic?", "Preaxial polydactyly of the feet with short fused fingers.")}
${qa("Intern/MO", "Which gene is commonest?", "RAB23.")}
${qa("Specialist", "When is cranial surgery usually begun?", "Between 6 and 12 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Carpenter syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/carpenter-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Carpenter syndrome: craniofacial surgery resource (via search summary). <a href="https://www.med.unc.edu/surgery/plastic/forpatients/pediatric-plastic-and-craniofacial-surgery/carpenter-syndrome/" target="_blank" rel="noopener">UNC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and type 2, near-universal craniosynostosis, associated features, timing of cranial and cardiac surgery, treatment goals and lifespan, absence of obesity guidance", "<span class='warn'>Search summary</span>", "Patient-education sources"],["Foot polydactyly as the distinction from Apert and Crouzon, urgency of intracranial pressure and sleep apnoea, corneal exposure, variable intellect, first-week echocardiogram", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "carpentercalc"]], "qc")}
` }
]
});
