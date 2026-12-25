/* Subchorionic haematoma — NEW (batch N-279, 22 Dec 2026). Related: miscarriage-preg, ectopic-preg, pregnancy-unknown-location, aph-preg, pretermlabour-preg, fetal-growth-restriction, prelabour-rupture-of-membranes, antenatal-care, recurrent-miscarriage, abdominal-pain-pregnancy. Sources: no search run for this topic this batch — content recalled from Tuuli MG, et al. Perinatal outcomes in women with subchorionic hematoma: systematic review and meta-analysis (Obstet Gynecol 2011), Li Q, et al. meta-analysis (2018), NICE NG126 Ectopic pregnancy and miscarriage (2019, updated 2023 — progesterone after PRISM), Coomarasamy A, et al. PRISM trial (NEJM 2019), marked. Calculator: subchoriocalc. */
registerPage({
id: "subchorionic-haematoma",
title: "Subchorionic haematoma",
subtitle: "A collection of blood between the chorion (or placenta) and the uterine wall, seen on ultrasound in early pregnancy. Found in about 1–3% of first-trimester scans overall, and in up to about 20% of women with threatened miscarriage. A common cause of first-trimester vaginal bleeding. Appearance: crescent-shaped hypo- or anechoic collection adjacent to the gestational sac. Size is usually described as a proportion of the gestational sac (small under 20%, moderate 20–50%, large over 50%) or by volume. Significance (meta-analyses, recalled): associated with modestly increased risks of miscarriage, placental abruption, preterm birth, preterm prelabour rupture of membranes and fetal growth restriction. Risk is higher with large haematomas, early gestation (under 8–9 weeks), older maternal age and heavy bleeding. Most small haematomas resolve with a normal outcome. Management: Assess as threatened miscarriage: haemodynamic status, speculum examination, ultrasound for viability, location (exclude ectopic) and haematoma size; blood group (anti-D for RhD-negative women, NICE June 2026: none for threatened miscarriage up to 11+6 weeks; from 12+0 to 12+6 weeks consider at least 250 IU if bleeding is heavy or recurrent); Reassure: a live intrauterine pregnancy with a fetal heartbeat has a good prognosis; Advise to return if bleeding is heavy, there is severe pain, fever or fainting; No proven treatment: bed rest is not recommended. Progesterone: NICE NG126 (2023) recommends vaginal micronised progesterone 400 mg twice daily for women with bleeding in early pregnancy and a previous miscarriage (PRISM trial), continued to 16 weeks; not specifically for haematoma; Large haematoma or persistent bleeding: repeat ultrasound; consider increased surveillance later in pregnancy (growth, placental assessment), with awareness of abruption and preterm labour risk;",
age: "Women in early pregnancy", specs: ["obg"],
keywords: ["subchorionic haematoma","subchorionic hemorrhage","first trimester bleeding ultrasound","threatened miscarriage haematoma","crescent collection gestational sac","miscarriage risk subchorionic","placental abruption risk","vaginal progesterone PRISM trial","NICE NG126 threatened miscarriage","anti-D threatened miscarriage","bed rest not recommended","large haematoma preterm birth"],
related: ["miscarriage-preg","ectopic-preg","pregnancy-unknown-location","aph-preg","pretermlabour-preg","fetal-growth-restriction","prelabour-rupture-of-membranes","antenatal-care","recurrent-miscarriage","abdominal-pain-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A crescent of blood beside the gestational sac is common in early-pregnancy bleeding; confirm a live intrauterine pregnancy and exclude ectopic, reassure (most resolve), give safety-net advice, no anti-D up to 11+6 weeks (NICE 2026), offer vaginal progesterone if there is bleeding with a previous miscarriage (NICE/PRISM), avoid bed rest, and increase later surveillance for large haematomas (abruption, preterm birth, FGR).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Seen in</h4><p>~20% threatened.</p></div>
<div><h4>Confirm</h4><p>Live IUP.</p></div>
<div><h4>Risk</h4><p>Size, early GA.</p></div>
<div><h4>No</h4><p>Bed rest.</p></div>
<div><h4>Progesterone</h4><p>If prior loss.</p></div>
<div><h4>Later</h4><p>Watch abruption.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, women with first-trimester bleeding should have an ultrasound at the district or referral hospital to confirm an intrauterine pregnancy; subchorionic haematoma with a live fetus is managed as outpatient with clear advice to return for heavy bleeding or pain ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Frequent ultrasound finding ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Partial separation of chorion from decidua; bleeding at placental margin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Size thresholds; value of progesterone.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Vaginal bleeding, sometimes cramping; may be asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ectopic pregnancy, miscarriage, molar pregnancy, cervical lesions, implantation bleeding.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TVS, blood group, Hb if heavy bleeding, hCG if PUL.</li></ul>
` },

{ id: "staging", title: "Subchorionic haematoma tool", html: `
<p>Enter findings: the tool estimates risk level and advice.</p>
<div class="calc" data-calc="subchoriocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Expectant, safety-net, progesterone if prior loss.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vaginal micronised progesterone (NICE); anti-D immunoglobulin for RhD-negative women: none up to 11+6 weeks; at 12+0 to 12+6 weeks consider at least 250 IU if bleeding is heavy or recurrent (NICE, June 2026).${r(3)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>IVF pregnancies: more common.</li><li>On anticoagulants: larger haematomas — specialist review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["7 weeks, small haematoma, live fetus", "Reassure, safety-net"],["Bleeding, previous miscarriage", "Vaginal progesterone 400 mg twice daily to 16 weeks"],["Large haematoma > 50% sac at 8 weeks", "Repeat scan, counsel higher risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Miscarriage, abruption, preterm birth, PPROM, FGR.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat scan if persistent bleeding; later growth surveillance if large.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Early pregnancy bleeding", [F.s("TVS"), F.a, F.d("Live IUP with haematoma?"), F.b([["Yes", F.e("Reassure, safety-net, progesterone if prior loss")], ["No", F.e("PUL/ectopic/miscarriage pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prescribing bed rest", "No benefit, VTE risk", "Normal activity"],["Not excluding ectopic", "Missed rupture", "Confirm IUP"],["Ignoring large haematoma later", "Missed abruption/FGR", "Surveillance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Ultrasound appearance?", "Crescentic collection beside sac.")}
${qa("Intern/MO", "Is bed rest helpful?", "No.")}
${qa("Specialist", "Progesterone indication (NICE)?", "Bleeding + previous miscarriage.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tuuli MG, et al. Subchorionic hematoma meta-analysis (Obstet Gynecol 2011) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/21860287/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Coomarasamy A, et al. PRISM trial (NEJM 2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31067371/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE NG126. Ectopic pregnancy and miscarriage, last updated June 2026 (anti-D section read; the rest recalled). <a href="https://www.nice.org.uk/guidance/ng126/chapter/Anti-D-immunoglobulin-prophylaxis" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, risks, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Anti-D", "<span class='pass'>Read</span>", "NICE NG126, June 2026"],["Calculator", "<span class='pass'>Tested</span>", "subchoriocalc"]], "qc")}
` }
]
});
