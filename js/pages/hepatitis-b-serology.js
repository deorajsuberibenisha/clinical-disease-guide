/* Hepatitis B serology: interpretation — NEW (batch N-233, 22 Dec 2026). Related: hepatitis-adult, hepatitis-child, hepatitis-b-pregnancy, hcc-adult, occupational-blood-exposure, biologic-therapy-screening, hiv-adult, liver-transplant-recipient, abnormal-lfts, antenatal-care. Sources (search summaries): CDC Interpretation and differentiation of isolated positive hepatitis B core antibody (July 2025): HBsAg−/anti-HBs−/anti-HBc+ several explanations — immune status and risk guide steps; window period ~38 days (assay- and host-dependent), HBV DNA may be detectable; CDC Serologic chart v8 (total vs IgM anti-HBc; isolated anti-HBc — resolved infection most common, false positive, low-level chronic, resolving acute); CDC STI Treatment Guidelines Table 5 (anti-HBc-only unlikely infectious except transfusion/transplant); BC viral hepatitis testing appendix 3 (occult infection; reactivation with immunosuppression); Michigan HBsAg guidance; PMC tables. WHO 2024 treatment criteria, pregnancy thresholds, immunosuppression prophylaxis rules recalled, marked. Calculator: hbsercalc. */
registerPage({
id: "hepatitis-b-serology",
title: "Hepatitis B serology: interpretation",
subtitle: "Hepatitis B markers: HBsAg: current infection (acute or chronic; chronic if present over 6 months); Anti-HBs: immunity (vaccine alone, or after recovery with anti-HBc). ≥ 10 mIU/mL is protective; Total anti-HBc: past or present exposure (never from vaccine); IgM anti-HBc: acute infection, or a flare of chronic infection; HBeAg and anti-HBe: replication phase; HBV DNA: viral load; Common patterns (CDC): All negative: susceptible, so vaccinate; Anti-HBs positive only: immune from vaccination; Anti-HBc and anti-HBs positive: resolved infection (immune; reactivation risk with immunosuppression); HBsAg, anti-HBc and IgM anti-HBc positive: acute infection; HBsAg and anti-HBc positive, IgM negative: chronic infection. Assess HBeAg, HBV DNA, ALT, fibrosis (APRI, elastography), HCC risk, HDV and HIV; treat per WHO 2024 (simplified criteria; e.g. significant fibrosis or cirrhosis, HBV DNA over 2000 IU/mL with raised ALT, coinfection, family history of HCC, pregnancy with high viral load) with tenofovir; Isolated anti-HBc: most often resolved infection with waned anti-HBs; also false positive, occult or low-level chronic infection, or the window period of acute infection (about 38 days). Check HBV DNA if immunosuppressed or liver disease; give a vaccine dose and recheck anti-HBs; Before chemotherapy, rituximab or biologics: test HBsAg and anti-HBc. HBsAg positive needs prophylactic antivirals. Anti-HBc positive alone needs prophylaxis with rituximab or HSCT, otherwise monitor HBV DNA and ALT. Pregnancy: screen HBsAg in all women. Tenofovir from 28 weeks if HBV DNA ≥ 200,000 IU/mL (or HBeAg positive). Birth-dose vaccine within 24 hours plus HBIG for babies of HBsAg-positive mothers. Healthcare workers: confirm anti-HBs response after vaccination.",
age: "All ages", specs: ["id","gi"],
keywords: ["hepatitis B serology","HBsAg","anti-HBc","IgM anti-HBc","anti-HBs","HBeAg","isolated anti-HBc","window period hepatitis B","HBV reactivation rituximab","chronic hepatitis B assessment","WHO 2024 hepatitis B","hepatitis B pregnancy tenofovir"],
related: ["hepatitis-adult","hepatitis-child","hepatitis-b-pregnancy","hcc-adult","occupational-blood-exposure","biologic-therapy-screening","hiv-adult","liver-transplant-recipient","abnormal-lfts","antenatal-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HBsAg = infection; anti-HBs = immunity; anti-HBc = exposure (IgM = acute); isolated anti-HBc is usually resolved infection; screen HBsAg + anti-HBc before immunosuppression; chronic HBV needs DNA, ALT, fibrosis and HCC assessment (WHO 2024).${r(1,2,3)}</p>
<div class="glance">
<div><h4>HBsAg</h4><p>Infected.</p></div>
<div><h4>Anti-HBs</h4><p>Immune.</p></div>
<div><h4>Anti-HBc</h4><p>Exposed.</p></div>
<div><h4>IgM</h4><p>Acute.</p></div>
<div><h4>Isolated core</h4><p>Usually resolved.</p></div>
<div><h4>Before biologics</h4><p>Test both.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hepatitis B is endemic in Bhutan (intermediate prevalence); HBsAg is part of antenatal screening and birth-dose vaccine is in the national schedule — link HBsAg-positive people to assessment and tenofovir per national viral hepatitis guidelines ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Pattern recognition guides vaccination, treatment and prophylaxis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sequential antigen and antibody appearance after infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of isolated anti-HBc.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Acute hepatitis or asymptomatic chronic carriage.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other viral hepatitis, drug-induced liver injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HBsAg, anti-HBc (total, IgM), anti-HBs, HBeAg, HBV DNA.</li><li>ALT, APRI/elastography, ultrasound, anti-HDV, HIV.</li></ul>
` },

{ id: "staging", title: "Serology tool", html: `
<p>Tick results: the tool interprets the pattern.</p>
<div class="calc" data-calc="hbsercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Vaccinate susceptibles.${r(2)}</li><li>Chronic HBV assessment and tenofovir.</li><li>Prophylaxis before immunosuppression.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tenofovir_hbv")}; ${dr("hepb_vaccine")}; ${dr("hbig")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: tenofovir if high viral load; birth dose + HBIG.</li><li>Dialysis/HCW: anti-HBs checks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isolated anti-HBc, starting rituximab", "Antiviral prophylaxis"],["HBsAg+, normal ALT, DNA 500", "Monitor 6–12-monthly, fibrosis check"],["Non-responder after 2 vaccine series", "Check HBsAg/anti-HBc; counsel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cirrhosis, HCC, reactivation hepatitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Chronic HBV: ALT/DNA 6–12-monthly; HCC surveillance if indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HBV serology", [F.s("HBsAg?"), F.a, F.d("Positive?"), F.b([["Yes", F.e("IgM anti-HBc: acute vs chronic")], ["No", F.e("Anti-HBc/anti-HBs: resolved, immune or susceptible")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Only HBsAg before rituximab", "Fatal reactivation", "Add anti-HBc"],["Vaccinating chronic carriers", "Waste, missed care", "Test first"],["Ignoring isolated anti-HBc", "Missed occult HBV", "Context, DNA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vaccine-induced pattern?", "Anti-HBs positive only.")}
${qa("Intern/MO", "Acute infection marker?", "IgM anti-HBc.")}
${qa("Specialist", "Window period?", "HBsAg gone, anti-HBs not yet — anti-HBc only (~38 days).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Interpretation of isolated positive hepatitis B core antibody (2025) (via search summary). <a href="https://cdc.gov/hepatitis-b/media/pdfs/2025/08/FINAL-7.25.25-interpretation-differentiation-isolated-positive-hepatitis-b-core-antibody.pdf" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">CDC. Hepatitis B serologic chart (via search summary). <a href="https://www.cdc.gov:443/hepatitis/HBV/PDFs/SerologicChartv8.pdf" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">BC Guidelines. Viral hepatitis testing appendix 3 (via search summary). <a href="https://www2.gov.bc.ca/assets/gov/health/practitioner-pro/bc-guidelines/viralhepatitistesting-appendix3.pdf" target="_blank" rel="noopener">BC Gov</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Patterns, isolated anti-HBc, window period", "<span class='warn'>Search summary</span>", "CDC/BC"],["WHO 2024 treatment, pregnancy, prophylaxis", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hbsercalc"]], "qc")}
` }
]
});
