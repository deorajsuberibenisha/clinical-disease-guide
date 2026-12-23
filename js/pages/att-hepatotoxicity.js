/* Anti-tuberculosis drug-induced liver injury (ATT-DILI) — NEW (batch N-265, 22 Dec 2026). Related: tb-adult, tb-child, dili-adult, abnormal-lfts, latent-tb-infection, hiv-tb-coinfection, hepatitis-adult, drug-resistant-tb, acute-liver-failure-adult, tb-pregnancy. Sources (search summaries): ATS 2006 statement on hepatotoxicity of antituberculosis therapy (thoracic.org): rechallenge with ALT &gt; 2× fall on stopping is strongest diagnostic confirmation; ATS stop if ALT 3–5× ULN with symptoms, all experts stop at &gt; 5× ULN or jaundice; rechallenge cohorts (BMC Infect Dis 2017 and others): 80–90% tolerate rechallenge; caution with pyrazinamide rechallenge; LiverTox isoniazid (up to 80% tolerate reintroduction); SAHCS AT-DILI guideline (ALT &gt; 120 or &gt; 3× ULN with symptoms). Specific reintroduction sequence, interim regimen and monitoring schedule recalled (BTS 1998, WHO 2022 handbook), marked. Calculator: attdilicalc. */
registerPage({
id: "att-hepatotoxicity",
title: "Anti-tuberculosis drug-induced liver injury (ATT-DILI)",
subtitle: "The commonest serious adverse effect of first-line TB treatment (2–28% depending on population and definition). Isoniazid, rifampicin and pyrazinamide are hepatotoxic; ethambutol is not. Risk factors: older age, female sex, malnutrition and low albumin, alcohol, chronic hepatitis B or C, HIV, pre-existing liver disease, slow acetylator status (NAT2), pregnancy and postpartum, concomitant hepatotoxic drugs. Baseline: LFT (ALT, bilirubin), hepatitis B and C serology and HIV test before starting; monitor LFT in high-risk patients (every 2–4 weeks in the first 2 months); educate all patients to stop and report symptoms (nausea, vomiting, abdominal pain, dark urine, jaundice). Definition and when to stop (ATS 2006 / BTS / WHO): ALT 3 times ULN or more WITH symptoms (or jaundice), OR ALT 5 times ULN or more without symptoms: STOP the hepatotoxic drugs; Bilirubin over 2 times ULN (jaundice): stop; Asymptomatic ALT rise under 3–5 times ULN is common (adaptation): continue with closer monitoring; After stopping: Exclude other causes: viral hepatitis (A, B, C, E), alcohol, other drugs, biliary disease; If the TB is severe or infectious, give a non-hepatotoxic interim regimen while waiting: ethambutol plus a fluoroquinolone (levofloxacin or moxifloxacin) plus streptomycin or amikacin (or linezolid), with specialist advice; Reintroduce when ALT is under 2 times ULN and bilirubin is normal: sequentially, one drug at a time, every 3–7 days, checking LFT before each addition. A common sequence: rifampicin (with ethambutol) first, then isoniazid; reconsider pyrazinamide (often omitted after severe DILI, extending treatment to 9 months of RH(E)). Most patients tolerate rechallenge (about 80–90%); If a drug causes recurrence, leave it out and build an alternative regimen (specialist); Severe DILI (INR rise, encephalopathy) means acute liver failure: transfer to a liver unit and never rechallenge the culprit.",
age: "All ages (higher risk older adults)", specs: ["id","gi","resp"],
keywords: ["anti tuberculosis drug induced liver injury","ATT hepatotoxicity","isoniazid rifampicin pyrazinamide hepatitis","ALT 3 times 5 times ULN TB drugs","stop TB treatment jaundice","sequential reintroduction TB drugs","rechallenge TB drugs","non hepatotoxic TB regimen ethambutol levofloxacin","TB treatment hepatitis B","slow acetylator NAT2","LFT monitoring TB treatment","pyrazinamide omission"],
related: ["tb-adult","tb-child","dili-adult","abnormal-lfts","latent-tb-infection","hiv-tb-coinfection","hepatitis-adult","drug-resistant-tb","acute-liver-failure-adult","tb-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">On TB treatment: stop isoniazid, rifampicin and pyrazinamide if ALT ≥ 3× ULN with symptoms/jaundice or ≥ 5× ULN without; exclude viral hepatitis; use an interim non-hepatotoxic regimen (ethambutol + fluoroquinolone + injectable/linezolid) if TB is severe; reintroduce one drug at a time when ALT &lt; 2× ULN (rifampicin, then isoniazid, often omitting pyrazinamide).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Culprits</h4><p>H, R, Z.</p></div>
<div><h4>Stop</h4><p>ALT 3× + sx / 5×.</p></div>
<div><h4>Exclude</h4><p>Viral hepatitis.</p></div>
<div><h4>Interim</h4><p>E + FQ.</p></div>
<div><h4>Restart</h4><p>ALT &lt; 2×.</p></div>
<div><h4>Order</h4><p>R → H (± Z).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's National TB Programme manages DILI with sequential reintroduction — check hepatitis B status (endemic) at baseline, counsel patients to stop and report jaundice or vomiting, and avoid alcohol (ara) during treatment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, usually reversible, occasionally fatal ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Toxic metabolites (isoniazid acetylhydrazine), immune mechanisms; rifampicin enzyme induction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reintroduction order; full-dose vs escalating rechallenge.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nausea, vomiting, anorexia, abdominal pain, jaundice, dark urine.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral hepatitis, alcohol, IRIS, TB of liver, biliary obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ALT, bilirubin, INR, albumin; HAV/HBV/HCV/HEV serology; US.</li></ul>
` },

{ id: "staging", title: "ATT-DILI tool", html: `
<p>Enter ALT, bilirubin and symptoms: the tool advises stop/continue/reintroduce.</p>
<div class="calc" data-calc="attdilicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop, interim regimen, sequential reintroduction.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("rifampicin")}; ${dr("isoniazid")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}; ${dr("levofloxacin")}; ${dr("linezolid")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hepatitis B carriers: monitor closely; consider antiviral.</li><li>Pregnancy: higher risk; continue with monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Week 3, ALT 4× ULN, vomiting", "Stop HRZ; interim regimen if smear-positive"],["ALT 2.5× ULN, asymptomatic", "Continue, repeat LFT in 1–2 weeks"],["Jaundice, INR 2.2, confusion", "Acute liver failure — liver unit"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Acute liver failure, treatment interruption, drug resistance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFT before each reintroduction step and during treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal LFT on ATT", [F.s("ALT, bilirubin, symptoms"), F.a, F.d("ALT ≥ 3× + symptoms, ≥ 5×, or jaundice?"), F.b([["Yes", F.e("Stop HRZ, interim, reintroduce when < 2×")], ["No", F.e("Continue, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping for mild ALT rise", "Treatment interruption", "Use thresholds"],["Restarting all drugs together", "Can't identify culprit", "One at a time"],["Not testing hepatitis B", "Missed flare", "Baseline serology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Non-hepatotoxic first-line drug?", "Ethambutol.")}
${qa("Intern/MO", "Stop threshold without symptoms?", "ALT ≥ 5× ULN.")}
${qa("Specialist", "Reintroduce when?", "ALT &lt; 2× ULN, normal bilirubin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ATS. Hepatotoxicity of antituberculosis therapy (2006) (via search summary). <a href="https://www.thoracic.org/statements/resources/mtpi/hepatotoxicity-of-antituberculosis-therapy.pdf" target="_blank" rel="noopener">ATS</a></li>
<li id="ref-2">Rechallenge outcomes after TB-DILI (BMC Infect Dis 2017) (via search summary). <a href="https://link.springer.com/content/pdf/10.1186/s12879-017-2330-z.pdf" target="_blank" rel="noopener">BMC</a></li>
<li id="ref-3">LiverTox: Isoniazid (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK548754" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Stop thresholds, rechallenge tolerance", "<span class='warn'>Search summary</span>", "ATS 2006, cohorts"],["Sequence, interim regimen, monitoring", "<span class='warn'>Recalled</span>", "Check national TB guideline"],["Calculator", "<span class='pass'>Tested</span>", "attdilicalc"]], "qc")}
` }
]
});
