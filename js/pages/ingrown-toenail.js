/* Ingrown toenail (onychocryptosis) — NEW (batch N-118, 16 Dec 2026).
   Related: nail-disorders, paronychia, ssti-adult, diabeticfoot-adult.
   Sources read: Merck Manual Professional, Ingrown Toenail (Lipner, full review Oct 2025: causes — tight shoes, abnormal gait, bulbous toe,
   excessive trimming, congenital pincer nail; osteochondroma in the young; oedema in older adults; paronychia; diagnosis clinical; X-ray if < 20 y
   and recurrent; biopsy granulation tissue without ingrowing nail to exclude amelanotic melanoma; conservative — taping, cotton wisp, wider shoes;
   partial/total avulsion under local anaesthetic; phenol or sodium hydroxide matricectomy for recurrence; no phenol with arterial insufficiency).
   Bhutan STG 2024: paronychia section only (keep hands warm and dry for chronic paronychia). Marked: staging grades, antibiotic role, local practice. */
registerPage({
id: "ingrown-toenail",
title: "Ingrown toenail (onychocryptosis)",
subtitle: "A nail edge digs into the side fold of the toe, usually the big toe. It starts with pain in tight shoes and can progress to infection and a fleshy lump of granulation tissue. Most early cases settle with simple measures; recurrent or infected ones need a minor operation under a ring block.",
age: "All ages", specs: ["surg", "derm", "ortho"],
keywords: ["ingrown toenail", "ingrowing toenail", "onychocryptosis", "unguis incarnatus", "wedge resection", "partial nail avulsion", "phenol matricectomy", "toe pain", "big toe infection"],
related: ["nail-disorders", "ssti-adult", "diabeticfoot-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The nail border presses into the lateral nail fold, causing pain at the corner of the nail; later redness, pus (paronychia) and granulation tissue (Merck).${r(1)} Diagnosis is clinical. Start with <b>conservative care</b> — wider shoes, taping the fold away, a cotton wisp under the corner; if this fails, or with infection, do a <b>partial nail avulsion</b> under local anaesthetic, adding <b>phenol matricectomy</b> for recurrence (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Where</h4><p>Big toe, side edge.</p></div>
<div><h4>Why</h4><p>Tight shoes, short-cut nails.</p></div>
<div><h4>Early</h4><p>Tape, cotton wisp.</p></div>
<div><h4>Infected</h4><p>Partial avulsion.</p></div>
<div><h4>Recurrent</h4><p>Phenol to matrix.</p></div>
<div><h4>Caution</h4><p>Diabetes, poor pulses.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG covers paronychia but not ingrown toenail specifically ${r(2)}. Partial avulsion with a lidocaine ring block is done at district hospitals; phenol may not be stocked everywhere — wedge excision of the matrix is the alternative ${LB.loc()}. Closed gumboots and school shoes worn all day are a common trigger ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes and who is at risk", html: `
${tbl(["Factor", "Note"], [
["Cutting the nail short and curved", "Leaves a spike that grows into the fold (Merck)"],
["Tight or pointed shoes", "Compress the fold (Merck)"],
["Abnormal gait, bulbous toe, pincer nail", "Merck"],
["Teenagers, athletes", "Sweaty feet, soft folds " + LB.exp()],
["Older adults", "Peripheral oedema (Merck)"],
["Young with recurrence", "Subungual osteochondroma — X-ray (Merck)"]])}
` },

{ id: "patho", title: "How it develops", html: `<p>The lateral nail edge pierces the softened fold → inflammation → bacterial infection (paronychia) → chronic granulation tissue that overgrows the nail (Merck).${r(1)} The process is a foreign-body reaction to the nail spike, so antibiotics alone rarely cure it ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Antibiotics", "Given routinely with infection", "Not needed after the spike is removed", "Remove the nail edge; antibiotics only for spreading cellulitis " + LB.exp()],
["Matricectomy", "Phenol (chemical)", "Surgical wedge excision", "Phenol for recurrence; not with arterial insufficiency (Merck)"]])}
` },

{ id: "presentation", title: "Clinical stages", html: `
${tbl(["Stage", "Features"], [
["1 — Inflammatory", "Pain on pressure, mild redness and swelling at the nail corner"],
["2 — Infected", "Increasing pain, pus, drainage (paronychia)"],
["3 — Chronic", "Granulation tissue over the nail fold, hypertrophy of the fold"]])}
<p>Staging used in practice ${LB.exp()}; features per Merck.${r(1)}</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Paronychia without ingrowing", "No nail spike (Merck)"],
["Subungual exostosis/osteochondroma", "Young, recurrent, hard — X-ray (Merck)"],
["Amelanotic melanoma", "Granulation tissue with no ingrowing nail — biopsy (Merck)"],
["Gout of first MTP", "Joint, not nail fold"],
["Onychomycosis with thick nail", "Thickened discoloured nail"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["None", "Most cases — clinical (Merck)"],
["X-ray toe", "Under 20 years with recurrence (Merck)"],
["Biopsy", "Atypical granulation tissue (Merck)"],
["Glucose, pulses/ABPI", "Diabetes, vascular disease before surgery " + LB.exp()]])}` },

{ id: "staging", title: "Ingrown toenail plan", html: `
<p>Tick the findings to see the stage and the suggested treatment (Merck; stage scheme expert).</p>
<div class="calc" data-calc="ingrowntoe"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Conservative (stage 1, some stage 2)</h4>
<ul>
<li>Shoes with a wide toe box; sandals at home (Merck).</li>
<li>Tape the fold away from the nail (athletic or kinesiology tape) (Merck).</li>
<li>Insert a small wisp of cotton under the nail corner with a toothpick; change daily (Merck).</li>
<li>Warm soaks 10–15 min, 2–3 times a day ${LB.exp()}; cut nails straight across, not too short ${LB.exp()}.</li>
</ul>
<h4>Procedure (stage 2–3, failed conservative care)</h4>
<ul>
<li>Digital (ring) block with lidocaine plain; partial avulsion of the lateral quarter of the nail (Merck).</li>
<li>Recurrent: phenol (or sodium hydroxide) to the lateral matrix — avoid with arterial insufficiency (Merck).</li>
<li>Curette granulation tissue; dressing; elevate; ${dr("paracetamol")} or ${dr("ibuprofen")} ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Lidocaine", "Ring block 1–2%, plain", "Epinephrine traditionally avoided in digits; modern evidence permits it in healthy patients " + LB.exp()],
[dr("cefalexin"), "Spreading cellulitis", "Not needed for local pus once drained " + LB.exp()],
[dr("paracetamol") + " / " + dr("ibuprofen"), "Pain", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes, PAD", "Higher risk of ulcer/infection; check pulses; no phenol with arterial insufficiency (Merck)"],
["Infants", "Soft folds — usually resolve with care " + LB.exp()],
["Adolescents", "Commonest age; teach nail cutting " + LB.exp()],
["Older adults", "Oedema, thick nails (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Third recurrence in a 15-year-old", "X-ray for osteochondroma, then matricectomy"],
["Diabetic with infected toe", "Check pulses, glucose; drain; antibiotics if cellulitis; close review"],
["Granulation but nail not ingrown", "Biopsy — exclude amelanotic melanoma"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Paronychia, cellulitis", "Merck"],
["Recurrence after avulsion alone", "Common without matricectomy " + LB.exp()],
["Osteomyelitis", "Rare; diabetes " + LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Wound check at 2–3 days; daily soaks and clean dressing until healed (2–4 weeks) ${LB.exp()}. Teach straight-across nail cutting and roomy shoes.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful nail corner", [F.s("Confirm nail spike in fold"), F.a, F.d("Pus or granulation?"), F.a, F.b([["No", F.e("Shoes, tape, cotton wisp")], ["Yes", F.e("Partial avulsion ± phenol")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotic courses", "Spike stays", "Remove nail edge"],
["Cutting a V in the nail", "Does not help " + LB.exp(), "Straight-across cutting"],
["Phenol in PAD", "Non-healing", "Check pulses (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two conservative measures?", "Taping fold away; cotton wisp under nail (Merck).")}
${qa("Intern/MO", "When add phenol?", "Recurrent ingrown nail (Merck).")}
${qa("Specialist", "Granulation without ingrowing nail?", "Biopsy for amelanotic melanoma (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Ingrown toenail (Lipner S, Oct 2025). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/nail-disorders/ingrown-toenail" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — paronychia.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck ingrown toenail", "<span class='pass'>Read directly</span>", "Causes, treatment"],
["Bhutan STG", "<span class='pass'>Read directly</span>", "Paronychia only"],
["Calculator", "<span class='pass'>Tested</span>", "ingrowntoe"]], "qc")}` }
]
});
