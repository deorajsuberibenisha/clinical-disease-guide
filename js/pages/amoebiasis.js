/* Amoebiasis. NEW disease (batch N-54, 6 Dec 2026). Amoebic liver abscess also has its own page (liverabscess-adult).
   Sources read: Bhutan STG 2024 §8.2.1 Amoebiasis (Entamoeba histolytica; most infections asymptomatic; incubation 2–4 weeks;
   abdominal pain, bloody diarrhoea with mucus, fever; abdominal tenderness, liver abscess signs; CBC, ESR, stool ova and cysts,
   stool culture, ultrasound abdomen, chest X-ray if liver abscess; metronidazole 400 mg 8-hourly for 5 days; handwashing, sewage
   disposal, avoid raw salad, peel fruit, wash vegetables). NEML 2025: metronidazole tablet, suspension and IV; no tinidazole or
   luminal agent. Merck Manual Professional, Amebiasis (May 2024: ~50 million colitis or extraintestinal disease and up to 73,000
   deaths a year; E. dispar harmless and more common, morphologically identical; faecal–oral including oral–anal sex; symptoms 1–3
   weeks after cysts; most asymptomatic; intermittent diarrhoea, dysentery with blood and mucus, fulminant colitis with toxic
   megacolon or peritonitis; amoeboma; liver abscess usually single right lobe, men 7:1 to 9:1, right shoulder pain, fever; jaundice
   unusual; rupture into pleura, lung, pericardium; stool antigen EIA and PCR sensitive and specific; microscopy cannot separate
   species and may need 3–6 specimens; serology positive in ~95% of liver abscess and > 70% of active intestinal disease; imaging
   cannot separate amoebic from pyogenic; aspiration only if pyogenic/fungal likely, rupture imminent or poor response; therapeutic
   trial often most helpful; treat with tinidazole, metronidazole (7–10 days), secnidazole or ornidazole, then luminal agent —
   paromomycin 7 days (safe in pregnancy), iodoquinol 20 days, diloxanide 10 days; asymptomatic cyst passers — luminal agent only;
   avoid alcohol). CDC amebiasis public page (updated Jun 2025: only 10–20% of infected become ill; E. dispar ~10 times more common;
   symptoms 2–4 weeks; several stool samples on different days; boil water ≥ 1 minute). FDA Tindamax label (Dec 2021): intestinal
   amoebiasis 2 g daily × 3 days (child > 3 y 50 mg/kg/day, max 2 g); liver abscess 2 g daily × 3–5 days (same child dose). */
