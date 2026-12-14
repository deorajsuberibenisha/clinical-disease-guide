/* Primary immunodeficiency (inborn errors of immunity) and the child with recurrent infections — NEW (batch N-99, 14 Dec 2026).
   Related: hiv-child, hiv-adult, splenectomy-asplenia, bronchiectasis-adult, otitis-child, pneumonia-child, sam-child, immunisation-schedule, nephrotic-child, tb-child, oral-candidiasis, down-child, microdeletion-syndromes.
   Sources read: Bhutan STG 2024 — no immunodeficiency section (grep 0); NEML 2025 — human immunoglobulins section, co-trimoxazole.
   Merck Manual Professional: Approach to the Patient With Suspected Immunodeficiency (when to suspect: severe, complicated, multiple
   sites, refractory, unusual organisms, recurrent with same organism; normal children have up to ~13 respiratory infections in first 2
   years; onset < 6 months suggests T-cell defect; clues — absent tonsils/nodes, delayed cord separation; initial tests CBC with manual
   differential, quantitative Ig, antibody titres, flow cytometry, lymphocyte proliferation; IgG < 200 mg/dL; < 1% B cells → XLA; DHR/NBT;
   CH50; absent thymic shadow; TREC). Overview of Immunodeficiency Disorders (primary vs secondary; secondary most common: HIV,
   malnutrition, drugs, nephrotic, protein-losing enteropathy; treatment — avoid live vaccines incl. BCG/OPV/rotavirus/MMR, irradiated
   CMV-negative blood, prophylactic TMP-SMX, IVIG trough > 600 mg/dL, 800 mg/kg monthly for poor responders, SCIG, HSCT ≥ 80% survival,
   gene therapy). Marked: 10 warning signs list (Jeffrey Modell, not read), IVIG starting dose 400–600 mg/kg, local referral. No image. */
