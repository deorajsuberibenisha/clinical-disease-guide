/* Hepatitis D (delta virus) in people with hepatitis B — NEW (batch N-367, 22 Dec 2026). Related: hepatitis-adult, hepatitis-b-serology, hepatitis-b-pregnancy, cirrhosis-adult, hcc-adult, hiv-adult, liver-transplant-recipient, hepatitis-child, ascites-approach, portal-vein-thrombosis. Sources (search summaries): EASL Clinical Practice Guidelines on hepatitis delta virus 2023 (J Hepatol; PubMed 37364791 — screen all HBsAg-positive people for anti-HDV at least once, repeat with ongoing risk; reflex testing not mandated; all chronic hepatitis D considered for treatment; bulevirtide); AASLD risk-based screening contrast; PMC10620035 review. Virology, co-/superinfection course, interferon, nucleos(t)ide role, vaccine prevention recalled, marked. Calculator: hdvcalc. */
registerPage({
id: "hepatitis-d",
title: "Hepatitis D (delta virus) in people with hepatitis B",
subtitle: "EASL 2023 (via search summary): test everyone who is HBsAg positive for anti-HDV at least once, and repeat if risk continues or ALT is raised; consider every person with chronic hepatitis D for antiviral treatment (bulevirtide where available). Recalled: HDV needs HBsAg to multiply, so it only occurs with hepatitis B; Co-infection (both at once) usually clears; superinfection of a hepatitis B carrier usually becomes chronic; Chronic hepatitis D is the most severe viral hepatitis — fast progression to cirrhosis and liver cancer; Confirm with HDV RNA; Nucleos(t)ide analogues treat HBV but not HDV; Peginterferon alfa for 48 weeks is the older option; HBV vaccination prevents HDV;",
age: "Adults and adolescents with hepatitis B", specs: ["gi","id","medicine"],
keywords: ["hepatitis D","hepatitis delta","HDV","delta virus","anti-HDV","HDV RNA","bulevirtide","HDV superinfection","HDV co-infection","hepatitis B with delta","severe hepatitis B","peginterferon hepatitis D"],
related: ["hepatitis-adult","hepatitis-b-serology","hepatitis-b-pregnancy","cirrhosis-adult","hcc-adult","hiv-adult","liver-transplant-recipient","hepatitis-child","ascites-approach","portal-vein-thrombosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hepatitis D is a small virus that can only infect people who already have hepatitis B (HBsAg positive); it causes the most severe form of chronic viral hepatitis, with rapid progression to cirrhosis and liver cancer, so every person with hepatitis B should have an anti-HDV antibody test at least once, a positive test is confirmed with HDV RNA, and confirmed cases need specialist assessment for treatment — while hepatitis B vaccination protects against both viruses.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Only HBsAg +.</p></div>
<div><h4>Screen</h4><p>Anti-HDV once.</p></div>
<div><h4>Confirm</h4><p>HDV RNA.</p></div>
<div><h4>Course</h4><p>Fast cirrhosis.</p></div>
<div><h4>Treat</h4><p>Bulevirtide / IFN.</p></div>
<div><h4>Prevent</h4><p>HBV vaccine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, hepatitis B is common and anti-HDV testing is not routine; send HDV tests to the national referral laboratory or abroad for hepatitis B patients with high ALT despite low HBV DNA, cirrhosis at a young age, or liver cancer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 5% of people with chronic hepatitis B worldwide have HDV; prevalence is high in Mongolia, Central Asia, parts of Africa, Pakistan and the Amazon (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective RNA virus that uses HBsAg as its envelope; liver injury is largely immune-mediated. HDV often suppresses HBV DNA.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>EASL advises screening every HBsAg-positive person; AASLD advises risk-based screening.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute: severe hepatitis, sometimes acute liver failure.</li><li>Chronic: often silent until cirrhosis, varices, ascites or liver cancer.</li><li>Clue: raised ALT with low or undetectable HBV DNA.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>HBV flare, hepatitis C/E co-infection, alcohol, fatty liver, drug-induced liver injury, autoimmune hepatitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Anti-HDV (total antibody); if positive, quantitative HDV RNA.</li><li>HBsAg level, HBeAg, HBV DNA, LFT, FBC, INR, AFP.</li><li>Fibrosis assessment (elastography, APRI/FIB-4), ultrasound.</li><li>HIV and hepatitis C tests.</li></ul>
` },

{ id: "staging", title: "HDV tool", html: `
<p>Enter findings: the tool suggests the next step.</p>
<div class="calc" data-calc="hdvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer all HDV RNA-positive patients to a hepatologist.</li><li>Bulevirtide 2 mg subcutaneous daily (where licensed), long term; peginterferon alfa 48 weeks if no contraindication.${r(1,2)}</li><li>Add a nucleos(t)ide analogue if HBV treatment criteria are met or cirrhosis is present.</li><li>Alcohol avoidance; vaccinate against hepatitis A.</li><li>Cirrhosis: 6-monthly ultrasound ± AFP, variceal screening; transplant assessment for decompensation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tenofovir_hbv")} for HBV when indicated (does not suppress HDV). Bulevirtide and peginterferon alfa are specialist-only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: interferon and bulevirtide are not used; tenofovir if HBV criteria; newborn HBV vaccine + HBIG prevents both viruses.</li><li>HIV: higher risk; treat HIV with tenofovir-containing ART.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["High ALT, HBV DNA undetectable", "Test anti-HDV"],["Young adult with HBV cirrhosis", "Test anti-HDV, refer"],["Anti-HDV positive, RNA negative", "Past infection — repeat RNA; routine HBV care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cirrhosis, liver failure, hepatocellular carcinoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFT and HDV RNA every 6 months; HCC surveillance if cirrhosis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HBsAg positive", [F.s("Anti-HDV test"), F.a, F.d("Positive?"), F.b([["Yes", F.e("HDV RNA → hepatologist")], ["No", F.e("Routine HBV care; retest if risk")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Never testing for HDV", "Missed severe disease", "Test every HBsAg +"],["Relying on tenofovir alone", "HDV not suppressed", "Refer for HDV therapy"],["Reassured by low HBV DNA", "HDV suppresses HBV", "Look at ALT, HDV"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which virus must be present for HDV?", "Hepatitis B (HBsAg).")}
${qa("Intern/MO", "Confirmatory test after positive anti-HDV?", "HDV RNA.")}
${qa("Specialist", "Entry-inhibitor drug for HDV?", "Bulevirtide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EASL Clinical Practice Guidelines on hepatitis delta virus 2023 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37364791/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Review of HDV screening and treatment (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10620035/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screening, treatment", "<span class='warn'>Search summary</span>", "EASL 2023"],["Virology, course, doses", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hdvcalc"]], "qc")}
` }
]
});
