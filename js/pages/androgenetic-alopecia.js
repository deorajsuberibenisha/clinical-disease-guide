/* Androgenetic alopecia (pattern hair loss), men, women, teenagers. Batch 474, 2 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "androgenetic-alopecia",
title: "Androgenetic Alopecia (Pattern Hair Loss)",
subtitle: "Slow thinning in a pattern: confirm it, treat it safely, and stop money being wasted on false cures",
age: "Teenagers and adults", specs: ["derm", "medicine", "endo"],
keywords: ["androgenetic alopecia", "pattern hair loss", "male pattern baldness", "female pattern hair loss", "baldness", "balding", "hair thinning", "receding hairline", "widening parting", "minoxidil", "Rogaine", "Tugain", "low-dose oral minoxidil", "finasteride", "Propecia", "Finpecia", "dutasteride", "spironolactone", "hair transplant", "PRP hair", "Norwood scale", "Ludwig scale", "Sinclair scale", "post-finasteride syndrome", "biotin"],
related: ["telogen-effluvium","hair-loss","frontal-fibrosing-alopecia","trichotillomania-excoriation","pcos-adult","hirsutism","iron-deficiency-without-anaemia","thyroid-adult","depression-adult","contraception-adult","bph-adult","pericardial-effusion"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">This is the common, slow, inherited thinning of scalp hair. Men lose hair at the temples and crown. Women thin over the top while the front line stays. It does not harm the body, but it can hurt confidence. Treatment is a choice. It works slowly and only while it is used. Two facts must be told before treatment: finasteride can affect mood and sex, and minoxidil tablets can affect the heart and hold fluid.</p>
<div class="glance">
<div><h4>Diagnosis</h4><p>By the pattern and thin hairs of mixed width. Most people need no blood test.${r(1, 2)}</p></div>
<div><h4>Test hormones when</h4><p>A woman has irregular periods, bad acne, new body hair or a deeper voice.${r(1)}</p></div>
<div><h4>First treatment</h4><p>Minoxidil on the scalp. Women 2% twice a day or 5% foam once a day. Men 5% twice a day.${r(1, 3, 4)}</p></div>
<div><h4>Men, next step</h4><p>Finasteride 1 mg by mouth once a day, after a talk about mood and sex.${r(1, 5, 6)}</p></div>
<div><h4>Women</h4><p>Finasteride must never be used if pregnancy is possible. It can harm a male baby.${r(5)}</p></div>
<div><h4>Prostate blood test</h4><p>PSA falls by about half on finasteride. Double the result, and check any rise.${r(5, 7, 8)}</p></div>
<div><h4>When to judge</h4><p>After at least 6 months. Early extra shedding can happen.${r(1, 9)}</p></div>
<div><h4>Not this disease</h4><p>Sudden or patchy loss, scale, pain, or a shiny bare scalp.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on pattern hair loss.${r(10)} In the 2025 medicines list, minoxidil, dutasteride and the 1 mg finasteride tablet are not listed at any level. Finasteride <b>5 mg</b> is listed down to district hospitals, for an enlarged prostate. Spironolactone 25 mg is also listed down to district level.${r(11)} The older page on ${P("hair-loss", "hair loss")} says finasteride is not in the list. That is true only of the 1 mg hair tablet. Most patients pay for treatment themselves, so tell them the yearly cost before they start. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
${tbl(["Group", "How common"], [
["Men, China, six cities" + r(12), "21.3% overall. Ages 18–29: 2.8%. 30–39: 13.3%. 40–49: 21.4%. 50–59: 31.9%"],
["Men aged 30–50, India" + r(2), "58%, as quoted by an Indian expert panel"],
["Women, Korea" + r(13), "5.6% overall, rising with age"],
["Women, United States" + r(13), "3% in the twenties, 32% in the eighties"],
["Women, Australia" + r(13), "13% in the twenties, 54% in the seventies"],
["Bhutan", "No reliable figure found"]])}
<h3>Risk factors</h3>
<ul>
<li>Family history. 40–54% of women with it know of an affected relative.${r(13)}</li>
<li>Age and male hormones.</li>
<li>Smoking 20 or more cigarettes a day: odds 2.3 times higher in a Taiwan survey of men.${r(14)}</li>
<li>In women, polycystic ovary syndrome. In one English study 67% of women with thinning had it, against 27% of others.${r(13)}</li></ul>
<h3>Why it matters</h3>
<ul>
<li>It can cause low mood and shame, above all in the young and in women.</li>
<li>It is linked with metabolic syndrome (pooled odds ratio 3.5).${r(15)} This is a link, not proof of cause. Use the visit to check weight, blood pressure and glucose.</li>
<li>People are sold false cures.</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>An enzyme called 5-alpha-reductase turns testosterone into a stronger hormone, DHT. In hair roots that have inherited a sensitivity, DHT shortens the growing phase. Each new hair is thinner and shorter than the last. Roots at the back of the head are mostly spared, which is why they can be used for transplant. In women the role of male hormones is less clear, and most have normal levels.${r(9, 13)}</p>
${F.chart("How a thick hair becomes a fine hair", [
F.s("Inherited sensitive hair root"), F.a,
F.s("DHT shortens the growing phase"), F.a,
F.s("Each cycle gives a thinner, shorter hair"), F.a,
F.d("Treated early and steadily?"), F.a,
F.b([["Yes", F.ok("Loss slows; some hairs thicken again")], ["No", F.e("Root becomes very small; loss is hard to reverse")]])])}
<p>Without treatment there may be faster spells of 3–6 months, then quiet spells of 6–18 months.${r(9)} A shock such as fever can add sudden shedding and uncover the pattern. See ${P("telogen-effluvium", "telogen effluvium")}.</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Minoxidil on the scalp or by mouth?", "Trial in 90 men: tablets 5 mg were not better on hair counts than 5% solution twice a day, though photographs favoured tablets at the crown" + r(16) + ". Pooled trials: similar" + r(17) + ". In a 2026 trial extra body hair came in 30% on tablets and 9% on solution" + r(18), "Scalp treatment first. Tablets only if the scalp form fails or is not tolerated, and only if the heart is healthy. The tablet use is off-label"],
["Finasteride or minoxidil for men?", "One open trial: 80% against 52% improved" + r(19) + ". Indian panel: finasteride gives better regrowth" + r(2), "Offer both facts. Minoxidil has fewer worries about mood and sex"],
["Are lasting sexual effects real?", "The label lists reports that went on after stopping" + r(5) + ". Trials cannot prove how often", "Believe the patient. Tell every man before he starts"],
["Is finasteride safe for mood?", "European agency 2025: thoughts of suicide are a confirmed side effect, how often is unknown" + r(6) + ". Reports are strongest in men under 45 taking it for hair" + r(20), "Ask about depression first. Avoid it if there is current or past serious depression. This last step is practical advice"],
["Blood potassium on spironolactone?", "Label: within a week of starting, then regularly" + r(21) + ". A study of healthy young women found 0.7% high results, the same as without the drug" + r(22), "Test all before and at 1 week here. Keep testing if over 45, with kidney disease, or on blood pressure drugs"],
["Platelet injections (PRP)?", "43 trials: density goes up, thickness does not" + r(23) + ". Merck: no agreed method" + r(1) + ". Indian panel: only as an add-on, up to 6 months" + r(2), "Not a first treatment. No free service was found"],
["Routine ferritin?", "Review: no evidence for testing everyone" + r(13) + ". Iron shortage was no more common in women with pattern loss than in others" + r(24), "Test if periods are heavy, diet is poor, or shedding is heavy"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
${tbl(["", "Men", "Women"], [
["Where", "Temples, front line, crown. The sides and back stay", "Wider centre parting and a thin top. The front line stays"],
["Speed", "Years", "Years, often worse after menopause"],
["Shedding", "Little or none", "Little, or in spells"],
["Scalp skin", "Normal", "Normal"]])}
<h3>Ask</h3>
<ul>
<li>When did it start? Sudden or slow? Hair in clumps?</li>
<li>Illness, birth, surgery, new diet or new medicine in the last 2–5 months.</li>
<li>Family pattern. Hair habits: tight braids, heat, chemicals.</li>
<li>Women: periods, pregnancy plans, acne, body hair, voice change.</li>
<li>Mood, sleep, and how much the hair troubles the person. Past depression.</li>
<li>Heart disease, blood pressure drugs, kidney disease. Anabolic steroid or testosterone use.</li></ul>
<h3>Examine</h3>
<ul>
<li>Part the hair at the top, sides and back and compare. Hairs of many different widths on top mean shrinking roots.</li>
<li><b>Pull test:</b> hold about 40 hairs near the scalp and slide the fingers along with a firm, even pull. Newer data say that 2 or fewer hairs is normal, and washing or brushing beforehand does not matter.${r(25)} Older teaching uses more than 4–6 as abnormal. In pattern loss it is usually normal, or abnormal only on top.</li>
<li>Look for bare shiny skin, redness round the hairs, scale, broken hairs and pus. These mean another disease.</li>
<li>Check eyebrows, nails, neck nodes, and signs of thyroid disease.</li></ul>
${box("red", "Warning signs in a woman", `<p>Fast loss with a deeper voice, large muscles, a bigger clitoris or quickly growing body hair can mean a hormone-making tumour. Send testosterone and DHEAS and refer early.${r(1)} See ${P("hirsutism", "hirsutism")}.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Disease", "How it differs", "Next step"], [
[P("telogen-effluvium", "Telogen effluvium"), "Sudden heavy shedding all over, 2–3 months after a shock", "Look for the trigger"],
["Alopecia areata (see " + P("hair-loss", "hair loss") + ")", "Smooth round patches, short tapered hairs, nail pits. A spread-out form can copy pattern loss, with a strong pull test", "Dermoscopy; dermatologist"],
[P("fungal-skin", "Scalp ringworm"), "Scale, broken hairs, nodes. Mostly children", "KOH test and culture"],
[P("syphilis", "Syphilis"), "Moth-eaten patches or spread-out loss, sometimes the only sign" + r(26), "Blood test"],
[P("frontal-fibrosing-alopecia", "Frontal fibrosing alopecia"), "Front line moves back in a band, eyebrows lost, scar", "Early treatment and biopsy"],
[P("trichotillomania-excoriation", "Hair pulling"), "Odd shape, hairs of many lengths", "Gentle history"],
["Tight styles", "Loss along the edges", "Loosen the style"],
[P("thyroid-adult", "Thyroid disease"), "Tired, weight change, dry or sweaty skin", "TSH"],
[P("cutaneous-lupus", "Lupus of the scalp"), "Red scaly plaques, then scar", "Biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p><b>Men with a typical pattern need no test.</b>${r(2)} In women, test by the story.</p>
${tbl(["Test", "When", "How to read it"], [
["Haemoglobin and ferritin", "Heavy periods, poor diet, recent birth, heavy shedding", "Below 30 µg/L means iron shortage. Up to 100 µg/L can still be shortage if there is inflammation" + r(27)],
["TSH", "Symptoms of thyroid disease, or heavy shedding", "Treat the thyroid first"],
["Total testosterone and DHEAS", "Irregular periods, acne, new body hair, voice change" + r(1), "High: look for polycystic ovaries, adrenal disease or tumour. Stop hormonal contraception for at least 2 months before testing" + r(13)],
["Glucose, blood pressure, waist, lipids", "Early or severe loss, overweight", "Link with metabolic syndrome" + r(15)],
["Syphilis test", "Moth-eaten patches, rash, risk", "See " + P("syphilis-serology", "syphilis blood tests")],
["PSA", "Men over 40 before finasteride, by Indian advice" + r(2), "Keep the first value"],
["Kidney tests and potassium", "Before spironolactone", "Do not start if potassium is high" + r(21)],
["4 mm punch biopsy", "Pattern unclear or scar suspected" + r(1), "Terminal to fine hair ratio below 4:1 fits pattern loss; above 8:1 fits chronic shedding" + r(28)]])}
<p>On dermoscopy, more than 10% of fine hairs in the front area strongly suggests pattern loss.${r(13)}</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Scale", "For", "Steps"], [
["Norwood–Hamilton" + r(2), "Men", "Seven stages. 1: almost no change. 3: clear deep temples, the first stage at which transplant is usually discussed. 6–7: only the sides and back remain"],
["Ludwig" + r(13), "Women", "Three grades. 1: mild thinning on top. 2: clear thinning. 3: nearly bare on top"],
["Sinclair" + r(2), "Women", "Five pictures. 1: normal. 2: wider parting. 3: wider parting and thin sides of it. 4: thin all over the top. 5: advanced"]])}
<p>Take photographs from the top, front and both temples, in the same light and with the same parting, at the start and every 6 months.</p>
<div class="calc" data-calc="agahaircalc"></div>
${box("amber", "Refer to a dermatologist", `<ul><li>Scar, pain, pus or redness round hairs.</li><li>Patchy or sudden loss without a cause.</li><li>Signs of high male hormones.</li><li>Under 18 years.</li><li>Any plan for minoxidil tablets with heart, kidney or blood pressure disease.</li><li>No gain after 6–12 months of steady treatment.</li></ul>`)}
<p>A PHC can confirm the pattern, check mood and general health, and give advice. Ferritin, thyroid tests and the drugs above usually need a hospital. Local practice may differ.</p>
` },

{ id: "manage", title: "Management", html: `
${F.chart("Slow thinning in a pattern", [
F.s("Check for warning signs, mood, pregnancy plans, heart and kidney disease"), F.a,
F.d("Scar, patches, scale, sudden loss or male-hormone signs?"), F.a,
F.b([["Yes", F.e("Test or refer first")], ["No", F.d("Does the person want treatment?")]]), F.a,
F.b([["No", F.ok("Reassure. Hair style, sun cover, review if it changes")], ["Yes", F.s("Minoxidil on the scalp for at least 6 months")]]), F.a,
F.d("Enough after 6 months?"), F.a,
F.b([["Yes", F.ok("Carry on; loss returns if stopped")], ["No, man", F.s("Discuss finasteride 1 mg")], ["No, woman", F.s("Discuss spironolactone with contraception")]])])}
${tbl(["Step", "Men", "Women"], [
["1. Explain", "Not caused by hats, shampoo or washing. Treatment keeps hair more than it brings it back", "Same"],
["2. Scalp", "Minoxidil 5% twice a day", "Minoxidil 2% twice a day or 5% foam once a day"],
["3. Add or change", "Finasteride 1 mg a day", "Spironolactone with sure contraception"],
["4. Specialist", "Minoxidil tablets, or dutasteride (off-label)", "Minoxidil tablets"],
["5. Procedure", "Transplant if stable", "Only after good medical treatment and tests" + r(2)],
["Any time", "Cover with fibres, hair style, wig. Support for low mood", "Same"]])}
<h3>Time to see a result</h3>
${tbl(["Treatment", "First change", "When to judge"], [
["Minoxidil on the scalp", "2–4 months in men, 3–6 in women" + r(3, 4), "6 months" + r(1)],
["Finasteride", "3 months or more" + r(5), "6–12 months" + r(1, 2)],
["Spironolactone", "Trials measured at 6 and 12 months" + r(29), "12 months"],
["Transplant", "No figure confirmed in the sources read", "Ask the surgeon"]])}
<p>In two one-year trials with 1,553 men, finasteride gave 107 more hairs in a 5 cm² circle of the crown than placebo.${r(30)} This is a real but modest gain.</p>
<h3>Hair transplant</h3>
<ul>
<li>Hair roots from the back are moved to the thin area. Two ways: a strip with a line scar, or single roots taken with many tiny round scars.${r(2)}</li>
<li>Indian experts advise it from Norwood 3, when loss is stable and medicine has failed. Be careful under 25 years.${r(2)}</li>
<li>In 533 operations, 4.7% had a complication: wide scar, infected hair roots, dead skin at the back, keloid, bleeding.${r(31)}</li>
<li>Medicine must go on, because the other hair keeps thinning.</li>
<li>The Bhutan sources read name no transplant service. Warn patients about unlicensed clinics.</li></ul>
<h3>Platelet-rich plasma</h3>
<p>The patient's own blood is spun and injected in the scalp. One plan is monthly for 3 months, then every 3 months in the first year, but there is no agreed method.${r(1)} It hurts, costs money, and the effect fades. It needs sterile blood handling.</p>
<h3>False cures</h3>
${tbl(["Claim", "Fact"], [
["Biotin and hair vitamins", "All reported successes were in people with a real lack or a rare hair disease" + r(32) + ". The Indian panel found no clear evidence for biotin, zinc or amino acids in hair loss of any cause" + r(2)],
["Shaving makes it thicker", "The root does not change"],
["Oils, onion, tonics", "No good trial found"],
["Saw palmetto", "Lacks good data" + r(2)],
["\"Safe\" finasteride skin spray made by a pharmacy", "The US agency had 32 reports of harm in 2019–2024. It enters the blood and can rub off on a pregnant woman" + r(33)]])}
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Medicine", "Dose", "Most in a day", "Key dangers"], [
["Minoxidil on the scalp, men" + r(1, 3), "5% foam: half a capful twice a day on dry scalp. 5% solution: 1 mL twice a day" + r(16), "Two uses. More does not help", "Itch, face hair, early shedding. Rarely dizziness, swelling or fast pulse"],
["Minoxidil on the scalp, women" + r(1, 4), "2% solution: 1 mL twice a day. Or 5% foam: half a capful once a day", "2 mL of 2%, or one foam use", "Same. Not in pregnancy or breastfeeding"],
["Minoxidil tablets, men, off-label" + r(34), "Start 2.5 mg once a day. Usual 2.5–5 mg", "5 mg", "See the red box"],
["Minoxidil tablets, women, off-label" + r(34, 35), "Start 0.5–0.625 mg once a day. Usual 0.5–1 mg. Raise only every 3 months. Some experts start at 1.25 mg", "<b>2.5 mg</b> in the safety review" + r(34) + ". Some experts go to 5 mg" + r(35) + "; do not do this without one", "See the red box. Body hair and, above 1 mg, leg swelling grow with dose"],
[dr("finasteride") + ", men only" + r(1, 5), "1 mg once a day by mouth", "1 mg", "Sex, mood, breast change, PSA, harm to a male baby"],
["Dutasteride, men only, off-label in the United States" + r(8, 36), "0.5 mg once a day. Swallow whole", "0.5 mg", "As finasteride but stays much longer in the body. No blood donation until 6 months after the last dose"],
[dr("spironolactone") + ", women only, off-label" + r(29, 37), "Start 25 mg once a day. Raise in steps if needed. Studies used 25–200 mg, mostly about 100 mg", "200 mg", "High potassium, harm to a male baby, irregular periods, dizziness"]])}
<p>These are adult doses. <b>There is no standard child dose</b> for any of them in hair loss.</p>
${box("red", "Minoxidil tablets: heart and fluid", `<ul>
<li>The tablet is licensed only for severe high blood pressure. Its boxed warning names fluid round the heart and angina.${r(38)}</li>
<li><b>Do not use</b> in phaeochromocytoma, past fluid round the heart or pericarditis, heart failure, high lung pressure from mitral stenosis, pregnancy or breastfeeding.${r(34, 35)} Also avoid after a recent heart attack, with severe valve disease or advanced kidney disease.${r(34)}</li>
<li><b>Ask a heart doctor first</b> if there is a rhythm problem or 3 or more blood pressure drugs,${r(34)} or blood pressure below 90/60.${r(35)} Doxazosin makes dizziness more likely.${r(39)}</li>
<li>In 1,404 people: extra body hair 15.1%, light-headed 1.7%, fluid 1.3%, fast pulse 0.9%. Only 1.7% stopped.${r(40)}</li>
<li>Rare but real: a healthy 40-year-old woman had fluid round the heart and lungs after 3 weeks of 0.25 mg a day. She was also using 5% minoxidil on the scalp.${r(41)} Do not use both forms together without a specialist.</li>
<li>Many severe cases came from wrongly mixed capsules. Some held 10 to 100 times the written dose or more.${r(34)} Use factory-made tablets and check the strength.</li>
<li>Tell the patient: stop and come at once for swelling, sudden weight gain, breathlessness, chest pain or fainting. Check pulse, blood pressure and weight at the start and at 1–3 months, when fluid usually appears.${r(34)} A healthy person needs no routine ECG.${r(35)}</li></ul>`)}
${box("red", "Finasteride and dutasteride: say this before the first tablet", `<ul>
<li><b>Mood:</b> low mood and thoughts of suicide can occur with finasteride. If so, stop the 1 mg tablet and get help the same day. For dutasteride no link was proved, but the European agency warns about it as well, because it works in the same way.${r(6)} See ${P("depression-adult", "depression")}.</li>
<li><b>Sex:</b> in trials any sexual effect came in 3.8% against 2.1% on placebo.${r(5)} Pooled trials: 1.6 times the risk.${r(42)} Most recover. A few report effects that last after stopping.</li>
<li><b>Pregnancy:</b> a pregnant woman, or one who may be, must not touch broken or crushed tablets or leaking dutasteride capsules. If it happens, wash with soap and water at once.${r(5, 8)} It can stop the normal growth of a male baby's genitals.</li>
<li><b>Cutting 5 mg tablets into quarters</b> is common because they are cheaper and listed here. The cut dose is uneven and the dust is dangerous in a home with a pregnant woman. The Bhutan formulary also says women should not handle broken tablets.${r(43)}</li>
<li><b>PSA:</b> 1 mg lowered it by 40% at ages 40–49 and 50% at ages 50–60.${r(7)} Double the result after 3–6 months of use, and check any confirmed rise even if it is in the normal range.${r(5, 8)} Write the drug on the request form.</li>
<li>Benefit is lost within 12 months of stopping.${r(5)}</li></ul>`)}
<h3>Spironolactone in women</h3>
<ul>
<li>Use reliable contraception. Do a pregnancy test first if there is doubt. See ${P("contraception-adult", "contraception")}. The combined pill is listed at all levels in Bhutan.${r(11)}</li>
<li>Potassium and creatinine before, at 1 week, and after each rise.${r(21)}</li>
<li>Do not use with high potassium, Addison disease or eplerenone. Take great care with ACE inhibitors, ARBs, potassium salts, anti-inflammatory painkillers and kidney disease.${r(21)}</li>
<li>In one study high potassium came in 2 of 12 women aged 46–65, and 1 of 112 younger women.${r(44)}</li>
<li>In 100 women, minoxidil 0.25 mg with spironolactone 25 mg lowered the Sinclair grade by 0.85 at 6 months and 1.3 at 12 months. There was no comparison group.${r(29)}</li>
<li>Not for men: it can enlarge the breasts.</li></ul>
<h3>Finasteride in women</h3>
<p>1 mg did not work in a one-year placebo trial of 137 women after menopause.${r(45)} Higher doses have only weak, uncontrolled support. It is banned in any woman who could become pregnant.${r(5)} Leave this to a specialist.</p>
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["Teenagers", "It can begin early: mean age at onset was 12.9 years in 203 young patients, and 24% were obese" + r(46) + ". Family history is common: 72% in a Korean series" + r(47) + ". Look for polycystic ovaries, early puberty and steroid use. In one series of 23, 3 had high male hormones" + r(48)],
["Treatment under 18", "Scalp minoxidil labels say not under 18" + r(3, 4) + ". Specialists do use it off-label. An expert group agreed on tablet doses for ages 12–17 but not under 12" + r(49) + "; the numbers could not be read, so none is given here. No finasteride for children" + r(5)],
["Planning pregnancy or pregnant", "Stop minoxidil and spironolactone. Never finasteride or dutasteride. Much hair falls 2–5 months after birth and this is usually normal"],
["Breastfeeding", "Avoid minoxidil in both forms" + r(3, 35)],
["Man whose partner is or may be pregnant", "He keeps finasteride tablets whole and away from her. Ask a doctor about semen if he takes dutasteride"],
["Man trying for a baby", "If semen tests are poor, discuss stopping finasteride with a specialist"],
["Men over 40", "PSA before finasteride, then doubled values" + r(2, 7)],
["Older or on heart drugs", "Scalp minoxidil only, after asking about heart disease"],])}
${box("amber", "Small children in the house", `<p>Swallowed minoxidil is an emergency. Lock it away. If swallowed, go to hospital at once.${r(3, 4)} The foam and alcohol solution catch fire easily: no smoking until dry.${r(3, 4)}</p>`)}
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>Worked case: a young teacher who wants tablets from the internet</h3>
<p>A man of 29 has deeper temples over 4 years. His father was bald at 40. The scalp is healthy. Pull test: 1 hair. He has bought a strip of 5 mg finasteride and plans to cut it. His wife is 8 weeks pregnant. He had a serious depression at 24.</p>
<ul>
<li><b>Diagnosis?</b> Pattern hair loss, about Norwood 3. No blood test is needed.</li>
<li><b>Two reasons not to start finasteride?</b> Past serious depression, and a pregnant wife in a home where tablets will be cut.</li>
<li><b>Plan:</b> minoxidil 5% foam, half a capful twice a day on a dry scalp. Wash hands. Do not let it rub onto his wife.</li>
<li><b>What to expect:</b> some extra shedding early, first gain after 2–4 months, judge at 6 months with photographs.</li>
<li><b>The strip:</b> hand it back to the pharmacy.</li>
<li><b>At 6 months:</b> loss has stopped and the temples look the same. This is a success. He goes on.</li></ul>
<h3>Short scenarios</h3>
${tbl(["Story", "Thinking", "Action"], [
["Woman, 26, wide parting, periods every 3 months, chin hair", "Polycystic ovaries likely", "Testosterone, DHEAS, pregnancy test, glucose. Contraception before spironolactone"],
["Man, 58, on finasteride 5 mg, PSA 3.0 this year, 1.6 last year", "True value about 6.0 and it has risen", "Repeat, then see " + P("prostate-cancer-adult", "prostate cancer")],
["Woman, 45, minoxidil 1.25 mg tablets for 5 weeks, ankle swelling, 3 kg gain, breathless", "Fluid, perhaps round the heart", "Stop. Examine, ECG, heart ultrasound. See " + P("pericardial-effusion", "pericardial effusion")],
["Girl, 15, thinning on top, overweight, acne", "Early pattern loss with hormone signs", "Hormone tests, weight support, dermatologist"],
["Man, 33, smooth round patch", "Not pattern loss", "Think of alopecia areata"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
<ul>
<li>The loss goes on slowly for life. Nobody can say exactly how far.</li>
<li>Treatment holds the hair only while it is used. Gain from minoxidil is lost after stopping.${r(3, 4)}</li>
<li>Sunburn on a bare scalp. Advise a hat.</li>
<li>Low mood, avoiding people, and heavy spending on false cures. Hours at the mirror over slight thinning may mean body dysmorphic disorder.</li>
<li>Harm from treatment: see the red boxes.</li></ul>
${tbl(["Treatment", "Chance of stopping due to side effects"], [
["Low-dose minoxidil tablets", "1.7%" + r(40)],
["Spironolactone", "3.2% in pooled studies" + r(37)],
["Finasteride 1 mg", "Any sexual effect 3.8%, placebo 2.1%" + r(5)]])}
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["Time", "What to do"], [
["Start", "Photographs, mood question, pregnancy plans, blood pressure, pulse and weight"],
["1 week", "Potassium and creatinine if on spironolactone" + r(21)],
["1–3 months", "Side effects, above all swelling with minoxidil tablets, and mood with finasteride. Encourage: early shedding is not failure"],
["6 months", "Same photographs. Decide: go on, add or stop"],
["12 months", "Stop a drug that gave no benefit. Yearly review after that"]])}
<h3>Words that help</h3>
<ul>
<li>"This is common and not a sign of a disease inside."</li>
<li>"If you stop, you lose the gain within months."</li>
<li>"No treatment is a good choice too."</li>
<li>"If your mood falls or you think of harming yourself, stop the tablet and come the same day."</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("May this man take finasteride 1 mg?", [
F.d("Current or past serious depression or self-harm?"), F.a,
F.b([["Yes", F.e("Avoid. Use scalp minoxidil")], ["No", F.d("Accepts the risk of sexual and mood effects?")]]), F.a,
F.b([["No", F.s("Scalp minoxidil")], ["Yes", F.d("Over 40?")]]), F.a,
F.b([["Yes", F.s("PSA first, and double later results")], ["No", F.s("Start")]]), F.a,
F.ok("Whole tablets only. Review mood at 1–3 months, hair at 6–12 months")])}
${F.chart("Woman with thinning on top", [
F.d("Irregular periods, acne, body hair or voice change?"), F.a,
F.b([["Yes", F.s("Testosterone, DHEAS, glucose")], ["No", F.s("Ferritin and TSH only if the story suggests it")]]), F.a,
F.s("Scalp minoxidil for 6 months, if not pregnant or breastfeeding"), F.a,
F.d("Not enough, and sure contraception?"), F.a,
F.b([["Yes", F.s("Spironolactone 25 mg; potassium at 1 week")], ["No contraception", F.e("No spironolactone")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul>
<li>Compare the top with the back. Thin on top and thick at the back is pattern loss.</li>
<li>Holding steady for a year is success.</li></ul>
${tbl(["Mistake", "Why it harms", "Do this"], [
["Finasteride without asking about mood", "Risk of suicide missed", "Ask, record, review"],
["Finasteride or spironolactone in a woman without contraception", "Harm to a male baby", "Contraception first"],
["Reading PSA at face value", "Prostate cancer missed", "Double it and watch for a rise"],
["Minoxidil tablets in heart failure", "Fluid and heart strain", "Never"],
["Capsules from an unchecked mixer", "Large overdose", "Factory tablets"],
["Judging at 6 weeks", "Good treatment stopped", "Wait 6 months"],
["Missing a scarring disease", "Permanent loss", "Look for bare shiny skin and refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which hormone shrinks the hair root?", "DHT, made from testosterone by 5-alpha-reductase.")}
${qa("Student", "How does the pattern differ in men and women?", "Men: temples and crown. Women: the top thins with a wider parting, and the front line stays.")}
${qa("Student", "Which scales are used?", "Norwood–Hamilton for men. Ludwig or Sinclair for women.")}
${qa("Intern/MO", "When does a woman need hormone tests?", "With irregular periods, marked acne, new body hair, a deeper voice or other signs of high male hormones.")}
${qa("Intern/MO", "A man on finasteride for a year has a PSA of 2.5. What is the corrected value?", "About 5.0, because the drug halves it. Compare with earlier values; any confirmed rise needs a check.")}
${qa("Intern/MO", "What do you ask before finasteride?", "Depression and self-harm, sexual function, plans for children, pregnant women at home, and prostate history.")}
${qa("Specialist", "Is 5 mg minoxidil by mouth better than 5% solution in men?", "Not in the 24-week trial. Tablets cause more body hair and can hold fluid.")}
${qa("Specialist", "Name five reasons not to give minoxidil tablets.", "Past pericardial effusion or pericarditis, heart failure, phaeochromocytoma, pulmonary hypertension with mitral stenosis, and pregnancy or breastfeeding.")}
${qa("Viva", "A pregnant nurse crushed a finasteride tablet with bare hands. What do you do?", "Wash with soap and water at once, record it, and arrange obstetric advice. Explain that the worry is the genital growth of a male baby.")}
${qa("Viva", "What is the evidence for platelet injections?", "Pooled trials show more hairs per area but not thicker hairs. Methods differ and there is no standard plan. Use it only as an add-on.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD (Merck) Manual, professional version: Alopecia; androgenetic alopecia (read Jan 2027).</li>
<li id="ref-2">Mysore V, et al. Expert consensus on the management of androgenetic alopecia in India. Int J Trichology 2019;11:101–106 (PMC6580804).</li>
<li id="ref-3">US Food and Drug Administration. Label: minoxidil topical foam 5% for men (read Dec 2026).</li>
<li id="ref-4">US Food and Drug Administration. Labels: minoxidil 5% foam for women, and 2% solution for women (read Jan 2027).</li>
<li id="ref-5">US Food and Drug Administration. Prescribing information: finasteride 1 mg.</li>
<li id="ref-6">European Medicines Agency. Measures to minimise risk of suicidal thoughts with finasteride and dutasteride medicines. May 2025. <a href="https://www.ema.europa.eu/en/news/measures-minimise-risk-suicidal-thoughts-finasteride-dutasteride-medicines" target="_blank" rel="noopener">link</a></li>
<li id="ref-7">D'Amico AV, Roehrborn CG. Effect of 1 mg/day finasteride on serum prostate-specific antigen. Lancet Oncol 2007;8:21–25. <a href="https://doi.org/10.1016/s1470-2045(06)70981-0" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">US Food and Drug Administration. Prescribing information: dutasteride 0.5 mg; finasteride 5 mg.</li>
<li id="ref-9">DermNet. Female pattern hair loss (read Jan 2027). <a href="https://dermnetnz.org/topics/female-pattern-hair-loss" target="_blank" rel="noopener">link</a></li>
<li id="ref-10">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: skin chapter.</li>
<li id="ref-11">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-12">Wang TL, et al. Prevalence of androgenetic alopecia in China: six cities. Br J Dermatol 2010;162:843–7. <a href="https://doi.org/10.1111/j.1365-2133.2010.09640.x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Ramos PM, Miot HA. Female pattern hair loss: a clinical and pathophysiological review. An Bras Dermatol 2015;90:529–543. <a href="https://doi.org/10.1590/abd1806-4841.20153370" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Su LH, Chen TH. Androgenetic alopecia, smoking and prevalence among Asian men. Arch Dermatol 2007;143:1401–6. <a href="https://doi.org/10.1001/archderm.143.11.1401" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Qiu Y, et al. Metabolic syndrome and androgenetic alopecia: systematic review and meta-analysis. Acta Derm Venereol 2022;102:adv00645. <a href="https://doi.org/10.2340/actadv.v101.1012" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Penha MA, et al. Oral minoxidil vs topical minoxidil for male androgenetic alopecia. JAMA Dermatol 2024;160:600–5. <a href="https://doi.org/10.1001/jamadermatol.2024.0284" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Sobral MVS, et al. Oral minoxidil versus topical solution: meta-analysis. Int J Dermatol 2025;64:479–484. <a href="https://doi.org/10.1111/ijd.17524" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Chaudhry MAE, et al. Low-dose oral versus topical minoxidil: double-dummy trial. J Cosmet Dermatol 2026;25:e71198. <a href="https://doi.org/10.1111/jocd.71198" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Arca E, et al. Oral finasteride and 5% topical minoxidil in men: open randomized study. Dermatology 2004;209:117–125. <a href="https://doi.org/10.1159/000079595" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Nguyen DD, et al. Suicidality and psychological adverse events in patients treated with finasteride. JAMA Dermatol 2021;157:35–42. <a href="https://doi.org/10.1001/jamadermatol.2020.3385" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">US Food and Drug Administration. Prescribing information: spironolactone tablets.</li>
<li id="ref-22">Plovanich M, et al. Low usefulness of potassium monitoring among healthy young women taking spironolactone for acne. JAMA Dermatol 2015;151:941–4. <a href="https://doi.org/10.1001/jamadermatol.2015.34" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Anitua E, et al. Platelet-rich plasma in the management of alopecia: meta-analysis. Dermatol Ther (Heidelb) 2025;15:3213–52. <a href="https://doi.org/10.1007/s13555-025-01542-8" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Olsen EA, et al. Iron deficiency in female pattern hair loss, chronic telogen effluvium, and control groups. J Am Acad Dermatol 2010;63:991–9. <a href="https://doi.org/10.1016/j.jaad.2009.12.006" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">McDonald KA, et al. Hair pull test: evidence-based update and revision of guidelines. J Am Acad Dermatol 2017;76:472–7. <a href="https://doi.org/10.1016/j.jaad.2016.10.002" target="_blank" rel="noopener">doi</a></li>
<li id="ref-26">Tognetti L, et al. Syphilitic alopecia: uncommon trichoscopic findings. Dermatol Pract Concept 2017;7:55–59. <a href="https://doi.org/10.5826/dpc.0703a12" target="_blank" rel="noopener">doi</a></li>
<li id="ref-27">MSD (Merck) Manual, professional version: Iron deficiency anemia (read Jan 2027).</li>
<li id="ref-28">Grover C, Khurana A. Telogen effluvium. Indian J Dermatol Venereol Leprol 2013;79:591–603. <a href="https://doi.org/10.4103/0378-6323.116731" target="_blank" rel="noopener">doi</a></li>
<li id="ref-29">Sinclair RD. Female pattern hair loss: low-dose oral minoxidil and spironolactone. Int J Dermatol 2018;57:104–9. <a href="https://doi.org/10.1111/ijd.13838" target="_blank" rel="noopener">doi</a></li>
<li id="ref-30">Kaufman KD, et al. Finasteride in the treatment of men with androgenetic alopecia. J Am Acad Dermatol 1998;39:578–589. <a href="https://doi.org/10.1016/s0190-9622(98)70007-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-31">Salanitri S, et al. Surgical complications in hair transplantation: 533 procedures. Aesthet Surg J 2009;29:72–76. <a href="https://doi.org/10.1016/j.asj.2008.11.005" target="_blank" rel="noopener">doi</a></li>
<li id="ref-32">Patel DP, et al. A review of the use of biotin for hair loss. Skin Appendage Disord 2017;3:166–9. <a href="https://doi.org/10.1159/000462981" target="_blank" rel="noopener">doi</a></li>
<li id="ref-33">US Food and Drug Administration. Alert on compounded topical finasteride products. April 2025.</li>
<li id="ref-34">Jimenez-Cauhe J, et al. Safety of low-dose oral minoxidil: review. J Clin Med 2025;14:1805. <a href="https://doi.org/10.3390/jcm14061805" target="_blank" rel="noopener">doi</a></li>
<li id="ref-35">Liu X, et al. Evidence and clinical implications of low-dose oral minoxidil for pattern hair loss. Front Med 2026;13:2039650. <a href="https://doi.org/10.3389/fmed.2026.2039650" target="_blank" rel="noopener">doi</a></li>
<li id="ref-36">Gubelin Harcha W, et al. Dutasteride versus placebo and finasteride in men. J Am Acad Dermatol 2014;70:489–498. <a href="https://doi.org/10.1016/j.jaad.2013.10.049" target="_blank" rel="noopener">doi</a></li>
<li id="ref-37">Wang C, et al. Oral and topical spironolactone in androgenetic alopecia: systematic review. Clin Cosmet Investig Dermatol 2023;16:603–612. <a href="https://doi.org/10.2147/ccid.s398950" target="_blank" rel="noopener">doi</a></li>
<li id="ref-38">US Food and Drug Administration. Prescribing information: minoxidil tablets.</li>
<li id="ref-39">Jimenez-Cauhe J, et al. Low-dose oral minoxidil in patients with hypertension and arrhythmia: 264 patients. Actas Dermosifiliogr 2024;115:28–35. <a href="https://doi.org/10.1016/j.ad.2023.07.019" target="_blank" rel="noopener">doi</a></li>
<li id="ref-40">Vañó-Galván S, et al. Safety of low-dose oral minoxidil for hair loss: 1404 patients. J Am Acad Dermatol 2021;84:1644–51. <a href="https://doi.org/10.1016/j.jaad.2021.02.054" target="_blank" rel="noopener">doi</a></li>
<li id="ref-41">Dlova NC, et al. Pericardial, pleural effusion and anasarca with low-dose oral minoxidil. JAAD Case Rep 2022;28:94–96. <a href="https://doi.org/10.1016/j.jdcr.2022.07.044" target="_blank" rel="noopener">doi</a></li>
<li id="ref-42">Lee S, et al. Adverse sexual effects of finasteride or dutasteride: meta-analysis. Acta Derm Venereol 2019;99:12–17. <a href="https://doi.org/10.2340/00015555-3035" target="_blank" rel="noopener">doi</a></li>
<li id="ref-43">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: finasteride, spironolactone.</li>
<li id="ref-44">Thiede RM, et al. Hyperkalemia in women with acne exposed to oral spironolactone. Int J Womens Dermatol 2019;5:155–7. <a href="https://doi.org/10.1016/j.ijwd.2019.04.024" target="_blank" rel="noopener">doi</a></li>
<li id="ref-45">Price VH, et al. Lack of efficacy of finasteride in postmenopausal women. J Am Acad Dermatol 2000;43:768–776. <a href="https://doi.org/10.1067/mjd.2000.107953" target="_blank" rel="noopener">doi</a></li>
<li id="ref-46">Lee TS, et al. 203 patients with pediatric androgenetic alopecia. J Am Acad Dermatol 2025;92:1269–76. <a href="https://doi.org/10.1016/j.jaad.2025.02.002" target="_blank" rel="noopener">doi</a></li>
<li id="ref-47">Kim BJ, et al. Androgenetic alopecia in adolescents: 43 cases. J Dermatol 2006;33:696–9. <a href="https://doi.org/10.1111/j.1346-8138.2006.00161.x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-48">Özcan D. Pediatric androgenetic alopecia: 23 patients. An Bras Dermatol 2022;97:166–172. <a href="https://doi.org/10.1016/j.abd.2021.06.006" target="_blank" rel="noopener">doi</a></li>
<li id="ref-49">Akiska YM, et al. Low-dose oral minoxidil initiation: international modified Delphi consensus. JAMA Dermatol 2025;161:87–95. <a href="https://doi.org/10.1001/jamadermatol.2024.4593" target="_blank" rel="noopener">doi</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Item", "Status", "Note"], [
["Needed parts read", "<span class='pass'>Yes</span>", "1–6, 8–11, 13, 21, 27, 28, 33–35, 37, 38, 43. Web pages and labels were read by section"],
["Read as an abstract or summary only", "<span class='flag'>Abstract</span>", "7, 12, 14–20, 22–26, 29–32, 36, 39–42, 44–49"],
["Doses", "<span class='pass'>Checked</span>", "Scalp minoxidil, finasteride: Merck and US label. Minoxidil tablets: two reviews, one quoting the 2025 expert consensus. All tablet use is off-label"],
["One main source", "<span class='flag'>Caution</span>", "Stopping the pill for 2 months before hormone tests. The Indian panel's meetings had drug company support" + r(2)],
["Practical advice without a trial", "<span class='flag'>Gap</span>", "Avoiding finasteride after serious depression, repeat photographs, follow-up dates, handling advice at home"],
["Not confirmed", "<span class='flag'>Gap</span>", "Teenage dose of minoxidil tablets, time to a transplant result, local service and price"],
["Calculator", "<span class='pass'>Tested</span>", "agahaircalc"]], "qc")}
` }
]
});
})();
