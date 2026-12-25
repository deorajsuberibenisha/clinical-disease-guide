/* Avian influenza (H5N1 and other zoonotic influenza) in humans — NEW (batch N-260, 22 Dec 2026). Related: influenza, covid-19, isolation-precautions, pneumonia-adult, ards-adult, outbreak-notifiable, nipah-virus, fever-returned-traveller, occupational-health, hiv-pep-prep. Sources (search summaries): WHO case definition for human infection with avian influenza A(H5) (updated November 2024; notifiable under IHR 2005, lab-confirmed); WHO rapid advice guidelines on pharmacological management of humans infected with avian influenza A(H5N1) (2006: oseltamivir strong recommendation, zanamivir alternative, NAI chemoprophylaxis for high-risk exposure, 7–10 days after last exposure; very low quality evidence); UKHSA investigation and initial clinical management of possible human cases of avian influenza (updated 2026: start oseltamivir immediately if case definition met; pre-exposure prophylaxis not recommended for health workers using PPE). Mortality figures, cattle outbreaks, dosing durations and Bhutan poultry outbreak history recalled, marked. Calculator: aviancalc. 25 Dec 2026: contact prophylaxis corrected to twice daily for 5 or 10 days (CDC interim guidance, 3 July 2025, read directly); kidney and infant oseltamivir doses in the calculator corrected (CDC antiviral summary 18 Dec 2026; Tamiflu FDA label). */
registerPage({
id: "avian-influenza",
title: "Avian influenza (H5N1 and other zoonotic influenza) in humans",
subtitle: "Zoonotic influenza A (H5N1, H5N6, H7N9, H9N2) spreads from infected poultry, wild birds or mammals (dairy cattle in the USA since 2024). Human cases are sporadic, with limited or no sustained human-to-human spread. Historically about half of reported H5N1 cases died, though milder cases (conjunctivitis) have been seen recently. Exposure: handling sick or dead poultry, slaughtering or defeathering, live-bird markets, backyard flocks, raw milk from infected cattle. Incubation 2–7 days (up to 10). Suspect when: influenza-like illness, pneumonia or conjunctivitis within 10 days of exposure to sick or dead birds or animals, or to a confirmed case, or after laboratory exposure. Clinical features: fever, cough, breathlessness, rapidly progressive viral pneumonia, ARDS, multi-organ failure; diarrhoea; lymphopenia, thrombocytopenia, raised transaminases. Actions: Isolate (airborne plus contact plus eye protection; FFP2/N95). Notify public health immediately (IHR notifiable); Take nasopharyngeal and throat swabs (and lower respiratory samples if ventilated; conjunctival swab if conjunctivitis) for influenza A PCR with H5 subtyping at the reference lab; Start oseltamivir immediately without waiting for results: 75 mg twice daily for 5 days, longer (about 10 days) if severe or immunocompromised; adjust for renal function and weight in children. Zanamivir or baloxavir are alternatives (resistance testing); Supportive care: oxygen, lung-protective ventilation, treat secondary bacterial pneumonia. Avoid routine high-dose corticosteroids (harm in influenza pneumonia); Contacts (household, unprotected health workers, cullers): monitor for 10 days; offer oseltamivir post-exposure prophylaxis at the treatment dose (adult 75 mg TWICE daily; CDC 2025), started ideally within 48 hours: 5 days from the last exposure if the exposure is over, 10 days if it continues (for example the same household); Poultry workers or cullers: PPE, seasonal influenza vaccine (reduces reassortment risk), prophylaxis during culling; One Health: report poultry die-offs to the livestock services.",
age: "All ages", specs: ["id","ph","resp"],
keywords: ["avian influenza","bird flu","H5N1","H7N9","H5N6","H9N2","zoonotic influenza","poultry exposure pneumonia","oseltamivir avian influenza","post-exposure prophylaxis oseltamivir","culling PPE","IHR notifiable influenza"],
related: ["influenza","covid-19","pneumonia-adult","ards-adult","outbreak-notifiable","nipah-virus","fever-returned-traveller","occupational-health","hiv-pep-prep"],
updated: "25 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Influenza-like illness, pneumonia or conjunctivitis within 10 days of contact with sick/dead poultry or a confirmed case → isolate (airborne + contact + eye), notify public health at once, swab for influenza A with H5 subtyping and start oseltamivir immediately without waiting; follow up contacts for 10 days with prophylaxis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Exposure</h4><p>Sick/dead birds.</p></div>
<div><h4>Window</h4><p>10 days.</p></div>
<div><h4>Isolate</h4><p>Airborne + eye.</p></div>
<div><h4>Notify</h4><p>Immediately (IHR).</p></div>
<div><h4>Treat</h4><p>Oseltamivir now.</p></div>
<div><h4>Contacts</h4><p>10-day watch.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has had repeated H5N1 outbreaks in backyard poultry, mostly in districts bordering India; culling operations and village die-offs are the key exposures — coordinate with the Department of Livestock and the national influenza centre (RCDC) for H5 testing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Pandemic-potential zoonosis; early recognition protects everyone ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>H5 viruses bind α2,3 receptors deep in the lung and eye; severe viral pneumonia, cytokine storm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylaxis after exposure: CDC (2025) advises the treatment dose, twice daily, for 5 days, or 10 days if the exposure continues, because once-daily dosing could let resistance develop.${r(4,5)} WHO (2006) advised 7–10 days after the last exposure.${r(2)} Once-daily dosing is the usual regimen for seasonal influenza only.${r(4)}</p>
<p>Treatment duration: 5 days is standard; the best duration in severe disease is uncertain and is a specialist decision.${r(6)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, cough, rapid pneumonia, ARDS, diarrhoea, conjunctivitis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Seasonal influenza, COVID-19, bacterial pneumonia, leptospirosis, scrub typhus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Influenza A PCR with H5 subtyping; CXR; FBC, LFT; blood cultures.</li></ul>
` },

{ id: "staging", title: "Avian influenza exposure tool", html: `
<p>Enter days since exposure and features: the tool classifies risk and gives actions.</p>
<div class="calc" data-calc="aviancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Isolate, oseltamivir, supportive care, notify.${r(2,3)}</li><li>Well contacts: oseltamivir 75 mg twice daily for adults, ideally within 48 hours of the first exposure. Give 5 days from the last exposure if it is over, 10 days if it continues. Household and other prolonged, unprotected close contacts of a case should receive it; after bird or animal exposure it can be considered.${r(4,5)} Watch daily for 10 days.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oseltamivir (first line); zanamivir/baloxavir (alternatives); antibiotics for secondary infection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat — higher risk of severe disease.</li><li>Children aged 1 year and over, twice daily: up to 15 kg 30 mg; over 15 to 23 kg 45 mg; over 23 to 40 kg 60 mg; over 40 kg 75 mg. Term babies from 14 days to under 1 year: 3 mg/kg twice daily. Preterm babies need specialist dosing.${r(7)}</li><li>Kidney disease (adult treatment dose): creatinine clearance 31–60 mL/min 30 mg twice daily; 11–30 mL/min 30 mg once daily; 10 or less: only with dialysis, specialist dosing.${r(7)}</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Farmer, fever 3 days after burying dead hens", "Isolate, swab, oseltamivir, notify"],["Culler with conjunctivitis only", "Conjunctival + NP swab, oseltamivir"],["Household contact of confirmed case, well", "Oseltamivir twice daily for 10 days (exposure continues) + 10-day monitoring"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ARDS, multi-organ failure, secondary bacterial pneumonia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Contacts monitored 10 days; public health investigation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ILI/pneumonia/conjunctivitis", [F.s("Bird/animal or case exposure ≤ 10 days?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Isolate, notify, swab H5, oseltamivir")], ["No", F.e("Routine influenza pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about poultry", "Missed case", "Exposure history"],["Waiting for PCR before oseltamivir", "Worse outcome", "Start empirically"],["Surgical mask only", "Staff infection", "FFP2 + eye protection"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main exposure?", "Sick or dead poultry.")}
${qa("Intern/MO", "Treatment?", "Oseltamivir immediately.")}
${qa("Specialist", "Contact monitoring period?", "10 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Case definitions for avian influenza A(H5) (2024) (via search summary). <a href="https://www.who.int/teams/global-influenza-programme/avian-influenza/case-definitions" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO rapid advice guidelines for H5N1 pharmacological management (2006) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7106493" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UKHSA. Investigation and initial clinical management of possible human avian influenza (via search summary). <a href="https://www.gov.uk/government/publications/avian-influenza-guidance-and-algorithms-for-managing-human-cases/investigation-and-initial-clinical-management-of-possible-human-cases-of-avian-influenza-with-potential-to-cause-severe-human-disease" target="_blank" rel="noopener">GOV.UK</a></li>
<li id="ref-4">CDC. Interim guidance on follow-up of close contacts of persons infected with novel influenza A viruses, including chemoprophylaxis (3 July 2025). <a href="https://www.cdc.gov/bird-flu/hcp/clinicians-evaluating-patients/interim-guidance-follow-up.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-5">CDC. Interim guidance on post-exposure antiviral use after exposure to infected birds or animals (3 July 2025). <a href="https://www.cdc.gov/bird-flu/hcp/clinicians-evaluating-patients/interim-guidance-post-exposure.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-6">CDC. Interim guidance on antiviral treatment of human infection with novel influenza A viruses (3 July 2025). <a href="https://www.cdc.gov/bird-flu/hcp/clinicians-evaluating-patients/interim-guidance-treatment-humans.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-7">CDC. Influenza antiviral medications: summary for clinicians (updated 18 December 2026). <a href="https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Case definition, oseltamivir, prophylaxis", "<span class='warn'>Search summary</span>", "WHO 2006/2024, UKHSA"],["Oseltamivir doses: contacts, children, kidney disease", "<span class='pass'>Read at source</span>", "CDC 2025 and 2026"],["Mortality, Bhutan outbreaks", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aviancalc"]], "qc")}
` }
]
});
