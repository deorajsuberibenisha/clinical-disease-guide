/* Rectal bleeding (outpatient): approach — NEW (batch N-241, 22 Dec 2026). Related: haemorrhoids-adult, anal-fissure, lgib-adult, colorectal-cancer-adult, uc-adult, crohns-adult, colorectal-polyps, anal-cancer, perianal-abscess, rectal-prolapse. Sources (search summaries): NICE DG56 Quantitative faecal immunochemical testing to guide colorectal cancer pathway referral in primary care (2023): FIT (HM-JACKarc or OC-Sensor) for adults with signs/symptoms including ≥ 50 with unexplained rectal bleeding, and &lt; 50 with rectal bleeding plus unexplained abdominal pain or weight loss; rectal mass, unexplained anal mass or anal ulceration do not need FIT before referral; GPs may refer without positive FIT; offer FIT even after negative screening FIT; NICE HTG690 committee: threshold 10 µg Hb/g reference, higher thresholds more cost-effective; evidence gaps under 40 and on anticoagulants. Clinical clues, red flags, examination, benign treatment recalled, marked. Calculator: prbcalc. */
registerPage({
id: "rectal-bleeding-approach",
title: "Rectal bleeding (outpatient): approach",
subtitle: "Rectal bleeding is very common. Most is from haemorrhoids or a fissure, but colorectal cancer must be considered. Clues: Bright red blood on paper or the pan, separate from stool: haemorrhoids (painless) or anal fissure (sharp pain on defecation); Blood mixed in stool, dark blood, or change in bowel habit: colonic source (cancer, polyps, IBD, diverticular disease, angiodysplasia); Bloody diarrhoea: IBD or infective colitis (Shigella, Campylobacter, amoebiasis: common in South Asia); Melaena: an upper GI source; Red flags: age 50 or over, change in bowel habit, weight loss, iron-deficiency anaemia, abdominal or rectal mass, family history of colorectal cancer, nocturnal symptoms, haemodynamic instability (large bleed: manage as acute LGIB). Assessment: abdominal exam, digital rectal exam and proctoscopy (essential), FBC, ferritin, CRP, U&E. NICE DG56 and NG12: Quantitative FIT guides referral for adults 50 and over with unexplained rectal bleeding, and adults under 50 with rectal bleeding plus abdominal pain or weight loss. FIT ≥ 10 µg Hb/g: urgent suspected-cancer referral (colonoscopy); A rectal or anal mass, or anal ulceration: refer without FIT; GPs may still refer with a negative FIT if concerned; Younger patients with typical haemorrhoid or fissure bleeding confirmed on examination and no red flags: treat (fibre, fluids, topical treatments, rubber band ligation; fissure with GTN or diltiazem ointment) and review. Investigate if bleeding persists.",
age: "Adults", specs: ["gi","surg","medicine"],
keywords: ["rectal bleeding","bright red blood per rectum","haemorrhoids bleeding","anal fissure pain","colorectal cancer red flags","FIT 10 micrograms","NICE DG56 FIT rectal bleeding","NG12 colorectal referral","blood mixed with stool","bloody diarrhoea","proctoscopy","iron deficiency anaemia colonoscopy"],
related: ["haemorrhoids-adult","anal-fissure","lgib-adult","colorectal-cancer-adult","uc-adult","crohns-adult","colorectal-polyps","anal-cancer","perianal-abscess","rectal-prolapse"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Examine (DRE, proctoscopy) every time; bright red blood on paper with pain = fissure, without pain = haemorrhoids; blood mixed in stool, change in bowel habit, weight loss, anaemia or age ≥ 50 → FIT (≥ 10 µg Hb/g → urgent colonoscopy); rectal or anal mass → refer directly.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Examine</h4><p>DRE, proctoscopy.</p></div>
<div><h4>Paper + pain</h4><p>Fissure.</p></div>
<div><h4>Painless</h4><p>Haemorrhoids.</p></div>
<div><h4>Mixed</h4><p>Colonic.</p></div>
<div><h4>≥ 50</h4><p>FIT.</p></div>
<div><h4>Mass</h4><p>Refer now.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Colonoscopy is available at JDWNRH and some regional hospitals; FIT may not be routinely available — refer older patients and those with red flags for colonoscopy directly; consider amoebic and bacillary dysentery with bloody diarrhoea ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common symptom; low but important cancer risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Anorectal vascular cushions, mucosal tears, neoplasia, inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>FIT threshold; age for investigation.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Colour, relation to stool, pain, bowel habit change, systemic symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Haemorrhoids, fissure, cancer, polyps, IBD, infection, diverticular, angiodysplasia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DRE, proctoscopy, FBC, ferritin.</li><li>FIT; colonoscopy/flexible sigmoidoscopy.</li></ul>
` },

{ id: "staging", title: "Rectal bleeding tool", html: `
<p>Tick features: the tool suggests source and referral pathway.</p>
<div class="calc" data-calc="prbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>FIT-guided referral.${r(1)}</li><li>Treat benign causes.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ispaghula")}; ${dr("lactulose")}; ${dr("diltiazem")} (topical, fissure); ${dr("mesalazine")} (UC).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>On anticoagulants: still investigate.</li><li>Young with typical benign source: treat and review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 62, dark blood, weight loss", "FIT/urgent colonoscopy"],["Age 28, painful bleeding, tear at 6 o'clock", "Fissure — topical diltiazem"],["Bloody diarrhoea 3 weeks", "Stool tests, CRP — IBD work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaemia, missed cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after benign treatment; investigate if persists.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rectal bleeding", [F.s("DRE, proctoscopy, FBC"), F.a, F.d("Red flags or age ≥ 50?"), F.b([["Yes", F.e("FIT / colonoscopy")], ["No", F.e("Treat benign cause, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming haemorrhoids without exam", "Missed cancer", "DRE + proctoscopy"],["Ignoring anaemia", "Missed cancer", "Ferritin"],["No review after treatment", "Persistent cause", "Safety-net"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Painful bright bleeding?", "Anal fissure.")}
${qa("Intern/MO", "FIT referral threshold?", "≥ 10 µg Hb/g.")}
${qa("Specialist", "Refer without FIT?", "Rectal/anal mass or anal ulceration.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE DG56. Quantitative FIT in primary care (via search summary). <a href="https://nice.org.uk/guidance/dg56/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE HTG690. FIT recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/htg690/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE HTG690. Committee discussion (via search summary). <a href="https://www.nice.org.uk/guidance/htg690/chapter/committee-discussion" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["FIT indications, threshold, direct referral", "<span class='warn'>Search summary</span>", "NICE DG56/HTG690"],["Clinical clues, benign treatment", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "prbcalc"]], "qc")}
` }
]
});
