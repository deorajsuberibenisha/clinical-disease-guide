/* Fraser syndrome — NEW (batch N-456, 22 Dec 2026). Related: meckel-gruber-syndrome, neural-tube-defects, antenatal-care, stillbirth, difficult-airway, tracheostomy-care, ckd-child, genetic-counselling, hearing-loss, congenital-hand-differences. Sources (search summaries): MedlinePlus Genetics Fraser syndrome (FRAS1, FREM2 or GRIP1 variants; FRAS1 about half of cases; autosomal recessive; eye abnormalities typically leading to visual impairment or loss; incidence about 1 in 200,000 newborns); van Haelst et al. 59-case study (airway tract and urinary tract anomalies added as major criteria, intellectual disability and clefting removed; three major, or two major and two minor, or one major and three minor criteria required); NORD and PMC5394498 (diagnosis on clinical examination, usually by ultrasound at about 18 weeks with genetic confirmation; prognosis dependent on severity of cerebral, pulmonary, laryngeal and renal malformations; 25% sibling recurrence). The cryptophthalmos appearance with the temporal tongue of hair, laryngeal atresia with renal agenesis as the lethal combination, the antenatal sonographic pattern of echogenic lungs with a dilated trachea, the implications for delivery planning, and the expectation of normal development now that intellectual disability has been removed from the criteria recalled, marked. Calculator: frasercalc. */
registerPage({
id: "fraser-syndrome",
title: "Fraser syndrome",
subtitle: "Reference sources and a case series (via search summary): variants in FRAS1, FREM2 or GRIP1 cause the condition, FRAS1 being the most common cause and accounting for about half of cases, inheritance is autosomal recessive and the recurrence risk among siblings is 25%, which is why prenatal diagnosis matters for counselling; the original diagnostic criteria were proposed in 1986 and later revised, and van Haelst and colleagues, in a 59-case study, added airway tract and urinary tract anomalies as major criteria while removing intellectual disability and clefting, the revised scheme requiring three major criteria, or two major and two minor, or one major and three minor, for diagnosis; the diagnosis can be made on clinical examination and is usually made by ultrasound at about 18 weeks of gestation with genetic testing used to confirm it; prognosis depends on the severity and treatment plans, and treatment and prognosis usually have to deal with the severity of cerebral, pulmonary, laryngeal and renal malformations, with parents counselled about the poor prognosis in prenatal cases; vision loss is common since the eye abnormalities typically lead to impairment or loss of vision, and the incidence is estimated at 1 in 200,000 newborns. Recalled: the appearance that names the condition is CRYPTOPHTHALMOS, in which the eyelids fail to separate so skin runs continuously from forehead to cheek over a malformed globe, often with a tongue of hair growing from the temple towards the eyebrow, and alongside it there is cutaneous SYNDACTYLY of fingers and toes and ambiguous or malformed genitalia, which together make the diagnosis at the bedside; the thing that kills, and the reason prenatal recognition matters so much, is LARYNGEAL ATRESIA or stenosis combined with renal agenesis — the airway obstruction means the baby cannot be ventilated at birth unless the obstruction is anticipated, so delivery should be planned where an ex utero intrapartum treatment approach or immediate tracheostomy is possible, and bilateral renal agenesis makes survival impossible whatever is done to the airway; on antenatal ultrasound the clues before the eyes can be assessed are echogenic enlarged lungs with a dilated fluid-filled trachea below an obstructed larynx, absent or abnormal kidneys and oligohydramnios, and recognising that pattern changes the whole delivery plan; for survivors, the work is ophthalmic assessment that is usually about salvaging any vision and preventing corneal exposure rather than restoring sight, syndactyly release, urogenital surgery and, since intellectual disability was REMOVED from the criteria, an expectation of normal development that should be supported rather than assumed away.",
age: "Fetuses, newborns and children", specs: ["obg","eye","paeds"],
keywords: ["fraser syndrome","cryptophthalmos","skin covering the eye","cutaneous syndactyly with ambiguous genitalia","laryngeal atresia","renal agenesis","echogenic lungs with dilated trachea","fras1"],
related: ["meckel-gruber-syndrome","neural-tube-defects","antenatal-care","stillbirth","difficult-airway","tracheostomy-care","ckd-child","genetic-counselling","hearing-loss","congenital-hand-differences"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Skin running continuously from forehead to cheek over a malformed eye — cryptophthalmos — with cutaneous syndactyly and malformed genitalia is Fraser syndrome. What kills is LARYNGEAL ATRESIA with renal agenesis: the baby cannot be ventilated unless the obstruction is anticipated, so antenatal recognition changes the whole delivery plan. Intellectual disability has been removed from the criteria.${r(1,2)}</p>
<div class="glance">
<div><h4>Eyes</h4><p>Covered by skin.</p></div>
<div><h4>Hands</h4><p>Webbed.</p></div>
<div><h4>Larynx</h4><p>May be closed.</p></div>
<div><h4>Kidneys</h4><p>May be absent.</p></div>
<div><h4>Scan</h4><p>Bright lungs.</p></div>
<div><h4>Mind</h4><p>Often normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the antenatal clue before the eyes can be seen is echogenic enlarged lungs with a dilated fluid-filled trachea, absent kidneys and oligohydramnios. If that is found, plan delivery where immediate tracheostomy is possible, because the airway cannot be secured from above. Where both kidneys are absent, explain that survival is not possible whatever is done ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive FRAS1, FREM2 or GRIP1 disorder; about 1 in 200,000 births ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The FRAS-FREM complex anchors the epidermal basement membrane; its loss causes epithelial adhesion failure in eyelid, digit, larynx and kidney development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Criteria were revised, removing intellectual disability and clefting.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cryptophthalmos with continuous skin from forehead to cheek over a malformed globe; a tongue of hair from the temple towards the eyebrow.</li><li>Cutaneous syndactyly of fingers and toes; ambiguous or malformed genitalia; ear anomalies with hearing loss.</li><li>Laryngeal atresia or stenosis; renal agenesis or dysplasia; antenatal echogenic enlarged lungs with a dilated trachea and oligohydramnios.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Meckel-Gruber syndrome", "Encephalocele with cystic kidneys and polydactyly"],["Congenital high airway obstruction sequence", "Airway obstruction without eye or digit anomalies"],["Ablepharon-macrostomia syndrome", "Absent eyelids with wide mouth; TWIST2"],["Bilateral renal agenesis (Potter sequence)", "No eye or limb findings"],["Amniotic band sequence", "Asymmetric constriction rings"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Detailed ultrasound from about 18 weeks for lungs, trachea, kidneys, amniotic fluid, eyes and digits.</li><li>FRAS1, FREM2 and GRIP1 testing, with tissue stored for future prenatal diagnosis.</li><li>Laryngoscopy and airway imaging at birth; renal function and ultrasound; audiometry; ophthalmic assessment.</li></ul>
` },

{ id: "staging", title: "Fraser syndrome tool", html: `
<p>Note the criteria met and the findings: the tool counts the criteria and sets the delivery and airway plan.</p>
<div class="calc" data-calc="frasercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Plan delivery where immediate tracheostomy or an ex utero intrapartum approach is possible if laryngeal obstruction is suspected.${r(1,2)}</li><li>Honest counselling where bilateral renal agenesis is present: survival is not possible.</li><li>Ophthalmic assessment aimed at salvaging vision and preventing corneal exposure; syndactyly release; urogenital surgery.</li><li>Hearing aids and developmental support, expecting normal cognition; genetic counselling about a 25% sibling recurrence.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters the condition; management is surgical and supportive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Fetuses with the airway-lung pattern: the delivery plan is the intervention that matters.</li><li>Survivors: vision, hearing and genital surgery dominate later care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unexpected failure to ventilate at birth", "Suspect laryngeal atresia; immediate surgical airway"],["Bilateral renal agenesis", "Counsel honestly; airway rescue does not help"],["Assumed intellectual disability", "It was removed from the criteria"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neonatal death from airway obstruction or renal agenesis, blindness, corneal exposure, hearing loss, genital and urinary complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmic, audiological, renal and surgical review through childhood; genetic counselling before the next pregnancy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fetus with echogenic lungs and absent kidneys", [F.s("Detailed ultrasound of eyes, digits, trachea and kidneys; genetic testing"), F.a, F.d("Cryptophthalmos or syndactyly with airway and renal anomalies?"), F.b([["Yes", F.e("Fraser syndrome: plan delivery for airway rescue; counsel honestly if kidneys are absent")], ["No", F.e("Congenital high airway obstruction or Potter sequence")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not anticipating the airway", "The baby cannot be ventilated", "Plan delivery for immediate tracheostomy"],["Missing the antenatal lung pattern", "No chance to plan", "Look for bright lungs with a dilated trachea"],["Writing off cognition", "Support withheld", "Expect normal development"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is cryptophthalmos?", "Failure of eyelid separation, with skin covering the eye.")}
${qa("Intern/MO", "Which two anomalies are lethal?", "Laryngeal atresia and bilateral renal agenesis.")}
${qa("Specialist", "What is the sibling recurrence risk?", "About 25 per cent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Fraser syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/fraser-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Fraser syndrome: clinical series and criteria (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5394498" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and inheritance, revised criteria and their thresholds, timing of ultrasound diagnosis, determinants of prognosis, incidence", "<span class='warn'>Search summary</span>", "MedlinePlus/case series"],["Cryptophthalmos appearance, lethal airway and renal combination, antenatal sonographic pattern, delivery planning, expectation of normal cognition", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "frasercalc"]], "qc")}
` }
]
});
