/* Norovirus gastroenteritis and outbreak control — NEW (batch N-364, 22 Dec 2026). Related: ge-adult, ge-child, isolation-precautions, outbreak-notifiable, aki-adult, nausea-vomiting-adult, clostridioides-difficile, malnutrition-older, food-poisoning-approach, stec-infection. Sources (search summaries): CDC Guideline for prevention and control of norovirus gastroenteritis outbreaks in healthcare settings (contact precautions ≥ 48 h after resolution; exclude ill staff ≥ 48 h); UK HPA Guidance for managing norovirus outbreaks in healthcare settings; HPSC Ireland residential care guidance (staff exclusion 48 h after last episode); HIS norovirus one-pager 2023 (maintain measures 72 h after last symptoms); Maine and Telford care home toolkits (incubation 12–48 h; 72 h preferred by some); Oregon (stop admissions until 48 h symptom-free); NHS Scotland literature review. Presentation, gel, chlorine, dose, older adults recalled, marked. Calculator: norocalc. */
registerPage({
id: "norovirus-infection",
title: "Norovirus gastroenteritis and outbreak control",
subtitle: "Incubation 12–48 h (via search summary). Control: Contact precautions for at least 48 h after symptoms resolve; exclude staff for 48 h after the last episode (some guidance uses 72 h); Close affected areas to admissions until 48 h symptom-free; Soap and water hand-washing, cohorting, excluding non-essential staff; Recalled: Sudden projectile vomiting and watery diarrhoea lasting 1–3 days; Alcohol gel is less effective than soap and water; Clean with chlorine (1000 ppm); Very low infectious dose; outbreaks on ships, in hospitals and care homes; Older adults at risk of dehydration and AKI;",
age: "All ages; severe in older adults and infants", specs: ["id","gi","ph"],
keywords: ["norovirus","winter vomiting bug","viral gastroenteritis","outbreak control","care home outbreak","hospital ward closure","48 hour exclusion","hand washing soap","chlorine cleaning","cruise ship","projectile vomiting","isolation precautions"],
related: ["ge-adult","ge-child","isolation-precautions","outbreak-notifiable","aki-adult","nausea-vomiting-adult","clostridioides-difficile","malnutrition-older","food-poisoning-approach","stec-infection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden vomiting and watery diarrhoea spreading quickly through a ward, care home, school or ship is usually norovirus: it lasts one to three days and needs only fluids (watch older people for dehydration and kidney injury), but stopping spread matters most — isolate or cohort cases, wash hands with soap and water rather than gel, clean with chlorine, keep ill staff off work until 48 hours after their last symptoms, and close the area to admissions until 48 hours after the last case.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Onset</h4><p>12–48 h.</p></div>
<div><h4>Lasts</h4><p>1–3 days.</p></div>
<div><h4>Hands</h4><p>Soap &gt; gel.</p></div>
<div><h4>Clean</h4><p>Chlorine.</p></div>
<div><h4>Staff off</h4><p>48 h symptom-free.</p></div>
<div><h4>At risk</h4><p>Older adults.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, vomiting outbreaks in boarding schools, monasteries and hospitals should be reported to RCDC; use bleach solution for cleaning and soap-and-water hand-washing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest cause of gastroenteritis outbreaks (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Calicivirus; environmental persistence; aerosolised vomit.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>48 vs 72 hours.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nausea, projectile vomiting, diarrhoea, low fever, myalgia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Food poisoning (toxin), rotavirus, C. difficile, bacterial GE.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool PCR in outbreaks; U&E in frail.</li></ul>
` },

{ id: "staging", title: "Outbreak tool", html: `
<p>Enter numbers: the tool gives outbreak actions.</p>
<div class="calc" data-calc="norocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fluids, antiemetic, infection control.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ors")}; ${dr("ondansetron")} for persistent vomiting.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Immunocompromised: chronic norovirus.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["4 residents vomiting in 24 h", "Outbreak — cohort, close, notify"],["Staff member vomiting on shift", "Send home; 48 h exclusion"],["Frail patient, creatinine up", "IV fluids, hold nephrotoxins"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, AKI, falls, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Declare outbreak over 72 h after last case.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vomiting cluster", [F.s("≥ 2 linked cases?"), F.a, F.d("Outbreak?"), F.b([["Yes", F.e("Isolate/cohort, chlorine, exclude staff, notify")], ["No", F.e("Individual care, hygiene")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on alcohol gel", "Ongoing spread", "Soap and water"],["Staff return too early", "Re-seeding", "48 h rule"],["Moving patients", "Spread to new wards", "Close bay/ward"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Incubation?", "12–48 hours.")}
${qa("Intern/MO", "Staff exclusion?", "48 h after last symptoms.")}
${qa("Specialist", "Cleaning agent?", "Chlorine-based.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC norovirus healthcare guideline (via search summary). <a href="https://www.cdc.gov/infection-control/hcp/norovirus-guidelines/summary-recommendations.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">UK norovirus outbreak guidance (via search summary). <a href="https://assets.publishing.service.gov.uk/media/5a7da76ee5274a5eaea65866/Guidance_for_managing_norovirus_outbreaks_in_healthcare_settings.pdf" target="_blank" rel="noopener">GOV.UK</a></li>
<li id="ref-3">HPSC residential care norovirus (via search summary). <a href="https://www.hpsc.ie/a-z/gastroenteric/norovirus/guidanceandpublications/" target="_blank" rel="noopener">HPSC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Exclusion, incubation", "<span class='warn'>Search summary</span>", "CDC/UK"],["Gel, chlorine", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "norocalc"]], "qc")}
` }
]
});
