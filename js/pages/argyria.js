/* Argyria (silver deposition) — NEW (batch N-406, 22 Dec 2026). Related: hyperpigmentation-approach, cyanosis-approach, nail-disorders, drug-eruptions, methaemoglobinaemia, wilson-haemochromatosis, adrenal-insufficiency, melasma, poisoning-adult, amiodarone-thyroid-dysfunction. Sources (search summaries): Clinical and forensic aspects of argyria subtypes (PMC8152497 — causes, colloidal vs metallic silver, biopsy, EDX, dermoscopy/RCM/OCT, systemic associations); Cleveland Clinic (chelation ineffective); PubMed 21595676 (Q-switched Nd:YAG, 7 sessions); PMC6692100, PMC4601443 (laser comparisons, limited follow-up); Medscape. Nail/scleral involvement, other sources, photoreduction, differential and camouflage recalled, marked. Calculator: argcalc. */
registerPage({
id: "argyria",
title: "Argyria (silver deposition)",
subtitle: "Reviews and case reports (via search summary): generalised argyria mostly from long-term ingestion of silver salts — colloidal silver solutions and silver nitrate; localised forms after skin contact with silver jewellery, acupuncture needles or topical silver; metallic/insoluble silver poorly absorbed, colloidal/ionic silver toxic; blue-grey pigmentation most marked in sun-exposed skin (forehead, nose, hands), sometimes whole skin slate blue-grey; diagnosis by skin biopsy — small round brown-black granules on routine staining, energy-dispersive X-ray spectroscopy to confirm silver; dermoscopy, confocal microscopy, OCT as aids; chelation ineffective, discolouration often permanent; Q-switched 1064-nm Nd:YAG (7 sessions normalised colour in one case) and picosecond 755-nm alexandrite lasers improve it; generalised argyria associated with renal impairment, thrombocytopenia and neurological symptoms. Recalled: also nails (azure lunulae), sclera, gums; silver-containing eye drops, nasal sprays, dental amalgam (amalgam tattoo — localised), occupational (silver miners, jewellers, photographic industry); light worsens colour (photoreduction of silver); differential — cyanosis, methaemoglobinaemia, amiodarone/minocycline pigmentation, chrysiasis (gold), haemochromatosis, Addison disease; management — stop exposure, strict sun protection, cosmetic camouflage, hydroquinone does not help.",
age: "Adults (supplement users, occupational exposure)", specs: ["derm","medicine"],
keywords: ["argyria","silver poisoning","blue grey skin","colloidal silver","blue skin","slate grey skin","silver nitrate pigmentation","azure lunulae","grey skin not cyanosis"],
related: ["hyperpigmentation-approach","cyanosis-approach","nail-disorders","drug-eruptions","methaemoglobinaemia","wilson-haemochromatosis","adrenal-insufficiency","melasma","poisoning-adult","amiodarone-thyroid-dysfunction"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Slowly developing slate blue-grey skin, worst on the face and hands, in a well person with normal oxygen saturation should prompt questions about colloidal silver supplements, silver nasal or eye drops, and occupational silver exposure; skin biopsy shows silver granules; the colour is usually permanent, so stop exposure, protect from sun, and refer for laser treatment if wanted — chelation does not work.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Blue-grey.</p></div>
<div><h4>Cause</h4><p>Colloidal silver.</p></div>
<div><h4>SpO₂</h4><p>Normal.</p></div>
<div><h4>Confirm</h4><p>Biopsy.</p></div>
<div><h4>Treat</h4><p>Stop, laser.</p></div>
<div><h4>Not</h4><p>Chelation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask about silver-containing traditional remedies, imported supplements and silversmith work in patients with grey-blue skin; check oxygen saturation to exclude cyanosis; biopsy and laser are available only at referral centres ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; most modern cases follow self-treatment with colloidal silver (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ingested silver binds proteins and deposits in the dermis around sweat glands and vessels; light reduces silver salts to dark metallic silver and stimulates melanin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Laser evidence is limited to case reports with short follow-up.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Gradual blue-grey/slate pigmentation, sun-exposed areas worst.</li><li>Blue lunulae, grey sclera or gums.</li><li>Localised: grey patch at earring, needle or amalgam site.</li><li>Usually asymptomatic.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Central cyanosis", "Low SpO₂, worse with exertion"],["Methaemoglobinaemia", "Saturation gap, chocolate blood"],["Drug pigmentation (amiodarone, minocycline)", "Drug history"],["Haemochromatosis", "Bronze skin, high ferritin"],["Addison disease", "Buccal pigment, hypotension, low cortisol"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pulse oximetry, ABG if doubt; blood/urine silver levels.</li><li>Skin biopsy with EDX; renal function, platelets.</li></ul>
` },

{ id: "staging", title: "Argyria tool", html: `
<p>Tick findings: the tool suggests likely cause and next steps.</p>
<div class="calc" data-calc="argcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop all silver exposure.${r(1,2)}</li><li>Sun protection; cosmetic camouflage.</li><li>Laser (Q-switched Nd:YAG, picosecond alexandrite) at dermatology centres.</li><li>Check kidneys, platelets and neurology in generalised cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Chelating agents and hydroquinone are ineffective.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children given colloidal silver by caregivers: counsel family.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Grey patient labelled cyanotic, SpO₂ 98%", "Ask about silver; biopsy"],["Patient wants chelation", "Explain it does not work; laser option"],["Grey patch at earlobe", "Localised argyria — remove jewellery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent discolouration, psychological distress; rarely renal or neurological effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dermatology as needed; renal function in generalised cases.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blue-grey skin", [F.s("Check SpO₂"), F.a, F.d("SpO₂ normal?"), F.b([["Yes", F.e("Silver/drug history → biopsy")], ["No", F.e("Cyanosis work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as cyanosis", "Needless tests/oxygen", "Pulse oximetry"],["Not asking about supplements", "Continued exposure", "Ask specifically"],["Offering chelation", "Ineffective", "Laser referral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause today?", "Colloidal silver ingestion.")}
${qa("Intern/MO", "Key bedside test to exclude cyanosis?", "Pulse oximetry.")}
${qa("Specialist", "Treatment with best evidence?", "Q-switched/picosecond laser.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Clinical and forensic aspects of argyria subtypes (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8152497/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Treatment of argyria with low-fluence Q-switched Nd:YAG laser (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21595676/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, biopsy, laser, chelation", "<span class='warn'>Search summary</span>", "Reviews/case reports"],["Nail signs, differential, camouflage", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "argcalc"]], "qc")}
` }
]
});
