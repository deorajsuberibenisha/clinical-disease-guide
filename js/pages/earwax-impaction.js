/* Earwax (cerumen) impaction — NEW (batch N-122, 16 Dec 2026).
   Related: ent-foreignbody, hearing-loss, otitis-adult, otitis-child, eardrum-perforation-barotrauma, meniere-disease.
   Sources read: Merck Manual Professional, External ear obstructions (Oct 2026): cerumen impaction is the commonest cause of external ear
   obstruction; hearing loss, tinnitus, fullness, itching, otalgia, rarely discharge; cotton swabs push wax deeper; treatment — cerumenolytics
   (hydrogen peroxide, carbamide peroxide, glycerin, triethanolamine, liquid docusate, mineral oil) to soften, no agent clearly superior,
   prolonged use irritates; impaction preventing view of the drum ideally managed by ENT; manual removal with curette/loop/hook or suction,
   adequate lighting — can be quicker and safer than irrigation; irrigation (± cerumenolytic) contraindicated with known perforation or
   suspected infection. NHS Earwax build-up (reviewed Jan 2024): symptoms hearing loss, blocked ear, tinnitus, vertigo; olive/almond oil 2–3
   drops 3–4 times daily for 3–5 days, wax falls out over ~2 weeks; no evidence for ear candles/vacuums; no cotton buds; no drops with a
   perforation; see nurse if not cleared after 5 days; irrigation, microsuction, instrumentation; causes — narrow/damaged canals, hair, skin
   conditions, otitis externa. Marked: grommets/previous ear surgery, diabetes/immunosuppression irrigation caution, hearing aid users
   (expert); Bhutan ENT/audiology access (local). */
