/* Sympathetic ophthalmia — NEW (batch N-391, 22 Dec 2026). Related: eye-injury, uveitis, vkh-disease, endophthalmitis, traumatic-optic-neuropathy, low-vision, cataract, glaucoma, sarcoidosis, behcet-disease. Sources (search summaries): MSD Manual Professional, Sympathetic ophthalmia; PMC4514550, PMC3679835, PMC10850007 reviews; Springer chapter (enucleation within 2 weeks may not prevent; enucleation vs evisceration; steroids do not prevent); population-based open globe study (PubMed 41265721 — 0.13%/0.18%). Onset timing, symptoms, signs, VKH overlap, investigations, role of late enucleation recalled, marked. Calculator: socalc. */
registerPage({
id: "sympathetic-ophthalmia",
title: "Sympathetic ophthalmia",
subtitle: "Reviews, MSD Manual and population study (via search summary): bilateral granulomatous panuveitis after penetrating injury or surgery to one eye; older estimate 0.2–0.5% of penetrating injuries, newer population data 0.13% at 6 months and 0.18% at 10 years after open globe injury; enucleation of a blind, severely injured eye within 2 weeks is considered to reduce risk but may not prevent it; enucleation rather than evisceration may reduce risk; prophylactic steroids do not prevent it; treatment — high-dose corticosteroids then steroid-sparing immunosuppression including biologics; mild cases topical steroid and dilating drops. Recalled: onset weeks to years (80–90% within 1 year) after injury; also after vitreoretinal surgery; injured (exciting) eye and fellow (sympathising) eye; early symptoms in good eye — photophobia, blurred near vision (accommodation), floaters, red eye; signs — mutton-fat keratic precipitates, vitritis, Dalen–Fuchs nodules, exudative detachment, later sunset-glow fundus; may have VKH-like extraocular features (hearing loss, poliosis, vitiligo); diagnosis clinical; investigations OCT, fluorescein/ICG angiography, exclude infection (TB, syphilis); once established, enucleating exciting eye does not help and it may become the better eye; complications — cataract, glaucoma, hypotony, blindness; lifelong follow-up; warn injured patients to report symptoms in good eye.",
age: "Any age after penetrating eye injury or eye surgery (often young men)", specs: ["eye"],
keywords: ["sympathetic ophthalmia","sympathetic uveitis","good eye inflammation after injury","uveitis after eye injury","dalen-fuchs nodules","exciting eye","sympathising eye","bilateral uveitis after trauma","enucleation injured eye"],
related: ["eye-injury","uveitis","vkh-disease","endophthalmitis","traumatic-optic-neuropathy","low-vision","cataract","glaucoma","sarcoidosis","behcet-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Weeks to months after a penetrating injury (or surgery) to one eye, new light sensitivity, blurred near vision or floaters in the other, "good" eye can signal sympathetic ophthalmia — an autoimmune inflammation of both eyes that can blind; refer urgently to an ophthalmologist, start high-dose corticosteroids early, and plan long-term immunosuppression; prevention rests on early repair and, for a blind, destroyed eye, considering removal within 2 weeks — steroids given in advance do not prevent it.${r(1,2)}</p>
<div class="glance">
<div><h4>After</h4><p>Penetrating injury.</p></div>
<div><h4>Good eye</h4><p>Photophobia, blur.</p></div>
<div><h4>Signs</h4><p>Panuveitis.</p></div>
<div><h4>Treat</h4><p>High-dose steroid.</p></div>
<div><h4>Then</h4><p>Immunosuppression.</p></div>
<div><h4>Risk</h4><p>~0.1–0.5%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, eye injuries from wood-chopping, archery arrows and tools are common; every patient with a penetrating eye injury should be told to come back at once if the other eye becomes red, painful, light-sensitive or blurred, and should be followed by the ophthalmologists at JDWNRH or regional referral hospitals; start ${dr("prednisolone")} only on specialist advice after infection is excluded ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but feared; most cases start within a year of injury, but it can occur decades later (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Injury exposes hidden uveal/retinal (melanocyte-related) antigens to the immune system; T-cell mediated granulomatous inflammation then attacks both eyes — similar to VKH disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether early enucleation of the injured eye prevents sympathetic ophthalmia is uncertain; it is considered only for a blind, unsalvageable eye.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sympathising (good) eye: photophobia, reduced near vision, floaters, mild redness.</li><li>Exciting (injured) eye: increased inflammation.</li><li>Signs: mutton-fat keratic precipitates, anterior chamber cells, vitritis, choroidal yellow-white Dalen–Fuchs nodules, optic disc swelling, exudative retinal detachment.</li><li>Late: sunset-glow fundus; sometimes hearing loss, poliosis, vitiligo.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Endophthalmitis", "Injured eye only, pain, hypopyon, early after injury"],["VKH disease", "No trauma history; neurological and skin features"],["Phacoanaphylactic uveitis", "Ruptured lens, one eye"],["Sarcoidosis", "Systemic disease, chest X-ray"],["TB or syphilitic uveitis", "Tests positive"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Slit lamp, dilated fundus, IOP in both eyes.</li><li>OCT (serous detachment), fluorescein and ICG angiography, B-scan if media hazy.</li><li>Exclude infection and mimics: syphilis serology, TB testing (IGRA/chest X-ray), ACE, blood count before steroids.</li></ul>
` },

{ id: "staging", title: "SO tool", html: `
<p>Enter details: the tool flags features suggesting sympathetic ophthalmia and actions.</p>
<div class="calc" data-calc="socalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent ophthalmology.${r(1,2)}</li><li>High-dose oral ${dr("prednisolone")} 1–1.5 mg/kg/day (or IV ${dr("methylprednisolone")} for severe disease), slow taper over months.</li><li>Topical steroid and cycloplegic drops for anterior inflammation.</li><li>Early steroid-sparing therapy: ${dr("azathioprine")}, ${dr("methotrexate")}, ${dr("ciclosporin")}, mycophenolate, or biologics (adalimumab).</li><li>Do not remove the exciting eye once disease is established — it may end up the better eye.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Screen for TB and hepatitis B before immunosuppression; bone protection and gastric protection with long steroids; monitor blood count, liver and kidney tests on immunosuppressants.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: steroid growth effects — early steroid-sparing agents.</li><li>After repeated vitreoretinal surgery: same vigilance.</li><li>Pregnancy: specialist selection of immunosuppressant.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blind, disorganised globe 5 days after injury", "Discuss enucleation within 2 weeks; explain uncertain benefit"],["Good-eye photophobia 2 months after injury", "Same-day ophthalmology"],["Relapse as prednisolone tapers below 10 mg", "Add or increase steroid-sparing agent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cataract, glaucoma, hypotony, macular scarring, chronic relapses, bilateral blindness; steroid side effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly in acute phase, then monthly; lifelong follow-up because relapses occur.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Uveitis in other eye after penetrating injury", [F.s("Both-eye exam, exclude infection"), F.a, F.d("Bilateral granulomatous panuveitis?"), F.b([["Yes", F.e("High-dose steroid + immunosuppression")], ["No", F.e("Look for endophthalmitis or other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not warning patient about good eye", "Late presentation", "Counsel at discharge"],["Prophylactic steroids", "Do not prevent, cause harm", "Avoid"],["Late enucleation of exciting eye", "No benefit; may lose better eye", "Treat medically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the 'sympathising eye'?", "The uninjured fellow eye that becomes inflamed.")}
${qa("Intern/MO", "First treatment?", "High-dose corticosteroids after excluding infection.")}
${qa("Specialist", "Fundus nodules typical of SO?", "Dalen–Fuchs nodules.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Sympathetic ophthalmia (via search summary). <a href="https://www.msdmanuals.com/professional/eye-disorders/uveitis-and-related-disorders/sympathetic-ophthalmia" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Incidence and risk factors for sympathetic ophthalmia following open globe injuries (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/41265721/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidence, enucleation, steroid prevention", "<span class='warn'>Search summary</span>", "Reviews/population study"],["Signs, doses, immunosuppressants", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "socalc"]], "qc")}
` }
]
});
