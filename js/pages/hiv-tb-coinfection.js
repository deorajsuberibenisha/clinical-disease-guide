/* HIV–TB coinfection: integrated care — NEW (batch N-230, 22 Dec 2026). Related: hiv-adult, hiv-child, tb-adult, tb-child, iris-hiv-tb, latent-tb-infection, tb-meningitis, cryptococcosis, pneumocystis-pneumonia, drug-resistant-tb. Sources (search summaries): WHO TB knowledge sharing platform — HIV treatment and care for people living with HIV diagnosed with TB (sections 3.2 node 2820, 4.2 node 2778; DS-TB in PLHIV node 3023; node 2964): since 2021 ART started as soon as possible within two weeks of TB treatment regardless of CD4 for DS-TB, excluding TBM; TBM — delay ART ≥ 4 weeks and start within 8 weeks (immediate ART associated with more severe adverse events); mortality similar ≤ 2 weeks vs 2–8 weeks (moderate certainty), IRIS possibly more frequent with earlier ART (very low certainty); DR-TB limited data, start ART ASAP. Burden, screening, LF-LAM, DTG dosing, IRIS rates and prednisone prophylaxis (PredART), TPT, CTX, CrAg recalled, marked. Calculator: hivtbcalc. */
registerPage({
id: "hiv-tb-coinfection",
title: "HIV–TB coinfection: integrated care",
subtitle: "TB is the leading cause of death among people with HIV, and HIV increases TB risk about 20-fold. Every person with TB should be tested for HIV, and every person with HIV should be screened for TB at every visit: WHO four-symptom screen (current cough, fever, weight loss, night sweats), plus CRP over 5 mg/L or a CXR, and molecular WHO-recommended rapid diagnostics. Diagnosis in advanced HIV: Urine LF-LAM, recommended in inpatients with symptoms, CD4 under 200, or seriously ill; Xpert Ultra on sputum and other samples; Smear-negative and extrapulmonary or disseminated TB are common; Treatment: Standard 6-month regimen with pyridoxine; Cotrimoxazole preventive therapy for all; ART: start within 2 weeks of TB treatment regardless of CD4 (WHO 2021). For TB meningitis, delay at least 4 weeks and start within 8 weeks; Drug interactions: rifampicin reduces dolutegravir levels, so give dolutegravir 50 mg twice daily during and for 2 weeks after rifampicin. Efavirenz-based regimens need no change. Avoid protease inhibitors with rifampicin (or use rifabutin); TB-IRIS (paradoxical or unmasking) occurs in 8–40%, usually in the first 1–3 months of ART and especially with a low CD4. Continue ART and TB treatment and give NSAIDs or prednisone for moderate to severe IRIS; prophylactic prednisone (40 mg for 2 weeks, then 20 mg for 2 weeks) reduces IRIS in high-risk patients with CD4 under 100. Prevention: TB preventive treatment (3HP, 1HP, 6H or 3HR) for all PLHIV once active TB is excluded; infection control. Advanced HIV disease package: CrAg screening if CD4 under 200.",
age: "Adults, adolescents and children", specs: ["id","medicine"],
keywords: ["HIV TB coinfection","TB in HIV","ART timing TB","urine LF-LAM","four symptom screen","dolutegravir rifampicin twice daily","TB-IRIS","prednisone IRIS prophylaxis","cotrimoxazole preventive therapy","TB preventive treatment PLHIV","advanced HIV disease","CrAg screening"],
related: ["hiv-adult","hiv-child","tb-adult","tb-child","iris-hiv-tb","latent-tb-infection","tb-meningitis","cryptococcosis","pneumocystis-pneumonia","drug-resistant-tb"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Test every TB patient for HIV and screen every PLHIV for TB; use LF-LAM and Xpert in advanced disease; start ART within 2 weeks of TB treatment (4–8 weeks if TBM); double the dolutegravir dose with rifampicin; cotrimoxazole for all; watch for IRIS; give TPT when TB is excluded.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Test</h4><p>HIV for all TB.</p></div>
<div><h4>LAM</h4><p>Advanced HIV.</p></div>
<div><h4>ART</h4><p>≤ 2 weeks.</p></div>
<div><h4>TBM</h4><p>4–8 weeks.</p></div>
<div><h4>DTG</h4><p>50 mg BD.</p></div>
<div><h4>CTX</h4><p>All.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's NTCP and National HIV/AIDS & STI Control Programme coordinate TB/HIV collaborative activities — ensure HIV testing for all TB cases, TLD dose adjustment (dolutegravir twice daily) with rifampicin, and TPT for PLHIV ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Integrated care saves lives ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CD4 depletion impairs granuloma formation → atypical, disseminated TB.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal ART timing at high CD4; IRIS prophylaxis uptake.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Atypical CXR, extrapulmonary, disseminated disease, low CD4.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PCP, bacterial pneumonia, cryptococcosis, NTM, lymphoma, Kaposi.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Xpert Ultra, LF-LAM, culture; CD4, viral load.</li><li>CrAg if CD4 &lt; 200; LFT, creatinine.</li></ul>
` },

{ id: "staging", title: "HIV–TB tool", html: `
<p>Enter CD4 and tick features: the tool times ART and flags interactions.</p>
<div class="calc" data-calc="hivtbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>TB treatment + CTX.${r(1)}</li><li>ART timing.${r(2)}</li><li>IRIS management.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tld")}; ${dr("dolutegravir")}; ${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("rifapentine")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}; ${dr("cotrimoxazole")}; ${dr("pyridoxine")}; ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: same principles, DTG preferred.</li><li>Children: weight-band dosing, LPV/r interactions.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New fever and nodes 4 weeks after ART", "IRIS — exclude other causes, continue ART/TB, steroids"],["CD4 40, cough, LAM positive", "Start TB treatment now, ART within 2 weeks, CrAg"],["On TLD, starting rifampicin", "Add extra DTG 50 mg 12 h later"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>IRIS, hepatotoxicity, drug interactions, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly during TB treatment; viral load at 6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("PLHIV with TB", [F.s("Start TB treatment + CTX"), F.a, F.d("TB meningitis?"), F.b([["Yes", F.e("ART at 4–8 weeks")], ["No", F.e("ART within 2 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Standard DTG dose with rifampicin", "Low levels, resistance", "50 mg BD"],["Delaying ART for months", "Higher mortality", "≤ 2 weeks"],["Stopping ART for IRIS", "Progression", "Continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Leading cause of death in PLHIV?", "TB.")}
${qa("Intern/MO", "ART timing in DS-TB?", "Within 2 weeks.")}
${qa("Specialist", "DTG with rifampicin?", "50 mg twice daily.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. HIV treatment and care for people living with HIV diagnosed with TB (via search summary). <a href="https://tbksp.who.int/en/node/2820" target="_blank" rel="noopener">WHO TBKSP</a></li>
<li id="ref-2">WHO. ART timing section 4.2 (via search summary). <a href="https://tbksp.who.int/en/node/2778" target="_blank" rel="noopener">WHO TBKSP</a></li>
<li id="ref-3">WHO. DS-TB in people living with HIV (via search summary). <a href="https://tbksp.who.int/en/node/3023" target="_blank" rel="noopener">WHO TBKSP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ART timing incl. TBM, evidence certainty", "<span class='warn'>Search summary</span>", "WHO"],["Screening, LAM, DTG dosing, IRIS, TPT", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hivtbcalc"]], "qc")}
` }
]
});
