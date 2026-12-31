/* Erythema annulare centrifugum — NEW (batch N-403, 22 Dec 2026). Related: fungal-skin, granuloma-annulare, urticaria, lyme-disease, erythema-multiforme, psoriasis, sarcoidosis, non-hodgkin-lymphoma, drug-eruptions, cutaneous-lupus. Sources (search summaries): StatPearls Erythema annulare centrifugum (NBK482494 — idiopathic, infections, fungi, drugs, prognosis); Patient.info professional; PMC10304246 (paraneoplastic EAC review — 62.5% lymphoproliferative, 37.5% solid; precedes and recurs with relapse); PMC8255735 (drug case). Morphology, trailing scale, deep vs superficial, sites, course, KOH, histology and treatment recalled, marked. Calculator: eaccalc. */
registerPage({
id: "erythema-annulare-centrifugum",
title: "Erythema annulare centrifugum",
subtitle: "StatPearls NBK482494, Patient.info and reviews (via search summary): mostly idiopathic; superficial form possibly a hypersensitivity reaction; associations — infections (E. coli, streptococci, tuberculosis), fungi (Candida, dermatophytes including tinea pedis, Malassezia), drugs (withdraw offending drug; e.g. tocilizumab case), and malignancy — paraneoplastic EAC can reveal undiagnosed cancer (in one review 62.5% lymphoproliferative, 37.5% solid; leukaemia and lymphoma most common), often preceding diagnosis and recurring with relapse; prognosis excellent unless malignancy or systemic disease. Recalled: annular or arcuate red rings that slowly expand outward (few mm per day) with central clearing and a fine \"trailing\" scale on the inner edge of the advancing border (superficial type); deep type — firm indurated border without scale; trunk, thighs; mild itch; lasts weeks to months, may recur for years; KOH scraping of rings and feet to exclude tinea; biopsy — \"coat-sleeve\" perivascular lymphocytic infiltrate; treat cause; topical steroids, antifungals if tinea; review for cancer symptoms.",
age: "Adults (any age)", specs: ["derm"],
keywords: ["erythema annulare centrifugum","eac","annular erythema","expanding red rings trailing scale","ring rash not ringworm","figurate erythema","gyrate erythema","paraneoplastic annular rash"],
related: ["fungal-skin","granuloma-annulare","urticaria","lyme-disease","erythema-multiforme","psoriasis","sarcoidosis","non-hodgkin-lymphoma","drug-eruptions","cutaneous-lupus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Red rings that slowly widen outward with a clear centre and a thin rim of scale trailing just inside the advancing edge are typical of erythema annulare centrifugum — a reactive rash, usually without a cause, but sometimes triggered by fungal infection (check the feet), other infections or drugs, and rarely the first sign of lymphoma or leukaemia; scrape for fungus, review medicines, ask about weight loss and night sweats, and treat with topical steroid once tinea is excluded.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Expanding rings.</p></div>
<div><h4>Edge</h4><p>Trailing scale.</p></div>
<div><h4>Exclude</h4><p>Tinea.</p></div>
<div><h4>Ask</h4><p>Drugs, B symptoms.</p></div>
<div><h4>Treat</h4><p>Cause, TCS.</p></div>
<div><h4>Course</h4><p>Weeks–months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ring-shaped rashes are commonly treated as ringworm; if KOH is negative or antifungals fail, consider EAC; check for tinea pedis and TB, review drugs, and refer persistent cases with systemic symptoms for evaluation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; most cases idiopathic and self-limiting (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A hypersensitivity reaction to an internal or external antigen with perivascular lymphocytic inflammation that spreads centrifugally.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How far to investigate for malignancy is not standardised; most advise clinical screening.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Annular/arcuate erythematous plaques expanding slowly, central clearing.</li><li>Superficial type: trailing scale inside edge; deep type: firm, no scale.</li><li>Trunk, thighs, buttocks; mild or no itch.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Tinea corporis", "Leading-edge scale, KOH positive"],["Granuloma annulare", "Beaded papular ring, no scale"],["Erythema migrans (Lyme)", "Tick bite, single expanding lesion"],["Subacute cutaneous lupus", "Photo-distributed, Ro antibodies"],["Urticaria", "Lesions last < 24 h"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>KOH microscopy of rings and feet/nails.</li><li>Biopsy if atypical (coat-sleeve lymphocytic infiltrate).</li><li>Full blood count; further tests guided by symptoms (TB, lymphoma).</li></ul>
` },

{ id: "staging", title: "EAC tool", html: `
<p>Tick the findings: the tool suggests checks and treatment.</p>
<div class="calc" data-calc="eaccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat underlying cause: antifungal for tinea (${dr("clotrimazole")}, ${dr("fluconazole")}), stop offending drug, treat infection.${r(1,2)}</li><li>Topical corticosteroid for symptoms; antihistamine for itch.</li><li>Persistent/recurrent: re-evaluate for systemic disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Do not use steroid–antifungal combinations blindly; confirm diagnosis first.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults with new EAC and B symptoms: screen for lymphoma/leukaemia.</li><li>Pregnancy: usually benign.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rings not improving with antifungal", "KOH, biopsy — consider EAC"],["EAC with weight loss and night sweats", "FBC, imaging for lymphoma"],["Recurrent EAC for years", "Look for chronic fungal or other trigger"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Usually none; important as marker of underlying disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review until resolved; reassess if recurrent.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Expanding annular rash", [F.s("KOH; drug and symptom review"), F.a, F.d("Tinea?"), F.b([["Yes", F.e("Antifungal")], ["No", F.e("EAC: treat cause, topical steroid, screen if red flags")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming all rings are ringworm", "Wrong treatment", "KOH"],["Ignoring B symptoms", "Missed lymphoma", "Ask and examine"],["Missing tinea pedis trigger", "Recurrence", "Examine feet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is the scale?", "Trailing inside the advancing edge.")}
${qa("Intern/MO", "First test?", "KOH scraping.")}
${qa("Specialist", "Most common associated malignancy group?", "Lymphoproliferative disorders.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Erythema annulare centrifugum (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482494/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Paraneoplastic erythema annulare centrifugum review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10304246" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, malignancy association, prognosis", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Morphology, histology, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eaccalc"]], "qc")}
` }
]
});
