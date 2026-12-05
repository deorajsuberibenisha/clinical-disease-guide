/* Mastocytosis (cutaneous and systemic) and mast cell activation syndrome — children and adults.
   NEW page (batch N-45, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Mastocytosis and Mast Cell Activation Syndrome (Fernandez, Sept 2026:
   clonal mast cell proliferation; KIT D816V in ~80–95% of adults and ~30% of children with systemic disease; mediators histamine,
   heparin, leukotrienes, cytokines; triggers — physical touch, exercise, alcohol, NSAIDs, opioids, insect stings, foods; cutaneous
   mastocytosis mainly in children — maculopapular (formerly urticaria pigmentosa; salmon/brown, monomorphic or polymorphic), diffuse
   cutaneous, mastocytoma (1–5 cm solitary); childhood cutaneous forms rarely progress, adult ones may; systemic mastocytosis mainly adults —
   multifocal marrow lesions ± skin, nodes, liver, spleen, GI; indolent, smouldering, aggressive, with associated haematological neoplasm,
   mast cell leukaemia (> 20% marrow mast cells); MCAS — inappropriate mediator release without clonal proliferation, associated with POTS
   and EDS, tachycardia, syncope, urticaria, flushing, nausea, vomiting, brain fog; pruritus; Darier sign (urtication of lesion when rubbed)
   differs from dermatographism; flushing commonest systemic symptom; anaphylactoid/anaphylactic reactions with syncope and shock; peptic
   ulcer epigastric pain, nausea, vomiting, chronic diarrhoea, arthralgia, bone pain, neuropsychiatric change; portal hypertension, ascites;
   DDx carcinoid, VIPoma, gastrinoma, chronic urticaria; diagnosis — bone marrow biopsy + serum tryptase (baseline and during symptoms);
   skin biopsy does not replace marrow; WHO criteria — 1 major + ≥ 1 minor or ≥ 3 minor: major = multifocal dense aggregates > 15 mast
   cells in marrow/extracutaneous organ; minor = > 25% atypical/spindle mast cells, KIT codon 816 mutation, CD2/CD25 expression, baseline
   tryptase > 20 ng/mL (> 11.4 elevated in most labs); tryptase normal in cutaneous mastocytosis and MCAS; MCAS needs all 3 — compatible
   symptoms, mediator rise (tryptase during event 20% + 2 ng/mL above baseline, or urinary N-methylhistamine, PGD2, LTE4), response to
   anti-mediator therapy; MCAS is often over-diagnosed; bone density may show osteoporosis; treatment — cutaneous: H1 blockers; children
   usually resolve; adults PUVA or topical steroid; mastocytoma involutes; systemic: H1 + H2 blockers for all, adrenaline autoinjector,
   aspirin for flushing (not children — Reye; may raise leukotrienes), cromolyn, ketotifen; omalizumab sometimes; anaphylaxis — adrenaline,
   inhaled beta-agonist, IV fluids; aggressive — midostaurin, avapritinib (also indolent symptoms), interferon alfa-2b, glucocorticoids,
   imatinib only if no D816V, cytotoxics for mast cell leukaemia; MCAS — cromolyn/ketotifen, H1 + H2, aspirin, montelukast; avoid
   triggers).
   Bhutan STG 2024: no mastocytosis section (grep 5 Dec 2026). NEML 2025: cetirizine 10 mg, famotidine 20 mg tablet and injection,
   adrenaline 1 mg/mL injection, aspirin 300 mg; no montelukast, cromolyn (oral), ketotifen or midostaurin. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "mastocytosis",
title: "Mastocytosis and Mast Cell Activation Syndrome",
subtitle: "Brown itchy spots in a toddler that welt when rubbed, or an adult with flushing, diarrhoea and unexplained anaphylaxis — measure tryptase, give H1 + H2 blockers and an adrenaline plan, and avoid the triggers",
age: "Child + adult", specs: ["derm", "medicine", "onc", "paeds", "emerg"],
keywords: ["mastocytosis", "systemic mastocytosis", "cutaneous mastocytosis", "urticaria pigmentosa", "maculopapular cutaneous mastocytosis", "mastocytoma", "Darier sign", "mast cell activation syndrome", "MCAS", "serum tryptase", "KIT D816V", "flushing", "unexplained anaphylaxis", "idiopathic anaphylaxis", "cromolyn", "ketotifen", "midostaurin", "avapritinib", "mast cell leukaemia", "H1 H2 blockers"],
related: ["urticaria", "anaphylaxis-adult", "anaphylaxis-child", "eczema", "gerd-adult", "osteoporosis-adult", "myelodysplastic-syndromes", "syncope-adult", "marfan-ehlers-danlos"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Sep 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Child</h4><p>Salmon or brown itchy macules/papules, or a single 1–5 cm mastocytoma; rubbing a lesion makes it welt (<b>Darier sign</b>). Usually fades — H1 antihistamine only ${r(1)}.</p></div>
<div><h4>Adult</h4><p>Flushing, itching, epigastric pain/ulcer, diarrhoea, bone pain, fainting or anaphylaxis (e.g. after a sting) → systemic mastocytosis ${r(1)}.</p></div>
<div><h4>Test</h4><p>Baseline serum tryptase (&gt; 20 ng/mL is a minor criterion) and during attacks; bone marrow biopsy confirms systemic disease ${r(1)}.</p></div>
<div><h4>Treat</h4><p>H1 + H2 blockers for all systemic cases; adrenaline autoinjector for every patient; avoid triggers (NSAIDs, opioids, alcohol, heat/friction, stings) ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on mastocytosis ${r(2)}. NEML 2025 lists ${dr("cetirizine")} (H1), ${dr("famotidine")} (H2), adrenaline 1 mg/mL injection and ${dr("aspirin")}; montelukast, oral cromolyn, ketotifen and kinase inhibitors are not listed ${r(3)} ${LB.loc()}. Adrenaline autoinjectors are not routinely available — teach patients/families to carry and use an ampoule-and-syringe kit if prescribed ${LB.exp("ADRENALINE KIT FOR HOME USE BHUTAN")} ${P("anaphylaxis-adult", "Anaphylaxis")}. Serum tryptase and marrow studies need referral.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Form", "Features"], [
["Maculopapular cutaneous (urticaria pigmentosa)", "Commonest in children; salmon/brown macules–papules, monomorphic or polymorphic " + r(1)],
["Diffuse cutaneous", "Skin infiltration without discrete lesions " + r(1)],
["Mastocytoma", "Single 1–5 cm lesion; involutes " + r(1)],
["Indolent systemic", "Adults; no organ dysfunction; good prognosis " + r(1)],
["Smouldering systemic", "High mast-cell burden, limited organ effect " + r(1)],
["Aggressive systemic / with haematological neoplasm", "Organ dysfunction; may accompany MDS, myeloproliferative disease, lymphoma " + r(1)],
["Mast cell leukaemia", "> 20% marrow mast cells, no skin lesions, multi-organ failure, poor prognosis " + r(1)],
["Mast cell activation syndrome (MCAS)", "Mediator symptoms without clonal proliferation; linked with POTS and EDS; often over-diagnosed " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>An activating <i>KIT</i> mutation (commonly D816V) in the stem-cell-factor receptor drives clonal mast cell growth — found in about 80–95% of adults and 30% of children with systemic disease. Mast cells release histamine, heparin, leukotrienes and cytokines; histamine causes flushing, itching and gastric acid hypersecretion. Heavy organ infiltration damages marrow, liver and spleen. Touch, exercise, alcohol, NSAIDs, opioids, stings and some foods trigger degranulation ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Aspirin", "Controls flushing but may increase leukotrienes; never in children (Reye syndrome) " + r(1)],
["MCAS diagnosis", "Strict 3-part criteria; many labelled patients do not meet them " + r(1)],
["Imatinib", "Useful only without the D816V mutation " + r(1)],
["Omalizumab", "Sometimes used to prevent anaphylaxis — limited evidence " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Skin:</b> itchy salmon or brown macules/papules; Darier sign (lesion welts and reddens when stroked — unlike dermatographism, which is on normal skin) ${r(1)}.</li>
<li><b>Flushing</b> — commonest systemic symptom ${r(1)}.</li>
<li><b>Anaphylactoid or anaphylactic reactions</b> with syncope and shock ${r(1)} ${P("anaphylaxis-adult", "Anaphylaxis")}.</li>
<li><b>Gut:</b> epigastric pain from peptic ulcer, nausea, vomiting, chronic diarrhoea ${r(1)}.</li>
<li>Bone pain, arthralgia; osteoporosis ${r(1)} ${P("osteoporosis-adult", "Osteoporosis")}.</li>
<li>Irritability, depression, mood swings; "brain fog" in MCAS ${r(1)}.</li>
<li>Liver/spleen infiltration → portal hypertension, ascites; cytopenias in advanced disease ${r(1)}.</li>
<li>MCAS: tachycardia, syncope, urticaria, flushing, nausea, vomiting ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Chronic urticaria", "Transient wheals on normal skin; no fixed pigmented lesions " + r(1) + " " + LB.exp("FLUSHING DIFFERENTIAL CLUES") + " " + P("urticaria", "Urticaria")],
["Carcinoid syndrome", "Flushing + diarrhoea " + r(1) + " " + LB.exp("FLUSHING DIFFERENTIAL CLUES")],
["VIPoma", "Chronic diarrhoea " + r(1) + " " + LB.exp("FLUSHING DIFFERENTIAL CLUES")],
["Gastrinoma (Zollinger-Ellison)", "Peptic ulcers from acid hypersecretion " + r(1) + " " + LB.exp("FLUSHING DIFFERENTIAL CLUES")],
["Atopic eczema", "Flexural, no Darier sign " + LB.exp("ECZEMA VS UP") + " " + P("eczema", "Eczema")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Serum tryptase</b> — baseline and, if possible, within hours of a reaction ${r(1)} ${LB.exp("TRYPTASE TIMING AFTER EVENT")}. Usually normal in cutaneous mastocytosis and MCAS ${r(1)}.</li>
<li><b>Bone marrow biopsy</b> to diagnose and classify systemic disease; skin biopsy alone is not enough ${r(1)}.</li>
<li><i>KIT</i> D816V testing (marrow or blood) ${r(1)}.</li>
<li>FBC (cytopenias), liver tests, abdominal ultrasound for organomegaly ${r(1)} ${LB.exp("MASTOCYTOSIS STAGING TESTS")}.</li>
<li>Bone densitometry ${r(1)}.</li>
<li>If uncertain: urine/plasma N-methylhistamine, prostaglandin D2, leukotriene E4 ${r(1)}.</li>
</ul>
<h4>WHO criteria for systemic mastocytosis (1 major + ≥ 1 minor, or ≥ 3 minor)</h4>
${tbl(["", "Criterion"], [
["Major", "Multifocal dense aggregates of > 15 mast cells in marrow or another extracutaneous organ " + r(1)],
["Minor 1", "> 25% of marrow mast cells atypical or spindle-shaped " + r(1)],
["Minor 2", "KIT codon 816 mutation " + r(1)],
["Minor 3", "Mast cells expressing CD2 and/or CD25 " + r(1)],
["Minor 4", "Baseline serum tryptase > 20 ng/mL " + r(1)]
])}
` },

{ id: "staging", title: "Mastocytosis / MCAS criteria helper", html: `<div class="calc" data-calc="mastcrit"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Everyone</h4>
<ul>
<li><b>Adrenaline</b> autoinjector (or equivalent kit) and an anaphylaxis plan ${r(1)}.</li>
<li>Avoid triggers: friction, heat, exercise surges, alcohol, NSAIDs, opioids, insect stings, trigger foods ${r(1)}.</li>
</ul>
<h4>Cutaneous mastocytosis</h4>
<ul>
<li>H1 antihistamine (e.g. ${dr("cetirizine")}) for itch and flushing ${r(1)}.</li>
<li>Children: nothing more — most resolve spontaneously; mastocytomas involute ${r(1)}.</li>
<li>Adults: PUVA or topical glucocorticoid once or twice daily ${r(1)}.</li>
</ul>
<h4>Systemic mastocytosis</h4>
<ul>
<li><b>H1 + H2 blockers for all</b> (e.g. cetirizine + ${dr("famotidine")}) ${r(1)}.</li>
<li>Mast-cell stabilisers: cromolyn, ketotifen ${r(1)}.</li>
<li>Aspirin for flushing in adults (not children) ${r(1)}.</li>
<li>Aggressive forms: midostaurin or avapritinib; interferon alfa-2b; glucocorticoids; imatinib only if no D816V; cytotoxics for mast cell leukaemia — haematology ${r(1)}.</li>
</ul>
<h4>MCAS</h4>
<ul><li>Cromolyn and/or ketotifen; H1 + H2 blockers; aspirin; ${dr("montelukast")}; avoid known triggers ${r(1)}.</li></ul>
<h4>Anaphylaxis</h4>
<ul><li>IM adrenaline, inhaled beta-agonist for wheeze, IV fluids for hypotension ${r(1)} ${P("anaphylaxis-adult", "Anaphylaxis (adult)")} ${P("anaphylaxis-child", "Anaphylaxis (child)")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("cetirizine"), "H1 blocker — itch, flushing " + r(1)],
[dr("famotidine"), "H2 blocker — acid, ulcer, flushing " + r(1)],
[dr("adrenaline_im"), "Anaphylaxis " + r(1)],
[dr("montelukast"), "MCAS / leukotriene symptoms " + r(1)],
[dr("aspirin"), "Flushing (adults only) " + r(1)],
["Cromolyn (oral) / ketotifen", "Mast-cell stabilisers " + r(1)],
["Midostaurin / avapritinib", "Aggressive systemic disease " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> mostly cutaneous, rarely progress, usually resolve; no aspirin ${r(1)}.</li>
<li><b>Adults with skin lesions:</b> may have or develop systemic disease — tryptase and haematology review ${r(1)}.</li>
<li><b>Surgery, anaesthesia, contrast, endoscopy:</b> plan premedication and avoid triggering drugs ${LB.exp("PERIPROCEDURAL MASTOCYTOSIS PLAN")}.</li>
<li><b>Insect-sting anaphylaxis:</b> check tryptase ${LB.exp("STING ANAPHYLAXIS AND TRYPTASE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Toddler with brown spots that welt when rubbed", "Cutaneous mastocytosis — H1 antihistamine, reassure; avoid triggers " + r(1)],
["Adult with recurrent unexplained anaphylaxis and flushing", "Baseline tryptase; marrow if raised; H1 + H2; adrenaline plan " + r(1)],
["Patient labelled MCAS with normal tryptase rise and no response to treatment", "Does not meet criteria — reconsider diagnosis " + r(1)],
["Systemic mastocytosis with new cytopenias and ascites", "Aggressive disease — haematology for kinase inhibitor " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Anaphylaxis and shock; peptic ulcer; osteoporosis and fractures; portal hypertension ${r(1)}.</li>
<li>Indolent systemic disease has a good prognosis; mast cell leukaemia a poor one ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Tryptase, FBC, symptoms; bone density ${r(1)} ${LB.exp("MASTOCYTOSIS FOLLOW-UP INTERVAL")}.</li>
<li>Check adrenaline kit and anaphylaxis plan at each visit ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Flushing, itch, brown papules, or unexplained anaphylaxis", [F.s("Darier sign? Skin biopsy if lesions"), F.a, F.s("Baseline serum tryptase"), F.a, F.d("Adult or tryptase > 20 ng/mL?"), F.a, F.b([["Yes", F.s("Bone marrow + KIT D816V → systemic mastocytosis classification")], ["No (child, skin only)", F.s("Cutaneous mastocytosis: H1 blocker, reassure")]]), F.a, F.e("All: adrenaline plan + trigger avoidance; H1 + H2 if systemic")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No adrenaline for 'just skin' disease", "Anaphylaxis can occur in any form", "Prescribe for all " + r(1)],
["Aspirin for a child's flushing", "Reye syndrome", "Adults only " + r(1)],
["Skin biopsy alone in an adult", "Systemic disease missed", "Marrow + tryptase " + r(1)],
["Labelling MCAS without criteria", "Over-diagnosis", "All 3 criteria " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "What is Darier sign?", "Urtication and redness of a mastocytosis lesion when it is rubbed.")}
${qa("Registrar", "Tryptase level that is a minor criterion?", "Baseline > 20 ng/mL.")}
${qa("Registrar", "First-line for systemic mastocytosis?", "H1 + H2 blockers plus an adrenaline autoinjector.")}
${qa("Specialist", "Commonest KIT mutation?", "D816V — imatinib ineffective in its presence.")}
${qa("Specialist", "Three criteria for MCAS?", "Typical symptoms, documented mediator rise, response to anti-mediator therapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Mastocytosis and Mast Cell Activation Syndrome. Sept 2026. <a href="https://www.merckmanuals.com/professional/immunology-allergic-disorders/allergic-autoimmune-and-other-hypersensitivity-disorders/mastocytosis-and-mast-cell-activation-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no mastocytosis section.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck mastocytosis/MCAS", "<span class='pass'>Read</span>", "Sept 2026"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; cetirizine, famotidine, adrenaline listed"],
["Peri-procedural plan, tryptase timing", "<span class='warn'>Open</span>", "Not in source; marked for review"]
])}` }
]
});
})();
