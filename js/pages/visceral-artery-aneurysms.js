/* Visceral artery aneurysms (splenic, hepatic, renal, mesenteric) — NEW (batch N-325, 22 Dec 2026). Related: aortic-aneurysm-dissection, renal-artery-stenosis, pancreatitis-adult, chronic-pancreatitis-adult, portal-vein-thrombosis, liver-transplant-recipient, ugib-adult, acute-abdomen-adult, marfan-ehlers-danlos, sma-syndrome. Sources (search summaries): Chaer RA et al. SVS clinical practice guidelines on the management of visceral aneurysms (J Vasc Surg 2020;72:3S–39S; Guideline Central pocket guide — CTA diagnosis/non-contrast MRA; splenic true aneurysm any size in childbearing-age women; > 3 cm enlarging/symptomatic; observe small stable; pseudoaneurysms any size; ruptured: ligation ± splenectomy; smaller threshold in specific circumstances); SVS press release; Healio summary; PMC10179355. Epidemiology, causes, endovascular first line, site-specific thresholds, pregnancy mortality recalled, marked. Calculator: vaacalc. */
registerPage({
id: "visceral-artery-aneurysms",
title: "Visceral artery aneurysms (splenic, hepatic, renal, mesenteric)",
subtitle: "Aneurysms of the coeliac, splenic, hepatic, superior mesenteric and renal arteries; most are found incidentally on CT (recalled). Recalled: the splenic artery is the commonest site (women, multiparity, portal hypertension); pseudoaneurysms follow pancreatitis, trauma or procedures. SVS 2020 (via search summary): CT angiography for diagnosis (non-contrast MRA if renal impairment); Treat splenic true aneurysms of any size in women of childbearing age; Otherwise treat > 3 cm, enlarging or symptomatic aneurysms; observe small stable ones or high-risk patients; Treat pseudoaneurysms of any size; Ruptured splenic aneurysm at laparotomy: ligation ± splenectomy; Recalled: endovascular coiling or stent-grafting is first line; hepatic and SMA aneurysms have a lower treatment threshold; rupture in pregnancy has high maternal and fetal mortality.",
age: "Adults (50s–60s); women of childbearing age", specs: ["surg","medicine"],
keywords: ["visceral artery aneurysm","splenic artery aneurysm","hepatic artery aneurysm","renal artery aneurysm","pseudoaneurysm pancreatitis","rupture in pregnancy","SVS 2020 visceral aneurysm","CT angiography incidental aneurysm","endovascular coil embolisation","3 cm repair threshold","portal hypertension splenic aneurysm","haemobilia"],
related: ["aortic-aneurysm-dissection","renal-artery-stenosis","pancreatitis-adult","chronic-pancreatitis-adult","portal-vein-thrombosis","liver-transplant-recipient","ugib-adult","acute-abdomen-adult","marfan-ehlers-danlos","sma-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An incidental splenic, hepatic or renal artery aneurysm on CT needs size, type and patient factors assessed: treat any pseudoaneurysm, any splenic true aneurysm in a woman who could become pregnant, and true aneurysms over 3 cm, enlarging or symptomatic (usually endovascularly); otherwise survey with CTA; a ruptured aneurysm is an emergency.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Splenic.</p></div>
<div><h4>Image</h4><p>CTA.</p></div>
<div><h4>Pseudo</h4><p>Treat all.</p></div>
<div><h4>Childbearing</h4><p>Treat any size.</p></div>
<div><h4>Threshold</h4><p>&gt; 3 cm.</p></div>
<div><h4>Method</h4><p>Endovascular.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT angiography is available at JDWNRH; interventional radiology for embolisation may need referral; pancreatitis-related pseudoaneurysm bleeding is an emergency ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~0.1–2%), but rupture is often fatal (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Medial degeneration, high flow, hormonal effects; pseudoaneurysm from vessel injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds by site.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; abdominal pain, GI bleed, haemobilia, haemorrhagic shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pancreatic cyst, tortuous artery, hypervascular tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CTA; duplex; MRA if renal impairment.</li></ul>
` },

{ id: "staging", title: "Visceral aneurysm tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="vaacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Repair vs surveillance by criteria.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Blood pressure control; no specific drug.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: rupture risk highest third trimester.</li><li>Liver transplant: hepatic artery pseudoaneurysm risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pancreatitis, sudden Hb drop", "CTA → embolisation"],["2 cm splenic aneurysm, age 30 woman", "Treat"],["2 cm stable, age 80", "Surveillance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rupture, haemorrhage, splenic infarction after embolisation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Surveillance CTA 1–3 yearly if untreated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Incidental visceral aneurysm", [F.s("CTA: type, size"), F.a, F.d("Pseudo, childbearing, > 3 cm or growing?"), F.b([["Yes", F.e("Endovascular repair")], ["No", F.e("Surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring pseudoaneurysm", "Rupture", "Treat all"],["Not asking pregnancy plans", "Rupture in pregnancy", "Ask"],["No surveillance", "Missed growth", "Schedule"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Splenic artery.")}
${qa("Intern/MO", "Imaging?", "CT angiography.")}
${qa("Specialist", "Pseudoaneurysm threshold?", "Any size.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SVS visceral aneurysm guidelines (via search summary). <a href="https://www.guidelinecentral.com/guideline/41128/pocket-guide/329341/" target="_blank" rel="noopener">Guideline Central</a></li>
<li id="ref-2">SVS press release (via search summary). <a href="https://vascular.org/news-advocacy/articles-press-releases/society-vascular-surgery-releases-clinical-practice" target="_blank" rel="noopener">SVS</a></li>
<li id="ref-3">Visceral aneurysm review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10179355/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, imaging", "<span class='warn'>Search summary</span>", "SVS 2020"],["Epidemiology, methods", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vaacalc"]], "qc")}
` }
]
});
