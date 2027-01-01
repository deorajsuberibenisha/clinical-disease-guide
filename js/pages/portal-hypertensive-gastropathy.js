/* Portal hypertensive gastropathy — NEW (batch N-458, 22 Dec 2026). Related: gastric-antral-vascular-ectasia, cirrhosis-adult, mallory-weiss-syndrome, iron-deficiency-without-anaemia, vitamin-b12-deficiency, sepsis-adult, colorectal-cancer-adult, coeliac-malabsorption, oesophageal-cancer-adult, microscopic-colitis. Sources (search summaries): PMC4733466 and PMC4528620 reviews (diagnosis by oesophagogastroduodenoscopy; two-category classification with Baveno III as reference; mosaic-like or reticular mucosal pattern; most patients asymptomatic with a significant number having chronic bleeding and iron deficiency anaemia and acute haemorrhage less common; non-selective beta-blockers as main therapy with propranolol reducing recurrent bleeding in a randomised trial; somatostatin and octreotide studied; iron replacement and transfusion as needed); PMC6499294; Baveno consensus defining clinically significant portal hypertension as a hepatic venous pressure gradient of 10 mmHg or more. Sources are reviews, not current guidelines, and no current Baveno treatment statement was found. The status as the commonest missed cause of iron deficiency in cirrhosis, the treatment-changing distinction from gastric antral vascular ectasia by site, pattern and response, worsening after band ligation, the practical role of intravenous iron and of shunting, and the management of acute bleeding recalled, marked. Calculator: phgcalc. */
registerPage({
id: "portal-hypertensive-gastropathy",
title: "Portal hypertensive gastropathy",
subtitle: "Reviews (via search summary): the simplest way to make the diagnosis is by oesophagogastroduodenoscopy, grading uses a two-category system and most experts recommend a two-category classification, with the Baveno III consensus the reference for it, and the endoscopic appearance is usually described as a mosaic-like or reticular pattern in the mucosa; most patients are asymptomatic, but a significant number have symptoms related to chronic gastrointestinal bleeding and chronic blood loss or iron deficiency anaemia, while acute haemorrhage is less common; non-selective beta-blockers are the main drug therapy, with one review noting that propranolol reduced recurrent bleeding in a randomised controlled trial, and somatostatin and octreotide have also been studied, while iron deficiency anaemia from chronic bleeding may require iron replacement therapy and transfusions are used when needed; the Baveno consensus mainly defines portal hypertension and staging rather than treatment of this condition specifically, defining clinically significant portal hypertension as a hepatic venous pressure gradient of 10 mmHg or more; the sources are reviews rather than current guidelines and no current Baveno statement on treatment of this condition was found. Recalled: the reason this diagnosis matters in practice is that it is the commonest missed cause of iron deficiency anaemia in a patient with cirrhosis, where the endoscopy report mentions varices and the mosaic mucosa is noted in passing, the iron deficiency is attributed to the varices, and the patient is transfused repeatedly without the real source being addressed; the distinction from gastric antral vascular ectasia is the one that changes treatment and is frequently confused — this condition affects the FUNDUS and body in a diffuse mosaic or snakeskin pattern, is caused by portal pressure and responds to non-selective beta-blockers and to anything that lowers portal pressure including transjugular intrahepatic portosystemic shunt, while gastric antral vascular ectasia affects the ANTRUM in linear red stripes, is not driven by portal pressure, does not respond to beta-blockers and is treated endoscopically with argon plasma coagulation; the severity tracks with the severity of liver disease and with previous variceal band ligation, which can worsen it by diverting flow; the practical management is therefore a non-selective beta-blocker titrated to heart rate as for variceal prophylaxis, iron replacement that is often best given intravenously because oral absorption is poor and tolerance low, and consideration of shunting or transplantation for refractory bleeding; and acute bleeding from it is managed with octreotide or terlipressin and blood products rather than endoscopic therapy, which is usually ineffective because the bleeding is diffuse.",
age: "Adults", specs: ["gi","medicine"],
keywords: ["portal hypertensive gastropathy","mosaic or snakeskin mucosa","iron deficiency anaemia in cirrhosis","non-selective beta blocker","distinguishing it from gastric antral vascular ectasia","fundus and body not antrum","worsened by band ligation","diffuse bleeding"],
related: ["gastric-antral-vascular-ectasia","cirrhosis-adult","mallory-weiss-syndrome","iron-deficiency-without-anaemia","vitamin-b12-deficiency","sepsis-adult","colorectal-cancer-adult","coeliac-malabsorption","oesophageal-cancer-adult","microscopic-colitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The commonest missed cause of iron deficiency anaemia in cirrhosis: a mosaic or snakeskin mucosa in the FUNDUS and body, noted in passing on an endoscopy report while the anaemia is blamed on varices. Distinguish it from gastric antral vascular ectasia, which affects the ANTRUM in red stripes, does not respond to beta-blockers and needs argon plasma coagulation.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Mosaic mucosa.</p></div>
<div><h4>Site</h4><p>Fundus, body.</p></div>
<div><h4>Bleeds</h4><p>Slowly.</p></div>
<div><h4>Treat</h4><p>Beta-blocker.</p></div>
<div><h4>Iron</h4><p>Often intravenous.</p></div>
<div><h4>Not</h4><p>Antral ectasia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, when a patient with cirrhosis has iron deficiency anaemia, read the endoscopy report again for a mosaic or snakeskin mucosa rather than assuming the varices are the cause. Start ${dr("propranolol")} or ${dr("carvedilol")} titrated to heart rate, and give ${dr("iron_sucrose")} where oral iron is poorly absorbed or tolerated. Note that band ligation can worsen this condition ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mucosal consequence of portal hypertension, tracking liver disease severity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Raised portal pressure causes mucosal and submucosal vascular ectasia with impaired mucosal defence; diverting flow after band ligation can worsen it.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No current guideline statement on treatment was found.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Mosaic-like, reticular or snakeskin mucosa in the fundus and body, with red spots in severe disease.</li><li>Usually asymptomatic; chronic blood loss with iron deficiency anaemia in a significant number; acute haemorrhage less common.</li><li>Severity tracks the severity of liver disease and may worsen after variceal band ligation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Gastric antral vascular ectasia", "ANTRAL red stripes; no response to beta-blockers; argon plasma coagulation"],["Gastric varices", "Discrete submucosal veins in fundus"],["Erosive gastritis", "Drug or Helicobacter history; different appearance"],["Peptic ulcer", "Discrete ulcer on endoscopy"],["Angiodysplasia", "Discrete lesions, often small bowel or colon"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Oesophagogastroduodenoscopy with a deliberate look at the fundus and body, graded in two categories.</li><li>Full blood count, ferritin and iron studies, faecal occult blood where relevant.</li><li>Assessment of liver disease severity and portal pressure; exclude other bleeding sources.</li></ul>
` },

{ id: "staging", title: "Portal hypertensive gastropathy tool", html: `
<p>Enter haemoglobin and ferritin and note endoscopic findings: the tool separates it from antral ectasia and sets treatment.</p>
<div class="calc" data-calc="phgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Non-selective beta-blocker, ${dr("propranolol")} or ${dr("carvedilol")}, titrated as for variceal prophylaxis; propranolol reduced recurrent bleeding in a randomised trial.${r(1,2)}</li><li>Iron replacement, often intravenous because oral absorption is poor and tolerance low; transfuse when needed.</li><li>Acute bleeding: ${dr("octreotide")} or terlipressin with blood products; endoscopic therapy is usually ineffective because the bleeding is diffuse.</li><li>Consider transjugular intrahepatic portosystemic shunt or transplantation for refractory bleeding.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Anything that lowers portal pressure helps; argon plasma coagulation does not, unlike in antral ectasia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients after band ligation: the gastropathy may worsen.</li><li>Patients with decompensated disease: severity parallels liver function.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anaemia blamed on varices", "Reread the report for mosaic mucosa"],["Antral red stripes instead", "That is gastric antral vascular ectasia — argon plasma coagulation"],["Refractory bleeding", "Consider shunting or transplantation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic anaemia requiring repeated transfusion, acute haemorrhage, complications of cirrhosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor haemoglobin and iron studies; reassess at surveillance endoscopy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Iron deficiency anaemia in cirrhosis", [F.s("Endoscopy with a deliberate look at fundus, body and antrum; iron studies"), F.a, F.d("Mosaic mucosa in fundus and body?"), F.b([["Yes", F.e("Portal hypertensive gastropathy: beta-blocker, iron replacement, consider shunting if refractory")], ["No", F.e("Antral red stripes suggest gastric antral vascular ectasia: argon plasma coagulation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming the varices", "The real source untreated", "Look for mosaic mucosa"],["Beta-blockers for antral ectasia", "Ineffective", "Distinguish by site and pattern"],["Oral iron alone", "Poor absorption and tolerance", "Use intravenous iron"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which part of the stomach is affected?", "Fundus and body.")}
${qa("Intern/MO", "Which drug class is used?", "Non-selective beta-blockers.")}
${qa("Specialist", "How does it differ from antral vascular ectasia in treatment?", "That needs argon plasma coagulation, not beta-blockade.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Portal hypertensive gastropathy: review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4733466" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Portal hypertensive gastropathy and gastric antral vascular ectasia (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4528620" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Endoscopic diagnosis and two-category grading, symptom profile, beta-blocker evidence, iron and transfusion advice, portal pressure definition", "<span class='warn'>Search summary</span>", "Reviews"],["Status as the commonest missed cause of iron deficiency in cirrhosis, distinction from antral ectasia by site and response, worsening after band ligation, intravenous iron, acute bleeding management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phgcalc"]], "qc")}
` }
]
});
