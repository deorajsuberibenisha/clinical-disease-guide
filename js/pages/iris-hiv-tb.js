/* Immune reconstitution inflammatory syndrome (IRIS) in HIV, especially TB-IRIS — NEW (batch N-130, 16 Dec 2026). Related: hiv-adult, tb-adult, cryptococcosis, tb-pregnancy, meningitis-adult. Sources (search summaries): INSHI consensus definitions via PMC6181275 (paradoxical vs unmasking; usually within 3 months, mostly first month; risk — low CD4, short TB-to-ART interval; ART within 2 weeks if CD4 < 50 may increase IRIS), PredART trial protocol PMC5020311 and review (prednisone 40 mg × 2 weeks then 20 mg × 2 weeks with ART for CD4 < 100 within 30 days — ~30% reduction), MSF clinical guideline 12.5 IRIS (prednisolone 1.5 mg/kg × 2 weeks then 0.75 mg/kg × 2 weeks; unmasking — start TB treatment, continue ART except life-threatening IRIS). Marked: TB meningitis and cryptococcal ART deferral (not verified in summaries — WHO practice), dolutegravir dosing (expert). No image used. */
registerPage({
id: "iris-hiv-tb",
title: "IRIS in HIV (TB-IRIS)",
subtitle: "Weeks after starting ART, a recovering immune system can attack infections such as TB, causing fever, swollen nodes or worsening chest signs even though treatment is working. It is common when CD4 is very low. Exclude other causes, keep ART going, and treat with prednisolone.",
age: "Adults and children with HIV", specs: ["id","medicine"],
keywords: ["IRIS","immune reconstitution inflammatory syndrome","TB-IRIS","paradoxical TB reaction","unmasking TB","ART timing TB","prednisone IRIS prophylaxis"],
related: ["hiv-adult","tb-adult","cryptococcosis","tb-pregnancy","meningitis-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Paradoxical</b> (TB worsens after ART) or <b>unmasking</b> (TB appears after ART), usually within 3 months (INSHI).${r(1)} Risk: low CD4 and early ART. Prophylactic prednisone for CD4 &lt; 100 starting ART within 30 days; treatment prednisolone 1.5 mg/kg then taper; keep ART (PredART; MSF).${r(1)}</p>
<div class="glance">
<div><h4>When</h4><p>Weeks 1–12.</p></div>
<div><h4>Risk</h4><p>CD4 < 100.</p></div>
<div><h4>Exclude</h4><p>Other causes.</p></div>
<div><h4>Treat</h4><p>Prednisolone.</p></div>
<div><h4>ART</h4><p>Continue.</p></div>
<div><h4>Prevent</h4><p>Prednisone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HIV care is provided through Bhutan's national programme with TLD as first-line ART ${LB.loc()}. TB–HIV co-infected patients should start ART early with IRIS counselling ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types (INSHI)", html: `
${tbl(["Type", "Meaning"], [["Paradoxical", "Known TB worsens after ART"],["Unmasking", "New TB inflamed after ART"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Recovering immunity reacts to antigens ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "ART timing", html: `
<p>Early ART saves lives at CD4 &lt; 50 but increases IRIS (review); TB meningitis and cryptococcal meningitis need delayed ART ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Features", html: `
<ul><li>Fever, enlarging nodes, new effusions, worsening chest X-ray, abscesses ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Exclude", html: `
${tbl(["Cause", "Action"], [["Drug-resistant TB", "Xpert/DST"],["Other OI", "Work-up"],["Poor adherence", "Ask"],["Drug reaction", "Review"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Sputum Xpert, CXR, ultrasound, aspirate nodes, CD4 and viral load ${LB.exp()}.</p>
` },

{ id: "staging", title: "IRIS tool", html: `
<p>Choose question and enter CD4: the tool advises timing, prophylaxis or treatment (INSHI; PredART; MSF).</p>
<div class="calc" data-calc="irischk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("prednisolone")} 1.5 mg/kg × 2 weeks then 0.75 mg/kg × 2 weeks (MSF).</li><li>Continue ${dr("tld")} / ART (MSF).</li><li>Prophylaxis: prednisone 40 → 20 mg over 4 weeks (PredART).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("dolutegravir"), "Twice daily with rifampicin " + LB.exp()],[dr("cotrimoxazole"), "Prophylaxis"]])}
` },

{ id: "populations", title: "Children", html: `
<p>BCG-IRIS and TB-IRIS occur; similar principles ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Week 3 of ART, fever, new nodes, on TB treatment", "Paradoxical IRIS — prednisolone"],
["Cough 4 weeks after ART, new cavity", "Unmasking TB — start TB treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway compression, raised ICP (CNS IRIS), death ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Taper steroids; watch for relapse ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Worse after ART", [F.s("Exclude other causes"), F.a, F.e("IRIS: prednisolone"), F.a, F.e("Continue ART")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Stopping ART", "Risk of death", "Continue"],
["Calling it treatment failure", "Wrong change", "Exclude properly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two IRIS types?", "Paradoxical, unmasking (INSHI).")}
${qa("Intern/MO", "Treatment?", "Prednisolone 1.5 mg/kg (MSF).")}
${qa("Specialist", "Prophylaxis?", "Prednisone for CD4 < 100 (PredART).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">INSHI definitions (PMC6181275); PredART protocol PMC5020311; MSF Clinical guidelines 12.5 IRIS — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Reviews, MSF", "<span class='warn'>Search summaries</span>", "Core"],
["Meningitis ART timing", "<span class='warn'>Expert</span>", "Not verified"],
["Calculator", "<span class='pass'>Tested</span>", "irischk"]], "qc")}
` }
]
});
