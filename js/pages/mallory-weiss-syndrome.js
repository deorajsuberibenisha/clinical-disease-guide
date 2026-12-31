/* Mallory-Weiss tear — NEW (batch N-387, 22 Dec 2026). Related: ugib-adult, oesophageal-perforation, alcohol-intoxication, hyperemesis-preg, nausea-vomiting-adult, cyclical-vomiting, perforated-peptic-ulcer, alcohol-adult, stress-ulcer-prophylaxis, major-haemorrhage. Sources (search summaries): StatPearls Mallory-Weiss syndrome (up to 90% resolve, endoscopy 12–24 h, PPI, endotherapy for active bleeding, mechanical > injection); international multicentre cohort (Thieme a-1784-0655 — 42% endotherapy, mostly epinephrine, lower rebleeding, similar mortality to PUB); RCT haemoclips vs band ligation (PMC2701530); PMC9106442; BMJ Best Practice references; tulip-bundle rescue case. Clinical history, risk factors, GBS outpatient, Boerhaave distinction, transfusion threshold, embolisation recalled, marked. Calculator: mwcalc. */
registerPage({
id: "mallory-weiss-syndrome",
title: "Mallory-Weiss tear",
subtitle: "StatPearls and multicentre studies (via search summary): mucosal tear at the gastro-oesophageal junction after retching; up to 90% stop bleeding spontaneously; endoscopy within 12–24 hours; no active bleeding — high-dose PPI, no endoscopic therapy; active bleeding — endoscopic haemostasis first-line, > 90% success; mechanical methods (clips, band ligation) better than injection alone; ESGE — endotherapy only for actively bleeding tears; RCT — endoscopic haemoclips and band ligation equally effective; multicentre cohort — younger patients, lower rebleeding than peptic ulcer, similar mortality. Recalled: classic history — alcohol binge, hyperemesis, gastroenteritis, then haematemesis; risk factors hiatus hernia, portal hypertension (more bleeding), anticoagulants; Glasgow-Blatchford score 0 allows outpatient care; differentials Boerhaave (chest pain, surgical emphysema — CT), peptic ulcer, varices; antiemetics; transfusion threshold Hb 70 g/L (80 with cardiac disease); angiographic embolisation if endoscopy fails;",
age: "Adults (also adolescents, pregnancy with hyperemesis)", specs: ["gi","emerg"],
keywords: ["Mallory-Weiss tear","Mallory-Weiss syndrome","vomiting blood after retching","haematemesis after vomiting","oesophageal tear","gastro-oesophageal junction tear","alcohol vomiting blood"],
related: ["ugib-adult","oesophageal-perforation","alcohol-intoxication","hyperemesis-preg","nausea-vomiting-adult","cyclical-vomiting","perforated-peptic-ulcer","alcohol-adult","stress-ulcer-prophylaxis","major-haemorrhage"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Vomiting fresh blood after repeated retching — typically after an alcohol binge, gastroenteritis or pregnancy sickness — is often a Mallory-Weiss tear at the junction of the gullet and stomach; most stop on their own: resuscitate as needed, score with Glasgow-Blatchford (very low scores can go home), give a PPI and antiemetic, endoscope within 24 hours, and treat active bleeding with clips or bands; chest pain with crackling under the skin suggests a full-thickness tear (Boerhaave) — get a CT.${r(1,2)}</p>
<div class="glance">
<div><h4>Story</h4><p>Retching, then blood.</p></div>
<div><h4>Most</h4><p>Stop alone.</p></div>
<div><h4>Score</h4><p>Glasgow-Blatchford.</p></div>
<div><h4>Scope</h4><p>Within 24 h.</p></div>
<div><h4>Active</h4><p>Clips/bands.</p></div>
<div><h4>Chest pain</h4><p>Boerhaave? CT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, alcohol (ara) binges are a common trigger; most patients settle with observation, PPI and antiemetics at district hospitals, but refer those with ongoing bleeding, shock or liver disease to a hospital with endoscopy (JDWNRH, Gelephu, Mongar) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Causes about 5–10% of upper GI bleeds (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sudden rise in intra-abdominal pressure against a closed glottis tears the mucosa at the cardia; submucosal arteries bleed.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which haemostatic technique; endotherapy for non-bleeding tears with visible vessel.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Haematemesis after retching/vomiting.</li><li>Usually small volume; melaena possible.</li><li>Shock uncommon (more with portal hypertension).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Boerhaave syndrome, peptic ulcer, varices, oesophagitis, swallowed blood (epistaxis).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, urea, LFTs, coagulation, group and save.</li><li>Glasgow-Blatchford score.</li><li>Endoscopy; CT chest if Boerhaave suspected.</li></ul>
` },

{ id: "staging", title: "MWT tool", html: `
<p>Enter values: the tool calculates the Glasgow-Blatchford score and advises.</p>
<div class="calc" data-calc="mwcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitation; restrictive transfusion (Hb &lt; 70 g/L).${r(1,2)}</li><li>PPI, antiemetic (ondansetron).</li><li>Endoscopy within 24 h; clips/band ligation ± adrenaline injection for active bleeding.</li><li>Embolisation if endoscopy fails.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; ${dr("ondansetron")}; treat alcohol withdrawal if needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy (hyperemesis): endoscopy safe if needed.</li><li>Cirrhosis: higher bleeding, exclude varices.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young man, streaks of blood after binge, GBS 0", "Outpatient, PPI"],["Ongoing haematemesis, tachycardia", "Resuscitate, urgent endoscopy"],["Chest pain, subcutaneous emphysema", "CT — Boerhaave"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rebleeding, perforation (rare), aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Address alcohol use; usually no further endoscopy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haematemesis after retching", [F.s("ABC, Glasgow-Blatchford"), F.a, F.d("GBS 0–1?"), F.b([["Yes", F.e("Outpatient, PPI")], ["No", F.e("Admit, endoscopy 24 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing Boerhaave", "Mediastinitis", "Chest pain → CT"],["Admitting all", "Unneeded stay", "Use GBS"],["Not addressing alcohol", "Recurrence", "Brief intervention"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic history?", "Retching then haematemesis.")}
${qa("Intern/MO", "How many stop spontaneously?", "Up to 90%.")}
${qa("Specialist", "Best haemostasis?", "Mechanical (clips/bands).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls — Mallory-Weiss syndrome (via search summary). <a href="https://www.statpearls.com/point-of-care/24693" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Multicentre cohort of Mallory-Weiss tears (via search summary). <a href="https://www.thieme-connect.de/products/ejournals/html/10.1055/a-1784-0655" target="_blank" rel="noopener">Thieme</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Natural history, endotherapy", "<span class='warn'>Search summary</span>", "StatPearls, cohort"],["GBS, transfusion, Boerhaave", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mwcalc"]], "qc")}
` }
]
});
