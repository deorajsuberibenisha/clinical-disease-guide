/* Alcoholic (alcohol-associated) hepatitis — NEW (batch N-100, 14 Dec 2026).
   Related: alcohol-adult, cirrhosis-adult, thiamine-adult, ugib-adult, acute-liver-failure-adult, hepatitis-adult, aki-adult, nutrition-adult,
   delirium-adult, liverabscess-adult.
   Sources read: Bhutan STG 2024 — no alcoholic hepatitis section (grep 0). Merck Manual Professional, Alcohol-related liver disease:
   NIAAA drinking definitions, women more susceptible, pathology (steatosis, ballooning, Mallory bodies, fibrosis), features of alcoholic
   hepatitis (fever, jaundice, RUQ pain, tender hepatomegaly, bruit), AST:ALT ≥ 2, GGT, ~40% deteriorate after admission, severity indexes
   (Maddrey DF ≥ 32, MELD > 20, Glasgow, Lille), prednisolone 40 mg/day for 4 weeks then taper if severe and no infection/GI bleeding/
   kidney failure, stop at day 7 if Lille shows non-response, STOPAH: no significant 28-day mortality benefit, pentoxifylline not effective,
   N-acetylcysteine as adjunct to steroids, nutrition and B vitamins, abstinence key, baclofen/acamprosate/naltrexone for craving,
   transplant for decompensated disease despite abstinence. NICE CG100 page read was the overview stub only. Marked: Lille formula
   (Louvet 2007, not read directly), NAC regimen, nutrition targets, antibiotic screening list (expert); Bhutan burden (local). No image used. */
