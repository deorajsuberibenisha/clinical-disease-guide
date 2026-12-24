/* Contact lens complications (keratitis and red eye in lens wearers) — NEW (batch N-362, 22 Dec 2026). Related: keratitis, redeye-adult, eye-injury, allergic-conjunctivitis, dry-eye, refractive-error, herpes-zoster-ophthalmicus, orbital-cellulitis, proptosis-approach, cataract. Sources (search summaries): Clin Optom 2016 Contact lens-associated microbial keratitis (PMC6095396 — overnight wear higher risk; silicone hydrogel = hydrogel ~1 per 500 wearers/year overnight; orthokeratology Acanthamoeba risk in children; tap water, swimming without goggles; case hygiene/replacement); PMC8075116, PMC3972779 (Pseudomonas commonest; Acanthamoeba up to 95% lens-related); Eye 2011 (eye2011288); Clin Exp Optom review. Referral urgency, management, other complications recalled, marked. Calculator: clenscalc. */
registerPage({
id: "contact-lens-complications",
title: "Contact lens complications (keratitis and red eye in lens wearers)",
subtitle: "Microbial keratitis is the serious complication (via search summary): Pseudomonas is the commonest organism; Acanthamoeba: up to 95% of cases are in lens wearers; Overnight wear carries the highest risk (about 1 per 500 wearers per year); orthokeratology raises Acanthamoeba risk in children; Other risks: tap water, swimming without goggles, hot tubs, poor case hygiene; Recalled: A painful red eye with photophobia, reduced vision or a white corneal spot means remove the lens and refer to an eye unit the same day; Do not patch the eye; give a fluoroquinolone drop; Keep the lens and case for culture; Other problems: giant papillary conjunctivitis, corneal neovascularisation, abrasion, lost lens;",
age: "Contact lens wearers (teenagers and adults)", specs: ["eye"],
keywords: ["contact lens","microbial keratitis","Pseudomonas keratitis","Acanthamoeba keratitis","overnight lens wear","swimming contact lens","red eye lens wearer","giant papillary conjunctivitis","corneal ulcer","orthokeratology","lens case hygiene","fluoroquinolone drops"],
related: ["keratitis","redeye-adult","eye-injury","allergic-conjunctivitis","dry-eye","refractive-error","herpes-zoster-ophthalmicus","orbital-cellulitis","proptosis-approach","cataract"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A contact lens wearer with a painful red eye, light sensitivity, blurred vision or a white spot on the cornea has microbial keratitis until proven otherwise: take the lens out, keep the lens and case for culture, start a fluoroquinolone drop and send to an eye unit the same day — Pseudomonas is the usual bacterium and Acanthamoeba (from tap water, swimming or hot tubs) causes severe pain, and sleeping in lenses, poor case hygiene and water exposure are the big avoidable risks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Red flag</h4><p>Pain, photophobia.</p></div>
<div><h4>Action</h4><p>Lens out, same day.</p></div>
<div><h4>Bug</h4><p>Pseudomonas.</p></div>
<div><h4>Water</h4><p>Acanthamoeba.</p></div>
<div><h4>Risk</h4><p>Sleeping in lenses.</p></div>
<div><h4>Never</h4><p>Patch the eye.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, lens wearers with a painful red eye should go to an ophthalmologist at JDWNRH or a regional referral hospital the same day; advise against rinsing lenses or cases with tap or stream water ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hundreds of millions of wearers worldwide (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypoxia, epithelial microtrauma, biofilm on lens/case.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Daily disposables vs reusable risk.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, redness, discharge, photophobia, opacity; Acanthamoeba pain out of proportion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Abrasion, dry eye, allergic/GPC, herpes keratitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fluorescein, slit lamp; corneal scrape, lens/case culture.</li></ul>
` },

{ id: "staging", title: "Lens wearer red eye tool", html: `
<p>Enter findings: the tool gives urgency.</p>
<div class="calc" data-calc="clenscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lens out, antibiotic drops, ophthalmology.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levofloxacin")} or ${dr("moxifloxacin")} eye drops (or ofloxacin/ciprofloxacin) hourly pending review; avoid steroids until seen.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with ortho-k lenses: Acanthamoeba risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["White corneal spot", "Same-day eye unit"],["Severe pain, mild signs, swims in lenses", "Suspect Acanthamoeba"],["Itchy, mucus, upper lid bumps", "GPC — rest lenses"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Corneal scarring, perforation, vision loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hygiene education; daily disposables.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red eye in lens wearer", [F.s("Lens out; check pain, vision, cornea"), F.a, F.d("Pain/photophobia/opacity?"), F.b([["Yes", F.e("Same-day ophthalmology + drops")], ["No", F.e("Rest lenses; review 24 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as conjunctivitis", "Corneal melt", "Check cornea"],["Patching", "Pseudomonas thrives", "No patch"],["Discarding case", "No culture", "Bring lens/case"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organism?", "Pseudomonas.")}
${qa("Intern/MO", "First step?", "Remove lens, same-day referral.")}
${qa("Specialist", "Water exposure, severe pain?", "Acanthamoeba.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Contact lens-associated microbial keratitis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6095396/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Keratitis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8075116/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Eye 2011 contact lens keratitis (via search summary). <a href="https://www.nature.com/articles/eye2011288" target="_blank" rel="noopener">Eye</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Organisms, risks", "<span class='warn'>Search summary</span>", "Reviews"],["Referral, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "clenscalc"]], "qc")}
` }
]
});
