/* Lymphatic filariasis and lymphoedema — all ages. NEW page (batch N-32, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Bancroftian and Brugian lymphatic filariasis (Aug 2026: W. bancrofti ~90%, Brugia in
   South/SE Asia; mosquito-borne; adult worms in lymphatics; WHO GPELF since 2000; acute adenolymphangitis 4–7-day recurrent fever episodes,
   epididymitis/funiculitis, secondary bacterial infection, abscess; chronic lymphoedema → elephantiasis, hydrocele, scrotal elephantiasis, chyluria;
   haematuria/proteinuria, arthritis; tropical pulmonary eosinophilia; diagnosis — night blood concentrate for microfilariae, W. bancrofti antigen
   rapid test, IgG4 antibodies (cross-react), ultrasound 'filarial dance'; DEC 2 mg/kg TDS × 12 days or 6 mg/kg once; exclude Loa loa/onchocerca;
   albendazole 400 mg + ivermectin 200 mcg/kg; doxycycline 200 mg/day 4–6 weeks (Wolbachia) also improves lymphoedema; chronic lymphoedema —
   meticulous skin care, antibiotics for infection, elastic bandaging, surgery for extreme cases/hydrocele; TPE — DEC 2 mg/kg TDS 14–21 days, relapse
   25%; prevention — mosquito avoidance, mass drug administration). Bhutan STG (palliative care, Table 18.4): lymphoedema causes (surgery/node
   dissection, trauma, malignancy, infection, venous disease, immobility), heaviness/tightness, hyperkeratosis, papillomas, lymphorrhoea, Stemmer sign;
   multidisciplinary — skin care, compression, massage, exercise. NEML 2025: albendazole 400 mg, doxycycline 100 mg listed; DEC not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "filariasis-lymphoedema",
title: "Lymphatic Filariasis and Lymphoedema",
subtitle: "Recurrent fever with a red, painful swollen leg or scrotum, then chronic leg swelling (elephantiasis) or hydrocele: night blood/antigen test, DEC or albendazole ± doxycycline — and lifelong skin care and compression for any lymphoedema",
age: "All ages", specs: ["id", "medicine", "surg", "ph"],
keywords: ["lymphatic filariasis", "filariasis", "Wuchereria bancrofti", "Brugia malayi", "elephantiasis", "lymphoedema", "lymphedema", "hydrocele filarial", "chyluria", "tropical pulmonary eosinophilia", "diethylcarbamazine", "DEC", "mass drug administration", "Stemmer sign", "acute adenolymphangitis", "secondary lymphoedema"],
related: ["ssti-adult", "oedema-adult", "palliative-care", "breast-cancer-adult", "varicose-veins-adult", "worms-child", "fungal-skin", "asthma-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Lymphatic filariasis is a mosquito-borne roundworm infection of the lymph vessels (W. bancrofti ~90%; Brugia in South and South-East Asia). It causes acute inflammatory attacks and, after years, lymphoedema, elephantiasis and hydrocele ${r(1)}. Lymphoedema from any cause needs the same lifelong skin care ${r(2)}.</p>
<div class="glance">
<div><h4>Acute</h4><p>4–7-day attacks of fever with painful red lymphangitis/lymphadenitis, epididymitis; often bacterial superinfection ${r(1)}.</p></div>
<div><h4>Chronic</h4><p>Leg/arm lymphoedema → elephantiasis; hydrocele; chyluria; tropical pulmonary eosinophilia ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>Night blood (concentrate) for microfilariae; rapid antigen test; ultrasound ${r(1)}.</p></div>
<div><h4>Treat</h4><p>DEC 6 mg/kg once (or 2 mg/kg TDS × 12 days); doxycycline 200 mg/day 4–6 weeks; skin care, compression, exercise ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>WHO's 2024 report names nine countries of its South-East Asia Region with filariasis, and Bhutan is not one of them ${r(4)}; no survey from Bhutan was found; people who have lived or worked in endemic parts of India are at risk ${LB.loc()}. In Bhutan most limb lymphoedema follows cancer surgery, infection, venous disease or immobility — the STG palliative chapter sets out skin care, compression, massage and exercise ${r(2)}. DEC is not on the NEML 2025; albendazole and doxycycline are ${r(3)}.</p>`)}
` },

{ id: "overview", title: "Causes of lymphoedema", html: `
${tbl(["Cause", "Examples"], [
["Filariasis", "Wuchereria bancrofti, Brugia malayi/timori " + r(1)],
["Surgery/radiotherapy", "Axillary or groin node dissection " + r(2) + " " + P("breast-cancer-adult", "Breast cancer")],
["Malignancy", "Node compression " + r(2)],
["Infection", "Recurrent cellulitis/lymphadenitis " + r(2) + " " + P("ssti-adult", "Cellulitis")],
["Trauma, burns", "Circumferential scars " + r(2)],
["Venous disease, immobility", "Dependent oedema " + r(2) + " " + P("varicose-veins-adult", "Venous disease")],
["Podoconiosis, primary lymphoedema", LB.exp("STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Lymphatic filariasis", [F.s("Mosquito bite → L3 larvae"), F.a, F.s("Adult worms in lymphatics (6–12 months)"), F.a, F.s("Microfilariae in blood (night)"), F.a, F.s("Lymphatic dilation, inflammation, bacterial attacks"), F.a, F.e("Lymphoedema → elephantiasis; hydrocele; chyluria")])}<p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["DEC 1 day vs 12 days", "Single 6 mg/kg appears as effective as 12-day course " + r(1)],
["Does DEC prevent lymphoedema?", "Controversial; doxycycline has some evidence " + r(1)],
["Mass drug regimens", "Several WHO regimens (DEC, albendazole, ivermectin combinations) " + r(1) + " " + LB.exp("PROGRAMME REGIMEN")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Many infected people have microfilariae without symptoms ${r(1)}.</li>
<li>Acute adenolymphangitis: fever, tender nodes, red streak spreading <i>away</i> from the node; epididymitis/funiculitis; abscess ${r(1)}.</li>
<li>Chronic: pitting then non-pitting limb swelling, skin folds, hyperkeratosis, papillomas, lymph leakage; positive Stemmer sign (cannot pinch skin at base of 2nd toe) ${r(1)} ${r(2)}.</li>
<li>Hydrocele, scrotal elephantiasis, chyluria (milky urine) ${r(1)}.</li>
<li>Tropical pulmonary eosinophilia: night cough, wheeze, fever, very high eosinophils ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 45-year-old man who worked for years in eastern India has 2 years of right leg swelling with 3–4 attacks a year of fever and a red, painful leg; Stemmer sign positive; night blood film shows microfilariae. → Treat infection (DEC per programme or albendazole + doxycycline), antibiotics for attacks, daily washing and drying, toe-web care, elevation, compression, exercise ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Cellulitis", "No chronic swelling, no travel " + P("ssti-adult", "SSTI")],
["DVT", "Acute, calf tenderness — ultrasound " + P("vte-adult", "VTE")],
["Venous oedema", "Varicose veins, pigmentation " + P("varicose-veins-adult", "Venous")],
["Heart, kidney, liver, low albumin", "Bilateral pitting " + P("oedema-adult", "Oedema")],
["Hydrocele other causes", "Transilluminates; check testis " + P("testicular-cancer", "Testicular cancer")],
["Asthma (vs TPE)", "Eosinophils normal/moderate " + P("asthma-adult", "Asthma")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Thick film or concentrated night blood (around midnight) for microfilariae ${r(1)} ${LB.exp("EXACT TIMING STANDARD")}.</li>
<li>Rapid W. bancrofti antigen test (used in elimination programmes); IgG4 antibody (cannot separate past and current) ${r(1)}.</li>
<li>Ultrasound: moving adult worms ("filarial dance") in scrotal lymphatics ${r(1)}.</li>
<li>FBC (eosinophils); urine for chyle/protein; chest X-ray in TPE ${r(1)}.</li>
<li>Non-filarial lymphoedema: look for tumour, venous disease, prior surgery ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Lymphoedema / filariasis helper", html: `<div class="calc" data-calc="lymphcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Infection ${r(1)}</h3>
<ul>
<li>Diethylcarbamazine (DEC) 6 mg/kg single dose, or 2 mg/kg three times daily × 12 days. Exclude Loa loa/onchocerciasis first (not usually a South Asian problem) — severe reactions.</li>
<li>Where onchocerciasis is co-endemic: ${dr("albendazole")} 400 mg + ivermectin 200 mcg/kg single dose.</li>
<li>${dr("doxycycline")} 200 mg/day for 4–6 weeks kills Wolbachia → adult worm death; can be used alone or with DEC/albendazole; also reduces lymphoedema (avoid in pregnancy and young children ${LB.exp("DOXYCYCLINE AGE/PREGNANCY STANDARD")}).</li>
<li>Side effects (fever, headache, myalgia) come from dying microfilariae.</li>
<li>TPE: DEC 2 mg/kg TDS for 14–21 days; relapse in 25%.</li>
</ul>
<h3>Acute attacks ${r(1)}</h3>
<ul><li>Rest, elevate, cool, analgesia (${dr("paracetamol")}); antibiotics for bacterial infection (e.g. ${dr("amoxicillin")} or cloxacillin per local cellulitis practice) ${LB.exp("ANTIBIOTIC CHOICE — SEE SSTI PAGE")} ${P("ssti-adult", "SSTI")}.</li></ul>
<h3>Lymphoedema care (any cause) ${r(1)} ${r(2)}</h3>
<ul><li>Daily washing with soap and clean water, dry well (toe webs), emollient; treat fungal infection and wounds.</li><li>Elevation, exercise, massage, compression bandaging/garments.</li><li>Antibiotics promptly for infections — prevents progression.</li><li>Surgery: hydrocele repair (recurrence common); lymphatic shunts in extreme cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Diethylcarbamazine", "6 mg/kg once, or 2 mg/kg TDS × 12 days " + r(1), "Not found " + r(3)],
[dr("albendazole"), "400 mg + ivermectin (MDA/onchocerciasis areas) " + r(1), "Listed " + r(3)],
[dr("doxycycline"), "200 mg/day 4–6 weeks " + r(1), "Listed 100 mg " + r(3)],
["Ivermectin", "200 mcg/kg with albendazole " + r(1), LB.exp("CHECK NEML")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> infection often acquired in childhood; disease appears in adults; doxycycline avoided in young children ${r(1)} ${LB.exp("STANDARD")}.</li>
<li><b>Breast cancer survivors:</b> arm lymphoedema — same skin care, compression ${r(2)} ${P("breast-cancer-adult", "Breast cancer")}.</li>
<li><b>Palliative patients:</b> holistic, multidisciplinary approach ${r(2)} ${P("palliative-care", "Palliative care")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Fever with hot swollen elephantiatic leg", "Treat as cellulitis + acute attack; rest, elevate, antibiotics " + r(1)],
["Night cough, wheeze, eosinophils very high after living in India", "Consider TPE — DEC course " + r(1)],
["Milky urine", "Chyluria — urine for chyle; filariasis tests " + r(1)],
["Large hydrocele in a man from an endemic area", "Surgical repair; test for filariasis " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Elephantiasis, recurrent cellulitis, sepsis, disability and stigma, hydrocele, chyluria, pulmonary fibrosis (TPE) ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Lymphoedema clinic: limb measurements, skin checks, compression review ${r(2)} ${LB.exp("STANDARD")}.</li><li>Report confirmed filariasis to the vector-borne disease programme ${LB.exp("NOTIFICATION — CHECK")} ${P("outbreak-notifiable", "Notifiable diseases")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Chronic limb swelling", [F.d("Endemic exposure + attacks of fever/lymphangitis?"), F.a, F.b([["Yes", F.s("Night blood / antigen test → DEC or albendazole + doxycycline")], ["No", F.s("Other cause: surgery, tumour, venous, cardiac")]]), F.a, F.e("All: skin hygiene, elevation, exercise, compression, early antibiotics")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Daytime blood film", "Microfilariae missed", "Night sample or antigen test " + r(1)],
["Treating only the worm", "Lymphoedema progresses", "Skin care + compression " + r(2)],
["Ignoring toe-web fungus", "Entry for bacteria", "Daily foot care " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of lymphatic filariasis?", "Wuchereria bancrofti (~90%).")}
${qa("Intern/MO", "Stemmer sign?", "Unable to pinch and lift skin at the base of the second toe — lymphoedema.")}
${qa("Registrar", "Why does doxycycline work?", "Kills Wolbachia bacteria needed by adult worms.")}
${qa("Specialist", "Treatment of tropical pulmonary eosinophilia?", "DEC 2 mg/kg three times daily for 14–21 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Bancroftian and Brugian lymphatic filariasis. Aug 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/nematodes-roundworms/bancroftian-lymphatic-filariasis-and-brugian-lymphatic-filariasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines — palliative care, lymphoedema (Table 18.4).</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-4">World Health Organization. Global programme to eliminate lymphatic filariasis: progress report, 2024. Wkly Epidemiol Rec 2025;100(40):439–449 (Table 1). <a href="https://www.who.int/publications/i/item/who-wer10040-439-449" target="_blank" rel="noopener">WHO</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck LF", "<span class='pass'>Read</span>", "Aug 2026"], ["Bhutan STG lymphoedema", "<span class='pass'>Read</span>", "Table 18.4"], ["Bhutan LF endemicity", "<span class='pass'>Checked</span>", "Not on the WHO 2024 list; no survey from Bhutan found"], ["WHO MDA guideline", "<span class='unv'>Not read</span>", "—"]], "qc")}` }
]
});
})();
