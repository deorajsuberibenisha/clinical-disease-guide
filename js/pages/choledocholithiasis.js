/* Choledocholithiasis (common bile duct stones) — NEW (batch N-253, 22 Dec 2026). Related: gallstones-adult, acute-cholangitis, pancreatitis-adult, jaundice-adult-approach, acalculous-cholecystitis, biliary-tract-cancer, raised-ggt-approach, sepsis-adult, acute-abdomen-adult, primary-biliary-cholangitis. Sources (search summaries): ASGE guideline on role of endoscopy in choledocholithiasis (Buxbaum et al., GIE 2019; PubMed 30979521): high risk = CBD stone on imaging, cholangitis, or bilirubin &gt; 4 mg/dL plus dilated CBD; 2019 update no longer counts bilirubin &gt; 4 alone or 1.8–4 with dilated CBD as high risk; gallstone pancreatitis removed from intermediate criteria; ESGE and ASGE similar accuracy (PMC reviews). Management details, Tokyo grading, PEP prophylaxis recalled, marked. Calculator: cbdcalc. */
registerPage({
id: "choledocholithiasis",
title: "Choledocholithiasis (common bile duct stones)",
subtitle: "Common bile duct (CBD) stones occur in about 10–20% of people with symptomatic gallstones. Presentations: asymptomatic, biliary pain, obstructive jaundice, cholangitis (Charcot's triad: fever, jaundice, RUQ pain) and gallstone pancreatitis. Risk stratification (ASGE 2019): HIGH (over 50%): CBD stone on ultrasound or cross-sectional imaging; OR clinical ascending cholangitis; OR total bilirubin over 4 mg/dL (68 µmol/L) WITH a dilated CBD (over 6 mm with the gallbladder in situ). → ERCP; INTERMEDIATE (10–50%): abnormal LFTs, age over 55, or a dilated CBD on ultrasound. → EUS or MRCP first (or intra-operative cholangiography or laparoscopic exploration); LOW (under 10%): none of these. → Cholecystectomy without further CBD imaging; The 2019 update narrowed the high-risk group: bilirubin over 4 alone, or 1.8–4 with a dilated CBD, are now intermediate. ESGE 2019 is similar. Management: Cholangitis: resuscitation, blood cultures, antibiotics, and biliary drainage (urgent within 24 hours if severe, by Tokyo grading); ERCP with sphincterotomy and stone extraction. Large or difficult stones: mechanical lithotripsy, cholangioscopy-guided lithotripsy, or a stent as a bridge; Laparoscopic CBD exploration at cholecystectomy is an alternative (single stage); Cholecystectomy afterwards (same admission for mild gallstone pancreatitis), because recurrent biliary events are common; Post-ERCP pancreatitis prophylaxis: rectal indomethacin or diclofenac 100 mg, aggressive hydration, pancreatic stent in high-risk cases;",
age: "Adults", specs: ["surg","gi"],
keywords: ["choledocholithiasis","common bile duct stone","ASGE 2019 risk stratification","bilirubin 4 dilated CBD","ERCP sphincterotomy","MRCP EUS intermediate risk","laparoscopic common bile duct exploration","intraoperative cholangiogram","cholangitis Charcot triad","gallstone pancreatitis cholecystectomy same admission","post-ERCP pancreatitis rectal NSAID","difficult bile duct stones"],
related: ["gallstones-adult","acute-cholangitis","pancreatitis-adult","jaundice-adult-approach","acalculous-cholecystitis","biliary-tract-cancer","raised-ggt-approach","sepsis-adult","acute-abdomen-adult","primary-biliary-cholangitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Gallstone patient with abnormal LFTs or dilated duct: stratify CBD-stone risk (ASGE 2019) — high (stone on imaging, cholangitis, or bilirubin &gt; 4 mg/dL with dilated CBD) → ERCP; intermediate → MRCP or EUS first; low → straight to cholecystectomy; drain cholangitis urgently; remove the gallbladder afterwards; give rectal NSAID before ERCP.${r(1,2,3)}</p>
<div class="glance">
<div><h4>High</h4><p>ERCP.</p></div>
<div><h4>Intermediate</h4><p>MRCP/EUS.</p></div>
<div><h4>Low</h4><p>Lap chole.</p></div>
<div><h4>Cholangitis</h4><p>Drain.</p></div>
<div><h4>After</h4><p>Cholecystectomy.</p></div>
<div><h4>PEP</h4><p>Rectal NSAID.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ERCP is available at JDWNRH; regional hospitals should resuscitate, start antibiotics and refer cholangitis early — MRCP is limited, so ultrasound duct size and LFT trends guide referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common complication of gallstones ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Stones migrate from gallbladder (secondary) or form in duct (primary, brown pigment).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ERCP vs single-stage laparoscopic exploration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Biliary pain, jaundice, dark urine, pale stools, fever.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Malignant obstruction, Mirizzi, stricture, hepatitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFTs, lipase, US; MRCP/EUS; ERCP therapeutic.</li></ul>
` },

{ id: "staging", title: "CBD stone risk tool", html: `
<p>Enter findings: the tool gives the ASGE 2019 risk category.</p>
<div class="calc" data-calc="cbdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Per risk; drain cholangitis.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("piptazo")} or ${dr("ceftriaxone")} + ${dr("metronidazole")} for cholangitis; ${dr("diclofenac")} 100 mg PR before ERCP.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: ERCP with shielding, second trimester preferred.</li><li>Frail elderly: stent if unfit for surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilirubin 90 µmol/L, CBD 9 mm", "High risk — ERCP"],["ALT raised, CBD 5 mm, age 60", "Intermediate — MRCP"],["Fever, jaundice, hypotension", "Severe cholangitis — urgent ERCP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cholangitis, pancreatitis, post-ERCP pancreatitis, bleeding, perforation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cholecystectomy; LFTs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected CBD stone", [F.s("US + LFTs"), F.a, F.d("ASGE risk"), F.b([["High", F.e("ERCP")], ["Intermediate/low", F.e("MRCP/EUS or straight to lap chole")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnostic ERCP", "Complications", "MRCP/EUS first"],["Delayed drainage in cholangitis", "Death", "Urgent"],["No cholecystectomy", "Recurrence", "Same admission if possible"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Charcot's triad?", "Fever, jaundice, RUQ pain.")}
${qa("Intern/MO", "Intermediate risk test?", "MRCP or EUS.")}
${qa("Specialist", "PEP prophylaxis?", "Rectal indomethacin/diclofenac.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Buxbaum JL, et al. ASGE guideline on choledocholithiasis (2019) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30979521/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ESGE vs ASGE accuracy review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10442906" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Tokyo Guidelines 2018: acute cholangitis (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29032636/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ASGE 2019 risk criteria", "<span class='warn'>Search summary</span>", "PubMed 30979521"],["Management, PEP, Tokyo", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cbdcalc"]], "qc")}
` }
]
});
