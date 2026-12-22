/* Bed bugs (cimicosis) — NEW (batch N-163, 22 Dec 2026). Related: scabies-adult, insect-stings, pr-papular-fde, urticaria, generalised-pruritus, ssti-adult, pediculosis. Sources (search summaries): CDC bed bugs (About; FAQs; DPDx): bite reaction not diagnostic — confirm by finding adults/nymphs near sleeping area; sweet musty odour in heavy infestation; bites usually need no treatment, antiseptic, avoid scratching, antihistamine; rare allergic reactions/anaphylaxis; insomnia, anxiety; not effective disease vectors; professional pest control; freezing items at −20 °C ≥ 2 h. MSD/Merck bedbugs: bites appear morning to 10 days later; puncta, purpuric macules, papules/wheals with central punctum, bullae; linear/cluster "breakfast, lunch and dinner". Heat-treatment temperatures, topical steroids recalled, marked. Calculator: bbcheck. */
registerPage({
id: "bed-bugs",
title: "Bed bugs (cimicosis)",
subtitle: "Bed bugs are small, flat, blood-feeding insects that hide in mattresses, bed frames and furniture and bite at night. Bites are itchy red bumps, often in lines or clusters on exposed skin. They do not spread disease. Treat the itch, prevent secondary infection, and eradicate the infestation with professional pest control and heat treatment.",
age: "All ages", specs: ["derm","ph"],
keywords: ["bed bugs","bedbugs","cimicosis","Cimex","bed bug bites","insect bites at night","itchy bites in a line","breakfast lunch dinner bites"],
related: ["scabies-adult","insect-stings","pr-papular-fde","urticaria","generalised-pruritus","ssti-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bites in lines or clusters on exposed skin; confirm by finding bugs;${r(1,2)} bites usually need only symptomatic care; bed bugs are not effective disease vectors.${r(1)}</p>
<div class="glance">
<div><h4>Bites</h4><p>Lines, clusters.</p></div>
<div><h4>When</h4><p>Night; seen next day.</p></div>
<div><h4>Confirm</h4><p>Bugs, blood spots.</p></div>
<div><h4>Treat</h4><p>Antihistamine, steroid cream.</p></div>
<div><h4>Eradicate</h4><p>Pest control, heat.</p></div>
<div><h4>Disease?</h4><p>No transmission.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bed bugs are reported in hostels, monasteries, hotels and buses; travellers carry them in luggage ${LB.loc()}. Pyrethroid sprays bought locally often fail because of resistance — combine with washing, heat and sealing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Infestations have increased worldwide with travel and insecticide resistance ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Bugs feed for 5–10 minutes while hosts sleep; saliva antigens cause delayed hypersensitivity; reactions range from none to bullae.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Insecticide choice varies by local resistance; non-chemical methods are emphasised ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Itchy papules or wheals with central punctum, often 3–4 in a line, on face, neck, arms, legs.${r(2)}</li><li>Appear the morning after up to 10 days later.${r(2)}</li><li>Insomnia, anxiety, secondary impetigo from scratching.${r(1)}</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Scabies (burrows, web spaces, family itch at night), flea bites (ankles, pets), mosquito bites, papular urticaria, urticaria, dermatitis herpetiformis.</p>
` },

{ id: "invest", title: "Evidence of infestation", html: `
<ul><li>Live bugs (apple-seed size, reddish-brown) in mattress seams, bed frames, headboards, sofa joints.</li><li>Dark faecal spots, blood stains on sheets, shed skins, musty odour.${r(1)}</li></ul>
` },

{ id: "staging", title: "Bite checker", html: `
<p>Tick features: the tool weighs bed bugs against scabies and fleas and gives advice.</p>
<div class="calc" data-calc="bbcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Wash bites, avoid scratching; oral antihistamine at night; mild-moderate topical steroid for 5–7 days ${LB.exp()}.</li><li>Treat secondary infection; anaphylaxis is rare.${r(1)}</li><li>Eradication: professional pest control; wash bedding at ≥ 60 °C and tumble-dry hot; vacuum and seal mattress in encasement; freeze small items at −20 °C for ≥ 2 h.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("cetirizine")}; ${dr("calamine")}; mild topical steroid (hydrocortisone 1% — plain text); ${dr("mupirocin")} for small impetigo.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: same treatment; avoid sedating antihistamines in infants.</li><li>Institutions (hostels, monasteries, prisons): coordinated whole-building treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Itchy lines of bites after travel", "Inspect luggage, bed; symptomatic care"],["Whole family itching at night, web spaces", "Think scabies — treat all contacts"],["Distress, sleeplessness", "Reassure; mental health support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary bacterial infection, eczematisation, insomnia, anxiety, rarely anaemia in heavy infestation of vulnerable people.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Inspect for live bugs 2–4 weeks after treatment; repeat treatment as eggs hatch.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy bites", [F.s("Pattern, exposure, family itch"), F.a, F.d("Lines on exposed skin, bugs found?"), F.b([["Yes", F.e("Bed bugs: symptomatic care + eradication")], ["No", F.e("Consider scabies, fleas, urticaria")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as scabies with permethrin on skin", "Ineffective", "Find the source"],["Spraying only", "Resistance, persistence", "Integrated measures"],["Ignoring mental health impact", "Anxiety, insomnia", "Acknowledge and support"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical bite pattern?", "Lines or clusters on exposed skin.")}
${qa("Intern/MO", "Do bed bugs transmit infection?", "Not effectively.")}
${qa("Specialist", "Freezing to kill bugs?", "−20 °C for at least 2 hours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. About bed bugs (via search summary). <a href="https://www.cdc.gov/bed-bugs/about/" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">MSD Manual Professional. Bedbugs (via search summary). <a href="https://www.msdmanuals.com/professional/dermatologic-disorders/parasitic-skin-infections/bedbugs" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">CDC DPDx. Bed bugs (via search summary). <a href="https://www.cdc.gov/dpdx/bedbugs/" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, treatment, eradication", "<span class='warn'>Search summary</span>", "CDC/MSD"],["Steroid use, laundry temperature", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bbcheck"]], "qc")}
` }
]
});
