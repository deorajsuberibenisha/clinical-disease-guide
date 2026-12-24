/* Prurigo pigmentosa — NEW (batch N-339, 22 Dec 2026). Related: confluent-reticulated-papillomatosis, dka-adult, type-1-diabetes-adult, bariatric-surgery-aftercare, obesity-adult, eating-disorders, hyperpigmentation-approach, drug-eruptions, contact-dermatitis, acanthosis-nigricans. Sources (search summaries): Mufti A et al. Prurigo pigmentosa systematic review (JAAD Int 2021; PMC8362297 — East Asia predominance; young women; ketosis/ketogenic diet, fasting, insulin-dependent diabetes, bariatric surgery; minocycline commonest, ~48% complete resolution; doxycycline; dapsone; topical steroids ineffective; reticulated PIH); Xiao A et al. ketogenic diet case + review (PMC8903224); US cases (escholarship 6rv324m4); PMC12596012. Ketone testing, DKA check, differentials recalled, marked. Calculator: ppigcalc. */
registerPage({
id: "prurigo-pigmentosa",
title: "Prurigo pigmentosa",
subtitle: "An itchy inflammatory dermatosis triggered by ketosis (ketogenic diet, fasting, type 1 diabetes, bariatric surgery), most often in young women, especially East Asian (via search summary). Via search summary: Recurrent red papules on the back, chest and neck that heal with net-like pigmentation; Treatment: correct the ketosis (add carbohydrate) plus a tetracycline (minocycline cleared about 48%; doxycycline) or dapsone; Topical steroids are ineffective; Recalled: Check urine or blood ketones and glucose; Look for DKA if diabetic; Differentials: CARP, contact dermatitis, Dowling-Degos; Pigmentation fades over months;",
age: "Young adults (mean 20s), women more often", specs: ["derm","endo"],
keywords: ["prurigo pigmentosa","keto rash","ketogenic diet rash","ketosis itchy rash","reticulated pigmentation back","fasting rash","type 1 diabetes ketosis skin","bariatric surgery rash","minocycline dapsone","doxycycline itchy rash","Nagashima disease","urine ketones skin"],
related: ["confluent-reticulated-papillomatosis","dka-adult","type-1-diabetes-adult","bariatric-surgery-aftercare","obesity-adult","eating-disorders","hyperpigmentation-approach","drug-eruptions","contact-dermatitis","acanthosis-nigricans"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent itchy red bumps on the back, chest and neck that leave a brown net-like pattern, starting after a ketogenic diet, fasting or weight-loss surgery — or in type 1 diabetes — suggest prurigo pigmentosa: check ketones (and glucose; exclude DKA), stop the ketosis by adding carbohydrate, and treat with doxycycline or minocycline (dapsone second line); topical steroids rarely help.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Ketosis.</p></div>
<div><h4>Look</h4><p>Red itchy papules.</p></div>
<div><h4>After</h4><p>Net-like pigment.</p></div>
<div><h4>Test</h4><p>Ketones.</p></div>
<div><h4>Treat</h4><p>Carbs + doxycycline.</p></div>
<div><h4>Not</h4><p>Steroid creams.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, prurigo pigmentosa may follow religious fasting or fad diets; doxycycline is available; check ketones in diabetics ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising with ketogenic diet popularity (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ketone bodies trigger perivascular neutrophilic inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best first-line drug.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Urticarial papules → vesicles → reticulated pigmentation; symmetrical.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CARP, contact dermatitis, Dowling-Degos, lichen planus pigmentosus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine/blood ketones, glucose; biopsy (stage-dependent).</li></ul>
` },

{ id: "staging", title: "Prurigo pigmentosa tool", html: `
<p>Enter details: the tool suggests action.</p>
<div class="calc" data-calc="ppigcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Correct ketosis; tetracycline.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("doxycycline")} 100 mg twice daily or minocycline; dapsone (check G6PD).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Type 1 diabetes: optimise insulin.</li><li>Eating disorders: screen sensitively.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic, ketones 3.5, vomiting", "DKA — emergency"],["Keto diet, won't stop", "Doxycycline; explain trigger"],["Pregnant", "Avoid tetracyclines"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent pigmentation; recurrence with ketosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2–4 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy reticulated rash", [F.s("Ketones, glucose"), F.a, F.d("Ketosis?"), F.b([["Yes", F.e("Add carbs; doxycycline")], ["No", F.e("Consider other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroid creams", "Ineffective", "Tetracycline"],["No diet history", "Missed trigger", "Ask"],["Missing DKA", "Danger", "Check glucose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Trigger?", "Ketosis.")}
${qa("Intern/MO", "First-line drug?", "Minocycline/doxycycline.")}
${qa("Specialist", "Residual sign?", "Reticulated pigmentation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Prurigo pigmentosa systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8362297/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Ketogenic diet prurigo pigmentosa (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8903224/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">US cases and review (via search summary). <a href="https://escholarship.org/uc/item/6rv324m4" target="_blank" rel="noopener">eScholarship</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triggers, treatment", "<span class='warn'>Search summary</span>", "Systematic review"],["Tests, DKA", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ppigcalc"]], "qc")}
` }
]
});
