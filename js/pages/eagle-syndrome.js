/* Eagle syndrome (elongated styloid process) — NEW (batch N-398, 22 Dec 2026). Related: glossopharyngeal-neuralgia, tonsillopharyngitis, trigeminal-neuralgia, carotid-artery-stenosis, headache-adult, neck-lump-adult, tmj-disorders, neckpain-adult, transient-ischaemic-attack, toothache. Sources (search summaries): StatPearls Eagle syndrome (NBK430789 — 2.5 cm normal, > 3 cm elongated in ~4%, classic vs vascular types, palpation, imaging, styloidectomy); PMC9871118, PMC5717900, PMC3723259, PMC3191668 reviews (imaging alone not diagnostic; ~20% persistent symptoms); J Maxillofac Oral Surg 2022 stylalgia review. Symptom lists, vascular complications, CTA, conservative treatments and differentials recalled, marked. Calculator: eaglecalc. */
registerPage({
id: "eagle-syndrome",
title: "Eagle syndrome (elongated styloid process)",
subtitle: "StatPearls NBK430789 and reviews (via search summary): normal adult styloid about 2.5 cm, over 3 cm considered elongated (about 4% of people, most asymptomatic); thresholds vary by population; classic Eagle syndrome usually after pharyngeal trauma or tonsillectomy; vascular (stylocarotid) type from compression of internal or external carotid artery and sympathetic fibres by a deviated styloid; diagnosis — palpation of the styloid in the tonsillar fossa reproduces pain referred to ear, face or head; confirmed by lateral neck radiograph, Towne view or CT; an elongated styloid on imaging does not by itself confirm the diagnosis; partial or complete styloidectomy is treatment of choice (intraoral tonsillo-styloidectomy common); about 20% have persistent symptoms after surgery. Recalled: classic symptoms — unilateral throat pain, foreign-body sensation, pain on swallowing/turning head, referred ear pain; vascular — headache, neck pain on head turning, syncope, TIA/stroke, carotid dissection, Horner syndrome; CT with 3D reconstruction and CT angiography for vascular type; conservative — analgesics, NSAIDs, carbamazepine/gabapentin/amitriptyline, local steroid/anaesthetic injection; external (transcervical) approach for vascular type; differentials — glossopharyngeal neuralgia, TMJ disorder, tonsillitis, dental pain, carotidynia, oropharyngeal cancer.",
age: "Adults (usually 30–50 years)", specs: ["ent","neuro","surg"],
keywords: ["eagle syndrome","elongated styloid process","styloid pain","stylalgia","stylohyoid ligament calcification","throat pain after tonsillectomy","stylocarotid syndrome","foreign body sensation throat chronic","pain turning head throat"],
related: ["glossopharyngeal-neuralgia","tonsillopharyngitis","trigeminal-neuralgia","carotid-artery-stenosis","headache-adult","neck-lump-adult","tmj-disorders","neckpain-adult","transient-ischaemic-attack","toothache"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Long-standing one-sided throat pain or a "stuck bone" feeling, pain when swallowing or turning the head, and pain spreading to the ear — often after tonsillectomy — may be Eagle syndrome from an elongated styloid process (over about 3 cm); pressing in the tonsil bed reproduces the pain, CT confirms the length, and treatment ranges from neuropathic pain medicines and injections to styloidectomy; head-turning dizziness, fainting or stroke symptoms suggest the vascular type pressing on the carotid and need urgent vascular imaging.${r(1,2)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Throat, ear.</p></div>
<div><h4>Trigger</h4><p>Swallow, turn head.</p></div>
<div><h4>Sign</h4><p>Tonsil fossa tender.</p></div>
<div><h4>CT</h4><p>Styloid &gt; 3 cm.</p></div>
<div><h4>Vascular</h4><p>TIA, syncope.</p></div>
<div><h4>Treat</h4><p>Styloidectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chronic throat or ear pain with normal ENT examination should prompt palpation of the tonsil fossa and an X-ray/CT; ENT surgeons at JDWNRH can perform styloidectomy; vascular-type symptoms need CT angiography ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Elongated styloids are common on imaging, but only a minority (about 4–10%) cause symptoms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A long or angulated styloid process or calcified stylohyoid ligament irritates the glossopharyngeal nerve and pharyngeal tissues (classic) or compresses the carotid arteries and sympathetic plexus (vascular), especially with head movement.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The length defining "elongated" varies (2.5–3 cm) and imaging findings alone do not confirm the syndrome.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Classic: unilateral throat pain, foreign-body sensation, dysphagia, odynophagia, referred ear pain, pain on head rotation.</li><li>Vascular: headache, neck pain, dizziness or syncope with head turning, TIA/stroke, carotid dissection, Horner syndrome.</li><li>Palpable bony hardness in the tonsillar fossa reproducing pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Glossopharyngeal neuralgia", "Electric shock pains, trigger by swallowing, normal styloid"],["Temporomandibular disorder", "Jaw clicking, chewing pain"],["Chronic tonsillitis", "Tonsil changes, recurrent infection"],["Oropharyngeal cancer", "Mass, ulcer, weight loss, smoking"],["Carotidynia/dissection", "Carotid tenderness, imaging findings"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Tonsil fossa palpation; lignocaine infiltration test.</li><li>CT neck with 3D reconstruction (length, angulation); OPG/lateral neck film as screening.</li><li>CT angiography (vascular symptoms); endoscopy to exclude tumour.</li></ul>
` },

{ id: "staging", title: "Eagle tool", html: `
<p>Enter styloid length and findings: the tool suggests the type and next step.</p>
<div class="calc" data-calc="eaglecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative: ${dr("paracetamol")}, ${dr("ibuprofen")}, neuropathic agents (${dr("carbamazepine")}, ${dr("gabapentin")}, ${dr("amitriptyline")}); local anaesthetic/steroid injection.${r(1,2)}</li><li>Surgery: intraoral (tonsillo-styloidectomy) or external transcervical styloidectomy — external route preferred for vascular type.</li><li>Vascular type with TIA/dissection: urgent stroke/vascular team, antiplatelet therapy, surgery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Carbamazepine: check sodium and blood count; HLA-B*15:02 risk in some Asian populations — consider before use.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-tonsillectomy patients: classic type more common.</li><li>Older adults with stroke and head-turn symptoms: consider vascular type.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Throat pain for 2 years, normal scope", "Palpate tonsil fossa, CT styloid"],["Syncope on turning head, long styloid", "CTA, vascular surgery"],["Persistent pain after styloidectomy", "Neuropathic pain management, reassess"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Carotid dissection, stroke, persistent pain, surgical nerve injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ENT review after treatment; vascular follow-up for vascular type.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic unilateral throat/ear pain", [F.s("Exam, palpate tonsil fossa, endoscopy"), F.a, F.d("Styloid > 3 cm on CT + pain reproduced?"), F.b([["Yes", F.e("Medicines/injection → styloidectomy")], ["No", F.e("Other causes (neuralgia, TMJ, tumour)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing from X-ray alone", "Unnecessary surgery", "Correlate with symptoms/palpation"],["Missing vascular symptoms", "Stroke", "Ask about head-turn syncope/TIA"],["Labelling as psychogenic", "Untreated pain", "Consider Eagle syndrome"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Length considered elongated?", "More than about 3 cm.")}
${qa("Intern/MO", "Key bedside test?", "Palpation of the tonsillar fossa reproducing pain.")}
${qa("Specialist", "Two types?", "Classic and vascular (stylocarotid).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Eagle syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK430789/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Eagle syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9871118" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Length, types, palpation, imaging, surgery outcomes", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Symptoms, CTA, conservative options", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eaglecalc"]], "qc")}
` }
]
});
