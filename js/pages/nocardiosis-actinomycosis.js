/* Nocardiosis and actinomycosis. NEW disease (batch N-52, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section); NEML 2025 (benzylpenicillin 5 million IU, phenoxymethylpenicillin 250 mg, amoxicillin,
   cotrimoxazole, doxycycline, ceftriaxone, meropenem). Merck Manual Professional, Actinomycosis (review Dec 2025, updated May 2026:
   A. israelii, commensal of mouth, gut, vagina; mostly adult men; cervicofacial (periodontal disease), thoracic (aspiration, mimics TB
   and cancer, chest-wall sinuses), abdominal (ileocaecal; after surgery, appendicitis, swallowed bone), uterine (IUD), generalised;
   yellow 'sulfur' granules that contain no sulfur; tell the lab; high-dose IV penicillin G, then oral penicillin or amoxicillin after
   2–6 weeks; at least 8 weeks, occasionally ≥ 1 year; alternatives tetracyclines, clindamycin, erythromycin, ceftriaxone; drain
   abscesses, excise sinuses; remove IUD). Valour F et al., Infect Drug Resist 2014 (doi 10.2147/IDR.S39601: penicillin G 18–24
   million units/day IV for 2–6 weeks then oral penicillin V or amoxicillin for 6–12 months; may shorten to 3 months after optimal
   surgery; avoid < 3 months in medically treated pulmonary disease; amoxicillin-clavulanate not needed unless co-pathogens).
   DermNet, Actinomycosis (2014: cervicofacial 50–70%, abdominal 10–20%, thoracic 15–20%; penicillin + surgery nearly always curative).
   Merck, Nocardiosis (Sept 2025: aerobic, partially acid-fast, beaded branching gram-positive rods; up to 40% no immunocompromise;
   risks lymphoma, transplant, high-dose steroids, lung disease, diabetes, alcohol, advanced HIV; pulmonary resembling TB; brain abscess
   in ~37%; skin 1–3 weeks after inoculation; cultures may take 2 weeks; TMP-SMX every 6–12 h; add amikacin, imipenem or meropenem in
   immunocompromised or disseminated disease; cutaneous 6–24 months; drain abscesses). CDC clinical overview of nocardiosis (Jan 2025:
   500–1,000 US cases/year; men:women 3:1; ~60% immunocompromised; 80% invasive lung/disseminated/brain, 20% cellulitis; hold cultures
   ≥ 14 days; susceptibility test every significant isolate; N. farcinica often multidrug-resistant; ~10% mortality in uncomplicated
   pneumonia, up to 80% with CNS infection). DermNet, Nocardiosis (2010: 6 weeks for minor to 1 year for severe disease). */
