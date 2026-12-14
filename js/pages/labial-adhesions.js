/* Labial adhesions (labial fusion) in prepubertal girls — NEW (batch N-112, 14 Dec 2026).
   Related: vulvovaginitis-child, uti-child, lichen-sclerosus, child-abuse, enuresis-child.
   Sources read: Bhutan STG 2024 12.5.3 UTI in children (look for labial adhesion in girls). Better Health Channel (Victoria Health), Labial
   adhesions (irritation of labia minora; dribbling, UTI, rarely cannot pass urine; most resolve by puberty without treatment; oestrogen cream
   once or twice daily 2–8 weeks, ~80% success; hormonal side effects short-lived; separation with antibiotic cream afterwards; recurrence).
   Search summaries: BMC Pediatrics 2018 Melbourne cohort (recurrence 11–41% across studies; 40% spontaneous resolution; oestrogen vs manual
   separation) and evidence appraisals (≥ 1 month courses). NEML 2025: no vaginal oestrogen cream (conjugated oestrogen tablet only). Marked:
   barrier ointment maintenance, lichen sclerosus distinction, Bhutan context (expert/local). No image used. */
registerPage({
id: "labial-adhesions",
title: "Labial adhesions in girls",
subtitle: "The inner labia of young girls can stick together in a thin line, worrying parents who think the vagina is 'closed'. It is common, harmless and usually resolves by puberty. Treat only if it causes urinary symptoms — and never separate it forcibly.",
age: "Girls 3 months – 6 years (prepubertal)", specs: ["paeds", "obg"],
keywords: ["labial adhesions", "labial fusion", "labial agglutination", "synechiae vulvae", "fused labia", "oestrogen cream labia", "vulval adhesions child", "post-void dribbling girl"],
related: ["vulvovaginitis-child", "uti-child", "lichen-sclerosus", "child-abuse", "enuresis-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most labial adhesions <b>resolve by puberty</b> without treatment (Better Health).${r(1)} Treat symptomatic girls with <b>oestrogen cream</b> once or twice daily for 2–8 weeks (~80% success) (Better Health).${r(1)} Recurrence is common (11–41%) ${r(2)}. The Bhutan STG advises looking for adhesions in girls with UTI ${r(3)}.</p>
<div class="glance">
<div><h4>Common</h4><p>Harmless.</p></div>
<div><h4>No symptoms</h4><p>Leave.</p></div>
<div><h4>Symptoms</h4><p>Oestrogen cream.</p></div>
<div><h4>No force</h4><p>Never.</p></div>
<div><h4>Recurs</h4><p>Barrier cream.</p></div>
<div><h4>Puberty</h4><p>Resolves.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 (12.5.3) says to look for labial adhesion in girls with UTI ${r(3)}. NEML 2025 lists conjugated oestrogen tablets only — no vaginal oestrogen cream — so cream must be sourced privately or the girl referred to a paediatrician ${r(4)}. Reassure families that it does not affect future fertility or marriage ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features", html: `
${tbl(["Feature", "Source"], [
["Thin pale line of fusion between labia minora", "Better Health"],
["Age 3 months–6 years (low oestrogen)", LB.exp()],
["Usually no symptoms", "Better Health"],
["Dribbling, UTI, vulvitis; rarely retention", "Better Health"]])}
` },

{ id: "patho", title: "Cause", html: `
${F.chart("Fusion (Better Health; expert)", [F.e("Low oestrogen + irritation (nappies, soaps, vulvitis)"), F.a, F.e("Raw labial edges stick and heal together"), F.a, F.e("Oestrogen at puberty → spontaneous separation")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Asymptomatic", "Treat all", "Watch", "Watch"],
["Method", "Oestrogen cream", "Manual separation", "Cream first; never forced in clinic " + LB.exp()],
["Duration", "10–14 days", "≥ 1 month", "2–8 weeks (Better Health)"]])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>Gentle labial traction in frog-leg position shows a translucent midline line ${LB.exp()}.</li>
<li>Small opening anteriorly usually present.</li>
<li>Look for signs of lichen sclerosus, infection, trauma.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Imperforate hymen", "Bulging membrane, older girl"],
["Lichen sclerosus", "White, thin skin, itching (see lichen-sclerosus)"],
["Ambiguous genitalia", "Clitoromegaly — neonatal assessment"],
["Sexual abuse injury", "Scarring, inconsistent story (see child-abuse)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Urine dipstick/culture", "Urinary symptoms (Better Health)"],
["None", "Asymptomatic"]])}
` },

{ id: "staging", title: "Labial adhesion tool", html: `
<p>Tick features: the tool gives watch-or-treat advice (Better Health; cohort data).</p>
<div class="calc" data-calc="labadh"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Asymptomatic: reassure, no treatment (Better Health) ${r(1)}.</li>
<li>Symptomatic: oestrogen cream with a cotton bud along the line, gentle traction, 1–2 times daily for 2–8 weeks (Better Health).</li>
<li>After separation: petroleum jelly/bland barrier nightly for several months ${LB.exp()}.</li>
<li>Retention or failed treatment: referral for separation under anaesthesia/analgesia (Better Health).</li>
<li>Treat UTI (see uti-child).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Oestrogen cream (e.g. conjugated oestrogen 0.625 mg/g)", "Thin layer to fusion line", "Not on NEML; breast budding/vulval pigment resolve after stopping (Better Health)"],
["Petroleum jelly / zinc barrier", "Prevent re-fusion", LB.exp()],
["Betamethasone 0.05% cream", "If lichen sclerosus or oestrogen failure", "Specialist " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Postmenopausal women", "Rare — consider lichen sclerosus " + LB.exp()],
["Recurrent", "Up to 41% (cohort data)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Grandmother noticed 'closed' vulva in a 2-year-old, no symptoms", "Reassure; no treatment"],
["3-year-old with second UTI and dribbling", "Treat UTI; oestrogen cream"],
["Mother asks for it to be pulled apart now", "Explain pain, recurrence; cream instead"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["UTI, dribbling", "Better Health"],
["Urinary retention (rare)", "Better Health"],
["Recurrence", "Cohort data"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 4–8 weeks of treatment ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Labial adhesion", [F.s("Symptoms?"), F.a, F.b([["No", F.e("Reassure")], ["Yes", F.d("Retention?")]]), F.a, F.b([["Yes", F.e("Urgent referral")], ["No", F.e("Oestrogen cream 2–8 weeks; barrier after")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Forcible separation in clinic", "Pain, trauma, recurrence", "Cream"],
["Treating asymptomatic girls", "Unnecessary", "Reassure"],
["Missing lichen sclerosus", "Scarring", "Look at skin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Natural history?", "Most resolve by puberty (Better Health).")}
${qa("Intern/MO", "Treatment of symptomatic adhesions?", "Oestrogen cream 2–8 weeks (Better Health).")}
${qa("Specialist", "Recurrence rate?", "11–41% across studies (cohort data).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Better Health Channel (Victoria). Labial adhesions. <a href="https://www.betterhealth.vic.gov.au/health/ConditionsAndTreatments/labial-adhesions" target="_blank" rel="noopener">betterhealth.vic.gov.au</a></li>
<li id="ref-2">BMC Pediatrics 2018. Treatment with oestrogen or manual separation for labial adhesions — initial outcome and long-term follow-up (via search summary). <a href="https://bmcpediatr.biomedcentral.com/articles/10.1186/s12887-018-1018-x" target="_blank" rel="noopener">biomedcentral.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 12.5.3 Urinary tract infection.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 12.5.3 / NEML", "<span class='pass'>Read</span>", "Look for adhesions; no cream on NEML"],
["Better Health", "<span class='pass'>Read directly</span>", "Natural history, cream"],
["Recurrence, spontaneous resolution", "<span class='warn'>Search summary</span>", "BMC Pediatr 2018"],
["Barrier advice", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "labadh"]], "qc")}` }
]
});
