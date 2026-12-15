/* Abnormal liver tests and jaundice in adults: an approach — NEW (batch N-114, 14 Dec 2026).
   Related: hepatitis-adult, masld-adult, alcoholic-hepatitis, cirrhosis-adult, dili-adult, gallstones-adult, acute-liver-failure-adult,
   autoimmune-hepatitis-adult, wilson-haemochromatosis.
   Sources read: Merck Manual Professional, Laboratory tests of the liver and gallbladder (ALT/AST, ALP, GGT, bilirubin, albumin, PT/INR, AFP;
   AST:ALT < 1 most disease, > 2 alcohol; > 500 IU/L acute necrosis — viral, drug/toxin incl. paracetamol, ischaemic, autoimmune; < 300
   nonspecific — MASLD, cirrhosis, chronic viral hepatitis, cholestasis, cancer; GGT confirms hepatic ALP, induced by alcohol/drugs; INR
   rising → failure; vitamin K 10 mg correcting PT ≥ 30% in 24 h excludes hepatocellular dysfunction; FIB-4/APRI) and Jaundice (common causes
   hepatitis, alcohol, drugs, obstruction; Gilbert; red flags — marked pain, altered mental status, GI bleeding, ecchymoses; ultrasound first;
   MRCP/EUS/ERCP). Bhutan STG 2024: hepatitis B/C, alcoholic liver disease sections (checked by keyword). R ratio from DILI convention
   (expert). Marked: Bhutan alcohol and hepatitis B context, follow-up intervals, ALT thresholds for anti-TB drugs (expert/local). No image used. */
