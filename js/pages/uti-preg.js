/* Urinary tract infection in pregnancy: asymptomatic bacteriuria, cystitis, pyelonephritis. NEW page (batch N-10, 4 Dec 2026).
   Sources read directly: NICE NG109 (lower UTI, 2018) recommendations and Table 2 (pregnant women); NICE NG111 (acute pyelonephritis)
   Table 2 (pregnant women); IDSA 2019 asymptomatic bacteriuria guideline (Nicolle, abstract via Europe PMC); Bhutan Midwifery Standards
   2018 (ANC Standard: urine protein and sugar every visit, MSU technique); Bhutan STG 2024 §6.1 (adult UTI); Bhutan NEML 2025.
   Existing drug cards: nitrofurantoin, cefalexin (js/drugs-uti.js), ceftriaxone, gentamicin, amoxicillin. */
registerPage({
id: "uti-preg",
title: "Urinary Tract Infection in Pregnancy",
subtitle: "Bacteria in the urine of a pregnant woman are treated even without symptoms, because one in three untreated women goes on to kidney infection. Culture before treating, 7 days of a pregnancy-safe antibiotic, and admission for any fever with loin pain",
age: "Pregnancy", specs: ["obg", "uro", "id"],
keywords: ["UTI in pregnancy", "urinary tract infection pregnancy", "asymptomatic bacteriuria", "ASB", "bacteriuria pregnancy", "cystitis pregnancy", "pyelonephritis pregnancy", "burning micturition pregnancy", "dysuria pregnant", "nitrofurantoin pregnancy", "cefalexin pregnancy", "midstream urine culture", "test of cure", "preterm labour infection"],
related: ["uti-adult", "pretermlabour-preg", "sepsis-adult", "labour-preg", "puerperal-preg", "anaemia-preg"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pregnancy relaxes and widens the ureters and slows urine flow, so bacteria that would be harmless in a non-pregnant woman climb easily to the kidney. That is why pregnancy is the one time we look for, and treat, bacteria in the urine of a woman who feels well.</p>
<div class="glance">
<div><h4>Asymptomatic bacteriuria</h4><p>Over 10<sup>5</sup> colony-forming units/mL in a midstream urine with no symptoms. <b>Treat it</b> in pregnancy — it causes pyelonephritis and preterm birth (NICE, IDSA).</p></div>
<div><h4>Cystitis</h4><p>Burning, frequency, urgency, suprapubic pain, no fever. <b>Send a culture, then treat at once</b> — do not wait for the result.</p></div>
<div><h4>First choice</h4><p>${dr("nitrofurantoin")} 100 mg modified-release <b>twice daily for 7 days</b> — not from about 36 weeks or in labour.</p></div>
<div><h4>Second choice</h4><p>${dr("cefalexin")} 500 mg twice daily for 7 days; ${dr("amoxicillin")} 500 mg three times daily only if the culture shows it is sensitive.</p></div>
<div><h4>Pyelonephritis</h4><p>Fever, loin pain, vomiting: <b>admit</b>, cultures, IV ${dr("ceftriaxone")}; watch for sepsis and preterm labour.</p></div>
<div><h4>Never in pregnancy</h4><p>Ciprofloxacin and other quinolones, tetracyclines; co-trimoxazole in the first trimester and near term.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan Midwifery Standards (2018) ask for a <b>midstream urine for protein and sugar at every antenatal visit</b>, but there is no national rule for routine urine <i>culture</i> to find asymptomatic bacteriuria, and Bhutan STG 2024 has no pregnancy UTI section (§6.1 covers adults: amoxicillin or co-trimoxazole for 3 days, IV ampicillin + gentamicin for pyelonephritis). NEML 2025 has <b>nitrofurantoin 100 mg</b> (to DH), <b>cefalexin 250 mg capsule</b> (RRH, DH with specialist), amoxicillin, cefixime, ceftriaxone and gentamicin. Local JDWNRH data show the lowest <i>E. coli</i> resistance to nitrofurantoin, and high resistance to amoxicillin and co-trimoxazole — so this guide does not use the STG adult choices in pregnancy. ${LB.bt()} ${LB.loc()}</p>`)}
` },

{ id: "overview", title: "Types and why they matter", html: `
${tbl(["Type", "How it shows", "Why it matters", "Plan"], [
["<b>Asymptomatic bacteriuria</b> (ASB)", "Positive culture (over 10<sup>5</sup> CFU/mL), no symptoms; found by screening", "Untreated, a large share progress to pyelonephritis; linked with preterm birth and low birth weight (IDSA 2019, NICE)", "Treat by sensitivity, 7 days; repeat culture"],
["<b>Acute cystitis</b>", "Dysuria, frequency, urgency, suprapubic pain, sometimes blood; no fever or loin pain", "Can ascend to the kidney", "MSU culture, then immediate antibiotic for 7 days"],
["<b>Acute pyelonephritis</b>", "Fever, rigors, loin pain and tenderness, nausea/vomiting, often in the second and third trimester; right side more often", "Sepsis, ARDS, anaemia, kidney injury, preterm labour", "Admit; IV antibiotics; step down to oral"],
["<b>Recurrent UTI or persistent bacteriuria</b>", "Two or more infections in pregnancy, or positive repeat culture", "Hidden stone, obstruction, reflux; ongoing risk", "Ultrasound of kidneys; consider night-time prophylaxis"]])}
<p>NICE NG109 and NG111;${r(1, 2)} IDSA 2019.${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Why pregnancy invites kidney infection", [F.s("Progesterone relaxes ureteric muscle; the growing uterus presses on the ureters (right more than left)"), F.a, F.s("Ureters and renal pelvis widen (physiological hydronephrosis); urine stagnates"), F.a, F.s("Bowel bacteria (E. coli in most) enter the bladder"), F.a, F.b([["Stays in bladder", F.s("Asymptomatic bacteriuria or cystitis")], ["Ascends", F.e("Pyelonephritis → bacteraemia, sepsis")]]), F.a, F.e("Inflammation and endotoxin → uterine contractions, preterm labour; lung injury; haemolysis and anaemia")])}
<p>Pregnancy also makes the bladder harder to empty fully, and glycosuria (normal in pregnancy) feeds bacteria.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan", "International", "This guide"], [
["Screening for ASB", "Urine protein and sugar each visit; no routine culture (Midwifery Standards 2018)", "Screen with a midstream urine culture in early pregnancy and treat (IDSA 2019, NICE)", "Culture at booking wherever a laboratory exists; always culture if the dipstick shows nitrite or leucocytes"],
["Cystitis drug", "STG §6.1 adults: amoxicillin or co-trimoxazole 3 days (not pregnancy-specific)", "Nitrofurantoin 7 days first; cefalexin or amoxicillin (if sensitive) second (NICE NG109)", "NICE: nitrofurantoin, then cefalexin; amoxicillin only by culture (high local resistance)"],
["Course length", "3 days (adult STG)", "7 days in pregnancy (NICE); IDSA suggests 4–7 days for ASB", "7 days"],
["Pyelonephritis IV drug", "Ampicillin + gentamicin (adult STG)", "IV cefuroxime (NICE NG111, pregnancy); ceftriaxone in most guidelines", "IV ceftriaxone 1–2 g daily (cefuroxime is not on NEML); avoid gentamicin where possible in pregnancy"],
["Oral step-down", "—", "Cefalexin 500 mg two or three times daily, total 7–10 days (NICE NG111)", "Same, by culture"]])}
${box("amber", "Why not amoxicillin first?", `<p>Most <i>E. coli</i> in Bhutan and South Asia now resist amoxicillin. NICE allows it only when the culture shows sensitivity. Use it then — it is cheap and safe in pregnancy.</p>`)}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>ASB: none — found only by culture.</li><li>Cystitis: burning on passing urine, frequency beyond the usual pregnancy frequency, urgency, suprapubic ache, cloudy or bloody urine.</li><li>Pyelonephritis: fever over 38 °C, rigors, loin pain, costovertebral angle tenderness, vomiting; may present as back pain alone or as preterm contractions.</li><li>Sepsis signs: rising pulse, falling BP, fast breathing, confusion, low urine output.</li></ul>
<h3>The typical patient</h3>
<p>Pema, 24, is 20 weeks pregnant with her first baby and comes to the BHU with 2 days of burning and frequency. No fever, no loin pain, the baby is moving. Dipstick: nitrite positive, leucocytes 2+. The health assistant sends a midstream urine to the district hospital laboratory and starts <b>nitrofurantoin 100 mg twice daily for 7 days</b> the same day. The culture grows <i>E. coli</i> sensitive to nitrofurantoin and cefalexin, resistant to amoxicillin. She is well at review; a repeat culture 1 week after finishing is negative. At 30 weeks she returns with fever 39 °C, right loin pain and vomiting — this time she is <b>referred and admitted</b> for IV ceftriaxone.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Preterm labour", "Regular tightenings with back pain — may be triggered by pyelonephritis"],
["Chorioamnionitis", "Fever, uterine tenderness, fetal tachycardia, offensive liquor"],
["Appendicitis", "Right-sided pain higher in pregnancy; urine may show a few white cells"],
["Placental abruption", "Pain, tense uterus, bleeding"],
["Kidney stone with infection", "Colicky pain; obstructed infected kidney is an emergency"],
["Vaginitis or STI", "Discharge, itch; dysuria on the skin rather than inside"],
["Pre-eclampsia", "Proteinuria with high BP — protein alone is not infection"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li><b>Midstream urine (MSU) culture and sensitivity before the first dose</b> (NICE NG109). Bhutan Midwifery Standards technique: wash the perineum with soap and water, let it dry, pass the first half, collect the middle into a sterile screw-capped pot; send at once (fridge if delayed over 2 hours; discard after 24 hours).</li><li>Dipstick: nitrite positive is specific; leucocytes alone are common in normal pregnancy — dipstick cannot replace culture for ASB.</li><li>Pyelonephritis: FBC, creatinine, electrolytes, blood culture, CRP; lactate if sepsis is suspected; fetal heart and CTG if viable.</li><li>Ultrasound of kidneys and bladder: no response in 48–72 hours, recurrent infection, or suspected stone/obstruction (mild right-sided widening is normal in pregnancy).</li><li><b>Test of cure</b>: repeat culture about 1 week after treatment (ASB and cystitis) — bacteriuria returns in a fair number of women.</li></ul>
` },

{ id: "staging", title: "Treatment planner", html: `
<p>Enter the type, gestation and culture result (if known). The planner gives the drug, dose and course from NICE NG109/NG111 and NEML 2025.</p>
<div class="calc" data-calc="utipreg"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Asymptomatic bacteriuria</h3>
<ul><li>Treat by the culture result, 7 days: nitrofurantoin, cefalexin or amoxicillin (NICE NG109).</li><li>Repeat culture after treatment; if bacteriuria persists, treat again with another drug and consider night-time prophylaxis for the rest of pregnancy.</li></ul>
<h3>2. Cystitis</h3>
<ul><li>MSU culture, then start treatment the same day (no back-up prescriptions in pregnancy).</li><li><b>Nitrofurantoin 100 mg MR twice daily for 7 days</b> (eGFR 45 or more; avoid at term). If unsuitable or no better after 48 hours: <b>cefalexin 500 mg twice daily for 7 days</b>, or amoxicillin 500 mg three times daily for 7 days only if sensitive.</li><li>Paracetamol for pain; plenty of fluids. Review the culture and switch if resistant.</li></ul>
<h3>3. Pyelonephritis — admit</h3>
<ol><li>Sepsis screen; oxygen if needed; IV fluids (watch for fluid overload — pregnant women with pyelonephritis are prone to pulmonary oedema).</li><li>Blood and urine cultures, then <b>ceftriaxone 1–2 g IV once daily</b> (NEML) — NICE uses IV cefuroxime 750 mg–1.5 g 8-hourly, which is not on NEML.</li><li>Paracetamol for fever (fever itself stresses the fetus); antiemetic.</li><li>Monitor contractions and fetal heart; treat preterm labour by the preterm labour page.</li><li>Review IV treatment by 48 hours; when afebrile and eating, step down to <b>cefalexin 500 mg two or three times daily</b> (or by culture) to complete 7–10 days in total (NICE NG111).</li><li>No improvement in 48–72 hours: ultrasound for obstruction or abscess; recheck culture; specialist advice.</li></ol>
${box("red", "Refer from BHU/PHC at once", `<ul><li>Fever with loin pain or vomiting</li><li>Sepsis signs: pulse over 100, systolic BP under 90, RR 22 or more, confusion</li><li>Contractions or bleeding</li><li>No better after 48 hours of oral treatment</li></ul>`)}
<h3>4. Recurrent infection</h3>
<p>After two infections, or one pyelonephritis, consider prophylaxis (for example nitrofurantoin 50–100 mg or cefalexin 250 mg at night until delivery, by culture) and kidney ultrasound; postnatal imaging if structural disease is suspected. ${LB.exp()}</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose in pregnancy", "Notes"], [
[dr("nitrofurantoin"), "100 mg MR twice daily × 7 days", "First choice for ASB/cystitis; not from ~36 weeks, in labour, G6PD deficiency or eGFR under 45; useless for pyelonephritis"],
[dr("cefalexin"), "Cystitis 500 mg twice daily × 7 days; pyelonephritis 500 mg 2–3 times daily (up to 1–1.5 g 3–4 times daily) × 7–10 days total", "NEML capsule is 250 mg — give 2 capsules"],
[dr("amoxicillin"), "500 mg three times daily × 7 days", "Only if the culture shows sensitivity"],
[dr("ceftriaxone"), "1–2 g IV once daily", "Pyelonephritis; step down after 48 h if improving"],
[dr("gentamicin"), "Avoid unless no alternative (fetal ear toxicity)", "Single doses in sepsis with specialist advice"],
[dr("paracetamol"), "1 g 6-hourly (max 4 g/day)", "Pain and fever"]])}
<p>Doses: NICE NG109 Table 2 and NG111 Table 2;${r(1, 2)} existing drug cards. NEML availability: NEML 2025.${r(5)}</p>
${box("red", "Avoid in pregnancy", `<p>Fluoroquinolones (ciprofloxacin, levofloxacin), tetracyclines/doxycycline; trimethoprim/co-trimoxazole in the first trimester (folate antagonist) and near term; nitrofurantoin at term.</p>`)}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Diabetes in pregnancy</b>", "More ASB and pyelonephritis; culture at every symptom; tight glucose control"],
["<b>Sickle cell or G6PD deficiency</b>", "Avoid nitrofurantoin in G6PD deficiency (haemolysis); use cefalexin"],
["<b>Kidney disease (eGFR under 45)</b>", "Avoid nitrofurantoin; adjust cefalexin interval"],
["<b>Penicillin allergy</b>", "Nitrofurantoin; cefalexin only if the allergy was not anaphylaxis; specialist advice for pyelonephritis"],
["<b>Postpartum</b>", "Catheterised women: UTI common; same drugs; nitrofurantoin compatible with breastfeeding unless baby is under 1 month, preterm, jaundiced or G6PD deficient"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["38 weeks, cystitis", "Not nitrofurantoin — use cefalexin 500 mg twice daily for 7 days"],
["Culture grows ESBL E. coli, only nitrofurantoin sensitive, 37 weeks", "Discuss with microbiology/obstetrician; fosfomycin if obtainable; carbapenem for pyelonephritis"],
["No laboratory at the BHU", "Treat on symptoms with nitrofurantoin; send a sample with the next ambulance or ask her to give one at the DH ANC clinic"],
["Group B streptococcus grows in the urine", "Treat now, and give intrapartum antibiotic prophylaxis in labour"],
["Pyelonephritis with breathlessness", "Possible pulmonary oedema/ARDS — oxygen, stop IV fluids, chest X-ray, urgent senior review"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Pyelonephritis, sepsis, septic shock.</li><li>Acute lung injury/ARDS and pulmonary oedema in pyelonephritis.</li><li>Anaemia (haemolysis), acute kidney injury.</li><li>Preterm labour and birth, low birth weight.</li><li>Recurrent infection; kidney abscess or obstructed infected kidney.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Repeat MSU culture about 1 week after finishing treatment.</li><li>After pyelonephritis or recurrent infection: culture at each later antenatal visit (or monthly) until delivery. ${LB.exp()}</li><li>Teach: drink enough, pass urine regularly and after intercourse, return at once with fever, loin pain or contractions.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Urine dipstick: abnormal and normal", src: "images/urine-dipstick.jpg", mod: "Photograph of urine test strips", ctx: "Bedside urine testing at an antenatal visit", loc: "Reagent pads, from top: leucocytes, nitrite, urobilinogen, protein, pH, blood, specific gravity, ketones, bilirubin, glucose", find: "Left strip shows colour changes; right strip is normal", signs: "The abnormal strip here is from a diabetic patient, not a UTI", interp: "In pregnancy a nitrite-positive strip suggests infection, but only a culture finds asymptomatic bacteriuria — leucocytes alone are common in normal pregnancy", by: "J3D3", page: "https://commons.wikimedia.org/wiki/File:Comp.Urine.Test.Strip.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnant woman: urine problem", [F.d("Fever, loin pain, vomiting or sepsis signs?"), F.a, F.b([["Yes", F.e("Pyelonephritis: admit, cultures, IV ceftriaxone; fetal monitoring")], ["No", F.d("Urinary symptoms?")]]), F.a, F.b([["Yes", F.e("Cystitis: MSU culture, then nitrofurantoin 7 days (cefalexin if ≥36 weeks)")], ["No, culture positive", F.s("ASB: treat by sensitivity, 7 days")]]), F.a, F.s("Review culture at 48–72 h; switch if resistant"), F.a, F.ok("Repeat culture 1 week after treatment")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving 3 days as for non-pregnant women", "Relapse, pyelonephritis", "7 days in pregnancy"],
["Ciprofloxacin for a pregnant woman's UTI", "Fetal cartilage concern; not recommended", "Use nitrofurantoin or cefalexin"],
["Nitrofurantoin at 38 weeks", "Neonatal haemolysis", "Cefalexin near term"],
["Treating pyelonephritis as an outpatient at a BHU", "Sepsis and preterm labour", "Refer and admit"],
["Ignoring a positive culture because she feels well", "One in three progress to pyelonephritis", "Treat all ASB in pregnancy"],
["No repeat culture", "Persistent bacteriuria missed", "Test of cure 1 week after"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why is asymptomatic bacteriuria treated in pregnancy but not in other healthy women?", "Pregnancy widens the ureters and slows urine flow, so bacteriuria often progresses to pyelonephritis, which is linked with preterm birth (IDSA 2019, NICE).")}
${qa("Student", "What count defines asymptomatic bacteriuria?", "More than 10<sup>5</sup> colony-forming units/mL in a midstream urine without symptoms (NICE NG109).")}
${qa("Intern/MO", "First-choice drug and course for cystitis at 24 weeks?", "Nitrofurantoin 100 mg MR twice daily for 7 days, after sending a culture.")}
${qa("Intern/MO", "Which drug near term, and why?", "Cefalexin 500 mg twice daily for 7 days — nitrofurantoin can cause neonatal haemolysis at term.")}
${qa("Specialist", "Pyelonephritis at 30 weeks, breathless on day 2 of IV treatment — what do you fear?", "Pulmonary oedema or ARDS from endotoxin and fluids; stop fluids, oxygen, chest X-ray, senior review.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Institute for Health and Care Excellence. Urinary tract infection (lower): antimicrobial prescribing (NG109). 2018. Table 2 (pregnant women). <a href="https://www.nice.org.uk/guidance/ng109/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">National Institute for Health and Care Excellence. Pyelonephritis (acute): antimicrobial prescribing (NG111). Table 2 (pregnant women). <a href="https://www.nice.org.uk/guidance/ng111/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Nicolle LE, Gupta K, Bradley SF, et al. Clinical practice guideline for the management of asymptomatic bacteriuria: 2019 update by the Infectious Diseases Society of America. Clin Infect Dis. 2019;68(10):e83–e110. <a href="https://doi.org/10.1093/cid/ciy1121" target="_blank" rel="noopener">doi:10.1093/cid/ciy1121</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Midwifery Standards (Antenatal Care Standards). 2018.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024, §6.1.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE NG109 and NG111", "<span class='pass'>Read directly</span>", "Pregnancy tables: drugs, doses, durations"],
["IDSA 2019", "<span class='pass'>Abstract read</span>", "Screen and treat ASB in pregnancy; DOI verified on Europe PMC. 4–7 day duration from full text not read — guide uses NICE 7 days"],
["Bhutan Midwifery Standards 2018", "<span class='pass'>Read directly</span>", "Urine tests at ANC, MSU technique"],
["Two-source doses", "<span class='pass'>Checked</span>", "Nitrofurantoin and cefalexin: NICE NG109 + existing drug cards (BNF/NEMF); ceftriaxone: NICE NG111 (non-pregnant table) + drug card"],
["Prophylaxis regimen", "<span class='unv'>Expert opinion</span>", "Marked on page"],
["Calculator", "<span class='pass'>Tested</span>", "utipreg"]], "qc")}` }
]
});
