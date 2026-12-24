/* Cardiac implantable electronic device (CIED) infection — NEW (batch N-315, 22 Dec 2026). Related: pacemaker-devices, endocarditis-adult, staphylococcus-aureus-bacteraemia, bradycardia-heart-block, ventricular-tachycardia, sepsis-adult, endocarditis-prophylaxis, cardiomyopathy-adult, wounds, acute-heart-failure. Sources (search summaries): Blomström-Lundqvist C et al. European Heart Rhythm Association international consensus document on CIED infections (Europace 2020;22:515–549; PMC7132545; ACC ten points — complete removal required; antibiotics alone higher 30-day mortality; pocket removal within 2 weeks; complete removal for lead infection/IE/occult bacteraemia; antibiotic durations; reimplant timing and site); SAB study applying 2019 criteria (PMC8644027 — extraction lower 1-year mortality/relapse 25.9% vs 76.5%). Incidence, practical steps, device alternatives recalled, marked. Calculator: ciedcalc. */
registerPage({
id: "cied-infection",
title: "Cardiac implantable electronic device (CIED) infection",
subtitle: "Infection of a pacemaker, ICD or CRT pocket and/or leads; affects about 1–2% of devices, more after generator change, upgrade or haematoma (recalled). Forms (via search summary; EHRA 2020 international consensus): isolated pocket infection (erythema, pain, discharge, erosion), lead infection/bacteraemia, CIED endocarditis. Management (via search summary): Complete device and lead removal is required for definite infection; antibiotics alone raise 30-day mortality several-fold; Pocket infection: remove within 2 weeks; Removal mandatory for CIED endocarditis; recommended for occult bacteraemia, especially S. aureus; Antibiotic duration: 10–14 days after removal for pocket infection; at least 14 days for bloodstream infection; 4–6 weeks for complicated endocarditis; Delay new transvenous implants a few days to weeks; prefer the contralateral side, iliac vein or epicardial route; Recalled: take blood cultures before antibiotics; TOE; never aspirate the pocket; empirical vancomycin; reassess the need for the device; consider leadless or subcutaneous ICD; antibiotic envelope at reimplant.",
age: "Adults with devices", specs: ["cardio","id"],
keywords: ["cardiac implantable electronic device infection","pacemaker pocket infection","ICD lead infection","device erosion","CIED endocarditis","complete extraction leads","Staphylococcus aureus bacteraemia pacemaker","transoesophageal echo lead vegetation","antibiotic duration device removal","reimplantation contralateral","EHRA consensus 2020","leadless pacemaker after infection"],
related: ["pacemaker-devices","endocarditis-adult","staphylococcus-aureus-bacteraemia","bradycardia-heart-block","ventricular-tachycardia","sepsis-adult","endocarditis-prophylaxis","cardiomyopathy-adult","wounds","acute-heart-failure"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Redness, swelling, discharge or erosion over a pacemaker/ICD pocket — or unexplained bacteraemia (especially S. aureus) in a device patient — means CIED infection until proven otherwise: take blood cultures (do not aspirate the pocket), get a TOE, and plan complete device and lead extraction, because antibiotics alone fail; give 10–14 days (pocket) to 4–6 weeks (endocarditis) after removal and reimplant on the other side once cultures clear.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Pocket inflammation.</p></div>
<div><h4>Bug</h4><p>Staphylococci.</p></div>
<div><h4>Key</h4><p>Complete extraction.</p></div>
<div><h4>Never</h4><p>Aspirate pocket.</p></div>
<div><h4>Antibiotics</h4><p>2–6 weeks post.</p></div>
<div><h4>Reimplant</h4><p>Contralateral.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, device implantation is limited to JDWNRH; lead extraction requires referral abroad — start blood cultures and vancomycin and refer early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising with more devices ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Perioperative contamination or haematogenous seeding; biofilm on hardware.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of superficial incisional infection.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pocket pain, erythema, discharge, erosion, fever, emboli.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Superficial wound infection, haematoma, allergic reaction, pocket erosion without infection (still treat).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood cultures ×3, TOE, FDG-PET/CT if uncertain, lead tip and pocket cultures at extraction.</li></ul>
` },

{ id: "staging", title: "CIED tool", html: `
<p>Enter findings: the tool suggests plan.</p>
<div class="calc" data-calc="ciedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Extraction + antibiotics.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vancomycin")}; ${dr("cefazolin")} (MSSA, prophylaxis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pacing-dependent: temporary/externalised pacing bridge.</li><li>Frail: palliative suppression if extraction impossible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Generator eroding through skin", "Infected by definition — extract"],["S. aureus bacteraemia, normal TOE", "Extraction recommended"],["Superficial stitch abscess", "Short antibiotics, close review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endocarditis, septic emboli, death, extraction complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Blood cultures after removal; reimplant when clear.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Device patient with pocket signs or bacteraemia", [F.s("Blood cultures, TOE"), F.a, F.d("Definite CIED infection?"), F.b([["Yes", F.e("Complete extraction + antibiotics")], ["No", F.e("Superficial: antibiotics, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics only", "Relapse, mortality", "Extract"],["Pocket aspiration", "Introduces infection", "Avoid"],["Ipsilateral reimplant", "Reinfection", "Contralateral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organisms?", "Staphylococci.")}
${qa("Intern/MO", "Definitive treatment?", "Complete device + lead removal.")}
${qa("Specialist", "Antibiotics after removal for bacteraemia?", "≥ 14 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EHRA international consensus on CIED infections (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7132545/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ACC ten points: CIED infections (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2020/03/02/13/54/european-heart-rhythm-association-ehra" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">CIED and S. aureus bacteraemia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8644027/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Extraction, durations, reimplant", "<span class='warn'>Search summary</span>", "EHRA 2020"],["Practical steps", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ciedcalc"]], "qc")}
` }
]
});
