/* Invasive mould infections: aspergillosis and mucormycosis. NEW disease (batch N-51, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section); NEML 2025 (amphotericin B liposomal 50 mg powder for injection, specialist level;
   fluconazole; no voriconazole, posaconazole or isavuconazole). Indian ICMR/MoHFW mucormycosis advisory 2021 — not accessible (403).
   Merck Manual Professional, Mucormycosis (2025–2026: Rhizopus, Mucor and related moulds; risk factors uncontrolled diabetes /
   ketoacidosis, neutropenia, transplant, high-dose steroids, deferoxamine therapy, COVID-19 treated with steroids (large surge in India);
   rhino-orbital-cerebral form most common: facial pain, black necrotic nasal or palatal lesions, proptosis, ophthalmoplegia; pulmonary,
   cutaneous, GI forms; tissue shows broad ribbon-like non-septate hyphae branching at right angles; culture often negative; treatment:
   liposomal amphotericin B first, isavuconazole or posaconazole alternatives/step-down; complete surgical debridement essential; correct
   hyperglycaemia and acidosis; stop deferoxamine; reduce immunosuppression). CDC, Mucormycosis for healthcare providers (reviewed 2026:
   India accounted for ~71% of reported COVID-associated mucormycosis; mortality ~50% overall; beta-D-glucan and galactomannan tests do
   not detect Mucorales; voriconazole not active (prior use linked to breakthrough mucormycosis); lipid amphotericin B first line with
   surgery). Merck, Aspergillosis (Nov 2025: risks neutropenia > 7 days, high-dose steroids, transplant/GVHD, chronic granulomatous
   disease, advanced HIV; forms ABPA, aspergilloma (fungus ball in old cavity), chronic pulmonary, acute invasive, sinus; CT halo sign;
   serum galactomannan specific but insensitive; BAL galactomannan more sensitive; voriconazole, posaconazole or isavuconazole first line
   (latter two equally effective, better tolerated); lipid amphotericin alternative; aspergilloma does not respond to systemic antifungals —
   resection or embolisation for haemoptysis). CDC, Aspergillosis (Oct 2026: azole resistance emerging; refers to IDSA 2016 guideline). */
