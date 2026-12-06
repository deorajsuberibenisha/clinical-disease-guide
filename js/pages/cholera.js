/* Cholera. NEW disease (batch N-54, 6 Dec 2026).
   Sources read: Bhutan STG 2024 §12.4.1 diarrhoea (Vibrio cholerae listed among bacterial causes); Bhutan Hospital IMNCI 2024 Plan C
   (Ringer lactate 100 mL/kg: 30 mL/kg then 70 mL/kg — infant 1 h + 5 h, child 30 min + 2½ h; zinc 10 mg < 6 months, 20 mg ≥ 6 months
   for 10–14 days) as summarised on this guide's ge-child page. NEML 2025: ORS, Ringer lactate, doxycycline 100 mg capsule,
   azithromycin, ciprofloxacin, zinc sulphate 20 mg. WHO Cholera fact sheet (29 Sept 2026: 1.3–4.0 million cases and 21,000–143,000
   deaths a year; 2025 — 47 countries, 451,499 cases, 7,870 deaths, most deaths since 1999; O1 and O139; symptoms 12 hours to 5
   days; most infected have no symptoms but shed for 1–10 days; can kill within hours; severe dehydration needs rapid IV fluids;
   CFR in treatment centres < 1%; RDTs for early outbreak detection, confirmation by culture, seroagglutination or PCR; OCVs Dukoral,
   Euvichol-Plus, Euvichol-S — 2 doses protect adults ≥ 3 years, Euvichol over 1 year of age, safe in pregnancy; mass antibiotic
   prophylaxis not recommended; WASH). Merck Manual Professional, Cholera (Jun 2024: incubation 1–3 days; abrupt painless watery
   diarrhoea and vomiting; stool loss may exceed 1 L/hour in adults; rice-water stool; metabolic acidosis, potassium depletion with
   normal sodium; untreated death > 50%, with rehydration ~1%; ORS ~75 mL/kg over 4 hours for mild–moderate dehydration; replace
   ongoing losses; WHO ORS composition; potassium 10–15 mmol/L in IV fluid; antibiotics reduce stool volume by 50% and stop diarrhoea
   within 48 hours; doxycycline first line for adults including pregnancy and children — ≥ 12 y 300 mg once, < 12 y 2–4 mg/kg once;
   azithromycin ≥ 12 y 1 g once, < 12 y 20 mg/kg once (max 1 g); ciprofloxacin ≥ 12 y 1 g once, < 12 y 20 mg/kg once (max 1 g);
   household prophylaxis not recommended; zinc reduces severity in children; culture on selective media; dipstick specificity
   suboptimal; OCV 60–85% protection 2–3 years). CDC clinical pages returned 404/403. */
