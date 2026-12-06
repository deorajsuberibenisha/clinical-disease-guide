/* Histoplasmosis and talaromycosis (endemic mycoses of Asia). NEW disease (batch N-52, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section); NEML 2025 (liposomal amphotericin B 50 mg; no itraconazole). Merck Manual Professional,
   Histoplasmosis (Nov 2025: worldwide incl. Asia; inhaled from soil with bird or bat droppings, caves; severe disease with heavy
   exposure, age >= 55, infancy, T-cell immunodeficiency (HIV, transplant, glucocorticoids, TNF inhibitors); acute pulmonary 3–17 days
   after exposure, resolves in ~2 weeks; chronic cavitary resembling TB; progressive disseminated with hepatosplenomegaly, nodes, marrow,
   oral/GI ulcers, adrenal involvement; skin lesions in immunocompromised; antigen in serum in 80% and urine in > 90% of disseminated
   disease — cross-reacts with Talaromyces (Penicillium) marneffei; yeasts on blood film in advanced HIV; treatment: mild acute — none
   unless no improvement after 1 month; itraconazole 3 times daily for 3 days then twice daily 6–12 weeks; chronic cavitary 12–24
   months; severe disseminated liposomal amphotericin B daily for 2 weeks or until stable then itraconazole for 12 months; in HIV
   continue until CD4 > 150 on ART; avoid azoles in first trimester). Merck, Miscellaneous opportunistic fungi (Nov 2025: Talaromyces
   marneffei disseminated infection in advanced HIV in Southeast Asia; skin lesions may resemble molluscum). WHO 2020 histoplasmosis-in-
   HIV guideline (overview: disseminated histoplasmosis most frequent in PLHIV; may mimic disseminated TB; 5–15% of AIDS deaths in the
   Americas). Kavalier et al., Open Forum Infect Dis 2026, Histoplasmosis in pregnancy (doi 10.1093/ofid/ofag546: L-AmB 3 mg/kg/day;
   itraconazole 200 mg three times daily for 3 days then 200 mg twice daily; amphotericin only recommended antifungal in first trimester).
   Zaongo SD et al., J Fungi 2023, talaromycosis overview (doi 10.3390/jof9060647: hyperendemic in Thailand, Vietnam, Myanmar, southern
   China, Hong Kong, Taiwan and north-eastern India; disseminates when CD4 < 200; kills up to a third; mortality doubles 24% → 50% when
   diagnosis delayed, ~100% if missed; induction amphotericin deoxycholate 0.6–1.0 mg/kg/day or L-AmB 3–5 mg/kg/day for 2 weeks; then
   itraconazole 400 mg/day for 10 weeks then 200 mg/day until CD4 > 100; amphotericin better than itraconazole induction (24-week
   mortality 11.3% vs 21.0%); primary prophylaxis itraconazole 200 mg/day if CD4 < 100 in endemic areas; secondary prophylaxis may stop
   when CD4 >= 100 on ART; early ART reduced mortality 2.2% vs 8.9%). */
