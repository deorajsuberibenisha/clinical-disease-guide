/* Hereditary breast and ovarian cancer (BRCA1/2) — NEW (batch N-192, 22 Dec 2026). Related: breast-cancer-adult, ovarian-adult, pancreatic-cancer, prostate-cancer-adult, colorectal-polyps, cancer-survivorship, menopause-adult, benign-breast, contraception-adult. Sources (search summaries): NCCN Guidelines Insights: Genetic/Familial High-Risk Assessment: Breast, Ovarian, and Pancreatic v2.2024 (PubMed 37856201; 2021 PubMed 33406487; NCCN patient guide; NCCN 2026 course slide; Henry Ford summary): BRCA1/2 P/LP carriers have excessive breast and ovarian risk warranting intensive screening and preventive strategies. CDC Bring Your Brave HCP education: earlier/more frequent/MRI screening; NCCN breast screening for carriers. GeneReviews BRCA1/2 HBOC (NBK1247; PubMed 20301425): suspect with ≥ 2 breast cancers in relatives (one ≤ 50), ≥ 3 at any age, known familial variant; bilateral mastectomy considered; PARP inhibitors in BRCA tumours. Lifetime risks, MRI from 25 and mammography 30–75, RRSO 35–40 (BRCA1)/40–45 (BRCA2), RRM, tamoxifen chemoprevention, HRT after RRSO to 51, prostate screening from 40 in BRCA2, pancreatic surveillance if family history, NICE 10% carrier probability threshold, testing all ovarian cancers and TNBC recalled, marked. Calculator: hboccheck. */
registerPage({
id: "hereditary-breast-ovarian-cancer",
title: "Hereditary breast and ovarian cancer (BRCA1/2)",
subtitle: "Hereditary breast and ovarian cancer (HBOC) is mainly due to pathogenic variants in BRCA1 and BRCA2, with PALB2, CHEK2, ATM, RAD51C/D and others less often. BRCA carriers have a lifetime breast cancer risk of about 60–70% and an ovarian cancer risk of about 40% (BRCA1) or 15–20% (BRCA2). There are also raised risks of prostate, pancreatic and male breast cancer. Suspect HBOC with early-onset or multiple breast cancers in a family, any ovarian cancer, male breast cancer, triple-negative breast cancer, Ashkenazi ancestry or a known familial variant, and refer for genetic counselling and testing. Management (NCCN) is intensive surveillance (annual MRI from ~25, mammography from 30), risk-reducing mastectomy and risk-reducing salpingo-oophorectomy (about 35–40 for BRCA1, 40–45 for BRCA2), cascade testing of relatives, and PARP inhibitors in treatment.",
age: "Adults (testing from 18)", specs: ["onc","obg","surg"],
keywords: ["hereditary breast and ovarian cancer","HBOC","BRCA1","BRCA2","PALB2","genetic testing breast cancer","risk-reducing mastectomy","risk-reducing salpingo-oophorectomy","RRSO","breast MRI screening","PARP inhibitor","cascade testing family"],
related: ["breast-cancer-adult","ovarian-adult","pancreatic-cancer","prostate-cancer-adult","colorectal-polyps","cancer-survivorship","menopause-adult","benign-breast","contraception-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BRCA carriers have excessive breast and ovarian risk — intensive screening and prevention;${r(1)} suspect with ≥ 2 relatives with breast cancer (one ≤ 50) or ≥ 3 at any age;${r(2)} MRI-based screening and risk-reducing surgery.${r(3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Young/multiple cases.</p></div>
<div><h4>Test</h4><p>Genetic counselling.</p></div>
<div><h4>Screen</h4><p>MRI from 25.</p></div>
<div><h4>Ovary</h4><p>RRSO 35–45.</p></div>
<div><h4>Breast</h4><p>Consider RRM.</p></div>
<div><h4>Family</h4><p>Cascade.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Germline testing is usually sent abroad; take a three-generation family history in every breast and ovarian cancer patient and refer suitable families ${LB.loc()}. Where MRI is limited, annual clinical examination with ultrasound/mammography and risk-reducing salpingo-oophorectomy after childbearing are practical priorities ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>BRCA variants in ~1 in 400 (higher in founder populations); ~5–10% of breast and ~15–20% of ovarian cancers are hereditary ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>BRCA1/2 mediate homologous recombination DNA repair; loss of second allele → genomic instability; basis for PARP inhibitor synthetic lethality.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Testing thresholds (NCCN criteria vs NICE 10% probability); RRSO timing.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Family clusters of breast (early, bilateral, male), ovarian/tubal/peritoneal, pancreatic and prostate cancer; triple-negative breast cancer (BRCA1).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other hereditary syndromes: Lynch (ovarian/endometrial), Li-Fraumeni (TP53), Cowden (PTEN), PALB2; sporadic clustering.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Three-generation pedigree; risk models (CanRisk/BOADICEA).</li><li>Germline multigene panel after counselling.</li><li>Tumour BRCA testing for treatment decisions.</li></ul>
` },

{ id: "staging", title: "HBOC tool", html: `
<p>Tick family features: the tool flags referral for genetic testing.</p>
<div class="calc" data-calc="hboccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Screening: annual breast MRI from ~25, add mammography from 30; clinical exam.${r(3)}</li><li>RRSO at 35–40 (BRCA1) or 40–45 (BRCA2) after childbearing; HRT until natural menopause age if no breast cancer.</li><li>Discuss risk-reducing bilateral mastectomy.${r(2)}</li><li>Chemoprevention (tamoxifen) option.</li><li>Men: breast awareness, prostate screening from 40 (BRCA2).</li><li>Cascade testing of relatives; PARP inhibitors in BRCA-associated cancers.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Tamoxifen, olaparib and other PARP inhibitors (plain text); HRT after RRSO.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: screening by ultrasound; MRI postpartum.</li><li>Young women: fertility preservation before RRSO.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 30, mother ovarian ca at 48, aunt breast ca at 40", "Genetic referral"],["BRCA1 carrier 38, family complete", "Offer RRSO"],["Triple-negative breast cancer at 42", "Germline testing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Surgical menopause (bone, CV), psychological distress, insurance concerns.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual screening; review risk-reducing options at life stages.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Family history of breast/ovarian cancer", [F.s("Pedigree; criteria"), F.a, F.d("Meets testing criteria?"), F.b([["Yes", F.e("Counselling + germline test")], ["No", F.e("Population/moderate-risk screening")]]), F.e("Carrier → MRI screening, RRSO, consider RRM, cascade")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring paternal history", "Missed carriers", "Both sides"],["Not testing ovarian cancer patients", "Missed family + PARP", "Test all"],["Delaying RRSO in BRCA1", "Ovarian cancer", "35–40"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two main genes?", "BRCA1 and BRCA2.")}
${qa("Intern/MO", "Most effective ovarian cancer prevention?", "Risk-reducing salpingo-oophorectomy.")}
${qa("Specialist", "Drug class exploiting HR deficiency?", "PARP inhibitors.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NCCN Guidelines Insights: Genetic/Familial High-Risk Assessment: Breast, Ovarian, and Pancreatic v2.2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37856201/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">GeneReviews: BRCA1- and BRCA2-associated HBOC (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1247/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">CDC. Bring Your Brave: strategies for managing risk (via search summary). <a href="https://www.cdc.gov/bring-your-brave/hcp/education/strategies-for-managing-risk.html" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Carrier risk framing, suspicion criteria, PARP, mastectomy", "<span class='warn'>Search summary</span>", "NCCN/GeneReviews/CDC"],["Risk %, RRSO ages, MRI ages", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hboccheck"]], "qc")}
` }
]
});
