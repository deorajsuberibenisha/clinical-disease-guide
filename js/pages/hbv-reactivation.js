/* Hepatitis B reactivation during chemotherapy and immunosuppression — NEW (batch N-372, 22 Dec 2026). Related: hepatitis-adult, hepatitis-b-serology, biologic-therapy-screening, hepatitis-d, chemo-symptoms, acute-liver-failure-adult, non-hodgkin-lymphoma, ra-adult, liver-transplant-recipient, hiv-adult. Sources (search summaries): AGA Clinical Practice Guideline on prevention and treatment of HBV reactivation 2025 (PubMed 39863345; Healio/EurekAlert summaries — testing HBsAg, anti-HBs, anti-HBc; risk tiers > 10%, 1–10%, < 1%; entecavir/TAF/TDF; monitoring 1–3-monthly with HBV DNA + ALT); Emory summary (start before, continue ≥ 6 months after). Drug risk examples, rituximab, durations, lamivudine recalled, marked. Calculator: hbvrcalc. */
registerPage({
id: "hbv-reactivation",
title: "Hepatitis B reactivation during chemotherapy and immunosuppression",
subtitle: "AGA 2025 guideline (Gastroenterology; via search summary): test HBsAg, anti-HBs and total anti-HBc in everyone at risk before immunosuppression; high risk (> 10%) — antiviral prophylaxis strongly recommended; moderate (1–10%) — prophylaxis conditionally recommended; low (< 1%) — monitoring alone; prophylaxis with entecavir, tenofovir alafenamide or tenofovir disoproxil, started before the risky drug and continued at least 6 months after it ends (12 months after B-cell–depleting therapy, recalled); monitoring every 1–3 months with HBV DNA and ALT. Recalled: highest risk — HBsAg positive with rituximab/anti-CD20, anthracyclines, high-dose steroids, stem-cell transplant; HBsAg-negative/anti-HBc-positive with rituximab is also high risk; reactivation can cause fulminant hepatitis and death; lamivudine not preferred (resistance);",
age: "Adults starting chemotherapy, biologics, transplant drugs or long-term steroids", specs: ["gi","onc","id","rheum"],
keywords: ["hepatitis B reactivation","HBV reactivation","rituximab hepatitis B","anti-HBc positive chemotherapy","occult hepatitis B","HBV prophylaxis chemotherapy","entecavir prophylaxis","tenofovir prophylaxis","biologics hepatitis B screening","HBsAg before chemotherapy"],
related: ["hepatitis-adult","hepatitis-b-serology","biologic-therapy-screening","hepatitis-d","chemo-symptoms","acute-liver-failure-adult","non-hodgkin-lymphoma","ra-adult","liver-transplant-recipient","hiv-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Before chemotherapy, rituximab, biologics, transplant drugs or long courses of high-dose steroids, test every patient for HBsAg and total anti-HBc (plus anti-HBs), because these treatments can reactivate hidden hepatitis B and cause liver failure; people at high risk — especially HBsAg-positive patients, or anti-HBc-positive patients receiving rituximab — should start entecavir or tenofovir before the treatment and continue for 6–12 months after it ends, while lower-risk patients can be monitored with ALT and HBV DNA every 1–3 months.${r(1,2)}</p>
<div class="glance">
<div><h4>Test</h4><p>HBsAg, anti-HBc.</p></div>
<div><h4>High risk</h4><p>Rituximab, HBsAg+.</p></div>
<div><h4>Give</h4><p>Entecavir/tenofovir.</p></div>
<div><h4>Start</h4><p>Before treatment.</p></div>
<div><h4>Continue</h4><p>6–12 months after.</p></div>
<div><h4>Else</h4><p>Monitor 1–3-monthly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, hepatitis B is common, so screen every oncology, rheumatology and transplant patient before starting immunosuppression; tenofovir is on the essential medicines list and available through the hepatitis programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Reactivation risk ranges from &lt; 1% to &gt; 50% depending on serology and drug (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>HBV persists as cccDNA in hepatocytes even after "recovery"; immune suppression allows replication, and immune recovery then attacks infected cells (flare).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylaxis versus monitoring for moderate-risk anti-HBc-positive patients.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often silent rise in HBV DNA then ALT.</li><li>Jaundice, fatigue, coagulopathy, liver failure; interruption of cancer treatment.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Drug-induced liver injury, other viral hepatitis, tumour infiltration, sepsis, GVHD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Before treatment: HBsAg, total anti-HBc, anti-HBs; HBV DNA if HBsAg or anti-HBc positive; LFT; HCV and HIV.</li><li>During: ALT and HBV DNA every 1–3 months if not on prophylaxis.</li></ul>
` },

{ id: "staging", title: "Reactivation tool", html: `
<p>Enter serology and drug: the tool gives the risk tier and plan.</p>
<div class="calc" data-calc="hbvrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High risk: entecavir 0.5 mg daily or tenofovir (TDF 300 mg / TAF 25 mg) daily, started before or with the first dose.${r(1,2)}</li><li>Continue ≥ 6 months after stopping (≥ 12 months after anti-CD20 therapy).</li><li>Moderate risk: prophylaxis preferred or monitoring with rapid treatment.</li><li>Reactivation: start entecavir/tenofovir immediately; hepatology; discuss pausing immunosuppression.</li><li>HBsAg-positive with high HBV DNA: treat as chronic hepatitis B long term.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tenofovir_hbv")}; entecavir (specialist supply); avoid lamivudine for prophylaxis (resistance).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: tenofovir preferred.</li><li>HIV co-infection: tenofovir-containing ART covers HBV.</li><li>Renal impairment: dose-adjust; TAF or entecavir preferred.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lymphoma, anti-HBc +, HBsAg −, rituximab planned", "High risk — prophylaxis"],["RA on methotrexate, anti-HBc + only", "Low risk — monitor"],["ALT 400 during chemo, HBV DNA rising", "Reactivation — antiviral now"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fulminant hepatitis, death, cancer treatment delay.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ALT and HBV DNA every 3 months during and after prophylaxis until 12 months after stopping.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Starting immunosuppression", [F.s("HBsAg, anti-HBc, anti-HBs"), F.a, F.d("High-risk serology + drug?"), F.b([["Yes", F.e("Entecavir/tenofovir prophylaxis")], ["No", F.e("Monitor ALT + DNA 1–3-monthly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing HBsAg only", "Misses anti-HBc +", "Test anti-HBc too"],["Stopping antiviral with chemo", "Late reactivation", "Continue 6–12 months"],["Lamivudine prophylaxis long-term", "Resistance", "Entecavir/tenofovir"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which tests before chemotherapy?", "HBsAg, total anti-HBc, anti-HBs.")}
${qa("Intern/MO", "Highest-risk drug class?", "Anti-CD20 (rituximab).")}
${qa("Specialist", "AGA high-risk threshold?", "> 10% reactivation risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AGA guideline on HBV reactivation 2025 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39863345/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AGA guideline update summary (via search summary). <a href="https://gastro.org/clinical-guidance/guideline-update-for-hepatitis-b-reactivation" target="_blank" rel="noopener">AGA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Testing, tiers, agents, monitoring", "<span class='warn'>Search summary</span>", "AGA 2025"],["Drug examples, durations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hbvrcalc"]], "qc")}
` }
]
});
