/* Latex allergy — NEW (batch N-283, 22 Dec 2026). Related: anaphylaxis-adult, anaphylaxis-child, contact-dermatitis, occupational-asthma, neural-tube-defects, food-allergy, allergy-testing, occupational-health, urticaria, perioperative-anaphylaxis. Sources: no search run for this topic this batch — content recalled from BSACI and World Allergy Organization latex allergy position papers, AAAAI latex allergy practice parameter, Royal College of Physicians latex allergy occupational guidelines (2008), NAP6 perioperative anaphylaxis report (2018), marked. Calculator: latexcalc. */
registerPage({
id: "latex-allergy",
title: "Latex allergy",
subtitle: "Hypersensitivity to natural rubber latex proteins (from Hevea brasiliensis), found in gloves, catheters, condoms, balloons, tourniquets, dental dams and some medical devices. Types: Type I (IgE-mediated) immediate allergy: urticaria, rhinitis, conjunctivitis, asthma, anaphylaxis (including intraoperative anaphylaxis from mucosal or peritoneal contact); Type IV (delayed) allergic contact dermatitis: usually to rubber accelerator chemicals (thiurams, carbamates), not latex protein; Irritant contact dermatitis (non-allergic, the commonest glove-related problem); High-risk groups: spina bifida and children with multiple surgeries or urinary catheterisation (historically up to 30–60% sensitised), healthcare workers, rubber industry workers, atopic individuals. Latex–fruit syndrome: cross-reactivity with banana, avocado, kiwi and chestnut (also papaya and passion fruit). Prevalence has fallen markedly since powder-free, low-protein and latex-free gloves were adopted. Diagnosis (recalled): clinical history, specific IgE to latex (and to components such as Hev b 5 and 6.01, which are more specific), skin prick testing (specialist), patch testing for type IV; challenge tests only in specialist centres. Management: Latex avoidance: latex-free environment and equipment (nitrile or vinyl gloves); flag allergy prominently in records and theatre lists; schedule as first case in theatre in some centres; Medical alert identification; an adrenaline auto-injector for those with previous systemic reactions; Anaphylaxis: IM adrenaline and the standard protocol; perioperative anaphylaxis needs referral for allergy testing (latex, neuromuscular blockers, antibiotics, chlorhexidine); Occupational: workplace adjustments, powder-free latex-free gloves for all colleagues, occupational health review; occupational asthma possible; Type IV dermatitis: avoid the relevant accelerator; emollients and topical steroids;",
age: "All ages; high risk in spina bifida and healthcare workers", specs: ["medicine","derm","surg"],
keywords: ["latex allergy","natural rubber latex","latex anaphylaxis intraoperative","spina bifida latex sensitisation","latex fruit syndrome banana avocado kiwi chestnut","healthcare worker glove allergy","type IV rubber accelerator dermatitis thiuram","irritant glove dermatitis","latex specific IgE Hev b","latex free theatre","nitrile gloves","occupational latex asthma"],
related: ["anaphylaxis-adult","anaphylaxis-child","contact-dermatitis","occupational-asthma","neural-tube-defects","food-allergy","allergy-testing","occupational-health","urticaria","perioperative-anaphylaxis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Latex allergy ranges from irritant or accelerator dermatitis (type IV) to IgE-mediated urticaria, asthma and perioperative anaphylaxis — suspect it in spina bifida, multiple surgeries and healthcare workers, ask about banana/avocado/kiwi/chestnut reactions, confirm with latex-specific IgE or specialist skin testing, provide a latex-free environment (nitrile gloves), flag records, give an adrenaline auto-injector after systemic reactions, and arrange occupational support.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Type I</h4><p>Anaphylaxis.</p></div>
<div><h4>Type IV</h4><p>Accelerators.</p></div>
<div><h4>High risk</h4><p>Spina bifida.</p></div>
<div><h4>Fruits</h4><p>Banana, kiwi.</p></div>
<div><h4>Test</h4><p>Specific IgE.</p></div>
<div><h4>Avoid</h4><p>Latex-free.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan's hospitals, latex gloves and catheters are common — children with spina bifida and staff with glove reactions should have latex allergy flagged, with nitrile gloves and latex-free catheters available, especially in theatres at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Declining but important allergy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgE to Hev b proteins; T-cell reaction to rubber chemicals; cross-reacting fruit chitinases.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for first-case theatre scheduling.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hand dermatitis, urticaria, rhinitis, asthma, anaphylaxis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Irritant dermatitis, chlorhexidine or drug allergy, other contact allergens.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Latex sIgE, components, skin prick, patch tests.</li></ul>
` },

{ id: "staging", title: "Latex allergy assessment tool", html: `
<p>Tick features: the tool suggests the reaction type and actions.</p>
<div class="calc" data-calc="latexcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoidance, emergency plan, occupational support.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("cetirizine")}; emollients, topical steroids (dermatitis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spina bifida: latex-free care from birth.</li><li>Healthcare workers: occupational health.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anaphylaxis during abdominal surgery, latex gloves", "Treat, then allergy referral (latex, NMBA, antibiotics, chlorhexidine)"],["Nurse with itchy hand rash under gloves", "Irritant vs type IV — patch test, nitrile gloves"],["Child with spina bifida for surgery", "Latex-free theatre"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaphylaxis, occupational asthma, job loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Allergy clinic; workplace review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected latex reaction", [F.s("Immediate vs delayed?"), F.a, F.d("Immediate (urticaria/asthma/anaphylaxis)?"), F.b([["Yes", F.e("sIgE, latex-free, adrenaline plan")], ["No", F.e("Patch test, avoid accelerator, emollients")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not flagging allergy", "Theatre anaphylaxis", "Prominent alert"],["Assuming all glove rash is allergy", "Wrong advice", "Patch test"],["Forgetting fruit cross-reactions", "Food reactions", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Highest-risk group?", "Spina bifida.")}
${qa("Intern/MO", "Cross-reactive foods?", "Banana, avocado, kiwi, chestnut.")}
${qa("Specialist", "Type IV allergen in gloves?", "Rubber accelerators (thiurams, carbamates).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Allergy Organization. Latex allergy position paper (recalled, not searched). <a href="https://www.worldallergy.org/" target="_blank" rel="noopener">WAO</a></li>
<li id="ref-2">NAP6. Perioperative anaphylaxis (RCoA 2018) (recalled). <a href="https://www.nationalauditprojects.org.uk/NAP6home" target="_blank" rel="noopener">NAP6</a></li>
<li id="ref-3">Royal College of Physicians. Latex allergy: occupational aspects (2008) (recalled). <a href="https://www.rcplondon.ac.uk/" target="_blank" rel="noopener">RCP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, risk groups, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "latexcalc"]], "qc")}
` }
]
});
