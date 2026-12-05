/* Outbreak investigation and notifiable diseases (Bhutan NEWARS) — for clinicians and district teams. NEW page (batch N-22, 4 Dec 2026).
   Sources read 4 Dec 2026: Bhutan VPD Programme 'Integrated guideline for selected vaccine preventable disease surveillance' (_work/research/vaccines/
   BT-VPD-surveillance.txt): surveillance definition and goals; NEWARS (National Early Warning Alert and Response Surveillance) developed to replace the
   2010 National Notifiable Diseases Surveillance, revised 2015; three platforms — weekly reporting of 11 diseases/syndromes incl. zero reporting
   (Monday–Tuesday), immediate reporting of 15 diseases/syndromes as detected (all VPDs immediately notifiable) with weekly zero reporting, event reporting of
   any outbreak; AFP, measles, rubella case-based; diphtheria, pertussis, tetanus aggregate monthly; CRS and AES/JE sentinel; suspected measles/rubella =
   fever + maculopapular rash or clinician suspicion; in elimination setting one lab-confirmed case = outbreak; report immediately via NEWARS (web/SMS);
   case investigation within 48 h with case investigation form; samples to RCDC in cold chain; in large outbreaks samples from first 5 suspected cases,
   then 5–10 every 2–3 months; outbreak ID for linked cases. IMNCI 2024: fever with rash is notifiable.
   CDC 'Principles of Epidemiology in Public Health Practice', Lesson 6 section 2 'Steps of an outbreak investigation' (archive.cdc.gov; read via
   web-fetch agent; steps 1–8 from verbatim text, 9–13 from tool summary — marked): 13 steps; outbreak/epidemic, cluster, case definition (clinical
   criteria + time/place/person; exposure not in definition; confirmed/probable/possible); epidemic curve shapes (point source, continuous/intermittent
   common source, propagated).
   The full NEWARS list of 11 weekly and 15 immediate diseases was NOT in the text read — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "outbreak-notifiable",
title: "Outbreaks and Notifiable Diseases (NEWARS)",
subtitle: "More cases than expected = possible outbreak: report immediately through NEWARS, verify the diagnosis, write a case definition, find cases, draw the epidemic curve and start control early",
age: "All ages", specs: ["ph", "id", "emerg"],
keywords: ["outbreak investigation", "epidemic", "cluster", "notifiable disease", "NEWARS", "National Early Warning Alert and Response Surveillance", "zero reporting", "immediate reporting", "case definition", "line list", "epidemic curve", "point source outbreak", "RCDC", "measles outbreak", "food poisoning outbreak", "cholera outbreak", "surveillance", "contact tracing"],
related: ["measles-child", "polio-afp", "diphtheria", "pertussis", "tetanus-child", "dengue-adult", "ge-adult", "enteric-adult", "malaria-adult", "covid-19", "immunisation-schedule", "meningitis-adult", "scrub-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">An outbreak is more cases of a disease than expected in a place and time. In Bhutan, clinicians report through NEWARS; all vaccine-preventable diseases are immediately notifiable, and a single laboratory-confirmed measles or rubella case counts as an outbreak ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Report</h4><p>Immediately via NEWARS (web or SMS); weekly zero reporting Monday–Tuesday ${r(1)}.</p></div>
<div><h4>Investigate</h4><p>Confirm outbreak and diagnosis → case definition → find cases → time/place/person ${r(2)}.</p></div>
<div><h4>Samples</h4><p>To RCDC in cold chain; large outbreak: first 5 suspected cases ${r(1)}.</p></div>
<div><h4>Control</h4><p>Start as soon as the source/route is suspected; continue surveillance ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEWARS (revised 2015) replaced the 2010 notifiable-disease system. Platforms: weekly (11 diseases/syndromes), immediate (15 diseases/syndromes), and event reporting for any outbreak ${r(1)}. The full disease lists are in the NEWARS guideline ${LB.exp("LISTS NOT READ")}. Surveillance officers at RCDC coordinate investigations ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Definitions", html: `
${tbl(["Term", "Meaning"], [
["Surveillance", "Ongoing systematic collection, analysis and interpretation of health data, with timely feedback for action " + r(1)],
["Outbreak / epidemic", "More cases than expected in an area or group over a period, usually with a common cause " + r(2)],
["Cluster", "Cases grouped in place and time, whether or not more than expected " + r(2)],
["Case definition", "Clinical criteria + time, place, person; never include the exposure being studied " + r(2)],
["Confirmed / probable / possible", "Lab-confirmed / typical clinical picture / fewer features " + r(2)],
["Measles/rubella outbreak (elimination)", "One lab-confirmed case " + r(1)]
])}
` },

{ id: "patho", title: "Epidemic curve shapes", html: `${F.chart("Epi curve (cases by onset date)", [F.b([["Point source", F.s("Steep rise, slower fall, within one incubation period (e.g. wedding food)")], ["Continuous source", F.s("Plateau (e.g. contaminated water supply)")], ["Propagated", F.s("Successive peaks ~1 incubation apart (person-to-person, e.g. measles)")]]), F.a, F.e("Shape suggests the source and the control measure")])} <p>${r(2)}</p>` },

{ id: "conflicts", title: "Practical tensions", html: `
${tbl(["Topic", "Position"], [
["Wait for lab or act?", "Control measures often start as soon as the source is suspected; steps overlap " + r(2)],
["Test every case in a big outbreak?", "No — first ~5 suspected cases, then 5–10 every 2–3 months (measles/rubella) " + r(1)],
["Zero reporting", "Required weekly even with no cases — silence is not zero " + r(1)]
])}
` },

{ id: "presentation", title: "When to suspect an outbreak", html: `
<ul>
<li>Several patients with the same syndrome from one village, school, monastery, event or meal ${r(2)} ${LB.exp("SETTINGS")}.</li>
<li>Any single case of a disease targeted for elimination/eradication: measles, rubella, AFP (polio), diphtheria, neonatal tetanus ${r(1)}.</li>
<li>Unusual disease or unusual severity/deaths ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
<h3>The typical scenario</h3>
<p>Fourteen students at a boarding school develop vomiting and diarrhoea 4–8 hours after the same lunch. → Event report via NEWARS; line list; stool samples; food history; the epi curve shows a single sharp peak — point-source food poisoning; stop serving the suspect food ${r(1)} ${r(2)} ${P("ge-adult", "Gastroenteritis")}.</p>
` },

{ id: "ddx", title: "Common outbreak syndromes", html: `
${tbl(["Syndrome", "Think of"], [
["Fever + rash", "Measles, rubella, dengue, chickenpox " + r(3) + " " + P("measles-child", "Measles")],
["Acute watery diarrhoea", "Cholera, food poisoning " + P("ge-child", "Diarrhoea")],
["Acute flaccid paralysis", "Polio and others " + P("polio-afp", "AFP")],
["Fever + jaundice", "Hepatitis A/E, leptospirosis " + P("hepatitis-adult", "Hepatitis")],
["Fever cluster in monsoon", "Dengue, scrub typhus, malaria " + P("dengue-adult", "Dengue") + ", " + P("scrub-adult", "Scrub typhus")],
["Cough + membrane", P("diphtheria", "Diphtheria")]
])}
` },

{ id: "invest", title: "Steps of an outbreak investigation", html: `
<ol>
<li>Prepare for field work (team, supplies, communication) ${r(2)}.</li>
<li>Establish that an outbreak exists (cases &gt; expected) ${r(2)}.</li>
<li>Verify the diagnosis (clinical, lab; exclude lab error) ${r(2)}.</li>
<li>Write a working case definition ${r(2)}.</li>
<li>Find cases systematically; make a line list ${r(2)}.</li>
<li>Describe by time (epi curve), place (map), person (rates) ${r(2)}.</li>
<li>Develop hypotheses on source and spread ${r(2)}.</li>
<li>Test hypotheses (cohort or case–control) ${r(2)}.</li>
<li>Refine hypotheses; add studies if needed ${r(2)} ${LB.exp("STEPS 9–13 FROM SUMMARY")}.</li>
<li>Compare with laboratory and environmental findings ${r(2)}.</li>
<li>Implement control and prevention measures ${r(2)}.</li>
<li>Start/maintain surveillance ${r(2)}.</li>
<li>Communicate findings ${r(2)}.</li>
</ol>
` },

{ id: "staging", title: "Outbreak check and attack rate", html: `<div class="calc" data-calc="outbreakcheck"></div>` },

{ id: "manage", title: "Control measures", html: `
<ul>
<li>Report immediately (NEWARS immediate or event platform); inform the district health officer ${r(1)}.</li>
<li>Collect and ship samples to RCDC in cold chain with the case-based form ${r(1)}.</li>
<li>Case investigation within 48 h; contact tracing (measles: household, school, health facility contacts) ${r(1)}.</li>
<li>Break the chain: isolate cases, safe water/food, vector control, vaccination response, chemoprophylaxis per disease page ${r(2)} ${LB.exp("MEASURES BY DISEASE")}.</li>
<li>Active case search in facilities and community ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines and vaccines in outbreaks", html: `
${tbl(["Outbreak", "Response (see disease page)"], [
["Measles", "Vaccination response, vitamin A for cases " + P("measles-child", "Measles")],
["Cholera", "ORS; doxycycline for children &gt;2 y per IMNCI " + r(3) + " " + P("ge-child", "Diarrhoea")],
["Meningococcal", "Contacts prophylaxis " + P("meningitis-adult", "Meningitis")],
["Diphtheria", "Antitoxin, antibiotics, contact prophylaxis " + P("diphtheria", "Diphtheria")]
])}
` },

{ id: "populations", title: "High-risk settings", html: `<ul>
<li>Boarding schools, monastic institutions, army camps, hostels — crowding ${LB.loc()}.</li>
<li>Mass gatherings (tshechus), weddings — food-borne outbreaks ${LB.loc()}.</li>
<li>Pregnant women in rubella outbreaks — follow up outcome (CRS) ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Single child with fever and rash in a BHU", "Immediately report as suspected measles/rubella; sample; case investigation within 48 h " + r(1)],
["Health worker unsure if it 'counts'", "Report — verification is RCDC's job " + r(1)],
["No cases this week", "Still submit zero report " + r(1)]
])}
` },

{ id: "complications", title: "Failures that let outbreaks grow", html: `<p>Late reporting, missing zero reports, no samples, vague case definition, waiting for lab before control, poor communication ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "After the outbreak", html: `<ul><li>Continue surveillance to show control; final report to authorities ${r(2)}.</li><li>Update outbreak ID records; review vaccination coverage gaps ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unusual cases", [F.d("Notifiable disease or more cases than expected?"), F.a, F.b([["Yes", F.s("Report via NEWARS now")], ["No", F.s("Routine weekly/zero report")]]), F.a, F.s("Verify diagnosis; samples to RCDC"), F.a, F.s("Case definition → line list → epi curve/map"), F.a, F.e("Control measures + surveillance + report")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Exposure written into the case definition", "Biased analysis", "Keep exposure out " + r(2)],
["No weekly zero report", "Silent areas look safe", "Report zero " + r(1)],
["Waiting for the full investigation to act", "More cases", "Control early " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "How are suspected measles cases reported in Bhutan?", "Immediately through NEWARS (web or SMS); weekly zero reporting.")}
${qa("Intern/MO", "Epi curve with one sharp peak?", "Point-source outbreak.")}
${qa("Registrar", "Components of a case definition?", "Clinical criteria plus time, place and person.")}
${qa("Specialist", "How many samples in a large measles outbreak?", "From the first 5 suspected cases, then 5–10 every 2–3 months if prolonged.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Vaccine Preventable Disease Programme, Ministry of Health, Bhutan. Integrated guideline for selected vaccine preventable disease surveillance (incl. NEWARS reporting).</li>
<li id="ref-2">CDC. Principles of Epidemiology in Public Health Practice, Lesson 6, Section 2: Steps of an outbreak investigation. <a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson6/section2.html" target="_blank" rel="noopener">archive.cdc.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. IMNCI 2024 (fever with rash notifiable; cholera outbreak doxycycline).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Bhutan VPD surveillance guideline", "<span class='pass'>Read</span>", "NEWARS platforms"], ["CDC outbreak steps", "<span class='pass'>Read</span>", "Steps 9–13 from summary"], ["NEWARS full disease lists", "<span class='unv'>Not read</span>", "Marked"]], "qc")}` }
]
});
})();
