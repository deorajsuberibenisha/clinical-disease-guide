/* Traumatic optic neuropathy — NEW (batch N-391, 22 Dec 2026). Related: headinjury-adult, headinjury-child, eye-injury, orbital-floor-fracture, maxillofacial-fractures, sudden-vision-loss, visual-field-defects, trauma-adult, ischaemic-optic-neuropathy, optic-neuritis. Sources (search summaries): Cochrane CD006032 Steroids for traumatic optic neuropathy (spontaneous recovery, no added benefit); Levin et al., International Optic Nerve Trauma Study 1999 (PubMed 10406604); Steinsapir & Goldberg 2011 review (PubMed 21529765 — CRASH mortality, avoid steroids); AAO Ophthalmic Technology Assessment 2021 (no consistent benefit; decompression risks); PMC4457437 (dissenting view). Mechanisms, examination, imaging, retrobulbar haemorrhage, disc changes recalled, marked. Calculator: toncalc. */
registerPage({
id: "traumatic-optic-neuropathy",
title: "Traumatic optic neuropathy",
subtitle: "Cochrane review, International Optic Nerve Trauma Study, AAO 2021 technology assessment and reviews (via search summary): fairly high spontaneous recovery; no convincing benefit of steroids over observation; CRASH — high-dose methylprednisolone in head injury increased death (21% vs 18%), so steroids should not be used, especially with brain injury; neither steroids nor optic canal decompression is standard of care; decompression risks haemorrhage and CSF leak; AAO found no consistent benefit of any intervention; some clinicians still treat selected patients without head injury. Recalled: indirect TON (shearing at optic canal from blow to forehead/brow, often with head injury) vs direct (penetrating, bone fragment, orbital haemorrhage); reduced acuity, colour vision, relative afferent pupillary defect (RAPD) in affected eye with normal-looking disc early (pallor after 3–6 weeks); CT orbit/canal fine cuts for fractures, bone fragments, haematoma; exclude retrobulbar haemorrhage/orbital compartment syndrome (proptosis, tense orbit, raised pressure) — urgent lateral canthotomy; document vision as soon as patient can cooperate; unconscious — check pupils for RAPD.",
age: "All ages (young men most often — road traffic, falls, assaults, sports)", specs: ["eye","emerg","nsurg"],
keywords: ["traumatic optic neuropathy","optic nerve injury","vision loss after head injury","blind after accident","rapd after trauma","optic canal fracture","indirect optic nerve injury","eye blind after fall","optic nerve trauma"],
related: ["headinjury-adult","headinjury-child","eye-injury","orbital-floor-fracture","maxillofacial-fractures","sudden-vision-loss","visual-field-defects","trauma-adult","ischaemic-optic-neuropathy","optic-neuritis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Loss of vision in one eye after a blow to the head or brow, with a relative afferent pupillary defect but an eye and optic disc that look normal, is traumatic optic neuropathy; first exclude a tense, bulging orbit (retrobulbar haemorrhage needs immediate canthotomy) and penetrating injury, get fine-cut CT of the orbits and optic canal, record vision, and in most cases observe — high-dose steroids are not recommended (they increase death after head injury) and surgery has no proven benefit, while many patients recover some vision on their own.${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Blow to brow.</p></div>
<div><h4>Sign</h4><p>RAPD, normal disc.</p></div>
<div><h4>Exclude</h4><p>Orbital haematoma.</p></div>
<div><h4>Image</h4><p>CT orbit/canal.</p></div>
<div><h4>Steroids</h4><p>Not recommended.</p></div>
<div><h4>Usual</h4><p>Observe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, road accidents and falls on steep terrain cause most cases; in any head-injured patient check both pupils with a swinging torch and record vision early; a tense proptosed eye needs immediate canthotomy by the trained doctor on site; refer to JDWNRH (neurosurgery, ophthalmology, CT) and do not start high-dose steroids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occurs in about 0.5–5% of closed head injuries and in a larger share of midface fractures (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Indirect: force transmitted to the optic canal shears the tightly fixed nerve and its blood supply, followed by swelling within the canal. Direct: bone fragment, penetrating object or orbital haematoma compresses or cuts the nerve.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Some clinicians still give steroids or decompress the canal in selected patients without head injury; trials and reviews show no consistent benefit.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Reduced acuity (from slight to no light perception), reduced colour vision, field defects.</li><li>Relative afferent pupillary defect in a unilateral case.</li><li>Optic disc normal at first; pallor after 3–6 weeks.</li><li>Associated: brow laceration, periorbital bruising, facial fractures, head injury.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Retrobulbar haemorrhage", "Proptosis, tense orbit, high IOP — emergency"],["Open globe / vitreous haemorrhage", "Abnormal eye exam, no red reflex"],["Retinal detachment / commotio", "Abnormal fundus"],["Chiasmal or occipital injury", "Bilateral field defects, no RAPD"],["Functional visual loss", "Normal pupils and tests"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, colour plates, swinging torch test, IOP, dilated fundus.</li><li>CT orbits and optic canal (fine cuts) plus head CT: fractures, bone fragments, haematoma.</li><li>Repeat vision checks; visual fields when able.</li></ul>
` },

{ id: "staging", title: "TON tool", html: `
<p>Enter findings: the tool flags emergencies and suggests management.</p>
<div class="calc" data-calc="toncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emergency first: tense orbit with proptosis and falling vision → lateral canthotomy and cantholysis immediately.${r(1,2)}</li><li>Penetrating injury or bone fragment impinging nerve: urgent ophthalmology/neurosurgery opinion.</li><li>Indirect TON: observation with serial vision checks is reasonable for most.</li><li>Avoid high-dose ${dr("methylprednisolone")} — no proven benefit and harm in head injury.</li><li>Optic canal decompression only in selected cases at specialist centres, after discussion of risks.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; treat associated injuries; steroids, if considered at all, only outside significant head injury and after specialist discussion.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Unconscious patients: check pupils for RAPD; record once awake.</li><li>Children: falls and sport; same principles.</li><li>Bilateral TON: RAPD may be absent — rely on acuity and pupil responses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Head injury, ventilated, one pupil sluggish to light", "Swinging torch, CT canal; document"],["Family requests steroids", "Explain no benefit and possible harm"],["Bone fragment in canal and vision worsening", "Urgent specialist decision on decompression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent vision loss, optic atrophy, field defects; complications of surgery (CSF leak, bleeding, infection).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology review at 1–2 weeks, 6 weeks and 3 months; low-vision support and driving advice.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vision loss after head/face trauma", [F.s("Pupils (RAPD), acuity, orbit tension"), F.a, F.d("Tense proptosed orbit?"), F.b([["Yes", F.e("Lateral canthotomy now")], ["No", F.e("CT orbit/canal; observe, no high-dose steroid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking pupils after head injury", "Missed TON", "Swinging torch in all"],["Mega-dose steroid", "Higher mortality with brain injury", "Avoid"],["Missing retrobulbar haemorrhage", "Preventable blindness", "Feel orbit, check IOP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key sign of unilateral optic nerve injury?", "Relative afferent pupillary defect.")}
${qa("Intern/MO", "Why avoid high-dose steroids?", "No proven benefit; CRASH showed higher mortality in head injury.")}
${qa("Specialist", "Emergency to exclude first?", "Retrobulbar haemorrhage — canthotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cochrane CD006032. Steroids for traumatic optic neuropathy (via search summary). <a href="https://www.cochrane.org/CD006032" target="_blank" rel="noopener">Cochrane</a></li>
<li id="ref-2">Steinsapir KD, Goldberg RA. Traumatic optic neuropathy: an evolving understanding (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21529765/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroids, decompression, recovery", "<span class='warn'>Search summary</span>", "Cochrane/IONTS/AAO"],["Mechanism, exam, imaging", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "toncalc"]], "qc")}
` }
]
});
