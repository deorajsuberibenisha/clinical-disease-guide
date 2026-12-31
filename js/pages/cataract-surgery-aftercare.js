/* After cataract surgery: aftercare and complications — NEW (batch N-394, 22 Dec 2026). Related: cataract, endophthalmitis, glaucoma, retinal-detachment, uveitis, diabetic-retinopathy, dry-eye, keratitis, macular-degeneration, corneal-transplant-care. Sources (search summaries): Community Eye Health Journal, Detecting and managing complications in cataract patients (patient checklist, CMO timing, drop allergy); EyeWiki Cataract surgery complications (endophthalmitis rate, TASS); EyeWiki Review of postoperative drops (no optimal regimen, NSAID + steroid reduce CME); PMC5100470. Typical drop regimen, activity advice, early complications, endophthalmitis management and EVS recalled, marked. Calculator: caftcalc. */
registerPage({
id: "cataract-surgery-aftercare",
title: "After cataract surgery: aftercare and complications",
subtitle: "Community Eye Health Journal, EyeWiki cataract surgery complications and postoperative drops review (via search summary): patients should monitor their eye after discharge with a checklist; increasing pain, falling vision or discharge → seek attention; endophthalmitis is rare (about 0.006–0.04%) and toxic anterior segment syndrome (TASS) mimics it; posterior capsule opacification (PCO) is clouding of the capsule — not a regrown cataract — treated by YAG laser capsulotomy; cystoid macular oedema (CMO) causes unexpected visual loss 4–6 weeks after surgery (peak 6–10 weeks), more likely after complicated surgery, diabetic retinopathy or macular disease; little evidence for an optimal drop regimen; topical antibiotics aim to prevent endophthalmitis; NSAID plus steroid drops reduce CMO; drop allergy causes itching and lid redness — settles on stopping. Recalled: typical regimen — steroid drops (e.g. prednisolone acetate or dexamethasone) 4 times daily tapering over 3–4 weeks, antibiotic drops 1–2 weeks; shield at night 1 week, avoid rubbing, swimming, eye make-up and heavy dust/smoke for 2 weeks; can usually read, watch TV, walk; glasses prescription at 4–6 weeks; early problems — raised pressure (pain, haloes, nausea day 1), corneal oedema, wound leak, iris prolapse; endophthalmitis usually day 2–7: pain, red eye, falling vision, hypopyon — same-day ophthalmology (vitreous tap and intravitreal antibiotics); retinal detachment risk raised — flashes, floaters, curtain; dislocated lens implant; Endophthalmitis Vitrectomy Study (vitrectomy if light perception only).",
age: "Adults and older people after cataract surgery (also children after paediatric cataract surgery)", specs: ["eye"],
keywords: ["after cataract surgery","cataract surgery complications","post cataract care","eye drops after cataract","red painful eye after cataract","posterior capsule opacification","yag capsulotomy","cystoid macular oedema","post operative endophthalmitis","second cataract"],
related: ["cataract","endophthalmitis","glaucoma","retinal-detachment","uveitis","diabetic-retinopathy","dry-eye","keratitis","macular-degeneration","corneal-transplant-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After cataract surgery most eyes are mildly gritty and slightly blurred for a few days and then improve; worsening pain, a red eye with falling vision or discharge (especially days 2–7) is endophthalmitis until proven otherwise and needs the eye team the same day; flashes, floaters or a shadow suggest retinal detachment; vision that drops again at 4–10 weeks suggests macular swelling (CMO), and slow clouding months to years later is posterior capsule opacification, fixed with a quick laser.${r(1,2)}</p>
<div class="glance">
<div><h4>Normal</h4><p>Gritty, improving.</p></div>
<div><h4>Danger</h4><p>Pain + vision loss.</p></div>
<div><h4>Days 2–7</h4><p>Endophthalmitis.</p></div>
<div><h4>4–10 weeks</h4><p>CMO.</p></div>
<div><h4>Months</h4><p>PCO → laser.</p></div>
<div><h4>Drops</h4><p>Steroid + antibiotic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cataract surgery is done at JDWNRH, regional referral hospitals and eye camps; patients from remote areas should be told clearly which warning signs need a same-day return and where to go (nearest hospital with an eye unit or ophthalmic assistant), and BHUs should refer any painful red eye with poor vision after surgery immediately ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cataract surgery is the commonest operation worldwide; serious complications are uncommon (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Surgery breaches the eye (infection risk), causes inflammation (uveitis, CMO via prostaglandins), and leaves the capsular bag, whose remaining lens cells can grow across the back capsule (PCO).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>There is little evidence for one best drop regimen; routine NSAID drops for everyone versus only high-risk eyes varies between units.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Expected: mild grittiness, watering, slight redness, blur that improves over days.</li><li>Endophthalmitis: increasing pain, red eye, lid swelling, falling vision, hypopyon (days 2–7 typical).</li><li>Raised pressure: pain, haloes, nausea, cloudy cornea (day 1).</li><li>CMO: renewed blur or distortion at 4–10 weeks.</li><li>Retinal detachment: flashes, new floaters, curtain.</li><li>PCO: gradual blur, glare months to years later.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Endophthalmitis", "Pain, hypopyon, vitritis, days 2–7"],["TASS", "Within 24 h, corneal oedema, little pain, sterile"],["Postoperative uveitis", "Cells/flare, mild pain, good vision"],["Steroid response glaucoma", "Raised pressure weeks into drops"],["Drop allergy", "Itchy red lids, eye otherwise fine"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, pressure, slit lamp (hypopyon, wound), fundus or B-scan.</li><li>Suspected endophthalmitis: aqueous/vitreous tap for Gram stain, culture, PCR.</li><li>OCT for CMO.</li></ul>
` },

{ id: "staging", title: "Post-cataract tool", html: `
<p>Enter days since surgery and symptoms: the tool sets the urgency.</p>
<div class="calc" data-calc="caftcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Drops as prescribed: steroid (e.g. ${dr("prednisolone")} acetate or ${dr("dexamethasone")} eye drops) tapering over about 4 weeks, antibiotic (e.g. ${dr("chloramphenicol_eye")}) for 1–2 weeks.${r(1,2)}</li><li>Shield at night for a week; avoid rubbing, swimming, eye make-up and dusty work for 2 weeks; new glasses at 4–6 weeks.</li><li>Endophthalmitis: same-day ophthalmology — vitreous tap and intravitreal antibiotics (vancomycin plus ceftazidime); vitrectomy if vision is light perception only.</li><li>Raised pressure: ${dr("acetazolamide")}, ${dr("timolol")} drops.</li><li>CMO: topical NSAID plus steroid; PCO: YAG laser capsulotomy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Teach correct drop technique (separate drops by 5 minutes); stop and review if itchy lid reaction; steroid drops can raise pressure in some people.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: higher CMO risk — check macula.</li><li>Children: amblyopia treatment, frequent PCO, glaucoma risk — long-term follow-up.</li><li>One-eyed patients and those on anticoagulants: extra caution.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 4, painful eye, vision hand movements", "Endophthalmitis — same-day tap/inject"],["Patient lives 2 days from eye unit", "Clear written warning signs; nearest hospital to refer"],["Blur at 6 weeks after good early vision", "Check macula for CMO; also PCO later"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endophthalmitis, raised pressure, corneal oedema, CMO, retinal detachment, PCO, dislocated lens implant, refractive surprise.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 1 day to 2 weeks (local practice) and at 4–6 weeks for refraction; return any time with warning signs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Problem after cataract surgery", [F.s("Acuity, pain, redness, days since surgery"), F.a, F.d("Pain + falling vision?"), F.b([["Yes", F.e("Same-day ophthalmology (endophthalmitis)")], ["No", F.e("Routine review; CMO/PCO later")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating post-op red painful eye as conjunctivitis", "Blindness from endophthalmitis", "Same-day eye referral"],["Stopping steroid drops abruptly", "Rebound inflammation", "Taper as prescribed"],["Calling PCO 'cataract returned'", "Unnecessary worry", "Explain laser fix"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is PCO?", "Clouding of the lens capsule after surgery, treated with YAG laser.")}
${qa("Intern/MO", "When does endophthalmitis usually present?", "Days 2–7 with pain, red eye and falling vision.")}
${qa("Specialist", "Typical timing of CMO?", "4–10 weeks after surgery.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Community Eye Health Journal. Detecting and managing complications in cataract patients (via search summary). <a href="https://cehjournal.org/?p=23541" target="_blank" rel="noopener">CEHJ</a></li>
<li id="ref-2">EyeWiki. Cataract surgery complications (via search summary). <a href="https://eyewiki.aao.org/Cataract_Surgery_Complications" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Warning signs, CMO timing, PCO, endophthalmitis rate", "<span class='warn'>Search summary</span>", "CEHJ/EyeWiki"],["Drop regimen, activity advice, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "caftcalc"]], "qc")}
` }
]
});
