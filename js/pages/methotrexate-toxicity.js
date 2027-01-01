/* Methotrexate toxicity — NEW (batch N-461, 22 Dec 2026). Related: poisoning-adult, oral-mucositis, pancytopenia-aplastic, aki-adult, ra-adult, psoriasis, neutropenia-approach, compartment-syndrome-limb, cisplatin-nephrotoxicity, bleomycin-lung-toxicity. Sources (search summaries): University of Calgary clinical pharmacology pearls parts 1 and 2 and UCSF Fresno review (weekly regimens leading to accidental daily use; harm from low daily doses; presentation with gastrointestinal distress, mucositis and pancytopenia over days to weeks; folinic acid bypassing dihydrofolate reductase and not to be delayed for a level; folic acid ineffective; 6-hourly dosing by body surface area until marrow recovery; glucarpidase converting extracellular drug to DAMPA, given with folinic acid); PMC5153332 (renal impairment as key risk factor and the cycle of impaired clearance; hydration, high-dose folinic acid and glucarpidase usually sufficient without dialysis); PMC7445697 and UCLA case reports (weekly dose taken daily causing severe pancytopenia; about 1.4% pancytopenia on low-dose treatment; marrow recovery despite undetectable levels); Vanderbilt poison-centre Q&A (glucarpidase more common after intrathecal administration). Sources are case reports and educational material. The framing as a dispensing or understanding error with the at-risk groups and the question to ask, mouth ulceration as the warning preceding the count fall, the precipitating interactions and dehydration, the errors of folic acid and waiting for a level, and the preventive package recalled, marked. Calculator: mtxtoxcalc. */
registerPage({
id: "methotrexate-toxicity",
title: "Methotrexate toxicity",
subtitle: "Clinical pharmacology reviews and case reports (via search summary): weekly regimens often lead to accidental daily use and low daily doses can still cause significant harm, one case describing a weekly dose taken daily for two weeks leading to severe pancytopenia, and accidental daily ingestion instead of weekly dosing being not an uncommon cause of subacute toxicity; clinical toxicity from oral exposure most often presents with gastrointestinal distress, mucositis or stomatitis, and pancytopenia or bone marrow suppression, developing over days to weeks after exposure, and approximately 1.4% of patients can develop pancytopenia on low-dose treatment; folinic acid is the main treatment, bypassing the blocked dihydrofolate reductase step, and should not be delayed while waiting for the serum methotrexate level to return, while FOLIC ACID IS INEFFECTIVE because methotrexate inhibits dihydrofolate reductase, folinic acid typically being repeated every 6 hours with dosing based on body surface area and continued until signs of bone marrow recovery appear; glucarpidase is reserved mainly for impaired renal clearance, converting extracellular methotrexate to non-toxic DAMPA, and should always be given with folinic acid to provide intracellular rescue, one poison-control source noting it is used more commonly after intrathecal administration; renal impairment is the key risk factor, leading to impaired clearance and prolonged exposure that further worsens renal function and exacerbates myelosuppression, mucositis, dermatological toxicity and hepatotoxicity, and when delayed excretion or acute kidney injury occurs despite preventive strategies, increased hydration, high-dose folinic acid and glucarpidase are usually sufficient to allow renal recovery without dialysis; a low or undetectable level does not rule out toxicity, marrow recovery having occurred in one case despite undetectable serum levels; sources are mostly case reports and educational material. Recalled: the single most valuable thing to know is that the commonest serious methotrexate injury in general practice is not an overdose but a DISPENSING OR UNDERSTANDING ERROR in which a weekly tablet is taken daily, and the patients at risk are the elderly, the cognitively impaired and those whose prescription was transcribed on admission to hospital, so the first question in anyone on methotrexate with mouth ulcers is \"show me how you take it\" rather than \"what dose are you on\"; the clinical signature that should trigger an immediate full blood count is MOUTH ULCERATION, because mucositis usually precedes the fall in counts by days and is therefore the warning that allows rescue before neutropenic sepsis, while by the time the patient is febrile and pancytopenic the window has closed; the drug interactions that precipitate toxicity at an unchanged dose deserve emphasis because they are prescribed constantly — trimethoprim and co-trimoxazole, which add antifolate effect, non-steroidal anti-inflammatory drugs and proton pump inhibitors, which reduce renal clearance, and any new renal impairment or dehydration from a diarrhoeal illness — so a patient on methotrexate who becomes dehydrated is at real risk; the management errors to avoid are giving folic acid instead of folinic acid, which does nothing, and waiting for a level before starting rescue; and the prevention that works is a single strength of tablet, a clear weekly day, folic acid on the other days, a shared monitoring booklet and an explicit instruction never to take it daily, with counts checked before and after any dose change.",
age: "Adults, occasionally children", specs: ["medicine","rheum","onc"],
keywords: ["methotrexate toxicity","weekly tablet taken daily","mouth ulcers before pancytopenia","folinic acid not folic acid","do not wait for the level","trimethoprim and non-steroidals precipitate it","glucarpidase in renal impairment","show me how you take it"],
related: ["poisoning-adult","oral-mucositis","pancytopenia-aplastic","aki-adult","ra-adult","psoriasis","neutropenia-approach","compartment-syndrome-limb","cisplatin-nephrotoxicity","bleomycin-lung-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The commonest serious injury is not an overdose but a weekly tablet taken DAILY. In anyone on methotrexate with mouth ulcers, ask "show me how you take it" and check a full blood count at once — mucositis precedes the fall in counts by days, and that is the window for rescue. Give FOLINIC acid, not folic acid, and do not wait for a level.${r(1,2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>How, not what.</p></div>
<div><h4>Warning</h4><p>Mouth ulcers.</p></div>
<div><h4>Give</h4><p>Folinic acid.</p></div>
<div><h4>Never</h4><p>Folic acid.</p></div>
<div><h4>Don't wait</h4><p>For the level.</p></div>
<div><h4>Watch</h4><p>Kidneys.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask every patient on ${dr("methotrexate")} to describe or show how they take it, since a weekly tablet taken daily is the usual cause of serious harm. Treat mouth ulceration as an emergency warning and check counts the same day. Start folinic acid without waiting for a level — ${dr("folic_acid")} does NOT work as rescue. Beware ${dr("cotrimoxazole")}, non-steroidals and dehydration ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Antifolate toxicity, usually from a dosing error or reduced clearance ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inhibition of dihydrofolate reductase blocks thymidine synthesis in dividing tissues, hitting mucosa and marrow first; renal impairment prolongs exposure, which worsens renal function in turn.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence is largely case reports and educational material rather than trials.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>MOUTH ULCERATION and stomatitis, usually days before the blood count falls.</li><li>Gastrointestinal distress, then pancytopenia and neutropenic sepsis over days to weeks.</li><li>Hepatotoxicity, skin toxicity, acute kidney injury; a history of the weekly dose taken daily or of a new interacting drug.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Neutropenic sepsis from other cause", "Drug history; no methotrexate"],["Aplastic anaemia", "No drug exposure; marrow findings"],["Herpetic or aphthous stomatitis", "Vesicles or typical ulcers; normal counts"],["Other antifolate or marrow-toxic drug", "Co-trimoxazole, azathioprine history"],["Vitamin B12 or folate deficiency", "Macrocytosis with low levels, no drug error"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full blood count the SAME DAY in any patient on methotrexate with mouth ulcers; renal and liver function.</li><li>Serum methotrexate level where available, but never delay rescue for it; a low or undetectable level does not exclude toxicity.</li><li>Reconcile the actual tablets taken against the prescription, and review interacting drugs.</li></ul>
` },

{ id: "staging", title: "Methotrexate toxicity tool", html: `
<p>Enter the dose pattern, counts and renal function: the tool judges severity and sets rescue.</p>
<div class="calc" data-calc="mtxtoxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop ${dr("methotrexate")}. Start FOLINIC acid immediately, 6-hourly, dosed by body surface area, continued until marrow recovery; do not wait for a level.${r(1,2)}</li><li>${dr("folic_acid")} is INEFFECTIVE as rescue — methotrexate blocks the enzyme it needs.</li><li>Hydration and alkalinisation for renal impairment; glucarpidase with folinic acid where clearance is impaired, which usually allows renal recovery without dialysis.</li><li>Neutropenic sepsis precautions, mouth care and transfusion support as needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review ${dr("cotrimoxazole")}, trimethoprim, non-steroidals and proton pump inhibitors, all of which precipitate toxicity at an unchanged dose.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly, cognitively impaired, or recently admitted patients whose prescription was transcribed: highest risk of daily dosing.</li><li>Patients dehydrated by a diarrhoeal illness: real risk at their usual dose.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Level not yet available", "Start folinic acid anyway"],["Undetectable level but pancytopenic", "Continue rescue until marrow recovers"],["Patient says the dose is correct", "Ask them to show how they take it"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neutropenic sepsis, bleeding, severe mucositis, acute kidney injury, hepatotoxicity, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Restart only with a clear weekly plan: one tablet strength, a named day, folic acid on other days, a shared monitoring booklet and counts before and after any change.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mouth ulcers in a patient on methotrexate", [F.s("Ask how the tablets are actually taken; full blood count, renal and liver function the same day; review interacting drugs"), F.a, F.d("Cytopenia or suspected daily dosing?"), F.b([["Yes", F.e("Stop the drug; folinic acid 6-hourly without waiting for a level; hydration, glucarpidase if clearance impaired; sepsis precautions")], ["No", F.e("Treat the stomatitis, recheck counts, and reinforce the weekly plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving folic acid as rescue", "Ineffective — the enzyme is blocked", "Give folinic acid"],["Waiting for the level", "Rescue delayed", "Start immediately"],["Asking the dose, not the pattern", "Daily dosing missed", "Ask them to show you"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which early sign warns of toxicity?", "Mouth ulceration.")}
${qa("Intern/MO", "Which rescue agent works?", "Folinic acid, not folic acid.")}
${qa("Specialist", "When is glucarpidase used?", "Impaired renal clearance, with folinic acid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Methotrexate toxicity: clinical pharmacology pearls (via search summary). <a href="https://cumming.ucalgary.ca/sites/default/files/teams/127/CPT%20Pearl%20Methotrexate%20Part%202.pdf" target="_blank" rel="noopener">University of Calgary</a></li>
<li id="ref-2">Methotrexate nephrotoxicity and rescue (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5153332" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Accidental daily dosing, presentation and timing, 1.4% pancytopenia figure, folinic acid mechanism and dosing, ineffectiveness of folic acid, glucarpidase indication and mechanism, renal risk cycle, undetectable levels", "<span class='warn'>Search summary</span>", "Pearls/case reports"],["Framing as a dispensing or understanding error with at-risk groups and the question to ask, mucositis as the warning window, precipitating interactions and dehydration, the two management errors, the preventive package", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mtxtoxcalc"]], "qc")}
` }
]
});
