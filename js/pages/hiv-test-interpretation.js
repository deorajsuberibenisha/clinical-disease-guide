/* HIV test results: interpretation — NEW (batch N-247, 22 Dec 2026). Related: hiv-adult, hiv-child, hiv-pregnancy, hiv-pep-prep, hiv-tb-coinfection, sti-adult, syphilis-serology, hepatitis-b-serology, hepatitis-c-serology, cryptococcosis. Sources: the batch search did not return HIV testing content — content recalled from WHO 2019 consolidated guidelines on HIV testing services (three-test strategy, inconclusive results, retest before ART), WHO 2021 consolidated HIV guidelines (rapid ART, TLD, viral load threshold 1000 copies/mL), BHIVA/BASHH 2020 HIV testing guideline (4th-generation window 45 days), and U=U consensus, marked. Calculator: hivtestcalc. */
registerPage({
id: "hiv-test-interpretation",
title: "HIV test results: interpretation",
subtitle: "HIV tests: 4th-generation antigen/antibody (Ag/Ab) assay (window about 18–45 days, p24 antigen); Rapid diagnostic tests (antibody; window up to 90 days; WHO testing strategy); HIV RNA PCR (viral load; earliest; used for infants under 18 months and acute infection); WHO strategy: a diagnosis needs three consecutive reactive tests (different assays) in most settings. Discrepant results are reported as \"inconclusive\": retest in 14 days. Results: Non-reactive with no exposure in the window: negative; Non-reactive after recent exposure: repeat at 45 days (Ag/Ab) or 3 months (rapid antibody). Consider PEP within 72 hours; Reactive on a screening test: NOT a diagnosis. Confirm with the national algorithm before disclosing a diagnosis. Retest before ART to exclude a misdiagnosis; Acute HIV seroconversion (fever, rash, pharyngitis, lymphadenopathy 2–4 weeks after exposure): Ag/Ab may be positive with an antibody-only rapid test negative. Do HIV RNA. Very infectious: start ART; Infants: maternal antibody persists to 18 months, so use PCR (NAT) at birth, 6 weeks and 9 months per programme, and after breastfeeding ends; On PrEP or ART: test results may be blunted. Use NAT if in doubt; After diagnosis: same-day or rapid ART (WHO: dolutegravir-based TLD), CD4, viral load, TB screen, hepatitis B and C, syphilis, cryptococcal antigen if CD4 under 200, partner notification and testing. Viral load monitoring: suppressed under 1000 copies/mL; undetectable equals untransmittable (U=U, sustained under 200). A viral load of 1000 or more needs adherence support and a repeat in 3 months, then switch if persistent.",
age: "All ages", specs: ["id","medicine","paeds"],
keywords: ["HIV test interpretation","4th generation HIV test window period","HIV rapid test three reactive WHO strategy","inconclusive HIV result","acute HIV seroconversion RNA","HIV infant PCR 18 months maternal antibody","HIV PEP 72 hours","retest before ART","rapid ART initiation TLD dolutegravir","viral load 1000 copies","U=U undetectable untransmittable","HIV testing PrEP"],
related: ["hiv-adult","hiv-child","hiv-pregnancy","hiv-pep-prep","hiv-tb-coinfection","sti-adult","syphilis-serology","hepatitis-b-serology","hepatitis-c-serology","cryptococcosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A reactive screening test is not a diagnosis — confirm with the national three-test algorithm and retest before ART; window: 45 days for 4th-generation, up to 90 days for rapid antibody tests; suspected acute HIV → HIV RNA; infants under 18 months need PCR; once diagnosed, start ART rapidly (TLD) and monitor viral load (&lt; 1000; undetectable = untransmittable).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Reactive</h4><p>Confirm.</p></div>
<div><h4>Window 4th gen</h4><p>45 days.</p></div>
<div><h4>Rapid Ab</h4><p>90 days.</p></div>
<div><h4>Acute</h4><p>RNA.</p></div>
<div><h4>Infant</h4><p>PCR.</p></div>
<div><h4>U=U</h4><p>&lt; 200 sustained.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HIV testing in Bhutan follows the National HIV/AIDS & STI Control Programme algorithm — confirmatory testing and ART are provided free through designated centres; maintain confidentiality and link to care the same day where possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Accurate diagnosis and rapid linkage save lives ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>RNA, then p24 antigen, then antibodies appear after infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Two-test vs three-test strategy by prevalence.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Seroconversion illness; opportunistic infections; often none.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>False-positive reactive tests, acute infection, other viral illnesses.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ag/Ab, rapid tests, RNA PCR.</li><li>CD4, viral load, co-infection screens.</li></ul>
` },

{ id: "staging", title: "HIV test tool", html: `
<p>Enter test details: the tool interprets and suggests next steps.</p>
<div class="calc" data-calc="hivtestcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Confirm, link, rapid ART.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tld")} (tenofovir-lamivudine-dolutegravir) per national programme; ${dr("cotrimoxazole")} prophylaxis per CD4.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: test each pregnancy, retest late.</li><li>Infants: PCR.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["One rapid test reactive, second non-reactive", "Inconclusive — retest 14 days"],["Fever, rash 3 weeks after exposure, Ab negative", "HIV RNA — acute HIV"],["Infant 6 weeks, mother HIV+", "HIV PCR"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misdiagnosis harm; missed acute infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Viral load at 6 months, then yearly once suppressed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HIV screening test", [F.s("Reactive?"), F.a, F.d("Confirmed by algorithm?"), F.b([["Yes", F.e("Diagnose, rapid ART")], ["No", F.e("Inconclusive/negative: retest per window")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing on one reactive test", "Misdiagnosis", "Algorithm"],["Antibody test in infants", "False positive", "PCR"],["Missing acute HIV", "Onward transmission", "RNA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "4th-generation detects?", "p24 antigen + antibody.")}
${qa("Intern/MO", "Infant diagnosis?", "PCR.")}
${qa("Specialist", "Viral load failure threshold?", "≥ 1000 copies/mL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO 2019 consolidated guidelines on HIV testing services (recalled, not searched). <a href="https://www.who.int/publications/i/item/978-92-4-155058-1" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO 2021 consolidated HIV guidelines (recalled). <a href="https://www.who.int/publications/i/item/9789240031593" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">BHIVA/BASHH/BIA adult HIV testing guidelines 2020 (recalled). <a href="https://www.bhiva.org/HIV-testing-guidelines" target="_blank" rel="noopener">BHIVA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Testing strategy, windows, ART, VL", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "hivtestcalc"]], "qc")}
` }
]
});
