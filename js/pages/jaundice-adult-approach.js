/* Jaundice in adults: an approach — NEW (batch N-128, 16 Dec 2026).
   Related: hepatitis-adult, abnormal-lfts, gallstones-adult, cirrhosis-adult, dili-adult, pancreatic-cancer, haemolytic-anaemia, acute-liver-failure-adult.
   Sources read: Merck Manual Professional, Jaundice (bilirubin metabolism; visible at 34–51 µmol/L; commonest causes — inflammatory hepatitis,
   alcohol-related liver disease, biliary obstruction; history — prodrome, stool colour, itch, pain; red flags — marked abdominal pain, altered
   mental status, GI bleeding, bruising/petechiae; cholangitis — fever + RUQ pain, emergency; gradual jaundice with itch, weight loss, pale stools
   → cholestasis; Gilbert — recurrent mild jaundice; ultrasound first; MRCP/EUS/ERCP; biopsy occasionally; jaundice itself needs no treatment in
   adults). Marked: R-ratio thresholds, Bhutan causes (expert/local). No image used. */
registerPage({
id: "jaundice-adult-approach",
title: "Jaundice in adults (approach)",
subtitle: "Yellow eyes in an adult usually mean hepatitis (viral, alcohol, drugs such as TB treatment) or a blocked bile duct. Ask about fever and pain, look for confusion and bleeding, check the liver tests' pattern and get an ultrasound. Fever with right upper pain and jaundice is cholangitis — an emergency.",
age: "Adults", specs: ["gi", "medicine"],
keywords: ["jaundice", "yellow eyes", "icterus", "obstructive jaundice", "hyperbilirubinaemia", "cholestasis", "Gilbert syndrome", "approach to jaundice"],
related: ["hepatitis-adult", "abnormal-lfts", "gallstones-adult", "cirrhosis-adult", "dili-adult", "pancreatic-cancer", "haemolytic-anaemia", "acute-liver-failure-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Commonest causes: hepatitis (viral, autoimmune, toxic), alcohol-related liver disease, biliary obstruction (Merck).${r(1)} Red flags: severe abdominal pain, confusion, GI bleeding, bruising; fever + RUQ pain = <b>cholangitis</b> (Merck). <b>Ultrasound first</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Visible</h4><p>&gt; 34–51 µmol/L.</p></div>
<div><h4>Pattern</h4><p>ALT vs ALP.</p></div>
<div><h4>Scan</h4><p>Ultrasound.</p></div>
<div><h4>Fever + pain</h4><p>Cholangitis.</p></div>
<div><h4>INR/confusion</h4><p>Liver failure.</p></div>
<div><h4>Drugs</h4><p>TB drugs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hepatitis A/E outbreaks, hepatitis B, alcohol-related liver disease, TB drug hepatitis and gallstones are common causes in Bhutan ${LB.loc()}. ERCP is available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Mechanisms (Merck)", html: `${tbl(["Type", "Examples"], [["Unconjugated", "Haemolysis, Gilbert"],["Hepatocellular", "Viral, alcohol, drugs, autoimmune"],["Cholestatic", "Stones, cancer (pancreas, bile duct), drugs, PBC"]])}` },

{ id: "patho", title: "Bilirubin", html: `<p>Conjugated bilirubin darkens urine before jaundice is visible (Merck).</p>` },

{ id: "conflicts", title: "Note", html: `<p>Many disorders cause both conjugated and unconjugated rises (Merck).</p>` },

{ id: "presentation", title: "History (Merck)", html: `<ul><li>Prodrome, fever, stool colour, itch, pain, alcohol, drugs, herbal remedies, travel, contacts, family history.</li></ul>` },

{ id: "ddx", title: "Red flags (Merck)", html: `${tbl(["Flag", "Think"], [["Fever + RUQ pain", "Cholangitis"],["Confusion, high INR", "Liver failure"],["GI bleed", "Varices, coagulopathy"],["Weight loss, painless", "Cancer"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Bilirubin (fractionated), ALT, ALP, GGT, albumin, INR", "Pattern, severity"],["FBC, film, LDH", "Haemolysis"],["Hepatitis serology", "A, E, B, C"],["Ultrasound", "First (Merck)"],["MRCP/ERCP", "Dilated ducts (Merck)"]])}` },

{ id: "staging", title: "Jaundice tool", html: `
<p>Enter liver tests and tick features: the tool gives pattern and urgency (Merck).</p>
<div class="calc" data-calc="jaundicework"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Treat cause; jaundice itself needs no treatment in adults (Merck).</li><li>Cholangitis: ${dr("ceftriaxone")} + ${dr("metronidazole")}, urgent drainage ${LB.exp()}.</li><li>Itch: cholestyramine where available ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs to suspect", html: `<p>Isoniazid, rifampicin, pyrazinamide, paracetamol overdose, co-amoxiclav, herbal remedies (see dili-adult).</p>` },

{ id: "populations", title: "Pregnancy", html: `<p>Hepatitis E, HELLP, AFLP, cholestasis of pregnancy ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Painless jaundice, weight loss, 65", "Ultrasound/CT — pancreatic cancer"],["Fever, rigors, RUQ pain, jaundice", "Cholangitis — antibiotics, ERCP"],["Young, mild jaundice when fasting", "Gilbert"]])}` },

{ id: "complications", title: "Complications", html: `<p>Liver failure, sepsis, bleeding ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat LFTs until normal ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Adult jaundice", [F.s("Red flags?"), F.a, F.e("LFT pattern"), F.a, F.e("Ultrasound → MRCP/ERCP or serology")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing cholangitis", "Sepsis death", "Fever + pain"],["Continuing TB drugs", "Liver failure", "Stop, assess"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bilirubin when jaundice visible?", "34–51 µmol/L (Merck).")}
${qa("Intern/MO", "First imaging?", "Ultrasound (Merck).")}
${qa("Specialist", "Commonest causes?", "Hepatitis, alcohol, biliary obstruction (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Jaundice. <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/jaundice" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Core"],["R ratio, Bhutan", "<span class='warn'>Expert/local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "jaundicework"]], "qc")}` }
]
});
