/* Approach to an enlarged liver (hepatomegaly) — NEW (batch N-119, 16 Dec 2026).
   Related: abnormal-lfts, masld-adult, hepatitis-adult, cirrhosis-adult, liverabscess-adult, hydatid, budd-chiari-syndrome, hf-child,
   splenomegaly-approach, wilson-haemochromatosis.
   Sources read: Merck Manual Professional, Evaluation of the patient with a liver disorder — table Interpretation of physical findings:
   hepatomegaly causes (acute hepatitis, steatotic liver disease, alcohol-related, passive venous congestion, haemorrhage into cyst/parenchyma,
   metastatic cancer, biliary obstruction); palpable mass = cancer; firm irregular blunt edge = cirrhosis; tenderness = acute hepatitis,
   congestion, haemorrhage, cancer, outflow obstruction (often overdiagnosed — percuss rib cage); rub/bruit = tumour, HHT; splenomegaly with
   portal hypertension; asterixis, fetor; signs of chronic liver disease. Merck splenomegaly page (Dec 2024) for combined hepatosplenomegaly
   causes. Bhutan STG 2024 lists hepatomegaly in heart failure, liver abscess and kala-azar sections. Marked: normal liver span, Riedel's lobe,
   paediatric causes, test sequence (expert). */
registerPage({
id: "hepatomegaly-approach",
title: "Approach to an enlarged liver (hepatomegaly)",
subtitle: "A liver edge below the ribs may be normal (a low-lying or Riedel's lobe, hyperinflated chest) or a sign of fatty liver, hepatitis, heart failure, abscess, hydatid cyst or cancer. Percuss the span, feel the edge, look for the spleen and signs of chronic liver disease, then test.",
age: "All ages", specs: ["gi", "medicine", "paeds"],
keywords: ["hepatomegaly", "enlarged liver", "liver span", "palpable liver", "tender liver", "hepatosplenomegaly", "Riedel lobe", "congestive hepatopathy", "nutmeg liver", "liver mass"],
related: ["abnormal-lfts", "masld-adult", "hepatitis-adult", "cirrhosis-adult", "liverabscess-adult", "hydatid", "budd-chiari-syndrome", "hf-child", "splenomegaly-approach", "wilson-haemochromatosis"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Hepatomegaly causes: <b>acute hepatitis, steatotic (fatty) liver, alcohol-related liver disease, passive venous congestion, haemorrhage, metastatic cancer, biliary obstruction</b> (Merck).${r(1)} A hard irregular mass suggests cancer; a firm, blunt, irregular edge suggests cirrhosis; tenderness suggests hepatitis, congestion, bleeding or outflow obstruction (Merck).${r(1)} Start with liver tests and ultrasound ${LB.exp()}.</p>
<div class="glance">
<div><h4>Measure</h4><p>Span by percussion.</p></div>
<div><h4>Feel</h4><p>Edge, surface, tender.</p></div>
<div><h4>Look</h4><p>Spleen, CLD signs.</p></div>
<div><h4>Commonest</h4><p>Fatty liver.</p></div>
<div><h4>Tender + fever</h4><p>Abscess.</p></div>
<div><h4>Test</h4><p>LFT + ultrasound.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG mentions hepatomegaly in heart failure, liver abscess and kala-azar ${r(2)}. In Bhutan, alcohol-related liver disease, hepatitis B, amoebic liver abscess and hydatid disease (dogs, livestock) are important causes; ultrasound is available at most district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [
["Inflammation", "Viral, alcoholic, drug-induced, autoimmune hepatitis (Merck; autoimmune expert)"],
["Infiltration — fat", "MASLD, alcohol (Merck)"],
["Infiltration — other", "Amyloid, glycogen storage, haemochromatosis, Wilson " + LB.exp()],
["Congestion", "Right heart failure, constrictive pericarditis, Budd–Chiari (Merck)"],
["Space-occupying", "Abscess (amoebic, pyogenic), hydatid cyst, metastases, HCC (Merck; abscess/hydatid expert)"],
["Biliary obstruction", "Stones, tumour (Merck)"],
["Haematological / infection", "Leukaemia, lymphoma, malaria, kala-azar, TB (Merck splenomegaly table)"]])}
` },

{ id: "patho", title: "Mechanisms", html: `<p>The liver enlarges through cell swelling and inflammation, deposition (fat, glycogen, iron, amyloid), venous congestion, or space-occupying lesions ${LB.exp()}. Cirrhotic livers often <b>shrink</b> late, so a small liver does not exclude disease ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Palpable edge = hepatomegaly", "Yes", "Not if span normal (ptosis)", "Measure span; ultrasound if doubt " + LB.exp()],
["Tenderness", "Strong sign", "Often overdiagnosed (anxiety)", "Percuss/compress rib cage (Merck)"]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Alcohol, hepatitis risk, drugs/herbs, travel, dog contact (hydatid), fever, weight loss, breathlessness/oedema (expert).</li>
<li>Normal span roughly 6–12 cm in the mid-clavicular line ${LB.exp()}.</li>
<li>Edge: smooth/tender (hepatitis, congestion), hard/irregular (cancer), firm/blunt (cirrhosis) (Merck).</li>
<li>Look for spleen, ascites, jaundice, spider naevi, asterixis, raised JVP (Merck).</li>
<li>Pulsatile liver: tricuspid regurgitation ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Patterns", html: `
${tbl(["Pattern", "Think of"], [
["Tender + fever + one lesion", "Abscess (amoebic/pyogenic)"],
["Raised JVP, oedema, tender smooth liver", "Congestive heart failure"],
["Hepatosplenomegaly + fever", "Malaria, kala-azar, typhoid, lymphoma, TB"],
["Hard nodular liver + weight loss", "Metastases, HCC"],
["Obese, diabetic, mild ALT rise", "MASLD"],
["Cyst on ultrasound, dog contact", "Hydatid"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Why"], [
["LFT, INR, albumin", "Pattern and function (see abnormal LFTs) " + LB.exp()],
["Ultrasound with Doppler", "Size, fat, mass, abscess, cyst, vessels " + LB.exp()],
["CBC, malaria test", "Infection, haematological " + LB.exp()],
["HBsAg, anti-HCV", "Viral hepatitis " + LB.exp()],
["Echocardiogram", "Congestion " + LB.exp()],
["AFP, CT/MRI, biopsy", "Mass " + LB.exp()]])}` },

{ id: "staging", title: "Hepatomegaly work-up tool", html: `
<p>Enter the liver span and tick the findings: the tool gives the likely group and first tests (Merck findings table; spans expert).</p>
<div class="calc" data-calc="liverwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause: stop alcohol and hepatotoxic drugs; manage heart failure; drain or treat abscess; hydatid surgery/albendazole; refer masses ${LB.exp()}.</li>
<li>Fatty liver: weight loss, diabetes and lipid control (see MASLD) ${LB.exp()}.</li>
<li>Hepatitis B: assess for antiviral therapy (see hepatitis) ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Avoid hepatotoxins (excess paracetamol, alcohol, unregulated herbal products) while investigating ${LB.exp()}. Cause-specific drugs are in the linked chapters.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Neonates and infants", "Liver normally palpable 2–3 cm; consider metabolic, heart failure, infection " + LB.exp()],
["Children", "Malaria, kala-azar, glycogen storage, heart failure " + LB.exp()],
["Pregnancy", "Fatty liver of pregnancy, HELLP " + LB.exp()],
["Older adults", "Metastases, congestion " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Fever, right upper quadrant pain, tender liver", "Ultrasound — abscess; metronidazole and drainage if large"],
["Herder with painless liver cyst", "Hydatid serology — do not aspirate blindly"],
["Breathless, raised JVP, big tender liver", "Treat heart failure"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Liver failure, portal hypertension", LB.exp()],
["Abscess rupture", LB.exp()],
["Cyst rupture/anaphylaxis (hydatid)", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat LFTs and ultrasound after treating the cause; unexplained hepatomegaly with abnormal tests needs gastroenterology review ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Palpable liver", [F.s("Percuss span; edge; spleen"), F.a, F.d("Span enlarged?"), F.a, F.b([["Yes", F.e("LFT, ultrasound, cause tests")], ["No", F.e("Ptosis/Riedel lobe — reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Edge felt in COPD = hepatomegaly", "Unneeded work-up", "Percuss upper border"],
["Aspirating a cyst", "Hydatid anaphylaxis", "Serology first " + LB.exp()],
["Missing JVP", "Congestion missed", "Examine neck veins"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name four causes of hepatomegaly.", "Hepatitis, fatty liver, congestion, metastases (Merck).")}
${qa("Intern/MO", "Firm blunt irregular edge?", "Cirrhosis (Merck).")}
${qa("Specialist", "Pulsatile liver?", "Tricuspid regurgitation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Evaluation of the patient with a liver disorder — Interpretation of physical findings; Splenomegaly (Dec 2024). <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/evaluation-of-the-patient-with-a-liver-disorder" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — heart failure, liver abscess, kala-azar.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck liver evaluation table", "<span class='pass'>Read directly</span>", "Causes, signs"],
["Bhutan STG", "<span class='pass'>Read directly</span>", "Mentions"],
["Calculator", "<span class='pass'>Tested</span>", "liverwork"]], "qc")}` }
]
});
