/* Candidaemia and invasive candidiasis — NEW (batch N-141, 22 Dec 2026). Related: sepsis-adult, central-line-infection, febrile-neutropenia, endophthalmitis, amr-stewardship, neosepsis-child, oral-candidiasis, vulvovaginal-candidiasis. Sources (search summaries): Pappas PG et al. Clinical practice guideline for the management of candidiasis: 2016 update by IDSA. Clin Infect Dis 2016;62(4):e1–50 — echinocandin initial; fluconazole alternative in non-critical, low resistance risk; step-down within 5–7 days if stable, susceptible, cultures negative; remove CVC early if presumed source; ≥ 14 days from first negative culture (PMC9757685 analysis); UCSF Hospital Handbook — dilated eye exam within 1 week. Marked: doses, Candida auris notes, Bhutan availability. Calculator: candplan. */
registerPage({
id: "invasive-candidiasis",
title: "Candidaemia and invasive candidiasis",
subtitle: "Candida in a blood culture is never a contaminant. Start an echinocandin (or fluconazole in stable patients unlikely to have resistant Candida), remove the central line where possible, examine the eyes, repeat cultures and treat for at least 14 days after the first negative culture.",
age: "Adults", specs: ["id","medicine","picu"],
keywords: ["candidaemia","invasive candidiasis","Candida bloodstream infection","Candida auris","echinocandin","fungal sepsis"],
related:["sepsis-adult","central-line-infection","febrile-neutropenia","endophthalmitis","amr-stewardship","neosepsis-child","oral-candidiasis","vulvovaginal-candidiasis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Echinocandin first; fluconazole is acceptable in selected non-critically ill patients.${r(1)} Step down to fluconazole (usually 5–7 days) when stable, susceptible and cultures negative; treat ≥ 14 days from the first negative culture.${r(1,2)}</p>
<div class="glance">
<div><h4>Never</h4><p>A contaminant.</p></div>
<div><h4>Echinocandin</h4><p>First.</p></div>
<div><h4>Line out</h4><p>If source.</p></div>
<div><h4>Eyes</h4><p>Within 1 week.</p></div>
<div><h4>Repeat</h4><p>Cultures daily/alt.</p></div>
<div><h4>14 days</h4><p>After clearance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Fluconazole and amphotericin B are the antifungals usually available in Bhutan; echinocandins may need special procurement ${LB.loc()}. Blood culture with yeast identification is done at the national referral hospital; species and susceptibility may need sending abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk factors", html: `
${tbl(["Factor", "Note"], [["Central venous catheter, TPN", "Main"],["Broad-spectrum antibiotics", "Common"],["ICU, abdominal surgery, pancreatitis", "Gut translocation"],["Neutropenia, chemotherapy, transplant", "Immunosuppression"],["Preterm neonates", "NICU"],["Dialysis, diabetes, steroids", "Others"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Candida colonises skin and gut, enters via lines or gut wall, and seeds eyes, heart valves, liver/spleen and bone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The dilated eye exam timing ("within 1 week") is from a hospital handbook summary;${r(3)} some experts delay in neutropenia until counts recover ${LB.exp()}. Candida auris is multidrug-resistant and needs infection control ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Fever or sepsis not responding to antibiotics in a high-risk patient.</li><li>Endophthalmitis (floaters, visual loss), skin nodules, hepatosplenic lesions after neutropenia recovery.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Line in place, fever", "Bacterial CLABSI, candidaemia"],["Neutropenic fever persisting", "Mould, Candida"],["New murmur", "Candida endocarditis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood cultures ×2 (before antifungal); repeat every 1–2 days until negative ${LB.exp()}.</li><li>Species identification and susceptibility.</li><li>Dilated fundoscopy.${r(3)}</li><li>Echo if persistent candidaemia or endocarditis risk.</li></ul>
` },

{ id: "staging", title: "Plan tool", html: `
<p>Enter patient features: the tool gives the antifungal pathway and duration (IDSA 2016).</p>
<div class="calc" data-calc="candplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Start antifungal immediately.</li><li>Remove CVC as early as possible if presumed source and safe.${r(1)}</li><li>Step-down to fluconazole when stable, susceptible, cultures negative.${r(1)}</li><li>Duration ≥ 14 days after first negative culture and symptom resolution (uncomplicated).${r(2)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("fluconazole")} 800 mg (12 mg/kg) load then 400 mg (6 mg/kg) daily ${LB.exp()}; amphotericin B (liposomal 3–5 mg/kg) if echinocandin unavailable ${LB.exp()}; caspofungin 70 mg then 50 mg daily ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: amphotericin B deoxycholate or fluconazole; LP and eye exam ${LB.exp()}.</li><li>Neutropenia: echinocandin or liposomal amphotericin; line removal individualised.</li><li>Pregnancy: avoid fluconazole high dose in first trimester ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ICU patient on TPN, Candida albicans in blood", "Echinocandin/fluconazole, remove line, eye exam"],["Persistent positive cultures day 5", "Echo, look for abscess/thrombus"],["Candida in urine of catheterised patient, well", "Usually colonisation — change catheter, no antifungal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endophthalmitis, endocarditis, osteomyelitis, hepatosplenic candidiasis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Document clearance date; eye exam; complete course.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Candida in blood culture", [F.s("Start antifungal; remove CVC if possible"), F.a, F.e("Repeat cultures; eye exam; species/susceptibility"), F.a, F.d("Stable, susceptible, negative cultures?"), F.b([["Yes", F.e("Step down to fluconazole")], ["No", F.e("Continue; echo; source search")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it a contaminant", "Death", "Always treat"],["Leaving the line", "Persistent fungaemia", "Remove when safe"],["Stopping when afebrile", "Relapse", "14 days from first negative culture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is Candida in blood ever a contaminant?", "No.")}
${qa("Intern/MO", "Duration?", "≥ 14 days after first negative culture (uncomplicated).")}
${qa("Specialist", "When step down?", "Usually 5–7 days: stable, susceptible isolate, negative repeat cultures.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pappas PG et al. Clinical practice guideline for the management of candidiasis: 2016 update by IDSA. Clin Infect Dis 2016;62(4):e1–50 (via search summary). <a href="https://academic.oup.com/cid/article/62/4/e1/2462830" target="_blank" rel="noopener">academic.oup.com</a></li>
<li id="ref-2">Analysis of candidaemia guideline adherence (PMC9757685) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9757685" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UCSF Hospital Handbook. Candidemia (via search summary). <a href="https://hospitalhandbook.ucsf.edu/node/761" target="_blank" rel="noopener">ucsf.edu</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["IDSA 2016", "<span class='warn'>Search summary</span>", "Therapy, line, duration"],["Doses", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "candplan"]], "qc")}
` }
]
});
