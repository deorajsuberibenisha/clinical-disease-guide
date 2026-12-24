/* Mesenteric venous thrombosis (MVT) — NEW (batch N-318, 22 Dec 2026). Related: mesenteric-ischaemia, portal-vein-thrombosis, inherited-thrombophilia, vte-adult, mpn-polycythaemia, pancreatitis-adult, cirrhosis-adult, budd-chiari-syndrome, short-bowel-syndrome, acute-abdomen-adult. Sources (search summaries): ESVS 2017 Clinical Practice Guidelines on diseases of mesenteric arteries and veins (Björck/Kolh, EJVES — title only retrieved); StatPearls MVT (CT diagnoses ~90%); splanchnic vein thrombosis reviews (Thromb Haemost — JAK2 76–93% overt MPN; up to 26% without; screen if no cirrhosis/malignancy; anticoagulation mainstay; thrombolysis/thrombectomy for uncontrolled ischaemia; 3–6 months transient factors; Thieme a-2749-6835, a-2232-5480). Proportion, causes, surgery, prognosis recalled, marked. Calculator: mvtcalc. */
registerPage({
id: "mesenteric-venous-thrombosis",
title: "Mesenteric venous thrombosis (MVT)",
subtitle: "Thrombosis of the superior mesenteric vein, alone or with portal or splenic veins; about 15% of acute mesenteric ischaemia (recalled). Causes (recalled): thrombophilia, myeloproliferative neoplasm, cirrhosis/portal hypertension, pancreatitis, intra-abdominal infection, surgery, malignancy, OCP/pregnancy. JAK2 (via search summary): JAK2 V617F is found in up to about 26% of splanchnic vein thrombosis without overt MPN; screen when there is no cirrhosis or malignancy. Diagnosis and treatment (via search summary): Contrast CT in the portal venous phase diagnoses about 90%; Anticoagulation is the mainstay; Thrombolysis or thrombectomy only for ischaemia not controlled by anticoagulation; Duration: 3–6 months for transient factors, longer if persistent; Recalled: immediate heparin; surgery for peritonitis or infarction, with second-look laparotomy; better prognosis than arterial ischaemia; long-term anticoagulation for MPN or thrombophilia.",
age: "Adults (40–60)", specs: ["gi","surg","medicine"],
keywords: ["mesenteric venous thrombosis","superior mesenteric vein thrombosis","abdominal pain out of proportion","portal venous phase CT","splanchnic vein thrombosis JAK2","myeloproliferative neoplasm thrombosis","anticoagulation heparin mesenteric","bowel infarction second look","thrombolysis mesenteric vein","pancreatitis venous thrombosis","thrombophilia screen abdominal","duration anticoagulation provoked"],
related: ["mesenteric-ischaemia","portal-vein-thrombosis","inherited-thrombophilia","vte-adult","mpn-polycythaemia","pancreatitis-adult","cirrhosis-adult","budd-chiari-syndrome","short-bowel-syndrome","acute-abdomen-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Subacute abdominal pain out of proportion to examination in someone with a clotting risk (thrombophilia, MPN, cirrhosis, pancreatitis, OCP) suggests mesenteric venous thrombosis — confirm with portal-venous phase CT, start heparin immediately, operate for peritonitis or infarction, reserve thrombolysis/thrombectomy for ischaemia progressing despite anticoagulation, screen for JAK2 and thrombophilia, and anticoagulate 3–6 months or long term if the cause persists.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Out of proportion.</p></div>
<div><h4>CT</h4><p>Venous phase.</p></div>
<div><h4>Rx</h4><p>Heparin now.</p></div>
<div><h4>Surgery</h4><p>Peritonitis.</p></div>
<div><h4>Screen</h4><p>JAK2.</p></div>
<div><h4>Duration</h4><p>3–6 mo or long.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT is available at regional referral hospitals; start heparin on suspicion and refer to surgical centres; JAK2 testing may need sending abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mortality lower than arterial ischaemia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Venous outflow obstruction → bowel wall oedema → haemorrhagic infarction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of endovascular therapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, nausea, diarrhoea, GI bleeding, peritonitis late.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Arterial mesenteric ischaemia, pancreatitis, obstruction, IBD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT portal venous phase, lactate (late), FBC, JAK2, thrombophilia (after acute phase), liver assessment.</li></ul>
` },

{ id: "staging", title: "MVT tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="mvtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anticoagulation; surgery if infarction.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>unfractionated heparin; ${dr("enoxaparin")}; ${dr("warfarin")}; ${dr("apixaban")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cirrhosis: anticoagulate if no contraindication; varices screen.</li><li>Pregnancy: LMWH.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SMV thrombus, soft abdomen", "Heparin; observe"],["Peritonitis", "Laparotomy + heparin"],["Worsening despite heparin", "Thrombolysis/thrombectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infarction, short bowel, stricture, portal hypertension.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Anticoagulation clinic; repeat CT; cause workup.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected MVT", [F.s("CT venous phase; heparin"), F.a, F.d("Peritonitis/infarction?"), F.b([["Yes", F.e("Surgery ± second look")], ["No", F.e("Anticoagulation; endovascular if worsens")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Arterial-phase CT only", "Missed MVT", "Venous phase"],["Delay heparin", "Infarction", "Start early"],["No JAK2", "Missed MPN", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Imaging phase?", "Portal venous.")}
${qa("Intern/MO", "First treatment?", "Heparin.")}
${qa("Specialist", "Hidden cause to test?", "JAK2 MPN.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESVS 2017 mesenteric guideline (via search summary). <a href="https://angiolsurgery.org/society/organisations/esvs/guidelines/Disease-of-Mesenteric-Arteries-and-Veins-2017.pdf" target="_blank" rel="noopener">ESVS</a></li>
<li id="ref-2">StatPearls MVT (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/25022" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">Splanchnic vein thrombosis review (via search summary). <a href="https://www.thieme-connect.de/products/ejournals/pdf/10.1055/a-2232-5480.pdf" target="_blank" rel="noopener">Thieme</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CT, anticoagulation, JAK2", "<span class='warn'>Search summary</span>", "Reviews"],["Causes, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mvtcalc"]], "qc")}
` }
]
});
