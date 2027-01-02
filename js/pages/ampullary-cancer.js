/* Ampullary cancer — adults */
registerPage({
id: "ampullary-cancer",
title: "Ampullary Cancer (Cancer at the Bile Duct Opening)",
subtitle: "Jaundice without pain, sometimes coming and going: look at the ampulla early, because many can be cured",
age: "Adults", specs: ["surg", "gi", "onc", "medicine", "pall"],
keywords: ["ampullary cancer", "ampullary carcinoma", "ampulla of Vater", "periampullary cancer", "papilla", "painless jaundice", "fluctuating jaundice", "obstructive jaundice", "ampullary adenoma", "Whipple", "pancreaticoduodenectomy", "papillectomy", "CA 19-9", "biliary stent", "ERCP", "MRCP", "double duct sign", "Courvoisier", "familial adenomatous polyposis", "cholestatic itch", "cholestyramine", "rifampicin itch"],
related: ["jaundice-adult-approach","pancreatic-cancer","biliary-tract-cancer","acute-cholangitis","gallstones-adult","familial-adenomatous-polyposis","generalised-pruritus","exocrine-pancreatic-insufficiency","post-ercp-pancreatitis","gastric-outlet-obstruction","palliative-care","cancer-pain","weightloss-adult","groove-pancreatitis"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The ampulla is the small opening where the bile and pancreatic ducts enter the bowel. A growth here blocks bile early, so jaundice appears while the tumour is still small. That is why more of these patients can be operated on than in cancer of the pancreas. The danger is delay: jaundice may fade for a while, a stone may be blamed, and a biopsy may miss the cancer.</p>
<div class="glance">
<div><h4>Usual sign</h4><p>Jaundice, in 86% of one series. Pain may be absent.${r(3)}</p></div>
<div><h4>First test</h4><p>Ultrasound of the liver and bile ducts, then contrast CT and MRCP.</p></div>
<div><h4>The key look</h4><p>Endoscopy of the ampulla with a side-viewing scope, with biopsy. Ultrasound from inside the bowel stages it best.${r(4, 5)}</p></div>
<div><h4>Biopsy can miss it</h4><p>"Adenoma only" had cancer in about 1 in 4 once removed.${r(7)}</p></div>
<div><h4>CA 19-9</h4><p>Normal in about half. Raised by any blocked or infected duct.${r(3, 9)}</p></div>
<div><h4>Cure</h4><p>Whipple operation at a centre that does many.${r(1)}</p></div>
<div><h4>Drain first?</h4><p>Not as routine. Yes for infection, severe itch, delayed surgery or chemotherapy first.${r(11)}</p></div>
<div><h4>Fever and jaundice</h4><p>Emergency: see <a href="#/d/acute-cholangitis">acute cholangitis</a>.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on this cancer or on blocked-duct jaundice. In the 2025 medicines list, vitamin K 10 mg/mL reaches primary health centres. Fluorouracil and folinic acid are at the national referral hospital only. Rifampicin 150 and 300 mg is at the national and regional referral hospitals, for latent tuberculosis, so use for itch needs approval (and see the jaundice warning below). Cholestyramine, naltrexone, sertraline, gemcitabine, capecitabine, oxaliplatin and pancreatic enzymes were not found in the list.${r(28)} Our cholangitis page says ERCP is done at JDWNRH. Whether a Whipple operation or internal ultrasound can be done in the country was not confirmed: ask the JDWNRH surgical team early about referral abroad.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
${tbl(["Question", "Figure"], [
["How rare?", `About 0.2% of cancers of the gut${r(3)}. In the Netherlands 0.59 per 100,000 a year, rising to 0.68${r(8)}`],
["Usual age", `Median 69 years in one series${r(3)}`],
["Sex", `A little commoner in men (55–58%)${r(3, 8)}`],
["No distant spread when found", `87% in the Dutch registry${r(8)}`],
["Operation to remove it", `64% of those without spread in the Netherlands, 2010–2016${r(8)}`],
["Familial polyposis", `Risk about 200 times the usual${r(1)}`],
["Bhutan", "No figures found"]])}
<h3>Two main types under the microscope</h3>
${tbl(["Type", "Behaves like", "Five-year survival after removal"], [
["Intestinal", "Bowel cancer", `75%${r(6)}`],
["Pancreatobiliary", "Pancreas or bile duct cancer", `48%${r(6)}`]])}
<p>Mixed tumours exist. Ask the pathologist to name the type, because it may guide chemotherapy.${r(1, 2, 6)}</p>
<h3>Who is at risk</h3>
<p>Ampullary adenoma and <a href="#/d/familial-adenomatous-polyposis">familial adenomatous polyposis</a> are the clearest risks. Most patients have no known cause.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("Why jaundice comes early and can fade", [
F.s("Adenoma grows at the ampulla"), F.a,
F.s("Part of it turns to cancer, often in the deep part that a biopsy does not reach"), F.a,
F.b([["Bile duct blocked", F.s("Jaundice, dark urine, pale stool, itch")], ["Pancreatic duct blocked", F.s("Fatty stool, weight loss, sometimes pancreatitis")], ["Surface breaks down", F.s("Slow bleeding, low iron")]]), F.a,
F.s("Dead tissue falls off: bile flows again for a time and jaundice fades"), F.a,
F.e("The tumour is still there. It spreads to nodes, pancreas and liver")])}
<p>Nodes are involved in 30–40% at operation in one review${r(1)}, and in 61% of a recent series.${r(3)} About half of patients have a return of the cancer after surgery.${r(1, 3)} In 135 patients, 42% relapsed, most often in the liver or near the operation site.${r(10)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Drain the bile duct before surgery?", `The main trial: serious complications in 39% with early surgery and 74% with drainage first${r(12)}. The European endoscopy guideline is against routine drainage${r(11)}`, `Our <a href="#/d/biliary-tract-cancer">biliary cancer page</a> repeats a textbook line that drainage is indicated for jaundice and cholangitis. For a growth at the lower end of the duct, follow the trial: drain only for a stated reason`],
["Bilirubin above 250 µmol/L?", `Such patients were not in the trial (40–250 µmol/L)${r(12)}`, "Surgical team decides"],
["Chemotherapy after removal?", `Main trial: median survival 43 months with chemotherapy and 35 without, not a clear difference (P = 0.25). After adjusting for other factors there was a benefit${r(13)}. Large registry studies show longer life${r(14, 15)}`, "Discuss with every fit patient, above all with positive nodes or the pancreatobiliary type"],
["Radiotherapy with chemotherapy?", `An older trial found no benefit${r(16)}. A registry study found some${r(15)}`, "Not routine"],
["Remove early cancer through the scope?", `The European guideline accepts removal of adenoma without growth into the ducts${r(4)}. T1 cancers often have cells in small vessels: 17 of 30${r(17)}`, "Scope removal for adenoma. Proven cancer in a fit patient: surgery"],
["Which chemotherapy for spread?", `No trial in this cancer alone. Cisplatin with gemcitabine was best in a mixed biliary trial that included 20 ampullary cancers${r(1, 18)}`, "Oncologist chooses, using the type"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Ask about</h3>
<ul>
<li>Yellow eyes, dark urine, pale stool, itch. When did it start? <b>Has it gone and come back?</b></li>
<li>Pain: none, dull upper pain, or colic like a stone.</li>
<li>Fever or shaking: possible cholangitis.</li>
<li>Weight loss, poor appetite, loose greasy stool, new diabetes.</li>
<li>Black stool, tiredness.</li>
<li>Family with bowel polyps or early bowel cancer. Past colectomy for polyps.</li>
<li>All medicines, herbal products and alcohol.</li></ul>
<h3>Look for</h3>
${tbl(["Sign", "Meaning"], [
["Yellow eyes, scratch marks", "Blocked bile flow"],
["Smooth gallbladder you can feel, no pain", "Long block low in the duct. Cancer is more likely than a stone, but it does not prove it"],
["Large hard liver, fluid, lump above the left collarbone", "Spread"],
["Pale palms, black stool", "Bleeding from the growth"],
["Fever, low pressure, confusion", `<a href="#/d/acute-cholangitis">Cholangitis</a> with sepsis`],
["Bruises", "Low vitamin K"]])}
${box("amber", "The trap", `<p>A bilirubin that falls by itself does not clear the patient. Nor does finding gallstones: stones are common. If the duct is wide and no stone explains it, the ampulla must be looked at.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "For it", "Against it", "Test"], [
[`<a href="#/d/gallstones-adult">Stone in the duct</a>`, "Sudden pain, jaundice that comes and goes, stone on scan", "Painless, weight loss", "MRCP, ERCP"],
[`<a href="#/d/pancreatic-cancer">Cancer of the head of the pancreas</a>`, "Back pain, fast weight loss, mass on CT", "Visible growth at the ampulla", "Pancreas CT, endoscopic ultrasound"],
[`<a href="#/d/biliary-tract-cancer">Cancer of the lower bile duct</a>`, "Narrow duct above a normal ampulla", "Bulky ampulla", "MRCP, brushings"],
["Cancer of the duodenum", "Bleeding, vomiting", "Early jaundice", "Endoscopy and biopsy"],
["Ampullary adenoma", "Smooth growth, normal bilirubin", "Ulcer, hard, jaundice", "Complete removal"],
["Neuroendocrine tumour", "Lump under smooth lining", "Ulcerated growth", "Deep biopsy with stains"],
["Swollen ampulla after a stone", "Recent colic, settles in weeks", "Grows or stays", "Look again and biopsy"],
[`<a href="#/d/groove-pancreatitis">Groove pancreatitis</a> or autoimmune pancreatitis`, "Alcohol; raised IgG4", "Growth at the ampulla", "CT, MRI, IgG4"],
["Worms or parasites in the duct", "Live in an area with Ascaris; sudden pain", "Steady jaundice", "Ultrasound"],
["Hepatitis or drug injury", "Very high ALT, normal ducts", "Wide ducts", "Ultrasound, blood tests"]])}
` },

{ id: "invest", title: "Investigations", html: `
<h3>Same day</h3>
<p>Bilirubin, ALP, ALT, full blood count, creatinine, electrolytes, glucose, INR, and amylase or lipase if there is pain. Blood cultures if feverish. Pregnancy test when relevant.</p>
${tbl(["Test", "What it shows", "Limits"], [
["Ultrasound", "Wide bile ducts, gallbladder stones, liver spread", "Often cannot see the ampulla. A normal scan does not exclude a growth"],
["CT with contrast, pancreas and liver phases", "Mass, vessels, nodes, liver, lungs", "Small tumours are missed. Do it before a stent, which blurs the picture"],
["MRCP", "Where the duct stops; both ducts wide (double duct)", `The European guideline uses it with endoscopic ultrasound for staging${r(4)}`],
["Side-viewing endoscopy and biopsy", "Sees the ampulla. Take several pieces", "See below"],
["Endoscopic ultrasound", `Most accurate for local depth${r(5)}`, `Early stages are hard to separate${r(5)}. In an old series only 44% were staged correctly for depth${r(19)}`],
["CT chest", "Lung spread", ""],
["CA 19-9", "A starting value for follow-up", "See below"]])}
<h3>How often biopsy misses cancer</h3>
${tbl(["Series", "Result"], [
["126 proven cancers", `Biopsy showed no cancer in 15.9%${r(17)}`],
["91 with adenoma on biopsy", `26.4% had cancer in the removed piece${r(7)}`],
["Review", `Missed in 25–50%${r(5)}`]])}
<p>So a negative biopsy does not close the case. Repeat it, or go to endoscopic ultrasound and removal. A tissue diagnosis is not always needed before surgery if the team agrees that the picture is clear.</p>
<h3>CA 19-9: use with care</h3>
<ul>
<li>It was raised in 47% of ampullary cancers in one series${r(3)} and 59% in another.${r(20)}</li>
<li>It was also raised in 27% of people with harmless disease.${r(20)}</li>
<li>Blocked ducts raise it falsely in 10–60%. People who lack the Lewis blood group (5–10%) cannot make it.${r(9)}</li>
<li>A stone with infection has given values over 10,000.${r(21)}</li></ul>
<p>Do not use it to screen or to rule in or out. Repeat after the jaundice has cleared.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Stage word", "Meaning (TNM, 8th edition)"], [
["T1a", `Only in the ampulla or its muscle ring${r(1)}`],
["T1b", "Beyond the muscle ring or into the layer under the bowel lining"],
["T2", "Into the muscle of the duodenum"],
["T3a / T3b", "Into the pancreas up to 0.5 cm / deeper than 0.5 cm, or into nearby tissue"],
["T4", "Around the coeliac or upper mesenteric artery"],
["N1 / N2", "1–3 nodes / 4 or more nodes"],
["M1", "Distant spread"]])}
<p>At least 12 nodes should be examined.${r(1)}</p>
${tbl(["Urgency", "Who", "Action"], [
["Now", "Jaundice with fever, low pressure, confusion, little urine", "Treat cholangitis, transfer for drainage"],
["Same day", "Bleeding, INR high, kidney injury, vomiting everything", "Admit"],
["Within days", "Any adult with jaundice and wide ducts, no clear stone", "Contrast CT and MRCP, call the surgical team"],
["Within 2 weeks", "Jaundice that went away, wide duct, ampullary adenoma, polyposis with a new lump", "Endoscopy of the ampulla"]])}
<p>These times are practical advice. Our pancreas page gives the United Kingdom rule: age 40 or over with jaundice means a suspected-cancer referral.</p>
<h3>Next-step helper</h3>
<div class="calc" data-calc="ampcacalc"></div>
` },

{ id: "manage", title: "Management", html: `
${tbl(["Step", "When", "What to do"], [
["1. Find danger", "First hour", "Fever, low pressure, bleeding, kidney injury. Treat cholangitis first; antibiotic doses are on that page"],
["2. Correct clotting", "Same day", `INR high: ${dr("vitamin_k")}, then repeat the INR`],
["3. Scan", "Days 1–7", "Ultrasound, CT, MRCP. CT before any stent if the patient is stable"],
["4. Look and biopsy", "Week 1–2", "Side-viewing scope, endoscopic ultrasound where there is one"],
["5. Team decision", "Week 1–2", "Surgeon, endoscopist, oncologist, radiologist. Fit for surgery? Spread? Drain first?"],
["6. Get fit", "While waiting", "Food and protein, enzymes if stool is greasy, walk daily, stop smoking, control sugar, treat anaemia"],
["7. Remove", "As soon as safe", "Whipple operation"],
["8. After", "Weeks 4–12", "Pathology type and nodes, discuss chemotherapy"]])}
${F.chart("Jaundice and a growth at the ampulla", [
F.d("Fever, rigors, low pressure or confusion?"), F.a,
F.b([["Yes", F.e("Cholangitis: cultures, antibiotics, urgent drainage")], ["No", F.s("CT, MRCP, scope and biopsy")]]), F.a,
F.d("Distant spread, or too frail for surgery?"), F.a,
F.b([["Yes", F.s("Metal stent, itch and pain care, chemotherapy if fit, palliative care")], ["No", F.d("Severe itch, surgery delayed, or chemotherapy first?")]]), F.a,
F.b([["Yes", F.s("Drain with a short metal stent, then surgery")], ["No", F.ok("Straight to Whipple operation")]])])}
<h3>Drain the duct first, or not?</h3>
<p>In a trial of 202 patients with bilirubin 40–250 µmol/L, one group had surgery within 1 week and the other had 4–6 weeks of drainage first. Serious complications were 39% and 74%.${r(12)} Stents also carry germs: bile grew bacteria in 76% with a stent and 6% without.${r(22)} The trial was for tumours at the head of the pancreas; the same reasoning is used for the ampulla.</p>
<p>Accepted reasons to drain: cholangitis, severe jaundice with strong itch, delayed surgery, and chemotherapy before surgery. A 10 mm self-expanding metal stent is advised. Do not place an uncovered metal stent before the cause is proven.${r(11)}</p>
<h3>Whipple operation</h3>
<p>The head of the pancreas, duodenum, lower bile duct, gallbladder and nodes are removed, and the bowel is joined again. Deaths around surgery were 7.6% across the United States in 1988–2003${r(23)}, 4.8% in 125 patients at one large Indian centre${r(24)}, and about 3% in other high-volume centres.${r(10, 25)} Results improve when a unit does more of them.${r(26)} This is a reason to travel to a busy centre.</p>
<h3>Adenoma without cancer</h3>
<p>Removal through the scope, in one piece up to 20–30 mm, suits a growth that does not run into the ducts. Surgery is considered over 4 cm or when it runs more than 20 mm into a duct. A short pancreatic stent lowers the risk of <a href="#/d/post-ercp-pancreatitis">pancreatitis</a>. Look again within 3 months, at 6 and 12 months, then yearly for at least 5 years.${r(4)}</p>
<h3>When it cannot be removed</h3>
<ul>
<li><b>Jaundice:</b> a metal stent stays open longer than plastic: risk of block 0.44 of plastic at 4 months.${r(27)} Fever or returning jaundice means a blocked stent until shown otherwise.</li>
<li><b>Vomiting:</b> a duodenal stent or bypass. See <a href="#/d/gastric-outlet-obstruction">gastric outlet obstruction</a>.</li>
<li><b>Itch:</b> drain first; medicines below.</li>
<li><b>Pain:</b> see <a href="#/d/cancer-pain">cancer pain</a>.</li>
<li><b>Chemotherapy if fit.</b> In 255 Korean patients the median survival was 19.8 months.${r(29)} Two older, smaller series found 9 and 12.5 months.${r(30, 31)} These patients were chosen for treatment, so do not promise the longer figure.</li></ul>
<h3>Where in Bhutan</h3>
${tbl(["Place", "What can be done"], [
["Primary health centre", "See jaundice, check temperature and pressure, refer within days; same day if feverish. Vitamin K is in stock by the list"],
["District hospital", "Bilirubin, INR, ultrasound, cultures, antibiotics, fluids. Phone the surgeon with duct size"],
["Regional hospital", "Contrast CT where working; treat sepsis; transfer"],
["JDWNRH", "CT, MRI, endoscopy, ERCP by our cholangitis page, team decision, fluorouracil. Referral abroad if surgery cannot be done"]])}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>This is a disease of adults. No child doses are given. A child with a growth here needs a specialist centre.</p>
<h3>Clotting and digestion</h3>
${tbl(["Medicine", "Dose", "Most", "Safety"], [
[dr("vitamin_k"), `Label for low clotting factors from blocked bile: 2.5–25 mg. Under the skin is preferred; into a vein only when that is not possible or bleeding makes it necessary. Check the INR again next day; the label allows a repeat after 6–8 hours in warfarin cases${r(32)}`, `25 mg at first; rarely up to 50 mg${r(32)}`, `<b>Into a vein: no faster than 1 mg a minute.</b> So 10 mg takes at least 10 minutes. Deaths from severe allergy-like reactions have happened, even when given slowly${r(32)}. Be ready for anaphylaxis. No deep muscle injection when the INR is high. <b>Read the ampoule leaflet:</b> the United Kingdom product is for a vein only, 5–10 mg over at least 30 seconds and at most 40 mg in 24 hours, for bleeding on warfarin${r(44)}. 1 mg a minute is within both`],
["Pancreatic enzymes", `At least 50,000 units of lipase with each meal and 25,000 with snacks, swallowed with the food${r(33)}`, `No top dose in adults. Over 100,000 with a meal: look for another cause${r(33)}`, `Not in the Bhutan list. An Australasian guideline starts lower, at 25,000–40,000 units with food${r(40)}. Pork product: discuss`]])}
<h3>Itch from blocked bile, step by step</h3>
<p>Opening the duct is the real treatment. The medicines below were mostly tested in long-term liver disease, not cancer.${r(34, 35)} Antihistamines usually do little, apart from sleepiness.${r(36)}</p>
${tbl(["Step", "Medicine and adult dose", "Most in a day", "Watch"], [
["1", `Cholestyramine 4 g, 1 to 4 times a day, before meals${r(34)}`, "16 g", `<b>Not when the duct is fully blocked</b>: the label forbids it, and it cannot work${r(41)}. Keep other medicines 4 hours away${r(34)}. Constipation; lowers vitamin K`],
["2", `${dr("rifampicin")} 150 mg once or twice a day, raised slowly by effect${r(34, 35)}`, "600 mg", `<b>Liver specialist only. The United Kingdom product information forbids it in jaundice${r(42)}</b>, so itch use in a blocked duct is off-label. Can harm the liver: test liver enzymes before, and often in the first weeks${r(34)}. Exclude active tuberculosis. Weakens warfarin, contraceptive pills, morphine-type drugs and many others. Orange urine`],
["3", `Naltrexone 12.5 mg a day, raised slowly to 50 mg${r(35, 36)}`, "50 mg", `<b>Never with morphine or other opioids</b>: causes withdrawal and returns the pain${r(34)}`],
["4", `Sertraline 75–100 mg a day${r(34, 35)}`, "100 mg", `Start lower. <b>Mild liver failure (Child-Pugh 5–6): half the dose. Moderate or severe: not recommended${r(43)}</b>. Nausea, heart rhythm effects, tramadol and other antidepressants`]])}
<p>Naltrexone is a poor choice in most cancer patients because they need opioids. Simple help: cool room, short nails, plain moisturiser, loose cotton. More on the <a href="#/d/generalised-pruritus">itch page</a>.</p>
<h3>Chemotherapy used in the studies</h3>
<p>For oncologists only. These show what was tested, not an order.</p>
${tbl(["Setting", "Regimen", "Result"], [
["After removal (ESPAC-3)", `Folinic acid 20 mg/m² and fluorouracil 425 mg/m² on days 1–5 every 28 days, or gemcitabine 1,000 mg/m² once a week for 3 of every 4 weeks; 6 months${r(13)}`, "Median survival 43 and 35 months with and without"],
["Spread (ABC-02)", `Cisplatin 25 mg/m² then gemcitabine 1,000 mg/m² on days 1 and 8 every 3 weeks, 8 cycles${r(18)}`, "11.7 against 8.1 months, all biliary cancers"]])}
<p>Before each course: full blood count, creatinine, bilirubin, and no infection. Infusion times and dose cuts must come from the local cancer protocol; they were not checked for this page. Pain medicine: start ${dr("morphine")} by the <a href="#/d/cancer-pain">cancer pain page</a>, and go lower and slower when the kidneys or liver are failing.</p>
` },

{ id: "populations", title: "Special populations", html: `
<h3>Familial adenomatous polyposis</h3>
<p>The ampulla needs its own look and biopsy. About half of duodenal cancers in polyposis sit at or near it, and the Spigelman score leaves it out.${r(37)} In 143 people with an ampullary adenoma followed for about 8 years, 29% had clear growth or worse cells, and 2 (1.4%) got cancer.${r(38)} So watch closely, but not every adenoma needs removal. A lump over 3 cm or one that grows more than 1 cm is a warning.${r(39)} Scope start age and intervals are on the <a href="#/d/familial-adenomatous-polyposis">polyposis page</a>. Offer family testing when cancer appears young.</p>
<h3>Older or frail people</h3>
<p>Age alone is not a reason to refuse surgery. Check walking, heart, lungs, food and support at home. If surgery is not wanted, a metal stent gives good relief.</p>
<h3>Pregnancy</h3>
<p>Very rare. Ultrasound and MRI without gadolinium come first. Do not blame all itch and jaundice on <a href="#/d/cholestasis-pregnancy">pregnancy cholestasis</a>: look at the ducts.</p>
<h3>Kidney disease</h3>
<p>Jaundice and contrast both strain the kidneys. Give fluids, stop anti-inflammatory tablets, and check creatinine after CT.</p>
<h3>Liver disease and hepatitis B</h3>
<p>Test for hepatitis B before chemotherapy. Cirrhosis makes a Whipple operation very dangerous.</p>
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
${tbl(["Scene", "What to do"], [
["Bilirubin 150 last month, 40 today, duct 12 mm, no stone", "Do not discharge. Scope of the ampulla"],
["Biopsy: adenoma. Bilirubin 90", "Treat as likely cancer. Endoscopic ultrasound and team"],
["Operable, bilirubin 180, surgery in 5 days", "No stent. Go to surgery"],
["Operable, but travel abroad takes 5 weeks", "Delay is a reason to drain. Ask the receiving surgeon first"],
["Stent in place, fever and shaking", "Blocked stent with infection: cultures, antibiotics, urgent exchange"],
["CA 19-9 of 900 with a stone and fever", "Clear the infection and stone, repeat the test"]])}
<h3>Worked case: a teacher whose yellow eyes came and went</h3>
<p>A 61-year-old teacher had yellow eyes and dark urine for 2 weeks in spring. It faded and she was told it was hepatitis. Three months later it is back, with itch and 5 kg of weight loss. No pain, no fever. Blood pressure 124/78.</p>
<p><b>Results.</b> Bilirubin 168 µmol/L, ALP high, ALT twice normal, hepatitis tests negative, haemoglobin 9.8 g/dL, INR 1.6, CA 19-9 31 U/mL. Ultrasound: bile duct 14 mm, gallbladder full with two small stones, pancreatic duct wide.</p>
<p><b>Question 1.</b> Are the gallstones the answer? <b>Answer.</b> No. Both ducts are wide, there is no pain, and she is losing weight and blood.</p>
<p><b>Question 2.</b> Does a normal CA 19-9 help? <b>Answer.</b> No. It is normal in about half of ampullary cancers.${r(3)}</p>
<p><b>Question 3.</b> What about the INR? <b>Answer.</b> She is not bleeding, so vitamin K 10 mg goes under the skin, which the label prefers.${r(32)} If a vein were needed: over at least 10 minutes, with anaphylaxis drugs ready. INR next day: 1.1.</p>
<p><b>Question 4.</b> CT shows no spread. The scope shows an ulcerated ampulla; biopsy says adenoma with severe change. Next? <b>Answer.</b> Treat as cancer. She is fit, not infected, and surgery is possible in 6 days. No stent. Whipple operation. Pathology: pancreatobiliary type, T2, 2 nodes positive. She is offered chemotherapy after recovery.</p>
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Problem", "Clue", "Action"], [
["Cholangitis", "Fever, rigors, jaundice", "Antibiotics and drainage"],
["Leak from the pancreas join after surgery", "Fever, pain, cloudy drain", "Surgical team, CT"],
["Late bleeding after surgery", "Small warning bleed, then shock", "Call the surgeon at once; do not wait"],
["Slow stomach emptying", "Vomiting for days", "Tube, feeding, patience"],
["Poor digestion, diabetes", "Greasy stool, weight loss, high sugar", `Enzymes: see <a href="#/d/exocrine-pancreatic-insufficiency">poor pancreatic digestion</a>; glucose checks`],
["Clots", "Leg swelling, breathless", `<a href="#/d/vte-adult">Clot page</a>`],
["Stent block", "Jaundice or fever returns", "Exchange"]])}
<h3>Outlook</h3>
${tbl(["Group", "Five-year survival"], [
["All who had removal, United States registry 1988–2003", `37%${r(23)}`],
["97 patients, recent series", `59%; 46% at 10 years${r(6)}`],
["Stage I, II, III (135 patients, older staging)", `78%, 29%, 17%${r(10)}`],
["No positive nodes / positive nodes", `64% / 19%${r(10)}`]])}
<p>Stage figures come from small, older series, before modern chemotherapy, and older stage groups do not match today's. A German series of 108 operated patients found better figures: 84%, 70% and 27% for stages I, II and III.${r(25)} Use them as a rough guide. Worse signs: positive nodes, cancer at the cut edge, growth into nerves or vessels, and poorly formed cells.${r(3)} People alive at 5 years are often cured.${r(23)}</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
<p>No trial shows the best plan after surgery. A common plan is below; local practice may differ.</p>
${tbl(["When", "What"], [
["2–4 weeks after surgery", "Wound, food, weight, sugar, stool, pathology result"],
["Every 3–6 months for 2 years, then every 6–12 months to 5 years", "Examination, liver tests, CA 19-9 if it was high before, CT when needed"],
["After scope removal of adenoma", `Within 3 months, at 6 and 12 months, then yearly for at least 5 years${r(4)}`],
["With a stent", "Written plan: fever, rigors or yellow eyes means come the same day"]])}
<h3>What to tell the patient</h3>
<ul>
<li>Yellow eyes that fade still need a full check.</li>
<li>This cancer is found earlier than many others. Surgery can cure some people.</li>
<li>The operation is large. Recovery takes months.</li>
<li>Eat small meals often. Greasy stool is treatable.</li>
<li>Ask who will decide and talk with the family. Offer <a href="#/d/palliative-care">palliative care</a> early; it is not giving up.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Jaundice that came and went", [
F.s("Ask about every past episode. Repeat liver tests"), F.a,
F.d("Ducts wide on ultrasound?"), F.a,
F.b([["Yes", F.s("MRCP and contrast CT")], ["No", F.s("Hepatitis, drugs, herbs, blood breakdown. Repeat the scan when yellow")]]), F.a,
F.d("Stone that explains it?"), F.a,
F.b([["Yes", F.s("Remove it, look at the ampulla, check the bilirubin returns to normal")], ["No", F.e("Side-viewing scope and biopsy of the ampulla")]])])}
${F.chart("Itch that stops sleep", [
F.d("Can the duct be opened?"), F.a,
F.b([["Yes", F.ok("Stent or surgery: best relief")], ["No, or while waiting", F.s("Skin care, cholestyramine only if some bile still flows")]]), F.a,
F.s("Still severe: liver specialist. Rifampicin is forbidden in jaundice by its maker, so only they may choose it"), F.a,
F.d("On opioids?"), F.a,
F.b([["Yes", F.e("No naltrexone. Sertraline if the liver works well")], ["No", F.s("Naltrexone, low start, or sertraline")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Falling bilirubin taken as recovery", "Months are lost", "Scan the ducts"],
["Blaming gallbladder stones", "Stones are common", "Ask whether a stone is in the duct"],
["Trusting one negative biopsy", "Cancer lies deeper", "Repeat or remove"],
["Stent for every yellow patient", "More infection and complications", "Ask the surgeon first"],
["CT after the stent", "Swelling hides the tumour", "CT first if stable"],
["CA 19-9 as a yes or no test", "False both ways", "Use for follow-up only"],
["Vitamin K as a fast push", "Collapse", "1 mg a minute at most"],
["Naltrexone with morphine", "Withdrawal and pain", "Never together"],
["Calling it pancreas cancer and giving up", "This cancer is often curable", "Name the site and type"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does ampullary cancer cause jaundice early?", "It grows at the opening of the bile duct, so even a small tumour blocks bile.")}
${qa("Student", "Why may the jaundice fade?", "Part of the tumour dies and falls off, and bile flows again for a time.")}
${qa("Student", "Name the two main cell types.", "Intestinal and pancreatobiliary.")}
${qa("Intern/MO", "Give four accepted reasons to drain the bile duct before surgery.", `Cholangitis, severe itch or jaundice, delayed surgery, and chemotherapy before surgery.${r(11)}`)}
${qa("Intern/MO", "INR is 1.8 in blocked-duct jaundice. How fast may you give 10 mg of vitamin K into a vein?", `No faster than 1 mg a minute, so at least 10 minutes, with anaphylaxis treatment ready.${r(32)}`)}
${qa("Intern/MO", "A patient on morphine has severe itch. Which itch medicine must you not give?", "Naltrexone.")}
${qa("Specialist", "What did the trial of drainage before surgery show?", `Serious complications in 39% with surgery within a week and 74% with 4–6 weeks of drainage first.${r(12)}`)}
${qa("Specialist", "What did ESPAC-3 show in periampullary cancer?", `428 patients. Median survival 43.1 months with chemotherapy and 35.2 without: hazard ratio 0.86, P = 0.25. Adjusted hazard ratio 0.75, which was significant.${r(13)}`)}
${qa("Specialist", "Why is scope removal not enough for most proven cancers?", `Nodes are involved even in T1 disease (8–45% in a review), and small-vessel invasion is common.${r(5, 17)}`)}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Rizzo A, et al. Ampullary cancer: from biology and outcome to treatment. Curr Oncol 2021;28:3393–402. <a href="https://doi.org/10.3390/curroncol28050293" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Nappo G, et al. Ampullary cancer: histological subtypes, markers, and clinical behaviour. Curr Oncol 2023;30:6996–7006. <a href="https://doi.org/10.3390/curroncol30070507" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Furtado A, et al. Ampullary carcinoma: prognostic factors and a literature review. Cancers 2026;18:707. <a href="https://doi.org/10.3390/cancers18040707" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Vanbiervliet G, et al. Endoscopic management of ampullary tumors: European Society of Gastrointestinal Endoscopy guideline. Endoscopy 2021;53:429–48. <a href="https://doi.org/10.1055/a-1397-3198" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Askew J, Connor S. Review of the investigation and surgical management of resectable ampullary adenocarcinoma. HPB 2013;15:829–38. <a href="https://doi.org/10.1111/hpb.12038" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Pellegrini R, et al. Histopathologic subtype as a determinant of prognosis and chemotherapy benefit in resected ampullary adenocarcinoma. J Hepatobiliary Pancreat Sci 2026;33:537–47. <a href="https://doi.org/10.1002/jhbp.70100" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Kim HN, et al. Prediction of carcinoma after resection in subjects with ampullary adenomas on endoscopic biopsy. J Clin Gastroenterol 2013;47:346–51. <a href="https://doi.org/10.1097/mcg.0b013e318272f2ef" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">de Jong EJM, et al. A population-based study on incidence, treatment, and survival in ampullary cancer in the Netherlands. Eur J Surg Oncol 2021;47:1742–9. <a href="https://doi.org/10.1016/j.ejso.2021.02.028" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Ballehaninna UK, Chamberlain RS. The clinical utility of serum CA 19-9. J Gastrointest Oncol 2012;3:105–19. <a href="https://doi.org/10.3978/j.issn.2078-6891.2011.021" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Hsu HP, et al. Predictors for patterns of failure after pancreaticoduodenectomy in ampullary cancer. Ann Surg Oncol 2007;14:50–60. <a href="https://doi.org/10.1245/s10434-006-9136-3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Dumonceau JM, et al. Endoscopic biliary stenting: European Society of Gastrointestinal Endoscopy guideline, updated 2017. Endoscopy 2018;50:910–30. <a href="https://doi.org/10.1055/a-0659-9864" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">van der Gaag NA, et al. Preoperative biliary drainage for cancer of the head of the pancreas. N Engl J Med 2010;362:129–37. <a href="https://doi.org/10.1056/nejmoa0903230" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Neoptolemos JP, et al. The ESPAC-3 periampullary cancer randomized trial. JAMA 2012;308:147–56. <a href="https://doi.org/10.1001/jama.2012.7352" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Kamarajah SK, et al. Survival benefit of adjuvant chemotherapy after pancreatoduodenectomy for ampullary adenocarcinoma. J Gastrointest Surg 2021;25:1805–14. <a href="https://doi.org/10.1007/s11605-020-04879-x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Nassour I, et al. Association of adjuvant therapy with improved survival in ampullary cancer. J Gastrointest Surg 2018;22:695–702. <a href="https://doi.org/10.1007/s11605-017-3624-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Smeenk HG, et al. Long-term results of EORTC trial 40891. Ann Surg 2007;246:734–40. <a href="https://doi.org/10.1097/sla.0b013e318156eef3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Lee SY, et al. Can endoscopic resection be applied for early stage ampulla of Vater cancer? Gastrointest Endosc 2006;63:783–8. <a href="https://doi.org/10.1016/j.gie.2005.09.015" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Valle J, et al. Cisplatin plus gemcitabine versus gemcitabine for biliary tract cancer. N Engl J Med 2010;362:1273–81. <a href="https://doi.org/10.1056/nejmoa0908721" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Cahen DL, et al. Local resection or pancreaticoduodenectomy for villous adenoma of the ampulla of Vater. Br J Surg 1997;84:948–51. <a href="https://doi.org/10.1002/bjs.1800840711" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Molina V, et al. CA 19-9 in patients with suspicion of pancreatic cancer. Tumour Biol 2012;33:799–807. <a href="https://doi.org/10.1007/s13277-011-0297-8" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Katsanos KH, et al. High CA 19-9 levels in benign biliary tract diseases. Eur J Intern Med 2002;13:132–5. <a href="https://doi.org/10.1016/s0953-6205(02)00002-x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Al-Madhi S, et al. Preoperative biliary stenting and bacterial contamination in pancreatic head resections. BMC Surg 2026;26:587. <a href="https://doi.org/10.1186/s12893-026-04167-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">O'Connell JB, et al. Survival after resection of ampullary carcinoma: a national population-based study. Ann Surg Oncol 2008;15:1820–7. <a href="https://doi.org/10.1245/s10434-008-9886-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Kapur BM, et al. Pancreaticogastrostomy after pancreaticoduodenectomy for ampullary carcinoma. Am J Surg 1998;176:274–8. <a href="https://doi.org/10.1016/s0002-9610(98)00139-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">Beger HG, et al. Tumor of the ampulla of Vater: 171 consecutively treated patients. Arch Surg 1999;134:526–32. <a href="https://doi.org/10.1001/archsurg.134.5.526" target="_blank" rel="noopener">doi</a></li>
<li id="ref-26">Shah OJ, et al. Pancreaticoduodenectomy: a study from India on the change from a low to a high volume unit. World J Gastrointest Surg 2016;8:583–9. <a href="https://doi.org/10.4240/wjgs.v8.i8.583" target="_blank" rel="noopener">doi</a></li>
<li id="ref-27">Moss AC, et al. Do the benefits of metal stents justify the costs? Eur J Gastroenterol Hepatol 2007;19:1119–24. <a href="https://doi.org/10.1097/meg.0b013e3282f16206" target="_blank" rel="noopener">doi</a></li>
<li id="ref-28">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-29">Jang DK, et al. Outcomes of palliative chemotherapy for ampulla of Vater adenocarcinoma. Gut Liver 2024;18:729–36. <a href="https://doi.org/10.5009/gnl230164" target="_blank" rel="noopener">doi</a></li>
<li id="ref-30">Shoji H, et al. Twenty-six cases of advanced ampullary adenocarcinoma treated with systemic chemotherapy. Jpn J Clin Oncol 2014;44:324–30. <a href="https://doi.org/10.1093/jjco/hyt237" target="_blank" rel="noopener">doi</a></li>
<li id="ref-31">Kim ST, et al. Frontline platinum-based combination chemotherapy in advanced adenocarcinoma of the ampulla of Vater. Med Oncol 2010;27:1149–54. <a href="https://doi.org/10.1007/s12032-009-9351-4" target="_blank" rel="noopener">doi</a></li>
<li id="ref-32">Phytonadione injection, United States label, 2019. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02445c07-7b4b-cd70-54e8-ebefc814f547" target="_blank" rel="noopener">label</a></li>
<li id="ref-33">Phillips ME, et al. Consensus for the management of pancreatic exocrine insufficiency: UK practical guidelines. BMJ Open Gastroenterol 2021;8:e000643. <a href="https://doi.org/10.1136/bmjgast-2021-000643" target="_blank" rel="noopener">doi</a></li>
<li id="ref-34">Gabrielli F, et al. Itching for answers: cholestatic pruritus treatments. Biomolecules 2024;14:1227. <a href="https://doi.org/10.3390/biom14101227" target="_blank" rel="noopener">doi</a></li>
<li id="ref-35">Ebhohon E, Chung RT. Systematic review: efficacy of therapies for cholestatic pruritus. Therap Adv Gastroenterol 2023;16. <a href="https://doi.org/10.1177/17562848231172829" target="_blank" rel="noopener">doi</a></li>
<li id="ref-36">Nietsche TR, et al. Cholestatic pruritus: a knowledge update. An Bras Dermatol 2022;97:332–7. <a href="https://doi.org/10.1016/j.abd.2021.06.007" target="_blank" rel="noopener">doi</a></li>
<li id="ref-37">Soons E, et al. Endoscopic management of duodenal adenomatosis in familial adenomatous polyposis. United European Gastroenterol J 2021;9:461–8. <a href="https://doi.org/10.1002/ueg2.12071" target="_blank" rel="noopener">doi</a></li>
<li id="ref-38">Singh AD, et al. Natural history of ampullary adenomas in familial adenomatous polyposis. Gastrointest Endosc 2022;95:455–67. <a href="https://doi.org/10.1016/j.gie.2021.09.036" target="_blank" rel="noopener">doi</a></li>
<li id="ref-39">Labib PL, et al. Endoscopic ultrasound in the assessment of advanced duodenal adenomatosis in familial adenomatous polyposis. BMJ Open Gastroenterol 2019;6:e000336. <a href="https://doi.org/10.1136/bmjgast-2019-000336" target="_blank" rel="noopener">doi</a></li>
<li id="ref-40">Smith RC, et al. Australasian guidelines for the management of pancreatic exocrine insufficiency. Pancreatology 2016;16:164–80. <a href="https://doi.org/10.1016/j.pan.2015.12.006" target="_blank" rel="noopener">doi</a></li>
<li id="ref-41">Cholestyramine powder, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d7c6bc5e-1916-43bf-b943-98f00f41b8de" target="_blank" rel="noopener">label</a></li>
<li id="ref-42">Rifadin (rifampicin), United Kingdom product information. <a href="https://www.medicines.org.uk/emc/product/6384/smpc" target="_blank" rel="noopener">page</a></li>
<li id="ref-43">Sertraline, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1afd0016-d0ee-4e25-a1a4-b66f228e2f9c" target="_blank" rel="noopener">label</a></li>
<li id="ref-44">Konakion MM 10 mg/mL (vitamin K), United Kingdom product information. <a href="https://www.medicines.org.uk/emc/product/9755/smpc" target="_blank" rel="noopener">page</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["Reference 1", "<span class='pass'>Read in full</span>", "Review with the TNM table"],
["References 3, 28, 32–36, 41–44", "<span class='pass'>Main parts read</span>", "Cohort, Bhutan documents, labels, guideline, itch reviews"],
["References 2, 4–27, 29–31, 37–40", "<span class='flag'>Summary only</span>", "Abstracts. The two European endoscopy guidelines were read as summaries"],
["Itch doses", "<span class='pass'>Checked</span>", "In two or three reviews. Tested mostly in long-term liver disease"],
["Vitamin K", "<span class='flag'>Two labels differ</span>", "Route, speed and range differ by product. 10 mg is used in the case because the ampoule is 10 mg"],
["Survival by stage", "<span class='flag'>Weak evidence</span>", "One series of 135, older staging"],
["Examination signs, step times, complications, follow-up plan; INR 1.4 and bilirubin 34 cut-offs in the tool", "<span class='flag'>Practical advice</span>", "Usual care, no source read"],
["Statements on frailty, pregnancy, kidney care", "<span class='flag'>Practical advice</span>", "General care, no study of this cancer"],
["Bhutan surgery, ultrasound scope, case numbers", "<span class='flag'>Not confirmed</span>", "Ask JDWNRH"],
["Calculator", "<span class='pass'>Tested</span>", "Empty, usual and impossible entries"]], "qc")}
` }
]
});
