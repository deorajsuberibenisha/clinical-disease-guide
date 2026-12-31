/* Blast injury — NEW (batch N-385, 22 Dec 2026). Related: trauma-adult, trauma-child, mass-casualty-triage, pulmonary-contusion, eardrum-perforation-barotrauma, hollow-viscus-injury, burns-adult, crush-syndrome, eye-injury, major-haemorrhage. Sources (search summaries): CDC Blast Injuries: Essential Facts (archived bt.cdc.gov/emergency.cdc.gov; ACEP-hosted CDC fact sheets — 4 mechanisms, TM perforation not a marker, blast lung delayed up to 48 h, butterfly CXR, bowel vulnerability, confined space); CDC ear blast injury fact sheet; CDC stacks document 28989. Triage, ATLS, air embolism positioning, observation times, eye and hearing care, contamination recalled, marked. Calculator: blastcalc. */
registerPage({
id: "blast-injury",
title: "Blast injury",
subtitle: "CDC Blast Injuries: Essential Facts and ear fact sheet (via search summary): four mechanisms — primary (blast wave over-pressure: tympanic membrane rupture, blast lung, air embolism, hollow-organ/bowel injury), secondary (flying debris — penetrating wounds), tertiary (body thrown — blunt trauma, fractures), quaternary (burns, crush, toxic inhalation, everything else); isolated tympanic membrane perforation without other signs is not a reliable marker of occult primary blast injury but should prompt evaluation; suspect blast lung with dyspnoea, cough, haemoptysis or chest pain — usually present at first assessment but may be delayed up to 48 hours; chest X-ray \"butterfly\" pattern; gas-filled bowel most vulnerable; confined-space explosions cause more primary injury. Recalled: mass-casualty triage (most severely injured arrive later; \"upside-down\" triage), ATLS primary survey, catastrophic haemorrhage control (tourniquet), cautious fluids in blast lung, avoid positive pressure where possible (air embolism risk — left lateral/head down if suspected), observe 4–6 hours (longer if symptoms), CXR for all exposed with symptoms, otoscopy, hearing test, eye injuries common, compartment syndrome/crush, tetanus, psychological trauma; consider contamination (dirty bomb, chemicals);",
age: "All ages", specs: ["emerg","surg","ent"],
keywords: ["blast injury","explosion injury","bomb blast","blast lung","primary blast injury","tympanic membrane rupture blast","explosive injury","firecracker injury","dynamite injury","mine blast","quarry explosion","gas cylinder explosion"],
related: ["trauma-adult","trauma-child","mass-casualty-triage","pulmonary-contusion","eardrum-perforation-barotrauma","hollow-viscus-injury","burns-adult","crush-syndrome","eye-injury","major-haemorrhage"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Explosions injure in four ways — the pressure wave (burst eardrums, blast lung, bowel injury, air embolism), flying fragments, being thrown, and burns or crushing — so treat every blast victim as a multi-trauma patient: stop catastrophic bleeding, run the ATLS primary survey, look for blast lung (breathlessness, cough, blood in sputum, chest pain — it can appear up to 48 hours later), examine ears and eyes, and observe anyone exposed at close range or in a confined space.${r(1,2)}</p>
<div class="glance">
<div><h4>Primary</h4><p>Ear, lung, bowel.</p></div>
<div><h4>Secondary</h4><p>Fragments.</p></div>
<div><h4>Tertiary</h4><p>Thrown — blunt.</p></div>
<div><h4>Quaternary</h4><p>Burns, crush.</p></div>
<div><h4>Blast lung</h4><p>Up to 48 h.</p></div>
<div><h4>Ear drum</h4><p>Look for more.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, blast injuries come from road and hydropower construction blasting, quarries, gas cylinder explosions and fireworks; activate the hospital mass-casualty plan when several victims arrive, call the national referral team at JDWNRH early, and give tetanus prophylaxis to all with wounds ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most survivors have secondary (fragment) injuries; primary injuries are commoner in enclosed spaces (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pressure waves damage air–fluid interfaces (alveoli, middle ear, bowel), causing haemorrhage, oedema and air embolism.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation times for asymptomatic victims; ventilation strategies in blast lung.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hearing loss, tinnitus, ear pain; eye pain/foreign bodies.</li><li>Dyspnoea, haemoptysis, hypoxia (blast lung).</li><li>Abdominal pain (bowel injury, may be delayed); neurological signs (air embolism, TBI).</li><li>Penetrating fragments, fractures, burns, amputations.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Toxic inhalation, chemical/radiological contamination, crush syndrome, acute stress reaction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR, ABG/SpO2; FAST/CT for torso; X-rays for fragments.</li><li>Otoscopy, audiometry later; eye exam.</li><li>CK, urine (crush), carboxyhaemoglobin if fire.</li></ul>
` },

{ id: "staging", title: "Blast tool", html: `
<p>Enter exposure and findings: the tool suggests assessment and observation.</p>
<div class="calc" data-calc="blastcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Catastrophic haemorrhage control (tourniquet), ABCDE, ATLS.${r(1,2)}</li><li>Blast lung: oxygen, cautious fluids, lung-protective ventilation; chest drains if pneumothorax before transfer/ventilation.</li><li>Suspected air embolism: high-flow oxygen, left lateral position, hyperbaric if available.</li><li>Wound debridement, delayed closure; tetanus; antibiotics for contaminated wounds.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")} within 3 hours for major bleeding; ${dr("tetanus_ig")} plus toxoid; ${dr("coamoxiclav")} or ${dr("cefazolin")} for contaminated wounds; ${dr("morphine")} analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: more head and burn injuries.</li><li>Pregnancy: placental abruption — fetal monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isolated perforated eardrum, well", "Examine fully; observe; ENT follow-up"],["Breathless 12 h after blast", "CXR, oxygen — blast lung"],["Multiple casualties", "Triage, mass-casualty plan"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ARDS, air embolism, bowel perforation, hearing loss, infection, PTSD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Audiology, ENT for perforation, mental health screening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blast victim", [F.s("Haemorrhage control, ABCDE"), F.a, F.d("Primary blast signs?"), F.b([["Yes", F.e("CXR, oxygen, admit")], ["No", F.e("Treat wounds, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging early after confined-space blast", "Delayed blast lung", "Observe, re-check"],["Missing eye fragments", "Blindness", "Eye exam"],["Liberal fluids in blast lung", "Pulmonary oedema", "Cautious fluids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Four blast mechanisms?", "Primary, secondary, tertiary, quaternary.")}
${qa("Intern/MO", "Organ most often damaged by blast wave?", "Ear (tympanic membrane).")}
${qa("Specialist", "Blast lung onset?", "Usually early, but up to 48 hours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC — Blast injuries: essential facts (via search summary). <a href="https://www.acep.org/imports/clinical-and-practice-management/resources/ems-and-disaster-preparedness/disaster-preparedness-grant-projects/cdc---blast-injury/cdc-blast-injury-fact-sheets/essential-blast-injury-facts" target="_blank" rel="noopener">ACEP/CDC</a></li>
<li id="ref-2">CDC — Explosions and blast injuries primer (via search summary). <a href="https://stacks.cdc.gov/view/cdc/28989/cdc_28989_DS1.pdf" target="_blank" rel="noopener">CDC stacks</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanisms, TM, blast lung", "<span class='warn'>Search summary</span>", "CDC (archived)"],["Triage, embolism care, observation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "blastcalc"]], "qc")}
` }
]
});
