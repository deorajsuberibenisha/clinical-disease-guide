/* Barrett's oesophagus — NEW (batch N-184, 22 Dec 2026). Related: gerd-adult, oesophageal-cancer-adult, achalasia-dysphagia, obesity-adult, tobacco-dependence, apd-adult, cancer-warning-adult, eosinophilic-oesophagitis. Sources (search summaries): BSG guideline on Barrett's oesophagus (PubMed 24165758) and BSG LGD revision (Gut 2024 gutjnl-2023-331557): ablation (preferably RFA) appropriate for LGD; if not ablated, 6-monthly surveillance. NICE NG231 (2023): surveillance with high-resolution white-light endoscopy and Seattle biopsies every 2–3 years for ≥ 3 cm, 3–5 years for &lt; 3 cm with intestinal metaplasia; ablation of residual Barrett's after endoscopic resection for HGD. ACG 2022 (PMC10259184, PMC10245082): non-endoscopic screening acceptable, liberalised short-segment intervals, structured post-ablation surveillance; Prague classification, 4-quadrant biopsies every 2 cm (1 cm if prior dysplasia). ESGE 2023 (Endoscopy 55:1124): 3–10 cm → 3 years; ablation for LGD confirmed on 2 endoscopies by expert pathologist; complete eradication after ER of any dysplasia/EAC. Annual cancer risk ~0.1–0.3%/yr non-dysplastic, PPI, aspirin chemoprevention (AspECT), Cytosponge, &lt; 1 cm not Barrett's, stop surveillance when unfit recalled, marked. Calculator: barrettcheck. */
registerPage({
id: "barretts-oesophagus",
title: "Barrett's oesophagus",
subtitle: "Barrett's oesophagus is replacement of the normal squamous lining of the distal oesophagus by columnar epithelium, with intestinal metaplasia, caused by chronic reflux. It is the precursor of oesophageal adenocarcinoma. Risk factors are male sex, age over 50, white ethnicity, obesity, smoking, long-standing GORD and family history. It is described by the Prague C&M criteria and biopsied using the Seattle protocol. Surveillance depends on segment length: every 3–5 years if under 3 cm, every 2–3 years if 3 cm or more (BSG/NICE). Confirmed low-grade dysplasia is treated by ablation, and high-grade dysplasia or early cancer by endoscopic resection then ablation.",
age: "Adults over 50, men 2–3:1", specs: ["gi","medicine"],
keywords: ["Barrett's oesophagus","Barrett esophagus","intestinal metaplasia oesophagus","oesophageal adenocarcinoma risk","Prague criteria","Seattle protocol","Barrett surveillance","low-grade dysplasia","high-grade dysplasia","radiofrequency ablation","endoscopic mucosal resection","reflux complication"],
related: ["gerd-adult","oesophageal-cancer-adult","achalasia-dysphagia","obesity-adult","tobacco-dependence","apd-adult","cancer-warning-adult","eosinophilic-oesophagitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Surveillance: ≥ 3 cm every 2–3 years, &lt; 3 cm every 3–5 years (NICE/BSG);${r(2)} confirmed LGD → ablation;${r(1,3)} HGD/early cancer → endoscopic resection then ablation.${r(2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Chronic reflux.</p></div>
<div><h4>Describe</h4><p>Prague C&amp;M.</p></div>
<div><h4>Biopsy</h4><p>Seattle protocol.</p></div>
<div><h4>No dysplasia</h4><p>Surveillance.</p></div>
<div><h4>LGD</h4><p>Ablation.</p></div>
<div><h4>HGD</h4><p>EMR + RFA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Endoscopy reports should state Prague C&amp;M length; take Seattle biopsies at JDWNRH so a pathologist can grade dysplasia ${LB.loc()}. Dysplasia needs review by an experienced pathologist; endoscopic therapy may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found in ~5–15% of patients with chronic reflux; non-dysplastic progression to cancer ~0.1–0.3%/year ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acid and bile reflux → columnar metaplasia (intestinal type) → dysplasia → adenocarcinoma (TP53 changes).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals differ (BSG/NICE, ACG, ESGE); screening criteria and non-endoscopic tests.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually reflux symptoms or none; alarm features (dysphagia, weight loss, bleeding, anaemia) suggest cancer.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Irregular Z-line (&lt; 1 cm), hiatus hernia, eosinophilic oesophagitis, reflux oesophagitis (re-scope after PPI).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>High-resolution endoscopy; Prague C (circumferential) and M (maximum) lengths; Seattle 4-quadrant biopsies every 2 cm plus targeted.${r(1)}</li><li>Re-scope after 8–12 weeks PPI if oesophagitis obscures.</li><li>Dysplasia confirmed by second GI pathologist.</li></ul>
` },

{ id: "staging", title: "Barrett tool", html: `
<p>Enter length and tick findings: the tool gives the plan.</p>
<div class="calc" data-calc="barrettcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All: PPI for reflux symptoms/oesophagitis; weight loss, smoking cessation.</li><li>Non-dysplastic: surveillance by length (not if unfit for therapy).${r(2)}</li><li>Indefinite for dysplasia: optimise PPI, repeat at 6 months.</li><li>Confirmed LGD: RFA (or 6-monthly surveillance).${r(1)}</li><li>HGD/intramucosal cancer: endoscopic resection of visible lesions + ablation of residual Barrett's.${r(2,3)}</li><li>Invasive cancer: oesophageal cancer pathway.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; ${dr("aspirin")} (chemoprevention not routine).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail/limited life expectancy: stop surveillance.</li><li>Family history of Barrett/EAC: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["C2M4 non-dysplastic Barrett's", "Surveillance every 2–3 years"],["LGD confirmed by expert pathologist", "Radiofrequency ablation"],["Nodule with HGD", "Endoscopic resection then ablation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adenocarcinoma, stricture, ulceration; post-ablation stricture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Surveillance schedule; post-ablation surveillance by baseline dysplasia.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Columnar-lined oesophagus ≥ 1 cm", [F.s("Prague + Seattle biopsies"), F.a, F.d("Dysplasia?"), F.b([["None", F.e("Surveillance by length")], ["LGD", F.e("Confirm → ablation")], ["HGD/early cancer", F.e("Endoscopic resection + ablation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Random sparse biopsies", "Missed dysplasia", "Seattle protocol"],["Diagnosing Barrett's &lt; 1 cm", "Overdiagnosis", "Prague ≥ 1 cm"],["Surveillance in frail elderly", "No benefit", "Stop when unfit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Barrett's is a precursor of?", "Oesophageal adenocarcinoma.")}
${qa("Intern/MO", "How to describe length?", "Prague C&amp;M criteria.")}
${qa("Specialist", "Confirmed LGD management?", "Radiofrequency ablation (or 6-monthly surveillance).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BSG. Barrett's oesophagus guideline and LGD revision (Gut 2024) (via search summary). <a href="https://gut.bmj.com/content/gutjnl/early/2024/03/29/gutjnl-2023-331557.full.pdf" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-2">NICE NG231. Barrett's oesophagus and stage 1 oesophageal adenocarcinoma (via search summary). <a href="https://www.nice.org.uk/guidance/ng231/chapter/rationale-and-impact" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">ESGE. Barrett's oesophagus guideline 2023 (Endoscopy 55:1124) (via search summary). <a href="https://www.thieme-connect.de/products/ejournals/html/10.1055/a-2176-2440?lang=de" target="_blank" rel="noopener">Thieme</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Intervals, LGD ablation, ER + ablation", "<span class='warn'>Search summary</span>", "BSG/NICE/ESGE"],["Progression rates, chemoprevention", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "barrettcheck"]], "qc")}
` }
]
});
