/* Oral submucous fibrosis (OSMF) — areca nut (doma, betel quid, gutkha) related scarring of the mouth; staging, treatment, cancer risk.
   NEW page (batch N-71, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Rao NR, Villa A, More CB, Jayasinghe RD, Kerr AR, Johnson NW. Oral submucous fibrosis: a contemporary
   narrative review with a proposed inter-professional approach for an early diagnosis and clinical management. J Otolaryngol Head Neck
   Surg 2020;49:3 (CC BY 4.0; full text via Europe PMC PMC6951010): chronic insidious scarring disease of mouth ± pharynx/upper oesophagus;
   millions affected in South and South-East Asia; main risk areca nut; high morbidity and malignant transformation; juxtaepithelial
   inflammation, fibroelastic change, epithelial atrophy → stiffness, trismus, inability to eat; reduced tongue movement, depapillation,
   blanching and leathery mucosa, shrunken uvula; ~2.5 million cases 1996; India prevalence 0.2–2.3% men, 1.2–4.6% women, ages 11–60;
   rise with gutkha sachets; areca nut used by 10–20% of world population; major aetiology — areca nut raw/baked and derivatives (gutkha,
   pan masala, mawa, betel quid, sweet supari); arecoline nitrosation → fibroblast proliferation, collagen synthesis; contributing —
   smokeless tobacco, iron/folate/B12 deficiency, chillies (capsaicin), copper, HLA genes, immune; features — burning, pain, ulceration,
   restricted opening, blanching, depapillation, loss of pigmentation; dysphonia, hearing impairment late; table of early/moderate/advanced
   features (early stomatitis, salivation, burning, blanching, vesicles, thin bands, pigmentation; moderate xerostomia, taste loss,
   reduced opening, cannot whistle/blow cheeks, thick bands, shrunken uvula; advanced restricted tongue, marble-white mucosa, pharyngeal/
   oesophageal involvement, nasal voice, hearing loss, weight loss, TMJ fibrous ankylosis); More 2012 staging S1 stomatitis/blanching,
   S2 bands in buccal mucosa and/or oropharynx, S3 bands also elsewhere, S4 with OPMD (S4a) or OSCC (S4b); functional M1 ≥ 35 mm,
   M2 25–35, M3 15–25, M4 < 15 mm; Passi 2017 and Arakeri 2018 (TFM) classifications; management varies widely; vitamins, iron, diet,
   green tea commonly advised without good evidence; studies (small) of lycopene, curcumin, micronutrients, spirulina, aloe vera,
   intralesional betamethasone, hyaluronidase with dexamethasone, colchicine, placental extract, isoxsuprine, pentoxifylline 400 mg TDS,
   ultrasound + physiotherapy; surgery (flaps, buccal fat pad, grafts, coronoidectomy, myotomy, stents) with no definite protocol; OPMD
   with higher transformation than other OPMDs — 7.6% over 17 years; 1.9–9% in shorter studies; higher with coexisting leukoplakia;
   OSMF-associated cancers conflicting reports on aggressiveness; prevention — public education, gutkha legislation (India bans since
   2013); late diagnosis common; comorbidities (tobacco, alcohol, malnutrition, metabolic, liver, CVD); inter-professional dentist–
   physician referral both ways.
   Merck Manual Professional — Overview of Head and Neck Tumors / Oral SCC (Schiff, Sept 2024): betel quid (paan) and oral cancer in Asia;
   biopsy suspicious lesions.
   Bhutan STG 2024 17.6 OSMF — autoimmunity, betel nut and quid, tobacco, spicy food, HPV; blanching, recurrent ulcer, burning with spicy
   food, xerostomia, poor hygiene, decreased soft palate mobility; vitamins A, C and iron; refer to dentist; quit habit; physiotherapy to
   improve mouth opening; regular screening; oral cancer risk. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "oral-submucous-fibrosis",
title: "Oral Submucous Fibrosis (OSMF) — Doma/Areca Nut Mouth Scarring",
subtitle: "Burning with spicy food, blanched marble-white cheeks and palate, tight fibrous bands and a mouth that opens less each year in an areca nut chewer — stop doma completely, stretch daily, and watch for cancer for life",
age: "Adolescents and adults", specs: ["dental", "ent", "onc"],
keywords: ["oral submucous fibrosis", "OSMF", "OSF", "areca nut", "betel nut", "doma", "paan", "gutkha", "pan masala", "supari", "restricted mouth opening", "trismus areca", "blanched oral mucosa", "fibrous bands cheek", "burning mouth spicy food", "potentially malignant disorder", "OPMD", "mouth opening exercises", "intralesional steroid hyaluronidase", "pentoxifylline OSMF"],
related: ["oral-cancer", "oral-growths", "oral-lesions", "burning-mouth-syndrome", "tmj-joint-disorders", "xerostomia", "anaemia-adult", "substance-use-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "2020",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Cause</h4><p>Areca nut in any form — doma/betel quid, gutkha, pan masala, supari; worse with tobacco, chillies, iron/B12 deficiency ${r(1)} ${r(2)}.</p></div>
<div><h4>Signs</h4><p>Burning with spicy food, blanched leathery mucosa, palpable bands, shrunken uvula, reduced opening ${r(1)}.</p></div>
<div><h4>Stage</h4><p>S1–S4 by bands/OPMD/cancer; M1 ≥ 35 mm … M4 &lt; 15 mm mouth opening ${r(1)}.</p></div>
<div><h4>Key</h4><p>Quit areca and tobacco; daily stretching; dentist; biopsy any white/red patch or ulcer — 2–9% become cancer ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Doma (areca nut with betel leaf and lime) is chewed widely in Bhutan, including by young people, so OSMF is a local disease. STG 17.6: blanching, recurrent ulcers, burning with spicy food, dry mouth, stiff soft palate; vitamins A and C and iron; refer to dentist; quit the habit; physiotherapy for mouth opening; regular screening ${r(2)}. Chillies (ema) are a suggested contributing factor ${r(1)}. Areca nut <b>without</b> tobacco still causes OSMF — "doma only" is not safe ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `<p>OSMF is a chronic, insidious scarring disease of the oral mucosa, sometimes extending to the pharynx and upper oesophagus. It is an oral potentially malignant disorder with one of the highest transformation rates. Prevalence in Indian studies ranges widely (0.1–30% by population); it affects ages 11–60 and both sexes ${r(1)}.</p>
${tbl(["Stage (More 2012)", "Clinical"], [
["S1", "Stomatitis and/or blanching " + r(1)],
["S2", "Palpable bands in buccal mucosa and/or oropharynx " + r(1)],
["S3", "Bands also in other parts of the mouth " + r(1)],
["S4a / S4b", "Any stage with leukoplakia/erythroplakia / with oral cancer " + r(1)]
])}
${tbl(["Functional", "Interincisal opening"], [["M1", "≥ 35 mm"], ["M2", "25–35 mm"], ["M3", "15–25 mm"], ["M4", "< 15 mm"]])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Arecoline and related alkaloids stimulate fibroblasts and collagen synthesis while reducing collagen breakdown; copper in areca nut up-regulates lysyl oxidase and collagen cross-linking. Juxta-epithelial inflammation is followed by fibrosis of the lamina propria and muscle, and epithelial atrophy — the thin epithelium is vulnerable to carcinogens ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Vitamins/iron", "STG recommends; review: commonly advised, no good-quality evidence of efficacy (correct genuine deficiency) " + r(2) + " " + r(1)],
["Medical treatments", "Many small trials (intralesional steroid ± hyaluronidase, pentoxifylline, lycopene, curcumin) — no agreed protocol " + r(1)],
["Surgery", "Many techniques; none standard " + r(1)],
["Cancer behaviour", "Reports conflict on whether OSMF-related cancers are more or less aggressive " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "Features"], [
["Early", "Burning, stomatitis, excess saliva, blanching, vesicles, thin bands, brown-black pigmentation " + r(1)],
["Moderate", "Dry mouth, taste loss, reduced opening, cannot whistle or blow cheeks, thick bands, shrunken/odd uvula, nasal voice, sunken cheeks " + r(1)],
["Advanced", "Marble-white rigid mucosa, restricted tongue, depapillation, pharyngeal/oesophageal involvement, dysphagia, hoarseness, hearing loss, weight loss, TMJ fibrous ankylosis " + r(1)]
])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Leukoplakia", "White patch, not band-like blanching; may coexist (S4a) " + P("oral-growths", "Oral growths")],
["Scleroderma", "Skin changes, Raynaud " + LB.exp("SCLERODERMA MOUTH")],
["TMJ ankylosis / trismus from infection", "Mucosa normal " + P("tmj-joint-disorders", "TMJ")],
["Anaemia glossitis", "Smooth tongue without bands " + P("anaemia-adult", "Anaemia")],
["Burning mouth syndrome", "Normal mucosa " + P("burning-mouth-syndrome", "Burning mouth")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Measure interincisal opening (mm) at every visit ${r(1)}.</li>
<li>Palpate bands; examine uvula, tongue movement, neck ${r(1)}.</li>
<li><b>Biopsy</b> any white/red patch, ulcer or growth ${r(1)} ${r(3)}.</li>
<li>CBC, ferritin, B12, folate — deficiencies contribute ${r(1)} ${LB.exp("OSMF LABS")}.</li>
<li>Screen for tobacco/alcohol-related comorbidity ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "OSMF staging (More 2012)", html: `<div class="calc" data-calc="osmfstage"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Stop areca nut in every form, and tobacco and alcohol</b> — the only measure that addresses the cause ${r(1)} ${r(2)}.</li>
<li>Avoid chillies and spicy food during symptoms ${r(1)} ${r(2)}.</li>
<li><b>Mouth-opening physiotherapy</b> daily (stretching, mouth-opening devices; heat/ultrasound in specialist care) ${r(1)} ${r(2)}.</li>
<li>Correct iron, folate, B12 deficiency; STG vitamins A, C and iron ${r(2)} ${r(1)}.</li>
<li>Dentist/oral medicine: intralesional steroid ± hyaluronidase; oral pentoxifylline, antioxidants (lycopene, curcumin) in trials ${r(1)}.</li>
<li>Advanced (M3–M4): surgical release with flap/graft, coronoidectomy, then long-term physiotherapy ${r(1)}.</li>
<li><b>Lifelong cancer surveillance</b>; dentist–physician joint care ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Evidence"], [
["Intralesional betamethasone or " + dr("dexamethasone") + " ± hyaluronidase", "Improved opening/burning in small studies " + r(1)],
["Pentoxifylline 400 mg three times daily", "Small RCT benefit over 7 months " + r(1)],
["Lycopene, curcumin, micronutrients, spirulina", "Small studies " + r(1)],
["Vitamin A, C, " + dr("ferrous") + " (STG)", "Supportive " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents:</b> sweetened areca (supari) — OSMF from age 11 ${r(1)}.</li>
<li><b>Women:</b> similar or higher prevalence in Indian studies ${r(1)}.</li>
<li><b>Pregnancy:</b> avoid areca; defer intralesional treatment ${LB.exp("OSMF PREGNANCY")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young doma chewer: burning with ema, white cheeks", "S1 — quit, avoid chillies, stretching, dentist " + r(1)],
["Opening 20 mm, white patch on cheek", "M3 + possible S4a — biopsy, oral surgeon " + r(1)],
["Patient says he chews doma without tobacco, so safe", "Areca alone causes OSMF and cancer " + r(1)],
["Cannot open enough for dental care or intubation", "Plan airway; surgical release " + r(1) + " " + LB.exp("OSMF AIRWAY")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Malignant transformation 1.9–9% (7.6% over 17 years); higher with leukoplakia ${r(1)}.</li>
<li>Progressive trismus → malnutrition, poor hygiene, difficult dental care ${r(1)}.</li>
<li>Hearing loss, nasal speech, dysphagia ${r(1)}.</li>
<li>No major improvement in prognosis for decades; most present late ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Measure opening and examine for patches every visit; regular oral screening ${r(1)} ${r(2)}.</li>
<li>Support for quitting at every contact ${P("substance-use-adult", "Tobacco and substance use")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Areca chewer with burning or stiff mouth", [F.s("Examine: blanching, bands, uvula, opening mm"), F.a, F.d("White/red patch, ulcer or lump?"), F.a, F.b([["Yes", F.s("Biopsy — S4")], ["No", F.s("Stage S1–S3, M1–M4")]]), F.a, F.s("Quit areca/tobacco; stretching; correct deficiency"), F.a, F.d("Opening < 25 mm or worsening?"), F.a, F.b([["Yes", F.s("Oral surgeon: injections / surgery")], ["No", F.s("Dentist follow-up")]]), F.a, F.e("Lifelong cancer surveillance")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as burning mouth or vitamin deficiency only", "Progression", "Ask about areca; feel for bands " + r(1)],
["Not measuring opening", "Progress unseen", "Record mm every visit " + r(1)],
["Missing a coexisting patch", "Late cancer", "Biopsy " + r(1)],
["Accepting 'doma only'", "Areca is the cause", "Advise complete cessation " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Main cause of OSMF?", "Areca nut chewing in any form.")}
${qa("Intern/MO", "Classic early symptom?", "Burning sensation with spicy food.")}
${qa("Registrar", "Functional stage with 20 mm opening?", "M3 (15–25 mm).")}
${qa("Specialist", "Reported malignant transformation rate?", "About 1.9–9% (7.6% over 17 years).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rao NR, Villa A, More CB, Jayasinghe RD, Kerr AR, Johnson NW. Oral submucous fibrosis: a contemporary narrative review with a proposed inter-professional approach for an early diagnosis and clinical management. J Otolaryngol Head Neck Surg. 2020;49:3. CC BY 4.0. <a href="https://europepmc.org/article/PMC/PMC6951010" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.6 Premalignant lesions (OSMF).</li>
<li id="ref-3">Merck Manual Professional. Oral Squamous Cell Carcinoma. Schiff BA. Sept 2024. <a href="https://www.merckmanuals.com/professional/oncology/tumors-of-the-head-and-neck/oral-squamous-cell-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Rao et al. 2020 review (full text)", "<span class='pass'>Read</span>", "CC BY"],
["Bhutan STG 17.6", "<span class='pass'>Read</span>", "OSMF"],
["Labs, pregnancy, airway", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
