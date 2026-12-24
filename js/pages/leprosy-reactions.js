/* Leprosy reactions and neuritis — NEW (batch N-286, 22 Dec 2026). Related: leprosy, erythema-nodosum, neuropathy-adult, uveitis, long-term-steroid-therapy, strongyloidiasis, diabeticfoot-adult, ulnar-neuropathy-cubital, radial-peroneal-nerve-palsy, pregnancy-dermatoses. Sources (search summaries): WHO SEARO. Leprosy/Hansen disease: management of reactions and prevention of disabilities (technical guidance 2020; section on type 1 reactions and neuritis); MSF Clinical Guidelines — Leprosy (prednisolone 0.5–1 mg/kg/day for 2 weeks then taper for reversal reactions; same regimen for 3 months for ENL); WHO-derived ENL guidance (prednisolone ≤ 1 mg/kg/day, 12 weeks; clofazimine 100 mg tds up to 12 weeks, 4–6 weeks to full effect); PMC3953021 review (thalidomide effective; WHO position on thalidomide differs between sources). The 40 mg/12–20-week standard course, clinical features, silent neuropathy, strongyloides and self-care recalled, marked. Calculator: leprxcalc. */
registerPage({
id: "leprosy-reactions",
title: "Leprosy reactions and neuritis",
subtitle: "Immune-mediated episodes that can occur before, during or after multidrug therapy (MDT). They are the main cause of nerve damage and disability in leprosy, so they are medical emergencies for the nerves. Type 1 (reversal) reaction: a delayed-type hypersensitivity flare in borderline leprosy (BT, BB, BL). Existing skin lesions become red, swollen and tender; new lesions may appear; Acute neuritis: nerve pain or tenderness, new loss of sensation or muscle weakness (ulnar, median, common peroneal, posterior tibial, facial nerves); oedema of the hands and feet; Often occurs in the first months of MDT, or postpartum; Type 2 reaction (erythema nodosum leprosum, ENL): an immune-complex reaction in lepromatous (LL) and BL leprosy. Crops of painful red nodules, with fever and malaise; Neuritis, iritis or iridocyclitis, orchitis, arthritis, lymphadenitis, dactylitis, nephritis; Often recurrent or chronic; Silent neuropathy: loss of nerve function without pain. Detect it by regular voluntary muscle testing (VMT) and sensory testing (ST), using a monofilament or ballpoint pen. Management (WHO 2020 reactions manual and MSF guidance via search summary; doses partly recalled): Continue MDT. Do not stop it because of a reaction; Mild type 1 reaction (skin only, no neuritis): NSAIDs or aspirin, rest; Severe type 1 reaction (neuritis, nerve function impairment, lesion over a major nerve or the face, ulceration): prednisolone. MSF gives 0.5–1 mg/kg/day, tapered as the nerve signs recede. The standard WHO course is about 40 mg/day, tapered over 12–20 weeks (recalled). Rest the limb and splint the affected nerve; ENL: prednisolone (no more than 1 mg/kg/day; about 12 weeks). For severe or recurrent ENL, clofazimine 100 mg three times daily for up to 12 weeks, then tapered (it takes 4–6 weeks to work). Thalidomide works but its teratogenicity restricts it; sources differ on WHO support for its use, and it is used where available under strict control. Check for strongyloidiasis before long steroid courses (ivermectin in endemic areas); give eye care for iritis; Prevention of disability: self-care (daily skin inspection, soaking and oiling, protective footwear), physiotherapy, reconstructive surgery; Ask about and screen for steroid complications: diabetes, TB, peptic ulcer, hypertension, osteoporosis;",
age: "Adolescents and adults", specs: ["derm","id","neuro"],
keywords: ["leprosy reactions","type 1 reversal reaction","erythema nodosum leprosum ENL","leprosy neuritis nerve function impairment","silent neuropathy voluntary muscle testing","prednisolone leprosy reaction","clofazimine ENL","thalidomide ENL teratogenic","continue MDT during reaction","ulnar nerve tenderness leprosy","iritis orchitis ENL","prevention of disability self-care"],
related: ["leprosy","erythema-nodosum","neuropathy-adult","uveitis","long-term-steroid-therapy","strongyloidiasis","diabeticfoot-adult","ulnar-neuropathy-cubital","radial-peroneal-nerve-palsy","pregnancy-dermatoses"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Leprosy reactions threaten nerves — type 1 (reversal: inflamed existing lesions, neuritis) and type 2 (ENL: painful nodules, fever, iritis, orchitis); test nerve function (VMT/ST) at every visit to catch silent neuropathy, continue MDT, treat neuritis or severe reactions with a tapering prednisolone course (≈ 0.5–1 mg/kg), add clofazimine for severe/recurrent ENL, rest and splint, and teach self-care to prevent disability.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Type 1</h4><p>Lesions + neuritis.</p></div>
<div><h4>Type 2</h4><p>ENL nodules.</p></div>
<div><h4>Check</h4><p>VMT/ST.</p></div>
<div><h4>Treat</h4><p>Prednisolone.</p></div>
<div><h4>ENL extra</h4><p>Clofazimine.</p></div>
<div><h4>MDT</h4><p>Continue.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has achieved leprosy elimination but sporadic cases and reactions still occur, including in migrants — refer suspected reactions to the National Leprosy Programme/JDWNRH dermatology, keep monitoring nerve function after MDT completion, and use the programme's prednisolone and clofazimine supplies ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Reactions cause most leprosy disability ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Type 1: cell-mediated upgrading; type 2: immune complexes, neutrophils, TNF-α.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid dose and duration; thalidomide endorsement.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Red swollen lesions, nerve pain, weakness, nodules, fever, eye pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Drug reaction (dapsone), cellulitis, erythema nodosum of other causes, relapse.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>VMT/ST mapping; slit-skin smear; FBC, glucose; urinalysis in ENL.</li></ul>
` },

{ id: "staging", title: "Leprosy reaction tool", html: `
<p>Tick findings: the tool classifies the reaction and suggests treatment.</p>
<div class="calc" data-calc="leprxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Continue MDT, steroids, clofazimine, nerve protection.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("clofazimine")}; thalidomide (restricted); ${dr("aspirin")} for mild.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/postpartum: reactions common; thalidomide contraindicated.</li><li>Children: weight-based prednisolone.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New foot drop during MDT", "Severe type 1 — prednisolone, splint, continue MDT"],["Recurrent ENL on steroids", "Add clofazimine"],["Red eye in ENL", "Urgent ophthalmology — iritis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent nerve damage, claw hand, foot drop, blindness, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly VMT/ST during steroid course; continue after MDT.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leprosy patient with new symptoms", [F.s("VMT/ST, skin, eyes"), F.a, F.d("Neuritis or severe?"), F.b([["Yes", F.e("Prednisolone course, splint, continue MDT")], ["No", F.e("NSAID, rest, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping MDT", "Relapse", "Continue"],["Missing silent neuropathy", "Disability", "Routine VMT/ST"],["Short steroid courses", "Rebound neuritis", "Slow taper"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ENL occurs in which leprosy type?", "Lepromatous/BL.")}
${qa("Intern/MO", "Treat type 1 with neuritis?", "Prednisolone course, continue MDT.")}
${qa("Specialist", "Steroid-sparing ENL drug?", "Clofazimine (or thalidomide).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO SEARO. Management of reactions and prevention of disabilities (2020) (via search summary). <a href="https://www.who.int/publications/i/item/9789290227595" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">MSF Clinical Guidelines. Leprosy (via search summary). <a href="https://medicalguidelines.msf.org/en/viewport/CG/english/leprosy-16689690.html" target="_blank" rel="noopener">MSF</a></li>
<li id="ref-3">Review of leprosy reactions (PMC3953021) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3953021/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroid/clofazimine regimens", "<span class='warn'>Search summary</span>", "MSF, WHO"],["Features, 40 mg course, self-care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "leprxcalc"]], "qc")}
` }
]
});
