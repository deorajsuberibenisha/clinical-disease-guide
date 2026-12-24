/* TORCH screen and congenital infection testing — NEW (batch N-358, 22 Dec 2026). Related: cytomegalovirus, toxoplasmosis, rubella, syphilis, syphilis-serology, zika, chickenpox-child, neonatal-thrombocytopenia, newborn-hearing-screening, prenatal-screening. Sources (search summaries): SCORTCH — Stop, think SCORTCH: rethinking the traditional TORCH screen in an era of re-emerging syphilis (Arch Dis Child 2020; UCL manuscript — serology-focused, omits direct infant testing and syphilis); PathWest Neonatal congenital infection screening V11 and TORCH neonates guidance (untargeted TORCH low utility, no longer provided; confirm maternal serology first; avidity); WA CAHS Microbiological diagnostic testing for viral infections in neonates (urine CMV PCR; HSV serology not useful; amniotic CMV PCR > 21 weeks and > 6 weeks after infection); Leiden thesis (neonatal PCR < 21 days defines congenital); Melbourne systematic review of maternal TORCH serology. IgM/IgG limits, clinical clues, rubella immunity recalled, marked. Calculator: torchcalc. */
registerPage({
id: "torch-screen-interpretation",
title: "TORCH screen and congenital infection testing",
subtitle: "Untargeted \"TORCH screen\" serology has very low yield, and some labs no longer offer it (via search summary). Test for specific suspected infections instead. Test the baby directly: Urine or saliva CMV PCR within 21 days (later testing cannot separate congenital from postnatal infection); Syphilis serology paired with the mother's; HSV PCR swabs and blood (serology is not useful); Check maternal serology first. Avidity: low avidity means recent infection. Recalled: Neonatal IgM is insensitive; IgG may be maternal; Toxoplasma: specialist serology and treatment; Look for: IUGR, microcephaly, hepatosplenomegaly, petechiae, cataract, chorioretinitis, hearing loss, intracranial calcification; Rubella: check maternal immunity before pregnancy;",
age: "Pregnancy and neonates", specs: ["neo","id","obg"],
keywords: ["TORCH screen","congenital infection","congenital CMV","urine CMV PCR 21 days","congenital toxoplasmosis","congenital syphilis","neonatal HSV","IgG avidity","rubella immunity","microcephaly","intrauterine growth restriction","chorioretinitis"],
related: ["cytomegalovirus","toxoplasmosis","rubella","syphilis","syphilis-serology","zika","chickenpox-child","neonatal-thrombocytopenia","newborn-hearing-screening","prenatal-screening"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Don't send a blanket "TORCH screen": decide which infection fits the clinical picture (microcephaly, growth restriction, rash or petechiae, hepatosplenomegaly, cataract, chorioretinitis, failed hearing screen, intracranial calcification), check the mother's serology and history first, and test the baby directly — urine or saliva CMV PCR within the first 21 days, paired mother–baby syphilis serology, HSV PCR swabs and blood — because neonatal IgM is insensitive and IgG may simply be maternal.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Avoid</h4><p>Blanket screen.</p></div>
<div><h4>CMV</h4><p>Urine PCR &lt;21 d.</p></div>
<div><h4>Syphilis</h4><p>Paired serology.</p></div>
<div><h4>HSV</h4><p>PCR, not serology.</p></div>
<div><h4>Mother</h4><p>Check first.</p></div>
<div><h4>Avidity</h4><p>Low = recent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, antenatal syphilis screening is routine; CMV PCR may need referral to the Royal Centre for Disease Control or abroad — collect urine early and store appropriately ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CMV is the commonest congenital infection (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transplacental infection; timing determines severity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Universal vs targeted CMV screening.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Many infected babies are asymptomatic at birth.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Genetic microcephaly, metabolic disease, Zika.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Targeted PCR; maternal booking bloods; eye exam, cranial ultrasound, hearing test.</li></ul>
` },

{ id: "staging", title: "Congenital infection tool", html: `
<p>Enter features: the tool suggests targeted tests.</p>
<div class="calc" data-calc="torchcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Specific treatment (valganciclovir for symptomatic CMV, benzylpenicillin for syphilis, aciclovir for HSV).${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("benzylpenicillin")} for congenital syphilis; ${dr("aciclovir")} for neonatal HSV.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnant women with rash illness: urgent targeted serology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Failed hearing screen at 3 weeks", "Dried blood spot CMV PCR (retrospective)"],["Maternal syphilis inadequately treated", "Evaluate and treat baby"],["Vesicles in neonate", "Empirical aciclovir"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hearing loss, neurodevelopmental impairment, vision loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Audiology and development.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected congenital infection", [F.s("Features + maternal serology"), F.a, F.d("Baby < 21 days?"), F.b([["Yes", F.e("Urine/saliva CMV PCR + targeted tests")], ["No", F.e("Dried blood spot CMV PCR; specialist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blanket TORCH IgG/IgM", "Uninterpretable", "Targeted tests"],["CMV test after 21 days", "Can't confirm congenital", "Test early"],["HSV serology", "Useless", "PCR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest congenital infection?", "CMV.")}
${qa("Intern/MO", "CMV test in neonate?", "Urine/saliva PCR < 21 days.")}
${qa("Specialist", "Low avidity IgG?", "Recent infection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stop, think SCORTCH (via search summary). <a href="https://read.qxmd.com/read/32586930/stop-think-scortch-rethinking-the-traditional-torch-screen-in-an-era-of-re-emerging-syphilis" target="_blank" rel="noopener">ADC</a></li>
<li id="ref-2">PathWest neonatal congenital infection screening (via search summary). <a href="https://pathwest.health.wa.gov.au/~/media/PathWest/Documents/Health-Professionals/Neonatal-Congenital-Infection-Screening-V11.pdf" target="_blank" rel="noopener">PathWest</a></li>
<li id="ref-3">CAHS neonatal viral testing (via search summary). <a href="https://www.cahs.health.wa.gov.au/~/media/HSPs/CAHS/Documents/Health-Professionals/Neonatology-guidelines/Microbiological-Diagnostic-Testing-for-Viral-Infections-in-Neonates.pdf" target="_blank" rel="noopener">CAHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Targeted testing", "<span class='warn'>Search summary</span>", "SCORTCH/PathWest"],["Clinical clues", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "torchcalc"]], "qc")}
` }
]
});