registerPage({
id: "invasive-mould-infections",
title: "Invasive Mould Infections — Aspergillosis and Mucormycosis",
subtitle: "Moulds that are breathed in every day can invade tissue when immunity is weak. Aspergillus attacks the lungs of people with low white cells, transplants or high-dose steroids; Mucor ('black fungus') destroys the nose, eye and brain of people with uncontrolled diabetes or steroid use. Both are emergencies: suspect early, image, take tissue, start amphotericin and, for mucormycosis, operate.",
age: "Adults and children with diabetes, neutropenia, transplant, steroids", specs: ["medicine", "ent", "emerg"],
keywords: ["aspergillosis", "invasive aspergillosis", "aspergilloma", "fungus ball lung", "ABPA", "mucormycosis", "black fungus", "rhino-orbital mucormycosis", "COVID mucormycosis", "zygomycosis", "halo sign", "galactomannan", "amphotericin B", "voriconazole", "isavuconazole", "posaconazole", "necrotic palate"],
related: ["dka-adult", "rhinosinusitis-adult", "covid-19", "pancytopenia-aplastic", "kidney-transplant-adult", "leukaemia-lymphoma", "asthma-adult", "tb-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Invasive moulds grow into blood vessels and kill tissue. Aspergillosis causes more than 2 million invasive infections a year worldwide (Merck).${r(2)} Mucormycosis kills about half of those affected (CDC).${r(4)}</p>
<div class="glance">
<div><h4>Aspergillus — who</h4><p>Neutropenia &gt; 7 days, high-dose steroids, transplant, advanced HIV (Merck).</p></div>
<div><h4>Mucor — who</h4><p>Uncontrolled diabetes or ketoacidosis, steroids (including for COVID-19), neutropenia, deferoxamine (Merck).</p></div>
<div><h4>Red flags</h4><p>Black nasal or palate crust, facial swelling, eye bulging, fever with lung nodules on neutropenia.</p></div>
<div><h4>Tests</h4><p>CT; tissue biopsy; galactomannan for Aspergillus (not Mucor).</p></div>
<div><h4>Treat</h4><p>Aspergillus: voriconazole/isavuconazole/posaconazole. Mucor: liposomal amphotericin + surgery.</p></div>
<div><h4>Never</h4><p>Voriconazole does not treat mucormycosis (CDC).</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no section on invasive moulds. <b>Liposomal amphotericin B 50 mg</b> is on the NEML (specialist level); voriconazole, posaconazole and isavuconazole are not. Suspected rhino-orbital mucormycosis in a diabetic is an emergency: correct the sugar and acidosis, start amphotericin if available, and refer at once to JDWNRH for ENT debridement. Fluconazole (NEML) does not treat moulds.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Aspergillosis (Merck)", "Mucormycosis (Merck; CDC)"], [
["Organism", "Aspergillus fumigatus and others", "Rhizopus, Mucor and related Mucorales"],
["Main hosts", "Neutropenia, transplant, GVHD, steroids, CGD, advanced HIV", "Diabetes/DKA, steroids, neutropenia, transplant, deferoxamine, COVID-19"],
["Main sites", "Lungs, sinuses", "Nose–orbit–brain, lungs, skin, gut"],
["Tissue", "Narrow septate hyphae, acute-angle branching", "Broad ribbon-like non-septate hyphae, right-angle branching"],
["Blood markers", "Galactomannan (serum, BAL)", "Galactomannan and beta-D-glucan negative"],
["First drug", "Voriconazole, posaconazole or isavuconazole", "Liposomal amphotericin B + surgery"]])}
<p>India accounted for about 71% of reported COVID-19-associated mucormycosis (CDC).</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Invasive mould", [F.s("Inhaled spores"), F.a, F.d("Immune defence intact?"), F.a, F.b([["Yes", F.ok("Cleared, or allergy / fungus ball")], ["No", F.e("Hyphae invade blood vessels")]]), F.a, F.e("Thrombosis → tissue death (black necrosis)"), F.a, F.e("Spread to orbit, brain or other organs")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source view", "This guide"], [
["Aspergillus first-line drug", "Merck: voriconazole, posaconazole or isavuconazole; latter two equal and better tolerated", "Any of the three; amphotericin if azoles unavailable"],
["Mucor first-line", "Merck and CDC: liposomal / lipid amphotericin B", "Liposomal amphotericin B"],
["Indian national advisory", "Not accessible", "Follow Merck/CDC"],
["Doses", "None given in sources read", "Use formulary; specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features"], [
["Rhino-orbital-cerebral mucormycosis", "Facial pain, swelling, nasal blockage, black necrotic nasal or palatal lesion, proptosis, ophthalmoplegia, visual loss, cranial nerve palsy (Merck)"],
["Invasive pulmonary aspergillosis", "Fever despite antibiotics, cough, pleuritic pain, haemoptysis in neutropenic patient (Merck)"],
["Aspergilloma", "Fungus ball in an old cavity (e.g. after TB); haemoptysis (Merck)"],
["ABPA", "Asthma or cystic fibrosis with worsening wheeze, eosinophilia, high IgE (Merck)"],
["Chronic pulmonary aspergillosis", "Months of cough, weight loss, cavities"],
["Pulmonary mucormycosis", "Like invasive aspergillosis; neutropenia"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bacterial orbital cellulitis", "No necrosis; responds to antibiotics"],
["Cavernous sinus thrombosis", "Bilateral eye signs; bacterial source"],
["TB reactivation", "Cavity, AFB; aspergilloma may grow in a TB cavity"],
["Bacterial pneumonia in neutropenia", "Responds to antibiotics; no halo sign"],
["Nocardia, lung cancer", "Biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Nasal endoscopy and biopsy", "Mucor: broad non-septate hyphae; urgent (Merck)"],
["CT/MRI sinuses, orbit, brain", "Extent before surgery"],
["CT chest", "Nodules, halo sign (Aspergillus; Merck)"],
["Serum galactomannan", "Specific but insensitive; BAL galactomannan more sensitive (Merck); negative in Mucor (CDC)"],
["Culture", "Often negative in mucormycosis (Merck)"],
["Glucose, ketones, pH", "DKA"],
["FBC, renal function", "Neutropenia; before amphotericin"]])}
` },

{ id: "staging", title: "Mould infection pathway", html: `
<p>Tick the host factors and findings; the tool suggests which mould is likely and the first steps.</p>
<div class="calc" data-calc="mouldplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Mucormycosis</b>: liposomal amphotericin B first (Merck; CDC); isavuconazole or posaconazole as alternative or step-down; <b>complete surgical debridement</b>; correct hyperglycaemia and acidosis; stop deferoxamine; reduce steroids and immunosuppression (Merck).${r(4)}</li>
<li><b>Invasive aspergillosis</b>: voriconazole, posaconazole or isavuconazole; lipid amphotericin alternative (Merck).${r(2)} Azole resistance is emerging (CDC).${r(5)}</li>
<li><b>Aspergilloma</b>: systemic antifungals do not help; surgery or embolisation for significant haemoptysis (Merck).</li>
<li><b>ABPA</b>: steroids with an antifungal — see asthma page; specialist.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Liposomal amphotericin B", "Mucormycosis first line; aspergillosis alternative", "NEML (50 mg vial); renal function, potassium, magnesium; dose not in sources read"],
["Voriconazole", "Invasive aspergillosis", "Not on NEML; no activity against Mucorales (CDC)"],
["Isavuconazole, posaconazole", "Aspergillosis; mucormycosis step-down", "Not on NEML"],
[dr("fluconazole"), "Not for moulds", "NEML — candida and cryptococcus only"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes, DKA", "Main risk for rhino-orbital mucormycosis — tight glucose control (Merck)"],
["COVID-19 on steroids", "Mucormycosis surge in India (Merck; CDC)"],
["Neutropenic chemotherapy", "Both moulds; CT chest if fever persists"],
["Children", "Same principles; specialist dosing"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Diabetic in DKA with black crust in nose and eye swelling", "Mucormycosis — fix DKA, urgent ENT biopsy and debridement, liposomal amphotericin"],
["Leukaemia, neutropenic, fever 5 days on antibiotics, nodules with halo", "Invasive aspergillosis — galactomannan, voriconazole or isavuconazole"],
["Old TB cavity with a ball and haemoptysis", "Aspergilloma — surgery/embolisation if bleeding"],
["Only fluconazole available", "Does not cover moulds — refer urgently"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Death", "Mucormycosis about 50% (CDC)"],
["Loss of eye, face disfigurement", "After debridement"],
["Massive haemoptysis", "Aspergilloma, invasive aspergillosis"],
["Amphotericin kidney injury, low potassium", "Monitor"],
["Brain spread", "Mucor; Aspergillus abscess"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Daily review and repeat imaging guide debridement and duration; treatment usually continues until lesions resolve and immunosuppression improves. Monitor kidney function and electrolytes on amphotericin.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Rhino-orbital mucormycosis", src: "images/mucor-orbit.jpg", mod: "Clinical photograph", ctx: "Patient with periorbital fungal infection", loc: "Orbit and face", find: "Marked swelling around the eye with the eye pushed forward", interp: "Periorbital mucormycosis — proptosis and swelling from orbital invasion (Merck)", by: "CDC Public Health Image Library (PHIL 2831)", page: "https://commons.wikimedia.org/wiki/File:Periorbital_fungal_infection_known_as_mucormycosis,_or_phycomycosis_PHIL_2831_lores.jpg", lic: "Public domain" })}
${fig({ title: "Aspergilloma on CT", src: "images/aspergilloma-ct.jpg", mod: "CT chest, axial", ctx: "Patient with an old lung cavity", loc: "Right upper lobe", find: "A mass lying within a cavity in the right upper lobe", interp: "Fungus ball (aspergilloma) in a pre-existing cavity (Merck)", by: "Yale Rosen", page: "https://commons.wikimedia.org/wiki/File:Aspergilloma_CT_scan_(5390986264).jpg", lic: "CC BY-SA 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected invasive mould", [F.d("Necrotic nose/palate, eye swelling + diabetes or steroids?"), F.a, F.b([["Yes", F.e("Mucor: fix glucose, biopsy, debride, liposomal amphotericin")], ["No", F.e("Neutropenic with lung nodules: CT, galactomannan")]]), F.a, F.d("Aspergillus likely?"), F.a, F.b([["Yes", F.ok("Voriconazole / isavuconazole / posaconazole")], ["Unclear", F.ok("Amphotericin covers both until biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Voriconazole for mucormycosis", "No activity; breakthrough infection (CDC)", "Amphotericin"],
["Waiting for culture", "Often negative; delay kills", "Biopsy and treat"],
["Antifungal without surgery for Mucor", "Necrotic tissue not reached", "Early debridement"],
["Negative galactomannan = no mould", "Insensitive; Mucor never positive", "Clinical + CT + biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hyphae of Mucor vs Aspergillus?", "Mucor: broad non-septate, right-angle branching. Aspergillus: narrow septate, acute-angle branching.")}
${qa("Intern/MO", "Main risk factor for rhino-orbital mucormycosis?", "Uncontrolled diabetes or ketoacidosis.")}
${qa("Specialist", "Why avoid voriconazole when Mucor is possible?", "It lacks activity against Mucorales (CDC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Aspergillosis. Nov 2025. <a href="https://www.merckmanuals.com/professional/infectious-diseases/fungal-infections/aspergillosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Mucormycosis. <a href="https://www.merckmanuals.com/professional/infectious-diseases/fungal-infections/mucormycosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Centers for Disease Control and Prevention. Clinical overview of mucormycosis. <a href="https://www.cdc.gov/mucormycosis/hcp/clinical-overview/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-5">Centers for Disease Control and Prevention. Clinical overview of aspergillosis. Oct 2026. <a href="https://www.cdc.gov/aspergillosis/hcp/clinical-overview/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='unv'>No section</span>", "NEML checked (liposomal amphotericin)"],
["India ICMR/MoHFW advisory", "<span class='unv'>Not read</span>", "403"],
["Merck aspergillosis + mucormycosis", "<span class='pass'>Read directly</span>", ""],
["CDC aspergillosis + mucormycosis", "<span class='pass'>Read directly</span>", "2026"],
["Drug choice", "<span class='pass'>2 sources</span>", "Merck + CDC"],
["Doses", "<span class='unv'>Not read</span>", "No source gave doses"],
["Calculator", "<span class='pass'>Tested</span>", "mouldplan"]], "qc")}` }
]
});
