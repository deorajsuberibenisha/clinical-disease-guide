/* Staphylococcus aureus bacteraemia (SAB) — NEW (batch N-236, 22 Dec 2026). Related: blood-culture-interpretation, sepsis-adult, endocarditis-adult, spondylodiscitis, bonejoint-adult, septic-arthritis-adult, iv-cannula-phlebitis, central-venous-catheter, amr-stewardship, substance-use-adult. Sources (search summaries): SAPG Scotland adult SAB quality indicators (2023): repeat blood cultures 48 h after IV antibiotics and every 48 h until negative; NHS Tayside SAB algorithm: ≥ 2 positive BC, prosthetic valve or pacemaker suggest endocarditis; IV flucloxacillin more effective than vancomycin in MSSA; CMAJ management of SAB in adults (2019): all patients echocardiography, expert consultation for all; UNC SAB guideline (cefazolin MSSA, vancomycin MRSA, ID consult required); reviews PMC6061069, PMC7047948, PMC11105116 (≥ 14 days for uncomplicated low-risk SAB; follow-up cultures and echo for risk factors); epocrates summary of 2026 IDSA/ESCMID consensus (≥ 2 sets follow-up BC at 48 h, then every 24–48 h until clearance — unverified primary). Doses, TOE criteria, VIRSTA, complicated duration, SABATO/ARREST, mortality recalled, marked. Calculator: sabcalc. */
registerPage({
id: "staphylococcus-aureus-bacteraemia",
title: "Staphylococcus aureus bacteraemia (SAB)",
subtitle: "One positive blood culture for S. aureus is never a contaminant: always treat. 30-day mortality is 15–30%. It often comes from an IV cannula or central line, skin and soft tissue, bone or joint, endocarditis, injecting drug use, or haemodialysis access. Management bundle (associated with lower mortality): Infectious diseases consultation; Repeat blood cultures at 48 hours and every 24–48 hours until negative; Echocardiography in all patients: TTE, then TOE if high risk (prosthetic valve or device, persistent bacteraemia, injecting drug use, community acquisition without a focus, embolic signs, VIRSTA score ≥ 3); Source control: remove the cannula or line, drain abscesses; Early appropriate IV therapy; Antibiotics: MSSA: flucloxacillin or cloxacillin 2 g IV 4–6-hourly, or cefazolin 2 g IV 8-hourly (equivalent and better tolerated). Beta-lactams are superior to vancomycin for MSSA; switch from empirical vancomycin once susceptibility is known; MRSA: vancomycin (AUC-guided) or daptomycin; Duration: Uncomplicated (all criteria): IV ≥ 14 days from the first negative culture. Criteria are a removed source, negative cultures within 72 hours, fever settling within 72 hours, no prosthetic material, and no endocarditis or metastatic infection; Complicated (endocarditis, osteomyelitis, spondylodiscitis, deep abscess, persistent bacteraemia): 4–6 weeks; Early oral step-down (e.g. SABATO trial) in selected low-risk uncomplicated cases after 5–7 days IV, under ID guidance: linezolid, high-dose co-trimoxazole, or levofloxacin plus rifampicin as susceptibility allows; Look for metastatic foci: spine (back pain, then MRI), joints, eyes, lungs (septic emboli). Avoid adding rifampicin routinely (ARREST trial: no benefit).",
age: "Adults", specs: ["id","medicine"],
keywords: ["Staphylococcus aureus bacteraemia","SAB bundle","S aureus blood culture never contaminant","MSSA flucloxacillin cefazolin","MRSA vancomycin daptomycin","repeat blood cultures 48 h","echocardiography TOE SAB","uncomplicated SAB 14 days","complicated SAB 4-6 weeks","cannula removal","oral step-down SABATO","ARREST rifampicin"],
related: ["blood-culture-interpretation","sepsis-adult","endocarditis-adult","spondylodiscitis","bonejoint-adult","septic-arthritis-adult","iv-cannula-phlebitis","central-venous-catheter","amr-stewardship","substance-use-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">S. aureus in blood is never a contaminant: ID consult, repeat cultures at 48 h until negative, echo for all (TOE if high risk), remove the source; MSSA → flucloxacillin/cefazolin (not vancomycin); MRSA → vancomycin/daptomycin; ≥ 14 days if uncomplicated, 4–6 weeks if complicated.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Never</h4><p>A contaminant.</p></div>
<div><h4>Bundle</h4><p>ID, cultures, echo.</p></div>
<div><h4>Source</h4><p>Remove line.</p></div>
<div><h4>MSSA</h4><p>Fluclox/cefazolin.</p></div>
<div><h4>Simple</h4><p>≥ 14 days IV.</p></div>
<div><h4>Complicated</h4><p>4–6 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cloxacillin and cefazolin are available at referral hospitals; echocardiography (TTE) is available at JDWNRH and regional hospitals — TOE may need referral; remove peripheral cannulas promptly and audit cannula care ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A high-mortality infection that rewards a structured bundle ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Virulent organism seeding valves, bones, joints and devices.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Oral step-down and TOE criteria.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, rigors, cannula site inflammation, back pain, murmurs, emboli.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Contaminant (coagulase-negative staphylococci, not S. aureus), other bacteraemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat blood cultures, echo (TTE ± TOE).</li><li>MRI spine if back pain; imaging for abscesses.</li></ul>
` },

{ id: "staging", title: "SAB tool", html: `
<p>Tick features: the tool classifies and suggests duration.</p>
<div class="calc" data-calc="sabcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Bundle, source control.${r(1,2)}</li><li>Beta-lactam for MSSA; duration by complexity.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cloxacillin")}; ${dr("cefazolin")}; ${dr("vancomycin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Haemodialysis: cefazolin post-dialysis, line management.</li><li>PWID: TOE, harm reduction.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Positive cultures day 5", "Persistent — TOE, search for focus, complicated course"],["Penicillin allergy (non-severe)", "Cefazolin"],["Back pain day 7", "MRI spine — spondylodiscitis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endocarditis, spondylodiscitis, septic arthritis, abscesses, relapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review after completion for relapse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("S. aureus in blood", [F.s("ID consult, repeat cultures, echo, remove source"), F.a, F.d("Uncomplicated criteria met?"), F.b([["Yes", F.e("≥ 14 days IV from negative culture")], ["No", F.e("4–6 weeks, TOE, imaging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it a contaminant", "Death", "Always treat"],["Vancomycin for MSSA", "Higher failure", "Switch to beta-lactam"],["Leaving the cannula in", "Persistence", "Remove"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Contaminant?", "Never for S. aureus.")}
${qa("Intern/MO", "MSSA drug?", "Flucloxacillin or cefazolin.")}
${qa("Specialist", "Uncomplicated duration?", "≥ 14 days from first negative culture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SAPG Scotland. Adult SAB quality indicators (2023) (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/iomoq4rr/202302sapg_adults_sab_qualityindicators.pdf" target="_blank" rel="noopener">Right Decisions</a></li>
<li id="ref-2">CMAJ. Management of S. aureus bacteraemia in adults (via search summary). <a href="https://www.cmaj.ca/custom-print/133539" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-3">UNC. Staphylococcus bacteraemia guideline (via search summary). <a href="https://www.med.unc.edu/casp/wp-content/uploads/sites/563/2023/05/Staph-Bacteremia-Guideline-public.pdf" target="_blank" rel="noopener">UNC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Repeat cultures, echo, beta-lactam, 14 days", "<span class='warn'>Search summary</span>", "SAPG/CMAJ/UNC"],["Doses, TOE criteria, oral step-down", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sabcalc"]], "qc")}
` }
]
});
