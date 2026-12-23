/* Primary sclerosing cholangitis — NEW (batch N-184, 22 Dec 2026). Related: primary-biliary-cholangitis, uc-adult, crohns-adult, biliary-tract-cancer, cirrhosis-adult, generalised-pruritus, autoimmune-hepatitis-adult, liver-transplant-recipient, colorectal-cancer-adult, retroperitoneal-fibrosis. Sources (search summaries): AASLD practice guidance on PSC and cholangiocarcinoma 2022 (Bowlus; AASLD PDF; Emory summary): dominant stricture ≤ 1.5 mm CBD / ≤ 1 mm hepatic duct; UDCA 13–23 mg/kg/day may be considered and continued if ALP improves. BSG/UK-PSC 2019 guidelines (Gut 68:1356; UCL Discovery): MRCP principal diagnostic test; seek colitis in all by colonoscopy with biopsies; annual surveillance colonoscopy if colitis. EASL 2022 PSC CPG (as quoted, PMC9933607/PMC10959807): US and/or MRI/MRCP at least yearly for CCA/gallbladder cancer in large-duct PSC. ESGE/EASL (Endoscopy 2017 s-0043-107029): MRC preferred over ERCP; suspect CCA with worsening cholestasis, weight loss, rising CA19-9, new/progressive dominant stricture. ACG (Guideline Central): ERCP with cytology, biopsy, FISH for dominant stricture. Guidelines advise against routine UDCA (some). Exclude IgG4 (serum IgG4), secondary SC, gallbladder polyp ≥ 8 mm cholecystectomy, antibiotics for cholangitis, itch (cholestyramine, rifampicin), bone density, transplant recurrence ~20% recalled, marked. Calculator: psccheck. */
registerPage({
id: "primary-sclerosing-cholangitis",
title: "Primary sclerosing cholangitis",
subtitle: "Primary sclerosing cholangitis is chronic progressive inflammation and fibrosis of the intra- and extrahepatic bile ducts, giving multifocal strictures. It mostly affects young-to-middle-aged men, and about 70% have inflammatory bowel disease (usually ulcerative colitis). It causes cholestatic LFTs, itch, fatigue, cholangitis and eventually cirrhosis. MRCP is the diagnostic test of choice. There is no proven drug therapy, and UDCA is not routine. Management is surveillance for cholangiocarcinoma, gallbladder and colorectal cancer, endoscopic treatment of dominant strictures, and liver transplantation.",
age: "Adults 30–40, men 2:1", specs: ["gi","medicine"],
keywords: ["primary sclerosing cholangitis","PSC","sclerosing cholangitis","MRCP beading","cholestatic liver disease","ulcerative colitis liver","cholangiocarcinoma risk","dominant stricture","small-duct PSC","IgG4-related cholangitis","PSC-IBD","liver transplant PSC"],
related: ["primary-biliary-cholangitis","uc-adult","crohns-adult","biliary-tract-cancer","cirrhosis-adult","generalised-pruritus","autoimmune-hepatitis-adult","liver-transplant-recipient","colorectal-cancer-adult","retroperitoneal-fibrosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MRCP is the diagnostic test of choice;${r(1,2)} look for colitis in all — annual colonoscopy if present;${r(2)} yearly US/MRCP for cholangiocarcinoma and gallbladder cancer.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young men, UC.</p></div>
<div><h4>LFTs</h4><p>High ALP.</p></div>
<div><h4>Test</h4><p>MRCP.</p></div>
<div><h4>Colon</h4><p>Annual scope if IBD.</p></div>
<div><h4>Cancer</h4><p>Yearly imaging.</p></div>
<div><h4>Cure</h4><p>Transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Raised ALP in a patient with ulcerative colitis should prompt MRCP referral ${LB.loc()}. Colonoscopy surveillance and transplant evaluation require planning with JDWNRH and referral centres ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~1–16/100,000; median transplant-free survival ~15–20 years; lifetime cholangiocarcinoma risk ~10–20% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune-mediated (gut–liver axis) biliary inflammation → concentric "onion-skin" fibrosis → strictures and dilatations (beading).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>UDCA: not routine (EASL/BSG) vs may be considered (AASLD).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic cholestatic LFTs; fatigue, itch, jaundice, RUQ pain, recurrent cholangitis (fever, rigors), complications of cirrhosis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>IgG4-related sclerosing cholangitis, PBC, secondary sclerosing cholangitis (stones, surgery, ischaemia, HIV), cholangiocarcinoma, drug-induced cholestasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFTs (ALP, GGT), IgG4, AMA (exclude PBC), autoantibodies.</li><li>MRCP; liver biopsy only for small-duct PSC or overlap with AIH.${r(2)}</li><li>Colonoscopy with biopsies; elastography for fibrosis.${r(2)}</li></ul>
` },

{ id: "staging", title: "PSC tool", html: `
<p>Tick findings: the tool lists surveillance and alerts.</p>
<div class="calc" data-calc="psccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No disease-modifying drug proven; UDCA not routine (some use with ALP response).${r(1,2)}</li><li>Dominant stricture: ERCP, brushings/biopsy/FISH, balloon dilatation; antibiotic cover.${r(1)}</li><li>Cholangitis: antibiotics; recurrent — consider prophylaxis/transplant.</li><li>Surveillance: yearly US/MRCP (CCA, gallbladder polyps ≥ 8 mm → cholecystectomy); annual colonoscopy in IBD.${r(2,3)}</li><li>Itch: cholestyramine, rifampicin; bone density; fat-soluble vitamins.</li><li>Transplant for cirrhosis, recurrent cholangitis, intractable itch, early CCA (protocol).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Ursodeoxycholic acid (plain text); ${dr("ciprofloxacin")} for cholangitis; colestyramine (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: overlap with autoimmune hepatitis common.</li><li>Pregnancy: usually tolerated; itch may worsen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["UC patient, ALP 3× ULN", "MRCP"],["PSC with weight loss and new stricture, CA19-9 rising", "Suspect cholangiocarcinoma — ERCP sampling"],["Gallbladder polyp 9 mm in PSC", "Cholecystectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cirrhosis, cholangiocarcinoma, gallbladder cancer, colorectal cancer, cholangitis, osteoporosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFTs 6–12-monthly, yearly imaging, colonoscopy yearly if IBD.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cholestatic LFTs (± IBD)", [F.s("Ultrasound, AMA, IgG4 → MRCP"), F.a, F.d("Multifocal strictures?"), F.b([["Yes", F.e("PSC → colonoscopy, surveillance, manage strictures")], ["No", F.e("Consider PBC, small-duct PSC, drugs")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing IgG4 disease", "Missed steroid-responsive cause", "IgG4 level"],["No colonoscopy", "Missed colorectal cancer", "Colonoscopy at diagnosis"],["High-dose UDCA (28–30 mg/kg)", "Harm", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Associated disease?", "Ulcerative colitis.")}
${qa("Intern/MO", "Diagnostic test?", "MRCP.")}
${qa("Specialist", "Cancer surveillance?", "Yearly US/MRCP; annual colonoscopy if IBD.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bowlus CL, et al. AASLD practice guidance on PSC and cholangiocarcinoma 2022 (via search summary). <a href="https://www.aasld.org/sites/default/files/2023-01/Hepatology%20-%202022%20-%20Bowlus%20-%20AASLD%20practice%20guidance%20on%20primary%20sclerosing%20cholangitis%20and%20cholangiocarcinoma.pdf" target="_blank" rel="noopener">AASLD</a></li>
<li id="ref-2">Chapman MH, et al. BSG and UK-PSC guidelines for PSC (Gut 2019) (via search summary). <a href="https://gut.bmj.com/content/68/8/1356.long" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-3">EASL 2022 PSC guideline as summarised (PMC9933607) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9933607" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MRCP, colonoscopy, CCA surveillance, UDCA positions", "<span class='warn'>Search summary</span>", "AASLD/BSG/EASL"],["IgG4, gallbladder polyp, itch", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "psccheck"]], "qc")}
` }
]
});
