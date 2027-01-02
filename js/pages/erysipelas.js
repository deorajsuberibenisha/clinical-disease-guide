/* Erysipelas — NEW (batch N-390, 22 Dec 2026). Related: ssti-adult, ssti-child, necfasc-fournier, lymphoedema, lymphangitis, fungal-skin, leg-ulcer-approach, unilateral-leg-swelling, vte-adult, orbital-cellulitis. Sources (search summaries): IDSA 2014 SSTI guideline as summarised by StatPearls (5 days; prophylaxis options); NICE NG141 visual summary (no routine prophylaxis; phenoxymethylpenicillin 250 mg BD); MSD Manual Professional, Erysipelas; Cochrane 2017 (69% fewer recurrences); MDPI Biomedicines 2025 review (no uniform prophylaxis duration). Pathogen, appearance, Milian sign, portals, doses, red flags recalled, marked. Calculator: erysipcalc. */
registerPage({
id: "erysipelas",
title: "Erysipelas",
subtitle: "IDSA 2014, NICE NG141, MSD Manual, StatPearls and Cochrane 2017 (via search summary): 5 days of antibiotic, extended (up to 10 days) if not improving; 5-day course as effective as 10 days in a systematic review; recurrence prevention — Cochrane: penicillin prophylaxis cut recurrences by 69%; IDSA: oral penicillin or erythromycin twice daily for 4–52 weeks or IM benzathine penicillin every 2–4 weeks; NICE: do not routinely offer prophylaxis — shared decision, phenoxymethylpenicillin 250 mg twice daily (erythromycin if allergic); prophylaxis less effective with chronic oedema or severe obesity. Recalled: superficial dermis and lymphatics, almost always beta-haemolytic streptococci (group A mainly); sudden fever and chills before rash; bright red, raised, shiny plaque with sharp demarcated edge; legs (most) and face (butterfly, \"St Anthony's fire\"); Milian ear sign (involves ear, unlike cellulitis); portal of entry — tinea pedis toe-web, leg ulcers, wounds; lymphoedema, obesity, venous insufficiency risk; penicillin V 500 mg–1 g four times daily, or amoxicillin; IV benzylpenicillin if systemically unwell; cloxacillin/flucloxacillin if staph concern; clarithromycin/erythromycin or clindamycin if allergic; elevate; treat tinea; red flags — necrotising fasciitis (pain out of proportion, crepitus, bullae, rapid spread), orbital involvement, sepsis.",
age: "Adults (peak in older adults and those with lymphoedema); infants and children less often", specs: ["derm","id","medicine"],
keywords: ["erysipelas","st anthony's fire","red hot swollen leg","facial erysipelas","streptococcal skin infection","raised red rash with sharp border","butterfly cellulitis","recurrent leg infection","lymphoedema infection"],
related: ["ssti-adult","ssti-child","necfasc-fournier","lymphoedema","lymphangitis","fungal-skin","leg-ulcer-approach","unilateral-leg-swelling","vte-adult","orbital-cellulitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden fever and chills followed by a bright red, raised, shiny, sharply edged patch on the leg or face is erysipelas — a superficial streptococcal skin infection; mark the edge, look for the entry point (athlete's foot cracks, ulcer, wound) and for warning signs of necrotising fasciitis or sepsis, then give oral penicillin for 5 days (longer if slow), elevate the limb, treat tinea and leg oedema, and discuss penicillin prophylaxis if attacks keep coming back.${r(1,2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>Fever, chills first.</p></div>
<div><h4>Look</h4><p>Raised, sharp edge.</p></div>
<div><h4>Bug</h4><p>Streptococcus.</p></div>
<div><h4>Treat</h4><p>Penicillin 5 days.</p></div>
<div><h4>Entry</h4><p>Toe-web tinea.</p></div>
<div><h4>Danger</h4><p>Necrotising fasciitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, farmers and people working barefoot or in wet boots often have toe-web tinea and cracked heels that let streptococci in; treat at the BHU with oral ${dr("amoxicillin")} or penicillin V, refer to the district hospital for IV ${dr("benzylpenicillin")} if febrile and unwell, and consider monthly ${dr("benzathine_pen")} for frequent recurrences in lymphoedema ${LB.loc()}.</p><p>Filarial lymphoedema: WHO's 2024 report does not name Bhutan among the countries with lymphatic filariasis; India, Nepal and Bangladesh are named ${r(3)}. No survey from Bhutan was found, so ask about living or working in those countries; do not rule it out by address alone.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, especially in older adults, with lymphoedema, obesity, diabetes and venous disease; recurs in about a third (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Streptococci (mainly group A, also groups B, C, G) enter through a skin break and spread in the upper dermis and superficial lymphatics, giving a raised, sharply demarcated edge; each attack damages lymphatics, which predisposes to the next.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylaxis after recurrent episodes: IDSA and Cochrane support penicillin; NICE advises against routine prophylaxis and favours shared decisions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Abrupt fever, chills, malaise, often hours before the rash.</li><li>Bright red, hot, tender, raised, shiny plaque with a sharp, palpable border; may blister.</li><li>Legs most common; face (cheeks and nose, may involve ear — Milian sign).</li><li>Tender regional lymph nodes, lymphangitic streaks.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cellulitis", "Deeper, edge ill-defined, ear spared on face"],["Necrotising fasciitis", "Pain out of proportion, crepitus, dusky skin, rapid spread, shock"],["DVT", "Calf swelling without sharp red plaque, no early fever"],["Venous/stasis dermatitis", "Bilateral, chronic, itchy, no fever"],["Contact dermatitis", "Itch, vesicles, no fever"],["Herpes zoster (face)", "Dermatomal vesicles, pain first"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Usually clinical; mark the edge with a pen and date it.</li><li>If unwell: blood count, CRP, creatinine, blood cultures, glucose.</li><li>Swab only open wounds/blisters; skin scrapings for tinea.</li><li>Ultrasound if DVT or abscess possible; urgent surgical review and imaging if necrotising infection suspected.</li></ul>
` },

{ id: "staging", title: "Erysipelas tool", html: `
<p>Enter details: the tool suggests treatment setting, antibiotic and prevention.</p>
<div class="calc" data-calc="erysipcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral penicillin V 500 mg–1 g four times daily or ${dr("amoxicillin")} 500 mg–1 g three times daily for 5 days; extend to 10 days if not improving.${r(1,2)}</li><li>IV ${dr("benzylpenicillin")} if febrile and unwell, facial with eye swelling, or unable to take oral; add ${dr("cloxacillin")} if staphylococcal features (pus, wound).</li><li>Penicillin allergy: ${dr("erythromycin")} or clarithromycin, or clindamycin.</li><li>Elevate, analgesia, treat tinea pedis and dry cracked skin, compression for oedema once settled.</li><li>Recurrent (2 or more a year): discuss prophylaxis — penicillin V 250 mg twice daily or IM benzathine penicillin every 2–4 weeks.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Redness may look worse in the first 24–48 hours despite effective treatment (toxin release); do not switch antibiotics too early if fever settles; avoid NSAIDs alone when necrotising infection is possible.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Lymphoedema: higher recurrence; prophylaxis less effective — compression and skin care key.</li><li>Diabetes: check glucose and feet.</li><li>Children/neonates: facial or umbilical erysipelas — admit.</li><li>Pregnancy: penicillins safe.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third episode this year in a lymphoedematous leg", "Prophylaxis discussion, compression, treat tinea"],["Pain severe, skin dusky, blood pressure falling", "Necrotising fasciitis — resuscitate, surgery"],["Facial erysipelas with eyelid swelling and pain on eye movement", "Orbital involvement — IV antibiotics, ophthalmology/ENT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Abscess, bullae, necrotising infection, sepsis, lymphoedema, recurrence, post-streptococcal glomerulonephritis (rare), cavernous sinus thrombosis (facial).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 48 hours if outpatient; after resolution, address risk factors (weight, oedema, tinea, ulcers).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red hot raised plaque with fever", [F.s("Mark edge, check vital signs"), F.a, F.d("Sepsis or necrotising signs?"), F.b([["Yes", F.e("Admit, IV antibiotics, surgical review")], ["No", F.e("Oral penicillin 5 days, elevate, treat portal")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring toe-web tinea", "Recurrence", "Examine and treat feet"],["Changing antibiotics at 24 h for spreading redness", "Unnecessary broadening", "Judge by fever and pain"],["Missing necrotising fasciitis", "Death", "Pain out of proportion — urgent surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Usual organism?", "Group A beta-haemolytic Streptococcus.")}
${qa("Intern/MO", "Standard antibiotic duration?", "5 days, extended if not improving.")}
${qa("Specialist", "Milian ear sign?", "Ear involvement — favours erysipelas over cellulitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Erysipelas (IDSA 2014 summary, Cochrane prophylaxis) (via search summary). <a href="https://www.statpearls.com/point-of-care/21289" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">NICE NG141 Cellulitis and erysipelas: antimicrobial prescribing (via search summary). <a href="https://nice.org.uk/guidance/ng141/resources/visual-summary-pdf-6908401837" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">World Health Organization. Global programme to eliminate lymphatic filariasis: progress report, 2024. <i>Wkly Epidemiol Rec</i> 2025;100(40):439–449 (Table 1). <a href="https://www.who.int/publications/i/item/who-wer10040-439-449" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Duration, prophylaxis", "<span class='warn'>Search summary</span>", "IDSA/NICE/Cochrane"],["Clinical features, doses, red flags", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "erysipcalc"]], "qc")}
` }
]
});
