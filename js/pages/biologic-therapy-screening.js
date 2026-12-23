/* Screening and infection prevention before biologic and immunosuppressive therapy — NEW (batch N-225, 22 Dec 2026). Related: latent-tb-infection, tb-adult, hepatitis-adult, adult-immunisation, pneumocystis-pneumonia, long-term-steroid-therapy, crohns-adult, psoriasis, varicella-adult, sle-adult. Sources (search summaries): Fragoulis GE, et al. 2022 EULAR recommendations for screening and prophylaxis of chronic and opportunistic infections in adults with autoimmune inflammatory rheumatic diseases (Ann Rheum Dis 2023; Utrecht, Glasgow, Geneva, Manchester, Montpellier repository records; PMC9639159; Healio March 2023); audit PMC12223725: screen latent TB before bDMARDs/tsDMARDs, consider before csDMARDs/glucocorticoids/immunosuppressants; IGRA preferred over TST; treat LTBI per national guidance; test HBV before DMARDs/immunosuppressants, HBsAg-positive higher reactivation risk, antiviral decisions based on HBV status; screen HCV; HIV before biologics; PJP prophylaxis with glucocorticoids discussed; VZV non-immune told about post-exposure prophylaxis. Vaccination timing, rituximab, infant live vaccines, strongyloides, prophylaxis durations recalled (not confirmed), marked. Calculator: biocalc. */
registerPage({
id: "biologic-therapy-screening",
title: "Screening and infection prevention before biologic and immunosuppressive therapy",
subtitle: "Biologics (TNF inhibitors, rituximab, IL-6/IL-17/IL-23 inhibitors, JAK inhibitors) and other immunosuppressants (high-dose steroids, methotrexate, azathioprine, mycophenolate, cyclophosphamide, chemotherapy) increase the risk of serious and opportunistic infections, especially reactivation of latent TB and hepatitis B. EULAR 2022 recommendations: Latent TB: screen before biologic and targeted synthetic DMARDs (and consider before high-dose steroids or other immunosuppressants). Use symptom review, CXR, and IGRA preferred over TST. Treat latent TB per national guidance, starting the biologic after at least 1 month of TPT (or per local practice). Active TB must be fully excluded; Hepatitis B: test HBsAg, anti-HBc and anti-HBs. HBsAg-positive: antiviral prophylaxis (entecavir or tenofovir) before and for 12–18 months after therapy; HBsAg-negative/anti-HBc-positive: monitor HBV DNA, or give prophylaxis if high-risk therapy (rituximab, B-cell depletion); Hepatitis C, HIV: screen; Varicella serology if no history, with vaccination before therapy; Strongyloides serology or empirical ivermectin for people from endemic areas before high-dose steroids; Vaccination before therapy: Update inactivated vaccines (influenza annually, pneumococcal, HBV, recombinant zoster, COVID-19), ideally 2 weeks before starting; Live vaccines (MMR, varicella, yellow fever, BCG, oral typhoid) at least 4 weeks before; contraindicated during therapy; Rituximab blunts vaccine responses: vaccinate before, or 6 months after; Infants exposed in utero to biologics should not receive live vaccines (BCG, rotavirus) until 6–12 months, or per agent; PJP prophylaxis with co-trimoxazole for prednisolone ≥ 15–30 mg/day for > 4 weeks combined with other immunosuppressants, or for cyclophosphamide or rituximab. During therapy: educate about fever, hold the biologic during serious infection, and stay alert for TB despite screening.",
age: "Adults (children noted)", specs: ["medicine","rheum","id"],
keywords: ["biologic screening","TNF inhibitor TB screening","latent TB before biologic","hepatitis B reactivation","HBsAg anti-HBc","immunosuppression vaccination","live vaccine contraindication","PJP prophylaxis","rituximab hepatitis B","EULAR 2022 infection screening","IGRA","strongyloides steroids"],
related: ["latent-tb-infection","tb-adult","hepatitis-adult","adult-immunisation","pneumocystis-pneumonia","long-term-steroid-therapy","crohns-adult","psoriasis","sle-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Before biologics/immunosuppressants: exclude active TB and treat latent TB (IGRA), test HBsAg/anti-HBc/anti-HBs (antiviral prophylaxis if HBsAg+), screen HCV/HIV, update vaccines (live ≥ 4 weeks before), consider PJP prophylaxis (EULAR 2022).${r(1,2,3)}</p>
<div class="glance">
<div><h4>TB</h4><p>IGRA, CXR.</p></div>
<div><h4>HBV</h4><p>HBsAg, anti-HBc.</p></div>
<div><h4>Also</h4><p>HCV, HIV, VZV.</p></div>
<div><h4>Vaccines</h4><p>Before starting.</p></div>
<div><h4>Live</h4><p>Not during.</p></div>
<div><h4>PJP</h4><p>Co-trimoxazole.</p></div>
</div>
${box("bt", "Bhutan note", `<p>High TB and HBV prevalence in Bhutan makes pre-biologic screening essential; IGRA may be unavailable — use TST, CXR and symptom review, and give TPT as per the national TB programme before starting therapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevention avoids fatal reactivations ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>TNF maintains granulomas; B-cell depletion allows HBV replication.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for HBV prophylaxis vs monitoring; PJP criteria.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — screening.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>IGRA/TST, CXR, HBV panel, HCV, HIV, VZV IgG.</li><li>FBC, LFT, renal function.</li></ul>
` },

{ id: "staging", title: "Screening tool", html: `
<p>Enter results: the tool lists actions before starting therapy.</p>
<div class="calc" data-calc="biocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Screen and treat latent infections.${r(1)}</li><li>Vaccinate.</li><li>Prophylaxis and education.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifapentine")}; ${dr("tenofovir_hbv")}; ${dr("cotrimoxazole")}; ${dr("aciclovir")}; entecavir, ivermectin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy on biologics: infant live-vaccine delay.</li><li>Children: catch-up schedules before therapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anti-HBc+ only, starting rituximab", "Antiviral prophylaxis"],["Positive IGRA, urgent biologic", "Start TPT, biologic after ≥ 1 month"],["Needs yellow fever vaccine on methotrexate", "Defer travel/specialist advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>TB reactivation, fulminant HBV, PJP, disseminated VZV.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual TB symptom review; HBV DNA monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Planned biologic", [F.s("TB, HBV, HCV, HIV, VZV screen"), F.a, F.d("Latent infection found?"), F.b([["Yes", F.e("Treat/prophylaxis, then start")], ["No", F.e("Vaccinate, start therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing only HBsAg", "Missed occult HBV", "Add anti-HBc"],["Live vaccine during therapy", "Disseminated infection", "Vaccinate before"],["Assuming screening excludes TB forever", "Missed TB", "Stay alert"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main reactivation risks?", "TB and hepatitis B.")}
${qa("Intern/MO", "Preferred LTBI test?", "IGRA.")}
${qa("Specialist", "Live vaccine timing?", "≥ 4 weeks before; avoid during therapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2022 EULAR recommendations for screening and prophylaxis of infections (via search summary). <a href="https://research.manchester.ac.uk/en/publications/2022-eular-recommendations-for-screening-and-prophylaxis-of-chron/" target="_blank" rel="noopener">Manchester</a></li>
<li id="ref-2">Healio. EULAR: screen for TB and other infections before DMARDs (via search summary). <a href="https://cm.healio.com/news/rheumatology/20230324/eular-screen-for-tb-other-infections-in-patients-starting-dmards" target="_blank" rel="noopener">Healio</a></li>
<li id="ref-3">Audit of screening before biologic DMARDs (PMC12223725) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12223725/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["TB, HBV, HCV, HIV screening; IGRA; PJP; VZV", "<span class='warn'>Search summary</span>", "EULAR 2022"],["Vaccination timing, prophylaxis durations, rituximab, strongyloides", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "biocalc"]], "qc")}
` }
]
});
