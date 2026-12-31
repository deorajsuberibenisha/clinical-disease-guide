/* Congenital cytomegalovirus (cCMV) infection in the newborn — NEW (batch N-368, 22 Dec 2026). Related: cytomegalovirus, torch-screen-interpretation, hearing-loss, microcephaly-macrocephaly, neonatal-thrombocytopenia, neonatal-cholestasis, neonatal-rashes, fetal-growth-restriction, neonatal-anaemia, congenital-syphilis. Sources (search summaries): Canadian Paediatric Society practice point — update on congenital CMV (diagnosis before 21 days; negative blood/DBS PCR does not exclude); Lancet Regional Health Europe 2024;40:100892 consensus (prenatal, neonatal, postnatal management); Kimberlin NEJM 2015 (6 months vs 6 weeks valganciclovir); St Louis Children's guideline (valganciclovir 16 mg/kg BID × 6 months). Epidemiology, signs, monitoring recalled, marked. Calculator: ccmvcalc. */
registerPage({
id: "congenital-cmv",
title: "Congenital cytomegalovirus (cCMV) infection in the newborn",
subtitle: "Diagnosis needs virus found in urine or saliva in the first 21 days of life; later positives may be postnatal; a negative blood or dried-blood-spot PCR does not exclude cCMV (CPS practice point, via search summary). Valganciclovir for 6 months in moderate–severe symptomatic disease gave modest long-term hearing and developmental benefit over 6 weeks (Kimberlin trial); isolated hearing loss treatment is uncertain (2024 Lancet Reg Health Europe consensus; via search summary). Recalled: commonest congenital infection and leading non-genetic cause of sensorineural hearing loss; Most babies look normal; Signs: small for dates, microcephaly, petechiae, jaundice, hepatosplenomegaly, chorioretinitis; Start treatment within the first month; Valganciclovir 16 mg/kg twice daily; Monitor neutrophils; Hearing checks to school age;",
age: "Newborns and infants", specs: ["neo","paeds","id"],
keywords: ["congenital CMV","cCMV","cytomegalovirus newborn","CMV hearing loss","valganciclovir newborn","urine CMV PCR","saliva CMV","failed newborn hearing screen CMV","microcephaly CMV","periventricular calcification","blueberry muffin rash"],
related: ["cytomegalovirus","torch-screen-interpretation","hearing-loss","microcephaly-macrocephaly","neonatal-thrombocytopenia","neonatal-cholestasis","neonatal-rashes","fetal-growth-restriction","neonatal-anaemia","congenital-syphilis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Congenital CMV is the commonest infection passed from mother to baby and a major cause of permanent hearing loss; most affected newborns look well, so test urine or saliva by PCR within the first 21 days in any baby who fails the newborn hearing screen, is small for dates, has microcephaly, petechiae, jaundice with a big liver or spleen, or abnormal brain scan — and babies with moderate or severe symptomatic disease should start oral valganciclovir within the first month for 6 months with blood count monitoring and long-term hearing follow-up.${r(1,2)}</p>
<div class="glance">
<div><h4>Test</h4><p>Urine/saliva PCR.</p></div>
<div><h4>Window</h4><p>Before 21 days.</p></div>
<div><h4>Clue</h4><p>Failed hearing screen.</p></div>
<div><h4>Treat</h4><p>Valganciclovir 6 mo.</p></div>
<div><h4>Watch</h4><p>Neutrophils.</p></div>
<div><h4>Follow</h4><p>Hearing to age 6.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CMV PCR is available only at the national referral hospital; if a baby fails the hearing screen, collect urine early (before day 21) and send it with the request, and refer symptomatic babies to the JDWNRH paediatric team ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects about 0.5–1% of live births; about 10% are symptomatic at birth (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Maternal primary infection, reactivation or reinfection crosses the placenta; first-trimester infection causes the most damage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment of isolated hearing loss or mild disease is uncertain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Small for gestational age, microcephaly, petechiae/purpura, jaundice, hepatosplenomegaly.</li><li>Chorioretinitis, seizures, sensorineural hearing loss (may be late or progressive).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Toxoplasmosis, rubella, syphilis, HSV, Zika, genetic microcephaly.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine or saliva CMV PCR before day 21 (confirm a saliva positive with urine).</li><li>If positive: FBC, LFT, cranial ultrasound (calcification, ventriculomegaly), eye exam, diagnostic hearing test (ABR); blood CMV viral load.</li><li>Dried blood spot from newborn screening card for late diagnosis (positive confirms; negative does not exclude).</li></ul>
` },

{ id: "staging", title: "cCMV tool", html: `
<p>Enter findings: the tool suggests testing and treatment.</p>
<div class="calc" data-calc="ccmvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Moderate–severe symptomatic (CNS involvement, multiple signs, hearing loss with other signs): valganciclovir 16 mg/kg orally twice daily for 6 months, start before 1 month of age.${r(1,2)}</li><li>Asymptomatic or mild: no routine treatment; follow-up.</li><li>Neutrophil count weekly for 6 weeks, then monthly; LFT and creatinine.</li><li>Hearing aids/cochlear implant early; physiotherapy and development support.</li></ul>
<p>Valganciclovir dosing is specialist: confirm with paediatric infectious disease or the national formulary.</p>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Valganciclovir oral solution (specialist); IV ganciclovir if unable to take orally.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm: breast-milk CMV can cause postnatal infection (sepsis-like) — not congenital.</li><li>Prevention in pregnancy: hand hygiene after nappies, not sharing utensils with toddlers.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Failed hearing screen day 3", "Urine CMV PCR now"],["Diagnosed at 3 months", "Dried blood spot; treatment benefit uncertain"],["ANC 0.4 on valganciclovir", "Hold drug, repeat count, specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hearing loss, cerebral palsy, intellectual disability, epilepsy, vision loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hearing every 3–6 months to age 3, then yearly to 6; eye and development reviews.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Failed hearing screen / signs", [F.s("Urine/saliva CMV PCR < 21 days"), F.a, F.d("Positive?"), F.b([["Yes", F.e("Full evaluation; treat if moderate–severe")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing after 3 weeks", "Cannot prove congenital", "Test early"],["Reassured by negative blood PCR", "Missed cCMV", "Use urine/saliva"],["Stopping hearing checks", "Late hearing loss missed", "Follow to school age"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Leading non-genetic cause of childhood deafness?", "Congenital CMV.")}
${qa("Intern/MO", "Best sample and timing?", "Urine/saliva PCR before 21 days.")}
${qa("Specialist", "Treatment duration in symptomatic disease?", "Valganciclovir 6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Canadian Paediatric Society — update on congenital CMV (via search summary). <a href="https://cps.ca/documents/position/update-on-congenital-cytomegalovirus-infection-prenatal-prevention-newborn-diagnosis-and-management" target="_blank" rel="noopener">CPS</a></li>
<li id="ref-2">2024 consensus on congenital CMV, Lancet Reg Health Europe (via search summary). <a href="https://eprints.soton.ac.uk/489414/" target="_blank" rel="noopener">Consensus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis window, treatment duration", "<span class='warn'>Search summary</span>", "CPS, consensus"],["Signs, monitoring", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ccmvcalc"]], "qc")}
` }
]
});
