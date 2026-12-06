/* Anal cancer. NEW disease (batch N-53, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section; anal fissure section only); NEML 2025 (fluorouracil 50 mg/mL injection). Merck Manual
   Professional, Anal Cancer (May 2025: ~10,540 US cases and ~2,190 deaths a year; HPV 16/18 > 80%; anal receptive intercourse, chronic
   fistulas, irradiated skin, leukoplakia, LGV, HIV, condyloma, smoking; AIN more common in HIV; squamous most common; bleeding with
   defecation commonest first symptom; pain, tenesmus, incomplete evacuation; DRE mass; rule out cancer with rectal bleeding even with
   obvious haemorrhoids; anoscopy and biopsy; CT chest/abdomen/pelvis, MRI or PET for staging; chemoradiation; regression continues up
   to 6 months; APR if no complete regression or recurrence; ANCHOR — treating HSIL reduced progression by 57%; screening high-risk
   people, mainly HIV, can be considered). NCI PDQ Anal Cancer Treatment HP (Feb 2025: 10,930 US cases 2025; 95% HPV-related; AJCC 8th
   staging T1 ≤ 2 cm, T2 > 2–5 cm, T3 > 5 cm, T4 adjacent organs; size and nodes prognostic; stage I–III definitive chemoradiation with
   5-FU and mitomycin; ACT I: 45 Gy in 20–25 fractions, 5-FU 750 mg/m2/day × 5 days or 1,000 mg/m2/day × 4 days in first and last
   weeks, mitomycin 12 mg/m2 day 1; local failure 36% vs 59% with chemo; RTOG 98-11 colostomy-free survival 71% vs 59% with mitomycin;
   ACT II complete remission 90.5% mitomycin vs 89.6% cisplatin; assess complete response after 26 weeks; small perianal tumours not
   involving sphincter — local excision; APR salvage for residual disease; 5-year survival > 85% early stage, > 50% node-positive
   without organ invasion; follow-up rectal exam every 3 months for 2 years; metastatic — carboplatin + weekly paclitaxel (InterAACT
   median OS 20 vs 12.3 months), nivolumab or pembrolizumab responses 24% and 17%). */
