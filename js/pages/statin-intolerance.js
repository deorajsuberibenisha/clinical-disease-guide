/* Statin intolerance and statin-associated muscle symptoms — NEW (batch N-166, 22 Dec 2026). Related: lipids-adult, acs-adult, angina-adult, rhabdomyolysis, myositis-adult, thyroid-adult, polypharmacy-deprescribing, stroke-adult. Sources (search summaries): NLA 2022 statement on statin intolerance (Cheeley et al., J Clin Lipidol; ACC summary; Healio; NLA infographic): continuum — partial (cannot tolerate dose needed for target) or complete (no statin tolerated); requires adverse effects resolving with dose reduction/discontinuation and trial of ≥ 2 statins including one at lowest dose; non-statin therapies with outcome evidence added for complete intolerance or partial intolerance not at target. VA academic detailing pathway: exclude other causes, drug holiday, rechallenge 2–3 statins, intermittent dosing 1–3×/week with atorvastatin or rosuvastatin, non-statins. Review: ezetimibe + moderate statin as alternative. Bempedoic acid ATP citrate lyase inhibitor; PCSK9 inhibitors, inclisiran. CK &gt; 4× ULN / &gt; 10× ULN thresholds, nocebo (SAMSON) recalled, marked. Calculator: samscalc. */
registerPage({
id: "statin-intolerance",
title: "Statin intolerance and statin-associated muscle symptoms",
subtitle: "Many people stop statins because of muscle aches, yet most can take a statin again after the right approach. Exclude other causes such as hypothyroidism, vitamin D deficiency, drug interactions and exercise. Check CK if symptoms are severe, pause the statin, then rechallenge with a lower dose, a different statin or intermittent dosing. Add ezetimibe or other non-statin drugs if targets are not met. True rhabdomyolysis is rare.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["statin intolerance","statin muscle pain","statin myalgia","SAMS","statin-associated muscle symptoms","statin rechallenge","statin myopathy","CK statin","ezetimibe","bempedoic acid","nocebo statin"],
related: ["lipids-adult","acs-adult","angina-adult","rhabdomyolysis","myositis-adult","thyroid-adult","polypharmacy-deprescribing","stroke-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Intolerance is partial or complete;${r(1)} rule out other causes, pause, rechallenge 2–3 statins including intermittent dosing;${r(2)} add non-statin therapy with outcome evidence when needed.${r(1,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>Aches, symmetrical.</p></div>
<div><h4>Rare</h4><p>Rhabdomyolysis.</p></div>
<div><h4>Check</h4><p>CK, TSH, drugs.</p></div>
<div><h4>Pause</h4><p>2–4 weeks.</p></div>
<div><h4>Rechallenge</h4><p>Lower / other / alternate.</p></div>
<div><h4>Add</h4><p>Ezetimibe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Atorvastatin is the statin on the essential list; ezetimibe and newer agents are not generally available — rechallenge with low-dose or alternate-day atorvastatin is the main strategy ${LB.loc()}. Explain benefits clearly — stopping after MI or stroke greatly increases risk ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Blinded trials show most muscle symptoms on statins also occur on placebo (nocebo effect) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Possible mitochondrial and coenzyme Q10 effects; risk rises with high dose, interacting drugs (CYP3A4 inhibitors with simvastatin/atorvastatin), hypothyroidism, older age, low body weight, renal/hepatic impairment ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definitions vary (NLA, EAS, ILEP); thresholds for CK and number of statins tried differ.${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Symmetrical proximal aches, cramps, weakness, often within weeks of starting or dose increase.</li><li>Red flags: severe weakness, dark urine, CK &gt; 10× ULN — rhabdomyolysis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypothyroidism, vitamin D deficiency, polymyalgia rheumatica, inflammatory myositis (incl. statin-induced necrotising autoimmune myopathy), exercise, fibromyalgia, osteoarthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CK if symptoms (baseline before starting helps); TSH; vitamin D; renal and liver function.</li><li>Persistent weakness with high CK after stopping → anti-HMGCR antibodies, neurology.</li></ul>
` },

{ id: "staging", title: "SAMS assessment tool", html: `
<p>Enter CK and symptom details: the tool suggests the next step.</p>
<div class="calc" data-calc="samscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain nocebo effect and benefits; review interacting drugs.${r(2)}</li><li>CK &lt; 4× ULN, tolerable: continue or reduce dose. Intolerable or CK 4–10×: stop, recheck in 2–6 weeks; rechallenge when resolved ${LB.exp()}.</li><li>Rechallenge: lower dose, different statin (rosuvastatin/pravastatin), or intermittent atorvastatin/rosuvastatin 1–3×/week.${r(2)}</li><li>Not at target: add ezetimibe; then bempedoic acid, PCSK9 inhibitor or inclisiran where available.${r(1,3)}</li><li>CK &gt; 10× ULN or rhabdomyolysis: stop; fluids; do not rechallenge with same agent at high dose.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("atorvastatin")}; ezetimibe and rosuvastatin (plain text where not listed). Avoid coenzyme Q10 claims — evidence weak ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults, CKD: start low.</li><li>Patients on macrolides, azoles, HIV protease inhibitors: pause or switch statin.</li><li>Asian ancestry: higher rosuvastatin levels — start low dose ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Post-MI patient stopped statin for aches", "Explain risk, rechallenge low dose"],["Clarithromycin started on simvastatin", "Pause statin during course"],["Weakness persists 3 months after stopping, CK 3000", "Immune-mediated necrotising myopathy — neurology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rhabdomyolysis (rare), statin-induced autoimmune myopathy (very rare); cardiovascular events after stopping.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 4–12 weeks after rechallenge with lipid profile; target LDL per risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Muscle symptoms on statin", [F.s("Severity, CK, TSH, drugs"), F.a, F.d("CK &gt; 10× ULN or weakness/dark urine?"), F.b([["Yes", F.e("Stop; rhabdomyolysis care")], ["No", F.e("Pause, then rechallenge lower/other/intermittent; add ezetimibe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Permanent stop after first aches", "Lost CV protection", "Structured rechallenge"],["No CK/TSH", "Missed myopathy/hypothyroid", "Check"],["Ignoring interactions", "Myopathy", "Review drugs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common statin side effect complaint?", "Muscle aches.")}
${qa("Intern/MO", "Rechallenge options?", "Lower dose, different statin, intermittent dosing.")}
${qa("Specialist", "Partial vs complete intolerance?", "Partial: cannot tolerate dose needed for target; complete: no statin tolerated.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACC summary. NLA 2022 definition of statin intolerance (via search summary). <a href="https://www.acc.org/latest-in-cardiology/articles/2022/08/08/12/27/nla-2022-definition-of-statin-intolerance" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-2">VA PBM Academic Detailing. Statin intolerance provider guide (via search summary). <a href="https://www.pbm.va.gov/PBM/AcademicDetailingService/Documents/508/10-1695_Dyslipidemia_Provider_StatinIntolerance_P97132.pdf" target="_blank" rel="noopener">VA</a></li>
<li id="ref-3">Statin intolerance review (PMC10125408) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10125408" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">NLA. Statin intolerance infographic (via search summary). <a href="https://www.lipid.org/wp-content/uploads/nla_statinintolerance_infographic_v2.pdf" target="_blank" rel="noopener">NLA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, rechallenge, non-statins", "<span class='warn'>Search summary</span>", "NLA/VA"],["CK thresholds, nocebo data", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "samscalc"]], "qc")}
` }
]
});
