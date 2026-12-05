/* Primary biliary cholangitis (with primary sclerosing cholangitis). NEW disease (batch N-49, 6 Dec 2026).
   Sources read directly: Bhutan STG 2024 (primary biliary cirrhosis listed only as a cause of cirrhosis). NEML 2025 (rifampicin 150/300 mg,
   alendronate 70 mg, calcium carbonate + vitamin D3, phytomenadione; NO ursodeoxycholic acid, NO cholestyramine). Merck Manual
   Professional, Primary Biliary Cholangitis (2026: ~95% women aged 40–70; AMA in 90–95%; M2 ELISA ~90% sensitive/96% specific; sp100/gp210;
   ALP > 1.5× normal; IgM; diagnosis by 2 of 3 criteria; biopsy if antibody-negative; UDCA 13–15 mg/kg/day; response = ALP < 1.5–2× normal
   with normal bilirubin at ≥ 12 months; ~40% non-responders; seladelpar, elafibranor, bezafibrate; obeticholic acid withdrawn in US;
   cholestyramine 4–16 g/day; rifampicin, naltrexone, sertraline; vitamins A/D/E/K; transplant if MELD ≥ 15; 5-year post-transplant
   survival 90%; 10-year transplant-free survival ~80% treated vs 60% untreated). Merck, Primary Sclerosing Cholangitis (IBD in 60–90%;
   cholangiocarcinoma 10–20%; annual MRCP ± CA 19-9; about two-thirds men, age 25–45; UDCA no clear survival benefit).
   You H, Ma X, Efe C, et al. APASL clinical practice guidance: the diagnosis and management of patients with primary biliary cholangitis.
   Hepatol Int 2022;16(1):1–23. doi 10.1007/s12072-021-10276-6 (PMC8843914 full text read: UDCA 13–15 mg/kg/day; response assessed at
   6 or 12 months — Paris II: ALP and AST ≤ 1.5× ULN with normal bilirubin; 30–40% inadequate response; OCA 5 → 10 mg; bezafibrate 400 mg/day
   or fenofibrate 200 mg/day; cholestyramine 4–16 g/day (other drugs 1 h before or 4–6 h after); rifampicin 150–300 mg twice daily;
   calcium 1000–1500 mg + vitamin D 1000 IU; alendronate 70 mg weekly; varices screening; HCC 2.4–6.6 per 1000 person-years; transplant if
   MELD ≥ 15, Mayo risk score > 7.8 or intractable itch; AMA alone → annual tests; Sjögren 3.5–73%, thyroid 5.6–23.6%). */
