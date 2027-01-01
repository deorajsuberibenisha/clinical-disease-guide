/* Acrokeratosis paraneoplastica (Bazex syndrome) — NEW (batch N-444, 22 Dec 2026). Related: paraneoplastic-syndromes, psoriasis, nail-disorders, lung-cancer-adult, skin-cancer, palmoplantar-keratoderma, erythroderma, glucagonoma, ichthyosis, erythrokeratoderma. Sources (search summaries): Cureus 2023 narrative review of Bazex syndrome (PMC10505057 — rare acral psoriasiform dermatosis linked to malignancy, most frequently squamous cell carcinoma of the upper aerodigestive tract; psoriasiform changes on digits spreading to ears and nose and later limbs and trunk; three proposed pathogenic pathways including a Th2 shift driven by lung squamous cell carcinoma); Heliyon 2024 two cases with literature review; StatPearls NBK459391; PMC10906289 and PMC7669396 (tumour site breakdown of head and neck 39–60%, lung 14–15%, oesophagus 8–9%; eruption preceding the cancer diagnosis and resolving with resection); nail review of 48 cases (onychodystrophy of multiple nails with atypical psoriasiform dermatoses as a prompt). The timing of the rash before diagnosis and its value as an early warning, the typical patient, the peripheral distribution and severity of nail change, treatment resistance as a clue, behaviour as a marker of disease activity, and the specific search to perform recalled, marked. Calculator: bazexcalc. */
registerPage({
id: "acrokeratosis-paraneoplastica",
title: "Acrokeratosis paraneoplastica (Bazex syndrome)",
subtitle: "Reviews and case series (via search summary): this is a rare skin disorder linked to internal cancers, most often squamous cell carcinoma of the upper aerodigestive tract, described as a rare acral psoriasiform dermatosis tied to malignancies, most frequently squamous cell carcinoma, with the carcinoma usually involving the upper aerodigestive tract although almost any squamous cell malignancy can be associated; one reported breakdown places head and neck tumours first at 39–60%, lung second at 14–15% and oesophagus third at 8–9%, with squamous cell carcinoma the commonest histology; psoriasiform changes appear on the digits and can spread to the ears and nose, and in later stages to the limbs and trunk, with lesions often described as psoriasis-like and able to involve the nails, and a nail-focused review of 48 cases suggesting the diagnosis be considered in patients with onychodystrophy involving multiple nails alongside atypical psoriasiform dermatoses; the skin eruption often presents before an internal malignancy is diagnosed, and in one case series the eruption resolved with resection of the cancer; the mechanism is not fully understood, with three primary pathways proposed and one involving a shift towards a Th2 immune response driven by lung squamous cell carcinoma. Recalled: the reason this eruption matters out of all proportion to its rarity is timing — the rash precedes the diagnosis of the cancer in most patients, often by months and sometimes by more than a year, so recognising it is a chance to find a curable head and neck or oesophageal carcinoma early rather than late; the patient is characteristically a middle-aged or older man who smokes and drinks, and the rash begins symmetrically at the very periphery, on the fingers, toes, the helices of the ears and the tip of the nose, as violaceous to red scaly psoriasiform plaques, with severe nail changes — thickening, subungual hyperkeratosis, onycholysis and sometimes loss of nails — that are often more impressive than the skin itself; the eruption is notoriously resistant to topical steroids and to everything else that psoriasis responds to, which is itself a diagnostic clue, and it clears when the tumour is treated and recurs when the tumour relapses, making it a marker of disease activity; the practical instruction is that an adult with a new acral psoriasiform eruption with marked nail dystrophy who does not respond to treatment needs a careful search for malignancy, specifically ear, nose and throat examination with laryngoscopy, chest imaging and, where there is dysphagia or risk factors, oesophageal assessment, and the search should be repeated if the first round is negative and the rash persists.",
age: "Adults, mainly older men", specs: ["derm","onc"],
keywords: ["acrokeratosis paraneoplastica","bazex syndrome","acral psoriasiform rash with nail dystrophy","rash before cancer diagnosis","upper aerodigestive squamous cell carcinoma","psoriasis not responding to treatment","ear and nose scaling","paraneoplastic dermatosis"],
related: ["paraneoplastic-syndromes","psoriasis","nail-disorders","lung-cancer-adult","skin-cancer","palmoplantar-keratoderma","erythroderma","glucagonoma","ichthyosis","erythrokeratoderma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A middle-aged or older man who smokes and drinks, with violaceous scaly psoriasiform plaques on the fingers, toes, ear helices and nose, marked nail dystrophy, and a rash that does not respond to any psoriasis treatment, has acrokeratosis paraneoplastica — the rash usually precedes the cancer diagnosis, so this is a chance to find a curable upper aerodigestive squamous carcinoma early.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Fingers, ears, nose.</p></div>
<div><h4>Nails</h4><p>Badly affected.</p></div>
<div><h4>Clue</h4><p>Nothing works.</p></div>
<div><h4>Timing</h4><p>Before the cancer.</p></div>
<div><h4>Look</h4><p>Head, neck, chest.</p></div>
<div><h4>Clears</h4><p>When tumour treated.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where tobacco, betel and alcohol use make upper aerodigestive cancers important, an adult with a new acral psoriasiform rash and marked nail dystrophy that does not respond to treatment should have ear, nose and throat examination with laryngoscopy and a chest radiograph, and oesophageal assessment where there is dysphagia. Repeat the search if the first round is negative and the rash persists ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare paraneoplastic dermatosis; mostly older men ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tumour-related immune mechanisms, including a shift towards a Th2 response, are proposed; cross-reactivity between tumour and epidermal basement membrane antigens is another suggested pathway.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported tumour site percentages vary between series.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Symmetrical violaceous scaly psoriasiform plaques on fingers, toes, ear helices and nose.</li><li>Severe nail change: thickening, subungual hyperkeratosis, onycholysis, nail loss.</li><li>Later spread to limbs and trunk; resistance to treatment; clearance when the tumour is treated.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Psoriasis", "Responds to treatment; typical plaques and family history"],["Chronic hand eczema", "Itch, vesicles, exposure history"],["Tinea manuum", "Positive microscopy; unilateral"],["Necrolytic migratory erythema", "Glucagonoma; migratory erosive eruption"],["Lichen planus", "Violaceous polygonal papules, Wickham striae"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ear, nose and throat examination with laryngoscopy; chest imaging.</li><li>Oesophageal assessment where there is dysphagia or risk factors.</li><li>Skin biopsy to exclude mimics; repeat the malignancy search if negative and the rash persists.</li></ul>
` },

{ id: "staging", title: "Bazex syndrome tool", html: `
<p>Enter age and note features: the tool estimates the likelihood and sets out the cancer search.</p>
<div class="calc" data-calc="bazexcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Find and treat the underlying malignancy — this is the treatment.${r(1,2)}</li><li>Emollients and symptomatic skin care meanwhile; topical steroids usually fail.</li><li>Expect the rash to clear with tumour treatment and to recur with relapse.</li><li>Repeat the search if the first investigations are negative and the rash persists.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No skin-directed drug controls it; resistance to psoriasis treatment is itself a diagnostic clue.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Smokers and drinkers: highest risk; examine the upper aerodigestive tract thoroughly.</li><li>Patients in remission: recurrence of the rash may signal tumour relapse.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["First cancer search negative", "Repeat it; the rash can precede diagnosis by over a year"],["Treated as resistant psoriasis for months", "Reconsider and investigate for malignancy"],["Rash returns after cancer treatment", "Assess for tumour relapse"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Delayed cancer diagnosis; nail loss and functional impairment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Joint dermatology and oncology review; the skin tracks tumour activity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult with treatment-resistant acral psoriasiform rash and nail dystrophy", [F.s("ENT examination with laryngoscopy, chest imaging, oesophageal assessment if indicated"), F.a, F.d("Malignancy found?"), F.b([["Yes", F.e("Treat the tumour: the rash clears with successful treatment")], ["No", F.e("Continue skin care and REPEAT the search while the rash persists")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating it as psoriasis", "Curable cancer found late", "Resistance to treatment is a clue"],["Stopping after one negative search", "Tumour appears later", "Repeat while the rash persists"],["Ignoring nail changes", "Diagnosis missed", "Multiple dystrophic nails with an atypical rash should prompt it"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which cancer is most often associated?", "Squamous cell carcinoma of the upper aerodigestive tract.")}
${qa("Intern/MO", "Where does the rash start?", "Fingers, toes, ear helices and the tip of the nose.")}
${qa("Specialist", "What does recurrence of the rash after treatment suggest?", "Tumour relapse.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bazex syndrome: a narrative review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10505057/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls. Acrokeratosis paraneoplastica (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK459391" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tumour associations and site breakdown, morphology and spread, nail findings, resolution with resection", "<span class='warn'>Search summary</span>", "Reviews/series"],["Timing before diagnosis, typical patient, treatment resistance as a clue, the specific search to perform", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bazexcalc"]], "qc")}
` }
]
});
