/* Belching disorders (supragastric and gastric belching) — NEW (batch N-349, 22 Dec 2026). Related: gerd-adult, functional-dyspepsia, rumination-syndrome, ibs-adult, anxiety-adult, oesophageal-motility-disorders, eosinophilic-oesophagitis, bariatric-surgery-aftercare, health-anxiety, dyssynergic-defecation. Sources (search summaries): Belching disorders and rumination syndrome review (Digestion 2024, Karger — Rome IV classification; > 3 days/week; impedance distinguishes SGB vs GB); Saudi J Gastroenterol 2022 review (PMC9212115 — supragastric belching; speech therapy; explanation of behavioural disorder); Curr Treat Options Gastro 2020 (s11938-020-00276-0 — CBT rather than acid suppressants; anxiety association not causal); global 26-country survey (prevalence 1%); AGA clinical practice update on belching, bloating, distension; PMC7590068. Clinical pattern, overlap, diaphragmatic breathing, baclofen, red flags recalled, marked. Calculator: belchcalc. */
registerPage({
id: "belching-disorders",
title: "Belching disorders (supragastric and gastric belching)",
subtitle: "Bothersome belching more than 3 days a week (Rome IV). Supragastric belching (air sucked into the oesophagus and expelled at once, a learned behaviour) is far commoner than excessive gastric belching (via search summary). Via search summary: Global prevalence about 1%; impedance testing distinguishes the types; Treatment: explanation that it is behavioural, speech/behavioural therapy, CBT; acid suppression does not help supragastric belching; Recalled: Belching is often worse when talking or stressed and absent during sleep; Frequently coexists with GERD and functional dyspepsia; Diaphragmatic breathing; treat coexisting reflux; Baclofen for refractory gastric belching; Red flags (dysphagia, weight loss, vomiting) need endoscopy;",
age: "Adults (often young–middle-aged; anxiety association)", specs: ["gi","psych"],
keywords: ["belching disorder","supragastric belching","excessive gastric belching","aerophagia","Rome IV belching","impedance monitoring belching","speech therapy belching","diaphragmatic breathing","CBT functional GI","GERD overlap","baclofen belching","functional dyspepsia"],
related: ["gerd-adult","functional-dyspepsia","rumination-syndrome","ibs-adult","anxiety-adult","oesophageal-motility-disorders","eosinophilic-oesophagitis","bariatric-surgery-aftercare","health-anxiety","dyssynergic-defecation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Frequent, repetitive belching that is worse when talking or stressed and stops during sleep is usually supragastric belching — a learned habit of sucking air into the gullet: explain the mechanism, teach diaphragmatic breathing and speech- or behaviour-therapy techniques, offer CBT, treat coexisting reflux, avoid escalating acid suppression for belching alone, and endoscope only if there are red flags such as dysphagia, weight loss or vomiting.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Type</h4><p>Supragastric.</p></div>
<div><h4>Pattern</h4><p>Talking, stress.</p></div>
<div><h4>Sleep</h4><p>Absent.</p></div>
<div><h4>Treat</h4><p>Behavioural.</p></div>
<div><h4>Not</h4><p>More PPI.</p></div>
<div><h4>Red flags</h4><p>Endoscopy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, belching is often attributed to "gas" and treated with repeated antacids; explaining the air-swallowing mechanism is the key step ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1% prevalence (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Supragastric: diaphragm contraction draws air into oesophagus; gastric: transient LES relaxations venting swallowed air.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best behavioural therapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Up to 20 belches/minute, social distress, worse with attention.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GERD, rumination, functional dyspepsia, gastroparesis, H. pylori, cardiac (atypical).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; impedance if unclear; endoscopy for red flags.</li></ul>
` },

{ id: "staging", title: "Belching tool", html: `
<p>Enter details: the tool suggests type and plan.</p>
<div class="calc" data-calc="belchcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explanation; behavioural therapy; treat overlap.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")} only for coexisting reflux; ${dr("baclofen")} for refractory gastric belching (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After fundoplication: gas bloat — different problem.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dysphagia/weight loss", "Endoscopy"],["Regurgitation of food effortlessly", "Rumination syndrome"],["Severe anxiety", "Psychological therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Social impairment; worsened reflux.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bothersome belching", [F.s("Red flags? pattern"), F.a, F.d("Red flags?"), F.b([["No", F.e("Explain; behavioural therapy")], ["Yes", F.e("Endoscopy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating PPI", "No benefit", "Explain mechanism"],["Missing rumination", "Wrong therapy", "Ask regurgitation"],["Over-investigating", "Anxiety", "Positive diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commoner type?", "Supragastric.")}
${qa("Intern/MO", "During sleep?", "Absent.")}
${qa("Specialist", "Test to distinguish?", "Impedance monitoring.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Belching disorders and rumination review (via search summary). <a href="https://karger.com/dig/article/105/1/18/864318" target="_blank" rel="noopener">Karger</a></li>
<li id="ref-2">Supragastric belching review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9212115/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Belching treatment review (via search summary). <a href="https://link.springer.com/article/10.1007/s11938-020-00276-0" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Pattern, baclofen", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "belchcalc"]], "qc")}
` }
]
});