registerPage({
id: "nocardiosis-actinomycosis",
title: "Nocardiosis and Actinomycosis",
subtitle: "Two slow, branching bacteria that are often mistaken for TB or cancer. Actinomyces lives in the mouth and gut and causes a hard, painless lump with discharging sinuses ('lumpy jaw'), or pelvic infection with an IUD — it needs months of penicillin. Nocardia comes from soil, attacks the lungs and brain of people on steroids or with weak immunity, and is treated with high-dose cotrimoxazole.",
age: "Adults; nocardia mostly immunocompromised", specs: ["medicine", "surg", "ent"],
keywords: ["actinomycosis", "Actinomyces israelii", "lumpy jaw", "sulfur granules", "sinus tract jaw", "IUD actinomyces", "pelvic actinomycosis", "nocardiosis", "Nocardia", "branching gram positive rods", "modified acid fast", "brain abscess transplant", "lung nodule mimicking TB", "cotrimoxazole nocardia", "mycetoma"],
related: ["lung-abscess-adult", "brain-abscess", "gum-disease", "pid-adult", "tb-adult", "mycetoma-sporotrichosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Actinomyces</h4><p>Mouth, gut, vagina commensal; enters through a mucosal break (Merck).${r(2)}</p></div>
<div><h4>Actino sites</h4><p>Jaw/face 50–70%, chest 15–20%, abdomen 10–20% (DermNet); pelvis with IUD.</p></div>
<div><h4>Actino treatment</h4><p>Penicillin G IV, then amoxicillin or penicillin V for months (Merck; Valour).</p></div>
<div><h4>Nocardia</h4><p>Soil; lungs, brain (~37%), skin (Merck).${r(5)}</p></div>
<div><h4>Nocardia treatment</h4><p>Cotrimoxazole ± amikacin/carbapenem; 6–24 months.</p></div>
<div><h4>Tell the lab</h4><p>Special methods; Nocardia cultures held ≥ 14 days (CDC).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has the main drugs: <b>benzylpenicillin</b>, <b>phenoxymethylpenicillin</b>, <b>amoxicillin</b>, <b>cotrimoxazole</b>, <b>doxycycline</b>, <b>ceftriaxone</b>. Meropenem and imipenem are not on NEML 2025, and amikacin is listed only for drug-resistant TB at referral hospitals ${r(1)}: for severe nocardiosis, start cotrimoxazole and call the referral hospital. In Bhutan a chronic lung mass or discharging neck sinus is usually tested for TB — if AFB smears are negative or a "TB" fails to respond, ask the lab for Gram and modified acid-fast stains and a prolonged culture.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Actinomycosis", "Nocardiosis"], [
["Organism", "Anaerobic Actinomyces israelii and others; usually polymicrobial (Merck)", "Aerobic, partially acid-fast, beaded branching rods; > 40 species (Merck; CDC)"],
["Source", "Own mouth, gut, vagina", "Soil and dust; inhaled or inoculated"],
["Host", "Dental disease, surgery, IUD; mostly adult men", "~60% immunocompromised (CDC); up to 40% normal (Merck)"],
["Hallmark", "Hard lump, sinuses, 'sulfur' granules", "Lung nodules/cavities, brain abscess"],
["Drug", "Penicillin", "Cotrimoxazole"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Branching bacteria", [F.s("Mucosal break (actino) or inhaled soil organism (nocardia)"), F.a, F.e("Slow spread across tissue planes"), F.a, F.e("Abscess, fibrosis, sinus tracts"), F.a, F.e("Nocardia: blood spread to brain, skin, kidney")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source view", "This guide"], [
["Actinomycosis duration", "Merck: ≥ 8 weeks, sometimes ≥ 1 year; Valour: 6–12 months, 3 months after full surgery", "Individualise; usually months"],
["Nocardiosis duration", "Merck: cutaneous 6–24 months; DermNet: 6 weeks to 1 year", "Long courses; specialist"],
["Nocardia mortality", "CDC HCP: ~10% uncomplicated pneumonia, up to 80% CNS", "Site-dependent"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features"], [
["Cervicofacial actinomycosis", "Slow, painless, hard lump at jaw angle or cheek → abscesses and draining sinuses; trismus (Merck)"],
["Thoracic actinomycosis", "Cough, chest pain, mass; empyema, chest-wall sinuses, rib erosion; mimics TB/cancer (Merck)"],
["Abdominal/pelvic actinomycosis", "Ileocaecal mass after surgery or appendicitis; pelvic pain and discharge with IUD (Merck)"],
["Pulmonary nocardiosis", "Subacute cough, fever, weight loss, chest pain; nodules, cavities, effusion (Merck; CDC)"],
["CNS nocardiosis", "Headache, confusion, seizures, focal deficit (CDC)"],
["Cutaneous nocardiosis", "Cellulitis, lymphocutaneous nodules or mycetoma after a soil wound (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Tuberculosis", "Both mimic it — AFB, Xpert, culture"],
["Lung or head-neck cancer", "Biopsy; actinomycosis can mimic malignancy at any site (Merck)"],
["Dental abscess", "Acute, painful, responds quickly"],
["Brain abscess (other bacteria), toxoplasmosis", "Aspirate for Gram and modified acid-fast stain"],
["Mycetoma (fungal)", "Black grains; biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Pus/tissue Gram stain", "Branching gram-positive filaments (both)"],
["Modified acid-fast (Kinyoun) stain", "Nocardia weakly positive; Actinomyces negative"],
["Culture", "Tell the lab; Nocardia held ≥ 14 days (CDC); Actinomyces needs anaerobic culture"],
["Histology", "Sulfur granules with club-shaped filaments (actinomycosis, Merck)"],
["CT chest/abdomen", "Extent, cavities, mass"],
["MRI brain", "All pulmonary nocardiosis with neurological symptoms; brain abscess in ~37% (Merck)"],
["Susceptibility testing", "Every significant Nocardia isolate (CDC)"]])}
` },

{ id: "staging", title: "Branching bacteria treatment planner", html: `
<p>Choose the organism and site, enter weight; the tool shows the regimen and duration from the sources.</p>
<div class="calc" data-calc="branchplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Actinomycosis</b>: ${dr("benzylpenicillin")} 18–24 million units/day IV for 2–6 weeks, then oral penicillin V or ${dr("amoxicillin")} (Valour; Merck).${r(4)} Total usually 6–12 months (Valour) — at least 8 weeks (Merck); may be shorter (≈ 3 months) after complete surgery (Valour).</li>
<li>Alternatives: ${dr("doxycycline")}, clindamycin, erythromycin, ${dr("ceftriaxone")} (Merck).</li>
<li>Drain abscesses, excise sinus tracts; remove an IUD (Merck).</li>
<li><b>Nocardiosis</b>: ${dr("cotrimoxazole")} every 6–12 h depending on extent (Merck);${r(5)} add amikacin, imipenem or ${dr("meropenem")} for immunocompromised, disseminated or CNS disease until susceptibilities known (Merck).</li>
<li>Drain brain or soft-tissue abscesses not responding; drain empyema (CDC).${r(6)}</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Dose / notes"], [
[dr("benzylpenicillin"), "Actinomycosis induction", "18–24 million units/day IV, 2–6 weeks (Valour); NEML 5 million IU vial"],
[dr("amoxicillin"), "Actinomycosis step-down", "Months; dose per formulary"],
[dr("cotrimoxazole"), "Nocardiosis first line", "Every 6–12 h (Merck); mg/kg dose not in sources read; NEML"],
[dr("meropenem"), "Severe nocardiosis (with TMP-SMX)", "Not on NEML 2025 " + r(1) + "; ask the referral hospital pharmacy"],
["Amikacin", "Severe nocardiosis", "Listed for drug-resistant TB only " + r(1) + ". Kidney and hearing monitoring"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Transplant, high-dose steroids", "Nocardia — image the brain"],
["Women with IUD", "Pelvic actinomycosis — remove IUD (Merck)"],
["Sulfa allergy", "Nocardia alternatives: amikacin, carbapenem, minocycline, linezolid (Merck)"],
["N. farcinica", "Often multidrug-resistant, including to TMP-SMX (CDC)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Hard painless jaw lump with yellow-grain discharge after tooth extraction", "Actinomycosis — pus for granules; penicillin; drain"],
["Kidney transplant, lung nodule, then seizures", "Nocardia — brain MRI; TMP-SMX + carbapenem/amikacin"],
["'TB' not responding, AFB negative", "Gram + modified acid-fast stain, prolonged culture"],
["Pelvic mass in a woman with IUD for years", "Actinomycosis possible — avoid unnecessary radical surgery; biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Relapse", "Courses too short (Valour)"],
["Brain abscess", "Nocardia; mortality up to 80% (CDC)"],
["Bone involvement", "Jaw, ribs, spine"],
["Unnecessary cancer surgery", "Mimicry"],
["Cotrimoxazole toxicity", "Rash, marrow suppression, hyperkalaemia"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular clinical review and repeat imaging guide duration; continue until lesions resolve (Merck). Monitor FBC, potassium and creatinine on long cotrimoxazole.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Actinomyces in tissue (Gram stain)", src: "images/actino-gram.jpg", mod: "Histopathology, tissue Gram stain", ctx: "Actinomycosis biopsy", loc: "Tissue section", find: "A cluster of fine branching filaments at the edge of a granule (arrow) beside red-stained inflammatory material", interp: "Gram-positive branching filaments forming a 'sulfur granule' — actinomycosis (Merck)", by: "Yale Rosen", page: "https://commons.wikimedia.org/wiki/File:Actinomycosis_-_Gram_stain_(5286050280).jpg", lic: "CC BY-SA 2.0" })}
${fig({ title: "Nocardia on modified acid-fast stain", src: "images/nocardia-mzn.jpg", mod: "Light microscopy, modified Ziehl-Neelsen stain", ctx: "Nocardia culture smear", loc: "Microscopy field", find: "Many thin, beaded, branching red filaments", interp: "Partially acid-fast branching rods typical of Nocardia (Merck)", by: "Ajay Kumar Chaurasiya", page: "https://commons.wikimedia.org/wiki/File:Nocardia_in_modified_Ziehl-Neelsen_staining.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic mass, sinus or nodule not responding", [F.e("Pus/tissue: Gram, modified acid-fast, AFB, culture (tell lab)"), F.a, F.d("Branching rods?"), F.a, F.b([["Acid-fast weak +", F.e("Nocardia: TMP-SMX ± carbapenem/amikacin; brain MRI")], ["Acid-fast −, granules", F.e("Actinomyces: penicillin G → amoxicillin; drain")]]), F.a, F.ok("Months of treatment; review imaging")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Short antibiotic course", "Relapse", "Months (Valour; Merck)"],
["Not imaging brain in nocardia", "Abscess in ~37% missed", "MRI"],
["Not telling the lab", "Organism not grown", "Request prolonged culture"],
["Radical surgery for 'cancer'", "Actinomycosis curable with drugs", "Biopsy first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Do sulfur granules contain sulfur?", "No — named for their yellow colour (Merck).")}
${qa("Intern/MO", "Which stain separates Nocardia from Actinomyces?", "Modified acid-fast: Nocardia weakly positive.")}
${qa("Specialist", "Actinomycosis IV penicillin dose?", "18–24 million units/day for 2–6 weeks (Valour 2014).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Actinomycosis. Updated May 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/anaerobic-bacteria/actinomycosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">DermNet. Actinomycosis (2014); Nocardiosis (2010). <a href="https://dermnetnz.org/topics/actinomycosis" target="_blank" rel="noopener">dermnetnz.org</a></li>
<li id="ref-4">Valour F, et al. Actinomycosis: etiology, clinical features, diagnosis, treatment, and management. Infect Drug Resist 2014. doi:10.2147/IDR.S39601</li>
<li id="ref-5">Merck Manual Professional. Nocardiosis. Sept 2025. <a href="https://www.merckmanuals.com/professional/infectious-diseases/gram-positive-bacilli/nocardiosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">CDC. Clinical Overview of Nocardiosis. Jan 2025. <a href="https://www.cdc.gov/nocardiosis/hcp/clinical-overview/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section. Main drugs on NEML; meropenem and imipenem are not"],
["Merck actinomycosis + nocardiosis", "<span class='pass'>Read directly</span>", ""],
["CDC nocardiosis", "<span class='pass'>Read directly</span>", "Jan 2025"],
["DermNet", "<span class='pass'>Read directly</span>", "Old (2010/2014)"],
["Penicillin G dose", "<span class='unv'>1 source</span>", "Valour 2014 (DOI checked)"],
["Cotrimoxazole dose for nocardia", "<span class='unv'>Not read</span>", "Frequency only (Merck)"],
["Calculator", "<span class='pass'>Tested</span>", "branchplan"]], "qc")}` }
]
});
