/* Toxoplasmosis. NEW disease (batch N-51, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no toxoplasmosis section found); NEML 2025 (cotrimoxazole listed; pyrimethamine, sulfadiazine,
   spiramycin, folinic acid for this use NOT listed). Merck Manual Professional, Toxoplasmosis (reviewed 2025–2026: Toxoplasma gondii;
   cats are definitive hosts; infection by oocysts from cat faeces/soil, tissue cysts in undercooked meat, transplacental, transfusion
   or transplant; seroprevalence ~12% US, 30–50% Europe, 30–80% South America; most infections asymptomatic; lymphadenopathy in 10–20%
   of acute infections; CNS toxoplasmosis in AIDS mostly with CD4 < 50, ring-enhancing lesions, clinical and radiological improvement
   expected in 7–14 days; congenital transmission rises with gestational age (≈2% at 6 weeks, ≈23% at 18 weeks, ≈56% at 30 weeks) while
   severity falls; classic signs retinochoroiditis, intracranial calcification, hydrocephalus or microcephaly, psychomotor retardation;
   IgG avidity — high avidity in the first 12–16 weeks excludes infection during pregnancy; amniotic fluid PCR; treatment durations:
   immunocompetent 2–4 weeks if treated, immunocompromised ≥ 6 weeks then maintenance, congenital 1 year; spiramycin for maternal
   infection to prevent transmission; primary prophylaxis TMP-SMX if IgG positive and CD4 < 100, stop when CD4 > 200).
   CDC, Clinical Care of Toxoplasmosis (May 2026: ocular disease in adults pyrimethamine 100 mg loading then 25–50 mg/day + sulfadiazine
   2–4 g/day for 2 days then 500 mg–1 g four times daily + leucovorin 5–25 mg with each pyrimethamine dose, 4–6 weeks; children
   pyrimethamine 2 mg/kg day 1 then 1 mg/kg/day, sulfadiazine 50 mg/kg twice daily, leucovorin 7.5 mg/day; congenital
   infants pyrimethamine 2 mg/kg/day for 2 days then 1 mg/kg/day for 2 or 6 months then three times weekly, leucovorin 10 mg three
   times weekly, 12 months total; spiramycin most effective if started within 8 weeks of seroconversion). */