registerPage({
id: "amoebiasis",
title: "Amoebiasis (Amoebic Dysentery)",
subtitle: "Infection with the gut amoeba Entamoeba histolytica, caught from food, water or hands contaminated with cysts. Most carriers feel well; some develop bloody, mucusy diarrhoea, and a few an amoebic liver abscess. Treatment has two steps — a tissue drug (metronidazole or tinidazole) for the illness, then a luminal drug to clear the cysts from the bowel.",
age: "All ages; liver abscess mainly in young and middle-aged men", specs: ["medicine", "paeds"],
keywords: ["amoebiasis", "amebiasis", "amoebic dysentery", "entamoeba histolytica", "entamoeba dispar", "bloody diarrhoea mucus", "amoeboma", "amoebic colitis", "amoebic liver abscess", "anchovy sauce pus", "metronidazole", "tinidazole", "paromomycin", "diloxanide"],
related: ["liverabscess-adult", "ge-adult", "ge-child", "uc-adult", "giardiasis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Only about 10–20% of people infected with E. histolytica become ill (CDC), and a harmless look-alike, E. dispar, is about 10 times more common (CDC) — so "amoeba cysts seen" on microscopy is not the same as amoebiasis.${r(3)}</p>
<div class="glance">
<div><h4>Bowel</h4><p>Pain, bloody diarrhoea with mucus, fever (STG).</p></div>
<div><h4>Liver</h4><p>Right upper pain, fever, tender liver; men 7–9 : 1 (Merck).</p></div>
<div><h4>Test</h4><p>Stool antigen/PCR best; microscopy needs 3–6 samples (Merck).</p></div>
<div><h4>Treat (Bhutan)</h4><p>${dr("metronidazole")} 400 mg 8-hourly × 5 days (STG).</p></div>
<div><h4>Then</h4><p>Luminal drug to clear cysts (Merck).</p></div>
<div><h4>Never</h4><p>Operate for "appendicitis" without thinking of amoebae (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG §8.2.1 covers amoebiasis: stool ova and cysts, stool culture, ultrasound (and chest X-ray if liver abscess), and metronidazole 400 mg 8-hourly for 5 days. Metronidazole (oral and IV) is on the NEML; tinidazole and the luminal drugs (paromomycin, diloxanide) are not, so cyst clearance may not be possible locally. Liver abscess: see the liver abscess page.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Burden", "~50 million cases of colitis or extraintestinal disease and up to 73,000 deaths a year (Merck)"],
["Species", "E. histolytica pathogenic; E. dispar harmless; E. moshkovskii, E. bangladeshi uncertain — look identical (Merck)"],
["Spread", "Faecal–oral: food, water, hands, oral–anal sex; cysts survive weeks to months (Merck)"],
["Incubation", "1–3 weeks (Merck); 2–4 weeks (STG; CDC)"],
["Endemic", "Central and South America, Africa, India and South Asia (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Amoebiasis", [F.s("Swallowed cysts"), F.a, F.e("Trophozoites in colon"), F.a, F.b([["Most", F.ok("Silent cyst passage")], ["Some", F.e("Invade colon wall — flask-shaped ulcers")]]), F.a, F.e("Portal vein → liver abscess")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG", "Merck", "FDA (tinidazole)", "This guide"], [
["Tissue drug", "Metronidazole 400 mg 8-hourly × 5 days", "Metronidazole 7–10 days or tinidazole 3–5 days", "Tinidazole 2 g/day × 3 days", "STG dose; extend per Merck if severe"],
["Luminal drug", "Not mentioned", "Always follow with one", "—", "Give if available"],
["Carriers", "Not mentioned", "Luminal drug only for E. histolytica", "—", "Do not treat E. dispar"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features"], [
["Asymptomatic", "Most infections; pass cysts (Merck; STG)"],
["Colitis", "Intermittent diarrhoea, cramps, flatulence; stools with mucus and blood (Merck)"],
["Dysentery", "Frequent bloody mucusy stools, high fever, toxic (Merck); bloody diarrhoea, fever, abdominal pain (STG)"],
["Fulminant", "Toxic megacolon, peritonitis (Merck)"],
["Amoeboma", "Tender mass in caecum/ascending colon — mimics cancer (Merck)"],
["Liver abscess", "Right upper pain → right shoulder, fever, sweats, weight loss; jaundice unusual (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Shigellosis", "Many pus cells; amoebic stools lack large numbers of white cells (Merck)"],
["Ulcerative colitis", "Can be confused with amoebic dysentery (Merck) — stool tests first"],
["Colon cancer", "Amoeboma mimics (Merck)"],
["Pyogenic liver abscess", "Older, left shift, high bilirubin (Merck)"],
["Hydatid cyst", "Liver differential (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Stool antigen EIA / PCR", "Most sensitive; separate E. histolytica from E. dispar (Merck)"],
["Stool microscopy", "Cannot tell species apart; 3–6 samples (Merck); samples on different days (CDC)"],
["Avoid before stool tests", "Antibiotics, antacids, antidiarrhoeals, enemas, contrast (Merck)"],
["Serology", "~95% positive in liver abscess, > 70% in active colitis; stays positive for years (Merck)"],
["Ultrasound abdomen", "Liver abscess (STG)"],
["Chest X-ray", "If liver abscess (STG)"],
["CBC, ESR", "STG"]])}
` },

{ id: "staging", title: "Amoebiasis treatment helper", html: `
<p>Choose the form of disease and enter age and weight; the tool gives the Bhutan STG regimen, the FDA tinidazole dose, the luminal step and red flags for drainage or surgery.</p>
<div class="calc" data-calc="amoebaplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Bhutan</b>: ${dr("metronidazole")} 400 mg 8-hourly for 5 days (STG).${r(1)}</li>
<li>Merck: metronidazole for 7–10 days, or tinidazole (3 days mild, 5 days severe colitis, 3–5 days liver abscess).${r(2)}</li>
<li><b>Then a luminal drug</b> to clear cysts: paromomycin 7 days, iodoquinol 20 days or diloxanide 10 days (Merck) — not on NEML.</li>
<li><b>Asymptomatic E. histolytica</b>: luminal drug only; <b>E. dispar</b>: no treatment (Merck).</li>
<li>Rehydrate and support (Merck). No alcohol during metronidazole/tinidazole (Merck).</li>
<li><b>Liver abscess</b>: same drugs; aspirate only if pyogenic/fungal abscess likely, rupture imminent or poor response (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Source / notes"], [
[dr("metronidazole"), "400 mg 8-hourly × 5 days (adult)", "Bhutan STG; Merck 7–10 days; NEML"],
["Tinidazole", "2 g daily × 3 days (colitis); × 3–5 days (liver abscess); child &gt; 3 y 50 mg/kg/day (max 2 g)", "FDA label; Merck; not on NEML"],
["Paromomycin", "7-day course (dose not read)", "Merck; safe in pregnancy; not on NEML"],
["Diloxanide furoate", "10-day course (dose not read)", "Merck; not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Paromomycin safe (Merck)"],
["Children", "Tinidazole from 3 years (FDA)"],
["Travellers, migrants", "Most cases in non-endemic countries (Merck)"],
["Men who have sex with men", "Oral–anal exposure (Merck; CDC)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["'Cysts of E. histolytica' reported, patient well", "Microscopy cannot separate from E. dispar — antigen/PCR if available (Merck)"],
["Bloody diarrhoea labelled ulcerative colitis", "Stool tests for amoebae first (Merck differential)"],
["Young man, fever, right shoulder pain, liver lesion", "Amoebic abscess likely; metronidazole; aspirate only if criteria (Merck)"],
["Right iliac fossa pain with dysentery", "Think amoebic colitis before surgery (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (Merck)"], [
["Toxic megacolon, peritonitis", "Fulminant colitis"],
["Liver abscess rupture", "Subphrenic, pleura, lung, pericardium"],
["Brain abscess", "Rare, with liver abscess"],
["Skin ulcers", "Perineum, wounds"],
["Anaemia, wasting", "Recurrent disease"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Check symptoms resolve. Give a luminal drug after the tissue course if available, and review household members with symptoms. Liver abscess: see liver abscess page for imaging follow-up.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Entamoeba histolytica trophozoite", src: "images/entamoeba-rbc.jpg", mod: "Light micrograph", ctx: "Stool or tissue sample", loc: "Single trophozoite", find: "An amoeba containing several dark round ingested red blood cells", interp: "Red cells inside the trophozoite show invasive E. histolytica, not the harmless E. dispar", by: "CDC / Dr Mae Melvin; Dr Greene", page: "https://commons.wikimedia.org/wiki/File:Micrograph_of_Entamoeba_histolytica.jpg", lic: "CC0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bloody diarrhoea with mucus", [F.e("Assess dehydration; stool microscopy/antigen, culture"), F.a, F.d("E. histolytica?"), F.a, F.b([["Yes", F.e("Metronidazole 400 mg 8-hourly × 5 days")], ["No", F.e("Treat as dysentery (shigella)")]]), F.a, F.e("Then luminal drug if available"), F.a, F.d("RUQ pain/fever?"), F.a, F.e("Ultrasound — liver abscess")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating every 'cyst' report", "E. dispar is harmless", "Antigen/PCR"],
["No luminal drug", "Relapse and spread", "Follow on"],
["Calling amoebic colitis IBD", "Wrong treatment", "Stool antigen/microscopy first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Can microscopy separate E. histolytica from E. dispar?", "No (Merck).")}
${qa("Intern/MO", "Bhutan STG treatment?", "Metronidazole 400 mg 8-hourly for 5 days.")}
${qa("Specialist", "When to aspirate an amoebic liver abscess?", "Pyogenic/fungal likely, imminent rupture, or poor response (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §8.2.1 Amoebiasis. National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Amebiasis. May 2024. <a href="https://www.merckmanuals.com/professional/infectious-diseases/intestinal-protozoa-and-microsporidia/amebiasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. About amebiasis. Updated Jun 2025. <a href="https://www.cdc.gov/amebiasis/" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-4">US FDA label via DailyMed: Tindamax (tinidazole), revised Dec 2021. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a0d01539-8413-4703-94cc-d221918630a1" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "§8.2.1"],
["Merck", "<span class='pass'>Read directly</span>", "May 2024"],
["CDC", "<span class='pass'>Read directly</span>", "Public page only"],
["Tinidazole dose", "<span class='pass'>2 sources</span>", "FDA dose + Merck duration"],
["Luminal drug doses", "<span class='unv'>Not read</span>", "Durations only"],
["Calculator", "<span class='pass'>Tested</span>", "amoebaplan"]], "qc")}` }
]
});
