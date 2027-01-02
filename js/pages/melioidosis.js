/* Melioidosis (Burkholderia pseudomallei infection). NEW disease (batch N-48, 6 Dec 2026).
   Sources read directly: Dance D, Int J Antimicrob Agents 2014 (full text PMC4236584: international consensus tables — ceftazidime
   50 mg/kg up to 2 g IV 8-hourly or 6 g/day infusion; meropenem 25 mg/kg up to 1 g 8-hourly for neuromelioidosis, persistent bacteraemia
   or ICU; acute phase generally 10–14 days, > 4 weeks for severe/deep foci; add co-trimoxazole for brain, prostate or privileged sites;
   eradication co-trimoxazole weight bands (> 60 kg 2 × 960 mg 12-hourly; 40–60 kg 3 × 480 mg; < 40 kg 1 × 960 mg or 2 × 480 mg; child
   8/40 mg/kg max 320/1600 mg 12-hourly) or co-amoxiclav; minimum 12 weeks, up to 20; relapse risk falls with longer oral treatment).
   Sullivan et al., PLoS NTD 2020 Darwin guideline revision (full text PMC7544138: ceftazidime for most, meropenem for ICU; TMP-SMX added
   for cutaneous, bone/joint, CNS and deep collections; 165,000 cases / 89,000 deaths a year; risk factors diabetes, alcohol, chronic
   lung and kidney disease, immunosuppression; 20% no risk factor; minimum IV 3–4 weeks for multilobar pneumonia/bacteraemia; eradication
   ≥ 12 weeks; 9.7% relapse in Thailand). CDC clinical overview (Nov 2026: soil and water; incubation 1–4 weeks; ~10% chronic; liver,
   spleen, prostate abscesses; label lab samples; intensive phase 2 to > 8 weeks; eradication 3 to > 6 months with folic acid;
   alternatives co-amoxiclav, doxycycline; PEP 21 days; relapse usually within 1–2 years). Mukhopadhyay et al., Trop Med Infect Dis 2018
   (full text PMC6073985: India 583 published cases, Karnataka 306, Tamil Nadu 146; Manipal 231 cases — 36% pulmonary, rainy months, 69%
   diabetes, 48% bacteraemic, 12% mortality; misidentified as Pseudomonas or contaminant; no confirmed cases acquired in Nepal, Bhutan,
   Afghanistan or Pakistan, but modelling predicts undiagnosed disease there; not notifiable in South Asia; ceftazidime then
   co-trimoxazole used in India). Bhutan: STG 2024 has no melioidosis section; NEML 2025 has co-trimoxazole, co-amoxiclav, doxycycline,
   folic acid 5 mg; ceftazidime and meropenem not found on NEML. */
