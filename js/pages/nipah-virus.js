/* Nipah virus infection. NEW disease (batch N-49, 6 Dec 2026).
   Sources read directly: Bhutan STG 2024 (no Nipah section). WHO fact sheet, Nipah virus (29 Jan 2026: fruit bats of the family
   Pteropodidae are the natural host; spread via raw date palm sap or fruit contaminated by bats, infected pigs or horses, and
   person-to-person in families and health-care settings; outbreaks Malaysia 1998, Singapore 1999, India and Bangladesh since 2001,
   Bangladesh almost yearly, India periodically including 2026, Philippines 2014; incubation 3–14 days, up to 45 reported; case fatality
   40–75%; about 1 in 5 survivors have long-term neurological effects; RT-PCR from respiratory secretions, blood, CSF, ELISA; maximum
   biocontainment labs; standard + contact + droplet precautions with a single room, airborne precautions for aerosol-generating procedures;
   prevention: cover sap collection, boil fresh sap, wash and peel fruit, discard fruit with bat bites; no approved drugs or vaccines).
   CDC, Nipah virus clinical overview (Feb 2026: incubation 4–14 days; late-onset or relapse encephalitis months to years later; coma within
   24–48 h; case fatality 45–70%; samples throat/nasal swab, CSF, urine, blood; supportive care; ribavirin efficacy unclear; remdesivir
   protected exposed primates; monoclonal antibodies in development; PPE N95 + gown + gloves + eye protection). */
