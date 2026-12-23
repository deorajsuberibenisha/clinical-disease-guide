/* Dysuria (painful urination): approach — NEW (batch N-244, 22 Dec 2026). Related: uti-adult, prostatitis, sti-adult, vaginal-discharge-approach, interstitial-cystitis, bladder-kidney-cancer, urinalysis-interpretation, epididymo-orchitis, asymptomatic-bacteriuria, haematuria-adult. Sources: no search run for this topic this batch — content recalled from NICE NG109 (lower UTI, 2018), NICE/UKHSA diagnostic guidance for UTI (dysuria, nocturia, cloudy urine; dipstick), NICE NG111/NG112 (pyelonephritis, recurrent UTI), EAU urological infections guideline 2024, marked. Calculator: dysuriacalc. */
registerPage({
id: "dysuria-approach",
title: "Dysuria (painful urination): approach",
subtitle: "Dysuria is one of the commonest primary care complaints. Women: Cystitis (UTI): dysuria plus frequency, urgency, suprapubic pain, without vaginal discharge. Two or more of dysuria, nocturia and cloudy urine make UTI likely (NICE/PHE). Dipstick: nitrite positive, or leucocytes plus blood, supports UTI. In women under 65 with typical symptoms, dipstick adds little: treat. Nitrofurantoin for 3 days (avoid if eGFR under 45), or fosfomycin or pivmecillinam; Vaginal discharge or itch suggests vaginitis (candida, BV, trichomonas); Urethritis from an STI (chlamydia, gonorrhoea, herpes): new partner, discharge, sterile pyuria; Atrophic urethritis after menopause; irritants (soaps); Interstitial cystitis or bladder pain syndrome (chronic pain, negative cultures); Men: a UTI in a man is always \"complicated\". Send urine culture and treat for 7 days (nitrofurantoin or trimethoprim). Also consider prostatitis (perineal pain, fever, tender prostate: quinolone for 2–4 weeks), urethritis or STI (men under 35), epididymo-orchitis, and BPH with incomplete emptying. Upper tract or systemic: fever, loin pain, rigors, vomiting suggest pyelonephritis (culture, antibiotics for 7–14 days, admit if unwell). Sepsis. Red flags: Visible haematuria without infection, or persistent non-visible haematuria after treatment, especially age 45 or over: bladder cancer pathway; Sterile pyuria: TB (South Asia), STI, stones, interstitial nephritis; Recurrent UTI (2 or more in 6 months, or 3 or more in a year): culture, consider imaging, prophylaxis, vaginal oestrogen if postmenopausal; Pregnancy: always culture and treat, including asymptomatic bacteriuria; Catheter-associated infection;",
age: "Adults", specs: ["uro","medicine","id"],
keywords: ["dysuria","painful urination","cystitis women treatment","nitrofurantoin 3 days","UTI men 7 days","urine dipstick nitrite leucocytes","urethritis STI","prostatitis","pyelonephritis","sterile pyuria TB","recurrent UTI prophylaxis","haematuria after UTI"],
related: ["uti-adult","sti-adult","vaginal-discharge-approach","interstitial-cystitis","bladder-kidney-cancer","urinalysis-interpretation","asymptomatic-bacteriuria","haematuria-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Woman with dysuria + frequency and no discharge → cystitis: treat (nitrofurantoin 3 days); discharge or itch → vaginitis/STI; man → always culture and treat 7 days, think prostatitis and STI; fever or loin pain → pyelonephritis; haematuria persisting after treatment or sterile pyuria → investigate (cancer, TB).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Woman, no discharge</h4><p>Cystitis.</p></div>
<div><h4>Discharge</h4><p>Vaginitis/STI.</p></div>
<div><h4>Man</h4><p>Culture, 7 days.</p></div>
<div><h4>Fever, loin</h4><p>Pyelonephritis.</p></div>
<div><h4>Sterile pyuria</h4><p>TB, STI.</p></div>
<div><h4>Haematuria</h4><p>Recheck.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Urine culture is available at regional laboratories; follow the national antibiotic guideline (nitrofurantoin availability varies); consider genitourinary TB with sterile pyuria ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>History separates cystitis from vaginitis and STI ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Urothelial inflammation from infection, irritation or atrophy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dipstick use in young women; treatment duration.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Frequency, urgency, discharge, fever, loin pain, haematuria.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cystitis, pyelonephritis, vaginitis, urethritis/STI, prostatitis, atrophy, interstitial cystitis, stones, cancer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dipstick, MSU culture.</li><li>STI NAAT, imaging if recurrent or upper tract.</li></ul>
` },

{ id: "staging", title: "Dysuria tool", html: `
<p>Tick features: the tool suggests diagnosis and treatment.</p>
<div class="calc" data-calc="dysuriacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotics per guideline.${r(1,2)}</li><li>Investigate red flags.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("nitrofurantoin")}; ${dr("ceftriaxone")}; ${dr("ciprofloxacin")}; ${dr("doxycycline")}; ${dr("azithromycin")}; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: culture, treat, avoid nitrofurantoin at term.</li><li>Older adults: do not dipstick over 65 — clinical diagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man 60, dysuria, fever, tender prostate", "Acute prostatitis — quinolone 2–4 weeks"],["Woman, dysuria + discharge, new partner", "NAAT — treat STI"],["Sterile pyuria, weight loss", "Early morning urine for TB"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pyelonephritis, sepsis, resistance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recheck urine for haematuria after treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dysuria", [F.s("Fever, loin pain?"), F.a, F.d("Upper tract?"), F.b([["Yes", F.e("Pyelonephritis: culture, treat")], ["No", F.e("Cystitis vs vaginitis/STI vs prostatitis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating discharge as UTI", "Missed STI", "Ask about discharge"],["3-day course in men", "Relapse", "7 days"],["Ignoring persistent haematuria", "Missed cancer", "Repeat urine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line uncomplicated cystitis?", "Nitrofurantoin 3 days.")}
${qa("Intern/MO", "UTI in men?", "Culture; 7 days.")}
${qa("Specialist", "Sterile pyuria causes?", "TB, STI, stones, interstitial nephritis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG109. Urinary tract infection (lower): antimicrobial prescribing (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng109" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">UKHSA. Diagnosis of urinary tract infections (recalled). <a href="https://www.gov.uk/government/publications/urinary-tract-infection-diagnosis" target="_blank" rel="noopener">UKHSA</a></li>
<li id="ref-3">EAU guidelines on urological infections (recalled). <a href="https://uroweb.org/guidelines/urological-infections" target="_blank" rel="noopener">EAU</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, antibiotics, red flags", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dysuriacalc"]], "qc")}
` }
]
});
