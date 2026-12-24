/* Persistent fetal vasculature (PFV, formerly PHPV) — NEW (batch N-306, 22 Dec 2026). Related: cataract, retinoblastoma, coats-disease, squint-amblyopia, glaucoma, retinal-detachment, low-vision, newborn-hearing-screening, refractive-error, genetic-counselling. Sources (search summaries): PEDIG 5-year outcomes after surgery for paediatric cataract associated with PFV (PubMed 37939986 — 64 children; 10% probability of age-normal VA; glaucoma-related AE 24%; similar to non-PFV); Infant Aphakia Treatment Study PFV analysis (PubMed 22108353 — AEs 67% vs 46%, NS); IoLunder2 (Eye 2016 — PFV not more microphthalmic); 2025 study (surgery before 3 months improved outcomes; corneal approach lowers RD risk); Loukovaara 2024 (complex posterior disease poor). Forms, ultrasound features recalled, marked. Calculator: pfvcalc. */
registerPage({
id: "persistent-fetal-vasculature",
title: "Persistent fetal vasculature (PFV, formerly PHPV)",
subtitle: "Failure of regression of the fetal hyaloid vascular system. Usually unilateral and sporadic (recalled). Forms (recalled): Anterior: retrolental fibrovascular plaque, cataract, elongated ciliary processes, shallow anterior chamber, glaucoma risk; Posterior: stalk from the disc, retinal fold, tractional detachment; Mixed (commonest); Presentation: leukocoria, strabismus or nystagmus, often with a small eye (recalled), though one cohort found PFV cataract eyes were no more likely to be microphthalmic (via search summary). Must be differentiated from retinoblastoma (ultrasound: stalk, no calcification; recalled). Treatment (via search summary): Early surgery (lensectomy, membrane excision, anterior vitrectomy) for visually significant cataract. Surgery before 3 months improved outcomes; Then aggressive optical correction and amblyopia patching; Outcomes (via search summary; PEDIG 5-year registry, 64 children): about 10% probability of age-normal acuity; glaucoma-related events in 24% of aphakic eyes (similar to non-PFV cataract); outcomes broadly similar to non-PFV unilateral cataract. Complex posterior disease has a poor prognosis.",
age: "Infants", specs: ["eye","paeds","neo"],
keywords: ["persistent fetal vasculature","PHPV persistent hyperplastic primary vitreous","leukocoria infant unilateral","retrolental fibrovascular membrane","congenital cataract unilateral","microphthalmia small eye","hyaloid artery stalk","retinoblastoma differential ultrasound","lensectomy vitrectomy infant","amblyopia patching aphakia","glaucoma after cataract surgery child","PEDIG registry outcomes"],
related: ["cataract","retinoblastoma","coats-disease","squint-amblyopia","glaucoma","retinal-detachment","low-vision","newborn-hearing-screening","refractive-error","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with a white pupil in one eye, often with a small eye, may have persistent fetal vasculature — urgent ophthalmology and ultrasound to exclude retinoblastoma, early surgery (ideally before 3 months) for anterior disease with cataract, then intensive optical correction and patching; around 1 in 10 achieve normal acuity, and glaucoma surveillance is lifelong.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Leukocoria.</p></div>
<div><h4>Side</h4><p>Unilateral.</p></div>
<div><h4>Exclude</h4><p>Retinoblastoma.</p></div>
<div><h4>Surgery</h4><p>&lt; 3 months.</p></div>
<div><h4>Then</h4><p>Patching.</p></div>
<div><h4>Watch</h4><p>Glaucoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the newborn red reflex test at birth and at 6 weeks is key; infants with leukocoria need urgent JDWNRH ophthalmology and often referral for paediatric cataract surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common cause of unilateral congenital cataract ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failed apoptosis of hyaloid vessels and tunica vasculosa lentis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery in posterior PFV.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Leukocoria, microphthalmia, squint, nystagmus.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Retinoblastoma, Coats, ROP, congenital cataract, toxocara.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Red reflex, slit lamp, B-scan/Doppler ultrasound, MRI if doubt.</li></ul>
` },

{ id: "staging", title: "PFV tool", html: `
<p>Tick findings: the tool suggests action.</p>
<div class="calc" data-calc="pfvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery, optical correction, amblyopia therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Postoperative topical steroids/antibiotics (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Posterior PFV: often observation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Absent red reflex day 3", "Urgent ophthalmology"],["Dense PFV cataract, 6 weeks old", "Surgery promptly"],["Rising IOP after surgery", "Glaucoma management"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Amblyopia, glaucoma, RD, vitreous haemorrhage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent early; lifelong IOP checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant leukocoria", [F.s("Urgent ophthalmology + US"), F.a, F.d("Stalk, no calcification?"), F.b([["Yes", F.e("PFV — early surgery if cataract")], ["No", F.e("Retinoblastoma/other pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skipping red reflex", "Late diagnosis", "Check at birth and 6 weeks"],["Delayed surgery", "Dense amblyopia", "Operate early"],["Poor patching follow-up", "Poor vision", "Support families"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Old name?", "PHPV.")}
${qa("Intern/MO", "Main differential?", "Retinoblastoma.")}
${qa("Specialist", "Chance of age-normal VA (PEDIG)?", "~10%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PEDIG PFV cataract 5-year outcomes (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37939986/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">IATS PFV analysis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22108353/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">IoLunder2 PFV (Eye 2016) (via search summary). <a href="https://www.nature.com/articles/eye2016159.pdf" target="_blank" rel="noopener">Eye</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery outcomes, timing", "<span class='warn'>Search summary</span>", "PEDIG/IATS"],["Forms, US features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pfvcalc"]], "qc")}
` }
]
});
