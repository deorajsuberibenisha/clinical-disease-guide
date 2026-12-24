/* Onychomycosis (fungal nail infection) — NEW (batch N-360, 22 Dec 2026). Related: fungal-skin, nail-disorders, nail-psoriasis, diabeticfoot-adult, ingrown-toenail, intertrigo, nail-lichen-planus, brittle-nail-syndrome, psoriasis, abnormal-lfts. Sources (search summaries): HSE Ireland Dermatophyte nail infections guideline and antibiotic-prescribing page (terbinafine 250 mg first choice with pre-treatment LFT; itraconazole continuous/pulse second; topicals only licensed agents, < 50% nail, matrix/lunula spared; amorolfine 5% weekly 6 months fingernails, 9–12 months toenails; toenail clearance > 6 months); MSD Manual Onychomycosis (confirm microscopy and culture or PCR); AAFP 2001 (itraconazole pulse as effective as continuous); Onychomycosis rapid evidence review (AFP 2021; PubMed 34652111 — terbinafine preferred); review PubMed 32239567 (efinaconazole, tavaborole penetration; azoles lower cure vs terbinafine); PMC10922011, PMC10231711. Durations, non-fungal mimics, tinea pedis, melanoma, diabetes recalled, marked. Calculator: onychocalc. */
registerPage({
id: "onychomycosis",
title: "Onychomycosis (fungal nail infection)",
subtitle: "Usually dermatophytes (Trichophyton rubrum) affecting toenails (via search summary). Confirm with nail clippings before oral treatment: microscopy and culture or PCR. First line: oral terbinafine 250 mg daily (LFTs beforehand), about 6 weeks for fingernails and 12 weeks for toenails (recalled), but clearance takes months as the nail grows. Itraconazole (continuous or pulsed) is second line. Topicals: only if less than 50% of the nail is involved and the matrix and lunula are spared; amorolfine 5% lacquer weekly for 6 months (fingers) or 9–12 months (toes); efinaconazole and tavaborole penetrate better. Recalled: Half of dystrophic nails are not fungal (psoriasis, trauma, lichen planus); Treat tinea pedis too; Recurrence is common; Consider subungual melanoma for a pigmented streak; Diabetes: treat to reduce foot ulcer and cellulitis risk;",
age: "Adults (mainly older); children uncommon", specs: ["derm","medicine"],
keywords: ["onychomycosis","fungal nail infection","tinea unguium","toenail fungus","nail clippings mycology","terbinafine nail","itraconazole pulse","amorolfine lacquer","efinaconazole","dermatophyte","nail dystrophy","Candida nail"],
related: ["fungal-skin","nail-disorders","nail-psoriasis","diabeticfoot-adult","ingrown-toenail","intertrigo","nail-lichen-planus","brittle-nail-syndrome","psoriasis","abnormal-lfts"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Thick, discoloured, crumbly toenails are often — but not always — fungal: send nail clippings for microscopy and culture (or PCR) before oral treatment, then use terbinafine 250 mg daily for about 12 weeks for toenails (6 weeks for fingernails) after checking liver tests, reserve topical lacquers (amorolfine, efinaconazole) for mild infection affecting under half the nail without matrix involvement, treat any athlete's foot, and warn that the nail takes 9–12 months to look normal and that recurrence is common.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Confirm</h4><p>Clippings.</p></div>
<div><h4>First line</h4><p>Terbinafine.</p></div>
<div><h4>Toenail</h4><p>~12 weeks.</p></div>
<div><h4>Topical</h4><p>&lt;50%, no matrix.</p></div>
<div><h4>Mimics</h4><p>Psoriasis, trauma.</p></div>
<div><h4>Expect</h4><p>Slow regrowth.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, terbinafine is not on every district formulary and mycology is limited to referral labs — confirm where possible, and prioritise treatment for people with diabetes or recurrent cellulitis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence rises with age, diabetes, peripheral vascular disease (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Distal lateral subungual invasion most common; white superficial; proximal subungual (HIV).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment durations; topical efficacy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Yellow-white discoloration, subungual hyperkeratosis, onycholysis, tinea pedis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Nail psoriasis, trauma, lichen planus, yellow nail syndrome, subungual melanoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clippings/subungual debris for microscopy, culture, PCR; LFT before terbinafine.</li></ul>
` },

{ id: "staging", title: "Onychomycosis tool", html: `
<p>Enter details: the tool suggests a regimen.</p>
<div class="calc" data-calc="onychocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Confirm, oral terbinafine, foot care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oral terbinafine (first line); itraconazole pulses; ${dr("clotrimazole")} for coexisting tinea pedis; ${dr("fluconazole")} weekly is an alternative where others unavailable.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: topical first; oral if extensive.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pigmented band widening", "Biopsy — melanoma"],["Culture negative, dystrophic", "Consider psoriasis/trauma"],["Liver disease", "Avoid terbinafine; topical"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cellulitis, diabetic foot ulcers, pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 3 months and 12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal nail", [F.s("Clippings for mycology"), F.a, F.d("Fungal confirmed?"), F.b([["Yes", F.e("Terbinafine (or topical if mild)")], ["No", F.e("Other nail disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating without confirmation", "Half not fungal", "Mycology"],["Stopping when nail still abnormal", "Expect slow growth", "Counsel"],["Ignoring tinea pedis", "Reinfection", "Treat feet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organism?", "Trichophyton rubrum.")}
${qa("Intern/MO", "First-line oral?", "Terbinafine.")}
${qa("Specialist", "Topical criteria?", "< 50% nail, matrix spared.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HSE dermatophyte nail infection guideline (via search summary). <a href="https://assets.hse.ie/media/documents/Dermatophyte_nail_infections_guideline.pdf" target="_blank" rel="noopener">HSE</a></li>
<li id="ref-2">Onychomycosis rapid evidence review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34652111/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">MSD onychomycosis (via search summary). <a href="https://www.msdmanuals.com/en-gb/professional/dermatologic-disorders/nail-disorders/onychomycosis" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mycology, regimens", "<span class='warn'>Search summary</span>", "HSE/MSD"],["Durations, mimics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "onychocalc"]], "qc")}
` }
]
});
