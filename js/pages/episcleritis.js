/* Episcleritis — NEW (batch N-379, 22 Dec 2026). Related: scleritis, eye-pain-approach, allergic-conjunctivitis, uveitis, ra-adult, crohns-adult, uc-adult, gout-adult, acne-rosacea, herpes-zoster-ophthalmicus. Sources (search summaries): StatPearls Episcleritis (NBK534796 — self-limiting 2–3 weeks, phenylephrine test 10–15 min, cold artificial tears); AAO EyeWiki Episcleritis; reviews PMC5804772 and Review of Optometry (pain differences, symptomatic care, referral); Williams et al. Eye 2005 (ketorolac vs tears). Types, associations, steroid/NSAID use, recurrence work-up recalled, marked. Calculator: episcalc. */
registerPage({
id: "episcleritis",
title: "Episcleritis",
subtitle: "StatPearls, EyeWiki and reviews (via search summary): benign, usually self-limiting inflammation resolving in 2–3 weeks even untreated; mild discomfort rather than the severe pain of scleritis; phenylephrine 2.5% (or 10%) blanches superficial episcleral vessels within 10–15 minutes in episcleritis but not the deep plexus in scleritis; supportive care — refrigerated artificial tears at least four times daily; symptomatic management is the rule; refer if unclear because scleritis threatens sight; topical NSAID (ketorolac) trial vs artificial tears exists (Williams 2005). Recalled: young adults, women; simple (diffuse/sectoral redness) or nodular (mobile nodule); recurrent in some; associations in a minority — rheumatoid arthritis, IBD, SLE, gout, rosacea, herpes zoster; vision and pupil normal, no discharge; short course topical steroid or oral NSAID (ibuprofen) if troublesome; recurrent/bilateral — screen for systemic disease;",
age: "Young and middle-aged adults", specs: ["eye","medicine"],
keywords: ["episcleritis","red eye sectoral","nodular episcleritis","episclera inflammation","phenylephrine blanching","mild red eye no discharge","scleritis vs episcleritis","recurrent red eye","salmon pink eye","eye redness painless"],
related: ["scleritis","eye-pain-approach","allergic-conjunctivitis","uveitis","ra-adult","crohns-adult","uc-adult","gout-adult","acne-rosacea","herpes-zoster-ophthalmicus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patch of redness on the white of the eye with mild discomfort, normal vision, no discharge and no severe pain is usually episcleritis — harmless and gone within 2–3 weeks; treat with cold artificial tears (and a short NSAID if bothersome), but refer urgently if pain is severe or deep, vision is reduced, the redness does not blanch with phenylephrine or there is a violet hue, because that suggests scleritis, which can damage sight.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Sectoral redness.</p></div>
<div><h4>Pain</h4><p>Mild.</p></div>
<div><h4>Vision</h4><p>Normal.</p></div>
<div><h4>Test</h4><p>Blanches.</p></div>
<div><h4>Treat</h4><p>Cold tears.</p></div>
<div><h4>Refer</h4><p>Severe pain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, phenylephrine drops may not be available at BHUs; use the pain history and normal vision to decide, treat with lubricants, and refer to an ophthalmologist if pain wakes the patient or vision drops ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, benign; bilateral in about a third; recurs in many (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inflammation of the thin vascular episclera between conjunctiva and sclera; usually idiopathic.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of topical NSAIDs over lubricants.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sectoral or diffuse bright red injection; mild ache, watering.</li><li>Nodular: mobile tender nodule.</li><li>Vision, pupils normal; no discharge.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Scleritis, conjunctivitis, subconjunctival haemorrhage, inflamed pinguecula, uveitis, foreign body.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; phenylephrine test if available.</li><li>Recurrent/bilateral: RF, ANA, uric acid, ESR/CRP.</li></ul>
` },

{ id: "staging", title: "Red eye tool", html: `
<p>Enter features: the tool separates episcleritis from red flags.</p>
<div class="calc" data-calc="episcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; cold artificial tears 4+ times daily.${r(1,2)}</li><li>Oral ibuprofen if painful.</li><li>Short topical steroid course by ophthalmology if persistent.</li><li>Treat associated systemic disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Artificial tears; ${dr("ibuprofen")}; topical steroids under ophthalmology.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rare — check carefully.</li><li>RA/IBD: may flare with disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Severe boring pain waking at night", "Scleritis — urgent ophthalmology"],["Third episode in a year", "Screen for systemic disease"],["Red eye with reduced vision", "Not episcleritis — refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rare; recurrences.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Return if worse or not settled in 3 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sectoral red eye", [F.s("Pain, vision, discharge"), F.a, F.d("Mild, vision normal, blanches?"), F.b([["Yes", F.e("Episcleritis — lubricants")], ["No", F.e("Refer: scleritis/uveitis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing scleritis", "Sight loss", "Ask about severe pain"],["Antibiotic drops", "No benefit", "No discharge = not bacterial"],["Long-term topical steroids", "Glaucoma, cataract", "Short course only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key difference from scleritis?", "Mild pain, vessels blanch.")}
${qa("Intern/MO", "Treatment?", "Cold artificial tears, oral NSAID.")}
${qa("Specialist", "Phenylephrine test?", "Episcleral vessels blanch in 10–15 min.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls — Episcleritis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK534796/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">AAO EyeWiki — Episcleritis (via search summary). <a href="https://eyewiki.aao.org/Episcleritis" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Self-limiting, phenylephrine, lubricants", "<span class='warn'>Search summary</span>", "StatPearls, EyeWiki"],["Associations, NSAID/steroid", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "episcalc"]], "qc")}
` }
]
});