registerPage({
id: "earwax-impaction",
title: "Earwax (cerumen) impaction",
subtitle: "Earwax protects the ear and usually clears itself. When it blocks the canal — often after cotton buds or in hearing-aid users and older people — it causes muffled hearing, fullness, tinnitus and sometimes dizziness. Soften with oil or drops, then remove by irrigation or instruments if needed, but never irrigate a perforated or infected ear.",
age: "All ages", specs: ["ent", "medicine", "paeds"],
keywords: ["earwax", "ear wax", "cerumen", "cerumen impaction", "blocked ear", "ear syringing", "ear irrigation", "microsuction", "olive oil ear drops", "cotton bud ear", "ear candles"],
related: ["ent-foreignbody", "hearing-loss", "otitis-adult", "otitis-child", "eardrum-perforation-barotrauma", "meniere-disease"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cerumen impaction is the commonest cause of external ear obstruction; it causes hearing loss, tinnitus, fullness, itching or pain, and cotton swabs push wax deeper (Merck).${r(1)} Soften with oil or cerumenolytic drops — no agent is clearly better (Merck; NHS).${r(1)}${r(2)} Remove manually or by irrigation; <b>irrigation is contraindicated with a known perforation or suspected infection</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Muffled, blocked.</p></div>
<div><h4>Cause</h4><p>Cotton buds, hearing aids.</p></div>
<div><h4>First</h4><p>Oil drops 3–5 days.</p></div>
<div><h4>Then</h4><p>Irrigate or remove.</p></div>
<div><h4>Never irrigate</h4><p>Perforation, infection.</p></div>
<div><h4>No</h4><p>Ear candles.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ear syringing is done at district hospitals and many BHUs; microsuction is available at ENT units in referral hospitals ${LB.loc()}. Ask about traditional ear cleaning with sticks or feathers, which can injure the canal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk factors", html: `
${tbl(["Factor", "Source"], [
["Cotton buds/objects pushing wax in", "Merck; NHS"],
["Narrow or damaged canals, hairy canals", "NHS"],
["Skin conditions, otitis externa", "NHS"],
["Hearing aids, earplugs", LB.exp()],
["Older age, intellectual disability", LB.exp()]])}
` },

{ id: "patho", title: "Physiology", html: `<p>Wax from ceruminous and sebaceous glands traps dirt and migrates outward with skin (NHS: protective).${r(2)} Obstruction to migration or pushing wax inward causes impaction ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Best softener", "Oil", "Commercial cerumenolytic", "No clear winner (Merck)"],
["Irrigation vs manual", "Irrigation in primary care", "Manual quicker/safer if skilled (Merck)", "Either, with precautions"]])}
` },

{ id: "presentation", title: "Symptoms and examination", html: `
<ul>
<li>Hearing loss, blocked feeling, earache, tinnitus, vertigo, itch (NHS; Merck).</li>
<li>Otoscopy: wax obscuring the drum (Merck).</li>
<li>Ask about perforation, grommets, ear surgery, previous irrigation problems, discharge ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Foreign body", "Children, beads; insects (Merck)"],
["Otitis externa", "Pain on tragus movement, discharge"],
["Keratosis obturans / canal cholesteatoma", "Pain, discharge, bone erosion (Merck)"],
["Sensorineural hearing loss", "Canal clear"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Otoscopy only (Merck).${r(1)} Hearing test after removal if hearing loss persists ${LB.exp()}.</p>` },

{ id: "staging", title: "Earwax removal tool", html: `
<p>Tick the history: the tool checks safety for irrigation and gives the removal plan (Merck; NHS).</p>
<div class="calc" data-calc="earwaxplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li>Soften: olive/almond oil 2–3 drops, lying with ear up for 5–10 min, 3–4 times daily for 3–5 days (NHS); or sodium bicarbonate/commercial drops ${LB.exp()}.</li>
<li>Many clear spontaneously over ~2 weeks (NHS).</li>
<li>Still blocked after 5 days: irrigation (electronic irrigator, body-temperature water), microsuction or manual removal (NHS; Merck).</li>
<li>Stop if pain, dizziness or bleeding ${LB.exp()}.</li>
<li>Refer to ENT if failed attempts, drum not visible after attempts, or contraindications (Merck).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Agent", "Note"], [
["Olive or almond oil", "NHS; avoid almond if nut allergy"],
["Sodium bicarbonate 5% drops", LB.exp()],
["Hydrogen peroxide, carbamide peroxide, glycerin, docusate", "Merck — prolonged use irritates"],
["Do not use drops", "With perforation (NHS)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Hearing-aid users", "Regular checks " + LB.exp()],
["Children", "Do not syringe uncooperative child; consider foreign body " + LB.exp()],
["Diabetes/immunosuppressed", "Caution with irrigation (otitis externa risk) " + LB.exp()],
["Older adults", "Impaction worsens hearing/cognition " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Old perforation, wax impaction", "No irrigation — manual/microsuction (Merck)"],
["Dizziness during irrigation", "Stop; water too cold or drum issue"],
["Wants ear candles", "No evidence (NHS)"]])}
` },

{ id: "complications", title: "Complications of removal", html: `${tbl(["Complication", "Note"], [
["Perforation, otitis media", "Merck (irrigation through perforation)"],
["Otitis externa, canal trauma", LB.exp()],
["Vertigo", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Prevent recurrence with regular oil drops if prone (NHS); no cotton buds (NHS).${r(2)}</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blocked ear with wax", [F.s("Oil drops 3–5 days"), F.a, F.d("Cleared?"), F.a, F.b([["Yes", F.e("Prevention advice")], ["No", F.e("Irrigate if no perforation/infection; else manual/ENT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Irrigating a perforated ear", "Otitis media", "Ask history (Merck)"],
["Cotton buds", "Impaction", "Advise against (NHS)"],
["Cold water", "Vertigo", "Body temperature"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of external ear obstruction?", "Cerumen impaction (Merck).")}
${qa("Intern/MO", "Contraindications to irrigation?", "Known perforation, suspected infection (Merck).")}
${qa("Specialist", "Do ear candles work?", "No evidence (NHS).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. External ear obstructions (Oct 2026). <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/external-ear-disorders/external-ear-obstructions" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NHS. Earwax build-up. Reviewed Jan 2024. <a href="https://www.nhs.uk/conditions/earwax-build-up/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck external ear obstructions", "<span class='pass'>Read directly</span>", "Removal, contraindications"],
["NHS earwax", "<span class='pass'>Read directly</span>", "Oil regimen"],
["Calculator", "<span class='pass'>Tested</span>", "earwaxplan"]], "qc")}` }
]
});
