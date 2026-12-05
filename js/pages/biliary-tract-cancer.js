/* Biliary tract cancer: gallbladder carcinoma, cholangiocarcinoma (perihilar/Klatskin, distal, intrahepatic), gallbladder polyps — adults.
   NEW page (batch N-34, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Gallbladder and bile duct tumors (Oct 2025, updated Mar 2026: cholangiocarcinoma
   < 1–3/100,000, higher with liver flukes; 60–70% perihilar (Klatskin), ~25% distal, rest intrahepatic; risks PSC, alcohol, flukes, choledochal cyst,
   cirrhosis, viral hepatitis; gallbladder carcinoma 1.4/100,000 worldwide, older, women, gallstones in 69–> 95%, porcelain gallbladder weak
   association; median survival ~6 months, 5-y 5%; cure if found early/incidentally at cholecystectomy; polyps ~5% adults, mostly < 10 mm
   cholesterol — surveillance USS; cholecystectomy > 10 mm; cholangiocarcinoma — pruritus and painless obstructive jaundice; vague pain, weight loss;
   acholic stool, mass, hepatomegaly, Courvoisier gallbladder (distal); cholangitis; gallbladder cancer — incidental to advanced pain/mass/jaundice;
   USS (± EUS) then MRCP or CT cholangiography; ERCP brushings; CEA/CA 19-9 surveillance in PSC; biopsy; contrast CT staging; laparotomy often;
   resection only cure — 5-y 40–60% intrahepatic, 30–50% perihilar, 27% distal; hepatectomy/hilar resection/Whipple; neoadjuvant; preoperative
   drainage for jaundice/cholangitis; adjuvant chemotherapy for all; unresectable → ERCP/PTC stenting or bypass; transplant selected perihilar;
   gallbladder — extended cholecystectomy, chemotherapy, targeted/immunotherapy). NICE NG12 (read 5 Dec 2026, updated Apr 2026): 1.2.10 consider urgent
   direct-access USS for gallbladder cancer with upper abdominal mass consistent with enlarged gallbladder; 1.2.4 suspected cancer referral if ≥ 40
   with jaundice (pancreatic). Bhutan: no STG section; gallstone disease is common (gallstones-adult). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "biliary-tract-cancer",
title: "Gallbladder Cancer and Cholangiocarcinoma",
subtitle: "Painless jaundice with itching and weight loss, or a hard gallbladder mass in an older woman with gallstones, is biliary cancer until proven otherwise — image early, drain the jaundice, and resect if possible",
age: "Adult", specs: ["surg", "gi", "onc", "medicine"],
keywords: ["gallbladder cancer", "gall bladder carcinoma", "cholangiocarcinoma", "bile duct cancer", "Klatskin tumour", "perihilar cholangiocarcinoma", "painless obstructive jaundice", "Courvoisier sign", "porcelain gallbladder", "gallbladder polyp", "CA 19-9", "MRCP", "ERCP stent", "PTBD", "biliary stent", "liver fluke", "primary sclerosing cholangitis", "Whipple"],
related: ["gallstones-adult", "pancreatic-cancer", "hcc-adult", "cirrhosis-adult", "uc-adult", "cancer-warning-adult", "weightloss-adult", "palliative-care", "hepatitis-adult", "chemo-symptoms"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Painless jaundice + itch + pale stools + dark urine + weight loss; palpable gallbladder; RUQ mass in an older woman with gallstones ${r(1)}.</p></div>
<div><h4>Image</h4><p>Ultrasound first, then MRCP or CT cholangiography; contrast CT to stage ${r(1)}. Mass consistent with enlarged gallbladder → urgent USS ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Resection is the only cure (+ adjuvant chemotherapy); otherwise stent/bypass for jaundice, itch and cholangitis ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Cholecystectomy for polyps > 10 mm; send every gallbladder for histology ${r(1)} ${LB.exp("ROUTINE GALLBLADDER HISTOLOGY")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Gallstones are common in Bhutan ${P("gallstones-adult", "Gallstones")}; gallbladder cancer is found most often as an incidental or advanced finding ${LB.exp("BHUTAN INCIDENCE DATA")}. MRCP, ERCP stenting and hepatobiliary surgery are at the national referral hospital or abroad — refer any adult with unexplained obstructive jaundice early ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and risk factors", html: `
${tbl(["Tumour", "Facts"], [
["Gallbladder carcinoma", "Older adults, women; gallstones in 69–> 95%; porcelain gallbladder weakly linked; median survival ~6 months, 5-year 5% " + r(1)],
["Perihilar (Klatskin)", "60–70% of cholangiocarcinomas " + r(1)],
["Distal bile duct", "~25%; palpable gallbladder (Courvoisier) " + r(1)],
["Intrahepatic", "Remainder; may present as liver mass " + r(1) + " " + P("hcc-adult", "HCC")],
["Cholangiocarcinoma risks", "PSC (with UC), alcohol, liver flukes, choledochal cyst, cirrhosis, viral hepatitis " + r(1)],
["Gallbladder polyps", "~5% of adults; most < 10 mm cholesterol polyps " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Adenocarcinoma of biliary epithelium driven by chronic inflammation (stones, PSC, flukes, cysts). Tumours block bile flow → cholestasis, itch, malabsorption and cholangitis ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Pre-operative drainage", "Indicated for obstructive jaundice and cholangitis in resectable disease " + r(1)],
["Transplant for perihilar tumour", "Selected centres after neoadjuvant chemotherapy " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Cholangiocarcinoma: pruritus and painless obstructive jaundice; early perihilar — vague pain, anorexia, weight loss; acholic stool, hepatomegaly, distended gallbladder ${r(1)}.</li>
<li>Pain may mimic biliary colic or be constant and progressive; sepsis from cholangitis (sometimes after ERCP) ${r(1)}.</li>
<li>Gallbladder cancer: incidental at cholecystectomy → advanced with constant pain, weight loss, mass, jaundice ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 64-year-old woman with known gallstones has 2 months of RUQ ache, weight loss and now yellow eyes and itching. A hard RUQ mass is felt. Ultrasound: irregular gallbladder mass invading the liver, dilated ducts. → CT staging, MRCP; MDT; drainage and palliation if unresectable ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Choledocholithiasis", "Pain, fluctuating jaundice, stones on USS " + P("gallstones-adult", "Gallstones")],
["Pancreatic head cancer", "Painless jaundice, ≥ 40 — CT " + r(2) + " " + P("pancreatic-cancer", "Pancreatic cancer")],
["Benign stricture (PSC, post-surgery)", "History; brushings " + r(1)],
["Hepatitis / drug cholestasis", "Hepatitic LFT, non-dilated ducts " + P("hepatitis-adult", "Hepatitis")],
["Xanthogranulomatous cholecystitis", "Mimics gallbladder cancer — histology " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ol>
<li>LFT (cholestatic pattern), FBC, clotting (vitamin K malabsorption) ${r(1)} ${LB.exp("INR STANDARD")}.</li>
<li>Ultrasound (± endoscopic ultrasound) → MRCP or CT cholangiography; contrast CT for staging ${r(1)}.</li>
<li>ERCP with brushings for distal/hilar tumours (diagnosis + stent) ${r(1)}.</li>
<li>CA 19-9 and CEA — periodic surveillance in PSC; supportive, not diagnostic ${r(1)}.</li>
<li>Biopsy for diagnosis; laparotomy often needed to assess resectability ${r(1)}.</li>
</ol>
` },

{ id: "staging", title: "Jaundice and gallbladder red-flag helper", html: `<div class="calc" data-calc="biliaryca"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Resectable cholangiocarcinoma:</b> intrahepatic — partial hepatectomy; perihilar — lobectomy + bile duct resection + hepaticojejunostomy; distal — Whipple; adjuvant chemotherapy for all ${r(1)}.</li>
<li><b>Gallbladder cancer:</b> extended cholecystectomy (gallbladder, liver bed, nodes) when localised; chemotherapy, targeted/immunotherapy ${r(1)}.</li>
<li><b>Unresectable:</b> stent (ERCP or percutaneous) or surgical bypass to relieve jaundice, itch, fatigue ${r(1)}.</li>
<li><b>Cholangitis:</b> antibiotics and urgent drainage ${P("gallstones-adult", "Cholangitis")}.</li>
<li><b>Polyps:</b> > 10 mm → cholecystectomy; < 10 mm → ultrasound surveillance ${r(1)}.</li>
<li>Palliative care: itch, pain, nutrition, end-of-life planning ${P("palliative-care", "Palliative care")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Chemotherapy (e.g. gemcitabine-based)", "Adjuvant/advanced — oncology only " + r(1) + " " + LB.exp("REGIMEN")],
[dr("ceftriaxone") + " + " + dr("metronidazole"), "Cholangitis " + LB.exp("LOCAL POLICY")],
[dr("morphine"), "Cancer pain " + P("palliative-care", "Palliative")],
["Cholestyramine", "Itch from cholestasis " + LB.exp("ITCH MANAGEMENT")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>PSC with ulcerative colitis:</b> periodic CEA/CA 19-9 and imaging ${r(1)} ${P("uc-adult", "UC")}.</li>
<li><b>Choledochal cyst:</b> excision reduces cancer risk ${r(1)} ${LB.exp("STANDARD")}.</li>
<li><b>Frail elderly:</b> stent and palliate ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Cancer found on histology after routine cholecystectomy", "Re-stage, MDT — early tumours may be cured " + r(1)],
["Fever and rigors after stent", "Cholangitis/stent block — antibiotics, re-intervention " + r(1)],
["Jaundice, unfit for surgery, family wants to go home", "Stent for itch/jaundice, palliative care " + r(1) + " " + LB.loc()]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Cholangitis, liver failure, malnutrition, bleeding. After resection, 5-year survival: intrahepatic 40–60%, perihilar 30–50%, distal 27%. Gallbladder cancer: median survival ~6 months overall ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Oncology/surgical follow-up; stent patency; polyp surveillance by ultrasound per risk ${r(1)} ${LB.exp("SURVEILLANCE INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Obstructive jaundice / gallbladder mass", [F.s("LFT, clotting, ultrasound"), F.a, F.s("MRCP / CT cholangiography + staging CT"), F.a, F.d("Resectable and fit?"), F.a, F.b([["Yes", F.s("Resection ± drainage → adjuvant chemo")], ["No", F.s("Stent / bypass + chemo or palliation")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating painless jaundice as hepatitis", "Delayed cancer diagnosis", "Ultrasound for duct dilatation " + r(1)],
["Ignoring a polyp > 10 mm", "Cancer risk", "Cholecystectomy " + r(1)],
["Discarding gallbladder without histology", "Missed early cancer", "Send specimen " + LB.exp("STANDARD")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic presentation of cholangiocarcinoma?", "Painless obstructive jaundice with pruritus.")}
${qa("Intern/MO", "Main risk factor for gallbladder cancer?", "Gallstones (present in 69–> 95%).")}
${qa("Registrar", "Commonest site of cholangiocarcinoma?", "Perihilar (Klatskin), 60–70%.")}
${qa("Specialist", "Polyp size for cholecystectomy?", "> 10 mm.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Gallbladder and bile duct tumors. Oct 2025 (updated Mar 2026). <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/tumors-of-the-gallbladder-and-bile-ducts" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE NG12. Suspected cancer: recognition and referral — 1.2.4, 1.2.10 (updated Apr 2026). <a href="https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" target="_blank" rel="noopener">nice.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck biliary tumours", "<span class='pass'>Read</span>", "2026"], ["NICE NG12 1.2.10", "<span class='pass'>Read</span>", "Apr 2026"], ["Bhutan data", "<span class='unv'>None</span>", "Marked"]], "qc")}` }
]
});
})();
