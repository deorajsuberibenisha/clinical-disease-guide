/* Cholesterol embolisation syndrome (atheroembolism) — NEW (batch N-216, 22 Dec 2026). Related: contrast-associated-aki, aki-adult, pad-adult, aortic-aneurysm-dissection, retinal-artery-occlusion, vasculitis-adult, endocarditis-adult, renal-artery-stenosis, mesenteric-ischaemia, familial-hypercholesterolaemia. Sources (search summaries): CES reviews (Vasc Health Risk Manag 2019 Dovepress current perspectives PMC6626893; StatPearls NBK556091 and NBK482417; PubMed 20381857 atheroembolic renal disease; Medscape; PMC5485944; PubMed 21993354; case report and literature review after angioplasty PMC12439740): delayed AKI after angiography with livedo reticularis or blue toe allows clinical diagnosis; Hollenhorst plaques support; eosinophilia supports; biopsy of affected organ or retinal crystals confirms; skin biopsy sensitivity ~92%; kidney, muscle, GI biopsy show crystal ghosts; no specific lab test; supportive care and atherosclerosis management; statins for all; steroids possibly for progressive inflammatory forms; anticoagulation controversial and a recognised trigger; occurs after vascular surgery, catheterisation, anticoagulation; dialysis may be needed. Pathophysiology, organ features, differential, BP/aspirin, procedural prevention recalled, marked. Calculator: cescalc. */
registerPage({
id: "cholesterol-embolisation-syndrome",
title: "Cholesterol embolisation syndrome (atheroembolism)",
subtitle: "Cholesterol embolisation syndrome (CES) occurs when cholesterol crystals from ulcerated atherosclerotic plaques (usually aortic) shower into small arteries (100–200 µm). This causes mechanical occlusion and a foreign-body inflammatory reaction. Most cases follow an arterial procedure (coronary or peripheral angiography, PCI, TAVI, aortic surgery or EVAR) days to weeks later, or start of anticoagulation or thrombolysis; some are spontaneous. Typical patients are older men with diffuse atherosclerosis, smoking, hypertension, diabetes and AAA. Features: skin (livedo reticularis, blue or purple toes with palpable pulses, gangrene, ulcers); kidneys (subacute, stepwise, often progressive AKI over weeks, sometimes needing dialysis, with refractory hypertension); GI (ischaemia, bleeding, pancreatitis); CNS (TIA, stroke, confusion); and eyes (Hollenhorst plaques, retinal artery occlusion). Systemic features: fever, myalgia, weight loss. Labs: eosinophilia (transient, up to 80%), eosinophiluria, raised ESR/CRP and low complement. Diagnosis: clinical, from a delayed AKI after angiography plus livedo or blue toes, or Hollenhorst plaques. Confirm with biopsy (skin, kidney or muscle) showing biconvex needle-shaped \"ghost\" clefts. Differential: contrast-associated AKI (earlier onset, recovers in days), vasculitis, endocarditis, drug-induced interstitial nephritis. Management is supportive: no proven specific therapy. Give statins to all (plaque stabilisation), aspirin, control BP (ACEi/ARB), stop smoking, manage renal failure (dialysis), provide wound care and avoid amputation where possible, and avoid further vascular procedures where possible (radial access, embolic protection). Anticoagulation is controversial; stop it if not essential. Steroids may help inflammatory, progressive forms (low-quality evidence).",
age: "Older adults", specs: ["medicine","neph","cardio"],
keywords: ["cholesterol embolisation syndrome","cholesterol crystal embolism","atheroembolism","atheroembolic renal disease","blue toe syndrome","livedo reticularis after angiography","eosinophilia AKI angiography","Hollenhorst plaque","ghost clefts biopsy","AKI after catheterisation","trash foot","cholesterol emboli anticoagulation"],
related: ["contrast-associated-aki","aki-adult","pad-adult","aortic-aneurysm-dissection","retinal-artery-occlusion","vasculitis-adult","endocarditis-adult","renal-artery-stenosis","mesenteric-ischaemia","familial-hypercholesterolaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Delayed AKI after angiography + livedo/blue toes (or Hollenhorst plaques) = clinical diagnosis; eosinophilia supports; skin biopsy ~92% sensitive; supportive care, statins for all; anticoagulation controversial (also a trigger); steroids for progressive inflammatory forms.${r(1,2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Angiography.</p></div>
<div><h4>Skin</h4><p>Livedo, blue toes.</p></div>
<div><h4>Kidney</h4><p>Delayed AKI.</p></div>
<div><h4>Lab</h4><p>Eosinophilia.</p></div>
<div><h4>Confirm</h4><p>Biopsy clefts.</p></div>
<div><h4>Treat</h4><p>Statin, support.</p></div>
</div>
${box("bt", "Bhutan note", `<p>With growing angiography at JDWNRH, review creatinine and feet 1–4 weeks after procedures in older smokers; distinguish CES from contrast AKI by its later onset and skin signs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; renal outcomes often poor ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Crystal emboli → inflammation, intimal proliferation, occlusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of steroids and anticoagulation.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Livedo, blue toes with pulses, AKI, hypertension, abdominal pain, visual loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Contrast AKI, vasculitis, endocarditis, AIN, thromboembolism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Creatinine trend, FBC (eosinophils), ESR/CRP, complement, urine eosinophils.</li><li>Fundoscopy; skin/renal biopsy.${r(1)}</li></ul>
` },

{ id: "staging", title: "CES tool", html: `
<p>Tick features: the tool estimates likelihood and plan.</p>
<div class="calc" data-calc="cescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; statin for all.${r(1)}</li><li>Aspirin, BP control, smoking cessation.</li><li>Stop non-essential anticoagulation.${r(3)}</li><li>Dialysis if needed; wound care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("atorvastatin")}; ${dr("aspirin")}; ${dr("prednisolone")} (selected); ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD: high dialysis risk.</li><li>Post-TAVI/EVAR: emboli common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Creatinine rising 3 weeks after PCI, livedo", "CES — statin, stop extra anticoagulant"],["Blue toes, normal pulses after warfarin start", "Consider CES; review anticoagulant"],["Need further angiography", "Radial access, minimise manipulation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ESKD, amputation, bowel ischaemia, stroke, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Renal function, wound healing, cardiovascular prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Delayed AKI after vascular procedure", [F.s("Skin, eyes, eosinophils"), F.a, F.d("Livedo/blue toes/Hollenhorst?"), F.b([["Yes", F.e("CES — supportive, statin")], ["No", F.e("Other AKI causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it contrast AKI", "Missed CES", "Note timing (weeks)"],["Amputating early", "Many toes recover", "Conservative wound care"],["Escalating anticoagulation", "More emboli", "Review indication"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic skin sign?", "Livedo reticularis / blue toes with pulses.")}
${qa("Intern/MO", "Supportive lab finding?", "Eosinophilia.")}
${qa("Specialist", "Biopsy finding?", "Biconvex cholesterol clefts.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cholesterol embolization syndrome: current perspectives (Vasc Health Risk Manag 2019) (via search summary). <a href="https://www.dovepress.com/cholesterol-embolization-syndrome-current-perspectives-peer-reviewed-fulltext-article-VHRM" target="_blank" rel="noopener">Dovepress</a></li>
<li id="ref-2">StatPearls. Cholesterol embolism (NBK556091) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK556091/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">Cholesterol emboli after angioplasty: case and review (PMC12439740) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12439740/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, biopsy, statins, steroids/anticoagulation", "<span class='warn'>Search summary</span>", "Reviews"],["Organ features, differential", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cescalc"]], "qc")}
` }
]
});