registerPage({
id: "primary-biliary-cholangitis",
title: "Primary Biliary Cholangitis (PBC) & Sclerosing Cholangitis",
subtitle: "A slow autoimmune disease that destroys the small bile ducts in the liver, mostly in middle-aged women. Itch and tiredness are typical; a raised ALP with anti-mitochondrial antibodies makes the diagnosis. Lifelong ursodeoxycholic acid slows it. Primary sclerosing cholangitis, its cousin in young men with colitis, is covered here too.",
age: "Mostly women aged 40–70 (PBC); young men with IBD (PSC)", specs: ["medicine"],
keywords: ["primary biliary cholangitis", "PBC", "primary biliary cirrhosis", "anti-mitochondrial antibody", "AMA", "ursodeoxycholic acid", "UDCA", "ursodiol", "cholestasis", "cholestatic itch", "raised ALP", "primary sclerosing cholangitis", "PSC", "Paris II criteria", "xanthelasma"],
related: ["cirrhosis-adult", "autoimmune-hepatitis-adult", "sjogren-syndrome", "uc-adult", "osteoporosis-adult", "biliary-tract-cancer"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">PBC is a chronic autoimmune destruction of the small bile ducts that can progress to cirrhosis (Merck; APASL 2022).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>About 95% women aged 40–70 (Merck).</p></div>
<div><h4>Symptoms</h4><p>Itch, fatigue; many have none at diagnosis.</p></div>
<div><h4>Diagnosis</h4><p>Raised ALP + AMA positive (90–95% have AMA) (Merck).</p></div>
<div><h4>Treatment</h4><p>Ursodeoxycholic acid 13–15 mg/kg/day for life (Merck; APASL).</p></div>
<div><h4>Check response</h4><p>At 6–12 months: ALP and AST ≤ 1.5× ULN, normal bilirubin (Paris II).</p></div>
<div><h4>Transplant</h4><p>Refer if MELD ≥ 15 or intractable itch (Merck; APASL).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG lists primary biliary cirrhosis only as a cause of cirrhosis. <b>Ursodeoxycholic acid and cholestyramine are not on the NEML</b> — patients usually buy UDCA privately or receive it through referral. NEML has <b>rifampicin</b> (150 and 300 mg, for itch), <b>alendronate 70 mg</b>, <b>calcium + vitamin D3</b> and <b>vitamin K</b> injection. AMA testing may need a referral laboratory. Liver transplant requires referral abroad.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>In PBC the immune system attacks the small intrahepatic bile ducts. Bile builds up (cholestasis), causing itch, fibrosis and eventually cirrhosis. Prevalence in Asia-Pacific is about 146 per million (APASL).${r(3)} Treated patients do much better: 10-year transplant-free survival is about 80% treated vs 60% untreated (Merck).${r(2)}</p>
${tbl(["Feature", "PBC", "PSC (Merck)"], [
["Ducts", "Small intrahepatic", "Large and small, intra- and extrahepatic"],
["Typical patient", "Woman 40–70", "Man (about two-thirds) aged 25–45"],
["Associations", "Sjögren, thyroid disease", "IBD in 60–90% (mostly ulcerative colitis)"],
["Antibody", "AMA", "None specific"],
["Diagnosis", "ALP + AMA", "MRCP: beaded ducts"],
["UDCA", "Proven benefit", "No clear survival benefit"],
["Cancer", "HCC in cirrhosis", "Cholangiocarcinoma 10–20%"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("PBC", [F.s("Autoimmune attack on small bile ducts"), F.a, F.e("Duct loss → bile retained"), F.a, F.d("Cholestasis"), F.a, F.b([["Symptoms", F.e("Itch, fatigue, fat-soluble vitamin loss, bone loss")], ["Liver", F.e("Fibrosis → cirrhosis → liver failure")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "APASL 2022", "This guide"], [
["When to judge UDCA response", "≥ 12 months", "6 or 12 months", "Check at 6 months, decide at 12"],
["Response threshold", "ALP < 1.5–2× normal + normal bilirubin", "Paris II: ALP and AST ≤ 1.5× ULN + normal bilirubin", "Paris II (stricter)"],
["Second-line", "Seladelpar, elafibranor, bezafibrate; OCA withdrawn in US", "OCA 5 → 10 mg, bezafibrate 400 mg, fenofibrate 200 mg", "Specialist decision; none on NEML"],
["Inadequate response", "~40%", "30–40%", "About a third"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["No symptoms", "Often found by a raised ALP on routine blood tests"],
["Itch (pruritus)", "Often worse at night; can be severe"],
["Fatigue", "Common, does not track with liver tests"],
["Dry eyes and mouth", "Sjögren in 3.5–73% (APASL)"],
["Xanthelasma", "Yellow plaques near the eyelids from high cholesterol (see image)"],
["Jaundice", "Late sign — worse prognosis"],
["Bone pain, fractures", "Osteoporosis"],
["Cirrhosis signs", "Ascites, varices, encephalopathy (late)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bile duct stones / obstruction", "Pain, dilated ducts on ultrasound"],
["Primary sclerosing cholangitis", "Young man, colitis, MRCP beading"],
["Drug-induced cholestasis", "New medicine; improves on stopping"],
["Autoimmune hepatitis overlap", "High ALT, IgG, ANA/SMA"],
["Infiltration (TB, sarcoid, lymphoma, metastases)", "Masses, granulomas, weight loss"],
["Bone source of ALP", "Normal GGT"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Notes"], [
["ALP, GGT", "ALP > 1.5× normal; GGT confirms liver source (Merck)"],
["AMA (M2 ELISA)", "About 90% sensitive, 96% specific (Merck)"],
["sp100 / gp210 ANA", "Useful when AMA is negative (Merck)"],
["IgM", "Often raised"],
["Bilirubin, albumin, INR, platelets", "Severity and prognosis"],
["Ultrasound", "Exclude duct obstruction"],
["MRCP", "If PSC suspected"],
["Liver biopsy", "Only if antibody-negative or overlap suspected (Merck; APASL)"],
["Lipids, TSH, bone density (DEXA)", "Associated problems"]])}
<p>Diagnosis needs 2 of 3: raised ALP, positive AMA, typical histology (Merck). A positive AMA with normal liver tests needs yearly blood tests (APASL).</p>
` },

{ id: "staging", title: "UDCA dose and response tool", html: `
<p>Enter weight to get the UDCA dose range, then the liver tests at 6–12 months to check the response (Paris II).</p>
<div class="calc" data-calc="pbcresponse"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Disease treatment</h4>
<ul><li><b>Ursodeoxycholic acid (UDCA) 13–15 mg/kg/day</b>, lifelong (Merck; APASL).${r(2)}${r(3)} Not on NEML.</li>
<li>Assess at 6–12 months. If the response is inadequate, refer to a hepatologist for second-line drugs (fibrates, obeticholic acid, seladelpar or elafibranor — none on NEML).</li></ul>
<h4>Itch</h4>
<ul><li>First: cholestyramine 4–16 g/day; give other medicines 1 hour before or 4–6 hours after (APASL; Merck).</li>
<li>Second: ${dr("rifampicin")} 150–300 mg twice daily (APASL); check liver tests (can cause hepatitis).</li>
<li>Others: naltrexone, sertraline (Merck). Intractable itch is a transplant indication (APASL).</li></ul>
<h4>Bones and vitamins</h4>
<ul><li>Calcium 1000–1500 mg/day and vitamin D 1000 IU/day; alendronate 70 mg weekly for osteoporosis (APASL).</li>
<li>Replace vitamins A, D, E, K if deficient (Merck).</li></ul>
<h4>Cirrhosis care</h4>
<ul><li>Screen for varices if portal hypertension signs; HCC surveillance especially in men, advanced disease and non-responders (APASL). See cirrhosis page.</li>
<li>Transplant referral if MELD ≥ 15, Mayo risk score > 7.8, or intractable itch (APASL; Merck).</li></ul>
<h4>PSC</h4>
<ul><li>No proven drug therapy; UDCA has no clear survival benefit (Merck). Annual MRCP ± CA 19-9 for cholangiocarcinoma; colonoscopy for IBD. Treat cholangitis episodes and dominant strictures; transplant for end-stage disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Ursodeoxycholic acid", "PBC disease-modifying", "13–15 mg/kg/day; not on NEML"],
["Cholestyramine", "Itch (first line)", "4–16 g/day; not on NEML"],
[dr("rifampicin"), "Itch (second line)", "150–300 mg twice daily; NEML"],
["Alendronate", "Osteoporosis", "70 mg weekly; NEML"],
["Calcium + vitamin D", "Bone health", "NEML combination tablet"],
["Bezafibrate / fenofibrate / OCA", "Second-line", "Specialist; not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Pregnancy is possible; itch may worsen; specialist care (APASL)"],
["Men with PBC", "Higher HCC risk — surveillance (APASL)"],
["AMA positive, normal liver tests", "Annual tests (APASL)"],
["Young people with ulcerative colitis and raised ALP", "Think PSC — MRCP"],
["Elderly", "Fracture risk; check bone density"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 52, itchy, ALP 3× ULN, normal ultrasound", "Send AMA; start UDCA if positive"],
["On UDCA 1 year, ALP still 2.5× ULN", "Inadequate response — hepatologist for second-line therapy"],
["Unbearable itch despite cholestyramine", "Add rifampicin with liver test checks; consider transplant referral"],
["Man, 30, ulcerative colitis, raised ALP", "MRCP for PSC; annual surveillance"],
["PBC with jaundice and ascites", "Advanced — MELD; transplant referral"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Cirrhosis and portal hypertension", "Varices, ascites"],
["Hepatocellular carcinoma", "2.4–6.6 per 1000 person-years (APASL)"],
["Osteoporosis", "Fractures"],
["Fat-soluble vitamin deficiency", "Night blindness, bleeding"],
["Cholangiocarcinoma (PSC)", "10–20% (Merck)"],
["Recurrence after transplant", "About 15% early, > 30% by 10 years (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular liver tests on UDCA; formal response check at 6–12 months (APASL). Bone density check (osteoporosis is common). Varices and HCC screening when cirrhotic. PSC: yearly MRCP ± CA 19-9 and colonoscopy if IBD.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Xanthelasma palpebrarum", src: "images/pbc-xanthelasma.jpg", mod: "Clinical photograph", ctx: "Adult eye examination", loc: "Upper eyelid, near the inner corner", find: "A soft yellow plaque on the upper eyelid (arrow)", interp: "Xanthelasma — cholesterol deposits; may be seen in cholestatic liver disease such as PBC, and in other causes of high cholesterol", by: "Bobtheowl2", page: "https://commons.wikimedia.org/wiki/File:Xanthelasma_palpebrarum.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised ALP", [F.d("GGT raised? (liver source)"), F.a, F.e("Ultrasound: ducts dilated?"), F.a, F.b([["Dilated", F.e("Obstruction — stones, tumour")], ["Normal", F.d("AMA positive?")]]), F.a, F.b([["Yes", F.s("PBC — UDCA")], ["No", F.e("sp100/gp210, MRCP (PSC), biopsy")]]), F.a, F.ok("Review response at 6–12 months")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring a raised ALP", "PBC missed until cirrhosis", "Check GGT and AMA"],
["Stopping UDCA when tests normalise", "Disease progresses", "Lifelong"],
["Cholestyramine with other drugs together", "Blocks their absorption", "Space by 1 h before / 4–6 h after"],
["Not checking response", "Non-responders miss second-line", "Paris II at 6–12 months"],
["Forgetting bones", "Fractures", "DEXA, calcium, vitamin D"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient with PBC?", "A woman aged 40–70.")}
${qa("Intern/MO", "Key antibody?", "Anti-mitochondrial antibody (AMA), positive in 90–95%.")}
${qa("Intern/MO", "UDCA dose?", "13–15 mg/kg/day.")}
${qa("Specialist", "Paris II response criteria?", "ALP and AST ≤ 1.5× ULN with normal bilirubin.")}
${qa("Specialist", "Main cancer risk in PSC?", "Cholangiocarcinoma (10–20%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (causes of cirrhosis). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Primary Biliary Cholangitis; Primary Sclerosing Cholangitis. 2026. <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/fibrosis-and-cirrhosis/primary-biliary-cholangitis-pbc" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">You H, Ma X, Efe C, et al. APASL clinical practice guidance: the diagnosis and management of patients with primary biliary cholangitis. Hepatol Int 2022;16(1):1–23. <a href="https://doi.org/10.1007/s12072-021-10276-6" target="_blank" rel="noopener">doi:10.1007/s12072-021-10276-6</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read directly</span>", "Mentioned only as a cirrhosis cause"],
["Merck PBC + PSC", "<span class='pass'>Read directly</span>", "2026"],
["APASL 2022", "<span class='pass'>Full text read</span>", "PMC8843914"],
["UDCA 13–15 mg/kg/day", "<span class='pass'>2 sources</span>", "Merck + APASL"],
["Cholestyramine 4–16 g", "<span class='pass'>2 sources</span>", "Merck + APASL"],
["Rifampicin 150–300 mg BD", "<span class='unv'>1 source</span>", "APASL (Merck names drug only)"],
["Calcium / vitamin D / alendronate doses", "<span class='unv'>1 source</span>", "APASL"],
["Calculator", "<span class='pass'>Tested</span>", "pbcresponse"]], "qc")}` }
]
});
