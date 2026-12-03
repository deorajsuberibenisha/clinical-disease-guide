/* Haemoptysis — approach (adults, with notes for children). NEW disease (batch N-8, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Hemoptysis (Dezube, reviewed Nov 2025) read in browser (causes, true vs
   pseudo-haemoptysis, red flags, testing, massive haemoptysis: protect the good lung, reverse coagulopathy, TXA, bronchial artery
   embolisation, rigid bronchoscopy, surgery); Wand et al., Chest 2018 inhaled tranexamic acid RCT (abstract, Europe PMC); Ye et al.,
   Lung 2025 nebulised TXA review (citation); O'Gurek & Choi, Am Fam Physician 2022 (cited via Merck); Bhutan STG 2024 (haemoptysis
   listed under TB, bronchiectasis, lung cancer); Bhutan TB guideline brief (Xpert for presumptive TB); Bhutan NEML 2025 (tranexamic
   acid 250 mg tablet and 100 mg/mL injection; vitamin K). */
registerPage({
id: "haemoptysis-adult",
title: "Haemoptysis (Coughing Blood): Approach",
subtitle: "Coughing up blood is frightening but usually minor. In Bhutan, think tuberculosis first, then bronchiectasis, pneumonia and lung cancer. Confirm it really comes from the lungs, judge how much and how fast, protect the airway in massive bleeding, test for TB, image the chest, and treat the cause",
age: "Adults (notes for children)", specs: ["resp", "medicine", "emerg", "id"],
keywords: ["haemoptysis", "hemoptysis", "coughing blood", "blood in sputum", "massive haemoptysis", "life-threatening haemoptysis", "pseudohaemoptysis", "haematemesis", "tuberculosis", "bronchiectasis", "lung cancer", "aspergilloma", "mitral stenosis", "pulmonary embolism", "tranexamic acid", "nebulised tranexamic acid", "bronchial artery embolisation", "bronchoscopy"],
related: ["tb-adult", "bronchiectasis-adult", "lung-cancer-adult", "pneumonia-adult", "lung-abscess-adult", "vte-adult", "rhd-adult", "bleeding-adult", "epistaxis-adult", "ugib-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Haemoptysis is blood coughed up from below the vocal cords. Streaks in sputum with a chest infection are common and settle. Large or repeated bleeding, especially with weight loss or night sweats, needs a search for TB, bronchiectasis or cancer. Massive haemoptysis kills by drowning the other lung, not by blood loss.</p>
<div class="glance">
<div><h4>Is it from the lung?</h4><p>Frothy, bright red, with cough = lung. Dark, coffee-ground, with vomiting = stomach. Nose bleed trickling back = pseudo-haemoptysis (Merck).</p></div>
<div><h4>How much?</h4><p>Streaks · cupfuls · <b>massive</b> (often over 200 mL in 24 h, or any amount with breathing difficulty or low BP).</p></div>
<div><h4>Bhutan causes</h4><p><b>TB</b> (active or old cavity), bronchiectasis, pneumonia/lung abscess, lung cancer, mitral stenosis, PE.</p></div>
<div><h4>Test</h4><p>Chest X-ray, <b>sputum Xpert</b>, FBC, platelets, clotting; CT and bronchoscopy if unexplained.</p></div>
<div><h4>Massive</h4><p>Bleeding side <b>down</b>, oxygen, suction, IV access, cross-match, reverse anticoagulants, ${dr("tranexamic_acid", "tranexamic acid")}, urgent referral.</p></div>
<div><h4>Non-massive</h4><p>Treat the cause; nebulised tranexamic acid 500 mg three times daily stopped bleeding faster in a trial.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 lists haemoptysis as a feature of tuberculosis, bronchiectasis and lung cancer; every patient with cough and haemoptysis is presumptive TB and needs sputum Xpert (Bhutan TB guideline). NEML 2025 has <b>tranexamic acid 250 mg tablets and 100 mg/mL injection</b>, vitamin K and blood products at hospitals with blood banks. CT is available at JDWNRH and regional referral hospitals; bronchoscopy at JDWNRH; bronchial artery embolisation is not routinely available — massive haemoptysis may need referral outside Bhutan after stabilisation. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Causes", "Clues"], [
["<b>Infection</b>", "<b>Tuberculosis</b> (active, or bleeding from an old cavity), pneumonia, lung abscess, acute bronchitis, aspergilloma in an old TB cavity", "Cough, fever, night sweats, weight loss; Bhutan's commonest serious cause"],
["<b>Airway disease</b>", "Bronchiectasis (often post-TB), COPD/chronic bronchitis", "Daily purulent sputum, recurrent bleeds"],
["<b>Cancer</b>", "Lung cancer (smokers 40 pack-years or more), bronchial carcinoid", "Age over 40, smoking, weight loss, persistent bleeding"],
["<b>Cardiovascular</b>", "Mitral stenosis (rheumatic), heart failure, pulmonary embolism, AV malformation", "Murmur, breathlessness, leg swelling, recent immobility"],
["<b>Bleeding problems</b>", "Anticoagulants, antiplatelets, thrombocytopenia, liver disease, snakebite coagulopathy", "Bruising, other bleeding sites"],
["<b>Vasculitis</b>", "Granulomatosis with polyangiitis, anti-GBM disease, lupus", "Blood in urine, kidney failure, nasal lesions"],
["<b>Other</b>", "Trauma, foreign body (children), endometriosis (with menses)", "History"]])}
<p>Merck: bronchitis, bronchiectasis, TB, necrotising pneumonia and COPD cause most adult cases; bronchogenic cancer, bronchiectasis, TB and pneumonia cause most massive bleeds; in children, lower respiratory infection and foreign body.${r(1)} Up to half of minor haemoptysis remains unexplained and usually settles within 6 months.${r(1)}</p>
` },

{ id: "patho", title: "Where the blood comes from", html: `
${F.chart("Haemoptysis", [F.s("Lungs have two circulations"), F.a, F.s("Pulmonary arteries: low pressure, gas exchange"), F.a, F.s("Bronchial arteries (from the aorta): high pressure, less than 5% of flow"), F.a, F.e("Most haemoptysis comes from inflamed or enlarged bronchial arteries (TB, bronchiectasis, cancer)"), F.a, F.e("Massive bleeding floods the airways → asphyxia"), F.a, F.ok("Embolising the bronchial artery stops most massive bleeds")])}
<p>Mitral stenosis raises pulmonary venous pressure and can rupture bronchial veins (Merck).${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "Evidence", "This guide (Bhutan)"], [
["Definition of 'massive'", "Life-threatening bleeding; volume thresholds vary", "Trials often use over 200 mL/24 h", "Any bleeding with airway compromise, hypoxia or shock — or over 200 mL/24 h"],
["Tranexamic acid", "IV or inhaled can promote haemostasis", "Wand 2018: nebulised 500 mg three times daily — 96% vs 50% stopped within 5 days in non-massive bleeding", "Nebulised (injection solution via nebuliser) for non-massive; IV in massive"],
["Definitive control of massive bleeding", "Bronchial artery embolisation preferred (success up to 90%)", "—", "Stabilise and refer; embolisation not routinely available in Bhutan"],
["First tests", "Chest imaging always; CT and bronchoscopy if abnormal or unexplained", "—", "CXR + sputum Xpert first (TB setting)"]])}
<p>Merck;${r(1)} Wand 2018;${r(2)} nebulised TXA review 2025.${r(3)}</p>
` },

{ id: "presentation", title: "Assessment", html: `
<h3>History</h3>
<ul><li>Onset, amount (streaks, teaspoon, cup), how often; cough first?</li><li>Fever, night sweats, weight loss, contact with TB, previous TB treatment.</li><li>Smoking (pack-years), daily sputum, recurrent chest infections.</li><li>Breathlessness, chest pain, leg swelling, recent immobility (PE); rheumatic fever history (mitral stenosis).</li><li>Nosebleeds, vomiting blood, liver disease; anticoagulants or antiplatelets; blood in urine.</li></ul>
<h3>True haemoptysis vs mimics (Merck)</h3>
${tbl(["Feature", "Haemoptysis", "Haematemesis", "Pseudo-haemoptysis"], [["Preceded by", "Cough", "Nausea, vomiting", "Nosebleed, post-nasal drip"], ["Appearance", "Bright red, frothy, mixed with sputum", "Dark, coffee-ground, with food", "Blood from the nose or mouth"], ["pH", "Alkaline", "Acid", "—"]])}
<h3>Examination</h3>
<ul><li>Pulse, BP, RR, SpO₂, distress; nose and mouth (source of bleeding).</li><li>Chest: crackles, wheeze, reduced breath sounds; lymph nodes; clubbing.</li><li>Heart: mitral stenosis murmur; legs for DVT; skin for bruising or telangiectasia.</li></ul>
${box("red", "Red flags (Merck)", `<ul><li>Massive haemoptysis; breathlessness at rest, low SpO₂</li><li>Weight loss, malaise, heavy smoking</li><li>Reduced breath sounds; back pain; tracheostomy</li></ul>`)}
<h3>The typical patient</h3>
<p>Karma, 45, a farmer treated for TB 8 years ago, coughs up about half a cup of bright red blood twice in a day. He is not breathless; SpO₂ 95%, BP normal. X-ray shows an old right upper-lobe cavity with a round mass inside. Sputum Xpert is negative. <b>Haemoptysis from an aspergilloma in an old TB cavity</b>: admitted, lying on his right side, tranexamic acid nebulised 500 mg three times daily, cross-matched, Aspergillus serology and CT arranged at JDWNRH; surgery is discussed because of recurrent bleeding.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Mimic", "How to tell"], [
["Epistaxis or gum bleeding", "Look in the nose and mouth"],
["Upper GI bleeding", "Vomiting, coffee-ground material, melaena — see UGI bleeding"],
["Red food or drink, rifampicin-coloured sputum", "Not blood on testing"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Chest X-ray (always)", "Cavity, mass, consolidation, bronchiectasis, heart shape"],
["<b>Sputum Xpert MTB/RIF</b> (and smear, culture)", "TB — mandatory in Bhutan for cough with haemoptysis"],
["FBC, platelets, PT/INR, APTT, group and cross-match", "Anaemia, bleeding disorder, transfusion"],
["Creatinine, urinalysis", "Pulmonary–renal syndrome"],
["CT chest (contrast or CT angiography)", "Abnormal X-ray, unexplained bleeding, massive bleeding — locates site and cause"],
["CT pulmonary angiography", "Suspected PE"],
["Bronchoscopy", "Persistent or unexplained bleeding, suspected cancer, to locate the bleeding side"],
["Echocardiography", "Mitral stenosis, heart failure"],
["Aspergillus serology", "Mass in an old cavity"]])}
` },

{ id: "staging", title: "Severity and plan tool", html: `
<p>Grade the bleed and get the first steps. Volumes are estimates — 1 cup is about 200 mL.</p>
<div class="calc" data-calc="haemoptysisplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>Massive haemoptysis (Merck)</h3>
<ol><li>Call for help; oxygen; suction; <b>lie the patient with the bleeding side down</b> (if known) to protect the good lung.</li><li>Two large IV cannulas; cross-match; transfuse for shock.</li><li>Reverse anticoagulation and correct clotting (vitamin K, plasma, platelets).</li><li>${dr("tranexamic_acid", "Tranexamic acid")} IV (1 g slowly; injection 100 mg/mL) — repeat 8-hourly as needed.</li><li>Airway: if the patient cannot clear blood, intubate with a large tube (into the good lung if possible) — senior anaesthetist.</li><li>Urgent transfer to JDWNRH for bronchoscopy; arrange referral for bronchial artery embolisation or surgery when bleeding continues.</li></ol>
<h3>Non-massive haemoptysis</h3>
<ul><li>Treat the cause: TB treatment, antibiotics for bronchiectasis exacerbations or lung abscess, heart failure or mitral stenosis treatment, anticoagulant review.</li><li>Nebulised tranexamic acid 500 mg three times daily (injection solution 5 mL of 100 mg/mL via nebuliser) shortened bleeding in a trial of non-massive haemoptysis (Wand 2018).</li><li>Oral tranexamic acid 1 g three times daily is used in recurrent minor bleeding (expert practice).</li><li>Cough suppression (e.g. codeine) can reduce re-bleeding in persistent cough, if no respiratory failure.</li><li>Investigate further if the cause is unclear or bleeding recurs: CT and bronchoscopy, especially in smokers over 40.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("tranexamic_acid", "Tranexamic acid 100 mg/mL injection"), "IV 1 g slowly, repeat 8-hourly if needed; nebulised 500 mg (5 mL) three times daily", "Inhaled dose from Wand 2018; avoid in active thromboembolism"],
["Tranexamic acid 250 mg tablet", "1 g (4 tablets) three times daily", "Recurrent minor bleeding"],
[dr("vitamin_k", "Vitamin K"), "10 mg IV slowly for warfarin reversal", "With plasma if bleeding is severe"],
["Antibiotics / TB treatment", "As per cause", "See TB, bronchiectasis, pneumonia pages"]])}
<p>Inhaled TXA dose: Wand 2018 RCT.${r(2)} IV and oral doses are standard labelling and practice; not given in Merck.${r(1)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Children</b>", "Usually lower respiratory infection or <b>inhaled foreign body</b> (Merck); also TB and bronchiectasis; consider bronchoscopy early"],
["<b>Pregnancy</b>", "Mitral stenosis can present with haemoptysis and breathlessness — echo; PE"],
["<b>People with HIV</b>", "TB (including smear-negative), fungal infection, Kaposi sarcoma"],
["<b>On anticoagulants</b>", "Check INR; reverse if severe; look for an underlying lesion anyway"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Massive bleeding at a district hospital", "Bleeding side down, oxygen, suction, IV tranexamic acid, blood; escort with suction and airway kit during transfer"],
["Repeated small bleeds after TB cure", "Think aspergilloma or bronchiectasis — CT, Aspergillus serology; do not restart TB drugs without proof of TB"],
["Sputum Xpert negative, smoker of 50 with weight loss", "CT and bronchoscopy for cancer"],
["Bleeding with blood in urine and kidney failure", "Pulmonary–renal syndrome — urgent referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Asphyxia (the main cause of death), hypoxia, aspiration pneumonia.</li><li>Shock and anaemia with large bleeds.</li><li>Recurrence — common with aspergilloma, bronchiectasis and cancer.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Review results of Xpert, culture and CT; complete TB or cause-specific treatment.</li><li>Persistent or recurrent bleeding: CT and bronchoscopy even if the first X-ray was normal.</li><li>Smoking cessation.</li></ul>
` },

{ id: "images", title: "Images", html: `
<div class="pair">
${fig({ title: "Cavitary pulmonary TB", src: "images/tb-cxr-advanced.jpg", mod: "Chest X-ray", ctx: "Adult with advanced pulmonary TB", loc: "Both lungs, right apex", find: "Bilateral infiltrates and a thick-walled right apical cavity", interp: "Cavities bleed — TB is Bhutan's commonest serious cause of haemoptysis", by: "CDC Public Health Image Library (PHIL #2543)", page: "https://commons.wikimedia.org/wiki/File:Tuberculosis-x-ray-1.jpg", lic: "Public domain" })}
${fig({ title: "Bronchiectasis", src: "images/bronchiectasis-cxr-ct.jpg", mod: "Chest radiograph and CT", ctx: "Recurrent infections", loc: "Both lower lobes", find: "Thick-walled, dilated bronchi", interp: "A common cause of recurrent haemoptysis, often after TB", by: "Hellerhoff", page: "https://commons.wikimedia.org/wiki/File:Bronchiektasen_67W_-_CR_pa_und_CT_-_001.jpg", lic: "CC BY-SA 4.0" })}
</div>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Coughing blood", [F.d("From the lung? (cough, frothy, bright)"), F.a, F.b([["No", F.ok("Nose/mouth or GI source — treat that")], ["Yes", F.d("Massive or unstable?")]]), F.a, F.b([["Yes", F.e("Bleeding side down, O₂, suction, IV access, blood, reverse anticoagulants, IV TXA, airway, urgent referral")], ["No", F.s("CXR, sputum Xpert, FBC, clotting")]]), F.a, F.e("Treat cause; nebulised TXA if bleeding continues"), F.a, F.d("Unexplained or recurrent?"), F.a, F.e("CT ± bronchoscopy")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Lying the patient with the bleeding side up", "Blood floods the good lung", "Bleeding side down"],
["Calling blood-streaked sputum 'just bronchitis' in a TB contact", "Missed TB", "Sputum Xpert"],
["Restarting TB drugs for bleeding from an old cavity", "Wrong diagnosis (aspergilloma)", "CT, culture, serology"],
["Normal X-ray so no further tests in a heavy smoker", "Missed central cancer", "CT and bronchoscopy"],
["Missing a nosebleed", "Unnecessary tests", "Examine nose and mouth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How do you tell haemoptysis from haematemesis?", "Haemoptysis is coughed, bright red and frothy; haematemesis is vomited, dark or coffee-ground, often with food (Merck).")}
${qa("Intern/MO", "Which test is mandatory in Bhutan for cough with haemoptysis?", "Sputum Xpert MTB/RIF (presumptive TB).")}
${qa("Intern/MO", "First position for a patient with massive haemoptysis from the left lung?", "Left side down, to protect the right lung.")}
${qa("Specialist", "What did the 2018 inhaled TXA trial show?", "Nebulised tranexamic acid 500 mg three times daily resolved non-massive haemoptysis within 5 days in 96% vs 50% with placebo.")}
${qa("Specialist", "Preferred definitive treatment for massive haemoptysis?", "Bronchial artery embolisation (success up to about 90%); rigid bronchoscopy and surgery when it fails (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dezube R. Hemoptysis. Merck Manual Professional Version. Reviewed November 2025. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/hemoptysis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Wand O, Guber E, Guber A, et al. Inhaled tranexamic acid for hemoptysis treatment: a randomized controlled trial. Chest 2018;154(6):1379–1384. <a href="https://doi.org/10.1016/j.chest.2018.09.026" target="_blank" rel="noopener">doi:10.1016/j.chest.2018.09.026</a></li>
<li id="ref-3">Ye M, Chen M, Wang C, et al. Nebulized tranexamic acid in the management of hemoptysis: an integrative review. Lung 2025;203(1):28. <a href="https://doi.org/10.1007/s00408-024-00780-5" target="_blank" rel="noopener">doi:10.1007/s00408-024-00780-5</a></li>
<li id="ref-4">O'Gurek D, Choi HYJ. Hemoptysis: evaluation and management. Am Fam Physician 2022;105(2):144–151.</li>
<li id="ref-5">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National guideline for management of tuberculosis; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Causes, evaluation, red flags, massive haemoptysis treatment"],
["Wand 2018 RCT", "<span class='pass'>Read directly</span>", "Abstract (Europe PMC)"],
["IV and oral TXA doses", "<span class='unv'>Not read</span>", "Standard labelling; no haemoptysis guideline read giving these doses"],
["Volume threshold for 'massive'", "<span class='unv'>Not read</span>", "Varies between sources; trial exclusion threshold used"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref, 4 Dec 2026 (Wand, Ye)"],
["Calculator", "<span class='pass'>Tested</span>", "haemoptysisplan"]], "qc")}` }
]
});
