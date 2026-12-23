/* Ischaemic optic neuropathy (NAION and arteritic AION) — NEW (batch N-177, 22 Dec 2026). Related: pmr-gca-adult, sudden-vision-loss, optic-neuritis, retinal-artery-occlusion, osa-adult, htn-adult, dm-adult, lipids-adult, low-vision. Sources (search summaries): AAO EyeNet "NAION diagnosis and management"; AAO Ophthalmic Pearls Aug 2022; EyeRounds case 276 (AAION vs NAION); StatPearls NBK560577/NBK559045; reviews (PMC3987237, PMC5628702, PMC7945997); JAMA Ophthalmol 2024: NAION a clinical diagnosis (age, vasculopathic risk, field pattern, disc swelling) — typical cases need no further testing; NAION visual loss usually less severe, NLP suggests AAION; GCA symptoms (proximal weakness, headache, scalp tenderness, jaw claudication) but 21% occult; exclude GCA first; immediate IV methylprednisolone for suspected GCA; no acute NAION intervention proven to protect fellow eye; steroids used variably. Disc-at-risk cup:disc &lt; 0.2, fellow eye risk ~15% at 5 years, PDE5 inhibitors/amiodarone/semaglutide association, chalky white disc in AAION, IONDT, perioperative PION recalled, marked. Calculator: aioncheck. */
registerPage({
id: "ischaemic-optic-neuropathy",
title: "Ischaemic optic neuropathy (NAION and arteritic AION)",
subtitle: "Anterior ischaemic optic neuropathy causes sudden, painless loss of vision in one eye, with a swollen optic disc and an altitudinal field defect. Non-arteritic AION (NAION) affects people over 50 with vascular risk factors, a small crowded \"disc at risk\" and OSA. Arteritic AION from giant cell arteritis is an emergency, because the other eye can be lost within days. In anyone over 50, check ESR, CRP and platelets and ask about headache, jaw claudication and scalp tenderness. Give high-dose steroids immediately if GCA is suspected. No treatment has been proven for NAION.",
age: "Adults over 50", specs: ["eye","neuro","emerg"],
keywords: ["ischaemic optic neuropathy","anterior ischaemic optic neuropathy","NAION","AION","arteritic AION","giant cell arteritis vision loss","disc at risk","altitudinal field defect","posterior ischaemic optic neuropathy","perioperative vision loss","optic disc swelling sudden"],
related: ["pmr-gca-adult","sudden-vision-loss","optic-neuritis","retinal-artery-occlusion","osa-adult","htn-adult","dm-adult","lipids-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exclude GCA first;${r(1,2)} suspected GCA → immediate high-dose steroids;${r(3)} no proven acute treatment for NAION.${r(4)}</p>
<div class="glance">
<div><h4>Onset</h4><p>Sudden, painless.</p></div>
<div><h4>Disc</h4><p>Swollen.</p></div>
<div><h4>Field</h4><p>Altitudinal.</p></div>
<div><h4>GCA</h4><p>ESR, CRP, plt.</p></div>
<div><h4>Steroids</h4><p>If GCA.</p></div>
<div><h4>NAION</h4><p>Risk factors.</p></div>
</div>
${box("bt", "Bhutan note", `<p>If GCA is suspected, start prednisolone (or IV methylprednisolone if vision lost) before temporal artery biopsy or referral — do not wait ${LB.loc()}. ESR and CRP are available at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>NAION is the commonest acute optic neuropathy over 50; AAION accounts for ~5–10% of AION but is far more severe ${LB.exp()}.</p>
` },

{ id: "patho", title: "NAION vs arteritic AION", html: `
${tbl(["Feature", "NAION", "Arteritic (GCA)"], [["Age", "&gt; 50 (mean ~60)", "&gt; 70 typical"],["Symptoms", "Painless, often on waking", "Headache, jaw claudication, scalp tenderness, PMR, amaurosis fugax"],["Vision", "Mild–moderate loss", "Severe, may be NLP"],["Disc", "Hyperaemic swelling; small cup in fellow eye", "Chalky white (pallid) swelling"],["Bloods", "Normal", "High ESR/CRP, thrombocytosis"],["Fellow eye", "~15% over years", "High risk within days without steroids"]])}
<p>${r(1,2)}${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroids for NAION are used by some clinicians without proven benefit.${r(4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Monocular visual loss, inferior or superior altitudinal defect, RAPD, disc swelling with flame haemorrhages; later sectoral pallor.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Optic neuritis (younger, painful), central retinal artery occlusion, compressive lesion, papilloedema (bilateral), Leber hereditary optic neuropathy, infiltrative.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ESR, CRP, platelets urgently in all over 50.${r(1)}</li><li>Temporal artery biopsy or ultrasound (halo sign) if GCA suspected (do not delay steroids).</li><li>BP, glucose, lipids; consider sleep study (OSA).</li><li>MRI if atypical (pain, progression, young, bilateral).</li></ul>
` },

{ id: "staging", title: "AION tool", html: `
<p>Enter values and tick features: the tool estimates GCA risk.</p>
<div class="calc" data-calc="aioncheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Suspected GCA: IV methylprednisolone (e.g. 500–1000 mg/day × 3) if visual loss, then oral prednisolone 1 mg/kg; urgent rheumatology/ophthalmology.${r(3)}</li><li>NAION: control vascular risk factors, treat OSA, review drugs (PDE5 inhibitors, amiodarone), avoid nocturnal hypotension (evening antihypertensive dosing) ${LB.exp()}.</li><li>Low-vision support.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("aspirin")} (vascular risk); ${dr("atorvastatin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Perioperative (spine, cardiac surgery): posterior ION — hypotension, anaemia, prone position.</li><li>Patients on PDE5 inhibitors: counsel to stop after NAION.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["75-year-old, sudden vision loss, jaw pain, ESR 90", "IV methylprednisolone now; biopsy within 2 weeks"],["58-year-old diabetic, painless inferior field loss on waking", "NAION — ESR/CRP to exclude GCA; risk factors"],["Pain on eye movement, age 30", "Optic neuritis, not AION"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent visual loss, bilateral blindness (GCA), steroid adverse effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Visual fields; GCA steroid taper under rheumatology; NAION vascular risk review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden painless monocular loss + disc swelling", [F.s("Age &gt; 50? ESR, CRP, platelets; GCA symptoms"), F.a, F.d("GCA suspected?"), F.b([["Yes", F.e("High-dose steroids immediately; biopsy/US")], ["No", F.e("NAION — risk factors, OSA, drugs")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for biopsy before steroids", "Fellow eye blindness", "Treat first"],["Normal ESR excludes GCA", "Missed (CRP better)", "Check CRP + platelets"],["Ignoring OSA", "Fellow eye risk", "Ask about snoring"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical field defect?", "Altitudinal.")}
${qa("Intern/MO", "Urgent blood tests over 50?", "ESR, CRP, platelets.")}
${qa("Specialist", "Disc appearance in arteritic AION?", "Chalky white (pallid) swelling.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAO EyeNet. NAION diagnosis and management (via search summary). <a href="https://aao.org/eyenet/article/naion-diagnosis-and-management" target="_blank" rel="noopener">AAO</a></li>
<li id="ref-2">EyeRounds. AAION vs NAION case 276 (via search summary). <a href="https://webeye.ophth.uiowa.edu/eyeforum/cases/276-AAION-NAION.htm" target="_blank" rel="noopener">EyeRounds</a></li>
<li id="ref-3">Ischaemic optic neuropathy review (PMC7945997) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7945997" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">JAMA Ophthalmology 2024: NAION fellow-eye involvement (via search summary). <a href="https://jamanetwork.com/journals/jamaophthalmology/fullarticle/2824479" target="_blank" rel="noopener">JAMA Ophthalmol</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Clinical diagnosis, GCA exclusion, steroids, NAION evidence", "<span class='warn'>Search summary</span>", "AAO/PMC/JAMA"],["Comparison table details, drug associations", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aioncheck"]], "qc")}
` }
]
});
