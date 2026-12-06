/* Cryptococcosis. NEW disease (batch N-52, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (cryptococcosis listed among fungal causes in the pneumonia table; no treatment section); NEML 2025
   (fluconazole 100 mg tablet; amphotericin B liposomal 50 mg; no flucytosine). Merck Manual Professional, Cryptococcosis (full review
   Nov 2025, updated Oct 2026: C. neoformans in soil with bird (pigeon) droppings, C. gattii tropical/subtropical, tree-associated;
   advanced HIV usually CD4 < 100, lymphoma, sarcoidosis, long-term steroids, transplant, cirrhosis; meningitis with low-grade fever,
   uncommon meningism, headache, confusion, blurred vision, cranial nerve palsies, blindness from raised pressure; lung disease;
   skin lesions resembling acne, molluscum or BCC; CrAg lateral flow assay > 99% sensitive and specific on blood or CSF — method of
   choice for screening and confirmation; India ink; CSF raised protein, lymphocytes, low glucose; treatment: meningitis in HIV —
   liposomal amphotericin B + flucytosine 2 weeks or single high-dose liposomal amphotericin B + flucytosine + fluconazole 2 weeks,
   consolidation fluconazole 8 weeks, maintenance until CD4 > 100 on ART; non-HIV meningitis induction 2–4 weeks, consolidation
   8 weeks, maintenance 6–12 months; localised lung disease fluconazole 6–12 months; serial LPs for raised pressure). CDC clinical
   overview (Apr 2024: culture gold standard; CrAg by LFA/EIA/latex in CSF, serum, plasma; symptoms weeks to months after exposure;
   regimens may differ in pregnancy and children). WHO 2022 guideline (overview page: single high-dose liposomal amphotericin B with
   flucytosine and fluconazole is preferred induction for HIV-associated cryptococcal meningitis). Jarvis JN et al., NEJM 2022,
   AMBITION-cm trial (doi 10.1056/NEJMoa2111904: single L-AmB 10 mg/kg + flucytosine 100 mg/kg/day + fluconazole 1200 mg/day for
   14 days vs 7 days amphotericin deoxycholate 1 mg/kg/day + flucytosine then fluconazole; 10-week mortality 24.8% vs 28.7%; grade
   3–4 adverse events 50.0% vs 62.3%; 41% opening pressure > 25 cm H2O; daily therapeutic LPs until pressure < 20 cm H2O; then
   fluconazole 800 mg/day for 8 weeks then 200 mg/day; ART started at 4–6 weeks; 1 L saline before amphotericin). */
