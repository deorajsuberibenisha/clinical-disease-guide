/* Biliary atresia. NEW disease (batch N-85, 9 Dec 2026). Neonatal jaundice approach: neojaundice-child.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: phytomenadione (vitamin K) 10 mg/mL; cotrimoxazole.
   Merck Manual Professional, Biliary atresia (Aug 2025, updated Sept 2025: progressive sclerosis of extrahepatic bile duct;
   1 in 5,000–20,000 live births, highest in Asia; cholestatic jaundice at 2 weeks in an otherwise healthy infant warrants
   investigation; dark urine (conjugated bilirubin), acholic stools, hepatosplenomegaly; at 2–3 months poor growth, pruritus,
   irritability; polysplenia/asplenia in 50% of the syndromic form (BASM), congenital heart disease ~15%, intestinal atresia up to 5%;
   raised total and direct bilirubin; ultrasound small or absent gallbladder — nonspecific; hepatobiliary scan: excretion into gut
   rules out BA, lack of excretion not diagnostic; alpha-1 antitrypsin, sweat chloride; MMP-7 94% sensitive; definitive diagnosis
   liver biopsy + intraoperative cholangiography; Kasai portoenterostomy ideally < 30 days (intro: before 45–60 days), ≥ 60 days
   success markedly reduced; recurrent ascending cholangitis; prophylactic antibiotics (TMP-SMX, neomycin) often for a year;
   ursodiol often used; fat-soluble vitamins A, D, E, K very important; transplant referral if cholestasis persists ≥ 3 months;
   30% need transplant at median 6 years, up to 80% by age 20; post-transplant long-term survival ~80%).
   Yang HH et al., Pediatr Surg Int 2026;42:449 (PMC13683497; Taiwan nationwide 2008–2019; 1.5–1.6 per 10,000 live births; national
   stool colour card screening since 2004; 334 after Kasai, mean age 49.5 days; cholangitis 76.3%, 85.9% of episodes in first year;
   cirrhosis 30.8%, portal hypertension 20.1%, transplant 33.8%; corticosteroids given to 96% — longer use associated with more
   transplant, probably reflecting severity). */
