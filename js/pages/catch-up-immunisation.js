/* Catch-up immunisation for children with missed or unknown vaccination — NEW (batch N-283, 22 Dec 2026). Related: immunisation-schedule, vaccine-hesitancy, aefi, adult-immunisation, hpv-vaccination, measles-child, tetanus-child, polio-afp, travel-medicine, primary-immunodeficiency. Sources: no search run for this topic this batch — content recalled from WHO Table 3: Recommendations for interrupted or delayed routine immunization (WHO position papers summary, updated 2023), Immunization Agenda 2030 (zero-dose children), CDC catch-up immunization schedule for persons aged 4 months–18 years, UK Green Book vaccination of individuals with uncertain or incomplete immunisation status, marked. Calculator: catchupcalc. */
registerPage({
id: "catch-up-immunisation",
title: "Catch-up immunisation for children with missed or unknown vaccination",
subtitle: "Planning vaccines for children who have missed doses, started late, or have unknown or undocumented vaccination history (migrants, refugees, children who missed services during illness, conflict or pandemics). WHO \"Immunization Agenda 2030\" priorities include reaching \"zero-dose\" children. Principles (WHO and national guidance, recalled): Never restart a series: count all documented doses regardless of the time elapsed (\"a dose is a dose\"); Children with no reliable records are considered unvaccinated and started on an age-appropriate schedule (serology for selected antigens in some settings); Give all due vaccines at the same visit (different sites) to minimise missed opportunities. Live vaccines are either given on the same day or separated by at least 4 weeks (e.g. MMR and varicella; BCG is an exception in many programmes); Use minimum intervals between doses (generally 4 weeks between primary doses) and minimum ages (e.g. measles vaccine from 9 months in high-transmission settings, at 12 months elsewhere); Age limits: rotavirus has upper age limits (start by 15 weeks in some schedules, complete by 8 months; WHO allows later start where needed); Hib is generally not needed after 5 years in healthy children; PCV catch-up is limited to under 5 years; pertussis-containing vaccines for older children use the Tdap/Td formulation after 7 years; BCG: give to unvaccinated children up to an age set by national policy where TB is common (test first in older children in some countries); Older children and adolescents: complete the tetanus–diphtheria series (Td), polio (IPV/OPV), MMR (2 doses), hepatitis B (3 doses), HPV (girls 9–14, 1–2 doses), and others per national programme; Record every dose, give a written schedule, and use reminders (SMS, community health workers); Common missed opportunities: minor illness (not a contraindication), false contraindications (prematurity, breastfeeding, antibiotics, mild fever, family history of seizures), and not checking records at every contact.",
age: "Children and adolescents (0–18 years)", specs: ["paeds","ph"],
keywords: ["catch-up immunisation","catch up vaccination schedule","missed vaccines child","unknown vaccination history migrant refugee","zero dose children Immunization Agenda 2030","never restart vaccine series","minimum interval between doses","live vaccines same day or 4 weeks apart","rotavirus upper age limit","Hib PCV not after 5 years","Td after 7 years","missed opportunities for vaccination false contraindications"],
related: ["immunisation-schedule","vaccine-hesitancy","aefi","adult-immunisation","hpv-vaccination","measles-child","tetanus-child","polio-afp","travel-medicine","primary-immunodeficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For a child with missed or unknown vaccines: never restart a series (count every documented dose), treat undocumented as unvaccinated, give all due vaccines at the same visit, respect minimum ages and intervals (≥ 4 weeks; live vaccines same day or 4 weeks apart), observe upper age limits (rotavirus, Hib/PCV ≤ 5 years, switch to Td/Tdap after 7), complete MMR ×2, hepatitis B ×3, polio, Td and HPV, and avoid false contraindications.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rule</h4><p>Never restart.</p></div>
<div><h4>Unknown</h4><p>= Unvaccinated.</p></div>
<div><h4>Visit</h4><p>Give all due.</p></div>
<div><h4>Interval</h4><p>≥ 4 weeks.</p></div>
<div><h4>Limits</h4><p>Rota, Hib, PCV.</p></div>
<div><h4>Avoid</h4><p>False CIs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has high routine coverage, but children of mobile workers, nomadic highlanders and those who moved across the border may miss doses — check the MCH handbook at every contact and use the national catch-up guidance from the Vaccine Preventable Disease Programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Closing immunity gaps ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune memory persists — interrupted series need not restart.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Upper age limits (rotavirus, BCG); serology use.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>N/A — schedule planning.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>N/A.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Records review; serology selectively (e.g. hepatitis B, measles).</li></ul>
` },

{ id: "staging", title: "Catch-up planner", html: `
<p>Enter age and doses received: the tool suggests next steps.</p>
<div class="calc" data-calc="catchupcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Age-appropriate accelerated schedule.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vaccines per national programme (DTP-containing, IPV/OPV, MMR, hepatitis B, Hib, PCV, rotavirus, BCG, HPV, Td).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Refugees/migrants: assume unvaccinated if no records.</li><li>Immunocompromised: specialist schedule; avoid live vaccines.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-year-old, 1 DTP dose at 2 months, nothing since", "Continue series — give remaining doses, no restart"],["8-year-old refugee, no records", "Td, IPV, MMR, hepatitis B series"],["Mild cold at vaccination visit", "Vaccinate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Vaccine-preventable diseases if gaps persist.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Written schedule, reminders.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with incomplete vaccines", [F.s("Count documented doses"), F.a, F.d("Records available?"), F.b([["Yes", F.e("Continue series, give all due today")], ["No", F.e("Treat as unvaccinated, age-appropriate schedule")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Restarting series", "Extra injections, delay", "A dose is a dose"],["Deferring for minor illness", "Missed opportunity", "Vaccinate"],["Rotavirus beyond age limit", "Intussusception risk", "Check age"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Restart an interrupted series?", "No.")}
${qa("Intern/MO", "Two live vaccines?", "Same day or ≥ 4 weeks apart.")}
${qa("Specialist", "Hib for healthy 6-year-old?", "Not needed.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Recommendations for interrupted or delayed routine immunization (recalled, not searched). <a href="https://www.who.int/teams/immunization-vaccines-and-biologicals/policies/who-recommendations-for-routine-immunization---summary-tables" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">CDC. Catch-up immunization schedule (recalled). <a href="https://www.cdc.gov/vaccines/hcp/imz-schedules/" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">UKHSA Green Book. Uncertain or incomplete immunisation status (recalled). <a href="https://www.gov.uk/government/publications/vaccination-of-individuals-with-uncertain-or-incomplete-immunisation-status" target="_blank" rel="noopener">UKHSA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Principles, intervals, age limits", "<span class='warn'>Recalled</span>", "Not searched — review against national schedule"],["Calculator", "<span class='pass'>Tested</span>", "catchupcalc"]], "qc")}
` }
]
});
