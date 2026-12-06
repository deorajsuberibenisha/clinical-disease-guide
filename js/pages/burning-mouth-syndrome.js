/* Burning mouth syndrome — adults, mainly postmenopausal women.
   NEW page (batch N-67, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Burning Mouth Syndrome (Hennessy; Full Review Apr 2026): chronic burning
   intraoral pain, usually tongue, no identified cause, no physical signs or specific tests, treatment symptomatic and often difficult;
   prevalence 1.7% general population, 7.7% of dental referrals (meta-analysis); higher postmenopausal women; rare before 30;
   neuropathic (central and peripheral pain and taste nerves), may be multifactorial; criteria — daily oral pain > 2 h/day for > 3 months,
   burning and superficial, normal mucosa, not better explained by another diagnosis (2-h criterion omitted by some); older primary/
   idiopathic terminology; type 1/2/3 by 24-h fluctuation; possible secondary causes — B12, folate, iron, zinc deficiency, anaemia,
   diabetes, menopause, thyroid disease, candida, allergy (foods, dental products), xerostomia/salivary dysfunction, medicines,
   parafunction (tongue thrusting, clenching, bruxism); burning, tingling or numbness of tongue (tip and anterior two-thirds), palate,
   lips, often bilateral, multiple foci; constant or rising through day; relieved by eating/drinking; subjective dryness, dysgeusia;
   anxiety, depression; months to years; may resolve spontaneously or when secondary cause treated; diagnosis of exclusion — salivary
   flow, blood tests, head and neck imaging, biopsy; treatment — multidisciplinary; CBT; tricyclics, alpha-lipoic acid, clonazepam,
   topical capsaicin, gabapentin; low-level laser; cold drinks, ice chips, sugarless gum; avoid tobacco, spicy/acidic foods, alcohol
   (drinks and mouthwash).
   NIDCR (NIH) — Burning Mouth Syndrome (last reviewed Aug 2026): burning, scalding, tingling; tip, sides and top of tongue, palate, lips;
   low on waking, increases through day; nerve damage of pain and taste nerves; more common in women after menopause; other causes —
   dry mouth (medicines, Sjögren, radiation), yeast infection, tongue hyperactivity, allergy to dental products/materials (usually
   metals) or foods, anxiety/depression/stress, acid reflux, diabetes or thyroid, blood-pressure medicines, low vitamin B or iron;
   metallic taste; tests — blood tests, oral swabs, allergy tests, salivary flow, imaging; referral oral medicine/oral surgery/oral
   pathology/ENT; medicines for anxiety, depression and neurologic disorders calm overactive nerves; switch causative medicine; manage
   tongue habits; avoid tobacco, hot spicy food, alcohol, alcohol mouthwash, citrus.
   Bhutan STG 2024: no burning mouth section (chapter 17 grep 6 Dec 2026). NEML 2025: clonazepam 0.5 mg, amitriptyline, gabapentin,
   nystatin, fluconazole, vitamin B complex, folic acid listed; capsaicin, alpha-lipoic acid not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "burning-mouth-syndrome",
title: "Burning Mouth Syndrome",
subtitle: "Daily burning of the tongue for over 3 months with a normal-looking mouth — exclude deficiency, candida, dry mouth, diabetes, thyroid, reflux and drugs; then treat as nerve pain",
age: "Adult", specs: ["dental", "medicine", "neuro", "psych"],
keywords: ["burning mouth syndrome", "BMS", "glossodynia", "glossopyrosis", "stomatodynia", "oral dysaesthesia", "burning tongue", "scalding mouth", "tingling tongue", "metallic taste", "dysgeusia", "postmenopausal mouth pain", "clonazepam topical", "alpha-lipoic acid", "neuropathic oral pain"],
related: ["xerostomia", "oral-lesions", "anaemia-adult", "menopause-adult", "dm-adult", "depression-adult", "anxiety-adult", "gerd-adult", "sjogren-syndrome", "trigeminal-neuralgia"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Definition</h4><p>Burning, superficial oral pain daily, more than 2 hours a day, for more than 3 months, with <b>normal oral mucosa</b> and no better explanation ${r(1)}.</p></div>
<div><h4>Who</h4><p>About 1.7% of people, 7.7% of dental referrals; mostly postmenopausal women; rare under 30 ${r(1)} ${r(2)}.</p></div>
<div><h4>Exclude</h4><p>B12, folate, iron, zinc deficiency; anaemia; diabetes; thyroid; candida; dry mouth; allergy to foods or dental metals; reflux; medicines; tongue habits ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Correct any cause; then CBT, clonazepam, tricyclic, gabapentin, alpha-lipoic acid, topical capsaicin, low-level laser; cold drinks, ice chips; avoid irritants ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section ${LB.loc()}. NEML 2025 lists clonazepam 0.5 mg, ${dr("amitriptyline")}, ${dr("gabapentin")}, ${dr("nystatin")}, ${dr("fluconazole")}, vitamin B complex and ${dr("folic_acid")} ${r(3)}. A full blood count, glucose and thyroid test plus a trial of antifungal if candida is suspected can be done at district level before referral to the dental surgeon or ENT ${r(1)} ${LB.loc()}. Betel-quid chewers with burning on spicy food may have oral submucous fibrosis instead — look for blanching and reduced mouth opening ${P("oral-lesions", "Oral lesions")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Nature", "Chronic neuropathic pain involving central and peripheral pain and taste nerves; may be multifactorial " + r(1) + " " + r(2)],
["Primary vs secondary", "Primary: no cause found. Secondary: a cause (deficiency, candida, drugs, etc.) is found and treated — may cure it " + r(1)],
["Types by daily pattern", "Classified by fluctuation over 24 h (types 1, 2, 3); often low on waking and worse by evening " + r(1) + " " + r(2) + " " + LB.exp("BMS TYPE 1-3 DEFINITIONS")],
["Course", "Months to years; may resolve spontaneously " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Considered a neuropathic pain disorder affecting the nerves of oral pain and taste, both peripherally and centrally ${r(1)} ${r(2)}. The link with menopause suggests hormonal influence ${r(1)}. Taste disturbance (dysgeusia, metallic taste) and subjective dryness often accompany the pain even when measured saliva flow is normal ${r(1)} ${r(2)}. Anxiety and depression are common and can both result from and amplify the pain ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["> 2 hours per day criterion", "Used by some definitions, omitted by others as unreliable " + r(1)],
["Terminology", "Primary/idiopathic vs secondary; type 1–3 by daily fluctuation — definitions still evolving " + r(1)],
["Drug therapy", "Limited evidence for all; no first-line agent defined " + r(1)],
["Dental metal allergy", "NIDCR lists allergy to dental materials (usually metals) as a cause; Merck lists allergy to dental products " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Burning, scalding, tingling or numbness — tip and front two-thirds of tongue most often; palate, lips; usually both sides, sometimes several spots ${r(1)} ${r(2)}.</li>
<li>Constant, or low on waking and rising through the day ${r(1)} ${r(2)}.</li>
<li><b>Relieved by eating or drinking</b> ${r(1)} ${r(2)}.</li>
<li>Subjective dry mouth; altered or metallic taste ${r(1)} ${r(2)}.</li>
<li>Anxiety, depression, social withdrawal ${r(1)}.</li>
<li><b>Mouth looks normal</b> — any visible lesion means another diagnosis ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis (secondary causes)", html: `
${tbl(["Cause", "Clue / test"], [
["B12, folate, iron or zinc deficiency; anaemia", "Smooth red tongue, angular cheilitis; FBC, ferritin, B12, folate " + r(1) + " " + P("anaemia-adult", "Anaemia")],
["Oral candidiasis", "Red atrophic or white patches; swab; antifungal trial " + r(1) + " " + r(2)],
["Xerostomia", "Low measured flow; drugs, Sjögren, radiotherapy " + r(1) + " " + P("xerostomia", "Dry mouth")],
["Diabetes, thyroid disease, menopause", "Glucose/HbA1c, TSH " + r(1) + " " + P("dm-adult", "Diabetes")],
["Allergy — foods, toothpaste, dental metals", "Patch testing; trial removal " + r(1) + " " + r(2)],
["Medicines (e.g. antihypertensives)", "Temporal link " + r(1) + " " + r(2) + " " + LB.exp("ACE INHIBITOR BURNING MOUTH")],
["Acid reflux", "Heartburn " + r(2) + " " + P("gerd-adult", "GERD")],
["Parafunction — tongue thrusting, clenching, bruxism", "Scalloped tongue, worn teeth " + r(1)],
["Lichen planus, geographic tongue, OSMF", "Visible mucosal change — not BMS " + P("lichen-planus", "Lichen planus")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Thorough oral examination (normal mucosa needed for the diagnosis) ${r(1)}.</li>
<li>Blood tests: full blood count, iron/ferritin, B12, folate, zinc, glucose/HbA1c, thyroid function ${r(1)} ${r(2)} ${LB.exp("BMS BLOOD PANEL EXACT")}.</li>
<li>Oral swab for candida ${r(2)}.</li>
<li>Salivary flow measurement ${r(1)} ${r(2)}.</li>
<li>Allergy (patch) tests if dental material or product allergy suspected ${r(2)}.</li>
<li>Head and neck imaging and biopsy in selected cases ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Burning mouth criteria and work-up", html: `<div class="calc" data-calc="bmscheck"></div>` },

{ id: "manage", title: "Management", html: `
<h4>1. Treat secondary causes</h4>
<ul><li>Correct deficiencies, treat candida, change causative medicines, manage reflux, diabetes, thyroid; remove allergenic products; manage tongue habits — secondary BMS may be cured ${r(1)} ${r(2)}.</li></ul>
<h4>2. Self-care</h4>
<ul>
<li>Cold drinks, ice chips, sugarless gum ${r(1)} ${r(2)}.</li>
<li>Avoid tobacco, spicy or acidic foods (citrus), alcohol and alcohol-containing mouthwash ${r(1)} ${r(2)}.</li>
</ul>
<h4>3. Psychological</h4>
<ul><li>Cognitive behavioural therapy; address anxiety and depression ${r(1)} ${P("depression-adult", "Depression")}.</li></ul>
<h4>4. Medicines (limited evidence)</h4>
<ul>
<li>Clonazepam — topical (dissolved in the mouth) or systemic ${r(1)} ${LB.exp("CLONAZEPAM BMS DOSE AND ROUTE")}.</li>
<li>Tricyclic antidepressant, e.g. ${dr("amitriptyline")} ${r(1)} ${LB.exp("AMITRIPTYLINE BMS DOSE")}.</li>
<li>${dr("gabapentin")} ${r(1)}.</li>
<li>Alpha-lipoic acid; topical capsaicin ${r(1)}.</li>
</ul>
<h4>5. Other</h4>
<ul><li>Low-level laser therapy; multidisciplinary care with oral medicine, ENT, pain service ${r(1)} ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Clonazepam 0.5 mg (NEML)", "Neuropathic oral pain " + r(1) + " " + r(3)],
[dr("amitriptyline"), "Tricyclic for neuropathic pain; worsens dry mouth " + r(1)],
[dr("gabapentin"), "Neuropathic pain " + r(1)],
["Alpha-lipoic acid; capsaicin (topical)", "Not on NEML " + r(1) + " " + r(3)],
[dr("nystatin") + " / " + dr("fluconazole"), "If candida found " + r(1)],
["Iron, " + dr("vitamin_b12") + ", " + dr("folic_acid") + ", " + dr("zinc"), "Proven deficiency only " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Postmenopausal women:</b> highest risk ${r(1)} ${r(2)} ${P("menopause-adult", "Menopause")}.</li>
<li><b>Under 30:</b> rare — search harder for another cause ${r(1)}.</li>
<li><b>Older adults:</b> clonazepam and tricyclics increase falls and confusion ${LB.exp("ELDERLY BENZO TCA BMS")}.</li>
<li><b>Denture wearers:</b> check candida, denture fit and material allergy ${r(2)} ${LB.exp("DENTURE BMS")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 58, burning tongue tip for 6 months, worse by evening, better when eating; mouth normal", "Probable BMS: bloods, swab, flow; then self-care, CBT, clonazepam trial " + r(1)],
["Burning with smooth red tongue and low ferritin", "Secondary to iron deficiency — treat and reassess " + r(1)],
["Patient demands removal of all fillings for burning", "Patch testing first; allergy to metals is a recognised but uncommon cause " + r(2) + " " + LB.exp("METAL ALLERGY FREQUENCY")],
["Burning + white lesions under denture", "Candida — not BMS; antifungal, denture hygiene " + r(1)],
["Betel chewer with burning on spicy food and tight cheeks", "Oral submucous fibrosis — refer " + P("oral-lesions", "Oral lesions")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Chronic pain with anxiety, depression, social disability ${r(1)}.</li>
<li>Lasts months to years; some resolve spontaneously or after a secondary cause is corrected ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review response to each intervention; several may need to be tried ${r(2)}.</li>
<li>Recheck mucosa — new lesions require a new diagnosis ${r(1)}.</li>
<li>Monitor mood ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Burning mouth", [F.s("Examine mucosa"), F.a, F.d("Visible lesion?"), F.a, F.b([["Yes", F.s("Not BMS: candida, lichen planus, OSMF, etc.")], ["No", F.s("Bloods, swab, salivary flow, drug review")]]), F.a, F.d("Secondary cause found?"), F.a, F.b([["Yes", F.s("Treat cause; reassess")], ["No", F.s("Primary BMS")]]), F.a, F.e("Self-care + CBT + clonazepam/TCA/gabapentin/ALA/capsaicin")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosing BMS without bloods", "Deficiency or diabetes missed", "Exclude secondary causes " + r(1)],
["Alcohol mouthwash for 'hygiene'", "Aggravates burning", "Alcohol-free only " + r(1)],
["Telling the patient 'nothing is wrong'", "Pain is real; distress grows", "Explain nerve pain; CBT " + r(1)],
["Ignoring lesions", "Candida, lichen planus missed", "BMS needs normal mucosa " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "What does the mucosa look like in BMS?", "Normal.")}
${qa("Intern/MO", "What typically eases the pain?", "Eating or drinking; cold drinks, ice chips.")}
${qa("Registrar", "Name four secondary causes to exclude.", "B12/folate/iron/zinc deficiency, candida, xerostomia, diabetes/thyroid, allergy, medicines, reflux.")}
${qa("Specialist", "Duration criterion for BMS?", "Daily pain for more than 3 months (> 2 h/day in some definitions).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Burning Mouth Syndrome. Hennessy BJ. Apr 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/lip-and-tongue-disorders/burning-mouth-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">National Institute of Dental and Craniofacial Research (NIH). Burning Mouth Syndrome. Reviewed Aug 2026. <a href="https://www.nidcr.nih.gov/health-info/burning-mouth" target="_blank" rel="noopener">nidcr.nih.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025 (no STG section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck BMS; NIDCR", "<span class='pass'>Read</span>", "Apr / Aug 2026"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; clonazepam, amitriptyline, gabapentin listed"],
["Drug doses, type 1–3 definitions, blood panel", "<span class='warn'>Open</span>", "Not stated in sources read; marked for review"]
])}` }
]
});
})();