registerPage({
id: "biliary-atresia",
title: "Biliary Atresia",
subtitle: "In some newborns the bile ducts outside the liver scar and close, so bile cannot reach the gut. The baby stays yellow after 2 weeks of age, passes pale, chalky stools and dark urine, but may otherwise look well and feed well. An operation (Kasai) done early — ideally in the first month — restores bile flow in many; late diagnosis leads to cirrhosis and the need for a liver transplant. Pale stools are the warning sign every parent and health worker should know.",
age: "Newborns and infants (first 2–3 months)", specs: ["paeds", "neo", "surg", "gi"],
keywords: ["biliary atresia", "neonatal cholestasis", "conjugated hyperbilirubinaemia", "prolonged jaundice", "pale stools", "acholic stools", "clay coloured stool", "dark urine baby", "stool colour card", "Kasai portoenterostomy", "liver transplant child", "BASM"],
related: ["neojaundice-child", "hepatitis-child", "alpha-1-antitrypsin-deficiency", "inborn-errors-metabolism", "cirrhosis-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Any baby still jaundiced at 2 weeks needs a conjugated (direct) bilirubin, and any baby with pale stools needs urgent referral — Kasai surgery works best before 30 days and is markedly less successful after 60 days (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Common in Asia</h4><p>1 in 5,000–20,000; highest in Asia (Merck).</p></div>
<div><h4>Signs</h4><p>Jaundice &gt; 2 weeks, pale stools, dark urine (Merck).</p></div>
<div><h4>Test</h4><p>Total + direct bilirubin; ultrasound (Merck).</p></div>
<div><h4>Diagnosis</h4><p>Biopsy + operative cholangiogram (Merck).</p></div>
<div><h4>Operation</h4><p>Kasai, ideally &lt; 30 days (Merck).</p></div>
<div><h4>Later</h4><p>Cholangitis; transplant in many (Merck; Yang 2026).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Prolonged jaundice is common and usually harmless (breast-milk jaundice), so the danger is being falsely reassured. Ask every mother of a jaundiced baby over 2 weeks about stool colour and urine colour, and check direct bilirubin. Taiwan's national stool colour card programme (since 2004) shows how simple screening helps (Yang 2026). Kasai surgery and liver transplant require referral (often abroad) — the referral must happen in weeks, not months. Give vitamin K (NEML phytomenadione) to cholestatic babies — fat-soluble vitamins are very important (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["What", "Progressive sclerosis of extrahepatic bile ducts (Merck)"],
["Incidence", "1 in 5,000–20,000; Taiwan 1.5–1.6 per 10,000 (Merck; Yang 2026)"],
["Associated anomalies", "Polysplenia/asplenia syndrome, heart disease ~15%, intestinal atresia ≤ 5% (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Biliary atresia", [F.s("Bile ducts inflame and scar"), F.a, F.e("No bile reaches gut — pale stools"), F.a, F.e("Bile backs up — jaundice, dark urine"), F.a, F.e("Liver fibrosis → cirrhosis if untreated")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Yang 2026", "This guide"], [
["Best age for Kasai", "&lt; 30 days; also 'before 45–60 days'", "No difference ≤ 40, 41–60, &gt; 60 days in this cohort", "As early as possible"],
["Steroids after Kasai", "Not mentioned", "96% given; benefit unclear", "Surgeon's decision"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Jaundice", "Persisting at 2 weeks in a well baby"],
["Stools", "Pale/acholic"],
["Urine", "Dark (conjugated bilirubin)"],
["Liver/spleen", "Enlarged"],
["2–3 months", "Poor growth, itching, irritability"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Breast-milk jaundice", "Unconjugated; yellow stools; well"],
["Neonatal hepatitis / infection", "Unwell; TORCH, sepsis"],
["Alpha-1 antitrypsin deficiency", "Level/phenotype (Merck)"],
["Cystic fibrosis", "Sweat test (Merck)"],
["Inborn errors", "Metabolic tests"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["Total + direct bilirubin", "Both raised"],
["Ultrasound", "Small or absent gallbladder (nonspecific)"],
["Hepatobiliary scan", "Gut excretion rules out BA"],
["Alpha-1 antitrypsin, sweat chloride", "Exclude mimics"],
["Liver biopsy + intraoperative cholangiogram", "Definitive"]])}
` },

{ id: "staging", title: "Prolonged jaundice check", html: `
<p>Enter age and tick findings; the tool says how urgently to investigate and refer (Merck).</p>
<div class="calc" data-calc="bacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Kasai portoenterostomy</b> — ideally under 30 days; success markedly reduced at 60 days or more (Merck).${r(1)}</li>
<li>After surgery: prophylactic antibiotics (e.g. ${dr("cotrimoxazole")}) often for a year; ursodiol often used; vitamins A, D, E, K (Merck).</li>
<li>Treat cholangitis promptly — 76% had at least one episode, mostly in the first year (Yang 2026).${r(2)}</li>
<li>Refer for transplant if cholestasis persists 3 months after Kasai (Merck).</li>
<li>Late diagnosis with cirrhosis: transplant assessment (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Phytomenadione (vitamin K)", "Fat-soluble vitamin replacement (Merck)", "NEML; dose by specialist"],
[dr("cotrimoxazole"), "Cholangitis prophylaxis ~1 year (Merck)", "Dose by weight"],
["Ursodeoxycholic acid", "Choleretic (Merck)", "Not on NEML"],
["Vitamins A, D, E", "Replacement (Merck)", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Babies with heart disease or situs anomalies", "Think syndromic BA (Merck)"],
["Breastfed babies with prolonged jaundice", "Still check stool colour"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["3-week-old, yellow, feeding well, stools pale yellow-white", "Direct bilirubin + ultrasound today; refer"],
["Mother says stools were yellow at birth, now pale", "Classic — urgent"],
["After Kasai: fever, more jaundice", "Cholangitis — IV antibiotics"],
["Diagnosed at 4 months", "Kasai less successful — surgeon + transplant team"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Cholangitis", "76% (Yang 2026)"],
["Cirrhosis, portal hypertension", "30.8%, 20.1% (Yang 2026)"],
["Liver transplant", "30% by median 6 years, up to 80% by 20 (Merck)"],
["Vitamin deficiency, poor growth", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Lifelong hepatology follow-up: growth, vitamins, liver function, signs of portal hypertension; transplant referral when needed (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Biliary atresia at operation", src: "images/biliary-atresia-op.jpg", mod: "Operative photograph", ctx: "Complete extrahepatic biliary atresia", loc: "Porta hepatis", find: "The extrahepatic bile duct is a thin fibrous cord instead of a patent duct, beside the liver", interp: "Intraoperative cholangiography and biopsy confirm the diagnosis before Kasai portoenterostomy (Merck)", by: "Chardot C (Orphanet J Rare Dis 2006)", page: "https://commons.wikimedia.org/wiki/File:Bilatresia.jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Jaundice at ≥ 2 weeks", [F.e("Total + direct bilirubin; stool colour"), F.a, F.d("Conjugated / pale stools?"), F.a, F.b([["Yes", F.e("Urgent ultrasound + referral")], ["No", F.ok("Likely breast-milk jaundice; review")]]), F.a, F.e("Biopsy, cholangiogram → Kasai")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["'Breast-milk jaundice' without direct bilirubin", "Window for Kasai lost", "Test at 2 weeks"],
["Not asking stool colour", "Key sign missed", "Ask and look"],
["Waiting for the baby to look ill", "Well babies have BA too (Merck)", "Act on pale stools"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key stool sign?", "Pale/acholic stools (Merck).")}
${qa("Intern/MO", "When to check direct bilirubin?", "Jaundice persisting at 2 weeks (Merck).")}
${qa("Specialist", "Ideal Kasai timing?", "Under 30 days; poor after 60 days (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Biliary atresia. Aug 2025, updated Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-gastrointestinal-anomalies/biliary-atresia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Yang HH, et al. Nationwide outcomes of biliary atresia after Kasai portoenterostomy in Taiwan. Pediatr Surg Int 2026;42:449. PMC13683497. <a href="https://europepmc.org/article/PMC/PMC13683497" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "2025"],
["Yang 2026 cohort", "<span class='pass'>Read directly</span>", "Europe PMC"],
["Drug doses", "<span class='unv'>Not read</span>", "Sources name drugs only"],
["Calculator", "<span class='pass'>Tested</span>", "bacheck"]], "qc")}` }
]
});
