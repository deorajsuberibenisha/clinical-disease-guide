/* Abdominal wound dehiscence and burst abdomen — NEW (batch N-219, 22 Dec 2026). Related: surgical-site-infection, anastomotic-leak, postoperative-fever, postoperative-ileus, abdominal-compartment-syndrome, perioperative-care, nutrition-adult, hernia-adult, obesity-adult, enhanced-recovery-surgery. Sources (search summaries): Fascial dehiscence (StatPearls NBK551644 / article 21625; NBK551712); PMC9727106 "Don't fear the (small) bite" narrative review; PMC12819546 combined small-and-large vs small-bite in emergency laparotomy (2026); PubMed 9194883; Frontiers Surgery 2022; core.ac.uk theses: risk factors — age, wound infection, hypoalbuminaemia, emergency surgery, cancer, steroids (plus diabetes, smoking, critical illness); technical errors (loose knots, strangulation, inadequate bites); surgeon factors more significant than patient factors (older work); mortality 16%; large bites/avoid tension (older) vs continuous small-bite with slowly absorbable suture recommended for elective midline; combined technique lower (non-significant) dehiscence in emergency; no recommendation for emergency closure technique. Incidence, timing, evisceration care, Rotterdam model, mesh recalled, marked. Calculator: dehiscecalc. */
registerPage({
id: "wound-dehiscence",
title: "Abdominal wound dehiscence and burst abdomen",
subtitle: "Fascial dehiscence (burst abdomen) is separation of the abdominal fascia after laparotomy, usually on postoperative days 5–10. It occurs in about 1–3% of midline laparotomies, more after emergency surgery, and mortality is about 10–20% (16% in one series). Risk factors: Patient: age, emergency surgery, malignancy, low albumin or malnutrition, anaemia, obesity, diabetes, smoking, steroids, chemotherapy, jaundice, uraemia, COPD or chronic cough, ascites, raised intra-abdominal pressure (ileus, vomiting), wound infection; Technical: loose knots, inadequate bites, tissue strangulation; surgeon experience matters; The Rotterdam risk model combines such factors. Warning sign: sudden serosanguinous (\"salmon-pink\") discharge from the wound around days 5–8, sometimes with a \"pop\" on coughing, then visible bowel (evisceration). Management of evisceration is a surgical emergency: cover with warm saline-soaked sterile dressings, keep the patient supine with knees flexed, analgesia, IV fluids, nil by mouth, antibiotics, and urgent return to theatre. Look for the cause (intra-abdominal sepsis, anastomotic leak). Options: re-closure (mass closure, tension sutures), temporary abdominal closure or negative-pressure therapy with an open abdomen when closure is not possible, and later hernia repair. Contained dehiscence (skin intact) may be managed conservatively with a binder, accepting an incisional hernia. Prevention: small-bites closure (5 mm bites, 5 mm apart, suture-to-wound length ratio ≥ 4:1, slowly absorbable monofilament) for elective midline laparotomy; consider prophylactic mesh in high-risk patients; optimise nutrition and stop smoking; treat cough and ileus; prevent SSI. Long-term risk: incisional hernia.",
age: "Adults (postoperative)", specs: ["surg"],
keywords: ["wound dehiscence","burst abdomen","fascial dehiscence","evisceration","abdominal wound failure","salmon-pink discharge","small bites closure","Rotterdam risk score","laparotomy closure","open abdomen","negative pressure wound therapy","incisional hernia prevention"],
related: ["surgical-site-infection","postoperative-fever","postoperative-ileus","abdominal-compartment-syndrome","perioperative-care","nutrition-adult","hernia-adult","obesity-adult","enhanced-recovery-surgery"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Salmon-pink discharge at days 5–8 heralds dehiscence; cover eviscerated bowel with warm saline packs and return to theatre; mortality ~16%; small-bites closure prevents it in elective midline laparotomy.${r(1,2)}</p>
<div class="glance">
<div><h4>When</h4><p>Days 5–10.</p></div>
<div><h4>Sign</h4><p>Pink discharge.</p></div>
<div><h4>Do</h4><p>Saline packs, theatre.</p></div>
<div><h4>Look for</h4><p>Sepsis, leak.</p></div>
<div><h4>Prevent</h4><p>Small bites.</p></div>
<div><h4>Later</h4><p>Hernia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Emergency laparotomies in malnourished patients carry high dehiscence risk — optimise nutrition, use careful mass/small-bite closure, and refer complex open abdomens early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Acute wound failure is a serious postoperative complication ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fascial suture cut-through or knot failure under tension, impaired healing.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal emergency closure technique.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Serosanguinous discharge, wound gaping, visible bowel, ileus.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Superficial SSI/skin separation, seroma, haematoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; CT for intra-abdominal collection/leak.</li><li>Bloods: FBC, CRP, albumin.</li></ul>
` },

{ id: "staging", title: "Dehiscence tool", html: `
<p>Tick risk factors: the tool estimates risk and actions.</p>
<div class="calc" data-calc="dehiscecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Evisceration: cover, resuscitate, theatre.${r(1)}</li><li>Treat underlying sepsis.</li><li>Prevent: small bites, nutrition.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("piptazo")}; ${dr("morphine")}; ${dr("enoxaparin")}; ${dr("cefazolin")} (prophylaxis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Malnourished: nutritional support.</li><li>Obese: higher risk, consider mesh.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bowel visible day 7", "Saline packs, theatre"],["Skin intact, fascial gap", "Binder, conservative"],["Cannot close fascia", "Open abdomen/NPWT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Evisceration, fistula, sepsis, incisional hernia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hernia surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pink wound discharge day 6", [F.s("Examine wound"), F.a, F.d("Evisceration?"), F.b([["Yes", F.e("Cover, resuscitate, theatre")], ["No", F.e("Assess fascia, CT for cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing pink discharge", "Evisceration", "Examine fascia"],["Dry dressings on bowel", "Desiccation", "Warm saline packs"],["Missing underlying leak", "Recurrent failure", "CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Salmon-pink discharge.")}
${qa("Intern/MO", "First aid for evisceration?", "Warm saline packs, supine, theatre.")}
${qa("Specialist", "Small-bites parameters?", "5 mm bites, 5 mm apart, SL:WL ≥ 4:1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Fascial dehiscence (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK551644" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Don't fear the (small) bite — narrative review (PMC9727106) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9727106/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Combined small-and-large vs small-bite closure in emergency laparotomy (PMC12819546) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12819546/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk factors, mortality, closure techniques", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Incidence, timing, evisceration care, mesh", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dehiscecalc"]], "qc")}
` }
]
});
