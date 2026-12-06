/* Japanese encephalitis. NEW disease (batch N-53, 6 Dec 2026).
   Sources read: Bhutan STG 2024 §8.5.4 Japanese encephalitis (mosquito-borne; pigs and birds; humans dead-end hosts; incubation
   3–15 days; fever with rigors, headache, nausea/vomiting, abnormal behaviour; altered sensorium/coma, seizures, acute psychosis,
   focal weakness/hemiparesis; CBC, LFT, serology, PCR, CSF, CT/MRI; supportive care, antibiotics for secondary infection, early
   treatment of raised ICP and seizures, refer; prevention — LLIN, long sleeves, repellents, coils, piggeries away from homes, drain
   water, clean fish ponds, IRS including animal sheds, fogging in outbreaks). Bhutan immunisation schedule — no JE vaccine. WHO
   Japanese encephalitis fact sheet (Aug 2024: flavivirus; Culex tritaeniorhynchus; 24 countries in SE Asia and Western Pacific, over
   3 billion at risk; ~100,000 clinical cases and 25,000 deaths a year, mostly children; ~1 in 250 infections severe; incubation 4–14
   days; CFR up to 30%; 30–50% of survivors permanent sequelae; no antiviral, supportive care; vaccination). CDC Yellow Book 2026
   (Hills & Lindsey: pigs and wading birds; < 1% of infections cause neurological disease; CFR 20–30%; 30–50% sequelae; incubation
   5–15 days; parkinsonian features, seizures especially in children, acute flaccid paralysis; leukocytosis, hyponatraemia, CSF
   lymphocytic pleocytosis; IgM-capture ELISA on CSF or serum — CSF preferred; may be negative early (serum < 7–8 days, CSF < 4 days);
   PRNT; Bhutan "presumed widespread in non-mountainous areas", southern districts likely greatest risk; India peak May–Nov; Nepal
   Terai June–Oct; IXIARO 2 doses 28 days apart — 0.25 mL 2 months to 2 years, 0.5 mL ≥ 3 years, 7–28 days apart for 18–65 years;
   booster ≥ 1 year after primary series if ongoing risk). */
