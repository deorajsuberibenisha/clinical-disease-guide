/* TB infection and TB preventive treatment (TPT) — NEW (batch N-221, 22 Dec 2026). Related: tb-adult, tb-child, hiv-adult, tb-pregnancy, pneumoconiosis-silicosis, iris-hiv-tb, drug-resistant-tb, kidney-transplant-adult, abnormal-lfts, outbreak-notifiable. Sources (search summaries): WHO consolidated guidelines on tuberculosis Module 1: prevention — TB preventive treatment, 2nd edition 2024 (WHO 9789240096196; TB Knowledge Sharing Platform sections 5.1 recommended TPT regimens, 1.4 TPT options, executive summary, Annex 2): 21 recommendations across cascade — identify at-risk populations incl. household contacts, screen and rule out TB disease, test for TB infection, treat and monitor; regimens 6H/9H, 3HP, 3HR, 1HP, 4R regardless of HIV status; new strong recommendation 6Lfx for contacts of MDR/RR-TB; 36-month IPT for PLHIV withdrawn. Global prevalence, progression risk, testing-not-barrier, interactions, monitoring recalled, marked. Calculator: tptcalc. */
registerPage({
id: "latent-tb-infection",
title: "TB infection and TB preventive treatment (TPT)",
subtitle: "TB infection (latent TB) is persistent immune response to Mycobacterium tuberculosis without active disease. About a quarter of the world's population is infected, with a 5–10% lifetime risk of progression, highest in the first 2 years and in immunosuppression. TB preventive treatment (TPT) is a pillar of WHO End TB. Priority groups (WHO 2024, Module 1): People living with HIV; Household contacts of bacteriologically confirmed pulmonary TB, especially children under 5, but all ages; Patients starting anti-TNF therapy, on dialysis, preparing for transplant, or with silicosis; Prisoners, health workers and migrants per national policy; Always rule out active TB first (symptom screen: cough, fever, night sweats, weight loss; CXR where available). Testing for infection (TST or IGRA) is useful but should not be a barrier for PLHIV and child contacts under 5. Regimens: 6H or 9H: daily isoniazid with pyridoxine; 3HP: weekly rifapentine plus isoniazid for 12 doses; 3HR: daily isoniazid plus rifampicin, suitable for children; 1HP: daily rifapentine plus isoniazid for 28 days; 4R: daily rifampicin; Contacts of MDR/RR-TB: 6 months levofloxacin (6Lfx), new in 2024; Rifamycin interactions: dolutegravir needs dose adjustment with rifampicin; avoid rifamycins with some antiretrovirals and hormonal contraception. Monitoring: adherence, hepatotoxicity symptoms, LFTs in high-risk patients (alcohol, liver disease, pregnancy, HIV), and neuropathy (give pyridoxine). Shorter rifamycin regimens have better completion.",
age: "All ages", specs: ["id","resp","ph"],
keywords: ["latent TB","TB infection","TB preventive treatment","TPT","isoniazid preventive therapy","3HP","1HP","3HR","rifapentine","IGRA","tuberculin skin test","household contact TB"],
related: ["tb-adult","tb-child","hiv-adult","tb-pregnancy","pneumoconiosis-silicosis","iris-hiv-tb","drug-resistant-tb","kidney-transplant-adult","abnormal-lfts","outbreak-notifiable"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">WHO 2024: rule out active TB, then TPT for PLHIV, household contacts and other risk groups — 6H/9H, 3HP, 3HR, 1HP or 4R; 6 months levofloxacin for MDR/RR-TB contacts.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>PLHIV, contacts.</p></div>
<div><h4>First</h4><p>Exclude active TB.</p></div>
<div><h4>Short</h4><p>3HP, 3HR, 1HP.</p></div>
<div><h4>Long</h4><p>6H + pyridoxine.</p></div>
<div><h4>MDR contact</h4><p>6Lfx.</p></div>
<div><h4>Watch</h4><p>Liver, interactions.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's National TB Control Programme provides TPT for household contacts and PLHIV — trace contacts of every pulmonary TB case, screen with symptoms ± CXR, and use short rifapentine regimens where supplied ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treating infection prevents future cases ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Contained bacilli in granulomas; reactivation with immune decline.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for testing before TPT.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic by definition.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Active TB (must be excluded), NTM sensitisation, BCG effect on TST.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Symptom screen, CXR.</li><li>TST/IGRA where available; LFT, HIV test.</li></ul>
` },

{ id: "staging", title: "TPT tool", html: `
<p>Enter details: the tool suggests eligibility and regimen.</p>
<div class="calc" data-calc="tptcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rule out disease, choose regimen.${r(2)}</li><li>Adherence support.</li><li>Monitor toxicity.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifapentine")}; ${dr("rifampicin")}; ${dr("levofloxacin")}; ${dr("pyridoxine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: isoniazid preferred; consider deferring in early pregnancy.</li><li>Children: 3HR dispersible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Contact with cough", "Investigate for active TB first"],["PLHIV on dolutegravir", "3HP acceptable (no DTG adjustment) or 6H"],["Contact of MDR-TB", "6 months levofloxacin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hepatotoxicity, neuropathy, hypersensitivity (3HP flu-like), drug interactions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly review; re-screen if symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("At-risk person", [F.s("Symptom screen ± CXR"), F.a, F.d("Active TB possible?"), F.b([["Yes", F.e("Investigate for TB disease")], ["No", F.e("Start TPT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["TPT without excluding TB", "Monotherapy resistance", "Screen"],["No pyridoxine with isoniazid", "Neuropathy", "Add B6"],["Ignoring interactions", "ART failure", "Check"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lifetime progression risk?", "5–10%.")}
${qa("Intern/MO", "3HP regimen?", "Weekly rifapentine + isoniazid, 12 doses.")}
${qa("Specialist", "MDR-TB contact TPT?", "6 months levofloxacin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Module 1: TB preventive treatment, 2nd ed (2024) (via search summary). <a href="https://www.who.int/publications/i/item/9789240096196" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO TB Knowledge Sharing Platform. Recommended TPT regimens (via search summary). <a href="https://tbksp.who.int/en/node/1271" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Regimens, 6Lfx, cascade, IPT withdrawal", "<span class='warn'>Search summary</span>", "WHO 2024"],["Testing policy, interactions, monitoring", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tptcalc"]], "qc")}
` }
]
});
