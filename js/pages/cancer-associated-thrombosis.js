/* Cancer-associated thrombosis (VTE in cancer). NEW page (batch N-137, 22 Dec 2026, scheduled run).
   Sources read directly: NICE NG158 recommendations (active cancer definition; DOAC for active cancer with proximal DVT/PE; if unsuitable
   LMWH alone or LMWH + VKA; 3–6 months then review; tumour site, interactions, bleeding risk; no routine cancer search in unprovoked VTE beyond
   history, exam, basic bloods); Merck DVT (Douketis, Jan 2026, updated May 2026 — 1–5% of cancer patients/year; pancreatic, brain,
   haematological, lung, ovarian highest; Wells active cancer item); ASCO 2023 guideline update abstract (Key — apixaban strong for treatment;
   apixaban/rivaroxaban weak for extended post-surgical prophylaxis); Caravaggio abstract (apixaban 10 mg BD × 7 d then 5 mg BD vs dalteparin
   200 IU/kg then 150 IU/kg; 6 months; non-inferior, no excess major bleeding); CLOT abstract (dalteparin vs coumarin: recurrence 9% vs 17%);
   Hokusai VTE Cancer record; AVERT abstract (apixaban 2.5 mg BD, Khorana ≥ 2, VTE 4.2% vs 10.2%, more major bleeding); Khorana 2008 abstract
   (score items and risk bands). Bhutan: STG 2024 no VTE section; NEML 2025 apixaban 2.5 mg tablet only (NRH/RRH), enoxaparin 60 mg/0.6 mL (DH with specialist),
   heparin, warfarin; rivaroxaban, edoxaban, dalteparin, dabigatran not listed. Marked LB.exp: rivaroxaban/edoxaban regimens beyond NICE
   wording, platelet thresholds, CrCl cut-offs, ESC/ASH/ITAC positions (via summaries in the 16 Dec claim). */
