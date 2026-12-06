/* Listeriosis. NEW disease (batch N-54, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). NEML 2025: ampicillin 500 mg injection, amoxicillin, gentamicin, cotrimoxazole.
   Merck Manual Professional, Listeriosis (Sept 2025/2026: gram-positive tumbling bacilli; dairy, raw vegetables, deli meats,
   refrigerated ready-to-eat foods; ~1600 US cases a year; neonates, ≥ 65, immunocompromised, pregnancy; invasive incubation average
   5 days (0–29); gastroenteritis within 24 h lasting 1–3 days; bacteraemia, meningitis 20–30% worldwide, rhombencephalitis;
   meningitis mortality 15–29%; blood/CSF culture — alert lab; PCR; stool culture not indicated; ampicillin/amoxicillin/penicillin ±
   gentamicin; pregnancy IV ampicillin at least 2 weeks; meningitis IV ampicillin at least 21 days; endocarditis 6 weeks with
   gentamicin; bacteraemia 1–2 weeks beyond defervescence; TMP-SMX for penicillin allergy; cephalosporins not effective;
   avoid soft unpasteurised cheese, raw milk, deli meats unless heated to 73.9 °C, smoked seafood). Merck Acute Bacterial Meningitis
   (Sept 2026: ampicillin adult 2–3 g every 4 h, child > 1 month 75 mg/kg every 6 h; gentamicin adult 2 mg/kg every 8 h, child
   2.5 mg/kg every 8 h; empiric ampicillin for < 3 months, > 50 years and impaired cell-mediated immunity). Merck Neonatal
   Listeriosis (Apr 2026: sepsis signs; early vs delayed onset; granulomatosis infantiseptica; mortality 7–29%; ampicillin +
   gentamicin 14 days, 21 for meningitis). CDC Clinical overview (Sept 2025: CFR ~20%; serotypes 1/2a, 1/2b, 4b cause 95%; nearly
   25% of pregnancy-associated cases end in fetal loss or newborn death; early onset ≤ 6 days, late 7–28 days; stool culture not
   recommended) and CDC Caring for patients (Aug 2024: asymptomatic person who ate recalled food — no testing or treatment, return
   if symptoms within 2 months; fever > 38.1 °C with compatible symptoms — blood culture and IV ampicillin + gentamicin 14–21 days;
   mild afebrile — expectant or blood culture). WHO Listeriosis fact sheet (Feb 2018: pregnant women ~20 times, HIV ≥ 300 times more
   likely; invasive incubation 1–2 weeks, up to 90 days; mortality 20–30%; grows at fridge temperature). */
