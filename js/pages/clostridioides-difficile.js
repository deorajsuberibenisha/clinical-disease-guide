/* Clostridioides difficile infection (C. diff colitis, pseudomembranous colitis). NEW disease (batch N-97, 11 Dec 2026). Related:
   ge-adult (acute diarrhoea), ge-child, sepsis-adult, aki-adult, ibd-child.
   Sources read: Bhutan STG 2024 — no C. difficile section (grep "difficile"/"pseudomembran": nothing); metronidazole 400 mg tab and
   5 mg/mL IV are on the NEML 2025 (E), vancomycin 500 mg powder for injection (V; given orally for CDI) — no fidaxomicin, no oral
   vancomycin capsule. Merck Manual Professional, Clostridioides difficile infection (full review Dec 2025: risk factors, carriage 4–15%
   of healthy adults, up to 21% in hospital; BI/NAP1/027; cephalosporins, penicillins, clindamycin, fluoroquinolones; symptoms 5–10 days
   after antibiotics up to 2 months; GDH + toxin, NAAT for discordant; test only symptomatic patients; no repeat within 7 days;
   oral vancomycin or fidaxomicin 10 days (ACG 2021); fidaxomicin preferred (IDSA/SHEA 2021); metronidazole only if others unavailable;
   fulminant vancomycin 500 mg QDS + metronidazole 500 mg IV q8h, rectal vancomycin 500 mg in 10 mL QDS if ileus; recurrence 15–20%;
   FMT; bezlotoxumab no longer manufactured; spore-killing disinfectants). Bishop EJ, Tiruvoipati R. J Antimicrob Chemother 2022
   (PMC9780550; IDSA/SHEA 2021 vs ESCMID 2021 vs ASID 2016 tables: severity definitions; fidaxomicin 200 mg BD 10 days; extended-pulsed;
   vancomycin 125 mg QDS 10 days; taper-pulse example; metronidazole 500 mg TDS 10–14 days; vancomycin then rifaximin 400 mg TDS 20 days;
   rectal vancomycin 500 mg in 100 mL q6h; FMT after ≥ 2 recurrences). FDA vancomycin hydrochloride capsules label (DailyMed, Aug 2026:
   adult 125 mg QDS 10 days; child 40 mg/kg/day in 3–4 doses 7–10 days, max 2 g/day). Fidaxomicin paediatric FDA weight bands read in
   the 2022 review PMC9514785 (Clin Pharmacol Adv Appl). Adult doses: two sources (Bishop/IDSA-ESCMID + Merck/FDA). Child vancomycin:
   FDA label only (IDSA/SHEA 2017 paediatric section NOT read — marked). Image: CC0 endoscopy photograph (Wikimedia Commons). */
