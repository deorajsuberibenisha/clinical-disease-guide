/* Monitoring conventional DMARDs (methotrexate, sulfasalazine, leflunomide, azathioprine, hydroxychloroquine) — NEW (batch N-261, 22 Dec 2026). Related: ra-adult, psoriatic-arthritis, sle-adult, biologic-therapy-screening, abnormal-lfts, neutropenia-approach, prescribing-pregnancy, adult-immunisation, therapeutic-drug-monitoring, latent-tb-infection. Sources: no search run for this topic this batch — content recalled from BSR and BHPR guideline for the prescription and monitoring of non-biologic DMARDs (Ledingham et al., Rheumatology 2017; 2023 update notes), Royal College of Ophthalmologists hydroxychloroquine screening (2020), BSR 2022 guideline on prescribing in pregnancy and breastfeeding, NPSA methotrexate safety alert, marked. Calculator: dmardcalc. */
registerPage({
id: "dmard-monitoring",
title: "Monitoring conventional DMARDs (methotrexate, sulfasalazine, leflunomide, azathioprine, hydroxychloroquine)",
subtitle: "Conventional synthetic DMARDs are used in RA, PsA, SLE, IBD and vasculitis. They cause cytopenias, liver and kidney toxicity, so regular blood monitoring and patient education are essential (BSR 2017 guideline on monitoring; updated advice 2023). Before starting: FBC, U&E/creatinine (eGFR), LFT (ALT, albumin), CRP or ESR; hepatitis B, hepatitis C and HIV serology; consider TB screening (if biologics are likely) and chest X-ray (methotrexate); pregnancy plans; vaccines (pneumococcal, influenza; live vaccines before starting); varicella status. TPMT activity before azathioprine. Baseline eye examination for hydroxychloroquine (within 1 year), then annual retinal screening from 5 years (sooner if risk factors). Monitoring schedule (BSR): FBC, U&E, LFT every 2 weeks until on a stable dose for 6 weeks, then monthly for 3 months, then every 12 weeks (methotrexate, leflunomide, azathioprine, sulfasalazine). Hydroxychloroquine needs no routine blood monitoring. Recheck 2 weeks after any dose increase. Action thresholds (withhold the drug and discuss with the specialist): WBC under 3.5 × 10⁹/L; Neutrophils under 1.6; Lymphocytes under 0.5; Platelets under 140; ALT or AST over 100 U/L (or a rising trend); Creatinine rise over 30% over 12 months, or eGFR under 60 (dose review); MCV over 105 (check B12 and folate); Unexplained fall in albumin (under 30); Methotrexate: Once WEEKLY only (fatal daily-dosing errors); folic acid 5 mg on a different day; Avoid trimethoprim and co-trimoxazole (marrow toxicity); limit alcohol; Stop 3–6 months before conception (both sexes per older guidance; BSR 2022 says men can continue); Watch for pneumonitis (cough, breathlessness), mouth ulcers, infection; Patients should report sore throat, fever, bruising, mouth ulcers, jaundice or breathlessness urgently.",
age: "Adults (and children under specialist care)", specs: ["rheum","medicine"],
keywords: ["DMARD monitoring","methotrexate monitoring","BSR DMARD guideline","sulfasalazine blood tests","leflunomide monitoring","azathioprine TPMT","hydroxychloroquine retinal screening","methotrexate weekly dosing error","neutrophils below 1.6 stop","ALT over 100 methotrexate","methotrexate co-trimoxazole interaction","folic acid methotrexate"],
related: ["ra-adult","psoriatic-arthritis","sle-adult","biologic-therapy-screening","abnormal-lfts","neutropenia-approach","prescribing-pregnancy","adult-immunisation","therapeutic-drug-monitoring","latent-tb-infection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Before starting a DMARD: FBC, U&amp;E, LFT, hepatitis/HIV serology, vaccines, TPMT (azathioprine) and eye check (hydroxychloroquine); monitor bloods 2-weekly until stable, monthly × 3, then 3-monthly; withhold and discuss if neutrophils &lt; 1.6, WBC &lt; 3.5, platelets &lt; 140, ALT &gt; 100 or creatinine rising; methotrexate is once WEEKLY with folic acid and never with co-trimoxazole.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Baseline</h4><p>FBC, LFT, U&amp;E, hep.</p></div>
<div><h4>Early</h4><p>2-weekly.</p></div>
<div><h4>Stable</h4><p>3-monthly.</p></div>
<div><h4>Stop if</h4><p>Neut &lt; 1.6.</p></div>
<div><h4>MTX</h4><p>Weekly only.</p></div>
<div><h4>HCQ</h4><p>Eye screening.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many patients on methotrexate travel far for blood tests — agree a monitoring plan with the nearest district hospital lab, give written weekly-dose instructions, and warn against co-trimoxazole prescribed elsewhere ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safe DMARD use depends on monitoring and education ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antiproliferative/antimetabolite effects on marrow, liver, lung.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Monitoring frequency; male conception on methotrexate.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic lab changes; infection, ulcers, bruising, cough.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Disease flare, viral hepatitis, alcohol, NSAID nephrotoxicity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, U&amp;E, LFT, CRP; serology at baseline.</li></ul>
` },

{ id: "staging", title: "DMARD monitoring tool", html: `
<p>Enter latest blood results: the tool flags thresholds needing action.</p>
<div class="calc" data-calc="dmardcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Withhold, repeat, discuss with specialist when thresholds crossed.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methotrexate")} + ${dr("folic_acid")}; ${dr("sulfasalazine")}; leflunomide; ${dr("azathioprine")}; ${dr("hydroxychloroquine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD: reduce methotrexate; avoid if eGFR &lt; 30.</li><li>Pregnancy: stop methotrexate/leflunomide; HCQ, SSZ, AZA compatible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Neutrophils 1.2 on methotrexate", "Withhold, repeat, specialist"],["Took methotrexate daily for 5 days", "Toxicity — admit, folinic acid"],["ALT 85 rising", "Check alcohol, reduce dose, repeat 2 weeks"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Marrow failure, hepatotoxicity, pneumonitis, infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Shared-care monitoring; annual review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("DMARD blood results", [F.s("Compare with thresholds"), F.a, F.d("Threshold crossed?"), F.b([["Yes", F.e("Withhold + discuss")], ["No", F.e("Continue schedule")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Daily methotrexate", "Fatal toxicity", "Weekly, one strength"],["Co-trimoxazole with MTX", "Pancytopenia", "Interaction check"],["Ignoring trends", "Late detection", "Look at trend"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "MTX frequency?", "Once weekly.")}
${qa("Intern/MO", "Neutrophil threshold?", "&lt; 1.6 × 10⁹/L.")}
${qa("Specialist", "Test before azathioprine?", "TPMT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ledingham J, et al. BSR/BHPR DMARD monitoring guideline (2017) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/28122047/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">RCOphth. Hydroxychloroquine and chloroquine retinopathy screening (2020) (recalled). <a href="https://www.rcophth.ac.uk/resources-listing/hydroxychloroquine-and-chloroquine-retinopathy-recommendations-on-monitoring/" target="_blank" rel="noopener">RCOphth</a></li>
<li id="ref-3">BSR guideline on prescribing in pregnancy and breastfeeding (2022) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/36318966/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Schedule, thresholds, MTX safety", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dmardcalc"]], "qc")}
` }
]
});
