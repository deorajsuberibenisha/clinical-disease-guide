/* Iron deficiency without anaemia — NEW (batch N-245, 22 Dec 2026). Related: microcytic-anaemia-approach, iron-studies-interpretation, anaemia-adult, restless-legs, hf-adult, anaemia-of-ckd, coeliac-malabsorption, hair-loss, fatigue-approach, anaemia-preg. Sources: no search run for this topic this batch — content recalled from BSG 2021 iron deficiency guideline (investigation of iron deficiency without anaemia), ESC 2021/2023 HF guideline (IV iron: ferritin &lt; 100 or 100–299 with TSAT &lt; 20%), Vaucher et al. CMAJ 2012 RCT (iron for fatigue in non-anaemic women with ferritin &lt; 50), IRLSSG iron guidance (ferritin &lt; 75), marked. Calculator: idwacalc. */
registerPage({
id: "iron-deficiency-without-anaemia",
title: "Iron deficiency without anaemia",
subtitle: "Iron deficiency without anaemia means low iron stores (ferritin under 30 µg/L, or under 100 with inflammation and TSAT under 20%) with a normal haemoglobin. It is common: menstruating women, pregnancy, adolescents, blood donors, endurance athletes, vegetarians, heart failure, CKD. Symptoms: fatigue, reduced exercise capacity, poor concentration, restless legs, hair loss, pica (ice), brittle nails. Symptoms may improve with iron even without anaemia (RCT evidence for fatigue in menstruating women with ferritin under 50). Assess as for iron deficiency anaemia: Menstrual history (heavy menstrual bleeding is the commonest cause in women), diet, blood donation, NSAIDs, GI symptoms, coeliac disease; Men and postmenopausal women with confirmed iron deficiency, even without anaemia: consider GI investigation. BSG 2021 advises endoscopy if 50 or over or with GI symptoms, and coeliac serology for all. Discuss in younger asymptomatic men; Hookworm in endemic areas; Treatment: Oral iron once daily or on alternate days (ferrous sulfate 200 mg) for 3 months, aiming for ferritin over 50; Treat the cause (heavy menstrual bleeding: tranexamic acid, LNG-IUS; dietary advice; deworming); IV iron in heart failure with iron deficiency (ferritin under 100, or 100–299 with TSAT under 20%: improves symptoms and reduces HF hospitalisation), CKD, malabsorption, intolerance, or late pregnancy; Restless legs: replace iron if ferritin is under 75 (RLS guidelines); Recheck ferritin after 3 months. Persistent unexplained deficiency needs further GI work-up.",
age: "Adults", specs: ["medicine","obg","gi"],
keywords: ["iron deficiency without anaemia","non-anaemic iron deficiency","low ferritin normal haemoglobin","ferritin below 30","fatigue low ferritin","restless legs ferritin 75","IV iron heart failure ferritin 100 TSAT 20","heavy menstrual bleeding iron","alternate day iron","blood donor iron deficiency","coeliac serology","athletes iron deficiency"],
related: ["microcytic-anaemia-approach","iron-studies-interpretation","anaemia-adult","restless-legs","hf-adult","anaemia-of-ckd","coeliac-malabsorption","hair-loss","fatigue-approach","anaemia-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Low ferritin with normal Hb is still iron deficiency: find the cause (menstrual loss, diet, donation, GI loss, coeliac), replace orally for 3 months (alternate days fine), use IV iron in heart failure or CKD, treat restless legs if ferritin &lt; 75, and investigate men/postmenopausal women like anaemia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ferritin</h4><p>&lt; 30.</p></div>
<div><h4>Inflamed</h4><p>&lt; 100 + TSAT &lt; 20%.</p></div>
<div><h4>Women</h4><p>Menstrual loss.</p></div>
<div><h4>HF</h4><p>IV iron.</p></div>
<div><h4>RLS</h4><p>Ferritin &lt; 75.</p></div>
<div><h4>Men</h4><p>Investigate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Iron deficiency is common among Bhutanese women and adolescents (diet, menstruation, hookworm) — ferritin is available at regional laboratories; weekly iron-folic acid supplementation programmes exist for adolescents ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treatable cause of fatigue and poor exercise tolerance ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Stores deplete before haemoglobin falls; tissue iron deficiency causes symptoms.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ferritin cut-off (15, 30, 50).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, restless legs, hair loss, pica.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypothyroidism, depression, sleep disorders, other causes of fatigue.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ferritin, CRP, TSAT, FBC.</li><li>Coeliac serology; GI tests by age/symptoms.</li></ul>
` },

{ id: "staging", title: "Iron stores tool", html: `
<p>Enter results: the tool interprets iron status and next steps.</p>
<div class="calc" data-calc="idwacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Replace and find cause.${r(1)}</li><li>IV iron in HF.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ferrous")}; ${dr("iron_sucrose")}; ${dr("tranexamic_acid")}; ${dr("albendazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: screen and treat.</li><li>Athletes and donors: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 28, fatigue, ferritin 12, Hb 128", "Oral iron, menstrual assessment"],["HFrEF, ferritin 150, TSAT 15%", "IV iron"],["Man 55, ferritin 10, Hb normal", "Endoscopy, coeliac serology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progression to anaemia; poor pregnancy outcomes.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ferritin after 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low ferritin, normal Hb", [F.s("Cause?"), F.a, F.d("Man/postmenopausal or GI symptoms?"), F.b([["Yes", F.e("GI investigation, coeliac")], ["No", F.e("Treat, address menstrual/diet")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring because Hb normal", "Ongoing symptoms", "Treat"],["Not investigating men", "Missed cancer", "BSG pathway"],["Ferritin read without CRP", "Missed deficiency", "Check CRP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Ferritin cut-off?", "&lt; 30 µg/L.")}
${qa("Intern/MO", "HF IV iron criteria?", "Ferritin &lt; 100, or 100–299 with TSAT &lt; 20%.")}
${qa("Specialist", "RLS iron target?", "Ferritin &gt; 75.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BSG 2021 iron deficiency anaemia guideline (recalled, not searched). <a href="https://gut.bmj.com/content/70/11/2030" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-2">ESC 2023 focused update on heart failure (recalled). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Acute-and-Chronic-Heart-Failure" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">Vaucher P, et al. Iron for fatigue in non-anaemic women (CMAJ 2012) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/22777991/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, investigation, IV iron", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "idwacalc"]], "qc")}
` }
]
});
