/* Amniotic band sequence — NEW (batch N-303, 22 Dec 2026). Related: clubfoot-child, cleft-child, amputation-prosthetics, prenatal-screening, antenatal-care, amniotic-fluid-disorders, genetic-counselling, fetal-soft-markers, abdominal-wall-child, lymphoedema. Sources: no search run this batch — recalled from fetal medicine literature on amniotic band sequence (Javadian P et al. fetoscopic release outcomes 2013; Fetal Medicine Foundation descriptions), paediatric plastic/hand surgery texts on constriction ring syndrome (Patterson classification), marked. Calculator: abscalc. */
registerPage({
id: "amniotic-band-sequence",
title: "Amniotic band sequence",
subtitle: "A sporadic spectrum of congenital anomalies attributed to fibrous amniotic bands entangling fetal parts (recalled; fetal medicine and paediatric surgery literature). About 1 in 1,200–15,000 births. Spectrum: Constriction rings around digits or limbs, with distal lymphoedema; Congenital amputations of digits or limbs; Syndactyly with distal fusion (acrosyndactyly); Clubfoot; Severe forms: craniofacial clefts, encephalocele and body wall defects (limb–body wall complex), which are often lethal; Antenatal: ultrasound shows bands adherent to the fetus with asymmetric limb defects. Fetoscopic band release can be considered at specialist centres for progressive limb constriction with Doppler compromise. Postnatal management: Assess limb perfusion urgently: a tight constriction band with distal oedema or compromise needs early release; Staged Z-plasty release of constriction rings; Syndactyly separation; clubfoot by Ponseti method; prosthetics for amputations; Hand surgery and plastics follow-up; physiotherapy and occupational therapy; Recurrence risk is very low (sporadic).",
age: "Fetus and neonates", specs: ["obg","paeds","surg"],
keywords: ["amniotic band sequence","constriction ring syndrome","congenital amputation digits limbs","acrosyndactyly","limb-body wall complex","fetoscopic band release","Z-plasty constriction band","clubfoot amniotic band","asymmetric limb defects ultrasound","craniofacial cleft amniotic band","distal lymphoedema newborn limb","sporadic low recurrence"],
related: ["clubfoot-child","cleft-child","amputation-prosthetics","prenatal-screening","antenatal-care","amniotic-fluid-disorders","genetic-counselling","fetal-soft-markers","abdominal-wall-child","lymphoedema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Asymmetric constriction rings, missing fingertips with fused tips (acrosyndactyly), limb amputations or clubfoot in a newborn suggest amniotic band sequence — check urgently for distal limb compromise (release tight bands early), then plan staged Z-plasty, syndactyly release, Ponseti casting and prosthetics; antenatal fetoscopic release is an option in selected progressive cases, and recurrence risk is very low.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Rings, amputations.</p></div>
<div><h4>Pattern</h4><p>Asymmetric.</p></div>
<div><h4>Urgent</h4><p>Distal compromise.</p></div>
<div><h4>Surgery</h4><p>Z-plasty.</p></div>
<div><h4>Fetal</h4><p>Fetoscopic release.</p></div>
<div><h4>Recurrence</h4><p>Very low.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborns with constriction rings and limb swelling need same-day surgical review at JDWNRH; clubfoot can be treated by Ponseti locally, and prosthetics through the national rehabilitation programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Sporadic, variable severity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Early amnion rupture with band entanglement (extrinsic) vs vascular disruption theories.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Aetiology; fetoscopic intervention benefit.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rings, swelling, amputations, syndactyly, clefts.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Transverse limb deficiency, Adams–Oliver syndrome, genetic syndactyly, vascular disruption.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; X-ray of limbs; Doppler of limb if compromised.</li></ul>
` },

{ id: "staging", title: "ABS severity tool", html: `
<p>Tick findings: the tool grades urgency.</p>
<div class="calc" data-calc="abscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Band release, reconstruction, rehabilitation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Perioperative ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Lethal forms: palliative and bereavement care.</li><li>Fetus: fetal medicine referral.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blue swollen hand distal to ring", "Emergency release"],["Multiple shallow rings", "Elective staged Z-plasty"],["Limb-body wall complex antenatally", "Counsel — poor prognosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Limb loss, functional disability, lymphoedema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hand/plastic surgery and rehabilitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn constriction ring", [F.s("Check distal perfusion"), F.a, F.d("Compromise/severe oedema?"), F.b([["Yes", F.e("Urgent band release")], ["No", F.e("Elective Z-plasty, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying tight band release", "Limb loss", "Same-day review"],["Overstating recurrence", "Unneeded anxiety", "Sporadic"],["Missing clubfoot", "Late treatment", "Examine feet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic digit finding?", "Acrosyndactyly.")}
${qa("Intern/MO", "Emergency sign?", "Distal compromise.")}
${qa("Specialist", "Ring release technique?", "Z-plasty.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Javadian P et al. Fetoscopic release of amniotic bands (2013) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Fetal Medicine Foundation. Amniotic band syndrome (recalled). <a href="https://fetalmedicine.org/" target="_blank" rel="noopener">FMF</a></li>
<li id="ref-3">Patterson classification constriction ring syndrome (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "abscalc"]], "qc")}
` }
]
});