registerPage({
id: "japanese-encephalitis",
title: "Japanese Encephalitis",
subtitle: "A mosquito-borne flavivirus encephalitis of rural Asia, carried from pigs and wading birds by Culex mosquitoes breeding in rice paddies. Most infections cause no illness, but about 1 in 250 becomes severe encephalitis — mostly in children — with up to 30% dying and 30–50% of survivors left with lasting brain damage. There is no antiviral; good supportive care and vaccination save lives.",
age: "Mostly children under 15 in endemic areas; any age in travellers and new arrivals", specs: ["paeds", "neuro", "medicine"],
keywords: ["japanese encephalitis", "JE", "JEV", "acute encephalitis syndrome", "AES", "viral encephalitis", "culex", "mosquito encephalitis", "pig mosquito", "rice paddy", "JE vaccine", "IXIARO", "SA 14-14-2", "brain fever", "flavivirus"],
related: ["meningitis-child", "meningitis-adult", "statusep-child", "immunisation-schedule", "nipah-virus"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever, headache, vomiting, then confusion, seizures or weakness in a child from a rice-growing, pig-keeping area in the monsoon is Japanese encephalitis until proven otherwise (STG; WHO).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Spread</h4><p>Culex mosquitoes from pigs and wading birds; humans are dead-end hosts (STG; CDC).</p></div>
<div><h4>Severe disease</h4><p>~1 in 250 infections (WHO); &lt; 1% (CDC).</p></div>
<div><h4>Diagnose</h4><p>JE IgM-capture ELISA — CSF preferred (CDC).</p></div>
<div><h4>Treat</h4><p>No antiviral — airway, seizures, raised ICP, fluids, sodium (STG; WHO).</p></div>
<div><h4>Outcome</h4><p>Death up to 30%; sequelae 30–50% (WHO).</p></div>
<div><h4>Prevent</h4><p>Bed nets, repellent, piggeries away from homes; vaccine (STG; WHO).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG §8.5.4 covers JE. The CDC Yellow Book describes JE as presumed widespread in Bhutan's non-mountainous areas, with the southern districts likely at greatest risk. JE vaccine is <b>not</b> in Bhutan's routine schedule — prevention relies on nets, repellents, coils, keeping piggeries away from homes, draining water and clean fish ponds, indoor spraying including animal sheds, and fogging in outbreaks (STG). Refer suspected cases early (STG).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Virus", "Japanese encephalitis virus — flavivirus (WHO)"],
["Vector", "Culex mosquitoes, mainly Culex tritaeniorhynchus (WHO)"],
["Reservoir", "Pigs and wading birds (CDC; STG)"],
["Range", "24 countries in SE Asia and Western Pacific; > 3 billion at risk (WHO)"],
["Burden", "~100,000 clinical cases and 25,000 deaths a year (WHO)"],
["Season", "India peak May–Nov; Nepal Terai June–Oct (CDC)"],
["Incubation", "4–14 days (WHO); 5–15 days (CDC); 3–15 days (STG)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Japanese encephalitis", [F.s("Infected Culex bite"), F.a, F.e("Viraemia — mostly silent"), F.a, F.e("~1 in 250: virus enters brain"), F.a, F.e("Brain inflammation (encephalitis)"), F.a, F.e("Coma, seizures, parkinsonism, paralysis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "WHO", "CDC", "Bhutan STG", "This guide"], [
["Incubation", "4–14 days", "5–15 days", "3–15 days", "Up to about 2 weeks"],
["Sequelae", "30–50% (key facts)", "30–50%", "Not stated", "30–50%"],
["Case fatality", "Up to 30%", "20–30%", "Not stated", "20–30%"],
["Vaccine use", "Endemic-country programmes", "Travellers", "Not in schedule", "Advise where available"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "Features"], [
["Early", "Fever with rigors, headache, nausea, vomiting (STG); children may have abdominal pain and vomiting first (CDC)"],
["Encephalitis", "Altered sensorium, coma, abnormal behaviour, acute psychosis (STG)"],
["Seizures", "Common, especially in children (CDC; STG)"],
["Movement", "Parkinsonian features — mask face, tremor, rigidity (CDC)"],
["Weakness", "Focal weakness, hemiparesis (STG); acute flaccid paralysis like polio (CDC)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bacterial meningitis", "Neutrophil CSF, low glucose — give antibiotics while waiting"],
["Cerebral malaria", "Travel/residence in malaria area; blood film/RDT"],
["Scrub typhus", "Eschar; doxycycline-responsive"],
["HSV encephalitis", "Temporal lobe; give aciclovir if unsure"],
["Dengue encephalopathy", "Shock, low platelets"],
["Nipah", "Bat exposure, respiratory symptoms, clusters"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding / note"], [
["CBC", "Leukocytosis (CDC)"],
["Sodium", "Hyponatraemia (CDC)"],
["CSF", "Lymphocytic pleocytosis, raised protein (CDC)"],
["JE IgM-capture ELISA", "CSF preferred; may be negative early — CSF < 4 days, serum < 7–8 days from onset; repeat (CDC)"],
["PRNT", "Confirms; separates from dengue cross-reaction (CDC)"],
["CT/MRI", "Listed in STG; rule out other causes"],
["Malaria test, blood culture", "Rule out treatable causes"]])}
` },

{ id: "staging", title: "JE check", html: `
<p>Choose the patient's features, setting and days since onset. The tool says how strongly JE fits, which sample to send (based on CDC timing), and the first actions from the Bhutan STG.</p>
<div class="calc" data-calc="jecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>No antiviral</b> — supportive care (WHO; STG).${r(1)}${r(2)}</li>
<li>Airway, breathing, circulation; nurse coma patients on the side; protect from aspiration.</li>
<li><b>Seizures</b>: treat early (STG) — see ${dr("diazepam")} / status epilepticus pathway.</li>
<li><b>Raised ICP</b>: treat early (STG) — avoid hypotonic fluids, check sodium (hyponatraemia is common — CDC).</li>
<li>Antibiotics for secondary infection (STG); while bacterial meningitis is not excluded, give ${dr("ceftriaxone")}.</li>
<li>Refer to a centre with ICU care (STG).</li>
<li>Rehabilitation for survivors — physio, speech, schooling support.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("diazepam"), "Seizures", "Then a loading anticonvulsant per status pathway"],
[dr("phenytoin"), "Ongoing seizures", "Per status pathway"],
[dr("ceftriaxone"), "Until bacterial meningitis excluded", "STG: antibiotics for secondary infection"],
[dr("paracetamol"), "Fever", "Weight-based"],
["JE vaccine (IXIARO)", "2 doses 28 days apart; 0.25 mL 2 months–2 years, 0.5 mL ≥ 3 years (CDC)", "Not in Bhutan schedule; not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children < 15", "Most cases in endemic areas (WHO)"],
["Travellers", "Rural, monsoon, longer stays raise risk (CDC)"],
["Adults 18–65", "IXIARO second dose can be given 7–28 days after first (CDC)"],
["Pregnancy", "Vaccine risk–benefit; prevent bites"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child from southern district, fever 3 days, then seizures and coma in August", "Treat seizures, ceftriaxone + malaria test, LP, CSF JE IgM, refer"],
["CSF IgM negative on day 2", "Does not exclude JE — repeat (CDC)"],
["Survivor with tremor, mask face", "Parkinsonian sequelae — rehabilitation"],
["Cluster of cases near piggery", "Notify; fogging, IRS, nets (STG)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Death", "Up to 30% (WHO)"],
["Neurological sequelae", "30–50% — paralysis, seizures, cognitive and behaviour problems, deafness (WHO; CDC)"],
["Aspiration pneumonia", "Coma"],
["Hyponatraemia", "CDC"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review survivors for seizures, movement disorders, learning and behaviour problems, speech and hearing. Link to rehabilitation and school support.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Culex tritaeniorhynchus mosquito", src: "images/culex-tritaeniorhynchus.jpg", mod: "Photograph", ctx: "The main vector of Japanese encephalitis (WHO)", loc: "Whole mosquito", find: "A small brown Culex mosquito resting on a surface, with a cropped close-up inset", interp: "Culex tritaeniorhynchus breeds in rice paddies and feeds on pigs, birds and people, mainly at night — bed nets and repellents prevent bites (STG; WHO)", by: "Michael Wunderli", page: "https://commons.wikimedia.org/wiki/File:Culex_Tritaeniorhynchus_(14854579477).jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + altered sensorium or seizures", [F.e("ABC, glucose, treat seizures"), F.a, F.e("Malaria test, blood culture, ceftriaxone"), F.a, F.d("Safe to do LP?"), F.a, F.b([["Yes", F.e("CSF cells, glucose, JE IgM")], ["No", F.e("Serum JE IgM; treat as meningitis")]]), F.a, F.e("Supportive care; treat raised ICP; refer"), F.a, F.ok("Notify; rehab for survivors")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Stopping workup after one negative IgM", "Early sample may be negative", "Repeat CSF/serum"],
["Withholding antibiotics while awaiting JE result", "Bacterial meningitis missed", "Ceftriaxone until excluded"],
["Hypotonic fluids", "Worsens hyponatraemia and ICP", "Isotonic fluids; check sodium"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main vector of JE?", "Culex tritaeniorhynchus mosquitoes (WHO).")}
${qa("Intern/MO", "Preferred diagnostic sample?", "CSF for JE IgM-capture ELISA (CDC).")}
${qa("Specialist", "Is there an antiviral?", "No — supportive care only (WHO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §8.5.4 Japanese encephalitis. National immunisation schedule.</li>
<li id="ref-2">World Health Organization. Japanese encephalitis — fact sheet. Aug 2024. <a href="https://www.who.int/news-room/fact-sheets/detail/japanese-encephalitis" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Hills SL, Lindsey NP. Japanese encephalitis. CDC Yellow Book 2026. <a href="https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/japanese-encephalitis.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read directly</span>", "§8.5.4"],
["WHO", "<span class='pass'>Read directly</span>", "Aug 2024"],
["CDC Yellow Book", "<span class='pass'>Read directly</span>", "2026"],
["Vaccine dose", "<span class='unv'>1 source</span>", "CDC (IXIARO)"],
["Calculator", "<span class='pass'>Tested</span>", "jecheck"]], "qc")}` }
]
});
