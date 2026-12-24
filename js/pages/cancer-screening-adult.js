/* Cancer screening — NEW (batch N-153, 22 Dec 2026, session fac334e4). Sources (search summaries): Ministry of Health Health Flagship Programme page (H. pylori screening of all 18–75-year-olds by stool antigen or urea breath test with eradication; endoscopy for 40–75 with gastric cancer risk factors; reduce gastric, cervical, breast cancer incidence/mortality); MoH Guideline for screening gastric, cervical and breast cancer 2020 (H. pylori prevalence 66–82%, virulent strains); Dorji T et al. Lancet Reg Health SE Asia 2024 (2020–2023 coverage 91.2%; H. pylori positive 32.4%; 255 gastric cancers in 53,182 endoscopies; HPV positive 9.3%; 72,283 clinical breast exams, 845 mammograms, 73 cancers); IARC chapter (14-day triple therapy, eradication confirmed after 3 months; 90.2% coverage); Int J Gynaecol Obstet 2022 (HPV vaccination since 2010 > 90% coverage; women 30–69 HPV test with LBC triage; 25–29 LBC); PMC5734451 (older programme: Pap every 3 years 25–65); Bhutan Cancer Society via news 2025 (cervical screening every 5 years from 30; mammography every 2 years over 40; clinical breast exam at cervical visits — secondary source). Marked: current post-flagship schedule (verify with MoH), colorectal screening not national (expert). */
registerPage({
id: "cancer-screening-adult",
title: "Cancer Screening in Bhutan — Stomach, Cervix and Breast",
subtitle: "Bhutan screens for its three commonest preventable cancers: H. pylori test-and-treat with endoscopy for stomach cancer, HPV testing for cervical cancer, and breast examination with mammography for breast cancer. Know who is eligible and what to do with a positive result.",
age: "Adults 18–75", specs: ["ph","onc","obg"],
keywords: ["cancer screening Bhutan","Health Flagship Programme","H. pylori screening","gastric cancer screening","cervical cancer screening","HPV DNA test","Pap smear","liquid based cytology","breast cancer screening","mammography","clinical breast examination"],
related: ["gastric-cancer-adult","cervical-cancer-adult","breast-cancer-adult","apd-adult","colorectal-cancer-adult","cancer-warning-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Stomach</b>: H. pylori test (stool antigen/breath test) for ages 18–75 with eradication; endoscopy for 40–75 with risk factors.${r(1)} <b>Cervix</b>: HPV DNA test for women 30–69 with cytology triage (LBC for 25–29).${r(2)} <b>Breast</b>: clinical breast examination with mammography for selected women (reported every 2 years over 40).${r(3,4)}</p>
<div class="glance">
<div><h4>Stomach</h4><p>H. pylori 18–75; scope 40–75 at risk.</p></div>
<div><h4>Cervix</h4><p>HPV test 30–69.</p></div>
<div><h4>Breast</h4><p>CBE ± mammogram 40+.</p></div>
<div><h4>Vaccine</h4><p>HPV since 2010.</p></div>
<div><h4>Positive</h4><p>Treat/refer, track.</p></div>
<div><h4>Symptoms</h4><p>Not screening — investigate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The 2020–2023 Health Flagship screened over 90% of the eligible population.${r(3)} Screening continues through routine services; check current eligibility and intervals with the Ministry of Health and your dzongkhag health office ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Why these three", html: `
<p>Stomach cancer is commonest in men and cervical cancer in women in Bhutan; H. pylori infection is very common and strains are virulent.${r(5,6)}</p>
` },

{ id: "patho", title: "Principles of screening", html: `
<p>Screening finds disease or precancer in people without symptoms; anyone with symptoms needs diagnostic tests, not screening ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Cervical interval", "Pap 3-yearly 25–65 (older); HPV 30–69 (flagship); 5-yearly from 30 (BCS report)", "HPV test 30–69, interval per current MoH"],["Colorectal screening", "Not a national programme", "Investigate symptoms (see colorectal-cancer-adult) " + LB.exp()]])}
` },

{ id: "presentation", title: "Who to screen", html: `
${tbl(["Cancer", "Who", "Test"], [["Stomach", "18–75", "H. pylori stool antigen/urea breath test"],["Stomach", "40–75 with risk factors", "Endoscopy + biopsy"],["Cervix", "Women 30–69", "HPV DNA (self or clinician sample), LBC triage"],["Cervix", "Women 25–29", "LBC"],["Breast", "Women (reported ≥ 40)", "Clinical breast exam; mammogram per programme"]])}
<p>${r(1,2,4)}</p>
` },

{ id: "ddx", title: "Not screening", html: `
<p>Dyspepsia with alarm features, post-coital bleeding, breast lump: investigate directly (see cancer-warning-adult).</p>
` },

{ id: "invest", title: "After a positive test", html: `
${tbl(["Result", "Next step"], [["H. pylori positive", "14-day triple therapy; confirm eradication after 3 months"],["Endoscopy abnormal", "Biopsy, treat, surveillance"],["HPV positive", "LBC triage, colposcopy ± treatment (camps)"],["Breast abnormality", "Mammogram/ultrasound, biopsy"]])}
<p>${r(6,2)}</p>
` },

{ id: "staging", title: "Screening eligibility tool", html: `
<p>Enter age and sex and tick risk factors: the tool lists the screening tests due.</p>
<div class="calc" data-calc="cascreen"></div>
` },

{ id: "manage", title: "Running screening well", html: `
<ol><li>Explain benefits, limits and what a positive result means.</li><li>Record results; track positives to treatment (loss to follow-up is the main failure) ${LB.exp()}.</li><li>Confirm H. pylori eradication.${r(6)}</li><li>Keep up HPV vaccination.${r(2)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("omeprazole"), "H. pylori triple therapy"],[dr("amoxicillin"), "H. pylori"],[dr("clarithromycin"), "H. pylori"]])}
<p>Regimen per national H. pylori protocol (see apd-adult) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<p>HIV-positive women need more frequent cervical screening ${LB.exp()}. Pregnancy: defer some tests; HPV/cytology can be done ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["45-year-old with weight loss and dyspepsia", "Not screening — urgent endoscopy"],["HPV positive, lives far from hospital", "Plan colposcopy camp/referral; track"],["H. pylori positive again after treatment", "Second-line regimen per protocol"]])}
` },

{ id: "complications", title: "Harms of screening", html: `
<p>False positives, anxiety, endoscopy complications, overdiagnosis ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat at programme intervals; surveillance after precancer treatment ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult without symptoms", [F.s("Age/sex eligible?"), F.a, F.b([["Stomach", F.e("H. pylori test ± scope")], ["Cervix", F.e("HPV test")], ["Breast", F.e("CBE ± mammogram")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening a symptomatic patient", "Delays diagnosis", "Investigate symptoms"],["Not confirming H. pylori eradication", "Persistent risk", "Test after 3 months"],["Losing HPV-positive women", "Missed precancer", "Tracking register"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bhutan's commonest cancer in men?", "Stomach cancer.")}
${qa("Intern/MO", "Cervical screening test for women 30–69?", "HPV DNA test with cytology triage.")}
${qa("Specialist", "When to confirm H. pylori eradication?", "About 3 months after treatment.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan: Health Flagship Programme — summary.</li>
<li id="ref-2">Int J Gynaecol Obstet 2022: Gender-neutral HPV elimination, Bhutan — abstract.</li>
<li id="ref-3">Dorji T et al. Population-level cancer screening in Bhutan 2020–2023. Lancet Reg Health SE Asia 2024 — summary.</li>
<li id="ref-4">Bhutan Cancer Society via Asia News Network 2025 — secondary summary.</li>
<li id="ref-5">MoH Guideline for screening of gastric, cervical and breast cancer 2020 — summary.</li>
<li id="ref-6">IARC: Gastric cancer prevention programme in Bhutan — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bhutan programme", "<span class='warn'>Search summaries</span>", "MoH, Lancet RH"],["Current intervals", "<span class='warn'>Verify</span>", "Post-flagship"],["Calculator", "<span class='pass'>Tested</span>", "cascreen"]], "qc")}
` }
]
});