registerPage({
id: "cancer-associated-thrombosis",
title: "Cancer-Associated Thrombosis",
subtitle: "Cancer and its treatment make blood clot: deep vein thrombosis and pulmonary embolism are a leading cause of death in cancer patients. Treat for at least 3–6 months — apixaban or LMWH in most — and continue while the cancer is active; choose by tumour site, bleeding risk, kidney function and drug interactions",
age: "Adults", specs: ["onc", "medicine"],
keywords: ["cancer associated thrombosis", "cancer associated VTE", "malignancy DVT", "cancer pulmonary embolism", "Trousseau", "Khorana score", "thromboprophylaxis chemotherapy", "apixaban cancer", "LMWH cancer", "dalteparin", "enoxaparin", "edoxaban", "rivaroxaban", "catheter thrombosis", "incidental pulmonary embolism", "Caravaggio", "AVERT"],
related: ["vte-adult","oncology-emergencies","febrile-neutropenia","chemo-symptoms","palliative-care","ugib-adult","cancer-survivorship"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">About <b>1–5% of people with cancer develop venous thromboembolism each year</b>, most with pancreatic, brain, haematological, lung and ovarian cancers (Merck).${r(8)} For active cancer with proximal DVT or PE, NICE advises considering a <b>DOAC</b>, otherwise LMWH, for 3–6 months then review.${r(1)} ASCO 2023 adds <b>apixaban</b> as a strongly recommended treatment option.${r(2)}</p>
<div class="glance">
<div><h4>Active cancer</h4><p>Treatment ongoing, within 6 months, or palliative (NICE).${r(1)}</p></div>
<div><h4>First choice</h4><p>${dr("apixaban")} 10 mg BD × 7 days, then 5 mg BD.${r(3)}</p></div>
<div><h4>Use LMWH</h4><p>GI/GU tumour in place, bleeding, vomiting, interactions, CrCl &lt; 30.</p></div>
<div><h4>Duration</h4><p>3–6 months minimum; continue while cancer active.${r(1)}${r(2)}</p></div>
<div><h4>Prophylaxis</h4><p>Ambulatory Khorana ≥ 2: consider apixaban 2.5 mg BD.${r(6)}</p></div>
<div><h4>Warfarin</h4><p>Less effective in cancer — recurrence 17% vs 9% with LMWH.${r(5)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no VTE section. NEML 2025 lists <b>${dr("apixaban")} as a 2.5 mg tablet only</b> (national and regional referral hospitals; 10 mg = 4 tablets, 5 mg = 2 tablets), ${dr("enoxaparin")} 60 mg/0.6 mL prefilled syringes (district hospitals with a medical specialist, gynaecologist or surgeon), ${dr("heparin_ufh")} and ${dr("warfarin")} (where INR testing exists); rivaroxaban, edoxaban and dalteparin are not listed ${r(9)}. So in Bhutan: <b>apixaban</b> for most; <b>enoxaparin</b> for luminal GI/GU tumours, vomiting or interactions; warfarin only if neither is possible ${LB.loc()}. Oncology is centred at JDWNRH; many patients come back from treatment in India on anticoagulants — check which drug and dose ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Who is at risk", html: `
${tbl(["Factor", "Examples", "Source"], [
["Cancer site", "Very high: stomach, pancreas. High: lung, lymphoma, gynaecological, bladder, testicular", "Khorana 2008"],
["Highest annual VTE rates", "Pancreatic, brain, haematological, lung, ovarian", "Merck"],
["Treatment", "Chemotherapy, hormonal therapy, anti-angiogenics, surgery, central venous catheters " + LB.exp(), "Expert"],
["Patient", "Older age, previous VTE, immobility, obesity, infection", "Merck; Khorana"],
["Blood counts", "Platelets ≥ 350, Hb &lt; 100 g/L, WBC &gt; 11 before chemotherapy", "Khorana 2008"]])}
<h3>Khorana score (outpatients starting chemotherapy)</h3>
${tbl(["Item", "Points"], [
["Very high-risk site (stomach, pancreas)", "2"],
["High-risk site (lung, lymphoma, gynaecological, bladder, testicular)", "1"],
["Platelets ≥ 350 × 10⁹/L before chemotherapy", "1"],
["Haemoglobin &lt; 100 g/L or erythropoiesis-stimulating agent", "1"],
["WBC &gt; 11 × 10⁹/L before chemotherapy", "1"],
["BMI ≥ 35", "1"]])}
<p>VTE over ~2.5 months: score 0 ≈ 0.3–0.8%; 1–2 ≈ 2%; ≥ 3 ≈ 7% (Khorana 2008).${r(7)} AVERT used ≥ 2 to select patients for prophylaxis.${r(6)}</p>
` },

{ id: "patho", title: "Why cancer clots", html: `
${F.chart("Virchow's triad in cancer", [F.s("Tumour cells release tissue factor and procoagulant microparticles " + LB.exp()), F.a, F.s("Stasis: immobility, bulky tumours compressing veins, surgery"), F.a, F.s("Vessel injury: catheters, chemotherapy, radiotherapy"), F.a, F.e("DVT, PE, catheter thrombosis, visceral (portal/mesenteric) thrombosis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE NG158 (2020)", "ASCO 2023", "This guide (Bhutan)"], [
["First-line treatment", "Consider a DOAC; if unsuitable LMWH or LMWH + VKA", "LMWH, edoxaban, rivaroxaban or apixaban; apixaban strong recommendation", "Apixaban (NEML); enoxaparin when DOAC unsuitable"],
["DOAC after LMWH lead-in", "NICE lists LMWH ≥ 5 days then dabigatran or edoxaban as option", "Edoxaban after ≥ 5 days LMWH (Hokusai)", "Not available in Bhutan"],
["Duration", "3–6 months, then review", "At least 6 months; longer if active cancer", "≥ 6 months while cancer active"],
["GI/GU luminal tumours", "Consider tumour site", "Caution with DOACs — bleeding " + LB.exp(), "LMWH preferred"],
["Ambulatory prophylaxis", "Not covered", "Offer to high-risk (Khorana ≥ 2) if bleeding risk low " + LB.exp("ASCO 2019 wording"), "Consider apixaban 2.5 mg BD case by case"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Leg swelling, pain, redness; arm swelling with a central line or PICC.</li>
<li>Breathlessness, pleuritic pain, tachycardia, hypoxia, collapse (PE).</li>
<li>Incidental PE on staging CT — treat like symptomatic PE ${LB.exp()} (Caravaggio included incidental events).${r(3)}</li>
<li>Recurrent or unusual-site clots (migratory superficial thrombophlebitis — Trousseau) may be the first sign of cancer ${LB.exp()}.</li>
</ul>
<h3>The typical patient</h3>
<p>Ap Ugyen, 58, on chemotherapy for lung cancer at JDWNRH, has a swollen left calf for 3 days. Ultrasound shows a popliteal DVT. Platelets 210, creatinine normal (CrCl 72 mL/min), no bleeding, no vomiting. <b>Cancer-associated proximal DVT</b> — he starts apixaban 10 mg twice daily for 7 days then 5 mg twice daily, planned for at least 6 months and reviewed while he remains on treatment. Oncology checks interactions with his chemotherapy.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Lymphoedema / tumour compressing veins", "Ultrasound; may coexist"],
["Cellulitis", "Fever, spreading redness; ultrasound if doubt"],
["Baker's cyst rupture", "Ultrasound"],
["Pleural effusion, pneumonia, tumour progression (breathlessness)", "CT pulmonary angiogram"],
["Superior vena cava obstruction", "Face/arm swelling, distended neck veins (see oncology-emergencies)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Compression ultrasound", "DVT diagnosis"],
["CT pulmonary angiogram", "PE; V/Q if CT not possible " + LB.exp()],
["D-dimer", "Often raised in cancer — a negative result helps, a positive one does not (Merck)"],
["FBC (platelets), creatinine/CrCl, LFT, PT/APTT", "Before anticoagulation; NICE baseline bloods"],
["Wells score", "Active cancer counts 1 point (Merck)"]])}
` },

{ id: "staging", title: "Cancer VTE treatment and prophylaxis tool", html: `
<p>Choose treatment or prophylaxis, enter weight, CrCl and platelets, and tick risk features: the tool suggests drug, dose and duration.</p>
<div class="calc" data-calc="catplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>Treatment of confirmed DVT/PE</h3>
<ol>
<li>Assess bleeding risk, platelets, renal function, tumour site and interactions (NICE).${r(1)}</li>
<li>Choose: <b>apixaban</b> (Caravaggio: non-inferior to dalteparin, no excess major bleeding)${r(3)} or <b>LMWH</b> (CLOT: halved recurrence vs warfarin).${r(5)}</li>
<li>Prefer LMWH with unresected luminal GI/GU cancer, recent GI bleeding, vomiting/malabsorption, strong CYP3A4/P-gp interacting drugs, CrCl &lt; 30 ${LB.exp()}.</li>
<li>Treat for 3–6 months then review (NICE); ASCO: at least 6 months, continue while the cancer is active or treated.${r(1)}${r(2)}</li>
<li>Thrombolysis only for massive PE with low bleeding risk; IVC filter only when anticoagulation is contraindicated ${LB.exp()} (see vte-adult).</li>
</ol>
<h3>Prevention</h3>
<ul>
<li>Hospitalised cancer patients: pharmacological prophylaxis unless contraindicated ${LB.exp()}.</li>
<li>After cancer surgery: extended prophylaxis (LMWH; apixaban or rivaroxaban weak option, ASCO 2023).${r(2)}</li>
<li>Ambulatory patients starting chemotherapy with Khorana ≥ 2: apixaban 2.5 mg BD reduced VTE from 10.2% to 4.2%, with more major bleeding (AVERT) — discuss.${r(6)}</li>
</ul>
<h3>Platelets low (chemotherapy)</h3>
<p>Full dose usually when platelets ≥ 50; reduce or pause when lower; specialist decision ${LB.exp()}.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Source"], [
[dr("apixaban"), "Treatment: 10 mg BD × 7 days (4 × 2.5 mg tablets each dose), then 5 mg BD (2 tablets each dose; 6 months in trial). Prophylaxis: 2.5 mg BD (1 tablet)", "Caravaggio; AVERT; ASCO 2023"],
[dr("enoxaparin"), "1 mg/kg SC every 12 h (or 1.5 mg/kg daily) " + LB.exp("cancer-specific"), "vte-adult page; expert"],
["Dalteparin", "200 IU/kg SC daily × 1 month, then ~150 IU/kg daily (not on NEML)", "CLOT; Caravaggio"],
["Edoxaban", "60 mg daily after ≥ 5 days LMWH (not on NEML) " + LB.exp("dose"), "NICE (LMWH then edoxaban); Hokusai"],
["Rivaroxaban", "15 mg BD × 21 days, then 20 mg daily (not on NEML) " + LB.exp(), "ASCO option"],
[dr("warfarin"), "Target INR 2–3 with LMWH ≥ 5 days until INR ≥ 2 twice — only if others unsuitable", "NICE; CLOT"],
[dr("heparin_ufh"), "Unfractionated — severe renal failure or high bleeding risk (short half-life) " + LB.exp(), "Expert"]])}
<p>Interactions: some chemotherapy, azole antifungals, rifampicin, carbamazepine/phenytoin alter DOAC levels — check with pharmacy ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Brain tumour / metastases", "Anticoagulation usually still given; bleeding risk higher with some tumours " + LB.exp()],
["Catheter-related thrombosis", "Anticoagulate; keep line if working and needed " + LB.exp()],
["Thrombocytopenia", "Dose adjust below 50 " + LB.exp()],
["Renal impairment", "CrCl &lt; 30: LMWH dose-adjusted or UFH " + LB.exp()],
["Palliative, last weeks", "Discuss stopping; comfort first (see last-days-of-life)"],
["Cancer in remission", "Treat like non-cancer VTE (NICE)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Recurrent clot on apixaban", "Check adherence/interactions; switch to LMWH or increase LMWH dose " + LB.exp()],
["Vomiting with chemotherapy", "LMWH until oral intake reliable"],
["Stomach cancer in place, Hb falling", "LMWH; endoscopy; balance risks with oncology"],
["Cannot afford or inject LMWH at home", "Apixaban (NEML) if suitable; teach family injections " + LB.loc()],
["Unprovoked DVT, no known cancer", "History, examination, basic bloods; no extensive cancer search unless symptoms (NICE; Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Recurrent VTE", "Higher than non-cancer; warfarin worse (CLOT)"],
["Major bleeding", "Higher with anticoagulation in cancer; DOAC GI bleeding with luminal tumours " + LB.exp()],
["Post-thrombotic syndrome", "See vte-adult"],
["Death from PE", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review at 3–6 months (NICE)${r(1)} and at every change in cancer treatment: bleeding, platelets, kidney function, interactions, whether cancer is still active. Continue while the cancer or its treatment is active (ASCO).${r(2)}</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cancer patient with DVT/PE", [F.s("Confirm (ultrasound / CTPA); FBC, CrCl, LFT"), F.a, F.d("Luminal GI/GU tumour, bleeding, vomiting, interactions, CrCl &lt; 30?"), F.a, F.b([["Yes", F.e("Enoxaparin (dose-adjust)")], ["No", F.e("Apixaban 10 mg BD × 7 d → 5 mg BD")]]), F.a, F.e("≥ 6 months; continue while cancer active; review each treatment change")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Stopping at 3 months while cancer is active", "Recurrence", "Continue while active (ASCO)"],
["Warfarin as first choice", "Twice the recurrence (CLOT)", "Apixaban or LMWH"],
["DOAC with bleeding gastric tumour", "Major GI bleed", "LMWH"],
["Ignoring incidental PE on CT", "Same risk as symptomatic", "Treat"],
["Full dose with platelets 30", "Bleeding", "Specialist dose adjustment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the five Khorana variables.", "Cancer site, platelets ≥ 350, Hb &lt; 100 g/L or ESA, WBC &gt; 11, BMI ≥ 35.")}
${qa("Student", "Define active cancer (NICE).", "Treatment ongoing, within the last 6 months, or palliative.")}
${qa("Intern/MO", "Apixaban dose for cancer-associated PE?", "10 mg twice daily for 7 days, then 5 mg twice daily (Caravaggio; ASCO). With the Bhutan 2.5 mg tablet: 4 tablets, then 2 tablets, each dose.")}
${qa("Intern/MO", "Which anticoagulant for DVT in unresected stomach cancer?", "LMWH — DOACs raise GI bleeding with luminal tumours.")}
${qa("Specialist", "What did AVERT show?", "Apixaban 2.5 mg BD in Khorana ≥ 2 outpatients: VTE 4.2% vs 10.2%, more major bleeding.")}
${qa("Specialist", "What did CLOT show?", "Dalteparin halved recurrent VTE vs coumarin (9% vs 17%) without more bleeding.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158, 2020, updated 2023). <a href="https://www.nice.org.uk/guidance/ng158/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Key NS, Khorana AA, Kuderer NM, et al. Venous thromboembolism prophylaxis and treatment in patients with cancer: ASCO guideline update. J Clin Oncol 2023;41:3063–3071. doi:<a href="https://doi.org/10.1200/JCO.23.00294" target="_blank" rel="noopener">10.1200/JCO.23.00294</a></li>
<li id="ref-3">Agnelli G, Becattini C, Meyer G, et al. Apixaban for the treatment of venous thromboembolism associated with cancer (Caravaggio). N Engl J Med 2020;382:1599–1607. doi:<a href="https://doi.org/10.1056/NEJMoa1915103" target="_blank" rel="noopener">10.1056/NEJMoa1915103</a></li>
<li id="ref-4">Raskob GE, van Es N, Verhamme P, et al. Edoxaban for the treatment of cancer-associated venous thromboembolism (Hokusai VTE Cancer). N Engl J Med 2018;378:615–624. doi:<a href="https://doi.org/10.1056/NEJMoa1711948" target="_blank" rel="noopener">10.1056/NEJMoa1711948</a></li>
<li id="ref-5">Lee AY, Levine MN, Baker RI, et al. Low-molecular-weight heparin versus a coumarin for the prevention of recurrent venous thromboembolism in patients with cancer (CLOT). N Engl J Med 2003;349:146–153. doi:<a href="https://doi.org/10.1056/NEJMoa025313" target="_blank" rel="noopener">10.1056/NEJMoa025313</a></li>
<li id="ref-6">Carrier M, Abou-Nassar K, Mallick R, et al. Apixaban to prevent venous thromboembolism in patients with cancer (AVERT). N Engl J Med 2019;380:711–719. doi:<a href="https://doi.org/10.1056/NEJMoa1814468" target="_blank" rel="noopener">10.1056/NEJMoa1814468</a></li>
<li id="ref-7">Khorana AA, Kuderer NM, Culakova E, Lyman GH, Francis CW. Development and validation of a predictive model for chemotherapy-associated thrombosis. Blood 2008;111:4902–4907. doi:<a href="https://doi.org/10.1182/blood-2007-10-116327" target="_blank" rel="noopener">10.1182/blood-2007-10-116327</a></li>
<li id="ref-8">Merck Manual Professional Version. Deep venous thrombosis (Douketis, Jan 2026; updated May 2026). <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/peripheral-venous-disorders/deep-venous-thrombosis-dvt" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-9">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE NG158", "<span class='pass'>Read directly</span>", "Active cancer, DOAC, duration"],
["ASCO 2023", "<span class='pass'>Abstract read</span>", "Apixaban strong"],
["Caravaggio, CLOT, AVERT, Khorana", "<span class='pass'>Abstracts read</span>", "Doses, outcomes, score"],
["Merck DVT", "<span class='pass'>Read directly</span>", "Epidemiology"],
["Apixaban dose", "<span class='pass'>Two sources</span>", "Caravaggio + vte-adult/NICE-era practice"],
["Rivaroxaban, edoxaban doses; platelet/CrCl rules", "<span class='warn'>Not read</span>", "Marked expert"],
["Bhutan NEML", "<span class='pass'>Read directly</span>", "Apixaban 2.5 mg tablet, enoxaparin, heparin, warfarin"],
["Calculator", "<span class='pass'>Tested</span>", "catplan"]], "qc")}` }
]
});
