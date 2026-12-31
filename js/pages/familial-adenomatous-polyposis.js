/* Familial adenomatous polyposis (FAP) — NEW (batch N-382, 22 Dec 2026). Related: colorectal-polyps, colorectal-cancer-adult, lynch-syndrome, desmoid-tumour, thyroid-cancer, hepatoblastoma, genetic-counselling, stoma-care, rectal-bleeding-child, iron-deficiency-without-anaemia. Sources (search summaries): MSD Manual FAP (colectomy soon after diagnosis, sigmoidoscopy from 10–12 in at-risk relatives, attenuated FAP timing); GeneReviews APC-associated polyposis (duodenal screening 20–25); ASGE 2020 (PubMed 32169282) and BJS guideline tables (Spigelman intervals, pouch/IRA surveillance, HD colonoscopy). Genetics, extracolonic features, thyroid/hepatoblastoma screening, IPAA vs IRA, MUTYH recalled, marked. Calculator: fapcalc. */
registerPage({
id: "familial-adenomatous-polyposis",
title: "Familial adenomatous polyposis (FAP)",
subtitle: "MSD Manual, GeneReviews, ACG/ASGE tables (via search summary): colectomy is standard soon after diagnosis — total proctocolectomy removes colorectal cancer risk; at-risk relatives without genetic testing — sigmoidoscopy yearly from about 10–12 years; high-definition colonoscopy preferred surveillance; duodenal surveillance from 20–25 (GeneReviews) or 25–30 (ACG), intervals by Spigelman stage (about 4 years stage 0, 2–3 I, 1–3 II, 6–12 months III, surgical evaluation IV); surgery for stage III with high-grade dysplasia, stage IV or cancer (pancreaticoduodenectomy or pancreas-sparing duodenectomy); attenuated FAP — colonoscopy from late teens/early 20s every 1–2 years; pouch surveillance from 12 months after surgery yearly; ileorectal anastomosis surveillance at ≤ 2-year intervals; desmoids are an extracolonic manifestation. Recalled: autosomal dominant APC mutation (about 25% de novo); hundreds–thousands of adenomas by teens, near 100% cancer by 40 untreated; extracolonic — duodenal/ampullary adenomas (leading cause of death after colectomy), fundic gland polyps, desmoid tumours (after surgery, mesenteric), osteomas, dental anomalies, CHRPE, thyroid papillary cancer (yearly ultrasound), hepatoblastoma in children; options — IPAA vs IRA (rectal sparing if few rectal polyps); genetic counselling and cascade testing; MUTYH-associated polyposis recessive;",
age: "Children (from 10–12) and adults", specs: ["gi","surg","onc","paeds"],
keywords: ["familial adenomatous polyposis","FAP","APC gene","attenuated FAP","Gardner syndrome","polyposis syndrome","prophylactic colectomy","Spigelman stage","duodenal adenoma FAP","MUTYH polyposis","hereditary colorectal cancer"],
related: ["colorectal-polyps","colorectal-cancer-adult","lynch-syndrome","desmoid-tumour","thyroid-cancer","hepatoblastoma","genetic-counselling","stoma-care","rectal-bleeding-child","iron-deficiency-without-anaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Familial adenomatous polyposis is an inherited (APC gene) condition in which hundreds of bowel polyps appear from the teenage years and almost always become cancer by 40 unless the colon is removed; screen at-risk children with genetic testing and yearly bowel endoscopy from 10–12, plan colectomy usually in the late teens or early 20s, and continue lifelong checks of the remaining rectum or pouch, the duodenum (the main later cancer risk), thyroid and desmoid tumours.${r(1,2)}</p>
<div class="glance">
<div><h4>Gene</h4><p>APC, dominant.</p></div>
<div><h4>Screen</h4><p>From 10–12.</p></div>
<div><h4>Surgery</h4><p>Colectomy.</p></div>
<div><h4>Then</h4><p>Duodenal scopes.</p></div>
<div><h4>Also</h4><p>Desmoid, thyroid.</p></div>
<div><h4>Family</h4><p>Cascade testing.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, APC genetic testing is sent abroad; when a young person has many polyps or a family history of early bowel cancer, arrange colonoscopy at JDWNRH, examine relatives, and plan surgery and lifelong surveillance with the surgical team ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 10,000; causes under 1% of colorectal cancers (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Germline APC loss deregulates Wnt/β-catenin signalling; second hit in each crypt produces adenomas.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age to start duodenal surveillance; IPAA vs IRA.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often none; rectal bleeding, diarrhoea, anaemia.</li><li>Osteomas, epidermoid cysts, dental anomalies, CHRPE, desmoids.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Attenuated FAP, MUTYH-associated polyposis, Lynch syndrome, juvenile polyposis, Peutz–Jeghers, serrated polyposis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>APC genetic testing (proband then cascade).</li><li>Colonoscopy/sigmoidoscopy; upper GI endoscopy with side-viewing duodenoscope.</li><li>Thyroid ultrasound; abdominal imaging for desmoids.</li></ul>
` },

{ id: "staging", title: "FAP tool", html: `
<p>Enter details: the tool suggests surveillance.</p>
<div class="calc" data-calc="fapcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prophylactic colectomy (IPAA or IRA) typically late teens–20s, sooner if high-grade dysplasia or many large polyps.${r(1,2)}</li><li>Lifelong pouch/rectal surveillance.</li><li>Duodenal surveillance by Spigelman stage.</li><li>Desmoids: specialist (observation, NSAIDs/sulindac, hormonal, chemo).</li><li>Genetic counselling for family.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug replaces surgery; NSAID chemoprevention specialist-only; ${dr("ferrous")} for anaemia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: hepatoblastoma screening in infancy (some centres).</li><li>Pregnancy: desmoid growth.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["15-year-old APC carrier with 200 polyps", "Plan colectomy"],["Post-colectomy, Spigelman IV", "Duodenal surgery"],["Mesenteric desmoid after surgery", "Specialist desmoid care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Colorectal, duodenal, thyroid cancers; desmoids; surgical complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pouch yearly; duodenum per stage; thyroid yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Family with FAP", [F.s("Genetic test at-risk child"), F.a, F.d("APC positive?"), F.b([["Yes", F.e("Endoscopy from 10–12; colectomy plan")], ["No", F.e("Population screening")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping surveillance after colectomy", "Duodenal/pouch cancer", "Lifelong"],["Not testing relatives", "Missed carriers", "Cascade testing"],["Ignoring desmoids", "Morbidity", "Specialist referral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "APC.")}
${qa("Intern/MO", "When start screening at-risk children?", "About 10–12 years.")}
${qa("Specialist", "Leading cause of death after colectomy?", "Duodenal cancer and desmoids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual — Familial adenomatous polyposis (via search summary). <a href="https://www.msdmanuals.com/professional/gastrointestinal-disorders/tumors-of-the-gastrointestinal-tract/familial-adenomatous-polyposis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">ASGE guideline on hereditary polyposis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32169282/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Colectomy, screening ages, Spigelman", "<span class='warn'>Search summary</span>", "MSD, ACG/ASGE"],["Extracolonic features, IPAA vs IRA", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fapcalc"]], "qc")}
` }
]
});