registerPage({
id: "cholera",
title: "Cholera",
subtitle: "A toxin-driven watery diarrhoea from Vibrio cholerae that can drain more than a litre an hour and kill a healthy adult within hours. With fast, generous rehydration — ORS, and Ringer's lactate for the severely dry — deaths fall from over half to about 1%. One dose of an antibiotic shortens the illness; safe water, sanitation and vaccine stop outbreaks.",
age: "All ages; children and the malnourished most at risk", specs: ["medicine", "paeds", "emerg"],
keywords: ["cholera", "vibrio cholerae", "rice water stool", "acute watery diarrhoea", "AWD", "severe dehydration", "cholera outbreak", "oral cholera vaccine", "OCV", "Euvichol", "Dukoral", "doxycycline single dose", "ORS", "Ringer lactate", "cholera RDT"],
related: ["ge-adult", "ge-child", "outbreak-notifiable", "giardiasis", "amoebiasis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Untreated cholera kills more than half of severe cases; with timely rehydration about 1% die (Merck).${r(3)} Rehydration — not the antibiotic — saves the life.</p>
<div class="glance">
<div><h4>Looks like</h4><p>Sudden painless watery "rice-water" stools ± vomiting (Merck).</p></div>
<div><h4>Volume</h4><p>Adults can lose &gt; 1 L/hour (Merck).</p></div>
<div><h4>Severe</h4><p>${dr("ringer_lactate", "Ringer's lactate")} 100 mL/kg — Plan C (Bhutan IMNCI).</p></div>
<div><h4>Others</h4><p>${dr("ors", "ORS")} ~75 mL/kg over 4 hours, then match losses (Merck).</p></div>
<div><h4>Antibiotic</h4><p>${dr("doxycycline")} 300 mg once (≥ 12 y, incl. pregnancy) (Merck).</p></div>
<div><h4>Target</h4><p>Case fatality &lt; 1% in treatment centres (WHO).</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG lists Vibrio cholerae among causes of acute diarrhoea and follows WHO rehydration plans; ORS, Ringer's lactate, zinc, doxycycline, azithromycin and ciprofloxacin are all on the NEML. Report suspected cholera at once — see the notifiable diseases page. Oral cholera vaccine is not in Bhutan's routine schedule; WHO allocates it for outbreaks and high-risk areas.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Organism", "Vibrio cholerae O1 (all recent outbreaks) and O139 (sporadic) (WHO)"],
["Mechanism", "Enterotoxin; does not invade the bowel wall (Merck)"],
["Burden", "1.3–4.0 million cases and 21,000–143,000 deaths a year (WHO)"],
["2025", "451,499 cases and 7,870 deaths reported from 47 countries — most deaths since 1999 (WHO)"],
["Incubation", "12 hours–5 days (WHO); 1–3 days (Merck)"],
["Carriers", "Most infected have no symptoms but shed for 1–10 days (WHO)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cholera", [F.s("Contaminated water/food"), F.a, F.e("Vibrios colonise small bowel"), F.a, F.e("Toxin → massive water and salt secretion"), F.a, F.e("Hypovolaemia, acidosis, low potassium"), F.a, F.e("Shock, kidney failure, death")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "WHO", "Merck", "This guide"], [
["Incubation", "12 h–5 days", "1–3 days", "Hours to 5 days"],
["Vaccine protection", "2 doses ≥ 3 years", "60–85% for 2–3 years", "Both"],
["Antibiotic", "For severe cases", "Doxycycline first line; susceptibility-guided", "Merck doses"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Onset", "Abrupt, painless watery diarrhoea and vomiting; little nausea"],
["Stool", "White liquid without faecal matter — 'rice-water'"],
["Dehydration", "Thirst, little urine, cramps, loss of skin turgor"],
["Labs", "Haemoconcentration, metabolic acidosis, low potassium, normal sodium"],
["Late", "Circulatory collapse; acute tubular necrosis"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["ETEC (travellers' diarrhoea)", "Merck differential; milder"],
["Salmonella, Shigella", "Fever, blood (Merck)"],
["Rotavirus/norovirus", "Children, outbreaks; less volume"],
["Food poisoning (toxin)", "Vomiting predominant, short"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Stool culture (selective media) + serogrouping", "Confirms (Merck; WHO)"],
["PCR", "Reference labs (Merck; WHO)"],
["Rapid dipstick (RDT)", "Early outbreak detection; specificity suboptimal — confirm (Merck; WHO)"],
["Electrolytes, urea, creatinine", "Potassium, acidosis, kidney (Merck)"],
["Repeat assessment", "Pulse, skin turgor, urine output after each phase (Merck)"]])}
` },

{ id: "staging", title: "Cholera rehydration and antibiotic plan", html: `
<p>Choose the dehydration level and enter age and weight; the tool gives the Plan C or ORS volumes (Bhutan IMNCI; Merck), zinc for children and the single-dose antibiotic (Merck).</p>
<div class="calc" data-calc="choleraplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Severe dehydration</b>: rapid IV ${dr("ringer_lactate", "Ringer's lactate")} (WHO) — 100 mL/kg: 30 mL/kg then 70 mL/kg; infant 1 h + 5 h, child ≥ 1 year 30 min + 2½ h (Bhutan IMNCI Plan C); give ORS as soon as able to drink.</li>
<li><b>Some dehydration</b>: ${dr("ors", "ORS")} about 75 mL/kg over 4 hours (Merck).${r(3)}</li>
<li>Then replace ongoing losses stool-for-stool; check pulse, skin turgor, urine (Merck).</li>
<li>Do not use plasma, plasma expanders or vasopressors instead of water and salt (Merck).</li>
<li>Potassium: add 10–15 mmol/L to IV fluid; children tolerate low potassium poorly (Merck).</li>
<li><b>Antibiotic</b> single dose by susceptibility: ${dr("doxycycline")}, ${dr("azithromycin")} or ${dr("ciprofloxacin")} (Merck).</li>
<li><b>Children</b>: ${dr("zinc")} reduces severity (Merck); 10–20 mg daily for 10–14 days (Bhutan).</li>
<li>No antibiotic prophylaxis for contacts (WHO; Merck). Notify; WASH measures.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Age ≥ 12 years (incl. pregnancy)", "Child &lt; 12 years", "Notes"], [
[dr("doxycycline"), "300 mg once", "2–4 mg/kg once", "First line (Merck); NEML"],
[dr("azithromycin"), "1 g once", "20 mg/kg once (max 1 g)", "If resistance (Merck); NEML injection"],
[dr("ciprofloxacin"), "1 g once", "20 mg/kg once (max 1 g)", "If resistance (Merck); NEML"],
[dr("ringer_lactate", "Ringer's lactate"), "Severe: rapid IV (WHO)", "Infant 100 mL/kg in 6 h; child ≥ 1 y in 3 h (IMNCI)", "Bhutan IMNCI Plan C"],
[dr("zinc"), "—", "10 mg (&lt; 6 mo) / 20 mg daily × 10–14 days", "Bhutan IMNCI"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Low potassium poorly tolerated (Merck); zinc"],
["Pregnancy", "Same antibiotic doses, doxycycline first line (Merck); OCVs safe in pregnancy (WHO)"],
["Severe malnutrition", "Plan C volumes are for children without severe malnutrition — use the malnutrition fluid protocol"],
["Travellers", "Vaxchora single dose (US) (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Adult in shock after hours of rice-water stools", "Rapid IV Ringer's lactate (WHO), at Plan C rates; doxycycline 300 mg"],
["Cluster of watery diarrhoea after flood", "RDT, culture, notify; WASH"],
["Pregnant woman with cholera", "Rehydrate; doxycycline 300 mg or azithromycin 1 g (Merck)"],
["Family asks for antibiotics for contacts", "Not recommended (WHO; Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Hypovolaemic shock", "Can kill within hours (WHO)"],
["Acute tubular necrosis", "Prolonged hypovolaemia (Merck)"],
["Hypokalaemia", "Merck"],
["Metabolic acidosis", "Merck"],
["Death within hours", "Untreated severe cases (WHO)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Discharge when drinking well, stools reducing and urine normal. Teach ORS, safe water and handwashing. Report case numbers to the district.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Rice-water stool", src: "images/cholera-ricewater.jpg", mod: "Clinical photograph", ctx: "Stool sample from a cholera patient", loc: "Specimen container", find: "Pale, whitish, watery fluid with no faecal colour in a small sample pot", interp: "Rice-water stool is white liquid without faecal matter — typical of cholera (Merck); send for culture", by: "Ajay Kumar Chaurasiya", page: "https://commons.wikimedia.org/wiki/File:Cholera_patient_rice_water_stool.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Profuse watery diarrhoea", [F.e("Assess dehydration"), F.a, F.b([["Severe", F.e("IV Ringer's lactate 100 mL/kg (Plan C)")], ["Some", F.e("ORS ~75 mL/kg over 4 h")], ["None", F.ok("ORS after each stool")]]), F.a, F.e("Single-dose antibiotic if cholera suspected"), F.a, F.e("Stool culture/RDT; notify"), F.a, F.ok("Match losses; zinc for children")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Slow IV drip in shock", "Death within hours", "Plan C rates"],
["Relying on antibiotic", "Rehydration saves life", "Fluids first"],
["Not replacing ongoing losses", "Re-dehydration", "Measure stools"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic stool of cholera?", "Rice-water stool (Merck).")}
${qa("Intern/MO", "Adult antibiotic dose?", "Doxycycline 300 mg once (Merck).")}
${qa("Specialist", "Target case fatality rate?", "Below 1% in treatment centres (WHO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (§12.4.1) and Hospital-based IMNCI 3rd edition 2024 (Plan C). National Essential Medicines List 2025.</li>
<li id="ref-2">World Health Organization. Cholera — fact sheet. 29 Sept 2026. <a href="https://www.who.int/news-room/fact-sheets/detail/cholera" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-4">Médecins Sans Frontières. Management of a cholera epidemic: practical guide (adult Plan C, as used on this guide's adult gastroenteritis page).</li>
<li id="ref-3">Merck Manual Professional. Cholera. Jun 2024. <a href="https://www.merckmanuals.com/professional/infectious-diseases/gram-negative-bacilli/cholera" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / IMNCI / NEML", "<span class='pass'>Read directly</span>", "Plan C, zinc"],
["WHO", "<span class='pass'>Read directly</span>", "Sept 2026"],
["Merck", "<span class='pass'>Read directly</span>", "Jun 2024"],
["Antibiotic doses", "<span class='unv'>1 source</span>", "Merck (CDC pages 404)"],
["Calculator", "<span class='pass'>Tested</span>", "choleraplan"]], "qc")}` }
]
});
