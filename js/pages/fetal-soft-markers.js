/* Isolated fetal ultrasound soft markers (second trimester) — NEW (batch N-303, 22 Dec 2026). Related: prenatal-screening, antenatal-care, down-child, trisomy-13-18, cystic-fibrosis, cytomegalovirus, fetal-growth-restriction, antenatal-hydronephrosis, genetic-counselling, chd-child. Sources (search summaries): SMFM Consult Series #57 Evaluation and management of isolated soft ultrasound markers for aneuploidy in the second trimester (2021, reaffirmed 2025, PubMed 34171388; ACOG-endorsed — no diagnostic testing solely for isolated marker after negative screen 1B; EIF and CPC normal variants; echogenic bowel → CF and CMV testing + third-trimester scan 1C; SUA no aneuploidy evaluation; offer cfDNA/quad if unscreened); Contemporary OB/GYN summaries. Nuchal fold, nasal bone, UTD, short long bones and SUA renal check recalled, marked. Calculator: softmcalc. */
registerPage({
id: "fetal-soft-markers",
title: "Isolated fetal ultrasound soft markers (second trimester)",
subtitle: "Minor ultrasound findings, usually normal variants, historically linked to aneuploidy. The SMFM Consult #57 (2021, reaffirmed 2025; ACOG-endorsed) principle: do NOT offer diagnostic testing solely for an isolated soft marker after a negative serum or cfDNA screen (GRADE 1B) (via search summary). By marker (via search summary): Echogenic intracardiac focus: normal variant if screen-negative; no echocardiogram, follow-up scan or postnatal assessment; Choroid plexus cyst: normal variant if screen-negative; Echogenic bowel: offer cystic fibrosis carrier testing and CMV evaluation, plus a third-trimester growth scan (GRADE 1C). Also consider intra-amniotic bleeding and growth restriction (recalled); Single umbilical artery: no aneuploidy evaluation; growth scan in the third trimester and check for associated anomalies, including renal (recalled); Urinary tract dilatation (mild pyelectasis): follow-up ultrasound at 32 weeks (recalled); Thickened nuchal fold or absent or hypoplastic nasal bone: carry higher risk; offer cfDNA if no prior screening, and discuss diagnostic testing (recalled); Short humerus or femur: aneuploidy screening if not done; growth scans (FGR, skeletal dysplasia); If no prior screening, offer cfDNA (or quad screen if unavailable). Multiple markers or a structural anomaly change the risk: refer to fetal medicine. Counsel carefully to avoid anxiety.",
age: "Pregnant women (18–22 week scan)", specs: ["obg"],
keywords: ["fetal soft markers","echogenic intracardiac focus","choroid plexus cyst","echogenic bowel cystic fibrosis CMV","single umbilical artery","urinary tract dilatation pyelectasis","nuchal fold nasal bone","short femur humerus","SMFM consult 57","cell-free DNA screening","anomaly scan counselling","aneuploidy risk second trimester"],
related: ["prenatal-screening","antenatal-care","down-child","trisomy-13-18","cystic-fibrosis","cytomegalovirus","fetal-growth-restriction","antenatal-hydronephrosis","genetic-counselling","chd-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A single soft marker at the anomaly scan (echogenic intracardiac focus, choroid plexus cyst, single umbilical artery) in a woman with a negative cfDNA or serum screen is a normal variant — no amniocentesis; echogenic bowel needs CF and CMV testing plus a growth scan, urinary tract dilatation a 32-week rescan, and unscreened women should be offered cfDNA; refer to fetal medicine for multiple markers or structural anomalies.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Principle</h4><p>No invasive test.</p></div>
<div><h4>EIF/CPC</h4><p>Normal variants.</p></div>
<div><h4>Bowel</h4><p>CF + CMV.</p></div>
<div><h4>SUA</h4><p>Growth scan.</p></div>
<div><h4>Unscreened</h4><p>Offer cfDNA.</p></div>
<div><h4>Multiple</h4><p>Fetal medicine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cfDNA screening is not routinely available — counsel on actual risk, avoid unnecessary referral for isolated markers, and use the anomaly scan at regional hospitals with referral to JDWNRH for structural concerns ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common findings; low significance alone ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Minor developmental variants with weak aneuploidy association.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of likelihood ratios to adjust risk.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ultrasound finding only.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Structural anomaly, growth restriction, infection, skeletal dysplasia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Review prior screening; cfDNA; CF carrier test, CMV serology for echogenic bowel; growth scans.</li></ul>
` },

{ id: "staging", title: "Soft marker tool", html: `
<p>Tick findings: the tool suggests next steps.</p>
<div class="calc" data-calc="softmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Marker-specific follow-up and counselling.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Advanced maternal age: screening status matters, not marker.</li><li>Twins: specialist review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["EIF, low-risk cfDNA", "Reassure; nothing further"],["Echogenic bowel", "CF carrier test, CMV, growth scan"],["Nuchal fold 7 mm, unscreened", "Offer cfDNA/diagnostic test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Parental anxiety; procedure-related loss if over-investigated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As per marker.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Soft marker on anomaly scan", [F.s("Prior screening result?"), F.a, F.d("Negative + isolated marker?"), F.b([["Yes", F.e("Reassure (marker-specific follow-up)")], ["No", F.e("Offer cfDNA/diagnostic; fetal medicine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Amniocentesis for isolated EIF", "Miscarriage risk", "Follow SMFM"],["Ignoring echogenic bowel", "Missed CF/CMV", "Test"],["Alarmist counselling", "Anxiety", "Explain normal variants"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "EIF in screen-negative woman?", "Normal variant.")}
${qa("Intern/MO", "Echogenic bowel tests?", "CF carrier testing and CMV.")}
${qa("Specialist", "SMFM consult number?", "#57.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SMFM Consult Series #57 soft markers (via search summary). <a href="https://www.pubmed.gov/34171388/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SMFM publication page (via search summary). <a href="https://publications.smfm.org/publications/394-society-for-maternal-fetal-medicine-consult-series-57/" target="_blank" rel="noopener">SMFM</a></li>
<li id="ref-3">Contemporary OB/GYN. Soft markers (via search summary). <a href="https://www.contemporaryobgyn.net/view/soft-markers" target="_blank" rel="noopener">Contemp OBGYN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["EIF, CPC, bowel, SUA, principle", "<span class='warn'>Search summary</span>", "SMFM #57"],["Other markers", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "softmcalc"]], "qc")}
` }
]
});
