/* Prenatal screening and diagnosis for fetal chromosomal and structural anomalies — NEW (batch N-277, 22 Dec 2026). Related: antenatal-care, down-child, trisomy-13-18, sex-chromosome-disorders, microdeletion-syndromes, neural-tube-defects, genetic-counselling, chd-child, abortion-care, miscarriage-preg. Sources (search summaries): ACOG Practice Bulletin No. 226: Screening for fetal chromosomal abnormalities (Obstet Gynecol 2020; PMID 32804883): replaces PB 163; discuss screening and diagnostic testing with all patients regardless of age or risk, in every pregnancy; cfDNA is an option for all; cfDNA detection for trisomy 21 ~99% with low screen-positive rate from ~9–10 weeks (OBG Management summary of the PB table); combined first-trimester screening requires NT. Combined/quad detection rates, NT 3.5 mm threshold, procedure risks, microarray, soft markers and counselling recalled, marked. Calculator: prenatalcalc. */
registerPage({
id: "prenatal-screening",
title: "Prenatal screening and diagnosis for fetal chromosomal and structural anomalies",
subtitle: "Offering pregnant women information and choice about testing for fetal aneuploidy (trisomy 21, 18, 13 and sex chromosome conditions) and structural anomalies. Screening and diagnostic options should be discussed with ALL pregnant patients, whatever their age or baseline risk, in every pregnancy (ACOG Practice Bulletin 226, 2020). Testing is voluntary; non-directive counselling is essential. Screening tests (estimate risk; positive results need diagnostic confirmation): Cell-free DNA (cfDNA, NIPT): maternal blood from about 9–10 weeks. The most sensitive screen for trisomy 21 (detection about 99%, low screen-positive rate), lower for trisomy 18 and 13 and sex chromosomes. Positive predictive value is lower in low-risk populations. \"No result\" (low fetal fraction, more common with obesity) is associated with higher aneuploidy risk and should prompt counselling and further testing; Combined first-trimester screening (11+0 to 13+6 weeks): nuchal translucency (NT) on ultrasound plus PAPP-A and free beta-hCG, adjusted for maternal age. Detects about 82–87% of trisomy 21 at a 5% screen-positive rate. NT of 3.5 mm or more (above the 99th centile) warrants diagnostic testing offer and a detailed fetal echo, even with a normal karyotype (cardiac defects, genetic syndromes); Second-trimester serum screening (quadruple test, 15–22 weeks) for late bookers: about 80% detection; Diagnostic tests (definitive; small procedure-related miscarriage risk, under 0.5%): Chorionic villus sampling (CVS) at 11–14 weeks; Amniocentesis from 15 weeks; Karyotype, FISH or QF-PCR for rapid results, chromosomal microarray (detects small deletions; recommended for structural anomalies), exome sequencing in selected anomalies; Structural screening: first-trimester scan (dating, viability, multiple pregnancy, some major anomalies) and the detailed mid-trimester anomaly scan at 18–22 weeks (neural tube defects, heart defects, gastroschisis, renal and limb anomalies, placental site). Isolated \"soft markers\" (echogenic intracardiac focus, choroid plexus cyst, mild pyelectasis) have low significance when cfDNA is low-risk; others (thick nuchal fold, absent nasal bone, echogenic bowel, short long bones, ventriculomegaly) need further assessment. Counselling: what each test detects and does not detect; false positives and negatives; options after a high-risk result (diagnostic testing, continuing pregnancy with planning, termination where lawful); support for families; respect for decisions.",
age: "Pregnant women (all ages)", specs: ["obg"],
keywords: ["prenatal screening","NIPT cell free DNA screening","combined first trimester screening nuchal translucency PAPP-A","trisomy 21 screening","ACOG practice bulletin 226","amniocentesis chorionic villus sampling","chromosomal microarray prenatal","anomaly scan 18-22 weeks","soft markers ultrasound","nuchal translucency 3.5 mm","quadruple test","non-directive counselling prenatal"],
related: ["antenatal-care","down-child","trisomy-13-18","sex-chromosome-disorders","microdeletion-syndromes","neural-tube-defects","genetic-counselling","chd-child","abortion-care","miscarriage-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Offer every pregnant woman information and choice: cfDNA (NIPT, from ~10 weeks; ~99% detection for trisomy 21) or combined first-trimester screening (NT + PAPP-A + β-hCG at 11–14 weeks; ~85%), or quad test for late bookers; confirm any high-risk screen with CVS or amniocentesis (karyotype/microarray), never act on screening alone; NT ≥ 3.5 mm needs diagnostic testing and fetal echo; perform the 18–22 week anomaly scan; counsel non-directively.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Offer</h4><p>All women.</p></div>
<div><h4>Best screen</h4><p>cfDNA.</p></div>
<div><h4>Combined</h4><p>11–14 wk.</p></div>
<div><h4>Diagnose</h4><p>CVS/amnio.</p></div>
<div><h4>NT</h4><p>≥ 3.5 mm.</p></div>
<div><h4>Anatomy</h4><p>18–22 wk scan.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, routine antenatal ultrasound (dating and anomaly scans) is widely available, but cfDNA and serum screening are generally not offered in the public system and invasive testing is limited — counsel on what the anomaly scan can and cannot detect, and refer abnormal findings to JDWNRH obstetrics; termination is legally restricted ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Informed choice is the goal ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Aneuploidy from meiotic non-disjunction (risk rises with maternal age); placental cfDNA in maternal blood.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>cfDNA as first-line for all vs contingent screening; NT threshold for invasive testing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; markers or anomalies on scan.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Confined placental mosaicism, vanishing twin, maternal malignancy or chromosomal variants (false-positive cfDNA).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>cfDNA, combined test, quad test, anomaly scan, CVS/amniocentesis.</li></ul>
` },

{ id: "staging", title: "Prenatal screening helper", html: `
<p>Enter results: the tool interprets and suggests next steps.</p>
<div class="calc" data-calc="prenatalcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Counsel, screen by choice, confirm diagnostically.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Anti-D after invasive testing if RhD-negative (${dr("anti_d")} per local protocol).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Twins: cfDNA possible (less accurate); NT-based screening per fetus.</li><li>Obesity: higher cfDNA no-result rate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["cfDNA high-risk trisomy 21", "Offer CVS/amniocentesis before decisions"],["NT 4.2 mm, cfDNA low-risk", "Diagnostic testing with microarray, fetal echo"],["cfDNA 'no result'", "Counsel; repeat or offer diagnostic test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>False reassurance, anxiety, procedure-related miscarriage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist fetal medicine for abnormal results.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Booking visit", [F.s("Counsel on screening options"), F.a, F.d("Screen high-risk?"), F.b([["Yes", F.e("Offer CVS/amniocentesis + counselling")], ["No", F.e("Routine care + anomaly scan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating cfDNA as diagnostic", "Wrong decisions", "Confirm invasively"],["Offering only to older women", "Missed cases", "Offer to all"],["Ignoring increased NT with normal karyotype", "Missed heart defects", "Fetal echo, microarray"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Window for combined test?", "11+0 to 13+6 weeks.")}
${qa("Intern/MO", "Most sensitive screen for T21?", "Cell-free DNA.")}
${qa("Specialist", "Test for structural anomalies?", "Chromosomal microarray.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACOG Practice Bulletin 226: Screening for fetal chromosomal abnormalities (2020) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32804883/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">OBG Management supplement on NIPT and ACOG PB 226 (via search summary). <a href="https://cdn.mdedge.com/files/s3fs-public/obg_omnia-nipt_1220_supplement_final_for_web.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-3">ISUOG/FMF first-trimester screening guidance (recalled). <a href="https://www.isuog.org/clinical-resources/isuog-guidelines.html" target="_blank" rel="noopener">ISUOG</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Offer to all, cfDNA performance", "<span class='warn'>Search summary</span>", "ACOG PB 226"],["Combined/quad rates, NT, invasive tests", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "prenatalcalc"]], "qc")}
` }
]
});
