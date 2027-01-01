/* Hypomelanosis of Ito — NEW (batch N-439, 22 Dec 2026). Related: incontinentia-pigmenti, vitiligo, epilepsy-child, devdelay-child, waardenburg-syndrome, piebaldism, naevus-sebaceus, scoliosis, intellectual-disability-adult, genetic-counselling. Sources (search summaries): StatPearls Hypomelanosis of Ito NBK538268 (hypopigmented streaks or whorls along Blaschko's lines, postzygotic mosaicism, neurological anomalies 80–90% in paediatric neurology series and much lower in dermatology cohorts, cognitive impairment commonest with seizures usually starting in the first year, clinical diagnosis with Wood's lamp, cytogenetic analysis of affected tissue, multidisciplinary care and surveillance); Genet Med 2021 (PMC8354853 — mosaic MTOR variants); Thieme review 10.1055/s-0038-1667206 (no consensus screening protocol; monitor growth, neurodevelopment, endocrine status, eyes and teeth; differential of incontinentia pigmenti, naevus depigmentosus and vitiligo); DermNet (30–50% overall, up to 75–94% in some studies); PMC4949800; PMC12861049. The selection bias behind the prevalence figures, the contrast with the staged course of incontinentia pigmenti, the need for Wood's light in fair skin, the specific associated findings, and the argument against routine MRI and EEG recalled, marked. Calculator: hoicalc. */
registerPage({
id: "hypomelanosis-of-ito",
title: "Hypomelanosis of Ito",
subtitle: "Reviews (via search summary): a rare neurocutaneous disorder with hypopigmented streaks or whorls that follow Blaschko's lines, the developmental pattern along which mosaic cell populations spread; it is thought to arise from postzygotic mosaicism, and recent work has tied some cases to monogenic postzygotic variants including mosaic MTOR variants, while not every case shows a demonstrable chromosomal change, so the genetic basis is only partly understood; estimates of neurological association vary widely, with early paediatric neurology series reporting anomalies in 80–90% of patients while dermatology-based cohorts report much lower rates, one review giving 33–94% for associated neurological, ophthalmological and other complications, and another source giving 30–50% overall with rates up to 75–94% in some studies; cognitive impairment is the most common neurological finding, with seizures, developmental delay and abnormal tone also occurring, and seizures usually begin in the first year of life; diagnosis is primarily clinical, based on the characteristic skin pattern and associated extracutaneous findings, Wood's lamp examination can make the hypopigmentation more visible, and cytogenetic analysis of affected tissue can support the diagnosis; the main differential includes incontinentia pigmenti, naevus depigmentosus and vitiligo; care is multidisciplinary, centred on early identification and treatment of associated problems and ongoing surveillance for new comorbidities, no consensus screening protocol exists, and regular monitoring of growth, neurodevelopment, endocrine status, eyes and teeth is advised. Recalled: the single most important message is that the selection bias in those prevalence figures is the whole story — children referred to neurologists have neurological problems by definition, so a child with the skin pattern and a normal examination and development should not be told they have a high risk of epilepsy and intellectual disability; the pattern is the negative image of incontinentia pigmenti, which passes through vesicular, verrucous and pigmented stages before fading, whereas here the hypopigmentation is present from birth or early infancy without preceding inflammation, and it may become less obvious with age as surrounding skin pigments; examination under Wood's light in a dark room is essential in fair-skinned children, in whom the streaks can be invisible in ordinary light; associated findings when present include seizures that are often focal and can be difficult to control, hemimegalencephaly and other cortical malformations, asymmetric limb or facial growth, scoliosis, strabismus, dental anomalies and precocious puberty; management — skin needs nothing beyond sun protection, while the real work is a careful developmental and neurological assessment, MRI and EEG only if there are symptoms or abnormal findings rather than as routine screening, and honest counselling that most children with isolated skin findings do well.",
age: "Newborns, infants and children", specs: ["derm","neuro","paeds"],
keywords: ["hypomelanosis of ito","incontinentia pigmenti achromians","blaschko lines hypopigmentation","whorled pale streaks child","mosaicism skin","wood lamp examination","mtor mosaic","pale streaks with seizures"],
related: ["incontinentia-pigmenti","vitiligo","epilepsy-child","devdelay-child","waardenburg-syndrome","piebaldism","naevus-sebaceus","scoliosis","intellectual-disability-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pale streaks and whorls following Blaschko's lines from birth or early infancy, without the blistering and warty stages of incontinentia pigmenti, are hypomelanosis of Ito — a marker of mosaicism rather than a disease of the skin; the often-quoted 80–90% rate of neurological problems comes from neurology clinics, so a child with the skin pattern and a normal examination and development should be assessed carefully but not alarmed, and imaging is for symptoms, not routine screening.${r(1,2)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Blaschko whorls.</p></div>
<div><h4>Cause</h4><p>Mosaicism.</p></div>
<div><h4>Light</h4><p>Use Wood's lamp.</p></div>
<div><h4>Risk</h4><p>Overstated.</p></div>
<div><h4>Watch</h4><p>Development.</p></div>
<div><h4>Skin</h4><p>Needs nothing.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a Wood's lamp in a darkened room is all that is needed to see the pattern in fair-skinned children. Do a careful developmental and neurological assessment, and reserve MRI and EEG for children with seizures, delay or abnormal findings — routine scanning of a well child is not indicated and causes needless worry and cost ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; a mosaic pattern rather than a single disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Two genetically distinct cell populations arise after fertilisation; the pigment-poor clone follows Blaschko's lines as cells migrate during development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How often neurological problems really occur.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypopigmented streaks and whorls along Blaschko's lines, from birth or early infancy.</li><li>When present: seizures from the first year, developmental delay, cognitive impairment, abnormal tone.</li><li>Asymmetric growth, scoliosis, strabismus, dental anomalies, precocious puberty.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Incontinentia pigmenti", "Vesicular, verrucous then pigmented stages; X-linked, girls"],["Naevus depigmentosus", "Single stable patch, not linear whorls"],["Vitiligo", "Acquired, complete depigmentation, often symmetrical"],["Segmental vitiligo", "Acquired, dermatomal"],["Tuberous sclerosis", "Ash-leaf macules with other criteria"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Wood's lamp examination in a darkened room.</li><li>Developmental and neurological assessment; growth, eyes, teeth, endocrine review.</li><li>MRI and EEG if symptoms or abnormal findings; cytogenetics or mosaic gene testing of affected skin in selected cases.</li></ul>
` },

{ id: "staging", title: "Hypomelanosis of Ito tool", html: `
<p>Enter age and note features: the tool guides assessment and what not to investigate.</p>
<div class="calc" data-calc="hoicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Skin needs only sun protection.${r(1,2)}</li><li>Careful developmental, neurological, eye, dental and growth surveillance.</li><li>Investigate only where symptoms or findings point to a problem.</li><li>Treat seizures as required; counsel honestly about the wide range of outcomes.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No treatment for the pigmentation itself.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Fair-skinned infants: pattern may be visible only under Wood's light.</li><li>Children with seizures: often focal and may be hard to control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parents told of a 90% risk", "Explain selection bias; reassess on the child's own findings"],["Hard-to-control focal seizures", "Look for cortical malformation on MRI; epilepsy specialist"],["Pattern fading with age", "Expected; photograph early for the record"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Epilepsy, learning difficulty, visual and orthopaedic problems where present.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly developmental review in childhood; reduce once progress is normal.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pale linear or whorled streaks in a child", [F.s("Wood's lamp; history of preceding blisters; development check"), F.a, F.d("Pattern follows Blaschko lines without prior inflammation?"), F.b([["Yes", F.e("Hypomelanosis of Ito: assess development, investigate only on findings")], ["No", F.e("Incontinentia pigmenti or other pigment disorders")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Quoting clinic-based risk figures", "Needless fear", "Judge by the child's own assessment"],["Routine MRI and EEG in a well child", "Cost and anxiety", "Investigate on symptoms"],["Missing the pattern in fair skin", "Diagnosis delayed", "Use a Wood's lamp"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which lines does it follow?", "Blaschko's lines.")}
${qa("Intern/MO", "Which examination makes it visible?", "Wood's lamp in a dark room.")}
${qa("Specialist", "Why do reported neurological rates vary so much?", "Referral bias between neurology and dermatology cohorts.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Hypomelanosis of Ito (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK538268/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Hypomelanosis of Ito review, Thieme (via search summary). <a href="https://www.thieme-connect.com/products/ejournals/pdf/10.1055/s-0038-1667206.pdf" target="_blank" rel="noopener">Thieme</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Blaschko pattern and mosaicism, reported neurological rates, diagnosis and surveillance advice", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Selection bias argument, contrast with incontinentia pigmenti, restraint in investigation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hoicalc"]], "qc")}
` }
]
});