registerPage({
id: "alcoholic-hepatitis",
title: "Alcoholic hepatitis",
subtitle: "An acute inflammatory liver injury in heavy drinkers: jaundice, fever and a tender enlarged liver, often on a background of cirrhosis. Severe alcoholic hepatitis (Maddrey ≥ 32 or MELD > 20) has a high one-month mortality. Abstinence, nutrition and treating infection are the basics; prednisolone helps some patients in the short term.",
age: "Adults", specs: ["medicine", "gi", "emerg"],
keywords: ["alcoholic hepatitis", "alcohol-associated hepatitis", "alcohol related hepatitis", "alcoholic liver disease", "ALD", "ARLD", "Maddrey", "discriminant function", "Lille score", "MELD", "prednisolone", "jaundice in drinker", "AST ALT ratio", "Glasgow alcoholic hepatitis score"],
related: ["alcohol-adult", "cirrhosis-adult", "thiamine-adult", "ugib-adult", "acute-liver-failure-adult", "hepatitis-adult", "aki-adult", "nutrition-adult", "delirium-adult", "liverabscess-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect it in a heavy drinker with new jaundice, AST &gt; ALT (ratio ≥ 2) and a tender liver (Merck).${r(1)} Calculate <b>Maddrey DF</b>: ≥ 32 = severe. If severe and there is no infection, bleeding or kidney failure, consider ${dr("prednisolone")} 40 mg daily for 28 days and stop at day 7 if the Lille score shows no response (Merck).${r(1)} Everyone needs abstinence, nutrition and ${dr("thiamine")}.</p>
<div class="glance">
<div><h4>Clue</h4><p>AST:ALT ≥ 2; AST rarely &gt; 300 ${LB.exp()}.</p></div>
<div><h4>Severe</h4><p>Maddrey ≥ 32 or MELD &gt; 20.</p></div>
<div><h4>Steroid</h4><p>Prednisolone 40 mg × 28 days.</p></div>
<div><h4>Day 7</h4><p>Lille ≥ 0.45 → stop.</p></div>
<div><h4>Not effective</h4><p>Pentoxifylline (Merck).</p></div>
<div><h4>Best treatment</h4><p>Lasting abstinence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No alcoholic hepatitis section in the Bhutan STG 2024 ${r(3)}. Alcohol-related liver disease is one of the leading causes of hospital death in Bhutan, and home-brewed ara and bangchang are widely drunk ${LB.loc()}. Most district hospitals can do bilirubin, PT/INR, creatinine and albumin — enough for Maddrey and Lille. Refer severe cases to JDWNRH or a regional referral hospital; liver transplant is not available in-country ${LB.loc()}. Link to alcohol-use support and counselling at every admission.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Point", "Detail"], [
["Spectrum (Merck)", "Fatty liver → alcoholic hepatitis → cirrhosis (often overlapping)"],
["Risk drinking (NIAAA, via Merck)", "Men &gt; 4 drinks/day or &gt; 14/week; women &gt; 3/day or &gt; 7/week"],
["Women", "More susceptible, even after adjusting for size (Merck)"],
["Other risks", "Duration and amount, genetics, obesity, hepatitis B/C, poor nutrition (Merck)"],
["Course", "~40% deteriorate after admission (Merck); severe disease has high 1–3-month mortality"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Alcohol injury to the liver (Merck)", [F.e("Heavy drinking over years"), F.a, F.b([["Acetaldehyde, oxidative stress", F.e("Hepatocyte ballooning, Mallory bodies")], ["Gut endotoxin", F.e("Neutrophil inflammation")]]), F.a, F.e("Cell death + fibrosis → liver failure, portal hypertension")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Common practice", "This guide"], [
["Steroids", "Consider in severe disease; STOPAH showed no significant 28-day mortality benefit", "Given to all severe", "Offer to severe, carefully selected; stop at day 7 if non-response"],
["Pentoxifylline", "Not shown to improve outcomes", "Still used when steroids contraindicated", "Not recommended"],
["N-acetylcysteine", "May be used with steroids", "Rarely used", "Optional adjunct " + LB.exp("regimen")],
["Liver biopsy", "Limited role", "Rarely done", "Only if diagnosis unclear"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Jaundice developing over weeks, in someone drinking heavily until recently (Merck) ${r(1)}.</li>
<li>Fever, anorexia, fatigue, right upper quadrant pain, tender hepatomegaly, sometimes a hepatic bruit.</li>
<li>Signs of chronic liver disease: spider naevi, palmar erythema, gynaecomastia, testicular atrophy, ascites.</li>
<li>Decompensation: encephalopathy, ascites, variceal bleeding, kidney injury, infection.</li>
<li>Malnutrition and muscle wasting are common.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Viral hepatitis (A, B, E)", "ALT very high (often &gt; 1000); serology (see hepatitis-adult)"],
["Drug-induced liver injury (paracetamol, TB drugs)", "Drug history; paracetamol in drinkers (see acute-liver-failure-adult)"],
["Liver abscess", "Fever, focal tenderness, ultrasound (see liverabscess-adult)"],
["Biliary obstruction / cholangitis", "Dilated ducts on ultrasound"],
["Decompensated cirrhosis with sepsis", "SBP, pneumonia — overlap is common"],
["Hepatocellular carcinoma", "Mass on ultrasound, AFP"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Point"], [
["Bilirubin, AST, ALT, ALP, GGT", "AST:ALT ≥ 2; GGT high (Merck)"],
["PT/INR, albumin", "Synthetic function; needed for Maddrey/MELD"],
["FBC", "Macrocytosis, low platelets (alcohol, hypersplenism), high WBC"],
["Creatinine, sodium, glucose", "Hepatorenal syndrome, MELD"],
["Infection screen", "Blood/urine cultures, ascitic tap (SBP), chest X-ray — before steroids " + LB.exp()],
["Ultrasound liver + Doppler", "Steatosis, cirrhosis, ascites, exclude obstruction/abscess/HCC (Merck)"],
["Hepatitis B, C serology", "Co-factor"]])}
` },

{ id: "staging", title: "Maddrey and Lille tool", html: `
<p>Enter PT, control PT and bilirubin for the Maddrey discriminant function (Merck). On day 7 of prednisolone, add age, albumin, day-7 bilirubin and creatinine for the Lille score (formula from Louvet 2007, not read directly) ${LB.exp()}.</p>
<div class="calc" data-calc="ahlille"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>All patients</h4>
<ul>
<li><b>Stop alcohol</b>; manage withdrawal (see alcohol-adult) — benzodiazepine dose care in liver failure (${dr("lorazepam")} preferred ${LB.exp()}).</li>
<li>${dr("thiamine")} IV before glucose; B vitamins, ${dr("folic_acid")} (Merck) ${r(1)}.</li>
<li>Nutrition: 35–40 kcal/kg/day and 1.2–1.5 g/kg protein; small frequent meals and a late-evening snack; tube feeding if intake poor ${LB.exp("targets")}.</li>
<li>Look for and treat infection early; treat encephalopathy (${dr("lactulose")}), ascites, bleeding (see cirrhosis-adult, ugib-adult).</li>
<li>Avoid nephrotoxins (NSAIDs, aminoglycosides) and sedatives.</li>
</ul>
<h4>Severe (Maddrey ≥ 32 or MELD &gt; 20) (Merck)</h4>
<ul>
<li>Admit. If no active infection, uncontrolled GI bleeding or kidney failure: ${dr("prednisolone")} 40 mg orally daily for 28 days, then taper.</li>
<li>Day 7: Lille score ≥ 0.45 → stop steroids (non-responder).</li>
<li>${dr("acetylcysteine")} IV for 5 days alongside steroids may be added ${LB.exp("regimen")}.</li>
<li>${dr("pentoxifylline")} is not effective (Merck).</li>
<li>Refer non-responders and decompensated patients for specialist care; transplant only after sustained abstinence (not available in Bhutan) ${LB.loc()}.</li>
</ul>
<h4>Long term</h4>
<ul><li>Abstinence support: counselling; ${dr("baclofen")} (safe in liver disease) to reduce craving (Merck); avoid ${dr("disulfiram")} in liver disease ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("prednisolone"), "40 mg once daily × 28 days, then taper", "Severe only; screen for infection first (Merck)"],
[dr("thiamine"), "100–300 mg IV/oral daily (higher if Wernicke)", "Before glucose"],
[dr("acetylcysteine"), "IV regimen with steroids", "Optional " + LB.exp()],
[dr("lactulose"), "Titrate to 2–3 soft stools", "Encephalopathy"],
[dr("baclofen"), "5 mg three times daily, increase slowly", "Craving reduction (Merck)"],
[dr("pentoxifylline"), "—", "Not recommended (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Women", "Liver damage at lower intake (Merck)"],
["Hepatitis B carriers", "Faster progression; test and treat (see hepatitis-adult)"],
["Pregnancy", "Rare; alcohol harms the fetus — specialist care"],
["Older adults", "Higher steroid infection risk"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Jaundiced drinker, DF 48, fever and cloudy ascites", "Treat SBP first; consider steroids once infection controlled"],
["DF 40, Lille at day 7 = 0.62", "Stop prednisolone; supportive care; discuss prognosis"],
["DF 25, well, wants to go home", "Not severe — abstinence, nutrition, review in 1 week"],
["Rising creatinine on admission", "Stop diuretics/nephrotoxins, albumin; hepatorenal work-up; steroids usually not given"],
["Family asks about transplant", "Not available in Bhutan; requires sustained abstinence elsewhere " + LB.loc()]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Infection (esp. on steroids)", "Merck"],
["Encephalopathy, ascites, variceal bleeding", "Merck"],
["Hepatorenal syndrome / AKI", "Merck"],
["Progression to cirrhosis; death", "Merck"],
["Wernicke encephalopathy", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Weekly bilirubin, INR, creatinine while on steroids; Lille at day 7.</li>
<li>After discharge: review within 1–2 weeks; alcohol counselling.</li>
<li>Cirrhosis: ultrasound ± AFP every 6 months for HCC; variceal screening (see cirrhosis-adult) (Merck).</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Jaundiced heavy drinker", [F.s("Bloods, ultrasound, infection screen"), F.a, F.d("Maddrey ≥ 32 or MELD > 20?"), F.a, F.b([["No", F.e("Abstinence, nutrition, thiamine, supportive")], ["Yes", F.d("Infection / bleeding / AKI?")]]), F.a, F.b([["Yes", F.e("Treat first; reassess")], ["No", F.e("Prednisolone 40 mg; Lille day 7")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroids without infection screen", "Fatal sepsis", "Cultures, ascitic tap, CXR first"],
["Continuing steroids in non-responders", "Infection with no benefit", "Lille at day 7"],
["Glucose before thiamine", "Wernicke", "Thiamine first"],
["Starving patients 'to rest the liver'", "Worse outcome", "Feed early"],
["Diazepam in large doses", "Prolonged coma", "Lorazepam, symptom-triggered"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical AST:ALT ratio?", "2 or more (Merck).")}
${qa("Student", "Maddrey formula?", "4.6 × (patient PT − control PT) + bilirubin (mg/dL).")}
${qa("Intern/MO", "When are steroids considered?", "DF ≥ 32 or MELD > 20, without infection, GI bleeding or kidney failure (Merck).")}
${qa("Intern/MO", "When do you stop prednisolone early?", "Lille ≥ 0.45 at day 7 (non-response).")}
${qa("Specialist", "What did STOPAH show?", "Prednisolone trended to lower 28-day mortality but not significantly; pentoxifylline had no benefit (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Alcohol-related liver disease. <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/alcohol-related-liver-disease/alcohol-related-liver-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Louvet A, et al. The Lille model. Hepatology 2007;45:1348–54 (not read directly).</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no alcoholic hepatitis section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "Not covered"],
["Merck alcohol-related liver disease", "<span class='pass'>Read directly</span>", "Severity scores, steroids, pentoxifylline"],
["Lille formula, NAC regimen, nutrition targets, Bhutan burden", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ahlille"]], "qc")}` }
]
});
