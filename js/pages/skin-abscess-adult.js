/* Skin abscess and boils (furuncles, carbuncles) — NEW (batch N-254, 22 Dec 2026). Related: ssti-adult, ssti-child, perianal-abscess, breast-abscess, pilonidal-sinus, hidradenitis-suppurativa, dm-adult, orbital-cellulitis, staphylococcus-aureus-bacteraemia, cavernous-sinus-thrombosis. Sources: no search run for this topic this batch — content recalled from IDSA 2014 SSTI guideline (Stevens et al.: I&D primary; antibiotics for SIRS/extensive disease), Talan 2016 and Daum 2017 NEJM trials (TMP-SMX/clindamycin after drainage), UK PHE/UKHSA PVL-SA guidance (recurrent boils, decolonisation), marked. Calculator: abscesscalc. */
registerPage({
id: "skin-abscess-adult",
title: "Skin abscess and boils (furuncles, carbuncles)",
subtitle: "Cutaneous abscesses are mostly Staphylococcus aureus (including community MRSA, PVL-positive strains causing recurrent boils and necrotising infection). Features: tender, fluctuant, erythematous nodule ± pustule. A furuncle is an infected hair follicle; a carbuncle is several furuncles coalescing (back of neck, diabetics). Point-of-care ultrasound helps confirm a fluid collection. Treatment (IDSA 2014 SSTI, NICE NG141 cellulitis context): Incision and drainage (I&D) is the primary treatment. Local anaesthetic, adequate incision, break loculations, irrigate. Packing is often unnecessary for small abscesses (it adds pain); Antibiotics after I&D are recommended if: systemic signs (SIRS), extensive cellulitis, abscess 2 cm or larger (trials show modest cure benefit for TMP-SMX or clindamycin), immunosuppression, diabetes, extremes of age, face, hand or genital site, failed I&D, or septic phlebitis; Choice: cotrimoxazole or doxycycline if MRSA is a concern; flucloxacillin or cloxacillin (or cefalexin) if MSSA is likely; Send pus for culture in recurrent, severe or treatment-failure cases; Red flags: necrotising fasciitis (pain out of proportion, rapid spread, crepitus, systemic toxicity), deep or perianal or breast abscess (specialist), septic thrombophlebitis in people who inject drugs, facial \"danger triangle\" abscess (cavernous sinus risk). Recurrent boils (2 or more in 6 months): check for diabetes, HIV, PVL testing; hygiene; decolonisation (nasal mupirocin, chlorhexidine body wash for 5 days); treat household contacts if needed. Consider hidradenitis suppurativa if axillary or groin.",
age: "All ages", specs: ["surg","derm","emerg"],
keywords: ["skin abscess","boil furuncle","carbuncle","incision and drainage","abscess packing","antibiotics after incision drainage","community MRSA","PVL Staphylococcus aureus","recurrent boils decolonisation","mupirocin chlorhexidine","point of care ultrasound abscess","necrotising fasciitis red flags"],
related: ["ssti-adult","ssti-child","perianal-abscess","breast-abscess","pilonidal-sinus","hidradenitis-suppurativa","dm-adult","orbital-cellulitis","staphylococcus-aureus-bacteraemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fluctuant tender lump: incise and drain (ultrasound if unsure); add antibiotics for systemic signs, surrounding cellulitis, ≥ 2 cm, diabetes/immunosuppression, face/hand/genitals or failure; recurrent boils → screen diabetes/HIV, PVL testing, decolonise; pain out of proportion or rapid spread → think necrotising fasciitis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Main</h4><p>I&amp;D.</p></div>
<div><h4>Antibiotic</h4><p>If criteria.</p></div>
<div><h4>MRSA</h4><p>TMP-SMX/doxy.</p></div>
<div><h4>MSSA</h4><p>Flucloxacillin.</p></div>
<div><h4>Recurrent</h4><p>Decolonise.</p></div>
<div><h4>Red flag</h4><p>NF.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Boils and carbuncles are common in Bhutan, often in undiagnosed diabetes — check glucose in every carbuncle or recurrent boil; cloxacillin and cotrimoxazole are on the essential list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common emergency and primary care problem ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>S. aureus infection of follicle or dermis; pus walled off by fibrin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine antibiotics after I&amp;D for simple abscess.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painful fluctuant swelling, erythema, ± fever.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infected cyst, hidradenitis, cellulitis, NF, lymphadenitis, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>POCUS; culture in recurrent/severe; glucose, HIV if recurrent.</li></ul>
` },

{ id: "staging", title: "Abscess tool", html: `
<p>Enter size and features: the tool advises I&amp;D, antibiotics and red flags.</p>
<div class="calc" data-calc="abscesscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>I&amp;D ± antibiotics; decolonise recurrent.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cloxacillin")}; ${dr("cotrimoxazole")}; ${dr("doxycycline")}; mupirocin nasal; chlorhexidine wash.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: carbuncles, check glucose.</li><li>People who inject drugs: deep abscess, endocarditis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3 cm thigh abscess, no fever", "I&D; consider antibiotic (≥ 2 cm)"],["Third boil this year, family affected", "PVL test, decolonise household"],["Nasal abscess in danger triangle", "Antibiotics, careful drainage, watch cavernous sinus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cellulitis, bacteraemia, NF, recurrence, scarring.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wound check 48 h; review recurrent.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful fluctuant lump", [F.s("Red flags for NF?"), F.a, F.d("Abscess confirmed?"), F.b([["Yes", F.e("I&D ± antibiotics")], ["No", F.e("Cellulitis pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics without drainage", "Failure", "Drain"],["Missing diabetes", "Recurrence", "Glucose"],["Ignoring pain out of proportion", "NF death", "Surgical review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main treatment?", "Incision and drainage.")}
${qa("Intern/MO", "MRSA oral options?", "Cotrimoxazole, doxycycline.")}
${qa("Specialist", "Recurrent boils work-up?", "Glucose, HIV, PVL, decolonisation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stevens DL, et al. IDSA SSTI guideline (2014) (recalled, not searched). <a href="https://academic.oup.com/cid/article/59/2/e10/2895845" target="_blank" rel="noopener">CID</a></li>
<li id="ref-2">Daum RS, et al. Antibiotics for small abscesses (NEJM 2017) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa1607033" target="_blank" rel="noopener">NEJM</a></li>
<li id="ref-3">UKHSA. PVL-associated S. aureus guidance (recalled). <a href="https://www.gov.uk/government/publications/pvl-staphylococcus-aureus-infections-diagnosis-and-management" target="_blank" rel="noopener">UKHSA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["I&D, antibiotics, decolonisation", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "abscesscalc"]], "qc")}
` }
]
});