registerPage({
id: "nipah-virus",
title: "Nipah Virus Infection",
subtitle: "A rare but deadly bat-borne virus that causes encephalitis and severe pneumonia, with outbreaks in Bangladesh and India. It spreads from fruit bats through raw date palm sap or bitten fruit, and from person to person in families and hospitals. There is no approved drug or vaccine — early isolation and supportive care save lives.",
age: "Any age", specs: ["medicine", "emerg", "neuro", "paeds"],
keywords: ["Nipah", "Nipah virus", "NiV", "henipavirus", "fruit bat", "Pteropus", "date palm sap", "viral encephalitis", "outbreak encephalitis", "Kerala Nipah", "Bangladesh Nipah", "zoonosis", "bat-borne virus", "acute encephalitis syndrome"],
related: ["meningitis-adult", "meningitis-child", "fever-approach", "rabies-adult", "ards-adult", "covid-19"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Nipah virus is a zoonotic virus carried by fruit bats (Pteropodidae). It causes acute encephalitis and respiratory illness with a high death rate (WHO; CDC).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Spread</h4><p>Raw date palm sap or fruit soiled by bats; sick pigs; close contact with patients (WHO).</p></div>
<div><h4>Incubation</h4><p>3–14 days (WHO); 4–14 (CDC); up to 45 days reported.</p></div>
<div><h4>Illness</h4><p>Fever, headache → confusion, seizures, coma within 24–48 h (CDC); cough, breathlessness.</p></div>
<div><h4>Deaths</h4><p>40–75% (WHO); 45–70% (CDC).</p></div>
<div><h4>Treatment</h4><p>No approved drug or vaccine — supportive care, ICU.</p></div>
<div><h4>Infection control</h4><p>Single room; standard + contact + droplet; N95 for aerosol procedures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG has no Nipah section and no Bhutanese cases are recorded in the sources read. Bhutan borders India, and outbreaks occur regularly in Bangladesh and periodically in India (WHO). Any cluster of fever with encephalitis, especially with travel to an outbreak area or raw date palm sap, should be <b>isolated and notified immediately</b> to the Royal Centre for Disease Control. Samples need a high-containment laboratory — ask RCDC how to send them. ${dr("paracetamol")} is on the NEML.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>Nipah was first recognised in Malaysia in 1998 among pig farmers. Since 2001 Bangladesh has had outbreaks almost every year, and India reports outbreaks periodically (WHO).${r(2)} Person-to-person spread to family carers and health workers is common in South Asian outbreaks.</p>
${tbl(["Outbreak setting", "Main route (WHO)"], [
["Malaysia / Singapore 1998–99", "Contact with sick pigs"],
["Bangladesh (almost yearly)", "Raw date palm sap contaminated by bats; then person-to-person"],
["India (2001 onward, incl. 2026)", "Person-to-person, including in hospitals"],
["Philippines 2014", "Horses (horse slaughter and meat)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Nipah", [F.s("Bat → sap / fruit / pig → human"), F.a, F.e("Virus in the airways and blood"), F.a, F.d("Infects blood vessel lining and nerve cells"), F.a, F.b([["Brain", F.e("Encephalitis, coma")], ["Lungs", F.e("Pneumonia, ARDS")], ["Late", F.e("Relapse encephalitis months–years later")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "WHO", "CDC", "This guide"], [
["Incubation", "3–14 days (up to 45)", "4–14 days", "Watch contacts for at least 14 days; consider up to 45"],
["Case fatality", "40–75%", "45–70%", "About half or more"],
["Ribavirin", "No approved drug", "Efficacy unclear", "Not routine; only in trials or expert advice"],
["PPE", "Standard + contact + droplet; airborne for aerosol procedures", "N95 + gown + gloves + eye protection", "Use the higher (CDC) level if available"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Early", "Fever, headache, muscle pain, vomiting, sore throat (WHO)"],
["Encephalitis", "Drowsiness, confusion, seizures; can progress to coma in 24–48 h (CDC)"],
["Respiratory", "Cough, breathlessness, atypical pneumonia, ARDS (WHO)"],
["Asymptomatic", "Some infections are silent (WHO)"],
["Late / relapse", "Encephalitis months or years after exposure or recovery (CDC)"],
["Survivors", "About 1 in 5 have lasting seizures or personality change (WHO)"]])}
<p><b>Suspect Nipah</b> when fever with encephalitis or severe respiratory illness occurs with: travel to or residence in an outbreak area, drinking raw date palm sap, contact with sick pigs or bats, or contact with a similar patient.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Japanese encephalitis", "Mosquito season, rural, children"],
["Bacterial meningitis", "Neck stiffness, CSF neutrophils, low glucose"],
["Cerebral malaria", "Travel to malaria areas, positive smear/RDT"],
["Scrub typhus", "Eschar, rash, responds to doxycycline"],
["Rabies", "Animal bite, hydrophobia"],
["HSV encephalitis", "Temporal lobe signs; acyclovir"],
["Influenza / COVID-19", "Respiratory, positive tests"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Testing must be done in a <b>high-containment (biosafety) laboratory</b>; contact the national public-health laboratory before sending (WHO).${r(2)}</p>
${tbl(["Test", "Sample"], [
["RT-PCR", "Throat and nasal swabs, CSF, urine, blood (CDC; WHO)"],
["ELISA (IgM, IgG)", "Serum, CSF — later in illness"],
["CSF", "Lymphocytic pleocytosis possible — also exclude other causes"],
["MRI brain", "Encephalitis changes"],
["Chest X-ray", "Pneumonia, ARDS"],
["Also test for", "Malaria, JE, scrub typhus, bacterial meningitis — treatable causes"]])}
` },

{ id: "staging", title: "Nipah suspicion and action tool", html: `
<p>Enter the exposure history, days since exposure and symptoms. The tool says whether Nipah should be suspected and lists immediate actions. It does not replace public-health advice.</p>
<div class="calc" data-calc="nipahcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Immediately</h4>
<ul><li><b>Isolate</b> in a single room; standard, contact and droplet precautions; airborne precautions (N95) for aerosol-generating procedures (WHO). CDC advises N95, gown, gloves and eye protection.${r(3)}</li>
<li><b>Notify</b> public health (RCDC) at once.</li>
<li>Treat for treatable causes while waiting (empirical antibiotics for meningitis, antimalarial if positive, doxycycline for scrub typhus, acyclovir for HSV — per those pages).</li></ul>
<h4>Supportive care (WHO; CDC)</h4>
<ul><li>ICU: airway protection, ventilation for ARDS or coma, seizure control, fluid balance.</li>
<li>${dr("paracetamol")} for fever.</li>
<li>No antiviral is approved. Ribavirin efficacy is unclear; remdesivir protected exposed primates; monoclonal antibodies are being studied (CDC) — use only in trials or under expert guidance.</li></ul>
<h4>Contacts</h4>
<ul><li>List household, carers and health workers; monitor for fever and symptoms during the incubation period (up to 14 days, longer in some guidance).</li>
<li>Safe burial practices with protective equipment.</li></ul>
<h4>Prevention (WHO)</h4>
<ul><li>Cover date palm sap collection sites; boil fresh sap before drinking; wash and peel fruit; throw away fruit with bat bites.</li>
<li>Gloves and protection when handling sick animals or caring for patients.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Fever", "NEML"],
["Anticonvulsants", "Seizures", "Per status epilepticus protocol"],
["Ribavirin, remdesivir, monoclonal antibodies", "Experimental", "Not approved (WHO; CDC)"],
["Vaccine", "None approved", "Candidates in trials (WHO)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Health workers", "High risk in hospital outbreaks — PPE, hand hygiene"],
["Family carers", "Main secondary cases in South Asia (WHO)"],
["Children", "Can drink sap or eat fallen fruit; same features"],
["Pregnancy", "No specific data read — supportive care"],
["Survivors", "Follow up for seizures, behaviour change, relapse"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Traveller back from an Indian outbreak district with fever and confusion", "Isolate, N95/full PPE, notify RCDC, test for Nipah and treatable causes"],
["Two family members with encephalitis in one week", "Cluster — think Nipah; isolate and notify"],
["Nurse exposed to an unmasked Nipah patient", "Monitor for symptoms for the incubation period; report"],
["Child with fever after drinking raw date palm juice", "Ask about local outbreak; monitor; low threshold to isolate"],
["Survivor with new seizures a year later", "Relapse encephalitis possible — image and test"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Death", "40–75% (WHO)"],
["Coma, seizures", "Encephalitis"],
["ARDS, respiratory failure", "Lung involvement"],
["Lasting neurological deficits", "About 1 in 5 survivors (WHO)"],
["Relapse / late-onset encephalitis", "Months to years later (CDC)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Survivors need neurological follow-up for seizures, personality change and late relapse. Contacts need symptom monitoring through the incubation period.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Fruit bat (flying fox)", src: "images/nipah-pteropus.jpg", mod: "Photograph", ctx: "Natural host of Nipah virus", loc: "Bat roosting on a branch", find: "A large fruit bat of the genus Pteropus (black flying fox) hanging upside down", interp: "Fruit bats of the family Pteropodidae are the natural reservoir of Nipah virus (WHO); they contaminate fruit and date palm sap", by: "Andreas Trepte", page: "https://commons.wikimedia.org/wiki/File:Pteropus_alecto_on_a_branch.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever with encephalitis or severe pneumonia", [F.d("Outbreak area, raw sap, sick animals or a similar case?"), F.a, F.b([["Yes", F.s("Suspect Nipah")], ["No", F.e("Usual encephalitis work-up")]]), F.a, F.e("Isolate + full PPE + notify RCDC"), F.a, F.e("Samples via public-health lab; test treatable causes"), F.a, F.ok("ICU supportive care; trace contacts")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking about travel, sap, animals", "Nipah missed", "Ask every encephalitis patient"],
["Open ward care", "Hospital outbreak", "Single room, PPE"],
["Sending samples to a routine lab", "Lab worker risk", "Contact public health first"],
["Stopping treatment for other causes", "Treatable disease missed", "Cover meningitis, malaria, scrub typhus"],
["Discharging contacts without monitoring", "Secondary cases", "Monitor through incubation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Natural host of Nipah virus?", "Fruit bats (Pteropodidae).")}
${qa("Intern/MO", "Classic route in Bangladesh?", "Raw date palm sap contaminated by bats.")}
${qa("Intern/MO", "Incubation period?", "3–14 days (WHO), up to 45 days reported.")}
${qa("Specialist", "Infection control for Nipah?", "Single room, standard + contact + droplet; N95 for aerosol procedures (WHO); CDC: N95, gown, gloves, eye protection.")}
${qa("Specialist", "Is there a specific treatment?", "No approved antiviral or vaccine; supportive care.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no Nipah section). National Essential Medicines List 2025.</li>
<li id="ref-2">World Health Organization. Nipah virus — fact sheet. 29 Jan 2026. <a href="https://www.who.int/news-room/fact-sheets/detail/nipah-virus" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. Clinical Overview of Nipah Virus. Feb 2026. <a href="https://www.cdc.gov/nipah-virus/hcp/clinical-overview/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Checked</span>", "No Nipah section"],
["WHO fact sheet", "<span class='pass'>Read directly</span>", "Jan 2026"],
["CDC clinical overview", "<span class='pass'>Read directly</span>", "Feb 2026"],
["Incubation, fatality", "<span class='pass'>2 sources</span>", "WHO + CDC (ranges differ, both shown)"],
["Indian national guideline", "<span class='unv'>Not read</span>", "Add when available"],
["Bhutan bat surveillance data", "<span class='unv'>Not read</span>", "No Bhutan case found in sources"],
["Calculator", "<span class='pass'>Tested</span>", "nipahcheck"]], "qc")}` }
]
});