registerPage({
id: "histoplasmosis-talaromycosis",
title: "Histoplasmosis and Talaromycosis",
subtitle: "Two fungal infections caught by breathing in spores. In healthy people they are mild; in advanced HIV they spread through the body with fever, weight loss, big liver and spleen, low blood counts and skin bumps — easily mistaken for disseminated TB. Talaromycosis is common just east of Bhutan in north-eastern India and South-East Asia. Treat with amphotericin, then itraconazole.",
age: "Adults with advanced HIV or immunosuppression; any age after heavy exposure", specs: ["medicine", "derm", "emerg"],
keywords: ["histoplasmosis", "Histoplasma capsulatum", "talaromycosis", "Talaromyces marneffei", "penicilliosis", "Penicillium marneffei", "disseminated fungal infection HIV", "bat droppings cave", "umbilicated papules HIV", "molluscum-like lesions HIV", "fever hepatosplenomegaly HIV", "Manipur fungal", "itraconazole", "urine histoplasma antigen"],
related: ["hiv-adult", "tb-adult", "cryptococcosis", "invasive-mould-infections", "pancytopenia-aplastic", "adrenal-insufficiency"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Histoplasmosis occurs worldwide, including Asia (Merck);${r(2)} talaromycosis is hyperendemic in South-East Asia, southern China and north-eastern India (Zaongo 2023).${r(5)}</p>
<div class="glance">
<div><h4>Who gets sick</h4><p>Advanced HIV (talaromycosis disseminates with CD4 &lt; 200), transplant, steroids, TNF inhibitors.</p></div>
<div><h4>Looks like</h4><p>Fever, weight loss, cough, big liver/spleen, nodes, anaemia — like disseminated TB (WHO).${r(4)}</p></div>
<div><h4>Skin</h4><p>Molluscum-like papules (talaromycosis — Merck); nodules, ulcers (histoplasmosis).</p></div>
<div><h4>Tests</h4><p>Histoplasma urine antigen (&gt; 90% in disseminated disease); culture, blood film, skin/marrow biopsy.</p></div>
<div><h4>Treat severe</h4><p>Liposomal amphotericin B 2 weeks, then itraconazole.</p></div>
<div><h4>Outcome</h4><p>Talaromycosis kills up to a third; near 100% if missed (Zaongo 2023).</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no section on these infections. Bhutan borders the talaromycosis belt of north-eastern India; a person with advanced HIV, fever and umbilicated skin papules should be biopsied and treated urgently. <b>Liposomal amphotericin B</b> is on the NEML (specialist level); <b>itraconazole is not</b> — arrange through referral. Do not assume every febrile wasting HIV patient has TB: send blood cultures and skin or marrow samples for fungal stains.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Histoplasmosis (Merck)", "Talaromycosis (Zaongo 2023; Merck)"], [
["Organism", "Histoplasma capsulatum", "Talaromyces (Penicillium) marneffei"],
["Where", "Worldwide incl. Asia, Africa, Americas", "Thailand, Vietnam, Myanmar, southern China, Hong Kong, Taiwan, NE India"],
["Exposure", "Soil with bird or bat droppings; caves, demolition", "Not fully known"],
["Main host", "T-cell immunodeficiency, age ≥ 55, infants", "Advanced HIV (CD4 < 200)"],
["Skin", "Papules, nodules, ulcers in immunocompromised", "Molluscum-like lesions"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Endemic mycosis", [F.s("Inhaled spores"), F.a, F.e("Yeasts inside macrophages"), F.a, F.d("T-cell immunity"), F.a, F.b([["Intact", F.ok("Self-limited lung illness or none")], ["Weak", F.e("Spread to liver, spleen, marrow, skin, gut, adrenals")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source view", "This guide"], [
["L-AmB dose, histoplasmosis", "Merck: dose not stated; pregnancy review: 3 mg/kg/day", "3 mg/kg/day; specialist"],
["Talaromycosis induction", "Zaongo: amphotericin better than itraconazole (24-week mortality 11.3% vs 21.0%)", "Amphotericin first"],
["Stopping histoplasmosis itraconazole in HIV", "Merck: CD4 > 150 on ART", "CD4 > 150"],
["Stopping talaromycosis prophylaxis", "Zaongo: CD4 ≥ 100 on ART", "CD4 ≥ 100"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features"], [
["Acute pulmonary histoplasmosis", "Fever, cough, chest pain, myalgia 3–17 days after exposure; settles in ~2 weeks (Merck)"],
["Chronic cavitary histoplasmosis", "Apical cavities like TB (Merck)"],
["Disseminated histoplasmosis", "Fever, weight loss, hepatosplenomegaly, nodes, pancytopenia, mouth/gut ulcers, adrenal failure; septic shock in advanced HIV (Merck)"],
["Talaromycosis", "Fever, weight loss, cough, anaemia, liver/spleen enlargement, molluscum-like skin papules, including on the limbs; lungs, gut, marrow, blood (Zaongo; Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Disseminated TB", "Main mimic (WHO); can coexist — test for both"],
["Cryptococcosis", "Molluscum-like lesions too — CrAg"],
["Molluscum contagiosum", "No fever; no systemic illness"],
["Lymphoma, visceral leishmaniasis", "Marrow biopsy"],
["Typhoid, melioidosis", "Blood cultures"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Histoplasma antigen", "Serum 80%, urine > 90% in disseminated disease; test both; cross-reacts with Talaromyces (Merck)"],
["Blood film / buffy coat", "Intracellular yeasts in advanced HIV (Merck)"],
["Blood, marrow, skin, node culture", "Warn the lab — biohazard (Merck)"],
["Skin or marrow biopsy with fungal stains", "Quickest route in talaromycosis with skin lesions"],
["FBC, LFT, CD4", "Pancytopenia, raised enzymes"],
["Chest X-ray / CT", "Nodules, cavities, hilar nodes"],
["TB tests", "Co-infection common"]])}
` },

{ id: "staging", title: "Endemic mycosis treatment planner", html: `
<p>Choose the infection and severity, enter weight and CD4; the tool shows induction, step-down and when to stop.</p>
<div class="calc" data-calc="mycosisplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Mild acute pulmonary histoplasmosis</b>: no treatment unless no improvement after 1 month or immunocompromised; then itraconazole 3 times daily for 3 days, then twice daily for 6–12 weeks (Merck).${r(2)}</li>
<li><b>Chronic cavitary histoplasmosis</b>: itraconazole for 12–24 months (Merck).</li>
<li><b>Severe/disseminated histoplasmosis</b>: liposomal amphotericin B daily (3 mg/kg/day — Kavalier 2026) for 2 weeks or until stable, then itraconazole 200 mg three times daily for 3 days, then 200 mg twice daily for 12 months; in HIV continue until CD4 &gt; 150 on ART (Merck; Kavalier).${r(6)}</li>
<li><b>Talaromycosis</b>: amphotericin B deoxycholate 0.6–1.0 mg/kg/day or liposomal 3–5 mg/kg/day for 2 weeks, then itraconazole 400 mg/day for 10 weeks, then 200 mg/day until CD4 &gt; 100 (Zaongo 2023).${r(5)}</li>
<li><b>ART</b>: start early in talaromycosis — mortality 2.2% vs 8.9% with deferred ART (Zaongo 2023).</li>
<li><b>Prevention</b>: itraconazole 200 mg/day if CD4 &lt; 100 in endemic areas (Zaongo 2023).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
["Liposomal amphotericin B", "Histo 3 mg/kg/day (Kavalier); talaro 3–5 mg/kg/day (Zaongo), 2 weeks", "NEML 50 mg; potassium, creatinine"],
["Amphotericin B deoxycholate", "0.6–1.0 mg/kg/day (Zaongo)", "More kidney toxicity"],
["Itraconazole", "Histo: 200 mg 3×/day × 3 days, then 200 mg 2×/day; talaro: 400 mg/day × 10 weeks then 200 mg/day", "Not on NEML; check levels (Merck); drug interactions"],
[dr("fluconazole"), "Less effective for histoplasmosis (Merck)", "Not first line"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Amphotericin is the only recommended antifungal in the first trimester; avoid azoles (Merck; Kavalier)"],
["Children with talaromycosis", "Mortality may reach 50% (Zaongo)"],
["HIV-negative talaromycosis", "Fewer skin lesions; case fatality ~29% (Zaongo)"],
["Infants, older adults", "Severe histoplasmosis (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["HIV, CD4 30, fever, weight loss, papules with central dip on the face, from Manipur", "Talaromycosis likely — skin biopsy, blood culture; amphotericin now"],
["TB treatment for 3 weeks, still febrile, pancytopenic", "Look for histoplasmosis/talaromycosis — urine antigen, marrow"],
["Caver with fever and cough 10 days after a trip", "Acute histoplasmosis — usually no treatment"],
["Pregnant, 10 weeks, disseminated histoplasmosis", "Liposomal amphotericin; avoid azoles"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Death", "Talaromycosis up to a third; untreated disseminated histoplasmosis high (Merck; Zaongo)"],
["Adrenal insufficiency", "Histoplasmosis (Merck)"],
["Fibrosing mediastinitis", "Histoplasmosis (Merck)"],
["Relapse", "Without secondary prophylaxis"],
["Amphotericin toxicity", "Kidney injury, low potassium"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Itraconazole blood levels and antigen levels guide histoplasmosis treatment (Merck). Continue suppressive itraconazole until CD4 recovers on ART (histoplasmosis &gt; 150, talaromycosis ≥ 100).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Histoplasma in tissue", src: "images/histo-gms.jpg", mod: "Histopathology, Grocott methenamine silver (GMS) stain", ctx: "Tissue biopsy with Histoplasma capsulatum", loc: "Tissue section", find: "Small dark round yeast forms, some budding, on a green background", interp: "Silver stain shows the small yeasts of Histoplasma; histopathology is a key diagnostic route (Merck)", by: "Mikael Häggström", page: "https://commons.wikimedia.org/wiki/File:Histopathology_of_Histoplasma_capsulatum,_GMS_stain.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Advanced HIV with fever and wasting", [F.e("TB tests + blood culture + urine histoplasma antigen + CrAg"), F.a, F.d("Skin papules?"), F.a, F.b([["Yes", F.e("Skin biopsy, fungal stain")], ["No", F.e("Marrow biopsy if cytopenias")]]), F.a, F.d("Severe or talaromycosis?"), F.a, F.b([["Yes", F.e("Amphotericin 2 weeks → itraconazole")], ["Mild histo", F.ok("Itraconazole")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling all wasting HIV as TB", "Fungal infection missed — near 100% mortality if missed", "Fungal tests and biopsy"],
["Fluconazole for histoplasmosis", "Less effective (Merck)", "Itraconazole / amphotericin"],
["Azole in first trimester", "Teratogenic risk", "Amphotericin"],
["Stopping itraconazole too early", "Relapse", "Wait for CD4 recovery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is talaromycosis hyperendemic near Bhutan?", "North-eastern India (and South-East Asia, southern China).")}
${qa("Intern/MO", "Most sensitive histoplasma antigen sample in disseminated disease?", "Urine (> 90%) (Merck).")}
${qa("Specialist", "Talaromycosis step-down regimen?", "Itraconazole 400 mg/day for 10 weeks then 200 mg/day until CD4 > 100 (Zaongo 2023).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Histoplasmosis. Nov 2025. <a href="https://www.merckmanuals.com/professional/infectious-diseases/fungal-infections/histoplasmosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Miscellaneous Opportunistic Fungi (Talaromyces marneffei). Nov 2025. <a href="https://www.merckmanuals.com/professional/infectious-diseases/fungal-infections/miscellaneous-opportunistic-fungi" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">WHO. Guidelines for diagnosing and managing disseminated histoplasmosis among people living with HIV. April 2020. <a href="https://www.who.int/publications/i/item/9789240006430" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-5">Zaongo, et al. An overview of diagnostic and management strategies for talaromycosis, an underrated disease. J Fungi 2023. doi:10.3390/jof9060647</li>
<li id="ref-6">Kavalier, et al. Histoplasmosis in pregnancy: a review and patient perspective. Open Forum Infect Dis 2026. doi:10.1093/ofid/ofag546</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; itraconazole not on NEML"],
["Merck histoplasmosis + talaromyces", "<span class='pass'>Read directly</span>", "Nov 2025"],
["WHO 2020", "<span class='unv'>Overview only</span>", "Full PDF not read"],
["CDC / NIH OI pages", "<span class='unv'>Not read</span>", "404 / blocked"],
["Itraconazole histo regimen", "<span class='pass'>2 sources</span>", "Merck (frequency) + Kavalier (mg)"],
["Talaromycosis doses", "<span class='unv'>1 source</span>", "Zaongo 2023 review (DOI checked)"],
["Calculator", "<span class='pass'>Tested</span>", "mycosisplan"]], "qc")}` }
]
});
