/* Abdominal mass in adults: approach — NEW (batch N-242, 22 Dec 2026). Related: hepatomegaly-approach, splenomegaly-approach, colorectal-cancer-adult, ovarian-adult, aortic-aneurysm-dissection, renal-cell-carcinoma, gastric-cancer-adult, pancreatic-cancer, hcc-adult, acute-urinary-retention. Sources: no search run for this topic — content recalled from standard surgical texts (regional differential, spleen vs kidney features, Courvoisier law, Carnett sign) and NICE NG12 suspected cancer (unexplained abdominal mass), marked. Calculator: abdmasscalc. */
registerPage({
id: "abdominal-mass-adult",
title: "Abdominal mass in adults: approach",
subtitle: "First confirm it is a mass, not a full bladder, faeces, pregnancy or a normal structure (aorta in thin patients, a Riedel lobe of the liver, a palpable kidney), and a smaller abdominal wall lump (hernia, lipoma, rectus sheath haematoma: still palpable on tensing the abdominal wall, Carnett sign). Localise by region: Right upper quadrant: liver (hepatomegaly, HCC, metastases, hydatid or amoebic liver abscess, common in South Asia), gallbladder (Courvoisier: painless palpable gallbladder with jaundice suggests pancreatic or biliary cancer), right kidney; Epigastrium: gastric cancer, pancreatic cancer or pseudocyst, AAA (pulsatile and expansile), left lobe of liver; Left upper quadrant: spleen (moves with respiration, notch, cannot get above it: malaria, CML, myelofibrosis, portal hypertension, kala-azar), left kidney (ballotable, can get above it); Right iliac fossa: appendix mass or abscess, Crohn disease, caecal cancer, ileocaecal TB (South Asia), ovarian mass, transplanted kidney; Left iliac fossa: sigmoid cancer, diverticular mass, faeces (indents), ovarian; Suprapubic: bladder (retention: catheterise), uterus (pregnancy, fibroids), ovarian mass; Red flags: weight loss, anaemia, jaundice, obstruction, age over 50, pulsatile mass with pain (ruptured or symptomatic AAA: emergency), fever (abscess). Investigations: FBC, LFT, U&E, CRP, pregnancy test; Tumour markers only to support diagnosis (CA-125 with RMI for pelvic masses, AFP for liver, CEA, CA19-9); Ultrasound first. CT abdomen and pelvis; Biopsy or endoscopy as directed; NICE NG12: unexplained abdominal mass or splenomegaly needs urgent investigation (2-week pathway or direct imaging).",
age: "Adults", specs: ["surg","medicine","gi"],
keywords: ["abdominal mass","palpable abdominal mass","right upper quadrant mass","epigastric mass","splenomegaly vs kidney","right iliac fossa mass","ileocaecal TB","pulsatile abdominal mass AAA","pelvic mass ovarian","Courvoisier law","abdominal wall mass Carnett sign","urgent abdominal mass referral"],
related: ["hepatomegaly-approach","splenomegaly-approach","colorectal-cancer-adult","ovarian-adult","aortic-aneurysm-dissection","renal-cell-carcinoma","gastric-cancer-adult","pancreatic-cancer","hcc-adult","acute-urinary-retention"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Confirm it is a true mass (not bladder, faeces, pregnancy or abdominal wall); localise by region; pulsatile + pain = AAA emergency; spleen (can't get above, notch) vs kidney (ballotable); ultrasound then CT; unexplained mass → urgent cancer pathway; think TB and hydatid in South Asia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Exclude</h4><p>Bladder, faeces.</p></div>
<div><h4>Pulsatile</h4><p>AAA.</p></div>
<div><h4>LUQ</h4><p>Spleen vs kidney.</p></div>
<div><h4>RIF</h4><p>Caecum, TB, appendix.</p></div>
<div><h4>First test</h4><p>Ultrasound.</p></div>
<div><h4>Unexplained</h4><p>Urgent referral.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ultrasound is available at district hospitals, CT at JDWNRH and regional hospitals; abdominal TB, hydatid disease and gastric cancer are important causes in Bhutan — refer unexplained masses for CT and specialist review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Examination localises; imaging defines ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Organ enlargement, neoplasm, inflammatory mass, cyst, aneurysm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Direct CT vs ultrasound first.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Site, movement with respiration, pulsatility, tenderness, percussion note.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>By region: liver, gallbladder, stomach, pancreas, spleen, kidney, colon, ovary, uterus, bladder, aorta.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bloods, pregnancy test, ultrasound.</li><li>CT, markers, endoscopy, biopsy.</li></ul>
` },

{ id: "staging", title: "Abdominal mass tool", html: `
<p>Choose region and features: the tool suggests differential and tests.</p>
<div class="calc" data-calc="abdmasscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>By diagnosis; urgent pathway.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Per cause; ${dr("albendazole")} (hydatid, with surgery); anti-TB per programme.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: ovarian/uterine; pregnancy test.</li><li>Older: colorectal, AAA.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pulsatile mass, back pain, hypotension", "Ruptured AAA — vascular emergency"],["RIF mass, weight loss, fever, young", "Ileocaecal TB vs Crohn — CT, colonoscopy"],["Painless jaundice + palpable gallbladder", "Pancreatic head cancer — CT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rupture, obstruction, delayed cancer diagnosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per diagnosis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abdominal mass", [F.s("True mass? Region?"), F.a, F.d("Pulsatile with pain/shock?"), F.b([["Yes", F.e("AAA emergency")], ["No", F.e("Ultrasound → CT; urgent pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing full bladder", "Unneeded imaging", "Catheter/bladder scan"],["Confusing kidney with spleen", "Wrong work-up", "Get above, ballot"],["Delaying unexplained mass", "Late cancer", "Urgent pathway"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Spleen vs kidney?", "Spleen: notch, can't get above, moves with breathing.")}
${qa("Intern/MO", "Courvoisier law?", "Palpable gallbladder + jaundice ≠ gallstones.")}
${qa("Specialist", "Abdominal wall mass sign?", "Carnett sign.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG12. Suspected cancer: recognition and referral (recalled, not searched this batch). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">ESVS 2024 abdominal aortic aneurysm guideline (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/38242434/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">WHO. Echinococcosis fact sheet (recalled). <a href="https://www.who.int/news-room/fact-sheets/detail/echinococcosis" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Regional differential, signs, referral", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "abdmasscalc"]], "qc")}
` }
]
});
