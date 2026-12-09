/* Trichinellosis (trichinosis). NEW disease (batch N-95, 9 Dec 2026). Related: myositis-adult, myocarditis, hypereosinophilic-syndrome, neurocysticercosis.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: albendazole 400 mg, prednisolone listed; mebendazole not found.
   Merck Manual Professional, Trichinosis (read directly 9 Dec 2026: Trichinella spiralis and related species; undercooked meat — most
   commonly pigs, wild boar, bear; larvae excyst, adults in 6–8 days, females release larvae 4–6 weeks; larvae encyst in striated muscle;
   many asymptomatic or mild; week 1 — nausea, cramps, diarrhoea; 1–2 weeks — facial/periorbital oedema, myalgia, persistent fever,
   headache, subconjunctival haemorrhages, petechiae; eye pain, photophobia; mimic polymyositis; muscles of breathing, speech, chewing,
   swallowing painful; eosinophilia peaks 2–4 weeks; heavy — myocarditis, heart failure, arrhythmia, encephalitis, meningitis, seizures,
   pneumonitis; death from myocarditis or encephalitis; most symptoms gone by ~3rd month; diagnosis clinical, serology (antibodies 3–5 weeks;
   repeat weekly), muscle biopsy; CK and LDH raised; treatment — albendazole or mebendazole clear adult worms; analgesics; prednisone 3–4 days
   then taper over 10–14 days for severe allergic, myocardial or CNS involvement; prevention — cook pork and wild-animal meat until brown,
   > 71 °C throughout; freezing pork at −15 °C for 20 days kills larvae but not reliable for wild-animal meat; smoking, microwaving, salting
   do not reliably kill larvae).
   Sweidan H et al. Trichinellosis outbreak in Lebanon 2023–24. Epidemiol Infect 2026 (PMC13433878, open access: 290 cases; median age 35
   (2–85); 34% hospitalised; linked to one butchery's meat and uncooked meat; freezing and cooking protective; enteral phase week 1
   (often mistaken for food poisoning), parenteral weeks 2–6 — periorbital oedema, high fever, diffuse myalgia; severe — myocarditis,
   pneumonia, encephalitis; reservoirs pigs, wild boar, rodents, bears, horses; probable case = ≥ 3 of fever, myalgia, oedema,
   eosinophilia). */
