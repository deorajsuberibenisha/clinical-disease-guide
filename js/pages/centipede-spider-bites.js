/* Centipede and spider bites — NEW (batch N-154, 22 Dec 2026, session fac334e4). Sources (search summaries): StatPearls Centipede envenomation (NBK542312 — two bite marks, local erythema; local wound care primary; pain control, wound care, tetanus update; rare deaths — throat bite, anaphylaxis, child scalp bite); Fenderson, Hawai'i J Med Public Health 2014 (supportive care with wound care, analgesia, antihistamines; case of chest pain after bite); Medscape centipede (prognosis excellent; ice or hot non-scalding water may help — venom partly heat-labile; case of STEMI-like picture after bite in India); AAFP 2009 envenomations overview (antivenom for systemic widow-spider envenoming, though controversial; necrotic lesions should be ascribed to recluse only in their range after excluding infection); Cornell chapter (latrodectism and loxoscelism the two main spider syndromes; ice for widow bite local pain). Bhutan STG: no section. Marked: Bhutan spider species (unknown), analgesic choices (expert). */
registerPage({
id: "centipede-spider-bites",
title: "Centipede and Spider Bites",
subtitle: "Centipede bites hurt intensely but are rarely dangerous: wash, relieve pain (warm water may help), update tetanus. Most spider bites need only wound care; watch for widow-spider envenoming (spreading pain, sweating, muscle cramps) and for infection blamed wrongly on a spider.",
age: "All ages", specs: ["emerg","derm"],
keywords: ["centipede bite","centipede sting","spider bite","widow spider","latrodectism","black widow","recluse spider","necrotic spider bite","arthropod bite","insect bite pain","hot water immersion"],
related: ["insect-stings","scorpion-sting","animal-bite-wounds","anaphylaxis-adult","urticaria","snakebite-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Centipede</b>: severe local pain, two puncture marks; treat with wound care, analgesia, tetanus update; warm (not scalding) water or ice may ease pain.${r(1,2)} <b>Spider</b>: most bites are minor; widow-spider envenoming causes spreading pain, sweating and muscle spasm; a necrotic ulcer is more often infection than a spider.${r(3,4)}</p>
<div class="glance">
<div><h4>Centipede</h4><p>Pain, 2 marks.</p></div>
<div><h4>Pain</h4><p>Warm water/ice, analgesia.</p></div>
<div><h4>Tetanus</h4><p>Update.</p></div>
<div><h4>Widow spider</h4><p>Spreading pain, sweating.</p></div>
<div><h4>Ulcer</h4><p>Think infection first.</p></div>
<div><h4>Danger</h4><p>Anaphylaxis, throat bites.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section; the medically important spider species of Bhutan are not documented in sources read ${LB.loc()}. Large centipedes are common in warm southern dzongkhags in the monsoon ${LB.loc()}. Widow-spider antivenom is not available locally — manage with analgesia and refer severe cases ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Main syndromes", html: `
${tbl(["Creature", "Effects"], [["Centipede", "Burning pain, swelling, redness, sometimes lymphangitis, rarely systemic"],["Widow spider (latrodectism)", "Pain spreading from bite, sweating, cramps, abdominal rigidity, hypertension"],["Recluse spider (loxoscelism)", "Necrotic ulcer; rarely haemolysis"],["Other spiders", "Minor local reaction"]])}
<p>${r(1,5)}</p>
` },

{ id: "patho", title: "Venom", html: `
<p>Centipede venom is a mix of toxins, partly heat-labile; widow venom (latrotoxin) releases neurotransmitters.${r(2,5)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Heat vs ice for centipede pain", "Both reported (anecdotal)", "Whichever relieves pain; avoid burns"],["Widow antivenom", "Effective vs controversial", "Specialist decision, not locally available"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Centipede: immediate severe pain, two puncture marks, local swelling for hours to days.${r(1)}</li><li>Systemic (rare): anaphylaxis, chest pain, rhabdomyolysis, kidney injury.${r(2,6)}</li><li>Widow spider: pain at 30–60 min spreading proximally, sweating, cramps ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Snakebite", "Fang marks, swelling, coagulopathy — see snakebite-adult"],["Scorpion sting", "Single puncture, autonomic storm"],["Bee/wasp sting", "Sting left, allergy"],["Cellulitis/abscess (MRSA)", "'Spider bite' with pus — infection"],["Acute abdomen", "Widow bite can mimic"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Usually none; ECG and troponin if chest pain; CK and creatinine if severe/systemic ${LB.exp()}.${r(6)}</p>
` },

{ id: "staging", title: "Bite assessment tool", html: `
<p>Choose the creature and tick features: the tool grades severity and gives treatment.</p>
<div class="calc" data-calc="arthbite"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Wash with soap and water; cold or warm (≤ 45 °C) compress for pain.${r(1,2)}</li><li>Analgesia: ${dr("paracetamol")}, ${dr("ibuprofen")}; local anaesthetic infiltration or opioids for severe pain ${LB.exp()}.</li><li>Antihistamine (${dr("cetirizine")}) for itch/swelling.${r(6)}</li><li>Tetanus: ${dr("td_vaccine")} if due.${r(1)}</li><li>Anaphylaxis → ${dr("adrenaline_im")}.</li><li>Antibiotics only for secondary infection ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("paracetamol"), "Pain"],[dr("ibuprofen"), "Pain/swelling"],[dr("morphine"), "Severe pain (widow)"],[dr("cetirizine"), "Itch"],[dr("td_vaccine"), "Tetanus"],[dr("adrenaline_im"), "Anaphylaxis"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Small children and elderly: higher risk of systemic effects; observe longer ${LB.exp()}.${r(2)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Centipede bite on foot, severe pain", "Warm water soak, analgesia, tetanus"],["Bite then chest pain and sweating", "ECG, troponin; treat as cardiac until clear"],["'Spider bite' ulcer with pus", "Drain/culture — likely bacterial infection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary infection, necrosis, anaphylaxis, rhabdomyolysis (rare) ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if pain spreads, fever, or wound worsens ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Arthropod bite", [F.s("Anaphylaxis?"), F.a, F.b([["Yes", F.e("Adrenaline IM")], ["No", F.e("Wash, analgesia, tetanus, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling every ulcer a spider bite", "Missed MRSA/abscess", "Culture, drain"],["Scalding water for pain", "Burns", "≤ 45 °C, test first"],["Ignoring chest pain after a bite", "Missed MI", "ECG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main centipede treatment?", "Wound care, analgesia, tetanus.")}
${qa("Intern/MO", "Latrodectism sign?", "Spreading pain with sweating and muscle spasm.")}
${qa("Specialist", "Necrotic 'spider bite' outside recluse range?", "Usually infection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls: Centipede envenomation (NBK542312) — summary.</li>
<li id="ref-2">Medscape: Centipede envenomation — summary.</li>
<li id="ref-3">AAFP 2009: Envenomations overview — summary.</li>
<li id="ref-4">Cornell: Spider and scorpion envenomation chapter — summary.</li>
<li id="ref-5">Spider syndromes (latrodectism/loxoscelism) — Cornell chapter summary.</li>
<li id="ref-6">Fenderson JL. Hawai'i J Med Public Health 2014 — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "StatPearls, AAFP"],["Bhutan species", "<span class='warn'>Unknown</span>", "Local"],["Calculator", "<span class='pass'>Tested</span>", "arthbite"]], "qc")}
` }
]
});