registerPage({
id: "abnormal-lfts",
title: "Abnormal liver tests and jaundice in adults (approach)",
subtitle: "Raised liver enzymes are among the commonest abnormal results in OPD — mostly from alcohol, fatty liver, hepatitis B or drugs. The pattern (hepatocellular or cholestatic), the size of the rise and the INR tell you where to look and how fast to act.",
age: "Adults", specs: ["medicine", "gi"],
keywords: ["abnormal liver function tests", "deranged LFTs", "raised ALT", "raised transaminases", "raised ALP", "raised GGT", "jaundice adult", "hyperbilirubinaemia", "Gilbert syndrome", "R ratio", "AST ALT ratio", "cholestatic pattern", "hepatocellular pattern"],
related: ["hepatitis-adult", "masld-adult", "alcoholic-hepatitis", "cirrhosis-adult", "dili-adult", "gallstones-adult", "acute-liver-failure-adult", "autoimmune-hepatitis-adult", "wilson-haemochromatosis"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Decide the <b>pattern</b>: hepatocellular (ALT/AST) vs cholestatic (ALP + GGT) (Merck).${r(1)} ALT &gt; 500 = acute necrosis (viral, drugs/paracetamol, ischaemia); mild rises = fatty liver, alcohol, chronic hepatitis (Merck). <b>AST:ALT &gt; 2 suggests alcohol</b> (Merck). Rising <b>INR</b> or confusion = liver failure (Merck).${r(1)} Cholestasis/jaundice → <b>ultrasound first</b> (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>ALT vs ALP.</p></div>
<div><h4>&gt; 500</h4><p>Acute injury.</p></div>
<div><h4>AST:ALT &gt; 2</h4><p>Alcohol.</p></div>
<div><h4>INR</h4><p>Function.</p></div>
<div><h4>Jaundice</h4><p>Ultrasound.</p></div>
<div><h4>Bhutan</h4><p>HBV, alcohol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol-related liver disease is a leading cause of medical admission and death in Bhutan; hepatitis B is also common ${LB.loc()}. Ask about ara/bangchang and herbal or traditional medicines ${LB.loc()}. Anti-TB drug hepatotoxicity is frequent in TB programmes (see dili-adult) ${LB.exp()}. HBsAg and ultrasound are available at most hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "What the tests mean (Merck)", html: `
${tbl(["Test", "Reflects", "Note"], [
["ALT", "Hepatocyte injury", "More liver-specific"],
["AST", "Liver, heart, muscle, red cells", "Rhabdomyolysis, MI raise AST"],
["ALP", "Cholestasis, bone", "Confirm hepatic source with GGT"],
["GGT", "Cholestasis; induced by alcohol, drugs", "Alone not specific"],
["Bilirubin", "Excretion", "Fractionate"],
["Albumin, INR", "Synthetic function", "INR changes in hours; albumin in weeks"]])}
` },

{ id: "patho", title: "Patterns", html: `
${tbl(["Pattern", "R ratio", "Causes (Merck)"], [
["Hepatocellular", "≥ 5", "Viral hepatitis, alcohol, MASLD, drugs, ischaemia, autoimmune, Wilson, haemochromatosis"],
["Cholestatic", "≤ 2", "Stones, tumour, drugs, PBC/PSC, infiltration"],
["Mixed", "2–5", "Drugs, alcohol hepatitis"],
["Isolated bilirubin", "—", "Gilbert, haemolysis"]])}
<p>R = (ALT ÷ ULN) ÷ (ALP ÷ ULN) ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Mild isolated ALT rise", "Repeat in 3–6 months", "Full liver screen at once", "Liver screen if persistent or risk factors " + LB.exp()]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Alcohol (units), drugs/herbs, TB treatment, travel, sexual history, transfusion, family history (Merck) ${r(2)}.</li>
<li>Jaundice, pale stools, dark urine, itch, pain, fever (Merck).</li>
<li>Stigmata: spider naevi, ascites, splenomegaly, encephalopathy.</li>
<li>Red flags: marked pain, confusion, GI bleeding, bruising (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Common causes in Bhutan", html: `
${tbl(["Cause", "Clue"], [
["Alcohol", "AST:ALT > 2, raised GGT, MCV (see alcoholic-hepatitis)"],
["Hepatitis B", "HBsAg (see hepatitis-adult)"],
["Hepatitis A/E", "Acute, ALT > 500, outbreaks"],
["MASLD", "Obesity, diabetes (see masld-adult)"],
["Drugs (anti-TB, herbal)", "Timing (see dili-adult)"],
["Gallstones", "Pain, cholestatic (see gallstones-adult)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Step", "Tests"], [
["First", "Repeat LFT, INR, FBC, HBsAg, anti-HCV, ultrasound (Merck)"],
["Acute hepatitis", "HAV IgM, anti-HEV, paracetamol level"],
["Chronic", "Lipids, HbA1c, ferritin/transferrin saturation, autoantibodies, ceruloplasmin (< 40 y)"],
["Fibrosis", "FIB-4 or APRI (Merck)"],
["AFP", "Cirrhosis or mass (Merck)"]])}
` },

{ id: "staging", title: "LFT pattern tool", html: `
<p>Enter results with lab upper limits and tick features: the tool gives pattern, ratios, red flags and next steps (Merck).</p>
<div class="calc" data-calc="lftpattern"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause: alcohol cessation, weight loss, stop suspect drugs.</li>
<li>Urgent admission: INR ≥ 1.5 with encephalopathy, GI bleed, cholangitis ${LB.exp()}.</li>
<li>Obstructed ducts → surgical/ERCP referral (Merck).</li>
<li>Persistent unexplained abnormality → gastroenterology ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Cause-specific. ${dr("thiamine")} for heavy drinkers; ${dr("vitamin_k")} if INR high with cholestasis (Merck: 10 mg corrects PT ≥ 30% in 24 h when synthesis intact) ${r(1)}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "ALP normally rises (placental); cholestasis of pregnancy, AFLP, HELLP " + LB.exp()],
["On anti-TB drugs", "See dili-adult"],
["Athletes / muscle injury", "AST/ALT from muscle — check CK " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["ALT 70, GGT 150, AST 140 in a daily ara drinker", "Alcohol — stop, recheck 6 weeks"],
["ALT 1800, jaundice, INR 2.1, drowsy", "Acute liver failure — admit, refer"],
["Bilirubin 40 unconjugated, enzymes normal, fasting during Lomba", "Gilbert"]])}
` },

{ id: "complications", title: "Complications of missed disease", html: `${tbl(["Missed", "Result"], [
["Chronic hepatitis B", "Cirrhosis, HCC"],
["Cholangitis", "Sepsis"],
["Drug injury", "Acute liver failure"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Mild rise with risk factor: repeat after 1–3 months of addressing it ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal LFTs", [F.s("Red flags / INR ≥ 1.5?"), F.a, F.b([["Yes", F.e("Admit, refer")], ["No", F.d("Pattern?")]]), F.a, F.b([["Hepatocellular", F.e("Viral, alcohol, MASLD, drug screen")], ["Cholestatic", F.e("Ultrasound: ducts dilated?")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring INR", "Missed failure", "Always check"],
["Blaming fatty liver without HBsAg", "Missed HBV", "Test"],
["Isolated GGT = liver disease", "GGT induced by alcohol/drugs", "Interpret"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme suggests cholestasis?", "ALP (with GGT) (Merck).")}
${qa("Intern/MO", "AST:ALT > 2 suggests?", "Alcohol-related liver disease (Merck).")}
${qa("Specialist", "Causes of ALT > 500?", "Acute viral, drug/toxin, ischaemic, autoimmune (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Laboratory tests of the liver and gallbladder. <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Jaundice. <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/jaundice" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (hepatitis, alcoholic liver disease).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck liver tests, jaundice", "<span class='pass'>Read directly</span>", "Patterns, red flags"],
["R ratio", "<span class='warn'>Expert convention</span>", "Marked"],
["Bhutan context, thresholds", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "lftpattern"]], "qc")}` }
]
});