registerPage({
id: "melioidosis",
title: "Melioidosis",
subtitle: "A soil- and water-borne bacterial infection (Burkholderia pseudomallei) that strikes mainly people with diabetes, often in the rainy season. It causes pneumonia, septic shock and abscesses in the liver, spleen and prostate. It is often missed because laboratories mistake it for Pseudomonas, and it needs a long course — IV ceftazidime or meropenem, then at least 12 weeks of co-trimoxazole.",
age: "Adults (especially with diabetes); children", specs: ["medicine", "emerg"],
keywords: ["melioidosis", "Burkholderia pseudomallei", "Whitmore disease", "pseudomallei", "diabetic pneumonia sepsis", "liver abscess spleen abscess", "prostatic abscess", "splenic abscess", "rainy season sepsis", "soil bacteria", "ceftazidime melioidosis", "co-trimoxazole eradication", "Pseudomonas-like organism", "multiple abscesses"],
related: ["sepsis-adult", "pneumonia-adult", "dm-adult", "liverabscess-adult", "tb-adult", "scrub-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Melioidosis is caught from contaminated soil or water, through skin cuts, inhalation or swallowing (CDC). Worldwide it is estimated to cause about 165,000 cases and 89,000 deaths a year, with South Asia predicted to carry a large share (Sullivan; Mukhopadhyay).${r(2)}${r(4)}</p>
<div class="glance">
<div><h4>Who</h4><p><b>Diabetes</b> (69% of cases in Manipal), alcohol, kidney or lung disease, thalassaemia, immunosuppression (Mukhopadhyay; CDC).</p></div>
<div><h4>When</h4><p>Rainy (monsoon) months (Mukhopadhyay).</p></div>
<div><h4>Looks like</h4><p>Pneumonia, sepsis, liver/spleen/prostate abscesses, "TB that isn't TB".</p></div>
<div><h4>Diagnose</h4><p>Culture — <b>warn the lab</b>; it is often dismissed as <i>Pseudomonas</i> or a contaminant.</p></div>
<div><h4>Intensive</h4><p>IV ceftazidime (meropenem if severe) ≥ 10–14 days.</p></div>
<div><h4>Eradication</h4><p>Co-trimoxazole + folic acid ≥ 12 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A 2018 South Asia review found no confirmed melioidosis acquired in Bhutan, but modelling predicts undiagnosed disease here. Bhutan has the risk factors: diabetes, and farming in wet soil (Mukhopadhyay). Think of it in diabetic patients, especially returning travellers or migrant workers from India, Bangladesh or Southeast Asia, with pneumonia, sepsis or abscesses that do not respond. Bhutan STG 2024 has no melioidosis section. NEML 2025 has <b>co-trimoxazole</b>, <b>co-amoxiclav</b>, <b>doxycycline</b> and <b>folic acid 5 mg</b>. <b>Ceftazidime and meropenem were not found on the NEML</b>; meropenem is used at referral hospitals under the Bhutan Sepsis Quick Guide. Refer severe cases to JDWNRH, and tell the microbiology laboratory.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p><i>Burkholderia pseudomallei</i> is a Gram-negative soil bacterium, naturally resistant to many antibiotics (Dance; Sullivan). It is endemic in Southeast Asia and northern Australia and increasingly recognised in South Asia (Sullivan; Mukhopadhyay). India has published several hundred cases, mostly from Karnataka and Tamil Nadu, and the true number is probably much higher (Mukhopadhyay).${r(4)}</p>
${tbl(["Fact", "Detail"], [
["Incubation", "Usually 1–4 weeks (CDC); infection can also stay latent for years"],
["Chronic form", "About 10% present with illness lasting ≥ 2 months (CDC)"],
["No risk factor", "About 20% of cases (Sullivan)"],
["Mortality", "12% in Manipal, 35% in Thailand, 14% in northern Australia (Mukhopadhyay); 6.8% in Darwin 2012–2017 (Sullivan)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Melioidosis", [F.s("Soil / water exposure (cuts, inhalation, swallowing)"), F.a, F.e("Bacteria survive inside cells; diabetes impairs neutrophils"), F.a, F.d("Course?"), F.a, F.b([["Acute", F.e("Pneumonia, bacteraemia, septic shock")], ["Subacute / chronic", F.e("Abscesses: liver, spleen, prostate, skin, bone, brain")]]), F.a, F.e("Relapse if eradication phase is short")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Dance 2014 (consensus)", "Darwin 2020", "CDC", "This guide"], [
["Minimum IV phase", "10–14 days; > 4 weeks for severe or deep foci", "3–4 weeks for multilobar pneumonia or with bacteraemia", "2 to > 8 weeks", "≥ 2 weeks; longer by focus"],
["Add co-trimoxazole to IV phase", "Brain, prostate, privileged sites", "Skin, bone/joint, CNS, deep collections", "Non-pulmonary focal sites", "Add for these foci"],
["Eradication length", "≥ 12 weeks, up to 20", "≥ 12 weeks", "3 to > 6 months", "≥ 12 weeks; longer for bone, CNS"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features"], [
["Pneumonia (most common — 36% in Manipal)", "Fever, cough, consolidation; can be fulminant or TB-like with upper-lobe cavities (Mukhopadhyay; CDC)"],
["Bacteraemia / septic shock", "Fever, hypotension, multi-organ failure; 48% bacteraemic in Manipal (Mukhopadhyay)"],
["Abscesses", "Liver, spleen, prostate, kidney, muscle, skin (CDC)"],
["Skin and soft tissue", "Ulcer, nodule, skin abscess (CDC)"],
["Bone and joint", "Septic arthritis, osteomyelitis"],
["Neurological", "Brain abscess, encephalomyelitis — confusion, seizures (CDC)"],
["Other sites", "Parotid, neck and scrotal abscesses, pericarditis (signs diagram)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Tuberculosis", "Cavities and weight loss in both — send routine cultures as well as AFB"],
["Other community-acquired pneumonia / sepsis", "Does not respond to usual antibiotics (ceftriaxone, amoxicillin)"],
["Amoebic or pyogenic liver abscess", "Multiple small liver and splenic abscesses suggest melioidosis"],
["Scrub typhus, leptospirosis", "Eschar; jaundice and renal failure after floods"],
["Typhoid", "Blood culture distinguishes"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Notes"], [
["Cultures (gold standard)", "Blood, sputum, urine, pus, throat or rectal swab, CSF (CDC). <b>Label the request \"suspected melioidosis\"</b> — a hazard to lab staff, and often mistaken for <i>Pseudomonas</i> or a contaminant, including on automated systems (Mukhopadhyay; CDC)"],
["Simple lab clue", "Any oxidase-positive, non-lactose-fermenting Gram-negative rod may be labelled \"Pseudomonas sp.\" — ask for full identification; the three-antibiotic disc test helps screen (Mukhopadhyay)"],
["Serology (IHA)", "29% of healthy people seropositive in Udupi — a positive result does not prove disease (Mukhopadhyay)"],
["Abdominal ultrasound or CT", "Look for liver, spleen and prostate abscesses"],
["Chest X-ray", "Consolidation, cavities"],
["Glucose, HbA1c, renal function", "Undiagnosed diabetes is common"]])}
` },

{ id: "staging", title: "Melioidosis antibiotic plan", html: `
<p>Enter weight, focus and severity; the tool gives the intensive-phase drug and dose, whether to add co-trimoxazole, and the eradication dose band (Dance; Sullivan; CDC).</p>
<div class="calc" data-calc="meliplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>1. Intensive phase (IV)</h4>
<ul>
<li><b>Ceftazidime</b> 50 mg/kg (up to 2 g) IV every 8 hours — or 6 g/day by continuous infusion after a 2 g bolus (Dance); every 6–8 hours (CDC).${r(1)}${r(3)}</li>
<li><b>Meropenem</b> 25 mg/kg (up to 1 g) IV every 8 hours for ICU patients, neurological disease or persistent bacteraemia (Dance; Sullivan; CDC).</li>
<li>Add <b>co-trimoxazole</b> (same dose as eradication) for brain, prostate, bone/joint, skin and deep collections (Dance; Sullivan; CDC).</li>
<li>Duration: at least 10–14 days. Give more than 4 weeks for septic shock, deep abscesses, extensive lung disease, bone, joint or neurological disease (Dance). In Darwin the minimum is 3–4 weeks for multilobar pneumonia or bacteraemic pneumonia (Sullivan).</li>
<li><b>Drain</b> abscesses where possible; control glucose; supportive ICU care.</li>
</ul>
<h4>2. Eradication phase (oral) — at least 12 weeks</h4>
<ul>
<li><b>Co-trimoxazole</b> by weight (Dance), with folic acid (CDC):${r(1)}
${tbl(["Weight", "Dose every 12 hours"], [
["> 60 kg", "Two 960 mg (160/800) tablets"],
["40–60 kg", "Three 480 mg (80/400) tablets"],
["< 40 kg", "One 960 mg tablet (or two 480 mg)"],
["Child", "8/40 mg/kg (max 320/1600 mg)"]])}</li>
<li>Alternatives if resistant or intolerant: <b>co-amoxiclav</b> 20/5 mg/kg every 8 hours (Dance), or doxycycline (CDC).</li>
<li>Longer eradication (up to 20 weeks or more) for bone, CNS or deep disease. The relapse risk falls with each extra 4 weeks of oral treatment (Dance).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (source)", "Bhutan"], [
["Ceftazidime", "50 mg/kg (max 2 g) IV 8-hourly (Dance); 6–8-hourly (CDC)", "Not found on NEML 2025"],
[dr("meropenem"), "25 mg/kg (max 1 g) IV 8-hourly (Dance; CDC 8-hourly)", "Not found on NEML 2025; used at referral hospitals (Sepsis Quick Guide)"],
[dr("cotrimoxazole"), "Weight bands above, 12-hourly, ≥ 12 weeks (Dance; CDC)", "NEML"],
[dr("folic_acid"), "With co-trimoxazole (CDC)", "NEML 5 mg"],
[dr("coamoxiclav"), "20/5 mg/kg 8-hourly (Dance)", "NEML"],
[dr("doxycycline"), "Third-line eradication (CDC)", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes", "The main risk factor; control glucose; screen everyone with melioidosis for diabetes"],
["Children", "Weight-based doses (Dance)"],
["Pregnancy", "Specialist advice — co-trimoxazole and doxycycline need careful choice"],
["Kidney disease", "Adjust ceftazidime, meropenem and co-trimoxazole doses; monitor potassium and creatinine"],
["Laboratory staff exposed", "Post-exposure co-trimoxazole for 21 days (CDC)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Diabetic farmer, pneumonia and shock in monsoon, no response to ceftriaxone", "Blood cultures labelled for melioidosis; switch to meropenem or ceftazidime; abdominal ultrasound"],
["Lab reports \"Pseudomonas sp., gentamicin resistant\"", "Ask the lab to exclude B. pseudomallei"],
["Patient wants to stop co-trimoxazole at 4 weeks because he feels well", "Explain relapse risk; continue ≥ 12 weeks"],
["Splenic and liver abscesses on ultrasound in a diabetic", "Think melioidosis; cultures; drain large abscesses"],
["Relapse a year after treatment", "Usually incomplete eradication (CDC); repeat both phases"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Septic shock and death</li><li>Multiple organ abscesses; mycotic aneurysm</li><li>Neurological damage</li><li>Relapse — 9.7% in one Thai study (Sullivan), usually within 1–2 years if treatment is incomplete (CDC)</li><li>Co-trimoxazole toxicity: rash, cytopenia, high potassium, kidney injury</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Monthly review during eradication: check adherence, blood count, creatinine and potassium. Repeat imaging for abscesses. Advise patients to return with any fever in the next 1–2 years, because relapse is possible. Diabetes care, and protective footwear and gloves for work in wet soil.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Signs of melioidosis", src: "images/melioidosis-signs.svg", mod: "Diagram", ctx: "Body sites affected", loc: "Whole body", find: "Pneumonia, septic shock, abscesses in brain, parotid, neck, lung, liver, spleen, kidney, prostate, soft tissue; septic arthritis, osteomyelitis", interp: "Melioidosis can involve almost any organ — search for hidden abscesses (CDC)", by: "Cerevisae", page: "https://commons.wikimedia.org/wiki/File:Signs_of_melioidosis.svg", lic: "CC BY-SA 4.0" })}
${fig({ title: "Burkholderia pseudomallei on Gram stain", src: "images/burkholderia-gram.jpg", mod: "Microscopy (Gram stain)", ctx: "Culture smear", loc: "Arrows mark bacilli", find: "Gram-negative rods with bipolar (safety-pin) staining", interp: "Suggestive of B. pseudomallei — confirm by culture and identification; warn the lab", by: "Neha Shrestha, Mahesh Adhikari, Vivek Pant, et al.", page: "https://commons.wikimedia.org/wiki/File:Burkholderia_pseudomallei_gram_stain_safety_pin_apperance.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diabetic with sepsis or pneumonia in the rainy season", [F.s("Cultures labelled 'suspected melioidosis'"), F.a, F.d("Severe / ICU / CNS?"), F.a, F.b([["Yes", F.e("Meropenem 25 mg/kg 8-hourly")], ["No", F.ok("Ceftazidime 50 mg/kg 8-hourly")]]), F.a, F.e("Ultrasound abdomen; drain abscesses; add co-trimoxazole for deep foci"), F.a, F.ok("Then co-trimoxazole + folic acid ≥ 12 weeks")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Using usual pneumonia antibiotics only", "Broad intrinsic resistance (Sullivan)", "Ceftazidime or meropenem"],
["Accepting \"Pseudomonas sp.\" or \"contaminant\"", "Missed diagnosis (Mukhopadhyay)", "Tell the lab your suspicion"],
["Stopping after the IV phase", "Relapse", "≥ 12 weeks eradication"],
["Not imaging the abdomen", "Hidden abscesses", "Ultrasound/CT"],
["Assuming it doesn't occur here", "Underdiagnosis in South Asia", "Think of it in diabetics with sepsis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Causative organism?", "Burkholderia pseudomallei, a Gram-negative soil bacterium.")}
${qa("Intern/MO", "Main risk factor?", "Diabetes mellitus.")}
${qa("Intern/MO", "Two treatment phases?", "IV intensive (ceftazidime or meropenem) then oral eradication (co-trimoxazole) for at least 12 weeks.")}
${qa("Specialist", "Co-trimoxazole dose for a 55 kg adult?", "Three 480 mg tablets every 12 hours, with folic acid (Dance).")}
${qa("Specialist", "When choose meropenem over ceftazidime?", "ICU/septic shock, neurological melioidosis or persistent bacteraemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dance D. Treatment and prophylaxis of melioidosis. Int J Antimicrob Agents 2014;43(4):310-318. <a href="https://doi.org/10.1016/j.ijantimicag.2014.01.005" target="_blank" rel="noopener">doi:10.1016/j.ijantimicag.2014.01.005</a></li>
<li id="ref-2">Sullivan RP, Marshall CS, Anstey NM, et al. 2020 Review and revision of the 2015 Darwin melioidosis treatment guideline; paradigm drift not shift. PLoS Negl Trop Dis 2020;14(9):e0008659. <a href="https://doi.org/10.1371/journal.pntd.0008659" target="_blank" rel="noopener">doi:10.1371/journal.pntd.0008659</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. Clinical overview of melioidosis. Nov 2026. <a href="https://www.cdc.gov/melioidosis/hcp/clinical-overview/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-4">Mukhopadhyay C, Shaw T, Varghese GM, Dance DAB. Melioidosis in South Asia (India, Nepal, Pakistan, Bhutan and Afghanistan). Trop Med Infect Dis 2018;3(2):51. <a href="https://doi.org/10.3390/tropicalmed3020051" target="_blank" rel="noopener">doi:10.3390/tropicalmed3020051</a></li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Dance 2014 consensus tables", "<span class='pass'>Read directly</span>", "Full text PMC4236584"],
["Darwin 2020 revision", "<span class='pass'>Read directly</span>", "Full text PMC7544138"],
["CDC clinical overview", "<span class='pass'>Read directly</span>", "Nov 2026"],
["South Asia review (Bhutan, India)", "<span class='pass'>Read directly</span>", "Full text PMC6073985"],
["Ceftazidime / meropenem mg/kg", "<span class='unv'>1 source</span>", "Dance; frequency confirmed by CDC"],
["Co-trimoxazole weight bands", "<span class='unv'>1 source</span>", "Dance; 12-hourly + folic acid confirmed by CDC"],
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No STG section; ceftazidime/meropenem not on NEML"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "meliplan"]], "qc")}` }
]
});