registerPage({
id: "cryptococcosis",
title: "Cryptococcosis (Cryptococcal Meningitis)",
subtitle: "A yeast from soil and pigeon droppings that causes a slow, dangerous meningitis in people with advanced HIV (CD4 below 100) and other weak immunity. Headache for weeks with little neck stiffness is typical. A finger-prick or CSF cryptococcal antigen test diagnoses it; treatment is amphotericin + flucytosine + fluconazole, repeated lumbar punctures for high pressure, and delaying HIV drugs for 4–6 weeks.",
age: "Adults and adolescents with advanced HIV; transplant, steroids, lymphoma", specs: ["medicine", "neuro", "emerg"],
keywords: ["cryptococcosis", "cryptococcal meningitis", "Cryptococcus neoformans", "Cryptococcus gattii", "CrAg", "cryptococcal antigen", "India ink", "HIV meningitis", "pigeon droppings", "raised intracranial pressure HIV", "therapeutic lumbar puncture", "flucytosine", "AmBisome single dose", "AMBITION"],
related: ["hiv-adult", "hiv-child", "meningitis-adult", "brain-abscess", "invasive-mould-infections", "sarcoidosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cryptococcosis is inhaled infection with <i>Cryptococcus</i> that spreads to the brain and meninges when T-cell immunity is weak (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Advanced HIV, usually CD4 &lt; 100 (Merck); transplant, long-term steroids, lymphoma.</p></div>
<div><h4>Clue</h4><p>Weeks of headache, confusion, blurred vision; fever and neck stiffness often mild.</p></div>
<div><h4>Test</h4><p>CrAg lateral flow on blood or CSF — &gt; 99% sensitive and specific (Merck).</p></div>
<div><h4>Treat</h4><p>Single liposomal amphotericin 10 mg/kg + flucytosine + fluconazole for 2 weeks (WHO 2022; AMBITION).${r(4)}</p></div>
<div><h4>Pressure</h4><p>Repeat LPs until opening pressure &lt; 20 cm H<sub>2</sub>O (AMBITION).</p></div>
<div><h4>ART</h4><p>Start at 4–6 weeks, not earlier (AMBITION).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 lists cryptococcosis among fungal causes of pneumonia but has no treatment section. On the NEML: <b>fluconazole 100 mg</b> tablets and <b>liposomal amphotericin B 50 mg</b> (specialist level); <b>flucytosine is not listed</b> — without it, use amphotericin + high-dose fluconazole and refer to JDWNRH. Every person with HIV and a low CD4 who has headache needs a CrAg test and lumbar puncture with opening pressure.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p><i>C. neoformans</i> lives worldwide in soil contaminated with bird (especially pigeon) droppings; <i>C. gattii</i> is mainly tropical and subtropical, linked to trees, not birds (Merck; CDC).${r(2)}${r(3)} Infection is inhaled; reactivation can occur years later (CDC). WHO calls it one of the commonest opportunistic infections in advanced HIV.${r(5)}</p>
${tbl(["Group", "Risk (Merck)"], [
["Advanced HIV", "AIDS-defining; typically CD4 < 100 cells/µL"],
["Other", "Lymphoma (incl. Hodgkin), sarcoidosis, long-term glucocorticoids, solid-organ transplant, cirrhosis"],
["Normal immunity", "Uncommon; more often C. gattii"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cryptococcosis", [F.s("Inhaled yeast"), F.a, F.d("T-cell immunity intact?"), F.a, F.b([["Yes", F.ok("Silent lung lesion or nodule")], ["No", F.e("Blood spread")]]), F.a, F.e("Meninges and brain: capsule blocks CSF outflow"), F.a, F.e("Raised intracranial pressure → headache, blindness, coma")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source view", "This guide"], [
["Induction in HIV", "WHO 2022 and Merck: single high-dose liposomal amphotericin + flucytosine + fluconazole preferred; Merck also lists daily liposomal amphotericin + flucytosine for 2 weeks", "Single 10 mg/kg dose where available"],
["Non-HIV meningitis", "Merck: induction 2–4 weeks, maintenance 6–12 months", "Specialist"],
["Without flucytosine", "Not on NEML; regimen without it not given in sources read", "Refer; specialist advice"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Site", "Features (Merck; CDC)"], [
["Meninges/brain", "Headache (frequent), slowly worsening confusion, behaviour change, blurred vision, cranial nerve palsies; fever low-grade or absent; meningism uncommon; blindness from raised pressure"],
["Lungs", "Cough, fever, chest pain, weight loss; nodules, hilar nodes; severe pneumonia resembling Pneumocystis in advanced HIV"],
["Skin", "Papules, pustules, nodules or ulcers — may resemble molluscum, acne or BCC"],
["Other", "Bone, joints, liver, spleen, kidney, prostate"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["TB meningitis", "CrAg negative; basal exudates; AFB/Xpert on CSF"],
["Bacterial meningitis", "Acute, neutrophils, low glucose"],
["Toxoplasmosis, lymphoma (HIV)", "Focal lesions on imaging"],
["Pneumocystis pneumonia", "Hypoxia, diffuse infiltrates; CrAg negative"],
["Molluscum contagiosum (HIV)", "Skin cryptococcosis can look like molluscum (Merck) — biopsy or CrAg"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Serum/plasma CrAg (lateral flow)", "> 99% sensitive and specific; screening and diagnosis (Merck)"],
["Lumbar puncture with opening pressure", "Always measure; 41% had > 25 cm H2O in AMBITION"],
["CSF CrAg, India ink, culture", "Culture is gold standard (CDC); India ink may be positive with otherwise normal CSF (Merck)"],
["CSF cells, protein, glucose", "Raised protein, lymphocytes, often low glucose (Merck)"],
["Blood and urine culture", "Often positive in disseminated disease (Merck)"],
["CT/MRI brain before LP", "If focal signs or reduced consciousness"],
["CD4 count", "HIV"]])}
` },

{ id: "staging", title: "Cryptococcal meningitis induction calculator", html: `
<p>Enter weight; the tool gives the AMBITION/WHO 2022 regimen doses and the LP plan for the opening pressure entered.</p>
<div class="calc" data-calc="cryptoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Induction (HIV)</b>: liposomal amphotericin B 10 mg/kg once on day 1, plus flucytosine 100 mg/kg/day and fluconazole 1200 mg/day for 14 days (AMBITION; WHO 2022 preferred).${r(4)}${r(5)} Give 1 L normal saline before amphotericin (AMBITION).</li>
<li><b>Alternative</b>: daily liposomal amphotericin B + flucytosine for 2 weeks (Merck).${r(2)}</li>
<li><b>Consolidation</b>: fluconazole 800 mg/day for 8 weeks (AMBITION; Merck "8 weeks").</li>
<li><b>Maintenance</b>: fluconazole 200 mg/day (AMBITION) until CD4 &gt; 100 on ART (Merck).</li>
<li><b>Raised pressure</b>: daily therapeutic LPs until opening pressure &lt; 20 cm H<sub>2</sub>O (AMBITION); Merck: serial LPs as needed.</li>
<li><b>ART</b>: start 4–6 weeks after starting antifungal treatment (AMBITION).</li>
<li><b>Lung only, mild, CSF normal</b>: fluconazole 6–12 months (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (source)", "Notes"], [
["Liposomal amphotericin B", "10 mg/kg once, in 1 L 5% dextrose over 2 h (AMBITION)", "NEML 50 mg vial; check potassium, creatinine"],
["Flucytosine", "100 mg/kg/day for 14 days (AMBITION)", "Not on NEML; marrow toxicity"],
[dr("fluconazole"), "1200 mg/day × 14 days; 800 mg/day × 8 weeks; 200 mg/day maintenance (AMBITION)", "NEML 100 mg tablets"],
["Amphotericin B deoxycholate", "1 mg/kg/day (AMBITION control arm)", "If liposomal unavailable (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy, children", "Regimens may differ (CDC) — specialist; AMBITION excluded pregnancy"],
["Transplant, steroids (non-HIV)", "Induction 2–4 weeks; maintenance 6–12 months (Merck)"],
["C. gattii", "Lower mortality than C. neoformans in people without HIV (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["HIV, CD4 40, 3 weeks of headache, normal neck", "Serum CrAg + LP with opening pressure"],
["Opening pressure 35 cm H2O, vision fading", "Remove CSF; daily LPs until < 20 (AMBITION)"],
["Flucytosine not available", "Amphotericin + fluconazole; refer — specialist regimen"],
["Patient wants ART started now", "Explain: wait 4–6 weeks (AMBITION)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Death", "10-week mortality 24.8% even with best regimen (AMBITION)"],
["Blindness, cranial nerve palsy", "Raised pressure (Merck)"],
["Amphotericin toxicity", "Low potassium, kidney injury, anaemia"],
["Relapse", "Poor fluconazole adherence (AMBITION)"],
["Early ART problems", "ART timed at 4–6 weeks in AMBITION"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Daily review and LPs while pressure is high; fluconazole adherence through consolidation and maintenance; CD4 and viral load on ART; stop maintenance when CD4 &gt; 100 on ART (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cryptococcus in India ink", src: "images/crypto-indiaink.jpg", mod: "Light microscopy, India ink preparation", ctx: "Cryptococcus neoformans preparation", loc: "Microscopy field", find: "Many round yeast cells, each with a clear halo against the dark background", interp: "The clear halo is the polysaccharide capsule — the classic India ink appearance of Cryptococcus (Merck)", by: "CDC Public Health Image Library (PHIL 3771)", page: "https://commons.wikimedia.org/wiki/File:Cryptococcus_neoformans_using_a_light_India_ink_staining_preparation_PHIL_3771_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HIV with headache or CD4 < 100", [F.e("Serum CrAg"), F.a, F.d("Positive?"), F.a, F.b([["Yes", F.e("LP with opening pressure, CSF CrAg")], ["No", F.ok("Look for other causes")]]), F.a, F.d("Meningitis?"), F.a, F.b([["Yes", F.e("L-AmB 10 mg/kg + flucytosine + fluconazole 1200 mg; LPs")], ["No", F.ok("Specialist: fluconazole")]]), F.a, F.ok("Fluconazole 800 mg × 8 weeks → 200 mg; ART at 4–6 weeks")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["LP without opening pressure", "Raised pressure untreated", "Manometer every LP"],
["Waiting for neck stiffness", "Often absent (Merck)", "CrAg any HIV headache"],
["Starting ART at once", "Not the trial timing", "4–6 weeks (AMBITION)"],
["Fluconazole alone for meningitis", "Inadequate", "Amphotericin-based induction"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic stain for Cryptococcus in CSF?", "India ink — capsule appears as a halo.")}
${qa("Intern/MO", "Best diagnostic test?", "Cryptococcal antigen lateral flow assay on blood or CSF (Merck).")}
${qa("Specialist", "AMBITION regimen?", "L-AmB 10 mg/kg once + flucytosine 100 mg/kg/day + fluconazole 1200 mg/day for 14 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (pneumonia table). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Cryptococcosis. Reviewed Nov 2025, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/fungal-infections/cryptococcosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">CDC. Clinical Overview of Cryptococcosis. Apr 2024. <a href="https://www.cdc.gov/cryptococcosis/hcp/clinical-overview/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-4">Jarvis JN, et al. Single-dose liposomal amphotericin B treatment for cryptococcal meningitis. N Engl J Med 2022. doi:10.1056/NEJMoa2111904</li>
<li id="ref-5">WHO. Guidelines for diagnosing, preventing and managing cryptococcal disease among adults, adolescents and children living with HIV. June 2022. <a href="https://www.who.int/publications/i/item/9789240052178" target="_blank" rel="noopener">who.int</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No treatment section; flucytosine not on NEML"],
["Merck", "<span class='pass'>Read directly</span>", "Oct 2026"],
["CDC", "<span class='pass'>Read directly</span>", "Apr 2024"],
["WHO 2022", "<span class='unv'>Overview only</span>", "Full PDF not read"],
["Induction doses", "<span class='pass'>2 sources</span>", "AMBITION (NEJM, DOI checked) + WHO overview for regimen"],
["Consolidation/maintenance doses", "<span class='unv'>1 source</span>", "AMBITION; Merck gives durations"],
["Calculator", "<span class='pass'>Tested</span>", "cryptoplan"]], "qc")}` }
]
});
