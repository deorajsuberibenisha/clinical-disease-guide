/* Zika virus disease. NEW disease (batch N-88, 9 Dec 2026). Related: dengue-adult, chikungunya.
   Sources read: Bhutan STG 2024 (no section). CDC Zika clinical overview (2025, read this session: ~80% asymptomatic; incubation
   3–14 days; rash, fever, conjunctivitis, arthralgia; avoid NSAIDs/aspirin until dengue excluded; congenital Zika syndrome in 5–15%
   of infants of infected pregnant women; sexual transmission — men wait 3 months, women 2 months before conception; NAAT on serum
   within a week of onset and urine up to 14 days). WHO Zika virus fact sheet (Aedes mosquito; Guillain-Barré syndrome; microcephaly
   and other congenital malformations; no vaccine or specific treatment; rest, fluids, paracetamol). */
registerPage({
id: "zika",
title: "Zika Virus Disease",
subtitle: "A mosquito-borne virus spread by the same Aedes mosquitoes as dengue. Most people have no symptoms or a mild illness with rash, red eyes, joint pain and fever. The danger is in pregnancy: infection can damage the baby's brain (microcephaly and congenital Zika syndrome). It can also spread through sex and rarely causes Guillain-Barré syndrome. There is no specific medicine — rest, fluids and paracetamol, and avoid NSAIDs until dengue is excluded.",
age: "All ages; pregnancy is the key risk", specs: ["id", "obg", "paeds"],
keywords: ["Zika", "Zika virus", "congenital Zika syndrome", "microcephaly", "Aedes", "arbovirus", "rash conjunctivitis fever", "Zika pregnancy", "sexual transmission Zika", "Guillain-Barre Zika"],
related: ["dengue-adult", "dengue-child", "chikungunya", "gbs-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Rash + red eyes + joint pain + mild fever after Aedes exposure may be Zika. Exclude dengue before giving NSAIDs (CDC).${r(1)} In pregnancy, test and arrange fetal ultrasound follow-up — congenital Zika syndrome affects 5–15% of infants of infected mothers (CDC).</p>
<div class="glance">
<div><h4>Spread</h4><p>Aedes mosquito; sex; mother-to-baby (WHO).</p></div>
<div><h4>Silent</h4><p>~80% no symptoms (CDC).</p></div>
<div><h4>Incubation</h4><p>3–14 days (CDC).</p></div>
<div><h4>Symptoms</h4><p>Rash, conjunctivitis, arthralgia, fever (CDC).</p></div>
<div><h4>Test</h4><p>NAAT serum ≤ 1 week, urine ≤ 14 days (CDC).</p></div>
<div><h4>Pregnancy</h4><p>Congenital syndrome 5–15% (CDC).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Aedes mosquitoes that carry dengue live in Bhutan's southern districts, so Zika could spread there; most cases would be imported by travellers. Zika testing needs a reference laboratory. Treat as dengue first (paracetamol, fluids, no NSAIDs) until dengue is excluded, and refer pregnant women with possible infection for obstetric ultrasound follow-up.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Virus", "Flavivirus, Aedes-borne (WHO)"],
["Transmission", "Mosquito, sexual, mother-to-fetus (WHO; CDC)"],
["Asymptomatic", "~80% (CDC)"],
["Complications", "Congenital Zika syndrome, Guillain-Barré (WHO)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Zika", [F.s("Aedes bite / sexual exposure"), F.a, F.e("Viraemia (3–14 days incubation)"), F.a, F.b([["Adult", F.e("Mild illness; rarely GBS")], ["Fetus", F.e("Brain damage, microcephaly")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Waiting before conception", "Men 3 months, women 2 months (CDC)", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Maculopapular rash", "CDC"],
["Non-purulent conjunctivitis", "CDC"],
["Arthralgia, mild fever", "CDC"],
["Weakness ascending after illness", "GBS (WHO)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Dengue", "Higher fever, low platelets, warning signs"],
["Chikungunya", "Severe joint pain"],
["Measles, rubella", "Cough, coryza; vaccination history"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (CDC)"], [
["Zika NAAT (RT-PCR) serum", "Within 1 week of onset"],
["Zika NAAT urine", "Up to 14 days"],
["Dengue tests", "Always — same mosquito"],
["Fetal ultrasound", "Pregnant women with possible infection"]])}
` },

{ id: "staging", title: "Zika pregnancy and conception helper", html: `
<p>Tick the situation; the tool gives the CDC actions.</p>
<div class="calc" data-calc="zikapreg"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Rest, fluids, ${dr("paracetamol")} for fever and pain (WHO).${r(2)}</li>
<li>No NSAIDs or aspirin until dengue excluded (CDC).${r(1)}</li>
<li>Pregnancy: testing and serial fetal ultrasound; specialist counselling.</li>
<li>Prevent bites; condoms or abstinence — men 3 months, women 2 months before trying to conceive (CDC).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Fever, pain", "WHO"],
["NSAIDs, aspirin", "Avoid until dengue excluded (CDC)", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnant women", "Congenital Zika syndrome 5–15% (CDC)"],
["Couples planning pregnancy", "Wait 3 months (men) / 2 months (women) (CDC)"],
["Newborns of infected mothers", "Paediatric follow-up for congenital Zika syndrome"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Pregnant traveller with rash and red eyes", "Zika + dengue tests; obstetric ultrasound"],
["Man returns from Zika area, partner wants pregnancy", "Wait 3 months (CDC)"],
["Leg weakness 2 weeks after rash illness", "Guillain-Barré — urgent admission"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Congenital Zika syndrome, microcephaly", "WHO; CDC"],
["Guillain-Barré syndrome", "WHO"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Pregnant women: obstetric ultrasound follow-up; infants of infected mothers: paediatric follow-up for congenital Zika syndrome (CDC).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Features of microcephaly", src: "images/microcephaly-features.png", mod: "Illustration", ctx: "Microcephaly (any cause, including congenital Zika)", loc: "Infant head and body", find: "Small head with sloping forehead; labels for seizures, developmental delay, coordination problems", interp: "Congenital Zika infection is one cause of microcephaly and brain damage (WHO)", by: "Beth.herlin", page: "https://commons.wikimedia.org/wiki/File:MICROCEPHALY.png", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rash, red eyes, joint pain after Aedes exposure", [F.e("Test dengue + Zika; paracetamol, no NSAID"), F.a, F.d("Pregnant?"), F.a, F.b([["Yes", F.e("Obstetric ultrasound follow-up")], ["No", F.ok("Supportive; prevent spread")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving NSAIDs before dengue excluded", "Bleeding risk (CDC)", "Paracetamol"],
["Forgetting sexual transmission", "Infection of partner/fetus", "Counsel (CDC)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector?", "Aedes mosquito (WHO).")}
${qa("Intern/MO", "Proportion asymptomatic?", "~80% (CDC).")}
${qa("Specialist", "Risk of congenital Zika syndrome after maternal infection?", "5–15% (CDC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Centers for Disease Control and Prevention. Zika virus — clinical overview. 2025. <a href="https://www.cdc.gov/zika/hcp/clinical-overview/" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-2">World Health Organization. Zika virus fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/zika-virus" target="_blank" rel="noopener">who.int</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["CDC, WHO", "<span class='pass'>Read directly</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "zikapreg"]], "qc")}` }
]
});
