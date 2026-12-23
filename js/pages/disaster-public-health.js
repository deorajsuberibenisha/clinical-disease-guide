/* Health care after natural disasters (floods, landslides, earthquakes, GLOF) — NEW (batch N-260, 22 Dec 2026). Related: mass-casualty-triage, crush-syndrome, outbreak-notifiable, wash-hygiene, climate-change-health, tetanus-adult, leptospirosis, ptsd-adult, hypothermia-frostbite, wounds. Sources: no search run for this topic this batch — content recalled from Sphere Handbook 2018 (water 15 L/person/day, latrine ratios, measles vaccination), WHO Communicable disease control in emergencies (2005) and EWARS, WHO/ICRC/PAHO management of dead bodies after disasters (2016), WHO psychological first aid (2011), Minimum Initial Service Package (MISP), Bhutan National Disaster Risk Management Framework, marked. Calculator: disastercalc. */
registerPage({
id: "disaster-public-health",
title: "Health care after natural disasters (floods, landslides, earthquakes, GLOF)",
subtitle: "Disasters cause injuries first, then disease from disrupted water, sanitation, shelter and health services. Bhutan faces earthquakes, monsoon floods and landslides, glacial lake outburst floods (GLOF) and forest fires. Phases: Immediate (hours to days): rescue, mass casualty triage, trauma, crush injury and crush syndrome (hyperkalaemia, AKI), drowning, hypothermia, burns; Early (days to weeks): wound infections and tetanus (dirty wounds), diarrhoeal outbreaks (cholera, shigella, hepatitis A/E), respiratory infections and measles in crowded shelters, leptospirosis after floods, vector-borne disease (dengue, malaria, scrub typhus), CO poisoning from indoor generators or stoves, snakebite; Later (weeks to months): interrupted chronic disease care (diabetes, hypertension, dialysis, HIV/TB, insulin storage), maternal and newborn care, malnutrition, mental health (acute stress, grief, PTSD, depression), injuries during clean-up; Public health priorities (WHO/Sphere): Safe water (at least 15 L per person per day; chlorination, boiling); sanitation (latrines, 1 per 20 people); hygiene (soap, handwashing); Shelter and warmth; food security and nutrition (MUAC screening of children; micronutrients); Measles vaccination for children 6 months to 15 years in camps, plus vitamin A; Disease surveillance and early warning (weekly reporting of diarrhoea, fever, ARI, measles, AFP) and outbreak response; Continuity of essential medicines and NCD care; reproductive health (MISP); Psychological first aid; Safe management of the dead: dead bodies from natural disasters do NOT cause epidemics. Avoid mass graves; identify bodies; Tetanus: clean wounds; give tetanus toxoid or Td and immunoglobulin for dirty wounds if not immune. Delayed primary closure for contaminated wounds;",
age: "All ages", specs: ["ph","emerg"],
keywords: ["disaster health","flood health risks","earthquake injuries","landslide","glacial lake outburst flood GLOF","crush syndrome disaster","leptospirosis after flood","post-disaster diarrhoea outbreak","Sphere standards water sanitation","measles vaccination camps","psychological first aid","dead bodies myth epidemic"],
related: ["mass-casualty-triage","crush-syndrome","outbreak-notifiable","wash-hygiene","climate-change-health","tetanus-adult","leptospirosis","ptsd-adult","hypothermia-frostbite","wounds"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After a disaster: trauma and crush injury first, then water-borne and crowding diseases, then interrupted chronic care and mental health; provide safe water (≥ 15 L/person/day), latrines, shelter, measles vaccination + vitamin A in camps, surveillance with weekly reporting, tetanus protection for wounds, NCD medicine continuity and psychological first aid; dead bodies do not cause epidemics.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Day 0–3</h4><p>Trauma, crush.</p></div>
<div><h4>Week 1–4</h4><p>Diarrhoea, ARI.</p></div>
<div><h4>Water</h4><p>≥ 15 L/day.</p></div>
<div><h4>Camps</h4><p>Measles + vit A.</p></div>
<div><h4>Wounds</h4><p>Tetanus.</p></div>
<div><h4>Mind</h4><p>PFA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's main hazards are earthquakes, monsoon floods/landslides and GLOFs in the Punakha–Wangdue and other glacial valleys; district hospitals have mass-casualty plans, and the Department of Disaster Management coordinates response with the Ministry of Health ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Predictable disease patterns allow planning ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of water, sanitation, shelter, services and crowding drive outbreaks.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mass vaccination indications beyond measles.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Injuries, diarrhoea, fever, cough, exacerbated chronic disease, distress.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Outbreak vs baseline rates — surveillance.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Rapid health assessment; surveillance data; stool/blood testing in outbreaks.</li></ul>
` },

{ id: "staging", title: "Disaster needs tool", html: `
<p>Enter displaced population size: the tool calculates water, latrine and supply needs.</p>
<div class="calc" data-calc="disastercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sphere standards; surveillance; continuity of care.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Tetanus toxoid/Td; ${dr("doxycycline")} (leptospirosis treatment/prophylaxis in floods, local policy); ORS and ${dr("zinc")}; vitamin A.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dialysis, insulin-dependent, pregnant women, older adults, disabled people.</li><li>Children: malnutrition, separation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rescued after 12 h under rubble", "Crush syndrome — fluids before release, K, AKI"],["Bloody diarrhoea cluster in shelter", "Outbreak — notify, culture, WASH"],["Flood workers with fever, myalgia", "Leptospirosis — doxycycline"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Outbreaks, preventable deaths from chronic disease, long-term mental illness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recovery phase: rebuild services, mental health care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Disaster", [F.s("Triage + trauma care"), F.a, F.d("Displaced population?"), F.b([["Yes", F.e("Water, sanitation, shelter, measles, surveillance")], ["No", F.e("Restore services, follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Mass graves for fear of epidemic", "Lost identity, distress", "Bodies are not an epidemic risk"],["Forgetting chronic meds", "Excess deaths", "NCD kits"],["Primary closure of dirty wounds", "Infection", "Delayed closure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Minimum water?", "15 L/person/day.")}
${qa("Intern/MO", "Vaccine priority in camps?", "Measles + vitamin A.")}
${qa("Specialist", "Do dead bodies cause epidemics?", "No (natural disasters).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sphere Handbook (2018) (recalled, not searched). <a href="https://spherestandards.org/handbook/" target="_blank" rel="noopener">Sphere</a></li>
<li id="ref-2">WHO. Communicable disease control in emergencies (recalled). <a href="https://www.who.int/publications/i/item/9241546166" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">ICRC/WHO. Management of dead bodies after disasters (2016) (recalled). <a href="https://www.icrc.org/en/publication/0880-management-dead-bodies-after-disasters-field-manual-first-responders" target="_blank" rel="noopener">ICRC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Phases, Sphere standards, priorities", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "disastercalc"]], "qc")}
` }
]
});
