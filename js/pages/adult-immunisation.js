/* Adult immunisation — NEW (batch N-204, 22 Dec 2026). Related: immunisation-schedule, influenza, tetanus-adult, hepatitis-adult, herpes-zoster-ophthalmicus, older-people-health, hiv-adult, travel-medicine, rabies-adult, frailty. Sources (search summaries): CDC Adult Immunization Schedule by age and by medical condition (2025/2026; combined schedule PDF; easy-read; adult schedule vaccines page; prior-year archives 2019–2022); Washington DOH 2026 adult schedule; AAFP reprint; Indiana Appendix K: Td/Tdap every 10 years for all adults, Tdap each pregnancy; annual influenza all ages; pneumococcal PCV15, PCV20, PCV21, PPSV23 by age/risk; hepatitis B universal through 59 years then risk-based; RZV 2 doses (immunocompromised ≥ 19). WHO position papers (tetanus 6 doses, influenza priority groups, hepatitis B), RZV ≥ 50, pneumococcal age 50 (2024 ACIP) vs 65 elsewhere, RSV older adults/pregnancy, HPV to 26/45, MMR/varicella, live vaccine contraindications, Bhutan programme recalled, marked. Calculator: adultvax. */
registerPage({
id: "adult-immunisation",
title: "Adult immunisation",
subtitle: "Adult vaccination is underused but prevents substantial illness and death, especially in older people, pregnancy, chronic disease and immunosuppression. Core adult vaccines (CDC 2025/2026 schedule, WHO position papers): tetanus–diphtheria (Td/Tdap) boosters (every 10 years in the US schedule; WHO counts 6 lifetime doses as protective) plus wound management; annual influenza vaccine for older adults, pregnant women, chronic disease and health workers; pneumococcal conjugate vaccine (PCV20 or PCV21, or PCV15 then PPSV23) for adults aged 50–65 or older, or with risk conditions; recombinant zoster vaccine, 2 doses, for adults aged 50 or older and for immunocompromised adults aged 19 or older; hepatitis B for unvaccinated adults (universal to 59 in the US, risk-based elsewhere); HPV up to 26 (shared decision to 45); Tdap, influenza and RSV in pregnancy; RSV for older adults (75 or older, or 60–74 at risk); MMR and varicella for non-immune adults; and COVID-19 per current advice. Live vaccines (MMR, varicella, yellow fever, live zoster) are contraindicated in pregnancy and significant immunosuppression. Check and record vaccination at every opportunity.",
age: "Adults", specs: ["ph","medicine","id"],
keywords: ["adult immunisation","adult vaccination schedule","tetanus booster","Tdap pregnancy","influenza vaccine adults","pneumococcal vaccine PCV20","zoster recombinant vaccine","hepatitis B vaccine adults","HPV vaccine adults","RSV vaccine older adults","live vaccine contraindications","vaccination immunocompromised"],
related: ["immunisation-schedule","influenza","tetanus-adult","hepatitis-adult","herpes-zoster-ophthalmicus","older-people-health","hiv-adult","travel-medicine","rabies-adult","frailty"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Td/Tdap every 10 years and Tdap each pregnancy; annual influenza;${r(1)} pneumococcal (PCV15/20/21, PPSV23) by age and risk;${r(2)} hepatitis B universal to 59 (US); RZV 2 doses for immunocompromised adults.${r(2,3)}</p>
<div class="glance">
<div><h4>Everyone</h4><p>Td, flu.</p></div>
<div><h4>≥ 50</h4><p>Zoster (RZV).</p></div>
<div><h4>≥ 50–65</h4><p>Pneumococcal.</p></div>
<div><h4>Pregnancy</h4><p>Tdap, flu, RSV.</p></div>
<div><h4>Risk</h4><p>Hep B, PCV.</p></div>
<div><h4>Live</h4><p>Not in pregnancy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's national programme provides Td in pregnancy, seasonal influenza for priority groups and hepatitis B for health workers; pneumococcal and zoster vaccines for adults are limited ${LB.loc()}. Use every hospital contact to check tetanus and influenza status ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Influenza and pneumococcal disease cause most vaccine-preventable adult deaths ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immunosenescence lowers responses in older adults; conjugate and adjuvanted vaccines improve immunogenicity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pneumococcal starting age (50 vs 65); Td booster interval (10 years vs completed series).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable; record vaccination history and contraindications.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Adverse events: local reactions, fever, rare anaphylaxis, GBS (influenza/RSV, very rare).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serology selectively (hepatitis B anti-HBs in health workers, varicella IgG).</li></ul>
` },

{ id: "staging", title: "Vaccine tool", html: `
<p>Enter age and tick conditions: the tool lists due vaccines.</p>
<div class="calc" data-calc="adultvax"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Review history; catch-up primary series where missing.</li><li>Give inactivated vaccines in pregnancy and immunosuppression; avoid live.</li><li>Co-administer at separate sites.</li><li>Record and report adverse events.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")} (anaphylaxis kit); vaccines (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Asplenia: pneumococcal, meningococcal, Hib, flu.</li><li>CKD/dialysis: hepatitis B (higher dose).</li><li>Health workers: hepatitis B, flu, MMR, varicella.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dirty wound, last Td 12 years ago", "Td booster ± TIG"],["Pregnant at 28 weeks", "Tdap, flu"],["On high-dose steroids, wants MMR", "Defer live vaccine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Vaccine-preventable disease when missed; rare adverse events.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual flu; recall for multi-dose series.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult health contact", [F.s("Check vaccination record"), F.a, F.d("Pregnant / immunosuppressed?"), F.b([["Yes", F.e("Inactivated only")], ["No", F.e("Age/risk schedule")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing Tdap in pregnancy", "Infant pertussis", "Each pregnancy"],["Live vaccine in immunosuppressed", "Disseminated infection", "Check"],["Missed opportunities", "Preventable disease", "Check every visit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vaccine every pregnancy?", "Tdap.")}
${qa("Intern/MO", "Zoster vaccine type and age?", "Recombinant, 2 doses, ≥ 50.")}
${qa("Specialist", "Contraindicated in pregnancy?", "Live vaccines (MMR, varicella).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Adult immunization schedule (easy-read) (via search summary). <a href="https://www.cdc.gov/vaccines/schedules/easy-to-read/adult-easyread-compliant.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">CDC. Adult immunization schedule by age (via search summary). <a href="https://www.cdc.gov/vaccines/schedules/hcp/imz/adult.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">CDC. Adult schedule by medical condition (via search summary). <a href="https://www.CDC.gov/vaccines/schedules/hcp/imz/adult-conditions-compliant.html" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Td/Tdap, flu, pneumococcal options, hep B to 59, RZV", "<span class='warn'>Search summary</span>", "CDC"],["WHO positions, RSV, ages", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "adultvax"]], "qc")}
` }
]
});