registerPage({
id: "listeriosis",
title: "Listeriosis",
subtitle: "A food-borne infection with Listeria monocytogenes, a bacterium that keeps growing in the fridge. Healthy people usually get a short tummy upset, but in pregnancy it can kill the baby, and in newborns, older adults and the immunosuppressed it causes septicaemia and meningitis — about 1 in 5 invasive cases die. Ampicillin treats it; cephalosporins do not.",
age: "Pregnancy, newborns, adults ≥ 65, immunocompromised", specs: ["medicine", "obg", "paeds"],
keywords: ["listeriosis", "listeria", "listeria monocytogenes", "listeria meningitis", "rhombencephalitis", "listeria pregnancy", "neonatal listeria", "granulomatosis infantiseptica", "deli meat", "soft cheese", "unpasteurised milk", "food recall listeria", "ampicillin gentamicin"],
related: ["meningitis-adult", "meningitis-child", "antenatal-care", "hiv-adult", "kidney-transplant-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cephalosporins do not work against Listeria (Merck) — so in a newborn, a pregnant woman, anyone over 50 or the immunosuppressed with meningitis, add ${dr("ampicillin")} to the empirical regimen (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Foods</h4><p>Soft unpasteurised cheese, raw milk, deli meats, smoked fish, ready-to-eat foods (Merck; WHO).</p></div>
<div><h4>Pregnancy</h4><p>~20 times more likely (WHO); ~25% fetal loss or newborn death (CDC).</p></div>
<div><h4>Diagnose</h4><p>Blood and CSF culture — not stool (CDC).</p></div>
<div><h4>Treat</h4><p>IV ampicillin ± gentamicin 14–21 days (CDC).</p></div>
<div><h4>Allergy</h4><p>Co-trimoxazole (Merck).</p></div>
<div><h4>Death</h4><p>About 20% of invasive cases (CDC).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Ampicillin injection, amoxicillin, gentamicin and co-trimoxazole are on the NEML. Where raw (unpasteurised) milk or soft fresh cheese is eaten, advise pregnant women and the immunosuppressed to boil milk and eat cheese cooked (Merck advice on unpasteurised products).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Organism", "Listeria monocytogenes — gram-positive rod, tumbling motility; grows at fridge temperature (Merck; WHO)"],
["Serotypes", "1/2a, 1/2b, 4b cause 95% of human illness (CDC)"],
["Incubation", "Gastroenteritis within 24 h; invasive average 5 days (0–29) (Merck); up to 90 days (WHO)"],
["High risk", "Pregnancy (~20×), HIV (≥ 300×) (WHO); neonates, ≥ 65, immunosuppressed (Merck)"],
["Fatality", "~20% (CDC); 20–30% (WHO)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Listeriosis", [F.s("Contaminated chilled food"), F.a, F.b([["Healthy", F.ok("Febrile gastroenteritis 1–3 days")], ["At risk", F.e("Bacteraemia")]]), F.a, F.e("Brain (meningitis, rhombencephalitis) or placenta"), F.a, F.e("Fetal loss, neonatal sepsis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "CDC", "WHO", "This guide"], [
["Invasive incubation", "Average 5 days (0–29)", "Not stated", "1–2 weeks, up to 90 days", "Up to 2–3 months"],
["Invasive duration", "Pregnancy ≥ 2 weeks; meningitis ≥ 21 days", "14–21 days", "—", "14 days bacteraemia, 21 meningitis"],
["Fatality", "1 in 6 older adults; meningitis 15–29%", "~20%", "20–30%", "About 1 in 5"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Syndrome", "Features"], [
["Febrile gastroenteritis", "Diarrhoea, fever, headache, aches; 1–3 days (Merck; WHO)"],
["Bacteraemia", "High fever, no focus (Merck)"],
["Meningitis", "20–30% of cases worldwide (Merck)"],
["Rhombencephalitis", "Drowsiness, cranial nerve palsies, ataxia, weakness (Merck)"],
["Pregnancy", "Mild flu-like illness or none — then miscarriage, stillbirth, preterm birth (CDC; Merck)"],
["Newborn", "Early onset ≤ 6 days (from mother), late 7–28 days (CDC); sepsis, pneumonia, meningitis; granulomatosis infantiseptica (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pneumococcal/meningococcal meningitis", "Gram stain, culture; Listeria may look like diphtheroids (Merck)"],
["Group B streptococcus (newborn)", "Culture"],
["Influenza in pregnancy", "Blood culture if fever"],
["TB meningitis", "Brainstem signs, slower onset"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Blood culture", "Key test; tell the lab Listeria is suspected (Merck)"],
["CSF culture, gram stain", "Meningitis; PCR faster (Merck)"],
["Placenta, blood in pregnancy", "Most reliable (WHO)"],
["Stool culture", "Not recommended (CDC)"],
["Serology", "Not recommended (CDC)"],
["MRI", "Rhombencephalitis"]])}
` },

{ id: "staging", title: "Listeria exposure and treatment helper", html: `
<p>Choose the situation (ate a recalled food, fever, proven infection) and enter age and weight; the tool follows the CDC exposure framework and gives Merck ampicillin/gentamicin doses.</p>
<div class="calc" data-calc="listeriaplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Invasive disease</b>: IV ${dr("ampicillin")} + ${dr("gentamicin")} for 14–21 days (CDC).${r(4)}</li>
<li>Doses (Merck): ampicillin adult 2–3 g every 4 h; child &gt; 1 month 75 mg/kg every 6 h. Gentamicin adult 2 mg/kg, child 2.5 mg/kg every 8 h — check kidney function.</li>
<li>Meningitis: at least 21 days; endocarditis 6 weeks; bacteraemia 1–2 weeks after fever settles (Merck).</li>
<li>Pregnancy: IV ampicillin immediately for at least 2 weeks (Merck).</li>
<li>Penicillin allergy: ${dr("cotrimoxazole")} (Merck).</li>
<li><b>Do not use cephalosporins</b> (Merck).</li>
<li>Febrile gastroenteritis in healthy people: no antibiotic (Merck); in the immunocompromised or ≥ 60, oral ${dr("amoxicillin")} or co-trimoxazole (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Source"], [
[dr("ampicillin"), "Adult 2–3 g IV every 4 h; child &gt; 1 month 75 mg/kg every 6 h", "Merck meningitis table; NEML"],
[dr("gentamicin"), "Adult 2 mg/kg every 8 h; child 2.5 mg/kg every 8 h", "Merck; monitor kidneys"],
[dr("cotrimoxazole"), "Penicillin allergy (dose not read)", "Merck"],
["Neonates", "Ampicillin + gentamicin 14 days (21 meningitis) — doses per neonatal formulary (not in sources read)", "Merck neonatal"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Fever + recalled food → blood culture + IV ampicillin (CDC)"],
["Newborn", "Mortality 7–29%, higher early onset (Merck)"],
["Older adults", "~1 in 6 die (Merck)"],
["HIV, transplant, steroids", "≥ 300× risk in HIV (WHO)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach (CDC)"], [
["Pregnant, ate recalled cheese, well", "No test or treatment; return if symptoms within 2 months"],
["Pregnant, fever 38.5 °C, aches, after recalled food", "Blood culture; IV ampicillin + gentamicin; stop if cultures negative and well"],
["Mild diarrhoea, no fever, after recall", "Watch, or blood culture"],
["Elderly man with meningitis on ceftriaxone", "Add ampicillin (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Fetal loss, newborn death", "~25% of pregnancy cases (CDC)"],
["Meningitis death", "15–29% (Merck)"],
["Endocarditis, osteomyelitis, arthritis", "Seeding from bacteraemia (Merck)"],
["Neurological sequelae", "Rhombencephalitis"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Neurological and developmental review after meningitis. Newborns of affected pregnancies need close follow-up. Teach food safety.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Listeria monocytogenes", src: "images/listeria-tem.jpg", mod: "Transmission electron micrograph", ctx: "Single bacterium", loc: "—", find: "A short dark rod with fine flagella", interp: "Listeria is a short gram-positive rod with tumbling motility; it can be mistaken for diphtheroids — tell the lab when you suspect it (Merck)", by: "CDC / Elizabeth White (PHIL 2287)", page: "https://commons.wikimedia.org/wiki/File:Listeria_monocytogenes_PHIL_2287_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever in pregnancy / newborn / elderly / immunosuppressed", [F.e("Blood culture (± CSF)"), F.a, F.d("Meningitis or sepsis?"), F.a, F.b([["Yes", F.e("IV ampicillin + gentamicin")], ["No", F.e("Ate high-risk/recalled food? Follow CDC framework")]]), F.a, F.d("Listeria grown?"), F.a, F.b([["Yes", F.e("14–21 days; 21+ for meningitis")], ["No", F.ok("Stop if well")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ceftriaxone alone for elderly meningitis", "Listeria resistant", "Add ampicillin"],
["Stool culture for Listeria", "Not useful", "Blood culture"],
["Ignoring mild fever in pregnancy", "Fetal loss", "Blood culture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which antibiotic class does not work for Listeria?", "Cephalosporins (Merck).")}
${qa("Intern/MO", "Best diagnostic test?", "Blood (and CSF) culture (Merck; CDC).")}
${qa("Specialist", "Duration for Listeria meningitis?", "At least 21 days IV ampicillin (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. National Essential Medicines List 2025 (no STG section).</li>
<li id="ref-2">Merck Manual Professional. Listeriosis (Sept 2026); Acute Bacterial Meningitis (Sept 2026); Neonatal Listeriosis (Apr 2026). <a href="https://www.merckmanuals.com/professional/infectious-diseases/gram-positive-bacilli/listeriosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">World Health Organization. Listeriosis — fact sheet. Feb 2018. <a href="https://www.who.int/news-room/fact-sheets/detail/listeriosis" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-4">Centers for Disease Control and Prevention. Clinical overview of listeriosis (Sept 2025) and Caring for patients (Aug 2024). <a href="https://www.cdc.gov/listeria/hcp/clinical-care/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "3 pages"],
["CDC", "<span class='pass'>Read directly</span>", "2 pages"],
["WHO", "<span class='pass'>Read directly</span>", "2018"],
["Ampicillin/gentamicin doses", "<span class='unv'>1 source</span>", "Merck meningitis table (CDC gives drugs/duration)"],
["Calculator", "<span class='pass'>Tested</span>", "listeriaplan"]], "qc")}` }
]
});