registerPage({
id: "clostridioides-difficile",
title: "Clostridioides difficile infection (C. diff colitis)",
subtitle: "Toxin-producing C. difficile overgrows in a colon whose normal bacteria have been wiped out by antibiotics, causing watery diarrhoea, pseudomembranous colitis and, rarely, toxic megacolon. It is the commonest cause of hospital antibiotic-associated diarrhoea. Stop the culprit antibiotic, confirm with a stool toxin test and treat with oral vancomycin or fidaxomicin — metronidazole only when neither is available.",
age: "Adults (especially older inpatients); children over 1 year", specs: ["id", "gi", "medicine"],
keywords: ["Clostridioides difficile", "Clostridium difficile", "C. diff", "CDI", "CDAD", "pseudomembranous colitis", "antibiotic-associated diarrhoea", "antibiotic-associated colitis", "toxic megacolon", "fidaxomicin", "oral vancomycin", "faecal microbiota transplant", "FMT", "GDH", "toxin A B", "ribotype 027", "hospital-acquired diarrhoea"],
related: ["ge-adult","ge-child","sepsis-adult","aki-adult","ibd-child"],
updated: "11 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">New diarrhoea (≥ 3 loose stools in 24 h) during or within 2 months of antibiotics, or after 72 h in hospital = test for C. difficile (Merck).${r(1)} Treat a first episode with oral ${dr("vancomycin")} 125 mg four times daily or fidaxomicin 200 mg twice daily for 10 days (IDSA/SHEA 2021; ESCMID 2021).${r(2)} Oral ${dr("metronidazole")} is the fall-back only if neither is available.${r(1, 2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Antibiotics (cephalosporins, clindamycin, quinolones, co-amoxiclav).</p></div>
<div><h4>Test</h4><p>GDH antigen + toxin; PCR if discordant.</p></div>
<div><h4>Severe</h4><p>WBC > 15 or creatinine ≥ 1.5 mg/dL (133 µmol/L).</p></div>
<div><h4>Treat</h4><p>Oral vancomycin 125 mg QDS × 10 days.</p></div>
<div><h4>Fulminant</h4><p>Vanco 500 mg QDS + IV metronidazole; surgeon.</p></div>
<div><h4>Spread</h4><p>Spores: soap-and-water hands, bleach cleaning.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no C. difficile section. On the NEML 2025: metronidazole 400 mg tablet and IV infusion (E), and vancomycin 500 mg powder for injection (V) ${r(4)}. The IV vial can be reconstituted and given <b>by mouth or nasogastric tube</b> for C. difficile (IV vancomycin does not reach the colon) — a hospital pharmacy practice ${LB.exp()}. Fidaxomicin and faecal microbiota transplant are not available locally; refer recurrent disease. Alcohol hand rub does not kill spores: wash with soap and water.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Organism", "Clostridioides (formerly Clostridium) difficile — anaerobic, spore-forming, gram-positive; toxins A and B (Merck)"],
["Carriage", "4–15% of healthy adults, up to 21% of inpatients, 15–30% of care-home residents; most infants are colonised without disease (Merck)"],
["Setting", "Classically hospital-acquired; community cases are rising (Merck)"],
["Risk factors", "Older age, antibiotics, long admission, care home, severe illness, PPIs and H2 blockers, abdominal surgery (Merck)"],
["Virulent strain", "BI/NAP1/027 — more toxin, more severe, more relapse (Merck)"],
["Recurrence", "15–20% after a first episode, usually within weeks (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Antibiotic → colitis", [F.s("Antibiotic kills normal colonic flora"), F.a, F.e("Ingested spores (hands, surfaces) or own C. difficile germinate"), F.a, F.e("Toxins A and B damage colonocytes → fluid secretion"), F.a, F.e("Pseudomembranes: yellow-white plaques of fibrin, neutrophils, debris"), F.a, F.e("Severe: colonic dilatation, ileus, perforation, shock")])}
<p>Highest-risk antibiotics: third-generation cephalosporins, penicillins (ampicillin, amoxicillin), clindamycin and fluoroquinolones; some chemotherapy drugs also trigger it (Merck) ${r(1)}. Antimotility drugs (loperamide) make toxic megacolon more likely (Merck).</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["First-line drug", "Fidaxomicin preferred, vancomycin alternative (IDSA/SHEA 2021; ESCMID 2021)", "Vancomycin or fidaxomicin equally (ACG 2021, via Merck)", "Oral vancomycin in Bhutan (availability); fidaxomicin if obtainable"],
["Metronidazole", "Only if vancomycin/fidaxomicin unavailable (IDSA/SHEA, ESCMID, Merck)", "Still first-line for non-severe (ASID 2016, via Bishop 2022)", "Fall-back only; never for recurrence or severe disease"],
["Severe definition", "WBC > 15 or creatinine ≥ 1.5 mg/dL (IDSA/SHEA)", "Adds creatinine > 50% above baseline and temperature > 38.5 °C (ESCMID)", "Use either — the calculator flags any"],
["Rectal vancomycin", "500 mg in 100 mL saline every 6 h (IDSA/SHEA via Bishop)", "500 mg in 10 mL saline 4 times daily (Merck)", "500 mg every 6 h; volume per local practice"],
["Fulminant adjunct", "IV metronidazole 500 mg q8h (IDSA/SHEA)", "Consider IV tigecycline (ESCMID)", "IV metronidazole (on NEML)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Timing", "Usually 5–10 days after starting antibiotics; can be day 1 or up to 2 months later"],
["Diarrhoea", "Mild and semi-formed to frequent watery; sometimes bloody"],
["Abdomen", "Cramps and mild tenderness; nausea and vomiting are rare"],
["Systemic", "Fever and leucocytosis (very high WBC is a clue)"],
["Fulminant colitis", "Very ill, tachycardia, distension, tenderness; diarrhoea may stop when ileus develops"],
["Perforation", "Peritoneal signs"],
["Rare", "Reactive arthritis after infection"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Simple antibiotic-associated diarrhoea", "Mild, stops when antibiotic stopped, toxin negative"],
["Infective gastroenteritis (Salmonella, Shigella, Campylobacter)", "Community outbreak, dysentery; stool culture"],
["Laxatives or enteral feeds", "Check the drug chart before testing (Merck)"],
["Inflammatory bowel disease flare", "Known IBD — but CDI complicates IBD flares; test both"],
["Ischaemic colitis", "Older patient, vascular disease, sudden pain with bloody stool"],
["Neutropenic enterocolitis", "Chemotherapy, neutropenia, right iliac fossa pain"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use", "Note"], [
["Stool GDH antigen (EIA)", "Screening", "Sensitive; shows the organism, not toxin (Merck)"],
["Stool toxin A/B (EIA)", "Confirms active disease", "Specific but misses some cases (Merck)"],
["NAAT/PCR for toxin gene", "Resolves discordant GDH/toxin", "Very sensitive; stays positive after cure — not a test of cure (Merck)"],
["CBC, creatinine, electrolytes, albumin, lactate", "Severity", "WBC > 15, creatinine ≥ 1.5 mg/dL, albumin < 25 g/L, lactate rise = severe (Bishop 2022)"],
["Abdominal X-ray / CT", "Suspected megacolon, perforation", "Colon dilatation, wall thickening, fat stranding (Merck; ESCMID via Bishop)"],
["Sigmoidoscopy", "Ileus, or tests non-diagnostic", "Pseudomembranes (Merck)"]])}
<p>Test only unformed stool from symptomatic patients; one sample is enough — do not repeat within 7 days unless the picture changes; do not test for cure (Merck) ${r(1)}.</p>
` },

{ id: "staging", title: "Severity and regimen tool", html: `
<p>Enter blood results and clinical flags; the tool grades severity and gives the regimen for the episode (IDSA/SHEA 2021; ESCMID 2021; Merck; FDA label for children).</p>
<div class="calc" data-calc="cdiffcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Stop the inciting antibiotic</b> or switch to a lower-risk one; stop PPIs if not essential; no loperamide (Merck).${r(1)}</li>
<li><b>Contact precautions:</b> single room with own toilet, gloves and gowns, soap-and-water hand washing, sporicidal (chlorine) cleaning (Merck).</li>
<li><b>Non-severe and severe first episode:</b> oral ${dr("vancomycin")} 125 mg four times daily for 10 days, or fidaxomicin 200 mg twice daily for 10 days (IDSA/SHEA; ESCMID; Merck).${r(2, 3)}</li>
<li><b>Only if neither is available:</b> oral ${dr("metronidazole")} 500 mg every 8 h for 10 days (Bishop 2022; Merck) — Bhutan tablet strength 400 mg (ASID 400 mg TDS).</li>
<li><b>Fulminant:</b> vancomycin 500 mg orally/NG every 6 h + metronidazole 500 mg IV every 8 h; rectal vancomycin if ileus; early surgical review — subtotal colectomy or loop ileostomy may save life (Merck; IDSA/SHEA).</li>
<li><b>Recurrence:</b> fidaxomicin or vancomycin taper-pulse; from the second recurrence add rifaximin follow-on or FMT (IDSA/SHEA; Merck).</li>
<li>Fluids and electrolytes; nutrition; review all antibiotics daily (stewardship).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("vancomycin", "Vancomycin (oral)"), "125 mg QDS × 10 days; fulminant 500 mg QDS; child 40 mg/kg/day in 3–4 doses (max 2 g/day) × 7–10 days", "IDSA/SHEA; Merck; FDA label. NEML: IV vial given orally"],
["Fidaxomicin", "200 mg BD × 10 days; extended-pulsed 200 mg BD days 1–5 then alternate days to day 25; child bands 80–200 mg BD", "Not on NEML; lower recurrence than vancomycin (Merck)"],
[dr("metronidazole"), "500 mg PO TDS × 10 days (only if no alternative); 500 mg IV q8h in fulminant disease", "NEML E; not for recurrence"],
["Rifaximin", "400 mg TDS × 20 days after vancomycin (2nd+ recurrence)", "IDSA/SHEA via Bishop 2022; not on NEML"],
["Faecal microbiota (FMT, licensed products)", "After ≥ 2 treated recurrences", "Referral centres only"],
["Avoid", "Loperamide and other antimotility drugs; probiotics not proven (Merck)", "—"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants < 1 year", "Usually colonised, not infected — testing generally not advised (Merck; PMC9514785 review)"],
["Children", "Oral vancomycin 40 mg/kg/day (FDA); fidaxomicin from 6 months by weight band (FDA bands)"],
["Older adults", "Highest risk and mortality; extended-pulsed fidaxomicin reduces recurrence (ESCMID via Bishop)"],
["Pregnancy", "Oral vancomycin is poorly absorbed — preferred " + LB.exp() + ""],
["IBD", "Test every flare for C. difficile; treat both"],
["Must continue antibiotics for another infection", "Continue CDI treatment for the antibiotic course; oral vancomycin prophylaxis has some evidence (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 6 of ceftriaxone, 6 watery stools, WBC 22", "Severe CDI — stop/switch ceftriaxone, oral vancomycin 125 mg QDS, fluids, daily review"],
["Distended silent abdomen, BP 85/50", "Fulminant: vancomycin 500 mg NG QDS + rectal + IV metronidazole; CT; surgeon"],
["Only metronidazole and IV vancomycin vials in stock", "Reconstitute the vial and give 125 mg orally QDS (pharmacy); metronidazole only if that fails"],
["PCR positive after cure, no diarrhoea", "Do not retreat — PCR stays positive (Merck)"],
["Third episode in 6 months", "Vancomycin taper-pulse or fidaxomicin; refer for FMT"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Dehydration, acute kidney injury, hypokalaemia", "Merck"],
["Toxic megacolon, ileus", "Merck"],
["Colonic perforation, peritonitis, sepsis", "Merck"],
["Recurrence (15–20%)", "Merck"],
["Death — highest in fulminant disease", "Bishop 2022"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Expect fewer stools within 3 days; no test of cure (Merck).</li>
<li>Warn about recurrence in the next 8 weeks — return early with diarrhoea.</li>
<li>Flag the record: future antibiotics only when clearly needed, avoid clindamycin and quinolones where possible.</li>
<li>Review whether the PPI is still needed.</li>
</ul>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Pseudomembranous colitis at endoscopy", src: "images/cdiff-pseudomembranes.jpg", mod: "Colonoscopy", ctx: "Clostridioides difficile colitis", loc: "Colonic mucosa", find: "Multiple raised yellow-white plaques (pseudomembranes) on reddened mucosa", interp: "Pseudomembranes in a patient with diarrhoea after antibiotics are typical of C. difficile colitis (Merck)", by: "Narraburra", page: "https://commons.wikimedia.org/wiki/File:Clostridioides_(pseudomembranous)_colitis.jpg", lic: "CC0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diarrhoea ≥ 3/day after antibiotics or > 72 h in hospital", [F.e("Isolate; stop culprit antibiotic; send ONE stool for GDH + toxin"), F.a, F.d("Shock, ileus or megacolon?"), F.a, F.b([["Yes", F.e("Vanco 500 mg QDS + IV metronidazole; surgeon")], ["No", F.d("First episode?")]]), F.a, F.b([["Yes", F.e("Vanco 125 mg QDS or fidaxomicin × 10 days")], ["Recurrence", F.e("Fidaxomicin / vanco taper; FMT referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving IV vancomycin for C. diff", "Does not reach the colon", "Oral or NG route (or rectal)"],
["Metronidazole for severe disease", "Inferior cure", "Oral vancomycin"],
["Loperamide for the diarrhoea", "Risk of toxic megacolon (Merck)", "Avoid antimotility drugs"],
["Testing formed stool or retesting for cure", "Detects carriage", "Test only symptomatic liquid stool, once"],
["Alcohol gel only", "Spores survive", "Soap and water; chlorine cleaning"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which antibiotics carry the highest risk?", "Third-generation cephalosporins, penicillins, clindamycin, fluoroquinolones (Merck).")}
${qa("Student", "What are pseudomembranes?", "Yellow-white plaques of fibrin and inflammatory cells on the colonic mucosa (Merck).")}
${qa("Intern/MO", "First episode, WBC 18: drug and dose?", "Oral vancomycin 125 mg QDS 10 days or fidaxomicin 200 mg BD 10 days (IDSA/SHEA 2021).")}
${qa("Intern/MO", "Why not test after treatment?", "PCR stays positive; there is no test of cure (Merck).")}
${qa("Specialist", "Second recurrence options?", "Fidaxomicin, vancomycin taper-pulse, vancomycin then rifaximin, FMT (IDSA/SHEA; Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bush LM, Vazquez-Pertejo MT. Clostridioides difficile infection. Merck Manual Professional Version. Full review Dec 2025. <a href="https://www.merckmanuals.com/professional/infectious-diseases/anaerobic-bacteria/clostridioides-difficile-infection" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Bishop EJ, Tiruvoipati R. Management of Clostridioides difficile infection in adults and challenges in clinical practice: review and comparison of current IDSA/SHEA, ESCMID and ASID guidelines. J Antimicrob Chemother 2022;78:21-30. doi:10.1093/jac/dkac404. <a href="https://europepmc.org/article/PMC/PMC9780550" target="_blank" rel="noopener">PMC9780550</a></li>
<li id="ref-3">US FDA. Vancomycin hydrochloride capsules — prescribing information (DailyMed, Aug 2026). <a href="https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=vancomycin+capsules" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024 (no CDI section).</li>
<li id="ref-5">Fidaxomicin use in the pediatric population with Clostridioides difficile. Clin Pharmacol 2022. doi:10.2147/cpaa.s273318. <a href="https://europepmc.org/article/PMC/PMC9514785" target="_blank" rel="noopener">PMC9514785</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No CDI section; metronidazole E, vancomycin injection V"],
["Merck (Dec 2025), Bishop 2022 (IDSA/SHEA + ESCMID tables), FDA label", "<span class='pass'>Read directly</span>", "2022–2026"],
["Adult doses", "<span class='pass'>Two sources</span>", "IDSA/SHEA/ESCMID via Bishop + Merck/FDA"],
["Child vancomycin dose", "<span class='warn'>One source</span>", "FDA label; IDSA/SHEA 2017 paediatric section Not read"],
["Oral use of IV vancomycin vial; pregnancy choice", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "cdiffplan"]], "qc")}` }
]
});
