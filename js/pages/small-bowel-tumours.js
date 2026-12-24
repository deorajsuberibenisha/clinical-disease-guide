/* Small bowel tumours — NEW (batch N-325, 22 Dec 2026). Related: small-bowel-bleeding, gist, neuroendocrine-tumours, crohns-adult, coeliac-malabsorption, non-hodgkin-lymphoma, bowel-obstruction-adult, lynch-syndrome, anaemia-adult, insulinoma. Sources (search summaries): Small bowel cancer review (PMC7489287 — adenocarcinoma, NET, GIST, lymphoma, sarcoma; NET now most frequent, ileum; adenocarcinoma duodenum; age 60–68; Crohn RR 17–41; coeliac lymphoma/SBA; FAP; surgery mainstay; targeted GIST; SSA for NET); Canadian Cancer Society (obstruction, often spread at diagnosis; ~10% asymptomatic); EMJ Reviews overview; Curr Treat Options Oncol 2023 (s11864-023-01058-3); PubMed 24637026, 36826686. Presentation, enterography, capsule caution, enteroscopy recalled, marked. Calculator: sbtcalc. */
registerPage({
id: "small-bowel-tumours",
title: "Small bowel tumours",
subtitle: "Rare but rising (via search summary). Main types: Neuroendocrine tumours (now commonest, ileum); Adenocarcinoma (duodenum); GIST (jejunum/ileum ~30%); Lymphoma; Risk factors (via search summary): Crohn's disease (RR 17–41 for ileal adenocarcinoma), coeliac disease (lymphoma, adenocarcinoma), FAP and other syndromes. Recalled presentation: vague pain, obstruction, intussusception in adults, occult bleeding and iron deficiency, weight loss, carcinoid syndrome with liver metastases; often advanced at diagnosis. Recalled investigations: CT/MR enterography, capsule endoscopy (avoid if strictures), device-assisted enteroscopy for biopsy. Treatment (via search summary): surgery for localised disease, imatinib for GIST, somatostatin analogues for NET.",
age: "Adults (60s)", specs: ["gi","onc","surg"],
keywords: ["small bowel tumour","small intestine cancer","small bowel adenocarcinoma duodenum","ileal neuroendocrine tumour","carcinoid syndrome","GIST jejunum","small bowel lymphoma coeliac","Crohn small bowel cancer","adult intussusception tumour","obscure GI bleeding iron deficiency","capsule endoscopy","CT enterography"],
related: ["small-bowel-bleeding","gist","neuroendocrine-tumours","crohns-adult","coeliac-malabsorption","non-hodgkin-lymphoma","bowel-obstruction-adult","lynch-syndrome","anaemia-adult","insulinoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult with unexplained iron-deficiency anaemia after normal gastroscopy and colonoscopy, recurrent partial obstruction, adult intussusception or carcinoid symptoms may have a small bowel tumour — image with CT/MR enterography or capsule (if no stricture), biopsy by enteroscopy, and refer to an MDT: surgery for localised disease, imatinib for GIST, somatostatin analogues for NET, chemotherapy for lymphoma/adenocarcinoma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>NET.</p></div>
<div><h4>Duodenum</h4><p>Adenocarcinoma.</p></div>
<div><h4>Risk</h4><p>Crohn, coeliac.</p></div>
<div><h4>Clue</h4><p>Obscure bleed.</p></div>
<div><h4>Image</h4><p>Enterography.</p></div>
<div><h4>Treat</h4><p>Surgery ± targeted.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT is available at JDWNRH; capsule endoscopy and enteroscopy usually need referral; investigate unexplained iron deficiency fully in adults ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>&lt; 5% of GI cancers despite small bowel length (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rapid transit, dilute contents, lymphoid tissue may protect; chronic inflammation raises risk.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance in Crohn/coeliac.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, obstruction, bleeding, weight loss, flushing/diarrhoea (NET).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Crohn stricture, adhesions, angiodysplasia, NSAID enteropathy, metastases.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ferritin, CT/MR enterography, capsule, enteroscopy, chromogranin, urinary 5-HIAA.</li></ul>
` },

{ id: "staging", title: "Small bowel tumour tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="sbtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT; type-specific.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("octreotide")} (NET); imatinib (GIST); chemotherapy (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Long-standing Crohn: new obstruction may be cancer.</li><li>Refractory coeliac: lymphoma risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Adult intussusception", "Assume tumour; resect"],["Flushing, diarrhoea, liver lesions", "5-HIAA; NET pathway"],["Capsule retained", "Enteroscopy/surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obstruction, perforation, bleeding, metastases, carcinoid heart disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Type-specific imaging and markers.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Obscure bleeding or obstruction", [F.s("CT enterography"), F.a, F.d("Stricture/obstruction?"), F.b([["Yes", F.e("Avoid capsule; enteroscopy/surgery")], ["No", F.e("Capsule endoscopy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping at normal OGD/colonoscopy", "Missed tumour", "Small bowel study"],["Capsule with strictures", "Retention", "Patency/CT first"],["Iron only", "Delay", "Investigate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type now?", "NET.")}
${qa("Intern/MO", "Crohn-associated cancer?", "Ileal adenocarcinoma.")}
${qa("Specialist", "GIST drug?", "Imatinib.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Small bowel cancer review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7489287/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Canadian Cancer Society small intestine cancers (via search summary). <a href="https://cancer.ca/en/cancer-information/cancer-types/small-intestine/what-is-small-intestine-cancer/cancerous-tumours" target="_blank" rel="noopener">CCS</a></li>
<li id="ref-3">Small intestinal tumours overview (via search summary). <a href="https://www.emjreviews.com/wp-content/uploads/2018/02/Small-Intestinal-Tumours-An-Overview-on-Classification-Diagnosis-and-Treatment.pdf" target="_blank" rel="noopener">EMJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, risks, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Presentation, investigations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sbtcalc"]], "qc")}
` }
]
});
