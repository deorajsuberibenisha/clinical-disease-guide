/* Avian influenza (H5N1 and other zoonotic influenza) in humans — NEW (batch N-260, 22 Dec 2026). Related: influenza, covid-19, isolation-precautions, pneumonia-adult, ards-adult, outbreak-notifiable, nipah-virus, fever-returned-traveller, occupational-health, hiv-pep-prep. Sources (search summaries): WHO case definition for human infection with avian influenza A(H5) (updated November 2024; notifiable under IHR 2005, lab-confirmed); WHO rapid advice guidelines on pharmacological management of humans infected with avian influenza A(H5N1) (2006: oseltamivir strong recommendation, zanamivir alternative, NAI chemoprophylaxis for high-risk exposure, 7–10 days after last exposure; very low quality evidence); UKHSA investigation and initial clinical management of possible human cases of avian influenza (updated 2026: start oseltamivir immediately if case definition met; pre-exposure prophylaxis not recommended for health workers using PPE). Mortality figures, cattle outbreaks, dosing durations and Bhutan poultry outbreak history recalled, marked. Calculator: aviancalc. */
registerPage({
id: "avian-influenza",
title: "Avian influenza (H5N1 and other zoonotic influenza) in humans",
subtitle: "Zoonotic influenza A (H5N1, H5N6, H7N9, H9N2) spreads from infected poultry, wild birds or mammals (dairy cattle in the USA since 2024). Human cases are sporadic, with limited or no sustained human-to-human spread. Historically about half of reported H5N1 cases died, though milder cases (conjunctivitis) have been seen recently. Exposure: handling sick or dead poultry, slaughtering or defeathering, live-bird markets, backyard flocks, raw milk from infected cattle. Incubation 2–7 days (up to 10). Suspect when: influenza-like illness, pneumonia or conjunctivitis within 10 days of exposure to sick or dead birds or animals, or to a confirmed case, or after laboratory exposure. Clinical features: fever, cough, breathlessness, rapidly progressive viral pneumonia, ARDS, multi-organ failure; diarrhoea; lymphopenia, thrombocytopenia, raised transaminases. Actions: Isolate (airborne plus contact plus eye protection; FFP2/N95). Notify public health immediately (IHR notifiable); Take nasopharyngeal and throat swabs (and lower respiratory samples if ventilated; conjunctival swab if conjunctivitis) for influenza A PCR with H5 subtyping at the reference lab; Start oseltamivir immediately without waiting for results: 75 mg twice daily for 5 days, longer (about 10 days) if severe or immunocompromised; adjust for renal function and weight in children. Zanamivir or baloxavir are alternatives (resistance testing); Supportive care: oxygen, lung-protective ventilation, treat secondary bacterial pneumonia. Avoid routine high-dose corticosteroids (harm in influenza pneumonia); Contacts (household, unprotected health workers, cullers): monitor for 10 days; offer oseltamivir post-exposure prophylaxis (75 mg once daily or treatment dose per local guidance) for 7–10 days after last exposure; Poultry workers or cullers: PPE, seasonal influenza vaccine (reduces reassortment risk), prophylaxis during culling; One Health: report poultry die-offs to the livestock services.",
age: "All ages", specs: ["id","ph","resp"],
keywords: ["avian influenza","bird flu","H5N1","H7N9","H5N6","H9N2","zoonotic influenza","poultry exposure pneumonia","oseltamivir avian influenza","post-exposure prophylaxis oseltamivir","culling PPE","IHR notifiable influenza"],
related: ["influenza","covid-19","pneumonia-adult","ards-adult","outbreak-notifiable","nipah-virus","fever-returned-traveller","occupational-health","hiv-pep-prep"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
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
<p>Prophylaxis dose (once vs twice daily); treatment duration.${r(1,3)}</p>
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
<ul><li>Isolate, oseltamivir, supportive care, notify.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oseltamivir (first line); zanamivir/baloxavir (alternatives); antibiotics for secondary infection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat — higher risk of severe disease.</li><li>Children: weight-based oseltamivir.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Farmer, fever 3 days after burying dead hens", "Isolate, swab, oseltamivir, notify"],["Culler with conjunctivitis only", "Conjunctival + NP swab, oseltamivir"],["Household contact of confirmed case, well", "10-day monitoring + prophylaxis"]])}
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
<li id="ref-3">UKHSA. Investigation and initial clinical management of possible human avian influenza (via search summary). <a href="https://www.gov.uk/government/publications/avian-influenza-guidance-and-algorithms-for-managing-human-cases/investigation-and-initial-clinical-management-of-possible-human-cases-of-avian-influenza-with-potential-to-cause-severe-human-disease" target="_blank" rel="noopener">GOV.UK</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Case definition, oseltamivir, prophylaxis", "<span class='warn'>Search summary</span>", "WHO 2006/2024, UKHSA"],["Mortality, doses, Bhutan outbreaks", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aviancalc"]], "qc")}
` }
]
});
