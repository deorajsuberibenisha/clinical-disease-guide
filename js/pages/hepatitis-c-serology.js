/* Hepatitis C testing: serology and RNA interpretation — NEW (batch N-240, 22 Dec 2026). Related: hepatitis-adult, hepatitis-b-serology, cirrhosis-adult, hcc-adult, hiv-adult, substance-use-adult, ckd-adult, abnormal-lfts, hepatitis-child, blood-donation. Sources (search summaries): CDC Clinical screening and diagnosis for hepatitis C and MMWR 2023;72(28) updated operational guidance: start with FDA-approved HCV antibody; reactive result may reflect current infection, resolved infection or biological false positive; HCV RNA test for all antibody-reactive samples (antibody without RNA = incomplete testing); antibody reactive/RNA detected = current infection; RNA not detected = no current infection with follow-up RNA in some situations; universal screening for adults ≥ 18 and each pregnancy; trends in reflexive testing (PubMed 41964422). WHO 2022 treatment recommendations, regimens, APRI/FIB-4 thresholds, spontaneous clearance, SVR12, HCC surveillance recalled (not returned by search), marked. Calculator: hcvcalc. */
registerPage({
id: "hepatitis-c-serology",
title: "Hepatitis C testing: serology and RNA interpretation",
subtitle: "Hepatitis C testing starts with an anti-HCV antibody test. A reactive antibody means current infection, past cleared infection (about 25% clear spontaneously), or a false positive. Always follow it with HCV RNA (or core antigen), ideally as a reflex test on the same sample; Antibody reactive and RNA detected: current (chronic) infection. Assess and treat; Antibody reactive and RNA not detected: no current infection (cleared or treated). Retest RNA if exposure is ongoing or the infection is recent; Antibody non-reactive: no infection, unless exposure was within 6 months or the person is immunosuppressed or on dialysis (test RNA); Antibodies stay positive lifelong after cure. Monitor reinfection with RNA; Who to test: CDC 2020/2023: all adults at least once, and every pregnancy; WHO: high-prevalence groups and settings, including people who inject drugs, prisoners, people with HIV, people on dialysis, people who received transfusions or medical procedures in settings with poor infection control, tattoos, and children born to infected mothers; After diagnosis: Assess fibrosis (APRI over 2 or FIB-4 over 3.25 suggests cirrhosis; elastography); Test HBV (HBsAg, reactivation risk with DAAs), HIV, LFT, FBC, renal function, pregnancy status; Check drug interactions (e.g. amiodarone with sofosbuvir: bradycardia); Treatment (WHO 2022, pangenotypic DAAs for everyone aged 3 and over): sofosbuvir/velpatasvir for 12 weeks, or sofosbuvir + daclatasvir for 12 weeks (24 weeks in decompensated cirrhosis per specialist), or glecaprevir/pibrentasvir for 8 weeks. Genotyping is not needed with these regimens. Cure (SVR12) is undetectable RNA 12 weeks after the end of treatment, achieved in over 95%. Cirrhosis needs ongoing HCC ultrasound every 6 months even after cure.",
age: "Adults and children", specs: ["gi","id","medicine"],
keywords: ["hepatitis C serology","anti-HCV positive","HCV RNA reflex testing","current vs resolved hepatitis C","universal HCV screening adults","HCV antibody false positive","SVR12 cure","sofosbuvir velpatasvir","sofosbuvir daclatasvir","APRI FIB-4 cirrhosis","HCV reinfection","hepatitis C pregnancy testing"],
related: ["hepatitis-adult","hepatitis-b-serology","cirrhosis-adult","hcc-adult","hiv-adult","substance-use-adult","ckd-adult","abnormal-lfts","hepatitis-child","blood-donation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Anti-HCV reactive is not a diagnosis — always do HCV RNA; RNA detected = current infection → treat with 8–12 weeks of pangenotypic DAA (cure &gt; 95%); antibody stays positive after cure; screen all adults once and every pregnancy; cirrhosis needs HCC surveillance even after cure.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Antibody +</h4><p>Do RNA.</p></div>
<div><h4>RNA +</h4><p>Current.</p></div>
<div><h4>RNA −</h4><p>Cleared.</p></div>
<div><h4>Treat</h4><p>SOF/VEL 12 wk.</p></div>
<div><h4>Cure</h4><p>SVR12.</p></div>
<div><h4>Cirrhosis</h4><p>HCC US 6-monthly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hepatitis C testing and DAA treatment are offered through the national hepatitis programme; rapid anti-HCV tests are used for screening with confirmatory RNA at JDWNRH/RCDC — check current programme guidance for regimen availability ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A curable chronic infection, often silent until cirrhosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>RNA virus; 70–75% become chronic; fibrosis over decades.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Universal vs risk-based screening.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; fatigue, cirrhosis, extrahepatic (cryoglobulinaemia, porphyria cutanea tarda).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other causes of raised ALT; false-positive antibody.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Anti-HCV, HCV RNA.</li><li>LFT, FBC, APRI/FIB-4, HBV, HIV.</li></ul>
` },

{ id: "staging", title: "HCV result tool", html: `
<p>Enter results: the tool interprets status and next steps.</p>
<div class="calc" data-calc="hcvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat all with viraemia.${r(2)}</li><li>Confirm SVR12; HCC surveillance if cirrhotic.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sofosbuvir/velpatasvir; sofosbuvir + daclatasvir; glecaprevir/pibrentasvir (per national programme).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: test; treat after delivery (DAA in pregnancy under study).</li><li>Infants of infected mothers: RNA at 2–6 months or antibody at 18 months.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Antibody +, RNA −", "Cleared; reassure; retest if ongoing risk"],["HBsAg + with HCV", "Monitor HBV reactivation on DAA"],["On amiodarone", "Avoid sofosbuvir — bradycardia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cirrhosis, HCC, extrahepatic disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>SVR12 RNA; annual RNA if ongoing risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anti-HCV reactive", [F.s("HCV RNA"), F.a, F.d("Detected?"), F.b([["Yes", F.e("Current infection: fibrosis, treat")], ["No", F.e("No current infection")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling antibody + as infected", "Stigma", "RNA test"],["Repeating antibody after cure", "Always positive", "Use RNA"],["Stopping HCC surveillance after cure", "Missed HCC", "Continue if cirrhosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Confirm current infection?", "HCV RNA.")}
${qa("Intern/MO", "Cure definition?", "SVR12.")}
${qa("Specialist", "Antibody after cure?", "Remains positive.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical screening and diagnosis for hepatitis C (via search summary). <a href="https://www.cdc.gov/hepatitis/hcv/labtesting.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">CDC MMWR 2023. Updated operational guidance for HCV testing (via search summary). <a href="https://www.cdc.gov/mmwr/volumes/72/wr/mm7228a2.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">CDC. Testing recommendations for HCV infection (via search summary). <a href="https://www.cdc.gov/hepatitis/hcv/guidelinesc.htm" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Testing sequence, interpretation, screening", "<span class='warn'>Search summary</span>", "CDC"],["WHO regimens, APRI/FIB-4, SVR12", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hcvcalc"]], "qc")}
` }
]
});
