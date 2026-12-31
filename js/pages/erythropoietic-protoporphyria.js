/* Erythropoietic protoporphyria — NEW (batch N-409, 22 Dec 2026). Related: photodermatoses, acute-porphyria, gallstones-adult, acute-liver-failure-adult, vitamin-d-deficiency, iron-deficiency-without-anaemia, chronic-inducible-urticaria, liver-transplant-recipient, genetic-counselling, cholestasis-pregnancy. Sources (search summaries): PMC5161401 (FECH genetics, pseudo-dominant, non-blistering painful photosensitivity, liver); Expert Rev Clin Pharmacol 2021 (tandfonline 17512433.2021.1879638 — onset within minutes, afamelanotide does not lower protoporphyrin); PubMed 30704898 (afamelanotide approval, pain-free sun exposure); Pharmaceuticals 2024 dersimelagon review (PMC10819203); PMC10646811 table; Preprints 2023. Childhood presentation, chronic skin changes, diagnostic test, urine normal, liver disease frequency, vitamin D, iron, sun protection, surgical light precautions, transplant recalled, marked. Calculator: eppcalc. */
registerPage({
id: "erythropoietic-protoporphyria",
title: "Erythropoietic protoporphyria",
subtitle: "Reviews (via search summary): usually a deleterious FECH variant inherited with a common hypomorphic intronic allele (pseudo-dominant); acute, non-blistering photosensitivity with intense pain beginning within minutes of light exposure; protoporphyrin-related liver injury risk; afamelanotide (implant) the only approved therapy for EPP and X-linked protoporphyria — increases pain-free sun exposure and quality of life, does not lower protoporphyrin; side effects headache, nasopharyngitis, hyperpigmentation; access/cost limits; dersimelagon (oral MC1R agonist) phase 2 meaningful benefit, phase 3. Recalled: onset early childhood — burning/stinging pain, swelling and redness of face and hands after minutes of sun (even through window glass), often with few visible signs (\"crying child in the sun\"); chronic waxy thickening of knuckles, perioral furrows; diagnosis — raised erythrocyte free protoporphyrin (metal-free); urine porphyrins normal (protoporphyrin not water-soluble); 2–5% develop liver disease (cholestasis, gallstones, cirrhosis, acute liver failure) — monitor LFTs; vitamin D deficiency common (sun avoidance) — supplement; iron deficiency (mild microcytic anaemia) — iron may worsen or help (debated); visible-light protection (reflective/zinc/titanium sunscreens, clothing, window films); beta-carotene little benefit; avoid lights in theatre (protect skin/organs during surgery); liver transplant for failure (with bone marrow transplant consideration).",
age: "Onset early childhood; lifelong", specs: ["derm","gi","paeds"],
keywords: ["erythropoietic protoporphyria","epp","protoporphyria","sunlight pain child","burning skin in sun no blisters","photosensitivity child crying sun","afamelanotide","scenesse","protoporphyrin liver","fech"],
related: ["photodermatoses","acute-porphyria","gallstones-adult","acute-liver-failure-adult","vitamin-d-deficiency","iron-deficiency-without-anaemia","chronic-inducible-urticaria","liver-transplant-recipient","genetic-counselling","cholestasis-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young child who screams with burning, prickling pain in the face and hands within minutes of sunlight — even through a window — with little visible rash and no blisters, has erythropoietic protoporphyria until proven otherwise; check erythrocyte protoporphyrin (urine porphyrins are normal), advise visible-light protection, supplement vitamin D, monitor liver tests yearly (protoporphyric liver disease), and refer for afamelanotide where available.${r(1,2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>Childhood.</p></div>
<div><h4>Pain</h4><p>Minutes of sun.</p></div>
<div><h4>Skin</h4><p>No blisters.</p></div>
<div><h4>Test</h4><p>RBC protoporphyrin.</p></div>
<div><h4>Watch</h4><p>Liver.</p></div>
<div><h4>Drug</h4><p>Afamelanotide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude sunlight makes symptoms severe; families need practical light protection (hats, gloves, clothing, window film), ${dr("cholecalciferol")} supplementation, yearly LFTs, and referral for protoporphyrin testing abroad; afamelanotide is not available locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest porphyria in children; about 1 in 75,000–150,000 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced ferrochelatase causes protoporphyrin IX build-up in red cells, skin and liver; visible light (blue ~400 nm) activates it, generating reactive oxygen species that damage dermal vessels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether afamelanotide protects the liver is uncertain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Burning pain, swelling, redness after sun; pain lasts hours to days.</li><li>Chronic: waxy skin, knuckle thickening, perioral lines.</li><li>Mild microcytic anaemia; gallstones; liver disease.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Polymorphic light eruption", "Delayed itchy rash"],["Solar urticaria", "Wheals within minutes, fade quickly"],["Porphyria cutanea tarda", "Blisters, fragility, adults, urine porphyrins"],["Lupus", "Rash, antibodies"],["Hydroa vacciniforme", "Vesicles, scarring"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Erythrocyte protoporphyrin (metal-free fraction); FECH genetics.</li><li>FBC, ferritin, LFTs, vitamin D; liver ultrasound.</li></ul>
` },

{ id: "staging", title: "EPP tool", html: `
<p>Enter values: the tool suggests diagnosis and monitoring.</p>
<div class="calc" data-calc="eppcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Visible-light protection: clothing, reflective sunscreen, window film.${r(1,2)}</li><li>Afamelanotide implant (specialist), dersimelagon where approved.</li><li>${dr("cholecalciferol")}; treat iron deficiency cautiously.</li><li>Yearly LFTs; liver transplant for failure; protect from operating lights.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid drugs worsening cholestasis; standard sunscreens block UV not visible light.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: school accommodations (outdoor activities, window seats).</li><li>Surgery: filters on operating lights to prevent burns.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child cries in sun, skin looks normal", "Erythrocyte protoporphyrin"],["Rising bilirubin and protoporphyrin", "Hepatology urgently"],["Severe pain episode", "Cool compresses, analgesia, dark room"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Protoporphyric liver failure, gallstones, social isolation, vitamin D deficiency.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly LFTs, protoporphyrin, FBC, vitamin D.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful photosensitivity within minutes", [F.s("Erythrocyte protoporphyrin"), F.a, F.d("Raised metal-free PP?"), F.b([["Yes", F.e("EPP: light protection, liver monitoring")], ["No", F.e("Other photodermatoses")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing urine porphyrins only", "False negative", "Blood protoporphyrin"],["Dismissing child as dramatic", "Years of delay", "Believe pain history"],["Ignoring liver tests", "Missed liver failure", "Yearly LFTs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Blistering?", "No — painful, non-blistering photosensitivity.")}
${qa("Intern/MO", "Diagnostic test?", "Raised erythrocyte protoporphyrin.")}
${qa("Specialist", "Approved therapy?", "Afamelanotide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Erythropoietic protoporphyria review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5161401" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Dersimelagon in EPP and XLP (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10819203/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, pain pattern, afamelanotide, dersimelagon", "<span class='warn'>Search summary</span>", "Reviews"],["Tests, liver frequency, vitamin D, protection", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eppcalc"]], "qc")}
` }
]
});
