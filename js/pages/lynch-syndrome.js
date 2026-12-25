/* Lynch syndrome — NEW (batch N-253, 22 Dec 2026). Related: colorectal-cancer-adult, endometrial-cancer, colorectal-polyps, cancer-screening-adult, genetic-counselling, hereditary-breast-ovarian-cancer, ovarian-cancer, gastric-cancer-adult, bladder-kidney-cancer, postmenopausal-bleeding. Sources: no search run for this topic this batch — content recalled from BSG/ACPGBI/UKCGG 2019 guidelines on hereditary CRC (Monahan et al., Gut 2020), NICE DG27 (2017) and DG42 (2020) universal MMR testing, NICE NG151 (aspirin in Lynch), CAPP2 trial (Burn et al.), Manchester International Consensus Group gynaecological guidance (2019), PLSD risk data, marked. Calculator: lynchcalc. */
registerPage({
id: "lynch-syndrome",
title: "Lynch syndrome",
subtitle: "Lynch syndrome is autosomal dominant: germline mismatch repair (MMR) gene variants in MLH1, MSH2, MSH6, PMS2 or EPCAM. It affects about 1 in 300 people and is the commonest hereditary colorectal cancer syndrome. Most carriers are undiagnosed. Lifetime cancer risks vary by gene (highest for MLH1 and MSH2): Colorectal cancer up to about 50%; Endometrial cancer up to about 50% (often the sentinel cancer in women); Ovarian, gastric, small bowel, urothelial (upper tract), pancreatic, biliary and brain cancers; sebaceous skin tumours (Muir–Torre); Identification: Universal tumour testing of ALL colorectal and endometrial cancers (NICE DG27, DG42) with MMR immunohistochemistry or MSI; If MLH1 is lost, check BRAF V600E or MLH1 promoter hypermethylation to exclude sporadic cases; Then germline testing; Amsterdam II criteria (3-2-1: 3 relatives, 2 generations, 1 under 50) and revised Bethesda are now mainly historical or family-history tools; Cascade testing of relatives; Management (BSG/ACPGBI/UKCGG 2019, NCCN): Colonoscopy every 2 years from age 25 (MLH1, MSH2) or 35 (MSH6, PMS2) (UK); NCCN: every 1–2 years from 20–25; Aspirin 75 mg daily (150 mg if BMI is 30 or more) reduces colorectal cancer: in CaPP3 the lowest dose protected as well as 600 mg; start about 5 years before the first colonoscopy (UK advice, updated December 2026; replaces the older 150–300 mg); Risk-reducing hysterectomy and bilateral salpingo-oophorectomy after childbearing (around age 35–40; not PMS2 before 50); until then, gynaecological symptom awareness; Consider H. pylori testing and gastric surveillance by risk; Immunotherapy (checkpoint inhibitors) is highly effective for MMR-deficient cancers;",
age: "Adults", specs: ["onc","gi"],
keywords: ["Lynch syndrome","HNPCC","mismatch repair MLH1 MSH2 MSH6 PMS2 EPCAM","universal tumour MMR testing","microsatellite instability MSI","BRAF MLH1 hypermethylation","Amsterdam II criteria","colonoscopy every 2 years Lynch","aspirin CAPP2 Lynch","risk-reducing hysterectomy BSO","endometrial cancer Lynch","checkpoint inhibitor dMMR"],
related: ["colorectal-cancer-adult","endometrial-cancer","colorectal-polyps","genetic-counselling","hereditary-breast-ovarian-cancer","ovarian-cancer","gastric-cancer-adult","bladder-kidney-cancer","postmenopausal-bleeding"],
updated: "25 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Test every colorectal and endometrial cancer for MMR deficiency (IHC/MSI → BRAF/methylation if MLH1 lost → germline); Lynch carriers need 2-yearly colonoscopy (from 25 for MLH1/MSH2, 35 for MSH6/PMS2), daily aspirin, risk-reducing hysterectomy and BSO after childbearing, and cascade testing of relatives; dMMR cancers respond well to immunotherapy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Test</h4><p>All CRC/EC.</p></div>
<div><h4>MLH1 loss</h4><p>BRAF/methyl.</p></div>
<div><h4>Colonoscopy</h4><p>2-yearly.</p></div>
<div><h4>Aspirin</h4><p>75 mg daily (150 if BMI ≥ 30).</p></div>
<div><h4>Women</h4><p>TAH-BSO.</p></div>
<div><h4>Family</h4><p>Cascade.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Germline testing is done via referral laboratories abroad — MMR immunohistochemistry on tumours may be available at JDWNRH pathology; a strong family history of young colorectal/endometrial cancer should prompt colonoscopy surveillance of relatives ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, underdiagnosed, preventable cancer syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Second-hit loss of MMR → microsatellite instability → accelerated adenoma–carcinoma progression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Colonoscopy start age and interval (UK vs US).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Young-onset right-sided CRC, endometrial cancer, family clustering.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>FAP, MUTYH polyposis, sporadic MSI-high cancer, familial CRC type X.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Tumour IHC/MSI, BRAF/methylation, germline panel.</li></ul>
` },

{ id: "staging", title: "Lynch tool", html: `
<p>Enter gene and age: the tool gives a surveillance plan.</p>
<div class="calc" data-calc="lynchcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surveillance, aspirin, surgery, cascade.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")} 75 mg daily, or 150 mg daily if BMI is 30 or more; start about 5 years before the first colonoscopy (about age 20 for MLH1/MSH2, 30 for MSH6/PMS2) if there is no ulcer, bleeding risk or allergy.${r(4,5)} Older advice was 150–300 mg; in the CaPP3 trial (600, 300 or 75–100 mg) the lowest dose worked as well, and 600 mg is not used outside research.${r(4,5)} Checkpoint inhibitors (oncology).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy wish: delay RR surgery; surveillance.</li><li>PMS2: lower risk, later surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CRC at 42, MLH1/PMS2 loss, BRAF wild-type", "Germline testing"],["MSH2 carrier woman, 38, family complete", "Offer TAH-BSO"],["MLH1 loss, BRAF V600E", "Likely sporadic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Metachronous cancers, surgical menopause.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2-yearly colonoscopy; family registry.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CRC or endometrial cancer", [F.s("MMR IHC/MSI"), F.a, F.d("dMMR, not sporadic?"), F.b([["Yes", F.e("Germline test → Lynch plan")], ["No", F.e("Sporadic; family history review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing only young patients", "Missed carriers", "Universal testing"],["No cascade testing", "Preventable cancers", "Genetics referral"],["Ignoring endometrial risk", "Missed cancer", "RR surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Autosomal dominant.")}
${qa("Intern/MO", "Colonoscopy interval?", "Every 2 years (UK).")}
${qa("Specialist", "Chemoprevention?", "Aspirin 75 mg daily, 150 mg if BMI is 30 or more (CaPP3).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Monahan KJ, et al. BSG/ACPGBI/UKCGG hereditary CRC guidelines (Gut 2020) (recalled, not searched). <a href="https://gut.bmj.com/content/69/3/411" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-2">NICE DG27. Molecular testing for Lynch syndrome in CRC (recalled). <a href="https://www.nice.org.uk/guidance/dg27" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG151. Colorectal cancer — aspirin in Lynch (recalled). <a href="https://www.nice.org.uk/guidance/ng151" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-4">Lynch Syndrome UK. Aspirin and Lynch syndrome: your questions answered. Updated December 2026. <a href="https://lynchsyndromeuk.org/news/aspirin-and-lynch-syndrome-your-questions-answered/" target="_blank" rel="noopener">Lynch Syndrome UK</a></li>
<li id="ref-5">Burn J, Bishop DT. Is less more? An update on aspirin for cancer prevention in Lynch syndrome (CaPP). Int J Cancer 2026. <a href="https://doi.org/10.1002/ijc.70714" target="_blank" rel="noopener">DOI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Testing, surveillance, prevention", "<span class='warn'>Recalled</span>", "Not searched — review"],["Aspirin dose","<span class='pass'>Checked</span>","25 Dec 2026: current UK advice and CaPP3"],["Calculator", "<span class='pass'>Tested</span>", "lynchcalc"]], "qc")}
` }
]
});
