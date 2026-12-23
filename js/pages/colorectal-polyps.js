/* Colorectal polyps and post-polypectomy surveillance — NEW (batch N-192, 22 Dec 2026). Related: colorectal-cancer-adult, uc-adult, crohns-adult, anaemia-adult, gallbladder-polyps, microscopic-colitis, hereditary-breast-ovarian-cancer, haemorrhoids-adult, lgib-adult. Sources (search summaries): Hassan C, et al. Post-polypectomy colonoscopy surveillance: ESGE Guideline Update 2020 (Endoscopy 2020;52:687–700, doi 10.1055/a-1185-3109): 3 years after complete removal of ≥ 1 adenoma ≥ 10 mm or HGD, or ≥ 5 adenomas, or serrated polyp ≥ 10 mm or with dysplasia; 1–4 adenomas &lt; 10 mm LGD (irrespective of villous) or serrated &lt; 10 mm without dysplasia — no surveillance. Gupta S, et al. USMSTF 2020 (Gastroenterology): HRA ≥ 10 mm/villous/HGD; ≥ 10 mm 3 years; 3–4 TA &lt; 10 mm 3–5 years; 5–10 adenomas 3 years; 1–2 TA &lt; 10 mm 7–10 years. Rutter MD, et al. BSG/ACPGBI/PHE 2020 (Gut; White Rose): ≥ 2 premalignant polyps incl. ≥ 1 advanced, or ≥ 5 premalignant → one-off surveillance at 3 years; 3–4 small adenomas no surveillance. Comparison studies (PMC8280808 UEG J 2021; PMC6984062; Endosc Int Open 2022). Piecemeal EMR ≥ 20 mm site check at 6 months, &gt; 10 adenomas genetic referral, cold snare for &lt; 10 mm, quality (ADR, caecal intubation, bowel prep), stop surveillance at 75–80 recalled, marked. Calculator: polypcalc. */
registerPage({
id: "colorectal-polyps",
title: "Colorectal polyps and post-polypectomy surveillance",
subtitle: "Colorectal polyps are found in 25–40% of adults over 50 at colonoscopy. Adenomas and serrated polyps are precursors of colorectal cancer, so removing them is the core of CRC prevention. Classify by size, number, histology (tubular, villous, sessile serrated) and dysplasia grade. Resect completely with cold snare for small polyps and EMR/ESD for large ones, and send for histology. ESGE 2020 advises surveillance colonoscopy at 3 years after removal of any adenoma ≥ 10 mm or with high-grade dysplasia, ≥ 5 adenomas, or a serrated polyp ≥ 10 mm or with dysplasia. Patients with 1–4 small low-grade adenomas need no endoscopic surveillance and return to screening. USMSTF 2020 recommends 7–10 years for 1–2 small tubular adenomas and 3–5 years for 3–4. Consider polyposis syndromes when there are ≥ 10 adenomas.",
age: "Adults > 45–50; younger with family history/IBD", specs: ["gi","surg","onc"],
keywords: ["colorectal polyp","adenoma","tubular adenoma","villous adenoma","sessile serrated lesion","hyperplastic polyp","polypectomy","post-polypectomy surveillance","colonoscopy interval","ESGE 2020","advanced adenoma","polyposis syndrome"],
related: ["colorectal-cancer-adult","uc-adult","crohns-adult","anaemia-adult","gallbladder-polyps","microscopic-colitis","hereditary-breast-ovarian-cancer","haemorrhoids-adult","lgib-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ESGE 2020: 3-year colonoscopy for adenoma ≥ 10 mm/HGD, ≥ 5 adenomas, serrated ≥ 10 mm or dysplastic;${r(1)} 1–4 small LGD adenomas — no surveillance;${r(1,2)} USMSTF differs for 3–4 small adenomas (3–5 years).${r(2,3)}</p>
<div class="glance">
<div><h4>Remove</h4><p>Completely.</p></div>
<div><h4>Histology</h4><p>Always.</p></div>
<div><h4>3 years</h4><p>≥ 10 mm / HGD / ≥ 5.</p></div>
<div><h4>Low risk</h4><p>Back to screening.</p></div>
<div><h4>≥ 10 adenomas</h4><p>Genetics.</p></div>
<div><h4>Quality</h4><p>Good prep.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Colonoscopy capacity is limited (JDWNRH and regional hospitals) — use guideline intervals and avoid unnecessary repeat scopes for low-risk polyps ${LB.loc()}. Ensure histology reports reach the requesting clinician so the surveillance plan is set at discharge ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Adenoma-carcinoma sequence takes ~10 years; serrated pathway causes interval cancers, often right-sided ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>APC → KRAS → TP53 (adenoma pathway); BRAF/CIMP (serrated pathway); mismatch repair deficiency (Lynch).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ESGE/BSG vs USMSTF for 3–4 small adenomas; age to stop surveillance.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; rectal bleeding, iron-deficiency anaemia, change in bowel habit; positive FIT.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Inflammatory pseudopolyps (IBD), lipoma, carcinoid/NET, early cancer, lymphoid polyps.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Colonoscopy with good bowel preparation; photo-document; tattoo large/suspicious lesions.</li><li>Histology: type, dysplasia grade, margins.</li><li>Family history; ≥ 10 adenomas → genetic testing (FAP/MUTYH).</li></ul>
` },

{ id: "staging", title: "Polyp surveillance tool", html: `
<p>Enter findings: the tool gives the ESGE 2020 interval.</p>
<div class="calc" data-calc="polypcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cold snare for &lt; 10 mm; EMR for large sessile; ESD/surgery for suspected invasion.</li><li>3-year surveillance for high-risk findings.${r(1)}</li><li>Low-risk: return to national screening/10-year colonoscopy.${r(1,2)}</li><li>Piecemeal resection ≥ 20 mm: scar check at 3–6 months.</li><li>Malignant polyp: MDT (margin, depth, lymphovascular invasion).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Bowel preparation; ${dr("aspirin")} — no routine chemoprevention outside trials/Lynch.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>IBD: separate colitis surveillance programme.</li><li>Family history/Lynch: genetic-based intervals.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Two 5 mm tubular adenomas, age 55", "No surveillance (ESGE); screening programme"],["15 mm adenoma removed en bloc", "Colonoscopy in 3 years"],["12 adenomas", "Genetic referral for polyposis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Post-polypectomy bleeding, perforation, interval cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per interval; stop when risks outweigh benefits (age/comorbidity).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Polyps removed", [F.s("Histology, size, number"), F.a, F.d("High-risk findings?"), F.b([["Yes", F.e("Colonoscopy at 3 years")], ["No", F.e("Return to screening")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Over-surveillance of small polyps", "Wasted capacity, risk", "Follow guideline"],["Incomplete resection", "Interval cancer", "Complete removal"],["Ignoring polyposis", "Missed syndrome", "Count adenomas"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pre-malignant polyp types?", "Adenomas and serrated lesions.")}
${qa("Intern/MO", "Interval after 12 mm adenoma (ESGE)?", "3 years.")}
${qa("Specialist", "1–4 small LGD adenomas (ESGE)?", "No endoscopic surveillance.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hassan C, et al. Post-polypectomy colonoscopy surveillance: ESGE guideline update 2020 (via search summary). <a href="https://www.thieme-connect.com/products/ejournals/html/10.1055/a-1185-3109" target="_blank" rel="noopener">Endoscopy</a></li>
<li id="ref-2">Comparison of ESGE 2020, BSG 2020 and USMSTF 2020 surveillance guidelines (PMC8280808) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8280808" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Rutter MD, et al. BSG/ACPGBI/PHE post-polypectomy surveillance guidelines (via search summary). <a href="https://eprints.whiterose.ac.uk/154724/13/201.full.pdf" target="_blank" rel="noopener">White Rose</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Intervals ESGE/USMSTF/BSG", "<span class='warn'>Search summary</span>", "2020 guidelines"],["Resection technique, scar check, stop age", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "polypcalc"]], "qc")}
` }
]
});
