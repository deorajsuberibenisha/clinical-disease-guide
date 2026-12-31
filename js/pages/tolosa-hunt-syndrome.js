/* Tolosa–Hunt syndrome (painful ophthalmoplegia) — NEW (batch N-398, 22 Dec 2026). Related: ocular-motor-palsies, cavernous-sinus-thrombosis, pituitary-apoplexy, diplopia-approach, headache-adult, sarcoidosis, orbital-cellulitis, herpes-zoster-ophthalmicus, pmr-gca-adult, non-hodgkin-lymphoma. Sources (search summaries): ICHD-3 criteria (via PMC10683099, BMC Neurol s12883-021-02255-z, Cephalalgia 0333102417745271); EyeWiki Tolosa–Hunt syndrome; PMC11211914, PMC8365592 reviews (72-hour steroid response, exclusion of tumours, vasculitis, basal meningitis, sarcoid, diabetes; MRI-confirmed cases later other diagnoses); PubMed 31681980 (ICHD-3 suboptimal). V1/Horner/optic involvement, relapse rate, MRI findings, work-up list, lymphoma caveat, steroid dose and steroid-sparing agents recalled, marked. Calculator: thscalc. */
registerPage({
id: "tolosa-hunt-syndrome",
title: "Tolosa–Hunt syndrome (painful ophthalmoplegia)",
subtitle: "ICHD-3, EyeWiki and reviews (via search summary): unilateral orbital or periorbital headache with ipsilateral paresis of at least one of cranial nerves III, IV and/or VI due to idiopathic granulomatous inflammation of the cavernous sinus, superior orbital fissure or orbit; ICHD-3 requires granulomatous inflammation shown on MRI or biopsy; pain and paresis resolve within 72 hours when adequately treated with corticosteroids (pain usually first); diagnosis of exclusion — careful follow-up to exclude tumours, vasculitis, basal meningitis, sarcoidosis, diabetes; some MRI-confirmed cases later prove to be other diseases; ICHD-3 criteria criticised as suboptimal. Recalled: also V1 sensory loss, Horner syndrome, optic nerve involvement; relapses in about 40%; MRI with contrast — enhancing soft tissue in cavernous sinus, resolves on steroids; investigations — blood count, ESR/CRP, glucose, ACE, ANCA, syphilis, TB, lumbar puncture if needed; differentials — lymphoma (may also respond to steroids temporarily), metastases, meningioma, pituitary apoplexy, carotid-cavernous fistula, cavernous sinus thrombosis, aneurysm, herpes zoster, diabetic cranial neuropathy, giant cell arteritis, IgG4 disease; treatment prednisolone about 1 mg/kg/day then taper; steroid-sparing agents (azathioprine, methotrexate) for relapses; repeat MRI.",
age: "Adults (any age, typically 40s–60s); rare in children", specs: ["neuro","eye"],
keywords: ["tolosa hunt syndrome","painful ophthalmoplegia","cavernous sinus inflammation","double vision with eye pain","painful third nerve palsy","orbital apex inflammation","superior orbital fissure syndrome","steroid responsive ophthalmoplegia"],
related: ["ocular-motor-palsies","cavernous-sinus-thrombosis","pituitary-apoplexy","diplopia-approach","headache-adult","sarcoidosis","orbital-cellulitis","herpes-zoster-ophthalmicus","pmr-gca-adult","non-hodgkin-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe pain around one eye with double vision from paralysis of the 3rd, 4th or 6th nerve on the same side, with enhancing inflammation in the cavernous sinus on contrast MRI, suggests Tolosa–Hunt syndrome — a steroid-responsive inflammation; it is a diagnosis of exclusion, so first rule out aneurysm, tumour (including lymphoma), infection, sinus thrombosis, diabetes and vasculitis, then give high-dose steroids (pain usually settles within 72 hours) and repeat MRI, because a lack of response or recurrence may mean another disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Pain</h4><p>One eye.</p></div>
<div><h4>Nerves</h4><p>III, IV, VI.</p></div>
<div><h4>MRI</h4><p>Cavernous sinus.</p></div>
<div><h4>Exclude</h4><p>Aneurysm, tumour.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
<div><h4>Response</h4><p>~72 hours.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, painful ophthalmoplegia needs urgent imaging (contrast MRI/CT angiography at JDWNRH) before steroids; check glucose, TB and syphilis risk, and do not start steroids at district level without excluding infection; refer to medicine/neurology and ophthalmology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 1 per million per year) (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Non-specific granulomatous inflammation of the cavernous sinus, superior orbital fissure or orbital apex compresses cranial nerves III, IV, V1 and VI and the sympathetic fibres.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether MRI evidence of granuloma should be required (ICHD-3) is debated; some cases fulfilling criteria later prove to be other diseases.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Unilateral boring orbital/periorbital pain, often days before diplopia.</li><li>Ophthalmoplegia from III, IV and/or VI palsy; pupil may be involved.</li><li>Forehead numbness (V1), Horner syndrome, sometimes optic neuropathy.</li><li>Relapses in the same or other eye.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Posterior communicating aneurysm", "Painful pupil-involving III palsy — CTA urgently"],["Cavernous sinus thrombosis", "Fever, proptosis, chemosis, sinus/facial infection"],["Pituitary apoplexy", "Sudden headache, visual loss, hormone failure"],["Lymphoma/metastasis", "Incomplete or transient steroid response, progression"],["Diabetic III palsy", "Pupil-sparing, diabetes, recovers over months"],["Carotid–cavernous fistula", "Bruit, arterialised conjunctival vessels"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI brain and orbits with contrast (cavernous sinus soft tissue); CT/MR angiography.</li><li>Blood count, ESR/CRP, glucose/HbA1c, ACE, ANCA, syphilis serology, TB screening, IgG4.</li><li>Lumbar puncture if meningitis or malignancy suspected; biopsy for atypical cases.</li></ul>
` },

{ id: "staging", title: "Painful ophthalmoplegia tool", html: `
<p>Tick the findings: the tool lists red flags and treatment steps.</p>
<div class="calc" data-calc="thscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>After exclusions: ${dr("prednisolone")} about 1 mg/kg/day (or IV ${dr("methylprednisolone")}), taper over weeks.${r(1,2)}</li><li>Expect pain relief within 72 hours; nerve palsies recover over weeks.</li><li>Repeat MRI at 4–8 weeks; no response → re-investigate (biopsy).</li><li>Relapses: repeat steroids; steroid-sparing (${dr("azathioprine")}, ${dr("methotrexate")}).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Steroid risks: glucose, blood pressure, bone, infection (TB screening first); gastric protection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetics: steroid-induced hyperglycaemia — close monitoring.</li><li>Children: rare — wider infection/tumour work-up.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful pupil-involving III palsy", "Exclude aneurysm before anything else"],["Dramatic response then early relapse", "Consider lymphoma — biopsy"],["Diabetic with painful VI palsy and normal MRI", "Likely microvascular — observe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent ophthalmoplegia, relapse, steroid side effects, missed alternative diagnosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neuro-ophthalmology review and repeat imaging; long-term surveillance for relapse or alternative disease.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful ophthalmoplegia", [F.s("Contrast MRI + angiography, bloods"), F.a, F.d("Aneurysm, infection, tumour excluded?"), F.b([["Yes", F.e("Steroids, review at 72 h, repeat MRI")], ["No", F.e("Treat the specific cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids before imaging", "Masked lymphoma/infection", "Image first"],["Accepting partial steroid response", "Missed tumour", "Re-investigate"],["No angiography in III palsy", "Missed aneurysm", "CTA/MRA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic presentation?", "Unilateral orbital pain with ipsilateral ocular motor palsy.")}
${qa("Intern/MO", "Expected steroid response time?", "Pain resolves within about 72 hours.")}
${qa("Specialist", "Why is it a diagnosis of exclusion?", "Tumours (e.g. lymphoma), infection, vasculitis and aneurysm can mimic it.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki. Tolosa–Hunt syndrome (via search summary). <a href="https://eyewiki.aao.org/Tolosa-Hunt_Syndrome" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">Tolosa–Hunt syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11211914/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICHD-3 definition, MRI, 72 h response, exclusions", "<span class='warn'>Search summary</span>", "ICHD-3/reviews"],["Work-up, dosing, relapse management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "thscalc"]], "qc")}
` }
]
});
