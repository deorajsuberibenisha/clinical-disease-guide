/* Vaccines in pregnancy (maternal immunisation) — NEW (batch N-265, 22 Dec 2026). Related: antenatal-care, immunisation-schedule, adult-immunisation, pertussis, influenza, covid-19, rsv-adult, tetanus-adult, hepatitis-b-pregnancy, preconception-care. Sources (search summaries): Vaccination in pregnancy review (PubMed 37283471, 2023): influenza and Tdap traditionally recommended; COVID-19 now recommended; inactivated, subunit, toxoid and conjugate vaccines safe; Australian Immunisation Handbook (Tdap 20–32 weeks; RSV Abrysvo from 28 weeks, preferably 28–36 weeks); UNICEF/WHO: RSV vaccine in pregnancy or infant immunisation; MMR (live) not recommended in pregnancy; WHO GACVS pregnancy and lactation safety pages. Tetanus schedule, UK/US Tdap timing, risk-group vaccines, post-MMR interval and breastfeeding advice recalled (WHO position papers), marked. Calculator: pregvaxcalc. */
registerPage({
id: "vaccines-in-pregnancy",
title: "Vaccines in pregnancy (maternal immunisation)",
subtitle: "Vaccinating pregnant women protects the mother and, through transplacental antibodies, the newborn in the first months of life, when infants are too young to be vaccinated. Inactivated, toxoid, subunit and mRNA vaccines are safe in pregnancy. Live vaccines are contraindicated. Recommended in pregnancy (WHO and national schedules; timing varies): Tetanus (Td/TT): prevents maternal and neonatal tetanus. Unimmunised women need 2 doses at least 4 weeks apart (the second at least 2 weeks before delivery), then boosters to complete 5 doses; Influenza (inactivated): any trimester during the season. Pregnant women are at higher risk of severe flu; it also protects infants under 6 months; Pertussis (Tdap/aP-containing): each pregnancy, ideally from about 16–32 weeks (UK from 16 weeks, ideally 20–32; US 27–36 weeks; Australia 20–32 weeks). Prevents severe infant pertussis; COVID-19 (mRNA): recommended per current national guidance; RSV prefusion F vaccine (where available): a single dose around 28–36 weeks (product-specific), or alternatively nirsevimab for the infant; For specific risk: Hepatitis B (non-immune at risk); Hepatitis A; Pneumococcal and meningococcal (asplenia); Rabies post-exposure prophylaxis: never withhold; Japanese encephalitis and typhoid (inactivated): if risk is high; Contraindicated (live): MMR, varicella, BCG, live attenuated influenza, oral typhoid, yellow fever (unless travel is unavoidable and risk is high). Avoid pregnancy for 1 month after MMR or varicella vaccine, but inadvertent vaccination is NOT an indication for termination. Check rubella and varicella immunity pre-conception or antenatally; vaccinate postpartum if non-immune. Breastfeeding: all vaccines are compatible except yellow fever (caution under 6 months) and smallpox.",
age: "Pregnant women", specs: ["obg","ph"],
keywords: ["vaccines in pregnancy","maternal immunisation","tetanus toxoid pregnancy schedule","influenza vaccine pregnancy","pertussis vaccine pregnancy Tdap timing","RSV vaccine pregnancy","COVID vaccine pregnancy","live vaccines contraindicated pregnancy","MMR inadvertent pregnancy","rubella immunity postpartum vaccination","rabies PEP pregnancy","vaccines breastfeeding"],
related: ["antenatal-care","immunisation-schedule","adult-immunisation","pertussis","influenza","covid-19","rsv-adult","tetanus-adult","hepatitis-b-pregnancy","preconception-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Every pregnancy: tetanus protection (Td per history), inactivated influenza in season, pertussis (Tdap) around 16–32 weeks, COVID-19 per guidance, and RSV vaccine at ~28–36 weeks where available; no live vaccines (MMR, varicella, BCG, yellow fever unless essential); never withhold rabies PEP; check rubella immunity and vaccinate postpartum.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Td</h4><p>Per history.</p></div>
<div><h4>Flu</h4><p>Any trimester.</p></div>
<div><h4>Tdap</h4><p>~16–32 wk.</p></div>
<div><h4>RSV</h4><p>~28–36 wk.</p></div>
<div><h4>Live</h4><p>Contraindicated.</p></div>
<div><h4>Rabies PEP</h4><p>Always give.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's national programme gives Td to pregnant women at ANC (maternal and neonatal tetanus elimination achieved) and seasonal influenza vaccine for pregnant women; check the MCH Handbook for Td doses received; rabies PEP is common after dog bites and is safe in pregnancy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Two patients protected with one vaccine ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Active transport of maternal IgG across placenta, mainly in third trimester.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Tdap timing window; RSV maternal vs infant antibody.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Vaccination history review at booking.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable — prevention.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Rubella, varicella (if no history), hepatitis B serology at booking.</li></ul>
` },

{ id: "staging", title: "Pregnancy vaccine tool", html: `
<p>Enter gestation and history: the tool lists due vaccines.</p>
<div class="calc" data-calc="pregvaxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Offer at ANC visits; document.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Td, inactivated influenza, Tdap, COVID-19 mRNA, RSV vaccine; rabies vaccine/immunoglobulin when exposed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: inactivated vaccines safe and recommended.</li><li>Travellers: avoid yellow fever areas if possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MMR given, then found 4 weeks pregnant", "Reassure — no termination indicated"],["Dog bite at 20 weeks", "Full rabies PEP"],["No tetanus doses ever, 30 weeks", "Td now, second dose ≥ 4 weeks later (≥ 2 weeks before birth)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Minor local reactions; no excess adverse pregnancy outcomes with recommended vaccines.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Postpartum MMR/varicella if non-immune; infant schedule.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnant woman at ANC", [F.s("Review vaccine history"), F.a, F.d("Live vaccine?"), F.b([["Yes", F.e("Defer to postpartum")], ["No", F.e("Give per gestation window")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Withholding flu vaccine in 1st trimester", "Severe flu risk", "Any trimester"],["Pertussis vaccine only once ever", "Low infant antibodies", "Every pregnancy"],["Delaying rabies PEP", "Fatal rabies", "Always give"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Live vaccines in pregnancy?", "Contraindicated.")}
${qa("Intern/MO", "Pertussis vaccine frequency?", "Every pregnancy.")}
${qa("Specialist", "Inadvertent MMR in pregnancy?", "No indication for termination.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Vaccination in pregnancy review (2023) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37283471/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Australian Immunisation Handbook: vaccines in pregnancy (via search summary). <a href="https://immunisationhandbook.health.gov.au/resources/handbook-tables/table-vaccines-that-are-routinely-recommended-in-pregnancy-inactivated" target="_blank" rel="noopener">Handbook</a></li>
<li id="ref-3">WHO GACVS: vaccine safety in pregnancy and lactation (via search summary). <a href="https://www.who.int/groups/global-advisory-committee-on-vaccine-safety/topics/pregnancy-and-lactation/safety" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Recommended/contraindicated vaccines, timing", "<span class='warn'>Search summary</span>", "Review/handbook/WHO"],["Td schedule, breastfeeding, risk groups", "<span class='warn'>Recalled</span>", "Check national schedule"],["Calculator", "<span class='pass'>Tested</span>", "pregvaxcalc"]], "qc")}
` }
]
});
