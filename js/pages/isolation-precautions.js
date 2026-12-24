/* Isolation precautions — NEW (batch N-151, 22 Dec 2026, session fac334e4). Sources (search summaries): CDC Transmission-based precautions (second tier added to standard precautions; contact for increased contact risk; airborne for TB, measles, chickenpox, disseminated zoster; mask on patient; airborne infection isolation room; fit-tested N95; transport rules); CDC/HICPAC 2007 Guideline for Isolation Precautions (updated Sept 2024; Appendix A assigns precautions by agent; standard precautions for blood-borne viruses); Red Book table PMC7152479 (contact: gown/gloves; droplet: mask on entry; airborne: N95, negative pressure, 12 (new) or 6 (existing) air changes per hour); Virginia DH (contact examples — Salmonella, scabies, Shigella; droplet — influenza, meningococcus, pertussis); MedlinePlus (start when first suspected; stop only when treated/ruled out and room cleaned). Bhutan STG: isolation listed for specific infections (e.g. respiratory viral infections). Marked: local room availability (local adaptation). */
registerPage({
id: "isolation-precautions",
title: "Isolation Precautions in Hospitals",
subtitle: "Standard precautions for every patient, every time; then contact, droplet or airborne precautions added for the infection suspected — started as soon as it is suspected, not when the test comes back.",
age: "All patients", specs: ["id","ph"],
keywords: ["isolation precautions","transmission-based precautions","standard precautions","contact precautions","droplet precautions","airborne precautions","N95","PPE","hand hygiene","infection prevention and control","IPC"],
related: ["wash-hygiene","amr-stewardship","tb-adult","measles-child","influenza","covid-19","occupational-blood-exposure"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Standard precautions</b> (hand hygiene, PPE for expected exposure, sharps safety, cough etiquette, cleaning) for everyone; add <b>contact, droplet or airborne</b> precautions by route.${r(1,2)} Start when the infection is <b>suspected</b>; stop when treated or ruled out and the room is cleaned.${r(3)}</p>
<div class="glance">
<div><h4>Contact</h4><p>Gown + gloves.</p></div>
<div><h4>Droplet</h4><p>Surgical mask.</p></div>
<div><h4>Airborne</h4><p>N95 + single room.</p></div>
<div><h4>Airborne list</h4><p>TB, measles, chickenpox.</p></div>
<div><h4>Patient</h4><p>Mask for transport.</p></div>
<div><h4>Always</h4><p>Hand hygiene.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG lists isolation, masks and hand hygiene for infectious respiratory illnesses.${r(4)} Few Bhutanese hospitals have negative-pressure rooms; use a single room with door closed and window open to the outside, away from other patients, and cohort patients with the same infection ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The three routes", html: `
${tbl(["Precaution", "Examples", "What to add"], [["Contact", "Diarrhoea (Shigella, Salmonella, C. difficile, norovirus), scabies, MRSA/ESBL, draining wounds", "Gloves and gown on entry; dedicated equipment"],["Droplet", "Influenza, meningococcus, pertussis, diphtheria (respiratory), mumps, rubella", "Surgical mask on entry; single room or > 1 m spacing"],["Airborne", "TB (pulmonary/laryngeal), measles, chickenpox, disseminated zoster", "Fit-tested N95; airborne isolation room; door closed"]])}
<p>${r(1,5,6)}</p>
` },

{ id: "patho", title: "Why it works", html: `
<p>Organisms spread by touch, by large droplets that fall within about a metre, or by small particles that hang in the air; each route needs its own barrier.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["No airborne room", "CDC: alternatives per guideline", "Single room, door closed, ventilate outdoors " + LB.loc()],["Blood-borne viruses", "Standard precautions only (CDC)", "Standard precautions"]])}
` },

{ id: "presentation", title: "When to think of isolation at triage", html: `
<ul><li>Cough > 2 weeks, weight loss (TB) — mask and separate.</li><li>Fever with rash (measles, chickenpox) — airborne.</li><li>Acute diarrhoea or vomiting — contact.</li><li>Fever and purpuric rash — droplet (meningococcus).</li></ul>
` },

{ id: "ddx", title: "Not needing isolation", html: `
<p>HIV, hepatitis B and C (standard precautions only).${r(7)}</p>
` },

{ id: "invest", title: "Supporting steps", html: `
<p>Signage on the door, PPE stocked outside the room, a log of staff entering for airborne cases ${LB.exp()}.</p>
` },

{ id: "staging", title: "Which precautions?", html: `
<p>Choose the suspected infection or symptoms: the tool lists the precautions and PPE.</p>
<div class="calc" data-calc="isolationpick"></div>
` },

{ id: "manage", title: "Putting it into practice", html: `
<ol><li>Hand hygiene before and after patient contact and after removing PPE.${r(8)}</li><li>Put on PPE before entry; remove at the exit; dispose correctly.${r(1)}</li><li>Mask the patient for transport; tell the receiving area.${r(1)}</li><li>Dedicated or disinfected equipment; enhanced cleaning (bleach for C. difficile/norovirus) ${LB.exp()}.</li><li>Stop when treated/ruled out (TB: usually after effective treatment and clinical improvement, per TB programme) and the room is cleaned.${r(3)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>None. Prophylaxis for exposed contacts is disease-specific (e.g. meningococcus, see meningitis-adult).</p>
` },

{ id: "populations", title: "Special groups", html: `
<p>Immunocompromised patients may need protective isolation from others ${LB.exp()}. Children: contact precautions for diarrhoea in nappies.${r(6)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Smear-positive TB on open medical ward", "Move to single room, N95 for staff, mask patient, contact tracing"],["Measles in a child in OPD", "Isolate at once, check staff/children immunity"],["Diarrhoea outbreak on a ward", "Contact precautions, cohort, bleach cleaning, notify"]])}
` },

{ id: "complications", title: "If missed", html: `
<p>Hospital outbreaks, staff infection (TB, measles), spread of resistant bacteria ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Audit hand hygiene and PPE use; notify outbreaks (see outbreak-notifiable) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected infection", [F.s("Standard precautions"), F.a, F.b([["Touch", F.e("Contact")], ["Cough/sneeze", F.e("Droplet")], ["Air", F.e("Airborne")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for test result", "Exposure in the meantime", "Isolate on suspicion"],["Surgical mask for TB/measles", "Not protective", "N95"],["Gloves instead of hand washing", "Contamination", "Hand hygiene after gloves"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Airborne diseases?", "TB, measles, chickenpox, disseminated zoster.")}
${qa("Intern/MO", "Influenza precaution?", "Droplet.")}
${qa("Specialist", "Hepatitis B patient?", "Standard precautions only.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC: Transmission-based precautions — summary.</li>
<li id="ref-2">CDC/HICPAC 2007 Guideline for Isolation Precautions (updated 2024) — summary.</li>
<li id="ref-3">MedlinePlus: Isolation precautions — summary.</li>
<li id="ref-4">Royal Government of Bhutan, Standard Treatment Guidelines 2024 (isolation advice for respiratory infections).</li>
<li id="ref-5">Virginia Department of Health — summary.</li>
<li id="ref-6">Transmission-based precautions table (PMC7152479) — summary.</li>
<li id="ref-7">CDC Guideline, Appendix A — summary.</li>
<li id="ref-8">University of Washington IPC module — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CDC guidance", "<span class='warn'>Search summaries</span>", "Core categories"],["Bhutan STG", "<span class='pass'>Read</span>", "Isolation for respiratory infections"],["Local room alternatives", "<span class='warn'>Local adaptation</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "isolationpick"]], "qc")}
` }
]
});
