/* Candida auris (Candidozyma auris) — NEW (batch N-334, 22 Dec 2026). Related: invasive-candidiasis, isolation-precautions, amr-stewardship, central-line-infection, sepsis-adult, outbreak-notifiable, central-venous-catheter, urinary-catheter-care, icu-acquired-weakness, oral-candidiasis. Sources (search summaries): CDC Clinical Overview of C. auris (colonisation persists; same IPC for colonised and infected; shedding to bedrails, equipment; screening skin swabs; misidentification by biochemical methods — need MALDI-TOF/sequencing; any body site significant; report to public health); CDC Clinical Treatment (echinocandin first line; echinocandin- and pan-resistance increasing; susceptibility testing); UKHSA Candidozyma auris guidance (contact precautions); PMC11307313. Risk factors, mortality, disinfectant choice, not treating colonisation recalled, marked. Calculator: caurcalc. */
registerPage({
id: "candida-auris",
title: "Candida auris (Candidozyma auris)",
subtitle: "An emerging, often multidrug-resistant yeast that colonises skin and spreads in healthcare settings (via search summary). CDC/UKHSA guidance (via search summary): Identification needs MALDI-TOF or sequencing (misidentified by biochemical methods); Isolates from any site matter; report to public health; Screen with skin swabs (axilla/groin); Same infection control for colonisation and infection, continued for all stays because colonisation persists; contact precautions; environmental contamination; Echinocandins are first line, with rising echinocandin and pan-resistance; susceptibility testing needed; Recalled: Risks: ICU, central lines, ventilation, recent broad-spectrum antibiotics, nursing homes, overseas hospitalisation; Candidaemia mortality 30–60%; Disinfect with sporicidal or chlorine agents (quaternary ammonium is less effective); Do not treat colonisation;",
age: "Hospitalised and ICU patients; nursing home residents", specs: ["id","medicine"],
keywords: ["Candida auris","Candidozyma auris","multidrug resistant yeast","healthcare outbreak fungus","axilla groin screening swab","MALDI-TOF identification","echinocandin first line","contact precautions colonisation","environmental cleaning chlorine","candidaemia ICU","antifungal susceptibility testing","notifiable organism"],
related: ["invasive-candidiasis","isolation-precautions","amr-stewardship","central-line-infection","sepsis-adult","outbreak-notifiable","central-venous-catheter","urinary-catheter-care","icu-acquired-weakness","oral-candidiasis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A yeast isolated from blood, urine, wound or a screening swab in an ICU or long-stay patient may be Candida auris — confirm identification with MALDI-TOF or sequencing, place the patient in contact precautions (single room) for the whole stay, notify infection control and public health, screen contacts (axilla/groin), clean with chlorine-based agents, and treat invasive infection with an echinocandin guided by susceptibility testing (not colonisation alone).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Spread</h4><p>Hospitals.</p></div>
<div><h4>ID</h4><p>MALDI-TOF.</p></div>
<div><h4>Screen</h4><p>Axilla/groin.</p></div>
<div><h4>IPC</h4><p>Contact, single room.</p></div>
<div><h4>Treat</h4><p>Echinocandin.</p></div>
<div><h4>Colonised</h4><p>No antifungal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, yeast identification to species level may need the national reference laboratory; patients returning from hospitals abroad should be screened per infection control policy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>First reported 2009; now on all continents (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Skin colonisation, biofilm, persistence on surfaces; efflux and target mutations drive resistance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration of isolation and decolonisation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Candidaemia (sepsis), line infection, wound, ear, UTI; colonisation asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other Candida species, bacterial sepsis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cultures, MALDI-TOF/sequencing, antifungal susceptibility, screening swabs, echo/eye exam in candidaemia.</li></ul>
` },

{ id: "staging", title: "C. auris tool", html: `
<p>Enter details: the tool suggests actions.</p>
<div class="calc" data-calc="caurcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IPC bundle; echinocandin for invasive disease.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Echinocandin (micafungin/caspofungin, specialist); avoid ${dr("fluconazole")} empirically (usually resistant).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: amphotericin B deoxycholate considered.</li><li>Lines: remove infected catheter.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Yeast in blood, ICU", "Echinocandin; species ID"],["C. auris in urine, no symptoms", "Colonisation — IPC, no antifungal"],["Two cases on ward", "Outbreak response"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, outbreaks, pan-resistance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Flag record; precautions on readmission.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("C. auris isolated", [F.s("Contact precautions; notify IPC"), F.a, F.d("Invasive infection?"), F.b([["Yes", F.e("Echinocandin; source control")], ["No", F.e("Colonisation: IPC only")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reported as C. haemulonii", "Missed spread", "MALDI-TOF"],["Treating colonisation", "Resistance", "IPC only"],["Ordinary disinfectant", "Persistence", "Chlorine agents"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why important?", "Resistant and spreads in hospitals.")}
${qa("Intern/MO", "Screening sites?", "Axilla and groin.")}
${qa("Specialist", "First-line drug?", "Echinocandin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC clinical overview of C. auris (via search summary). <a href="https://www.cdc.gov/candida-auris/hcp/clinical-overview/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">CDC treatment of C. auris (via search summary). <a href="https://www.cdc.gov/Candida-auris/hcp/clinical-care/" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">UKHSA C. auris guidance (via search summary). <a href="https://www.gov.uk/government/publications/candida-auris-laboratory-investigation-management-and-infection-prevention-and-control/summary-of-recommendations" target="_blank" rel="noopener">GOV.UK</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ID, IPC, treatment", "<span class='warn'>Search summary</span>", "CDC/UKHSA"],["Risk, disinfectant", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "caurcalc"]], "qc")}
` }
]
});
