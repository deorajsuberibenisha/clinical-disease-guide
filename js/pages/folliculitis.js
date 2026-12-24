/* Folliculitis (bacterial, hot tub, Malassezia, eosinophilic) — NEW (batch N-360, 22 Dec 2026). Related: skin-abscess-adult, ssti-adult, hidradenitis-suppurativa, acne-rosacea, fungal-skin, hiv-adult, intertrigo, nasal-vestibulitis, eczema, bromhidrosis. Sources (search summaries): NCBI StatPearls Folliculitis (NBK547754 — S. aureus usual; Pseudomonas hot tub 1–2 days after exposure, self-limited, chlorination; gram-negative after long-term antibiotics; Malassezia KOH, oral antifungals; eosinophilic in immunosuppression, ART first line, biopsy); MSD/Merck Manual folliculitis (topical mupirocin or clindamycin effective; hot tub resolves without treatment); Cleveland Clinic folliculitis; BMJ Best Practice folliculitis. Pseudofolliculitis, steroid acne, decolonisation, furuncle drainage, glucose recalled, marked. Calculator: follicalc. */
registerPage({
id: "folliculitis",
title: "Folliculitis (bacterial, hot tub, Malassezia, eosinophilic)",
subtitle: "Inflamed hair follicles with small pustules on hair-bearing skin (via search summary). Types: Staphylococcal: commonest; topical mupirocin or clindamycin; Pseudomonas hot tub folliculitis: 1–2 days after a contaminated pool or tub; self-limiting; chlorinate; Gram-negative folliculitis: after long-term antibiotics; Malassezia (pityrosporum): itchy monomorphic papules on the trunk; topical or oral antifungal; Eosinophilic folliculitis: HIV or immunosuppression; antiretroviral therapy; biopsy; Recalled: Shaving-related pseudofolliculitis; Steroid acne; Recurrent staphylococcal disease: decolonise (nasal mupirocin, antiseptic washes); Furuncles need drainage; Check glucose if recurrent;",
age: "Adolescents and adults", specs: ["derm","id"],
keywords: ["folliculitis","bacterial folliculitis","Staphylococcus aureus follicle","hot tub folliculitis","Pseudomonas folliculitis","Malassezia folliculitis","pityrosporum folliculitis","gram-negative folliculitis","eosinophilic folliculitis HIV","pseudofolliculitis barbae","decolonisation","mupirocin"],
related: ["skin-abscess-adult","ssti-adult","hidradenitis-suppurativa","acne-rosacea","fungal-skin","hiv-adult","intertrigo","nasal-vestibulitis","eczema","bromhidrosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Small itchy or tender pustules centred on hair follicles are usually staphylococcal and settle with topical mupirocin or clindamycin and stopping shaving or occlusion; ask about hot tubs (Pseudomonas, self-limiting), long antibiotic courses (gram-negative), itchy uniform trunk papules after heat or antibiotics (Malassezia — antifungal), and HIV (eosinophilic folliculitis — antiretroviral therapy), and drain any boil that forms.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Staph.</p></div>
<div><h4>Hot tub</h4><p>Pseudomonas.</p></div>
<div><h4>Itchy trunk</h4><p>Malassezia.</p></div>
<div><h4>HIV</h4><p>Eosinophilic.</p></div>
<div><h4>Topical</h4><p>Mupirocin.</p></div>
<div><h4>Boil</h4><p>Drain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, hot springs (tshachu) are popular — Pseudomonas folliculitis after bathing is self-limiting; advise against shared razors and occlusive clothing in heat ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common; usually superficial (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Follicular infection or inflammation; occlusion, shaving, heat, immunosuppression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Topical vs oral antifungal for Malassezia.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Follicular pustules, itch, tenderness; distribution clues.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Acne, keratosis pilaris, miliaria, scabies, drug eruption.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pustule swab; KOH; biopsy if atypical; glucose, HIV test if recurrent/severe.</li></ul>
` },

{ id: "staging", title: "Folliculitis tool", html: `
<p>Enter features: the tool suggests type and treatment.</p>
<div class="calc" data-calc="follicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Topical antibiotic or antifungal per type.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("mupirocin")}; oral flucloxacillin or ${dr("cefalexin")} if extensive; ${dr("fluconazole")} for Malassezia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Immunosuppressed: biopsy and culture early.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent staph", "Decolonisation, household"],["Monomorphic itchy trunk papules", "Malassezia — antifungal"],["HIV, itchy papules", "Eosinophilic — ART, biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Furuncles, scarring, hyperpigmentation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>If not settling in 2 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Follicular pustules", [F.s("Exposure, itch, distribution"), F.a, F.d("Itchy monomorphic trunk?"), F.b([["Yes", F.e("Malassezia — antifungal")], ["No", F.e("Staph — topical antibiotic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics for Malassezia", "Worsens", "KOH"],["Missing HIV", "Missed diagnosis", "Test"],["Continued shaving", "Recurrence", "Advise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "S. aureus.")}
${qa("Intern/MO", "Hot tub organism?", "Pseudomonas.")}
${qa("Specialist", "Eosinophilic folliculitis treatment?", "ART.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls folliculitis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK547754/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MSD folliculitis (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/bacterial-skin-infections/folliculitis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">BMJ Best Practice folliculitis (via search summary). <a href="https://bestpractice.bmj.com/topics/en-gb/282" target="_blank" rel="noopener">BMJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, treatment", "<span class='warn'>Search summary</span>", "StatPearls/MSD"],["Decolonisation, glucose", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "follicalc"]], "qc")}
` }
]
});
