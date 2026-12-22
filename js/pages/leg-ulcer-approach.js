/* Chronic leg ulcer — approach (venous, arterial, neuropathic and others) — NEW (batch N-164, 22 Dec 2026). Related: varicose-veins-adult, stasis-dermatitis, pad-adult, diabeticfoot-adult, pressure-ulcer, pyoderma-gangrenosum, leprosy, cutaneous-leishmaniasis, skin-cancer, ssti-adult, wounds, sickle-cell-disease. Sources (search summaries): NICE DG52/HTG677 (2025): ABPI as part of clinical assessment detects PAD, in whom compression is unsafe; automated ABPI devices not routinely recommended; diabetes, RA, vasculitis, atherosclerosis and advanced CKD cause calcified arteries and falsely normal ABPI. NHS Scotland venous leg ulcer SOP: compression safe with no arterial signs and ABPI 0.8–1.3. Manchester NHS pathway: full compression 0.8–1.3, reduced 0.6–&lt; 0.8 after specialist discussion, vascular referral &lt; 0.6 or &gt; 1.3. RSM leg ulcer guidance: ABPI at first presentation. Ulcer feature table, biopsy at 12 weeks/atypical, 40 mmHg compression recalled, marked. Calculator: abpicalc. */
registerPage({
id: "leg-ulcer-approach",
title: "Chronic leg ulcer — approach (venous, arterial, neuropathic and others)",
subtitle: "A leg ulcer that has not healed in 2 weeks needs a diagnosis, not just dressings. Most are venous, but arterial, diabetic-neuropathic, pressure, infective (including leprosy and cutaneous leishmaniasis), vasculitic and malignant ulcers occur. Measure the ankle–brachial pressure index before any compression. Compression heals venous ulcers, but it can cost a leg with arterial disease.",
age: "Adults", specs: ["surg","derm","medicine"],
keywords: ["leg ulcer","chronic leg ulcer","venous ulcer","venous leg ulcer","arterial ulcer","ischaemic ulcer","neuropathic ulcer","ABPI","ankle brachial pressure index","compression bandage","non-healing ulcer leg","Marjolin ulcer"],
related: ["varicose-veins-adult","stasis-dermatitis","pad-adult","diabeticfoot-adult","pressure-ulcer","pyoderma-gangrenosum","leprosy","cutaneous-leishmaniasis","skin-cancer","ssti-adult","wounds","sickle-cell-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ABPI at first assessment;${r(1,4)} compression only with ABPI 0.8–1.3 and no arterial signs;${r(2,3)} beware falsely normal ABPI in diabetes and CKD.${r(1)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Venous (gaiter area).</p></div>
<div><h4>Must do</h4><p>ABPI.</p></div>
<div><h4>Compress</h4><p>ABPI 0.8–1.3.</p></div>
<div><h4>Refer</h4><p>&lt; 0.6 or &gt; 1.3.</p></div>
<div><h4>Biopsy</h4><p>Atypical / not healing.</p></div>
<div><h4>Bhutan</h4><p>Think leprosy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A handheld Doppler for ABPI is available in some hospitals; where none is available, check pulses carefully and refer before compression if pulses are weak ${LB.loc()}. Painless ulcers on numb feet should prompt a leprosy check (thickened nerves, patches) ${LB.loc()}. Elastic crepe bandages do not give therapeutic compression ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Venous disease causes most chronic leg ulcers; mixed arterial–venous disease is common in older adults ${LB.exp()}. Ulcers recur often after healing.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Venous: valve failure → venous hypertension → oedema, lipodermatosclerosis, ulcer. Arterial: reduced perfusion → ischaemic necrosis. Neuropathic: loss of protective sensation + pressure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Compression thresholds differ: ABPI &gt; 0.8 (Scotland, Manchester) vs &gt; 0.9 (RSM); referral cut-off 0.5–0.6.${r(2,3,4)}</p>
` },

{ id: "presentation", title: "Presentation by type", html: `
${tbl(["Feature", "Venous", "Arterial", "Neuropathic"], [["Site", "Gaiter area, medial malleolus", "Toes, heel, shin, pressure points", "Plantar, under metatarsal heads"],["Edge/base", "Shallow, sloping, granulating, exudate", "Punched out, pale/necrotic base", "Callus rim, deep"],["Pain", "Aching, better elevated", "Severe, worse elevated, night pain", "Painless"],["Skin", "Oedema, haemosiderin, eczema, varicose veins", "Cold, hairless, absent pulses", "Dry, numb, deformity"]])}
` },

{ id: "ddx", title: "Differential (others)", html: `
<p>Pressure, pyoderma gangrenosum, vasculitis, sickle cell, infection (leprosy, leishmaniasis, mycobacterial, Buruli), squamous/basal cell carcinoma (Marjolin ulcer), trauma, factitious.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABPI (Doppler) for all; toe pressures/duplex if calcified (diabetes, CKD).${r(1)}</li><li>Glucose/HbA1c, FBC, renal function; swab only if clinically infected.</li><li>Biopsy if atypical or not healing after 12 weeks of correct treatment ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "ABPI calculator", html: `
<p>Enter arm and ankle systolic pressures: the tool computes ABPI and advises on compression.</p>
<div class="calc" data-calc="abpicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Venous: graduated multilayer compression (~40 mmHg at ankle) if ABPI 0.8–1.3; leg elevation, exercise; simple non-adherent dressings; treat eczema; refer for venous intervention ${LB.exp()}.${r(2,3)}</li><li>Arterial: no compression; urgent vascular referral, especially with rest pain or gangrene.${r(3)}</li><li>Neuropathic: off-loading, debridement, diabetes control (see diabetic foot).</li><li>Infection (spreading cellulitis): systemic antibiotics; avoid long-term topical antibiotics.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("pentoxifylline")} may aid venous healing alongside compression; ${dr("aspirin_acs")}/statin for PAD per vascular plan; ${dr("cloxacillin")} for cellulitis; analgesia ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: ABPI unreliable; neuropathic and ischaemic components; urgent foot team.</li><li>Sickle cell: malleolar ulcers in young adults.</li><li>Elderly, immobile: mixed disease, pressure, malnutrition.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Gaiter ulcer, ABPI 1.0", "Full compression"],["ABPI 0.65, mixed ulcer", "Reduced compression only after specialist advice"],["ABPI 1.5 in diabetic", "Calcified — toe pressures, vascular review"],["Heaped edge, 1-year ulcer", "Biopsy for SCC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, osteomyelitis, malignant change, recurrence, amputation (arterial), pain and isolation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Measure ulcer size every 2–4 weeks; re-check ABPI every 3–6 months; lifelong hosiery after venous ulcer heals.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leg ulcer &gt; 2 weeks", [F.s("History, examine, pulses, ABPI"), F.a, F.d("ABPI 0.8–1.3, no arterial signs?"), F.b([["Yes", F.e("Venous: compression, elevation, follow-up")], ["No", F.e("&lt; 0.8 or &gt; 1.3: no full compression; vascular referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Compression without ABPI", "Ischaemia, amputation", "Doppler first"],["Repeated swabs and antibiotics", "Resistance", "Treat only clinical infection"],["Never biopsying", "Missed cancer", "Biopsy atypical/non-healing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type of chronic leg ulcer?", "Venous.")}
${qa("Intern/MO", "ABPI range for full compression?", "0.8–1.3.")}
${qa("Specialist", "Why may ABPI be falsely normal?", "Arterial calcification (diabetes, CKD).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE DG52/HTG677. Automated ABPI devices for leg ulcers (via search summary). <a href="https://www.nice.org.uk/guidance/HTG677/chapter/1-Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NHS Scotland Right Decisions. Venous leg ulcer clinic SOP (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/shared-content/cfsd/vascular-surgery/venous-leg-ulcer/venous-leg-ulcer-clinic-standard-operating-procedure-for-assessment-of-venous-leg-ulcers/" target="_blank" rel="noopener">NHS Scotland</a></li>
<li id="ref-3">Manchester University NHS FT. Leg ulcer care pathway (NICE resource) (via search summary). <a href="https://nice.org.uk/guidance/mtg42/resources/manchester-university-nhs-foundation-trust-leg-ulcer-care-pathway-pdf-6718514511" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-4">Royal Society of Medicine. Management of patients with leg ulcers (via search summary). <a href="https://www.Rsm.Ac.Uk/media/5472579/management-of-patients-with-leg-ulcers.pdf" target="_blank" rel="noopener">RSM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ABPI thresholds, calcification", "<span class='warn'>Search summary</span>", "NICE/NHS"],["Feature table, compression pressure, biopsy timing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "abpicalc"]], "qc")}
` }
]
});
