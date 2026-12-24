/* Heterotopic ossification (HO) — NEW (batch N-323, 22 Dec 2026). Related: sci-rehab, spinal-injury-adult, joint-replacement-aftercare, burns-adult, headinjury-adult, vte-adult, skin-abscess-adult, fracture-rehab, elbow-injuries, pressure-ulcer. Sources (search summaries): HO after THA review (PMC6500709 — risk factors; indomethacin commonest; 7 Gy single dose; Brooker 4 grades); RT + indomethacin study (54 THA, 7 Gy + 75 mg indomethacin 15 days effective); RCT indomethacin 7 vs 14 days vs aspirin vs RT (PubMed 12964491 — 50 mg bd 7 days + mucoprotection); Galietta 2022 narrative review (evidence sparse; optimal RT unclear); AMSTAR-2 review of meta-analyses (PubMed 38936917). SCI/TBI/burns settings, presentation, investigations, physiotherapy, excision timing recalled, marked. Calculator: hocalc. */
registerPage({
id: "heterotopic-ossification",
title: "Heterotopic ossification (HO)",
subtitle: "Lamellar bone forming in soft tissues after hip arthroplasty, acetabular fracture surgery, spinal cord injury, traumatic brain injury, burns or blast injury (recalled settings). Recalled: Presentation: pain, swelling, warmth, fever, loss of joint range weeks after the insult; can mimic DVT or cellulitis; Raised ALP; ultrasound or bone scan early; X-ray positive after 3–6 weeks; Brooker classification (4 grades) after hip arthroplasty (via search summary); Prophylaxis (via search summary): Indomethacin is the commonest drug, e.g. 50 mg twice daily for 7 days with gastric protection; Single-dose radiotherapy 7 Gy (pre- or postoperative); The combination is effective, though RT dose and timing evidence is conflicting; Recalled: gentle range-of-motion physiotherapy; surgical excision once mature (often 6–12+ months; bone scan quiescent) for functional limitation, followed by prophylaxis against recurrence.",
age: "Adults (post-trauma/surgery)", specs: ["ortho","rehab"],
keywords: ["heterotopic ossification","hip arthroplasty heterotopic bone","spinal cord injury hip stiffness","traumatic brain injury joint ankylosis","Brooker classification","indomethacin prophylaxis","single dose radiotherapy 7 Gy","raised ALP joint swelling","mimics DVT cellulitis","bone scan early HO","excision mature heterotopic bone","burns elbow heterotopic"],
related: ["sci-rehab","spinal-injury-adult","joint-replacement-aftercare","burns-adult","headinjury-adult","vte-adult","skin-abscess-adult","fracture-rehab","elbow-injuries","pressure-ulcer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A warm, swollen, increasingly stiff hip, knee or elbow weeks after hip surgery, spinal cord or brain injury, or burns may be heterotopic ossification — exclude DVT and infection, confirm early with ultrasound or bone scan (X-ray later), maintain gentle range of motion, give indomethacin and/or single-dose radiotherapy prophylaxis to high-risk surgical patients, and excise mature bone only when function is limited.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Settings</h4><p>THA, SCI, TBI, burns.</p></div>
<div><h4>Mimics</h4><p>DVT, cellulitis.</p></div>
<div><h4>Early test</h4><p>US/bone scan.</p></div>
<div><h4>Prevent</h4><p>Indomethacin.</p></div>
<div><h4>Or</h4><p>RT 7 Gy.</p></div>
<div><h4>Excise</h4><p>When mature.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients with spinal cord or brain injury at JDWNRH rehab should have daily range of motion; indomethacin is inexpensive prophylaxis after high-risk hip surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common after high-risk surgery and neurological injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mesenchymal progenitors differentiate to bone under inflammatory/BMP signalling.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>RT vs NSAID; timing of excision.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, warmth, fever, reduced ROM, ankylosis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DVT, septic arthritis, cellulitis, fracture, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ALP, CRP, Doppler, US, bone scan, X-ray, CT for surgery.</li></ul>
` },

{ id: "staging", title: "HO tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="hocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevent, mobilise, excise selectively.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Indomethacin (or other NSAID, e.g. ${dr("ibuprofen")}); ${dr("omeprazole")} protection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD/GI bleed risk: RT instead of NSAID.</li><li>Fracture healing: NSAIDs may delay union.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SCI patient, swollen warm thigh", "Doppler first, then HO workup"],["Previous HO, revision THA", "Prophylaxis (RT ± NSAID)"],["Ankylosed elbow after burns", "Excision when mature + prophylaxis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ankylosis, pressure ulcers, nerve compression, poor function.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Rehab; X-ray for maturity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful stiff joint after surgery/injury", [F.s("Exclude DVT/infection"), F.a, F.d("HO on US/scan?"), F.b([["Yes", F.e("ROM, NSAID; excise when mature")], ["No", F.e("Other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing DVT", "PE risk", "Doppler"],["Immobilising joint", "Ankylosis", "Gentle ROM"],["Early excision", "Recurrence", "Wait for maturity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic settings?", "THA, SCI, TBI, burns.")}
${qa("Intern/MO", "Prophylactic drug?", "Indomethacin.")}
${qa("Specialist", "RT dose?", "Single 7 Gy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HO after THA review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6500709/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">HO prophylaxis RCT (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/12964491" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Prophylactic RT meta-analyses review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38936917/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prophylaxis", "<span class='warn'>Search summary</span>", "Reviews/RCT"],["SCI/TBI, excision", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hocalc"]], "qc")}
` }
]
});
