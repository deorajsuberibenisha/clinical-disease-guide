/* Erysipeloid (Erysipelothrix rhusiopathiae infection) — NEW (batch N-412, 22 Dec 2026). Related: ssti-adult, endocarditis-adult, orf-ecthyma-contagiosum, anthrax, animal-bite-wounds, hand-injuries, skin-abscess-adult, gout-adult, sepsis-adult, ntm-infection. Sources (search summaries): MSD Manual Erysipelothricosis (reviewed Sept 2025 — exposures, presentation, endocarditis, penicillin G, ceftriaxone/fluoroquinolone, 4–6 weeks); Merck Manual Erysipeloid (Nov 2025 — aortic valve, mortality, vancomycin resistance, misidentification); MedlinePlus 000632; core.ac.uk Erysipeloid review; UTMB bacteraemia comparison; 2019 fish-handler case series. Gram stain, incubation, lesion detail, forms, self-limitation, oral regimens, allergy alternatives, biopsy culture, prevention, differential recalled, marked. Calculator: erysicalc. */
registerPage({
id: "erysipeloid",
title: "Erysipeloid (Erysipelothrix rhusiopathiae infection)",
subtitle: "MSD/Merck Manual, MedlinePlus, reviews (via search summary): occupational infection from handling fish, shellfish, raw meat/poultry; slaughterhouse workers; entry via abrasions/punctures; localised cellulitis — erythematous oedema with well-defined raised borders, usually dorsum of one hand/fingers; lymphangitis may occur, systemic symptoms generally absent; endocarditis tends to involve aortic valve, with unusually high mortality and valve replacement rates; treatment penicillin G for severe infection, ceftriaxone or fluoroquinolone alternatives; endocarditis penicillin G 4–6 weeks; intrinsically vancomycin-resistant — key pitfall since vancomycin is empiric for gram-positive bacilli; may be misidentified as lactobacilli or enterococcus. Recalled: Gram-positive rod; incubation 2–7 days; violaceous, painful/itchy/burning, spreading edge with central clearing, no suppuration; sparing of terminal phalanx; diffuse cutaneous and bacteraemic forms (alcohol, immunosuppression); localised form self-limits in ~3 weeks but treatment shortens; oral penicillin V or amoxicillin 7–10 days, ciprofloxacin or clindamycin/doxycycline if penicillin allergic; aminoglycosides and vancomycin ineffective; blood cultures if systemic; biopsy culture from advancing edge; gloves and hand care for fish/meat handlers; differential cellulitis, Vibrio vulnificus, Mycobacterium marinum (chronic nodules), gout.",
age: "Adults; fish handlers, butchers, farmers, cooks", specs: ["id","derm"],
keywords: ["erysipeloid","erysipelothrix rhusiopathiae","fish handler hand infection","butcher hand cellulitis","whale finger","seal finger","fish poisoning hand","meat handler finger rash","vancomycin resistant gram positive rod"],
related: ["ssti-adult","endocarditis-adult","orf-ecthyma-contagiosum","anthrax","animal-bite-wounds","hand-injuries","skin-abscess-adult","gout-adult","sepsis-adult","ntm-infection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful, purplish, sharply edged swelling on the back of the hand or a finger, without pus, spreading slowly 2–7 days after a scratch while handling fish, shellfish or raw meat, is erysipeloid; treat with oral penicillin or amoxicillin for 7–10 days; if the patient is unwell, take blood cultures and look for endocarditis — and remember the organism is resistant to vancomycin, so use high-dose penicillin.${r(1,2)}</p>
<div class="glance">
<div><h4>Exposure</h4><p>Fish, meat.</p></div>
<div><h4>Site</h4><p>Hand, fingers.</p></div>
<div><h4>Look</h4><p>Violaceous, sharp edge.</p></div>
<div><h4>Treat</h4><p>Penicillin.</p></div>
<div><h4>Resistant</h4><p>Vancomycin.</p></div>
<div><h4>Risk</h4><p>Endocarditis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, butchers, meat-shop workers and people cleaning fish may develop erysipeloid; oral ${dr("amoxicillin")} is effective; for bacteraemia use IV ${dr("benzylpenicillin")} or ${dr("ceftriaxone")} — not ${dr("vancomycin")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; localised form most common (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Erysipelothrix colonises fish slime and animals; inoculation causes local inflammation; bacteraemia may seed heart valves, particularly the aortic valve.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for treatment of self-limiting localised disease varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Violaceous, well-demarcated plaque on hand/finger, burning or itching.</li><li>Joint stiffness of affected finger; lymphangitis.</li><li>Systemic: fever, bacteraemia, endocarditis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Streptococcal cellulitis", "Fever, less defined border"],["Vibrio vulnificus", "Seawater, bullae, sepsis, liver disease"],["Mycobacterium marinum", "Chronic nodules, aquarium"],["Gout", "Joint-centred, urate"],["Orf", "Sheep/goat contact, nodule"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; biopsy culture from advancing edge if needed.</li><li>Blood cultures if febrile; echocardiography if bacteraemic.</li></ul>
` },

{ id: "staging", title: "Erysipeloid tool", html: `
<p>Enter weight and findings: the tool suggests form and treatment.</p>
<div class="calc" data-calc="erysicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Localised: ${dr("amoxicillin")} or penicillin V 7–10 days.${r(1,2)}</li><li>Penicillin allergy: ${dr("ciprofloxacin")}, ${dr("doxycycline")} or clindamycin.</li><li>Bacteraemia/endocarditis: IV ${dr("benzylpenicillin")} 4–6 weeks; valve surgery as needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vancomycin and aminoglycosides ineffective.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Alcohol use/immunosuppression: higher systemic risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Gram-positive rods in blood, on vancomycin", "Consider Erysipelothrix — switch to penicillin"],["Fish handler with new murmur", "Echo, blood cultures"],["Penicillin allergy", "Ciprofloxacin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endocarditis, septic arthritis, bacteraemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 1 week; resolution in 1–3 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Violaceous hand plaque after fish/meat", [F.s("Systemic signs?"), F.a, F.d("Fever/murmur?"), F.b([["Yes", F.e("Blood cultures, echo, IV penicillin")], ["No", F.e("Oral amoxicillin 7–10 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Vancomycin empirically", "Treatment failure", "Penicillin"],["Lab calls it lactobacillus", "Missed pathogen", "Clinical context"],["No occupational history", "Wrong diagnosis", "Ask about fish/meat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical exposure?", "Handling fish or raw meat.")}
${qa("Intern/MO", "Drug of choice?", "Penicillin.")}
${qa("Specialist", "Key resistance?", "Vancomycin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. Erysipelothricosis (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/gram-positive-bacilli/erysipelothricosis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">MedlinePlus. Erysipeloid (via search summary). <a href="https://medlineplus.gov/ency/article/000632.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Exposure, presentation, endocarditis, penicillin, vancomycin resistance", "<span class='warn'>Search summary</span>", "MSD/Merck"],["Lesion detail, oral regimens, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "erysicalc"]], "qc")}
` }
]
});
