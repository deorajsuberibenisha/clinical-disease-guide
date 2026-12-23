/* Health-care waste management — NEW (batch N-224, 22 Dec 2026). Related: occupational-blood-exposure, hiv-pep-prep, instrument-decontamination, climate-change-health, occupational-health, surgical-site-infection, hepatitis-b-pregnancy, medication-safety, mass-casualty-triage, household-air-pollution. Sources (search summaries): WHO Health-care waste fact sheet (fs253; Western Pacific version; archived 2020 copy); WHO Safe health-care waste management policy paper (WHO/SDE/WSH/04.12); WHO WASH health-care waste page; PAHO Safe management of wastes from health-care activities summary; WHO HCWM rapid assessment tool; WHO overview of technologies for treatment of infectious and sharp waste; WHO AFRO HCWM posters; NRIC; UNDRR hazard profiles; WHO India medical waste: ~85% general non-hazardous; poor segregation in low-income countries inflates hazardous quantity; key principles reduction, separation, treatment; older policy paper infectious 15–25%, sharps ~1%; inadequate incineration releases pollutants and ash. Colour coding, treatment temperatures, staff protection, green measures recalled, marked. Calculator: hcwcalc. */
registerPage({
id: "healthcare-waste-management",
title: "Health-care waste management",
subtitle: "About 85% of health-care waste is general, non-hazardous waste (WHO). The remaining 15% is hazardous: infectious, sharps (about 1%), pathological, pharmaceutical (including cytotoxic), chemical and radioactive. In low-income settings poor segregation means far more waste is treated as hazardous. Risks: needlestick injuries and transmission of HBV, HCV and HIV to health workers, waste handlers and scavengers; reuse of syringes; and environmental pollution (dioxins and furans from low-temperature incineration, mercury). WHO principles: reduce unnecessary waste, segregate at the point of generation, and treat to reduce risk. Colour coding (typical WHO/national): black for general; yellow for infectious and pathological; puncture-proof, labelled sharps containers (yellow or red), filled to only three-quarters and never recapped by hand; brown or other designated colours for chemical and pharmaceutical waste; cytotoxic waste separately labelled. Follow the national (Bhutan) scheme; Storage: secure and time-limited; Transport: dedicated trolleys and routes; Treatment: autoclaving or microwave for infectious waste, preferred to low-temperature incineration; high-temperature incineration (> 850–1100 °C) with emission control for pathological and some pharmaceutical waste; encapsulation for sharps where no treatment is available; return of expired drugs; deep burial of anatomical waste where permitted; Staff protection: HBV vaccination, gloves and boots, post-exposure prophylaxis protocols, training, and injury recording. Monitoring with the WHO rapid assessment tool. Green measures: avoid unnecessary single-use items and over-segregation into infectious bins, recycle general waste, and choose mercury-free devices.",
age: "Not applicable (health system)", specs: ["ph"],
keywords: ["health-care waste","medical waste management","biomedical waste","sharps disposal","waste segregation colour coding","infectious waste","autoclave waste","incineration","pharmaceutical waste","needlestick prevention","WHO health-care waste","mercury-free"],
related: ["occupational-blood-exposure","hiv-pep-prep","instrument-decontamination","climate-change-health","occupational-health","surgical-site-infection","hepatitis-b-pregnancy","medication-safety","mass-casualty-triage","household-air-pollution"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">85% of health-care waste is general — segregate at source (black general, yellow infectious, sharps containers ¾ full), prefer autoclaving over low-temperature burning, and protect staff (HBV vaccine, PEP).${r(1,2,3)}</p>
<div class="glance">
<div><h4>General</h4><p>~85%.</p></div>
<div><h4>Segregate</h4><p>At source.</p></div>
<div><h4>Sharps</h4><p>Box, ¾ full.</p></div>
<div><h4>Treat</h4><p>Autoclave.</p></div>
<div><h4>Avoid</h4><p>Open burning.</p></div>
<div><h4>Staff</h4><p>HBV vaccine, PEP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Follow the Ministry of Health's national health-care waste management guidelines and colour scheme; remote BHUs often rely on pits and small incinerators — ensure sharps pits are fenced and staff handling waste are HBV-vaccinated ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safe waste management protects staff, patients and communities ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bloodborne virus transmission via sharps; toxic emissions.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Colour codes vary by country.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — system topic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Waste audits, rapid assessment tool.</li><li>Injury logs.</li></ul>
` },

{ id: "staging", title: "Waste tool", html: `
<p>Select an item: the tool gives the stream and treatment.</p>
<div class="calc" data-calc="hcwcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Segregate, contain, label.${r(2)}</li><li>Treat appropriately.${r(3)}</li><li>Train and protect staff.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Expired/unused medicines → pharmaceutical waste stream; cytotoxics separately.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Waste handlers: PPE, vaccination.</li><li>Community scavengers: secure storage.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Overfilled sharps box", "Seal at ¾, replace"],["Needlestick in cleaner", "PEP protocol"],["Mass vaccination campaign", "Plan safety boxes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>BBV infection, pollution, syringe reuse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular audits, training refreshers.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Waste item", [F.s("Is it sharp?"), F.a, F.d("Contaminated with blood/body fluids?"), F.b([["Yes", F.e("Infectious stream")], ["No", F.e("General waste")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Recapping needles", "Injury", "Never recap"],["Everything in yellow bags", "Costly, polluting", "Segregate"],["Open burning", "Dioxins", "Autoclave/proper incinerator"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Proportion non-hazardous?", "About 85%.")}
${qa("Intern/MO", "Sharps box fill limit?", "Three-quarters.")}
${qa("Specialist", "Why avoid low-temperature incineration?", "Dioxin/furan emissions.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Health-care waste fact sheet (via search summary). <a href="https://www.who.int/westernpacific/newsroom/fact-sheets/detail/health-care-waste" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Safe health-care waste management policy paper (via search summary). <a href="https://www.who.int/publications-detail-redirect/WHO-SDE-WSH-4.12" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">WHO. Overview of technologies for treatment of infectious and sharp waste (via search summary). <a href="https://www.who.int/publications/i/item/9789241516228" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["85% general, principles, incineration risks", "<span class='warn'>Search summary</span>", "WHO"],["Colour codes, temperatures, staff protection", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hcwcalc"]], "qc")}
` }
]
});