registerPage({
id: "anal-cancer",
title: "Anal Cancer",
subtitle: "An HPV-driven squamous cancer of the anal canal and anal margin. It bleeds and hurts like piles, so it is easily missed — every anal bleed or lump that does not settle needs a proper look and a biopsy. Most patients are cured with chemoradiation (5-FU + mitomycin + radiotherapy) and keep their anus; surgery with a permanent colostomy is kept for cancer that persists or returns.",
age: "Adults, usually over 50; people with HIV at higher risk", specs: ["surg", "medicine"],
keywords: ["anal cancer", "anal canal carcinoma", "anal squamous cell carcinoma", "anal margin cancer", "anal intraepithelial neoplasia", "AIN", "rectal bleeding lump", "piles not healing", "HPV anal", "HIV anal cancer", "Nigro chemoradiation", "mitomycin", "abdominoperineal resection"],
related: ["haemorrhoids-adult", "anal-fissure", "perianal-abscess", "colorectal-cancer-adult", "hiv-adult", "sti-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">About 95% of anal cancers are HPV-related (NCI);${r(3)} HPV 16 and 18 cause over 80% (Merck).${r(2)}</p>
<div class="glance">
<div><h4>First sign</h4><p>Bleeding with defecation (Merck); pain, lump, tenesmus.</p></div>
<div><h4>Trap</h4><p>"Piles" — rule out cancer even with obvious haemorrhoids (Merck).</p></div>
<div><h4>Diagnose</h4><p>DRE, anoscopy, biopsy; feel the groins.</p></div>
<div><h4>Treat</h4><p>Chemoradiation: 5-FU + mitomycin + radiotherapy (NCI).</p></div>
<div><h4>Judge response</h4><p>At 26 weeks — tumours keep shrinking (NCI).</p></div>
<div><h4>Outcome</h4><p>Early stage 5-year survival &gt; 85% (NCI).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. In Bhutan most anal bleeding is treated as haemorrhoids or fissure (STG) — but a fissure or "pile" that is hard, ulcerated, not healing, or in someone with HIV needs a rectal examination, proctoscopy and biopsy. Fluorouracil is on the NEML; chemoradiation is given at referral centres. HPV vaccination is in Bhutan's schedule.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Histology", "Squamous cell carcinoma (incl. basaloid/cloacogenic) most common; adenocarcinoma, melanoma rare (Merck; NCI)"],
["Precursor", "Anal intraepithelial neoplasia / HSIL — more common in HIV (Merck)"],
["Risks", "HPV, receptive anal intercourse, many partners, HIV, chronic fistula, smoking, condyloma (Merck; NCI)"],
["Nodes", "Inguinal, mesorectal, iliac"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Anal cancer", [F.s("Persistent HPV 16/18"), F.a, F.e("Anal HSIL (AIN)"), F.a, F.e("Invasive squamous carcinoma"), F.a, F.e("Local spread; inguinal and pelvic nodes")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NCI", "This guide"], [
["Response assessment", "Regression continues up to 6 months", "Assess complete response after 26 weeks", "Do not operate before 6 months for slow regression"],
["Screening HIV", "Can be considered (ANCHOR: 57% less progression)", "Not stated", "Discuss for people with HIV"],
["Chemotherapy partner", "Not specified", "Mitomycin or cisplatin equal response (ACT II)", "Mitomycin standard"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Bleeding", "Commonest first symptom"],
["Pain, tenesmus", "Incomplete evacuation"],
["Mass", "Palpable on DRE"],
["Groin nodes", "Examine and biopsy palpable nodes (NCI)"],
["None", "Some patients asymptomatic"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Haemorrhoids", "Soft, reducible; biopsy if hard or ulcerated"],
["Anal fissure", "Posterior midline, painful; heals"],
["Perianal abscess/fistula", "Acute pain, fever; chronic fistula itself is a risk"],
["Rectal adenocarcinoma", "Higher; colonoscopy"],
["Condyloma", "Warts — biopsy atypical areas"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Purpose"], [
["DRE, anoscopy, biopsy", "Diagnosis (Merck)"],
["Colonoscopy / sigmoidoscopy", "If extends to rectum or colorectal symptoms (Merck)"],
["MRI pelvis", "Local stage"],
["CT chest/abdomen/pelvis or PET", "Exclude metastases (Merck)"],
["HIV test", "Risk factor; affects treatment tolerance (NCI)"]])}
` },

{ id: "staging", title: "Anal cancer stage and plan", html: `
<p>Enter tumour size and choose nodes and spread; the tool gives the AJCC stage and the NCI treatment pathway, with ACT I chemotherapy doses by body surface area.</p>
<div class="calc" data-calc="analstage"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Stage I–III</b>: definitive chemoradiation with fluorouracil + mitomycin (NCI).${r(3)} ACT I: 45 Gy in 20–25 fractions; 5-FU 750 mg/m²/day × 5 days (or 1,000 mg/m²/day × 4 days) in the first and last weeks; mitomycin 12 mg/m² on day 1.</li>
<li>Alternatives: capecitabine + mitomycin, or 5-FU + cisplatin with radiotherapy (NCI).</li>
<li><b>Small perianal tumours not involving the sphincter</b>: local excision (NCI).</li>
<li><b>Residual or recurrent disease</b> (after 26 weeks): abdominoperineal resection (NCI; Merck).</li>
<li><b>Metastatic</b>: carboplatin + weekly paclitaxel (InterAACT); checkpoint inhibitors (NCI).</li>
<li>Follow-up DRE every 3 months for 2 years (NCI).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (NCI — ACT I)", "Notes"], [
["Fluorouracil", "750 mg/m²/day × 5 days or 1,000 mg/m²/day × 4 days, weeks 1 and last", "On NEML (injection)"],
["Mitomycin", "12 mg/m² day 1", "Marrow suppression"],
["Cisplatin", "Alternative to mitomycin (ACT II)", "Oncology"],
["Carboplatin + paclitaxel", "Metastatic disease", "Oncology"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["HIV", "Higher risk; CD4 < 200 may increase toxicity; mitomycin may need adjustment (NCI)"],
["High-risk screening", "Treating HSIL reduced progression by 57% (ANCHOR, Merck)"],
["Elderly", "Chemoradiation tolerance"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["'Piles' bleeding for 6 months, hard on DRE", "Anoscopy and biopsy"],
["Residual mass 8 weeks after chemoradiation", "Wait — reassess at 26 weeks (NCI)"],
["Biopsy-proven persistence at 6 months", "Abdominoperineal resection"],
["HIV, CD4 150, anal cancer", "Chemoradiation with careful toxicity monitoring"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Permanent colostomy", "After APR"],
["Radiation proctitis, skin breakdown", "During chemoradiation"],
["Neutropenia", "Mitomycin, 5-FU"],
["Local failure", "36% with chemoradiation vs 59% radiotherapy alone (ACT I)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>DRE every 3 months for the first 2 years after sphincter-preserving treatment, with endoscopy and biopsy as needed (NCI). Assess complete response after 26 weeks.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Anal canal carcinoma", src: "images/anal-canal-ca.jpg", mod: "Clinical photograph", ctx: "Patient with anal canal cancer", loc: "Anus", find: "A red, raised, irregular lesion protruding at the anal opening", interp: "Anal canal carcinoma can look like a haemorrhoid — biopsy any persistent anal lesion (Merck)", by: "Dr K.-H. Günther, Klinikum Main Spessart", page: "https://commons.wikimedia.org/wiki/File:Anal_canal_carcinoma_01.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anal bleeding or lump", [F.e("DRE, anoscopy"), F.a, F.d("Suspicious or not healing?"), F.a, F.b([["Yes", F.e("Biopsy; groin exam")], ["No", F.ok("Treat haemorrhoid/fissure; review")]]), F.a, F.d("Squamous cancer?"), F.a, F.e("MRI + CT; chemoradiation 5-FU + mitomycin"), F.a, F.d("Complete response at 26 weeks?"), F.a, F.b([["Yes", F.ok("Follow-up every 3 months")], ["No", F.e("Salvage APR")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling every anal bleed 'piles'", "Cancer missed", "DRE and anoscopy"],
["Early surgery for slowly shrinking tumour", "Unnecessary colostomy", "Wait 26 weeks"],
["Skipping groin exam", "Under-staging", "Palpate both groins"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause of anal cancer?", "HPV, especially types 16 and 18.")}
${qa("Intern/MO", "Standard treatment for stage I–III?", "Chemoradiation with 5-FU and mitomycin (NCI).")}
${qa("Specialist", "When to judge complete response?", "After 26 weeks (NCI).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Anal Cancer. May 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/tumors-of-the-gastrointestinal-tract/anal-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">National Cancer Institute. Anal Cancer Treatment (PDQ) — Health Professional Version. Updated Feb 2025. <a href="https://www.cancer.gov/types/anal/hp/anal-treatment-pdq" target="_blank" rel="noopener">cancer.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "May 2025"],
["NCI PDQ", "<span class='pass'>Read directly</span>", "Feb 2025"],
["Chemoradiation doses", "<span class='unv'>1 source</span>", "NCI (ACT I trial)"],
["Calculator", "<span class='pass'>Tested</span>", "analstage"]], "qc")}` }
]
});
