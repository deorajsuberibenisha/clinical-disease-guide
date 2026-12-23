/* HIV in pregnancy and prevention of vertical transmission — NEW (batch N-194, 22 Dec 2026). Related: hiv-adult, hiv-child, hiv-pep-prep, hepatitis-b-pregnancy, syphilis, tb-pregnancy, antenatal-care, iris-hiv-tb, breastfeeding, pretermlabour-preg. Sources (search summaries): WHO news release 7 Jan 2026 — updated recommendations on HIV clinical management (advances since 2021 consolidated guidelines; dolutegravir-based regimens preferred for initial and subsequent treatment; all HIV-exposed infants 6 weeks postnatal prophylaxis, preferably nevirapine; higher-risk infants enhanced triple-drug prophylaxis; extended infant prophylaxis until maternal suppression or breastfeeding stops; new infant infections particularly during breastfeeding; to be integrated into next consolidated edition). WHO 2021 consolidated HIV guidelines (NBK572727, NBK572733; WHO extranet SPH; Medbox). South African 2019 PMTCT guideline (PMC7433286): high-risk infant includes maternal VL ≥ 1000 copies/mL at delivery or in last 12 weeks. Transmission rates, same-day ART, VL at 4–12 weeks and 34–36 weeks, VL &lt; 50 target, caesarean if VL &gt; 1000 near term, no artificial rupture/invasive procedures if viraemic, early infant diagnosis at birth/6 weeks/9 months/after weaning, cotrimoxazole for infant, triple elimination HIV/syphilis/HBV recalled, marked. Calculator: hivpregcalc. */
registerPage({
id: "hiv-pregnancy",
title: "HIV in pregnancy and prevention of vertical transmission",
subtitle: "Without intervention, vertical (mother-to-child) HIV transmission is 15–45% across pregnancy, delivery and breastfeeding. With maternal ART and viral suppression it falls below 1%. Test every pregnant woman (and retest in high-prevalence settings or late pregnancy), and start lifelong dolutegravir-based ART (TLD) the same day. Monitor viral load with a target of undetectable (< 50 copies/mL) by delivery. Plan the mode of delivery (vaginal if suppressed; caesarean if VL is high near term). WHO's 2026 update gives all HIV-exposed infants 6 weeks of nevirapine prophylaxis, with enhanced triple-drug prophylaxis for high-risk infants (e.g. no maternal suppression or late diagnosis), extended while breastfeeding until maternal suppression. Breastfeeding is supported for women on effective ART. Infants need early diagnosis by PCR at birth/6 weeks and final status after breastfeeding ends.",
age: "Pregnant and breastfeeding women; HIV-exposed infants", specs: ["obg","id","neo","paeds"],
keywords: ["HIV in pregnancy","PMTCT","prevention of mother-to-child transmission","vertical transmission HIV","dolutegravir pregnancy","TLD","infant nevirapine prophylaxis","enhanced postnatal prophylaxis","HIV breastfeeding","early infant diagnosis PCR","viral load delivery","triple elimination"],
related: ["hiv-adult","hiv-child","hiv-pep-prep","hepatitis-b-pregnancy","tb-pregnancy","antenatal-care","iris-hiv-tb","breastfeeding","pretermlabour-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dolutegravir-based ART preferred;${r(1)} all exposed infants 6 weeks nevirapine; high-risk infants enhanced triple-drug prophylaxis;${r(1)} breastfeeding remains a key transmission window — extend prophylaxis until maternal suppression.${r(1,2)}</p>
<div class="glance">
<div><h4>Test</h4><p>All pregnant women.</p></div>
<div><h4>ART</h4><p>Same-day TLD.</p></div>
<div><h4>VL</h4><p>&lt; 50 by delivery.</p></div>
<div><h4>Infant</h4><p>Nevirapine 6 wk.</p></div>
<div><h4>High risk</h4><p>Triple prophylaxis.</p></div>
<div><h4>EID</h4><p>PCR birth/6 wk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan offers HIV, syphilis and hepatitis B testing at the first antenatal visit; start TLD immediately and link to the National HIV/AIDS programme ${LB.loc()}. Ensure infant prophylaxis syrup is dispensed at birth and arrange PCR testing through the national referral laboratory ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most paediatric HIV results from vertical transmission; elimination is achievable with testing, ART and retention ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transmission in utero, intrapartum (most without breastfeeding) and via breast milk; risk proportional to maternal viral load.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Viral load thresholds defining high-risk infants (50 vs 1000 copies/mL); breastfeeding advice in high-income settings.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; assess for opportunistic infections, TB symptoms, STIs, anaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable — screening condition; consider acute HIV in pregnancy if seroconversion symptoms.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HIV rapid test algorithm; CD4, VL, creatinine, HBsAg, syphilis, TB screening.</li><li>VL monitoring during pregnancy and at 34–36 weeks.</li><li>Infant: PCR at birth/6 weeks, repeat per national schedule, final test after breastfeeding ends.</li></ul>
` },

{ id: "staging", title: "PMTCT tool", html: `
<p>Enter VL and tick features: the tool classifies infant risk and prophylaxis.</p>
<div class="calc" data-calc="hivpregcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Start TLD the same day; adherence support.${r(1)}</li><li>Viral load monitoring; enhanced adherence if detectable.</li><li>Delivery: vaginal if suppressed; consider caesarean if VL high near term; avoid unnecessary invasive procedures.</li><li>Infant: nevirapine 6 weeks; high-risk → triple-drug prophylaxis, extended while breastfeeding until maternal suppression.${r(1)}</li><li>Breastfeeding with maternal ART; cotrimoxazole for infant per national policy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tld")}; ${dr("dolutegravir")}; ${dr("cotrimoxazole")}; nevirapine, zidovudine, lamivudine (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>TB co-infection: rifampicin increases dolutegravir dosing (twice daily).</li><li>Hepatitis B: tenofovir-containing ART.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HIV diagnosed in labour", "Start ART; infant enhanced prophylaxis"],["VL 2000 at 36 weeks", "Adherence, resistance testing, plan caesarean, high-risk infant"],["Mother wants to breastfeed, VL undetectable", "Support; infant prophylaxis; monitor VL"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infant infection, maternal disease progression, drug toxicity, stigma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Maternal VL during breastfeeding every 3–6 months; infant testing to final status.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnant woman HIV+", [F.s("Same-day TLD; VL monitoring"), F.a, F.d("VL suppressed near delivery?"), F.b([["Yes", F.e("Vaginal birth; infant nevirapine 6 weeks")], ["No", F.e("Caesarean consideration; enhanced infant prophylaxis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying ART for CD4", "Transmission", "Same day"],["No late-pregnancy retest", "Missed seroconversion", "Retest"],["Stopping infant follow-up at 6 weeks", "Breastfeeding transmission missed", "Final test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Transmission without intervention?", "15–45%.")}
${qa("Intern/MO", "Standard infant prophylaxis?", "Nevirapine for 6 weeks.")}
${qa("Specialist", "High-risk infant management?", "Enhanced triple-drug prophylaxis, extended with breastfeeding.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Updated recommendations on HIV clinical management (Jan 2026) (via search summary). <a href="https://www.who.int/news/item/07-01-2026-who-releases-updated-recommendations-on-hiv-clinical-management" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO consolidated HIV guidelines 2021 (NBK572727) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK572727" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">South African PMTCT guideline 2019 (PMC7433286) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7433286" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DTG preferred, infant prophylaxis, breastfeeding extension", "<span class='warn'>Search summary</span>", "WHO 2026"],["VL schedule, delivery mode, EID timing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hivpregcalc"]], "qc")}
` }
]
});
