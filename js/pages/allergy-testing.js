/* Allergy testing: skin prick, specific IgE, component tests and challenges — NEW (batch N-265, 22 Dec 2026). Related: food-allergy, anaphylaxis-adult, penicillin-allergy, allergic-rhinitis, urticaria, eczema, insect-stings, perioperative-anaphylaxis, cows-milk-allergy, eosinophilic-oesophagitis. Sources: no search run for this topic this batch — content recalled from NICE CG116 Food allergy in under-19s (2011), EAACI Molecular Allergology User's Guide 2.0 (2023), EAACI food allergy guideline (2021/2023), BSACI guidelines (drug allergy, penicillin de-labelling 2022), AAAAI/ACAAI practice parameters on diagnostic testing (2008), Resuscitation Council UK anaphylaxis tryptase guidance (2021), marked. Calculator: allergytestcalc. */
registerPage({
id: "allergy-testing",
title: "Allergy testing: skin prick, specific IgE, component tests and challenges",
subtitle: "Allergy tests show sensitisation (IgE), NOT allergy. Interpret them only with a clear clinical history. Testing without a suggestive history (e.g. food panels for eczema or chronic urticaria) causes false labels and unnecessary avoidance. IgE-mediated history: reproducible symptoms within minutes to 2 hours of exposure (urticaria, angioedema, vomiting, wheeze, anaphylaxis). Non-IgE reactions (delayed eczema flare, FPIES, proctocolitis) are not detected by these tests. Tests: Skin prick test (SPT): wheal 3 mm or more above the negative control is positive. Needs a positive (histamine) control. Stop antihistamines 3–7 days before (steroids and montelukast are fine). Small risk of systemic reaction: do it where anaphylaxis can be treated. Higher wheal size means a greater likelihood of clinical allergy (e.g. peanut SPT 8 mm or more in children is highly predictive); Specific IgE (sIgE, ImmunoCAP/RAST): 0.35 kU/L or more is positive (sensitised). Useful when SPT is not possible (dermatographism, extensive eczema, antihistamines). Total IgE alone is not diagnostic; Component-resolved diagnostics: e.g. peanut Ara h 2 (true peanut allergy, higher anaphylaxis risk) versus Ara h 8 (pollen cross-reactivity, oral allergy syndrome); Gal d 1 (ovomucoid: persistent egg allergy, reacts to baked egg); Tri a 19 (wheat-dependent exercise-induced anaphylaxis); alpha-gal (red meat allergy after tick bites); Oral food challenge: the gold standard (supervised, incremental doses). Used to confirm tolerance or allergy when tests are equivocal, and to reintroduce foods; Drug allergy: penicillin skin testing and direct oral challenge (low-risk histories such as remote benign rash can go straight to oral challenge); Patch tests: for allergic contact dermatitis (type IV); Unvalidated tests to avoid: IgG/IgG4 food panels, kinesiology, hair analysis, vega testing; Serum mast-cell tryptase: take 1–2 hours after suspected anaphylaxis (and baseline after 24 hours or more) to support the diagnosis and screen for mastocytosis.",
age: "All ages", specs: ["medicine","paeds","derm"],
keywords: ["allergy testing","skin prick test interpretation","specific IgE RAST ImmunoCAP","sensitisation versus allergy","component resolved diagnostics Ara h 2","oral food challenge","patch testing contact dermatitis","IgG food intolerance test invalid","mast cell tryptase anaphylaxis","antihistamine stop before skin prick","penicillin allergy testing","alpha-gal red meat allergy"],
related: ["food-allergy","anaphylaxis-adult","penicillin-allergy","allergic-rhinitis","urticaria","eczema","insect-stings","perioperative-anaphylaxis","cows-milk-allergy","eosinophilic-oesophagitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Test only when the history suggests IgE-mediated allergy (rapid, reproducible reactions); skin prick ≥ 3 mm or sIgE ≥ 0.35 kU/L means sensitisation, not necessarily allergy — interpret with history, wheal/IgE size and components (e.g. Ara h 2); oral challenge is the gold standard; avoid IgG panels; take tryptase 1–2 h after anaphylaxis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rule</h4><p>History first.</p></div>
<div><h4>SPT</h4><p>≥ 3 mm.</p></div>
<div><h4>sIgE</h4><p>≥ 0.35.</p></div>
<div><h4>Components</h4><p>Ara h 2.</p></div>
<div><h4>Gold</h4><p>Oral challenge.</p></div>
<div><h4>Avoid</h4><p>IgG panels.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Specific IgE testing is limited in Bhutan and often sent to reference labs abroad; focus on careful history and supervised introduction; skin prick testing should be done only where adrenaline and resuscitation are available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Right test, right patient, right interpretation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgE sensitisation ≠ clinical reactivity; cross-reactive proteins.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Predictive cut-offs vary by population and food.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pattern and timing of reactions guide testing.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-IgE allergy, intolerance (lactose), irritant, urticaria from infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SPT, sIgE, components, challenge, tryptase, patch tests.</li></ul>
` },

{ id: "staging", title: "Allergy test interpreter", html: `
<p>Enter test results and history: the tool interprets likelihood.</p>
<div class="calc" data-calc="allergytestcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Confirm, avoid where true, emergency plan, de-label where false.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Adrenaline auto-injector (if IgE-mediated food allergy with risk); ${dr("cetirizine")} (stop before SPT).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Eczema infants: high sensitisation rates — avoid panels.</li><li>Drug allergy: de-labelling programmes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Eats peanut butter daily, sIgE 1.2", "Sensitised but tolerant — continue eating"],["Hives within minutes of cashew, SPT 9 mm", "Allergy — avoid, adrenaline plan"],["Parent wants IgG food panel", "Explain it is invalid"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Unnecessary diets, nutritional deficiency, missed true allergy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Re-test/challenge for outgrown allergies (milk, egg).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected allergy", [F.s("IgE-type history?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("SPT/sIgE ± components → challenge if unclear")], ["No", F.e("Don't test — consider other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Food panels without history", "False labels", "History-led testing"],["SPT on antihistamines", "False negative", "Stop 3–7 days"],["Treating sIgE as diagnosis", "Over-avoidance", "Interpret clinically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Positive SPT?", "≥ 3 mm above negative control.")}
${qa("Intern/MO", "Gold standard?", "Oral food challenge.")}
${qa("Specialist", "Peanut component predicting severe allergy?", "Ara h 2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG116. Food allergy in under 19s (recalled, not searched). <a href="https://www.nice.org.uk/guidance/cg116" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">EAACI Molecular Allergology User's Guide 2.0 (2023) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/37100126/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">BSACI guideline: penicillin allergy de-labelling (2022) (recalled). <a href="https://www.bsaci.org/guidelines/bsaci-guidelines/" target="_blank" rel="noopener">BSACI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Test thresholds, components, challenge", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "allergytestcalc"]], "qc")}
` }
]
});