registerPage({
id: "primary-immunodeficiency",
title: "Primary immunodeficiency and recurrent infections",
subtitle: "Inborn errors of the immune system that cause infections which are too frequent, too severe, too hard to clear or caused by unusual germs. Most children with many colds are normal; the task is to spot the few with a real defect early — before live vaccines or permanent lung damage — while first excluding the common secondary causes: HIV, malnutrition, nephrotic syndrome and medicines.",
age: "Infants, children, adults", specs: ["paeds", "medicine", "id"],
keywords: ["primary immunodeficiency", "inborn errors of immunity", "recurrent infections", "SCID", "severe combined immunodeficiency", "X-linked agammaglobulinaemia", "Bruton", "CVID", "common variable immunodeficiency", "IgA deficiency", "chronic granulomatous disease", "leucocyte adhesion deficiency", "DiGeorge", "complement deficiency", "IVIG", "immunoglobulin replacement", "BCG disseminated"],
related: ["hiv-child", "hiv-adult", "splenectomy-asplenia", "bronchiectasis-adult", "otitis-child", "pneumonia-child", "sam-child", "immunisation-schedule", "nephrotic-child", "tb-child", "oral-candidiasis", "microdeletion-syndromes"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect immunodeficiency when infections are <b>severe, complicated, in many sites, refractory to standard treatment, caused by unusual organisms or keep coming back with the same germ</b> (Merck).${r(1)} First tests: <b>FBC with manual differential, IgG/IgA/IgM, vaccine antibody titres, HIV test</b>; then flow cytometry (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Commonest cause</h4><p>Secondary: HIV, malnutrition, drugs.</p></div>
<div><h4>Onset &lt; 6 months</h4><p>T-cell/combined defect (SCID).</p></div>
<div><h4>Onset 6 months–5 y</h4><p>Antibody defect (XLA).</p></div>
<div><h4>Adults</h4><p>CVID — the commonest symptomatic PID.</p></div>
<div><h4>Live vaccines</h4><p>Avoid in T-cell defects (BCG!).</p></div>
<div><h4>Treatment</h4><p>IVIG/SCIG, co-trimoxazole, HSCT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No immunodeficiency section in the Bhutan STG 2024 ${r(3)}. BCG is given at birth in Bhutan, so infants with SCID may present with <b>disseminated BCG (BCG-osis)</b> — an ulcerating BCG site with regional nodes, hepatosplenomegaly and failure to thrive; consider SCID and test HIV ${LB.loc()}. Immunoglobulin levels and flow cytometry are done at JDWNRH or referred to India; human immunoglobulin is on the NEML ${r(3)}. Families with an infant death from infection should have the next baby assessed before BCG ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Group", "Examples", "Typical infections (Merck)"], [
["Antibody (humoral) — most common", "XLA, CVID, selective IgA deficiency, specific antibody deficiency, transient hypogammaglobulinaemia of infancy", "Encapsulated bacteria: otitis, sinusitis, pneumonia, bronchiectasis; enteroviruses, giardia"],
["Cellular / combined", "SCID, DiGeorge (22q11), Wiskott–Aldrich, ataxia–telangiectasia, hyper-IgM", "Pneumocystis, candida, CMV, disseminated BCG; chronic diarrhoea, failure to thrive"],
["Phagocyte", "Chronic granulomatous disease, leucocyte adhesion deficiency, Chédiak–Higashi", "Staph, Serratia, Aspergillus abscesses; delayed cord separation (LAD)"],
["Complement", "Early (C1–C4) or late (C5–C9) deficiency", "Lupus-like disease; recurrent Neisseria (meningococcal) infection"],
["Secondary (most common overall)", "HIV, malnutrition, chemotherapy/steroids, nephrotic syndrome, protein-losing enteropathy, burns, diabetes, asplenia", "Varied"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Recurrent infection", [F.b([["Antibody defect", F.e("No opsonising IgG → bacterial sinopulmonary infections after maternal IgG fades (6–9 months)")], ["T-cell defect", F.e("No cellular immunity → opportunists from birth; live vaccines disseminate")], ["Phagocyte/complement", F.e("Abscesses, fungi; Neisseria")]]), F.a, F.e("Repeated lung damage → bronchiectasis; failure to thrive")])}
<p>Maternal antibodies protect for the first 6–9 months, so infections starting before 6 months point to a T-cell defect (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Common practice", "This guide"], [
["Warning-sign lists", "Pattern-based (severe, complicated, unusual, refractory)", "'10 warning signs' lists " + LB.exp(), "Use pattern; lists as prompts"],
["IVIG target", "Trough IgG > 600 mg/dL; 800 mg/kg monthly for poor responders", "Start 400–600 mg/kg every 3–4 weeks " + LB.exp(), "Specialist-guided"],
["Live vaccines in mild defects", "Some (e.g. specific antibody deficiency) may receive after assessment", "Avoid all if unsure", "Avoid until a specialist decides"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>History: age at onset, type/site/organism of infections, antibiotic courses, hospitalisations, growth, diarrhoea, vaccine reactions (BCG), family history of early deaths or consanguinity (Merck) ${r(1)}.</li>
<li>Examination: growth failure; absent tonsils and nodes despite infections (XLA, SCID); thrush; eczema + petechiae (Wiskott–Aldrich); ataxia and telangiectasia; facial features/hypocalcaemia/heart defect (DiGeorge); scars from abscesses; BCG site.</li>
<li>Normal children may have up to ~13 respiratory infections in the first 2 years, more in day care (Merck).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Cause of recurrent infections", "Clue"], [
["Normal exposure (day care, siblings)", "Mild viral, grows well"],
["HIV", "Test all (see hiv-child)"],
["Malnutrition", "Weight-for-height; see sam-child"],
["Asthma, allergic rhinitis mistaken for infections", "Wheeze, seasonal"],
["Adenoid hypertrophy, passive smoke", "Snoring, otitis"],
["Cystic fibrosis, ciliary dyskinesia, foreign body", "Same lobe, chronic wet cough, situs"],
["Nephrotic syndrome, protein-losing enteropathy", "Oedema, low albumin — IgG lost (Merck)"],
["Asplenia / sickle cell", "Encapsulated sepsis (see splenectomy-asplenia)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding", "Source"], [
["FBC with manual differential", "Lymphopenia (SCID), neutropenia, thrombocytopenia with small platelets (WAS)", "Merck"],
["IgG, IgA, IgM (± IgE)", "IgG &lt; 200 mg/dL = severe deficiency; age-specific ranges", "Merck"],
["Vaccine antibody titres (tetanus, pneumococcal)", "Functional antibody response", "Merck"],
["HIV test", "Secondary cause", "Merck"],
["Flow cytometry (CD3, CD4, CD8, CD19, NK)", "B cells &lt; 1% → XLA; absent T cells → SCID", "Merck"],
["DHR or NBT test", "CGD", "Merck"],
["CH50/AH50", "Complement deficiency", "Merck"],
["Chest X-ray (infant)", "Absent thymus → T-cell defect", "Merck"],
["Genetic testing", "Confirm (BTK, IL2RG, etc.)", "Merck"]])}
` },

{ id: "staging", title: "Suspicion tool", html: `
<p>Choose the age of onset and tick the warning features: the tool gives the level of suspicion, the likely immune compartment and first tests (Merck).</p>
<div class="calc" data-calc="pidcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat infections early and fully; culture before antibiotics (Merck) ${r(2)}.</li>
<li><b>Antibody deficiency:</b> immunoglobulin replacement (IVIG or SC) lifelong, aiming for IgG trough &gt; 6 g/L; higher doses (e.g. 800 mg/kg monthly) if chronic lung disease (Merck).</li>
<li><b>T-cell/combined defects (SCID):</b> urgent referral for haematopoietic stem-cell transplantation (survival ≥ 80%; best before 3.5 months); ${dr("cotrimoxazole")} Pneumocystis prophylaxis; antifungal prophylaxis as advised (Merck).</li>
<li><b>Vaccines:</b> no live vaccines (BCG, OPV, rotavirus, MR/MMR, varicella, yellow fever) in T-cell defects; inactivated vaccines are safe (Merck).</li>
<li><b>Blood:</b> irradiated, CMV-negative, leucocyte-depleted products for suspected SCID (Merck).</li>
<li>CGD: co-trimoxazole + itraconazole prophylaxis; interferon-gamma in some ${LB.exp()}.</li>
<li>Physiotherapy and monitoring for bronchiectasis.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Use"], [
["Human normal immunoglobulin (IVIG)", "400–600 mg/kg every 3–4 weeks " + LB.exp() + "; adjust to trough > 6 g/L (Merck)", "Antibody deficiency"],
[dr("cotrimoxazole"), "Trimethoprim 5 mg/kg/day (prophylaxis) " + LB.exp(), "Pneumocystis/bacterial prophylaxis (Merck)"],
[dr("fluconazole"), "Prophylaxis per specialist", "Candida in combined defects"],
[dr("amoxicillin"), "Prompt treatment course", "Sinopulmonary infections"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Neonate with family history", "Delay BCG/rotavirus until SCID excluded " + LB.exp()],
["Adults with recurrent pneumonia/sinusitis", "CVID — check immunoglobulins (Merck)"],
["Selective IgA deficiency", "Often well; anaphylaxis risk with blood products; coeliac/autoimmune association " + LB.exp()],
["HIV-exposed infants", "Follow national PMTCT; see hiv-child"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["4-month-old with oral thrush, chronic diarrhoea, Pneumocystis pneumonia, HIV negative", "SCID until proven otherwise: lymphocyte count, flow cytometry, isolate, co-trimoxazole, urgent referral"],
["Infant with BCG ulcer, axillary nodes and splenomegaly", "Disseminated BCG — test HIV, lymphocytes, Ig; TB treatment; consider SCID/IFN-γ pathway defects"],
["Boy, 2 years, 3 pneumonias, no tonsils", "XLA: IgG/IgA/IgM, B cells"],
["Adult with bronchiectasis and giardiasis", "CVID: Ig levels, vaccine response"],
["Second meningococcal infection", "Complement levels (CH50)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Bronchiectasis, chronic sinusitis", "Merck"],
["Disseminated vaccine infection (BCG, rotavirus, polio)", "Merck"],
["Autoimmunity, lymphoma (CVID, WAS)", "Merck"],
["Graft-versus-host disease from non-irradiated blood", "Merck"],
["Death in infancy (untreated SCID)", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>IgG trough levels and infection diary on replacement ${LB.exp()}.</li>
<li>Lung function / CT for bronchiectasis in antibody defects ${LB.exp()}.</li>
<li>Genetic counselling; test siblings and future babies before live vaccines.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent or unusual infections", [F.e("Exclude HIV, malnutrition, nephrotic, drugs, asthma, local causes"), F.a, F.e("FBC + differential, IgG/A/M, vaccine titres"), F.a, F.d("Pattern?"), F.a, F.b([["Infant, opportunists", F.e("Flow cytometry; no live vaccines; HSCT referral")], ["Sinopulmonary bacteria", F.e("Antibody defect → IVIG")], ["Abscesses/fungi; Neisseria", F.e("DHR/NBT; CH50")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Investigating every child with colds", "Cost, anxiety", "Use the warning pattern"],
["Missing HIV", "Most common cause", "Test first"],
["Giving live vaccines to a sick infant with lymphopenia", "Disseminated BCG/rotavirus", "Check lymphocyte count; defer"],
["Ig levels without age ranges", "Wrong interpretation", "Use age-specific norms"],
["Non-irradiated blood in SCID", "Fatal GVHD", "Irradiated, CMV-negative"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why do antibody defects present after 6 months?", "Maternal IgG protects for the first 6–9 months (Merck).")}
${qa("Student", "Most common cause of immunodeficiency?", "Secondary (acquired) causes such as HIV, malnutrition and drugs (Merck).")}
${qa("Intern/MO", "Initial screening tests?", "FBC with manual differential, quantitative immunoglobulins, antibody titres, flow cytometry ± lymphocyte proliferation (Merck).")}
${qa("Intern/MO", "Which vaccines must a child with SCID not receive?", "Live vaccines: BCG, OPV, rotavirus, MMR/MR, varicella, yellow fever (Merck).")}
${qa("Specialist", "Test for chronic granulomatous disease?", "Dihydrorhodamine (DHR) flow assay or NBT test (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Approach to the patient with suspected immunodeficiency. <a href="https://www.merckmanuals.com/professional/immunology-allergic-disorders/immunodeficiency-disorders/approach-to-the-patient-with-suspected-immunodeficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Overview of immunodeficiency disorders. <a href="https://www.merckmanuals.com/professional/immunology-allergic-disorders/immunodeficiency-disorders/overview-of-immunodeficiency-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025 (human immunoglobulins).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Not covered; immunoglobulin listed"],
["Merck approach + overview", "<span class='pass'>Read directly</span>", "Warning pattern, tests, treatment"],
["IVIG start dose, CGD prophylaxis, IgA deficiency points", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "pidcheck"]], "qc")}` }
]
});
