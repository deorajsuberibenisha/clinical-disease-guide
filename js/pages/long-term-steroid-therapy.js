/* Long-term steroid (glucocorticoid) therapy — safe use — NEW (batch N-140, 22 Dec 2026). Related: adrenal-insufficiency, osteoporosis-adult, dm-adult, cushing-syndrome, strongyloidiasis, tb-adult, ra-adult, pmr-gca-adult, asthma-adult. Sources (search summaries): Beuschlein F et al. ESE/Endocrine Society 2024 guideline on glucocorticoid-induced adrenal insufficiency (oral ≥ 3–4 weeks and &gt; 15–25 mg hydrocortisone-equivalent; taper only when disease controlled; stress dose if untested; patient education; non-oral/multiple formulations); glucocorticoid-induced osteoporosis reviews (DXA + VFA ~1 year; bone loss even &lt; 5 mg); 2015 toxicity monitoring review (PubMed 25903665). Marked: equivalence table, sick-day doses, Strongyloides/TB screening (expert/local). Calculator: steroidcalc. */
registerPage({
id: "long-term-steroid-therapy",
title: "Long-term steroid (glucocorticoid) therapy — safe use",
subtitle: "Oral steroids for more than 3–4 weeks above about 15–25 mg hydrocortisone-equivalent (prednisolone ≥ 4–5 mg) can suppress the adrenals: never stop suddenly, give sick-day and stress doses, protect bones, and watch glucose, BP, infection and mood.",
age: "Adults", specs: ["endo","medicine","rheum"],
keywords: ["long-term steroids","prednisolone long term","glucocorticoid side effects","steroid tapering","sick day rules","adrenal suppression","glucocorticoid-induced osteoporosis","steroid card"],
related:["adrenal-insufficiency","osteoporosis-adult","dm-adult","cushing-syndrome","strongyloidiasis","tb-adult","ra-adult","pmr-gca-adult","asthma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adrenal insufficiency risk is expected after oral steroids for ≥ 3–4 weeks above ~15–25 mg hydrocortisone-equivalent daily.${r(1)} Educate patients, give stress-dose cover, and taper only when the disease is controlled.${r(1)}</p>
<div class="glance">
<div><h4>≥ 3–4 wk</h4><p>Risk.</p></div>
<div><h4>Never stop</h4><p>Suddenly.</p></div>
<div><h4>Sick day</h4><p>Double dose.</p></div>
<div><h4>Bones</h4><p>Calcium, vit D, bisphosphonate.</p></div>
<div><h4>Glucose, BP</h4><p>Monitor.</p></div>
<div><h4>Worms, TB</h4><p>Screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Prednisolone is widely available in BHUs and hospitals and is sometimes taken long term without supervision (including in traditional/unregistered preparations) ${LB.loc()}. Before long courses, consider Strongyloides (empirical ivermectin) and latent TB in Bhutan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Equivalent doses", html: `
${tbl(["Steroid", "Equivalent to 5 mg prednisolone"], [["Hydrocortisone", "20 mg"],["Prednisolone", "5 mg"],["Methylprednisolone", "4 mg"],["Dexamethasone", "0.75 mg"]])}
<p>Conventional equivalence ${LB.exp()}. Dexamethasone is long-acting and suppresses the axis more.</p>
` },

{ id: "patho", title: "Adverse effects", html: `
<p>Even low doses (2.5–7.5 mg/day) raise cardiovascular, infection, hypertension, diabetes and fracture risk.${r(1)} Others: weight gain, cataract, glaucoma, myopathy, mood change, skin thinning, peptic ulcer with NSAIDs, growth suppression in children.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Bone protection thresholds (dose, age, FRAX) differ between guidelines; one approach is DXA and vertebral fracture assessment about 1 year after starting.${r(2)} Bone loss occurs even below 5 mg.${r(2)}</p>
` },

{ id: "presentation", title: "Assessment before starting", html: `
<ul><li>Indication, planned duration, lowest effective dose; steroid-sparing agent?</li><li>Baseline BP, weight, glucose/HbA1c, eyes if long term.</li><li>Fracture risk; calcium/vitamin D status.</li><li>Infection screen: TB symptoms/IGRA where available, HBV, Strongyloides risk.</li></ul>
` },

{ id: "ddx", title: "Problems to recognise", html: `
${tbl(["Problem", "Clue"], [["Adrenal crisis", "Vomiting, hypotension, collapse after stopping or during illness"],["Steroid-induced diabetes", "Afternoon hyperglycaemia"],["Steroid myopathy", "Proximal weakness"],["Psychosis/mania", "High doses"],["Avascular necrosis", "Hip pain"],["Strongyloides hyperinfection", "Sepsis, GI symptoms"]])}
` },

{ id: "invest", title: "Monitoring", html: `
<ul><li>BP, weight, glucose every visit; HbA1c 3-monthly early ${LB.exp()}.</li><li>DXA (if available) and vertebral fracture assessment about 1 year.${r(2)}</li><li>Eye check for cataract/glaucoma yearly on long-term use ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Dose tool", html: `
<p>Enter steroid and dose: the tool converts to prednisolone equivalent, flags suppression risk and sick-day dose (ESE/ES 2024; equivalence and sick-day rules expert).</p>
<div class="calc" data-calc="steroidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Use the lowest dose for the shortest time; steroid-sparing drugs.</li><li>Steroid card/written advice; sick-day rules (double oral dose in febrile illness; IM/IV hydrocortisone if vomiting) ${LB.exp()}.</li><li>Taper slowly once disease controlled;${r(1)} below physiological dose, taper over weeks and test morning cortisol if symptoms ${LB.exp()}.</li><li>Bone protection: calcium + vitamin D; bisphosphonate if high fracture risk.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("prednisolone")}; ${dr("hydrocortisone_iv")} 100 mg for crisis/surgery; ${dr("alendronate")} and ${dr("calcium_vitd")} for bone protection; ${dr("omeprazole")} if also on NSAID/anticoagulant.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth monitoring.</li><li>Pregnancy: prednisolone largely inactivated by placenta.</li><li>Diabetes: expect afternoon hyperglycaemia; adjust treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["On prednisolone 10 mg for 6 months, now vomiting with fever", "IM/IV hydrocortisone — adrenal crisis risk"],["Wants to stop prednisolone 20 mg after 2 months", "Taper, not abrupt stop"],["Farmer from south, needs high-dose steroids", "Empirical ivermectin first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, fractures, diabetes, infections, cataract.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review need for steroid at every visit; document cumulative dose.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Starting long-term steroid", [F.s("Lowest dose; screen TB/HBV/Strongyloides"), F.a, F.e("Bone protection, glucose, BP"), F.a, F.e("Sick-day rules + card"), F.a, F.e("Taper when disease controlled")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping abruptly", "Adrenal crisis", "Taper"],["No stress dose at surgery", "Crisis", "Hydrocortisone cover"],["No bone protection", "Fractures", "Calcium/vit D ± bisphosphonate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prednisolone 5 mg equals hydrocortisone?", "20 mg.")}
${qa("Intern/MO", "When to expect adrenal suppression?", "Oral ≥ 3–4 weeks above ~15–25 mg hydrocortisone-equivalent daily.")}
${qa("Specialist", "Bone assessment timing?", "DXA + vertebral fracture assessment about 1 year after starting.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Beuschlein F et al. European Society of Endocrinology and Endocrine Society joint clinical guideline: diagnosis and therapy of glucocorticoid-induced adrenal insufficiency. 2024 (via search summary). <a href="https://www.endocrine.org/clinical-practice-guidelines/glucocorticoid-induced-adrenal-insufficiency" target="_blank" rel="noopener">endocrine.org</a></li>
<li id="ref-2">Glucocorticoid-induced osteoporosis review (PMC11180513) and toxicity monitoring review (PubMed 25903665) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11180513" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ESE/ES 2024", "<span class='warn'>Search summary</span>", "Thresholds, taper"],["Equivalence, sick-day doses", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "steroidcalc"]], "qc")}
` }
]
});