registerPage({
id: "trichinellosis",
title: "Trichinellosis (Trichinosis)",
subtitle: "A roundworm infection caught from eating undercooked pork, wild boar or bear meat. A week of stomach upset is followed by swollen eyelids, fever and painful muscles as the tiny larvae settle in muscle. Most people recover, but heavy infections can inflame the heart or brain. Cooking meat thoroughly prevents it; often whole families or villages fall ill after sharing the same meat.",
age: "Any age", specs: ["id", "medicine"],
keywords: ["trichinellosis", "trichinosis", "Trichinella spiralis", "periorbital oedema myalgia", "undercooked pork", "wild boar meat", "eosinophilia muscle pain"],
related: ["myositis-adult", "myocarditis", "hypereosinophilic-syndrome", "neurocysticercosis"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever, swollen eyelids, muscle pain and eosinophilia 1–2 weeks after eating undercooked pork, wild boar or bear meat — especially if others who shared it are ill — = trichinellosis (Merck; Sweidan 2026).${r(1)}${r(2)} Diagnosis is mainly clinical; serology may stay negative for 3–5 weeks. Give albendazole or mebendazole and pain relief; add prednisone if the heart or brain is involved.</p>
<div class="glance">
<div><h4>Source</h4><p>Pork, wild boar, bear.</p></div>
<div><h4>Week 1</h4><p>Gut upset.</p></div>
<div><h4>Weeks 2–6</h4><p>Eyelid swelling, myalgia, fever.</p></div>
<div><h4>Lab</h4><p>Eosinophils, CK up.</p></div>
<div><h4>Treat</h4><p>Albendazole/mebendazole.</p></div>
<div><h4>Severe</h4><p>Myocarditis, encephalitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Albendazole and prednisolone are on the NEML 2025. Ask about pork and wild-animal meat, including dried or smoked meat — smoking and salting do not reliably kill larvae (Merck). Clusters of fever with eyelid swelling after a shared meal should be reported for public health investigation.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Parasite", "Trichinella spiralis and related species (Merck)"],
["Sources", "Pigs, wild boar, bear; also rodents, horses as reservoirs (Merck; Sweidan 2026)"],
["Outbreaks", "Lebanon 2023–24: 290 cases, 34% admitted (Sweidan 2026)"],
["Course", "Most symptoms gone by the 3rd month (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Trichinella", [F.s("Cysts eaten in undercooked meat"), F.a, F.e("Adults in small bowel (week 1): gut upset"), F.a, F.e("Larvae spread in blood (weeks 2–6)"), F.a, F.b([["Muscle", F.e("Myalgia, swelling, then encyst")], ["Heart, brain (heavy)", F.e("Myocarditis, encephalitis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck notes uncertain benefit of higher-dose or longer anthelmintic courses for larvae already in muscle. Merck says freezing pork kills larvae, but not reliably for wild-animal meat.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "Features"], [
["Week 1 (gut)", "Nausea, cramps, diarrhoea — often taken as food poisoning (Merck; Sweidan 2026)"],
["Weeks 1–2 onward", "Swelling around eyes/face, muscle pain, persistent fever, headache (Merck)"],
["Eyes", "Subconjunctival haemorrhages, eye pain, photophobia (Merck)"],
["Muscles", "Pain on breathing, speaking, chewing, swallowing; weakness (Merck)"],
["Heavy infection", "Myocarditis, arrhythmia, encephalitis, seizures, pneumonitis (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (Merck)"], [
["Polymyositis", "Similar muscle symptoms — see myositis-adult"],
["Typhoid, TB, brucellosis, sepsis", "Febrile differentials listed by Merck"],
["Angioedema", "No myalgia"],
["Other eosinophilic causes", "See hypereosinophilic-syndrome"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Merck)"], [
["Full blood count", "Eosinophilia, peaks 2–4 weeks"],
["CK, LDH", "Muscle damage"],
["Serology (repeat weekly if negative)", "Antibodies appear at 3–5 weeks"],
["Muscle biopsy", "Larvae — rarely needed"],
["ECG if chest symptoms or palpitations", "Myocarditis, arrhythmia"]])}
` },

{ id: "staging", title: "Trichinellosis helper", html: `
<p>Tick findings; the tool flags suspected trichinellosis and severe disease (Merck).</p>
<div class="calc" data-calc="trichplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Albendazole or mebendazole</b> to clear adult worms from the gut (Merck).${r(1)}</li>
<li>Analgesics for muscle pain (Merck).</li>
<li><b>Severe allergic, heart or brain involvement</b>: prednisone for 3–4 days, then taper over 10–14 days (Merck).</li>
<li>Admit severe cases (Sweidan 2026: 34% hospitalised).${r(2)}</li>
<li>Find and remove the meat source; public health investigation of clusters (Sweidan 2026).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
[dr("albendazole"), "Clears adult worms", "Merck; NEML (dose per monograph)"],
["Mebendazole", "Alternative", "Merck"],
[dr("prednisolone") + " (prednisone)", "3–4 days then taper over 10–14 days for severe disease", "Merck (1 source)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Hunters, wild-boar eaters", "Higher risk (Merck)"],
["Families sharing a meal", "Outbreaks (Sweidan 2026)"],
["Heavy infection", "Myocarditis, encephalitis can be fatal (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Five relatives with fever, eyelid swelling and myalgia after a pork feast", "Trichinellosis — albendazole, report cluster"],
["Man with myalgia, high CK, eosinophilia; 'polymyositis'?", "Ask about meat; trichinella serology"],
["Patient with trichinellosis and chest pain", "ECG; prednisone + anthelmintic (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Myocarditis, heart failure, arrhythmia", "Merck"],
["Encephalitis, meningitis, seizures", "Merck"],
["Pneumonitis, pleurisy", "Merck"],
["Death (myocarditis, encephalitis)", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Symptoms fade over weeks; most resolve by about 3 months (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Trichinella larvae encysted in muscle", src: "images/trichinella-muscle.jpg", mod: "Histology of skeletal muscle", ctx: "Trichinellosis", loc: "Striated muscle", find: "Several oval cysts within muscle fibres, each containing a coiled larva", interp: "Encysted Trichinella larvae — the muscle stage seen on biopsy (Merck)", by: "Trustedperson (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Trichinella_spiralis,_encysted_larva.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + eyelid swelling + myalgia", [F.s("Ask: undercooked pork / wild meat; others ill?"), F.a, F.s("FBC (eosinophils), CK, serology"), F.a, F.d("Heart or brain signs?"), F.a, F.b([["Yes", F.e("Admit; prednisone + albendazole")], ["No", F.ok("Albendazole + analgesia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling week-1 illness food poisoning", "Missed outbreak", "Follow up (Sweidan 2026)"],
["Ruling out with early negative serology", "Antibodies late", "Repeat weekly (Merck)"],
["Trusting smoked or salted meat", "Larvae survive", "Cook > 71 °C (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Periorbital oedema, myalgia, fever with eosinophilia (Merck).")}
${qa("Intern/MO", "When do antibodies appear?", "3–5 weeks after infection (Merck).")}
${qa("Specialist", "When are steroids given?", "Severe allergic, myocardial or CNS involvement (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Trichinosis. <a href="https://www.merckmanuals.com/professional/infectious-diseases/nematodes-roundworms/trichinosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Sweidan H, et al. Epidemiological investigation of a large trichinellosis outbreak in Lebanon, 2023–2024. Epidemiol Infect 2026. <a href="https://europepmc.org/article/PMC/PMC13433878" target="_blank" rel="noopener">Europe PMC (open access)</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; albendazole, prednisolone on NEML"],
["Merck + Sweidan 2026", "<span class='pass'>Read directly</span>", ""],
["Prednisone regimen", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "trichplan"]], "qc")}` }
]
});
