/* Grover disease (transient acantholytic dermatosis) — NEW (batch N-403, 22 Dec 2026). Related: darier-disease, eczema, generalised-pruritus, urticaria, photodermatoses, folliculitis, scabies-adult, drug-eruptions, dermatitis-herpetiformis, asteatotic-eczema. Sources (search summaries): Bellinato et al., JDDG 2020 systematic review (topical steroids ~70%, systemic retinoids 86%, systemic steroids 64%; winter diagnosis); Aldana & Khachemoune, Int J Dermatol 2020 (PubMed 31724740 — subtypes, self-limiting, first-line TCS/vitamin D analogues, antihistamines); Lynchburg J Med Sci review (337 patients; biologics); JDD 2020 (chemotherapy-associated); PMC8739631; Cleveland Clinic. Age/sex, morphology, triggers (heat/sweat recalled; sources emphasise winter/xerosis), course, histological patterns and flare advice recalled, marked. Calculator: grovcalc. */
registerPage({
id: "grover-disease",
title: "Grover disease (transient acantholytic dermatosis)",
subtitle: "Reviews (via search summary): itchy acantholytic disorder of the trunk in middle-aged and older men; Bellinato 2020 systematic review (1970–2019) — topical corticosteroids most used (about 70% response), systemic retinoids (86%) and systemic corticosteroids (64%) as second line; often self-limiting — management aims at prevention and symptom relief; first line topical steroids and vitamin D analogues with antihistamines; emollients; biologics (etanercept, dupilumab) tried in severe refractory disease; more often diagnosed in winter, linked to xerosis; chemotherapy-associated cases mostly controlled with topical steroids and emollients. Recalled: typically men over 50; small red-brown itchy papules and papulovesicles on chest and back; triggers reported — heat, sweating, fever, bed rest (persistent form), sun, ionising radiation, some drugs (e.g. targeted cancer therapies); course from weeks (transient) to years (persistent); biopsy shows focal acantholysis (several histological patterns: Darier-like, Hailey-Hailey-like, pemphigus-like, spongiotic); avoid overheating and vigorous exercise during flares.",
age: "Middle-aged and older adults (mostly men over 50)", specs: ["derm"],
keywords: ["grover disease","transient acantholytic dermatosis","itchy bumps chest back older man","truncal papules itch elderly","acantholytic dermatosis","grovers disease","itchy rash back after hospital stay"],
related: ["darier-disease","eczema","generalised-pruritus","urticaria","photodermatoses","folliculitis","scabies-adult","drug-eruptions","dermatitis-herpetiformis","asteatotic-eczema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden very itchy small red-brown bumps and blisters on the chest and back of an older man — often after illness, bed rest, heat, sweating or in dry winter skin — suggest Grover disease, a usually self-limiting acantholytic rash; confirm with biopsy if unsure, treat with moisturisers, topical steroid or vitamin D analogue and antihistamines, avoid overheating, and use oral retinoids or short steroid courses only for persistent severe cases.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Men &gt; 50.</p></div>
<div><h4>Where</h4><p>Chest, back.</p></div>
<div><h4>Itch</h4><p>Marked.</p></div>
<div><h4>Biopsy</h4><p>Acantholysis.</p></div>
<div><h4>First</h4><p>Topical steroid.</p></div>
<div><h4>Course</h4><p>Often transient.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, itchy truncal rashes in older men are often treated as scabies or fungal infection; if no burrows or scaling and the rash persists, consider Grover disease and refer for biopsy; emollients and ${dr("cetirizine")} are first steps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Probably under-diagnosed; seen in a small percentage of trunk biopsies (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Focal loss of keratinocyte adhesion (acantholysis), possibly linked to sweat duct occlusion, dryness and heat; not inherited.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Heat/sweating vs winter xerosis as main triggers is inconsistent across sources.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Small firm red-brown papules, papulovesicles, crusts on central chest, back, abdomen.</li><li>Intense itch, often out of proportion.</li><li>Transient (weeks–months) or persistent (years).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Scabies", "Burrows, hands/genitals, contacts"],["Folliculitis", "Follicular pustules"],["Darier disease", "Young onset, nail signs, family history"],["Dermatitis herpetiformis", "Extensor sites, coeliac disease"],["Insect bites", "Exposed sites, history"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy (focal acantholysis with dyskeratosis).</li><li>Scabies scraping if uncertain; drug history.</li></ul>
` },

{ id: "staging", title: "Grover tool", html: `
<p>Tick the findings: the tool suggests diagnosis and treatment.</p>
<div class="calc" data-calc="grovcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emollients, avoid heat, sweating and friction.${r(1,2)}</li><li>Mid-potency topical corticosteroid or vitamin D analogue; antihistamines (${dr("cetirizine")}).</li><li>Persistent/severe: oral retinoid or short course ${dr("prednisolone")}; phototherapy; biologics rarely.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review new drugs (e.g. targeted cancer therapies) as possible triggers.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bedbound patients: rash may persist until mobilised.</li><li>Cancer patients on targeted therapy: dermatology co-management.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Itchy back rash after ICU stay", "Consider Grover — topical steroid, cool environment"],["Scabies treatment failed twice", "Reassess — biopsy"],["Persistent for years", "Oral retinoid or phototherapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Excoriation, secondary infection, sleep disturbance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after 4–6 weeks; most resolve.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy truncal papules in older man", [F.s("Exclude scabies/folliculitis; biopsy if unsure"), F.a, F.d("Grover?"), F.b([["Yes", F.e("Emollient, TCS/vit D, antihistamine")], ["No", F.e("Treat alternative")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated scabicides", "Irritation, delay", "Biopsy persistent cases"],["Ignoring heat/sweat triggers", "Persistent flares", "Advise cooling"],["Long oral steroid courses", "Side effects", "Short courses only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Older man with itchy truncal papules.")}
${qa("Intern/MO", "Histology?", "Focal acantholysis.")}
${qa("Specialist", "First-line treatment?", "Topical corticosteroids (± vitamin D analogue, antihistamine).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Aldana PC, Khachemoune A. Grover disease: review of subtypes with focus on management (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31724740/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Grover disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8739631" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Demographics, treatments and response rates", "<span class='warn'>Search summary</span>", "Systematic/narrative reviews"],["Triggers, course, histological variants", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "grovcalc"]], "qc")}
` }
]
});