registerPage({
id: "toxoplasmosis",
title: "Toxoplasmosis",
subtitle: "A parasite carried by cats and found in undercooked meat and soil. It usually causes no illness or just swollen glands, but it can blind the eye (retinochoroiditis), cause brain abscesses in people with advanced HIV or on strong immune-suppressing drugs, and damage a baby when a woman is first infected during pregnancy.",
age: "All ages; pregnancy, newborns and immunocompromised are at risk", specs: ["medicine", "obg", "paeds"],
keywords: ["toxoplasmosis", "Toxoplasma gondii", "cat faeces infection", "undercooked meat parasite", "ring enhancing lesion HIV", "cerebral toxoplasmosis", "ocular toxoplasmosis", "retinochoroiditis", "congenital toxoplasmosis", "TORCH", "toxoplasma IgG avidity", "pyrimethamine", "spiramycin"],
related: ["hiv-adult", "hiv-child", "uveitis", "antenatal-care", "brain-abscess", "kidney-transplant-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Toxoplasmosis is infection with <i>Toxoplasma gondii</i>. Most infections are silent; disease matters in the eye, in the immunocompromised and in pregnancy (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Healthy adult</h4><p>Usually no symptoms; 10–20% get swollen neck glands (Merck).</p></div>
<div><h4>Advanced HIV</h4><p>Brain lesions when CD4 &lt; 50: headache, fits, weakness (Merck).</p></div>
<div><h4>Eye</h4><p>Retinochoroiditis — floaters, blurred vision; scar with new lesion beside it.</p></div>
<div><h4>Pregnancy</h4><p>First infection in pregnancy can pass to the baby; risk rises with weeks of gestation.</p></div>
<div><h4>Treat</h4><p>Pyrimethamine + sulfadiazine + folinic acid (CDC); TMP-SMX alternative.</p></div>
<div><h4>Prevent</h4><p>TMP-SMX if IgG positive and CD4 &lt; 100 (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no toxoplasmosis section. Of the specific drugs, only <b>cotrimoxazole</b> (TMP-SMX) is on the NEML; pyrimethamine, sulfadiazine and spiramycin are not and must be requested through referral or special procurement. For a person with HIV and CD4 &lt; 100, cotrimoxazole prophylaxis already given for pneumocystis also prevents toxoplasmosis. Refer suspected ocular disease to ophthalmology and pregnant women with recent infection to the obstetric team at JDWNRH.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>Cats are the definitive host. People are infected by swallowing oocysts from cat faeces (soil, vegetables, water) or tissue cysts in undercooked meat, through the placenta, or rarely by transfusion or transplant (Merck).${r(2)} Seroprevalence is about 12% in the US, 30–50% in Europe and 30–80% in South America (Merck). The parasite stays for life as tissue cysts and can reactivate when immunity falls.</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Toxoplasmosis", [F.s("Oocysts (cat faeces, soil) or cysts (undercooked meat)"), F.a, F.e("Tachyzoites spread through blood"), F.a, F.d("Immunity controls"), F.a, F.b([["Healthy", F.ok("Latent cysts in brain, muscle, eye")], ["Weak immunity / fetus", F.e("Tissue destruction: brain, retina")]]), F.a, F.e("Later fall in immunity → reactivation")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "CDC", "This guide"], [
["Treating healthy adults with glands only", "Usually not needed unless severe or persistent", "Not addressed for lymphadenopathy", "Observe; treat if severe"],
["Ocular duration", "Not stated in sources read", "4–6 weeks", "4–6 weeks (CDC)"],
["Spiramycin start", "Used to reduce transmission until about 18 weeks", "Most effective within 8 weeks of seroconversion", "Start as soon as maternal infection confirmed"],
["Congenital duration", "1 year", "12 months", "12 months"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features (Merck)"], [
["Acute, immunocompetent", "Usually none; painless cervical lymph nodes; fever, malaise, sometimes like infectious mononucleosis"],
["Ocular", "Floaters, blurred vision, eye pain; focal necrotising retinochoroiditis, often beside an old scar"],
["CNS (HIV, CD4 < 50)", "Headache, confusion, fever, seizures, focal weakness"],
["Disseminated", "Pneumonitis, myocarditis in transplant or advanced HIV"],
["Congenital", "Retinochoroiditis, intracranial calcification, hydrocephalus or microcephaly, developmental delay; many normal at birth with later eye disease"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Primary CNS lymphoma (HIV)", "Single lesion, no response to toxoplasma treatment by 14 days — biopsy"],
["Tuberculoma, neurocysticercosis", "Chest X-ray, scolex on imaging"],
["Infectious mononucleosis, CMV", "Monospot, atypical lymphocytes"],
["Lymphoma, TB lymph nodes", "Persistent hard nodes — biopsy"],
["Other congenital infections (CMV, rubella, syphilis)", "TORCH testing"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (Merck; CDC)"], [
["Toxoplasma IgG", "Past or current infection; negative IgG makes CNS toxoplasmosis unlikely in HIV"],
["IgM", "Can persist for months or years — not proof of recent infection"],
["IgG avidity", "High avidity in the first 12–16 weeks of pregnancy excludes infection during pregnancy"],
["Amniotic fluid PCR", "Fetal infection after 18 weeks"],
["CT/MRI brain with contrast", "Multiple ring-enhancing lesions, basal ganglia"],
["Eye examination", "Typical retinal lesion; aqueous PCR if unclear"],
["CD4 count", "In HIV"],
["Newborn: eye exam, cranial imaging, CSF, serology", "Suspected congenital infection"]])}
` },

{ id: "staging", title: "Toxoplasma treatment planner", html: `
<p>Choose the situation and enter weight; the tool shows the CDC regimen (pyrimethamine + sulfadiazine + leucovorin) or the prevention step.</p>
<div class="calc" data-calc="toxoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Healthy adult with glands only</b>: usually no treatment; treat if severe or persistent (Merck).${r(2)}</li>
<li><b>Ocular or CNS disease</b>: pyrimethamine + sulfadiazine + leucovorin (folinic acid) (CDC).${r(3)} TMP-SMX (${dr("cotrimoxazole")}) is an alternative (Merck; CDC).</li>
<li><b>CNS toxoplasmosis in HIV</b>: start treatment on imaging + IgG; expect improvement in 7–14 days, otherwise biopsy (Merck). Treat ≥ 6 weeks, then maintenance until immune recovery; start ART.</li>
<li><b>Pregnancy</b>: confirm recent infection (IgG avidity, specialist lab); spiramycin to reduce transmission; if fetal infection confirmed, pyrimethamine-based treatment after the first trimester (Merck; CDC).</li>
<li><b>Congenital</b>: 12 months of pyrimethamine + sulfadiazine + leucovorin (CDC).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Adult dose (CDC, ocular)", "Notes"], [
["Pyrimethamine", "100 mg on day 1, then 25–50 mg once daily", "Not on NEML; marrow suppression — give leucovorin; check FBC"],
["Sulfadiazine", "2–4 g/day for 2 days, then 500 mg–1 g four times daily", "Not on NEML; crystalluria — drink fluids; sulfa allergy"],
["Leucovorin (folinic acid)", "5–25 mg with each pyrimethamine dose", "Not folic acid"],
[dr("cotrimoxazole"), "Alternative treatment; prophylaxis when CD4 < 100", "NEML"],
["Spiramycin", "Maternal infection before fetal infection", "Not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Transmission ≈2% at 6 weeks, ≈23% at 18 weeks, ≈56% at 30 weeks; earlier infection causes more severe disease (Merck)"],
["Children (CDC)", "Pyrimethamine 2 mg/kg day 1 then 1 mg/kg/day; sulfadiazine 50 mg/kg twice daily; leucovorin 7.5 mg/day"],
["Newborn (CDC)", "Pyrimethamine 2 mg/kg/day × 2 days, then 1 mg/kg/day for 2 months (6 if symptomatic), then 3 times a week; leucovorin 10 mg 3 times a week; 12 months total"],
["HIV", "Prophylaxis with TMP-SMX if IgG+ and CD4 < 100; stop when CD4 > 200 on ART (Merck)"],
["Transplant", "Reactivation or donor-transmitted infection possible (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["HIV, CD4 30, fits, several ring lesions, IgG positive", "Treat as toxoplasmosis now; repeat imaging at 2 weeks; biopsy if no response"],
["Pregnant woman, positive IgM at 10 weeks", "IgG avidity; high avidity excludes infection in pregnancy (Merck)"],
["Young adult, floaters, new lesion beside old scar", "Ocular toxoplasmosis — ophthalmology; 4–6 weeks treatment (CDC)"],
["Pyrimethamine not available", "TMP-SMX alternative; refer"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Visual loss", "Macular lesions; recurrences"],
["Seizures, focal deficits", "CNS disease"],
["Bone marrow suppression", "Pyrimethamine — leucovorin and FBC monitoring"],
["Congenital disability", "Hydrocephalus, developmental delay, blindness"],
["Sulfa reactions", "Rash, crystalluria"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>FBC weekly on pyrimethamine. CNS disease: repeat imaging at about 2 weeks. Eye disease: ophthalmology review. Infants: eye exams and development checks through childhood.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cerebral toxoplasmosis on MRI", src: "images/toxo-mri.png", mod: "MRI brain, coronal T1 with contrast", ctx: "Immunocompromised patient with neurological symptoms", loc: "Cerebral hemisphere", find: "A small rounded enhancing lesion in one hemisphere", interp: "Enhancing brain lesion typical of toxoplasmosis in an immunocompromised host; multiple ring-enhancing lesions are typical (Merck)", by: "Jmarchn", page: "https://commons.wikimedia.org/wiki/File:BrainToxoplasmosis_MRI_11_23.png", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HIV with brain lesion", [F.e("CD4, toxoplasma IgG, contrast CT/MRI"), F.a, F.d("CD4 < 100, IgG+, ring lesions?"), F.a, F.b([["Yes", F.e("Empirical toxoplasma treatment")], ["No", F.e("Consider lymphoma, TB, cryptococcus")]]), F.a, F.d("Better by 14 days?"), F.a, F.b([["Yes", F.ok("Complete ≥ 6 weeks; maintenance; ART")], ["No", F.e("Brain biopsy / refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating positive IgM as acute infection", "IgM persists for months to years", "IgG avidity"],
["Giving folic acid instead of folinic acid", "Wrong drug for marrow protection", "Leucovorin (folinic acid)"],
["No FBC on pyrimethamine", "Marrow suppression missed", "Weekly FBC"],
["Missing prophylaxis in HIV", "Preventable brain disease", "TMP-SMX when CD4 < 100"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definitive host of Toxoplasma?", "The cat.")}
${qa("Intern/MO", "Below what CD4 is CNS toxoplasmosis typical?", "Below 50 cells/µL (Merck).")}
${qa("Intern/MO", "What is given with pyrimethamine to protect the marrow?", "Leucovorin (folinic acid).")}
${qa("Specialist", "How does fetal transmission risk change with gestation?", "It rises (≈2% at 6 weeks to ≈56% at 30 weeks) while severity falls.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no toxoplasmosis section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Toxoplasmosis. <a href="https://www.merckmanuals.com/professional/infectious-diseases/extraintestinal-protozoa/toxoplasmosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. Clinical Care of Toxoplasmosis. May 2026. <a href="https://www.cdc.gov/toxoplasmosis/hcp/clinical-care/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='unv'>No section</span>", "NEML checked"],
["Merck", "<span class='pass'>Read directly</span>", ""],
["CDC clinical care", "<span class='pass'>Read directly</span>", "May 2026"],
["Treatment doses", "<span class='unv'>1 source</span>", "CDC only; Merck gives durations"],
["Infant sulfadiazine dose", "<span class='unv'>Not used</span>", "CDC text internally inconsistent — check formulary"],
["Transmission by gestation", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "toxoplan"]], "qc")}` }
]
});
