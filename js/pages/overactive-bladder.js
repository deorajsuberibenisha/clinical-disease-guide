/* Overactive bladder — adults, with children in brief */
registerPage({
id: "overactive-bladder",
title: "Overactive Bladder",
subtitle: "Sudden strong urge, often with many trips by day and night: rule out other causes, train first",
age: "Adults, children in brief", specs: ["uro", "medicine", "obg", "rehab", "paeds"],
keywords: ["overactive bladder", "OAB", "urgency", "urge incontinence", "urgency incontinence", "frequent urination", "detrusor overactivity", "bladder training", "bladder diary", "oxybutynin", "mirabegron", "solifenacin", "tolterodine", "trospium", "botox bladder", "post-void residual", "tibial nerve stimulation", "sacral nerve stimulation"],
related: ["urinary-incontinence-adult","stress-urinary-incontinence","nocturia-approach","anticholinergic-burden","uti-adult","bph-adult","neurogenic-bladder","bladder-cancer","genitourinary-syndrome-menopause","bladder-bowel-dysfunction","enuresis-child","polyuria-thirst"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Overactive bladder is a sudden strong need to pass urine that is hard to put off. It is a diagnosis made after infection and other disease are excluded. It is not dangerous by itself, but it harms sleep, work and confidence. Training the bladder is the first treatment. Medicines help modestly and need care in older people.</p>
<div class="glance">
<div><h4>Main symptom</h4><p>Urgency. Frequency, night trips and leaking are common but not enough alone.${r(1)}</p></div>
<div><h4>Everyone</h4><p>History, examination and urine test. Add glucose and a 3-day bladder diary.${r(1, 2)}</p></div>
<div><h4>Scan after passing urine</h4><p>Before medicines in men, older people, and anyone with weak flow, a neurological disease or past retention.</p></div>
<div><h4>Refer first</h4><p>Blood in urine, pain, full bladder that will not empty, new leg weakness, or repeated infection.${r(1, 2)}</p></div>
<div><h4>First treatment</h4><p>Bladder training, pelvic floor exercises, less caffeine, treat constipation.${r(1, 2)}</p></div>
<div><h4>Medicine in Bhutan's list</h4><p>Oxybutynin 2.5 mg tablet.${r(8)} Adult 5 mg two or three times a day; older person, start 2.5 mg twice a day.${r(9)}</p></div>
<div><h4>Mirabegron</h4><p>Check blood pressure. Do not give at 180 systolic or more, or 110 diastolic or more.${r(12)}</p></div>
<div><h4>Review</h4><p>At 4–8 weeks. Stop what does not help.${r(1)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on overactive bladder. The 2025 medicines list has oxybutynin 2.5 mg tablets for national and regional hospitals, and for district hospitals that have a paediatrician. Mirabegron, solifenacin, tolterodine, trospium and botulinum toxin were not found in the list.${r(8)} Training needs no drug and can start at any health centre. No document was found on nerve stimulation or bladder injections in Bhutan. Ask urology at the referral hospital. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>The International Continence Society describes it as urgency, usually with frequency and night trips, with or without leaking, when there is no infection or other clear disease.${r(1)}</p>
${tbl(["Word", "Meaning"], [
["Urgency", "A sudden strong desire to pass urine that is hard to delay. Different from a normal full bladder"],
["Frequency", "Up to seven daytime trips is the traditional normal, but sleep and drinking change this" + r(1)],
["Nocturia", "Waking to pass urine. Often has another cause; see <a href=\"#/d/nocturia-approach\">night urine</a>"],
["Urgency incontinence", "Leak that comes with urgency (\"wet\" type). Without a leak it is the \"dry\" type"],
["Stress incontinence", "Leak with cough, laugh or lifting. See <a href=\"#/d/stress-urinary-incontinence\">that page</a>"],
["Mixed incontinence", "Both. Treat the more troublesome part first"],
["Detrusor overactivity", "A finding on a pressure test. Not the same as the symptom diagnosis"],
["Neurogenic bladder", "Caused by nerve disease. Different safety rules; see <a href=\"#/d/neurogenic-bladder\">that page</a>"]])}
<h3>How common</h3>
<ul><li>About 11.8% of adults in a large survey in Europe and Canada: 10.8% of men and 12.8% of women.${r(2)} A Cochrane review gives about 16%.${r(5)} No Bhutan figure was found.</li>
<li>Many people hide it. Ask, "Do you have to rush to the toilet?"</li>
<li>It is linked with constipation, pelvic organ prolapse, menopause changes, large prostate, obesity, sleep apnoea and diabetes.${r(1, 2)}</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>The bladder should fill quietly. In this condition it sends strong signals too early, or its muscle squeezes before the person is ready. Several causes can act together.</p>
${F.chart("From filling to leak", [
F.s("Bladder fills"), F.a,
F.s("Early or strong signals from the lining, muscle, nerves or brain"), F.a,
F.e("Urgency"), F.a,
F.b([["Holds", F.s("Many small trips; the bladder learns to empty early")], ["Cannot hold", F.e("Leak on the way")]]), F.a,
F.ok("Training spaces the trips and calms the urge")])}
<ul><li><b>Antimuscarinic drugs</b> block acetylcholine at the bladder. The same block dries the mouth, slows the bowel, blurs vision and can affect the brain.</li>
<li><b>Mirabegron</b> acts on beta-3 receptors and relaxes the bladder while it fills. It can raise blood pressure a little.${r(12)}</li>
<li><b>Botulinum toxin</b> weakens the bladder muscle for months, so the bladder may not empty.</li></ul>
<p>Symptoms may come and go over years. Most people who start a tablet stop it within three months, mostly because it does not help enough, causes side effects or costs too much.${r(2)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "Different views", "What this page does, and why"], [
["Must training fail before tablets?", "European guideline: tablets after conservative care. American guideline: no fixed ladder; offer choices together" + r(1, 2), "Training first, because it is safe and needs no supply. Offer a tablet early if symptoms are severe"],
["Do antimuscarinics cause dementia?", "Pooled studies found a 20% higher rate" + r(1) + ". A 2026 study of 16,249 women also found a link" + r(7) + ". A 2026 study of 830,393 adults found no lower rate with mirabegron-type drugs" + r(6), "Cause is not proved either way. Avoid long-term use in people with memory problems and keep the total load low. Confusion can appear early, whatever the long-term answer"],
["Which drug first?", "European guideline: no drug is clearly better. American: mirabegron type usually preferred when memory is a worry" + r(1, 2), "Oxybutynin is the listed drug here. In frail older women avoid the fast-release tablet when there is a choice, as the <a href=\"#/d/urinary-incontinence-adult\">incontinence page</a> says"],
["How much leftover urine is too much?", "European, men: over 150 mL, avoid antimuscarinics. American: drug effects above 200 mL not known. Bladder toxin label: over 200 mL, do not inject unless the person uses a catheter" + r(1, 3, 13), "Over 150 mL: find the cause and ask urology before any bladder-relaxing drug. This uses the stricter limit for all adults"],
["Is leftover urine testing needed for all?", "American: optional at the start. European: part of the check for voiding symptoms and before drugs in men" + r(1, 3), "Test all groups listed under investigations"],
["Nerve stimulation or tablet?", "American: nerve treatment can be offered without first trying tablets" + r(1), "Mostly a matter of supply. Discuss at referral"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
${tbl(["Ask", "Why"], [
["Is there a sudden need you cannot put off?", "Urgency is needed for the diagnosis"],
["How many trips by day and night? How much each time?", "Many small amounts suggest the bladder. Many large amounts suggest too much urine"],
["Leak with urge, cough, or all the time?", "Constant leaking suggests a fistula or overflow"],
["Weak flow, straining, feeling not empty?", "Blockage or weak bladder"],
["Burning, fever, blood, pain?", "Infection, stone or cancer"],
["Drinks: tea, coffee, butter tea, alcohol, total fluid", "A change may be enough"],
["Medicines", "Water tablets, gliflozin diabetes drugs, and drugs with anticholinergic effect" + r(1)],
["Bowels, births, surgery, radiotherapy, menopause", "Common linked causes"],
["Back pain, weak legs, numb saddle area, new bowel leak", "Spinal cord or nerve emergency"],
["What bothers you most?", "Sets the goal"]])}
<h3>Examine</h3>
<ul><li>Abdomen for a full bladder. Ankles for swelling. Blood pressure.</li>
<li>Legs, walking, reflexes and saddle feeling.</li>
<li>Women, with consent: prolapse, dryness, pelvic floor squeeze, leak on cough.</li>
<li>Men: prostate. Everyone: hard stool.</li>
<li>Older people: memory, hands, walking, and the path to the toilet.</li></ul>
${box("red", "Red flags", `<p><b>Same day:</b> cannot pass urine, painful full bladder, new leg weakness or saddle numbness (see <a href="#/d/cauda-equina-syndrome">cauda equina</a>), fever with loin pain.</p><p><b>Early referral:</b> blood in urine without infection, pelvic pain, repeated infection, sudden severe onset, pelvic mass, constant leak, past pelvic surgery or radiotherapy, or nerve disease.${r(1, 2)}</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points towards it", "Check"], [
["Urine infection", "Short history, burning, smell, fever", "Dipstick and culture; see <a href=\"#/d/uti-adult\">urine infection</a>"],
["Diabetes or too much drinking", "Large volumes, thirst, weight loss", "Glucose, diary; see <a href=\"#/d/polyuria-thirst\">polyuria</a>"],
["Retention with overflow", "Dribbling, weak flow, full bladder", "Scan after passing urine; see <a href=\"#/d/acute-urinary-retention\">retention</a>"],
["Prostate enlargement", "Man, weak slow flow", "Symptom score, prostate, scan; see <a href=\"#/d/bph-adult\">prostate</a>"],
["Bladder cancer", "Blood, smoking, age, symptoms not settling", "Urology, cystoscopy; see <a href=\"#/d/bladder-cancer\">bladder cancer</a>"],
["Bladder stone", "Pain at the end of urine, stop-start flow", "Ultrasound, X-ray; see <a href=\"#/d/bladder-stones\">bladder stones</a>"],
["Bladder pain syndrome", "Pain on filling, eased by emptying", "See <a href=\"#/d/interstitial-cystitis\">that page</a>"],
["Menopause changes", "Dryness, soreness, pain with sex", "Examination; see <a href=\"#/d/genitourinary-syndrome-menopause\">that page</a>"],
["Prolapse", "Bulge, dragging", "Pelvic examination"],
["Genitourinary tuberculosis", "Small painful bladder, pus cells without ordinary growth", "Urine TB tests; see <a href=\"#/d/genitourinary-tuberculosis\">that page</a>"],
["Nerve disease", "Parkinson's, stroke, cord disease, multiple sclerosis", "Neurological examination"],
["Heart failure, leg swelling, sleep apnoea", "Mainly night urine", "Night urine share in the diary"],
["Drug effect", "Started with a new medicine", "Medicine list"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Who", "What to do with it"], [
["Urine dipstick", "All", "Infection: treat and review. Blood without infection: investigate. Glucose: test blood"],
["Blood glucose", "New frequency, thirst, glucose in urine", "Treat diabetes first. Practical advice"],
["Bladder diary, at least 3 days", "All who can" + r(2), "Time, amount passed, drinks, leaks, urgency"],
["Ultrasound or quick scan after passing urine", "Men, older people, weak flow, diabetes with nerve damage, nerve disease, past retention, before botulinum toxin", "See limits below. Repeat if high, as one test can mislead"],
["Creatinine", "Before solifenacin, tolterodine, trospium or mirabegron; retention; known kidney disease", "Changes dose"],
["Pregnancy test", "If possible pregnancy", "Before medicine"],
["Bladder pressure test, cystoscopy, kidney scan", "Not routine" + r(1), "For red flags, unclear diagnosis or failed treatment"]])}
<h3>Leftover urine</h3>
${tbl(["Amount", "Meaning", "Action"], [
["Under 50 mL", "Normal; up to 100 mL is accepted over age 65" + r(18), "Go on"],
["100–150 mL", "Emptying may be weak" + r(18), "Look for constipation, prostate, drugs. If a drug is started, scan again soon"],
["Over 150 mL", "No antimuscarinic in men" + r(3), "This page extends the limit to women as a caution. Ask urology"],
["Over 200 mL", "Drug effect not studied well" + r(1), "No new bladder-relaxing drug. Check creatinine and kidneys"],
["Cannot pass urine", "Retention", "Catheter today"]])}
<h3>Reading the diary</h3>
<ul><li><b>Small amounts, strong urge:</b> fits overactive bladder.</li>
<li><b>Large amounts all day:</b> too much urine. Over 40 mL/kg in 24 hours is high, as on the <a href="#/d/nocturia-approach">night urine page</a>.</li>
<li><b>Large share at night:</b> over 20% in young adults or over 33% in people over 65 means too much night urine.${r(1)}</li></ul>
<p><b>Example:</b> a 70-year-old passes 1,500 mL in 24 hours and 675 mL of it during sleep and on first waking. 675 ÷ 1,500 = 45%. The kidneys make too much urine at night, so a bladder tablet alone will disappoint.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
<p>There is no blood test or scan for severity. Use the diary and how much life is limited.</p>
${tbl(["Level", "Picture", "Where"], [
["Mild", "Urgency, few leaks, daily life goes on", "Training at any health centre"],
["Moderate", "Leaks or poor sleep, avoids travel, worship or work", "Training plus medicine review at a hospital"],
["Severe", "Many leaks a day, skin damage, falls, isolation, or two treatments failed", "Urology or gynaecology"],
["Not simple", "Any red flag, leftover urine over 150 mL, nerve disease", "Refer before treatment"]])}
<div class="calc" data-calc="oabcalc"></div>
${tbl(["Place", "Can do"], [
["Primary health centre", "Dipstick, glucose, pregnancy test, diary, training, constipation care, medicine list"],
["District hospital", "The same, plus ultrasound after passing urine, creatinine, blood pressure, oxybutynin where supplied"],
["Regional or national referral hospital", "Urology or gynaecology, cystoscopy, pressure tests where present, other drugs or procedures if obtainable"]])}
` },

{ id: "manage", title: "Management", html: `
${tbl(["When", "Step", "Goal"], [
["Visit 1", "Exclude infection, diabetes, retention and red flags. Give the diary. Review medicines and drinks", "Right diagnosis"],
["Weeks 0–6 or longer", "Bladder training, pelvic floor exercises, bowel care", "Longer gaps, fewer leaks"],
["At 6 weeks, or sooner if severe", "Add one medicine if still troubled and safe", "A goal chosen by the patient"],
["4–8 weeks after starting" + r(1), "Check benefit, side effects, blood pressure and emptying", "Continue, change or stop"],
["After one or two failures", "Refer for nerve stimulation, botulinum toxin or other care", "Shared choice"]])}
<h3>A. Bladder training, step by step</h3>
<ol><li>Use the diary. Find the usual gap, for example 1 hour.</li>
<li>Go by the clock at that gap, not by the urge.</li>
<li>When urgency comes: stop, sit or stand still, squeeze the pelvic floor several times, breathe slowly, wait for the wave to fall, then walk.</li>
<li>Add about 30 minutes every 3 days if managed, as on the <a href="#/d/urinary-incontinence-adult">incontinence page</a>. Smaller steps are fine.</li>
<li>Aim for 3–4 hours by day, if comfortable. This target is practical advice.</li>
<li>Continue for at least 6 weeks before judging.</li></ol>
<p>A Cochrane review of 15 trials (2,007 people) looked at training. In the 4 studies (258 people) that compared it with antimuscarinics, 1.37 times as many were cured or better early on; the certainty is low. Side effects looked fewer, but that evidence is very uncertain.${r(4)}</p>
<h3>B. Pelvic floor exercises</h3>
<p>At least 8 squeezes, 3 times a day, for at least 3 months. Teach by examination or by feeling the lift, and check that the person is not pushing down. Details: <a href="#/d/stress-urinary-incontinence">stress incontinence</a>.</p>
<h3>C. Daily habits</h3>
<ul><li>Drink about 1.5–2 litres a day unless the heart, kidney or stone disease needs another plan. Do not stop drinking.</li>
<li>In one trial, people with overactive bladder who cut fluid by 25% had fewer symptoms, but leaking did not improve.${r(2)} Use this only when intake is high.</li>
<li>Cut tea, coffee, cola and alcohol, especially in the evening.</li>
<li>Treat constipation, lose excess weight, and treat sleep apnoea.${r(2)}</li>
<li>Raise swollen legs in the afternoon. Ask whether a water tablet can move to the morning or mid-afternoon.</li>
<li>Clear path, light and a commode at night. This prevents falls.</li>
<li>For people with poor memory: remind and take them to the toilet at set times.${r(2)}</li></ul>
<h3>D. Starting a medicine</h3>
${F.chart("Safe start", [
F.d("Infection, retention, red flag or leftover over 150 mL?"), F.a,
F.b([["Yes", F.e("Treat or refer first")], ["No", F.s("Check glaucoma, bowel, memory, other medicines")]]), F.a,
F.d("Antimuscarinic safe?"), F.a,
F.b([["Yes", F.ok("Low dose, one drug; review at 4–8 weeks")], ["No", F.s("Training, or mirabegron if obtainable and pressure below 180/110")]])])}
<h3>E. If tablets fail or cannot be used</h3>
${tbl(["Treatment", "How", "Benefits and limits"], [
["Tibial nerve stimulation", "Fine needle near the ankle, 30 minutes once a week for 12 weeks; then repeat sessions" + r(1), "Few harms. Needs many visits"],
["Sacral nerve stimulation", "Test wire, then a small implant", "Revision in about 30–40%" + r(2) + ". Specialist centre"],
["Botulinum toxin A", "100 units into the bladder wall through a cystoscope, 20 small injections" + r(13), "Lasts about 24 weeks" + r(2) + ". Infection, and sometimes a catheter for weeks"],
["Permanent catheter or major surgery", "Last choice" + r(1), "Infection, stones and damage"]])}
<p>In the ROSETTA trial, toxin (200 units, twice the dose in the table) and sacral stimulation gave similar control at two years. Urine infection was more common after toxin: 24% against 10%.${r(2)}</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>Medicines help, but modestly. Antimuscarinics reduced trips and urgency by a little under one episode a day compared with a dummy tablet. Dry mouth was 3.5 times as common, and retention also rose 3.5 times.${r(5)}</p>
${tbl(["Medicine", "Adult dose by mouth", "Maximum and changes", "In Bhutan's 2025 list?" + r(8)], [
["Oxybutynin, fast-release", "5 mg two or three times a day" + r(9, 10), "5 mg four times a day (20 mg a day). Older person: start 2.5 mg twice a day; no more than 5 mg twice a day" + r(9) + ". The label allows a start of 2.5 mg two or three times a day in the frail" + r(10), "Yes, 2.5 mg tablet"],
["Oxybutynin, slow-release", "5–10 mg once a day, raise by 5 mg at weekly steps" + r(11), "30 mg a day. Swallow whole" + r(11), "Not found"],
["Solifenacin", "5 mg once a day; 10 mg if needed" + r(2, 14), "Maximum 5 mg a day if creatinine clearance is under 30, moderate liver disease, or with strong CYP3A4 blockers. Not in severe liver disease" + r(14), "Not found"],
["Tolterodine, slow-release", "4 mg once a day; 2 mg if not tolerated" + r(2, 15), "2 mg if clearance is 10–30, mild or moderate liver disease, or with strong CYP3A4 blockers. Not under 10, and not in severe liver disease" + r(15), "Not found"],
["Trospium", "20 mg twice a day, 1 hour before food" + r(16), "20 mg once a day at bedtime if clearance is under 30. Age 75 or more: may reduce to once a day" + r(16), "Not found"],
["Mirabegron, slow-release", "25 mg once a day; 50 mg after 4–8 weeks if needed" + r(2, 12), "Maximum 25 mg if eGFR is 15–29 or moderate liver disease. Do not use under 15, on dialysis, or in severe liver disease" + r(12), "Not found"],
["Botulinum toxin A (Botox)", "100 units into the bladder, by a specialist" + r(13), "100 units a treatment. Brands are not equal unit for unit" + r(13), "Not found"]])}
<h3>Do not give an antimuscarinic when</h3>
<ul><li>the patient is in retention, has a blocked bladder outlet, or has a stomach or bowel that does not empty;${r(9, 10)}</li>
<li>there is narrow-angle <a href="#/d/glaucoma">glaucoma</a>. The label bars it when not controlled; the Bhutan formulary bars oxybutynin in glaucoma;${r(9, 10)}</li>
<li>there is myasthenia gravis, severe ulcerative colitis or toxic megacolon.${r(9)}</li></ul>
<p>Warn about dry mouth, constipation, blurred vision, sleepiness, confusion and overheating. Stop at once for confusion or retention. Avoid solifenacin in people with a long QT interval.${r(14)}</p>
<h3>The anticholinergic load in older people</h3>
<ul><li>Add up all drugs with this effect: amitriptyline, chlorphenamine, promethazine, hyoscine and others. A total score of 3 or more matters; see <a href="#/d/anticholinergic-burden">anticholinergic burden</a>.</li>
<li>Avoid an antimuscarinic together with a dementia drug such as donepezil. They work against each other, and the label warns of worse symptoms.${r(11)}</li>
<li>Oxybutynin may worsen thinking in people at risk. Trospium does not easily enter the brain.${r(2)}</li>
<li>Write a stop date. If there is no clear benefit by 4–8 weeks, stop.</li></ul>
<h3>Mirabegron and blood pressure</h3>
<ul><li>Measure before starting and during treatment.</li>
<li>Do not use at 180 systolic or more, or 110 diastolic or more.${r(12)} Treat the pressure first.</li>
<li>The average rise in patients was 0.5–1 mmHg; in healthy volunteers about 3.5/1.5 mmHg.${r(12)} One person may rise more.</li>
<li>Retention can happen with prostate blockage or with an antimuscarinic.${r(12)}</li>
<li>It raises levels of some drugs, such as metoprolol-type drugs handled by CYP2D6, and digoxin. Use the lowest digoxin dose and check levels.${r(12)}</li></ul>
<h3>Combination</h3>
<p>If solifenacin 5 mg is not enough, adding mirabegron is preferred to a higher solifenacin dose.${r(2)} Check emptying.</p>
<h3>Vaginal oestrogen</h3>
<p>Suggested for women with menopause changes and bladder symptoms.${r(2)} The Bhutan list shows conjugated oestrogen tablets; no vaginal product was found in the search.${r(8)} Tablets by mouth are not a treatment for overactive bladder.</p>
<h3>Worked doses</h3>
<ul><li><b>Woman of 52, healthy:</b> oxybutynin 5 mg twice a day = 2 tablets of 2.5 mg each time. Total 10 mg a day.</li>
<li><b>Frail man of 82, if nothing else is possible and leftover urine is 40 mL:</b> 2.5 mg twice a day = 5 mg a day. Family watches for confusion. Review in 2 weeks (practical advice).</li></ul>
` },

{ id: "populations", title: "Older people, men, women, children and other groups", html: `
<h3>Men with prostate enlargement</h3>
<ul><li>Measure leftover urine first. Start with ${dr("tamsulosin", "tamsulosin")} 0.4 mg once a day when the flow is poor.${r(9)} Warn about dizziness on standing and tell the eye surgeon before cataract surgery.</li>
<li>If urgency remains and leftover urine is under 150 mL, an antimuscarinic or mirabegron can be added.${r(3)} The Bhutan formulary bars oxybutynin when the bladder outlet is blocked, so ask urology first.${r(9)}</li>
<li>The app's <a href="#/d/bph-adult">prostate page</a> says to avoid anticholinergics in older men because of retention. That stays the safe rule without a scan. European guidance allows careful use when leftover urine is small and is checked again.${r(3)}</li>
<li>Retention is most likely in the first weeks. Tell him to return the same day if he cannot pass urine.</li></ul>
<h3>Children in brief</h3>
<ul><li>Urgency and holding postures such as squatting on the heel are common. Exclude infection, constipation, diabetes and spine disease.</li>
<li>Treat the bowel first. Then regular toilet times, good posture, normal drinks and a diary.${r(17)} See <a href="#/d/bladder-bowel-dysfunction">bladder and bowel problems</a> and <a href="#/d/enuresis-child">bedwetting</a>.</li></ul>
${tbl(["Child", "Oxybutynin fast-release", "Maximum"], [
["Under 5 years", "Not recommended on the label" + r(10), "Specialist only"],
["5–11 years", "2.5 mg twice a day to start" + r(9) + "; usual 5 mg twice a day" + r(10), "5 mg three times a day (15 mg a day)" + r(9, 10)],
["12 years and over", "5 mg two or three times a day" + r(9), "Label: 5 mg three times a day for children" + r(10) + ". Formulary allows four times a day from age 12" + r(9) + ". Use the lower limit"]])}
<p>The dose is by age, not weight. Watch for hot dry skin, constipation and behaviour change. Mirabegron use in children is off-label in Europe.${r(17)}</p>
${tbl(["Group", "What changes"], [
["Frail older person", "Training, toilet help, night light and bowel care first. Lowest drug dose only if the benefit is clear"],
["Dementia", "Prompted toilet visits. Avoid antimuscarinics"],
["Pregnancy", "Frequency is common. Test urine. Use training; medicines are usually avoided because good safety data were not found"],
["Breastfeeding", "Bhutan formulary: avoid oxybutynin" + r(9)],
["Parkinson's disease", "Bladder drugs can worsen confusion. Involve the specialist; see <a href=\"#/d/parkinsons-adult\">Parkinson's</a>"],
["High blood pressure", "Control first if mirabegron is planned; see <a href=\"#/d/severe-asymptomatic-hypertension\">very high pressure</a>"],
["Kidney or liver disease", "Dose limits in the table"],
["Diabetes", "Check glucose control, gliflozin use and emptying"]])}
` },

{ id: "scenarios", title: "Hard situations and a worked case", html: `
${tbl(["Situation", "What to do"], [
["Dipstick positive but symptoms present for a year", "Treat proven infection once, then look again. Do not give repeated antibiotics for urgency alone"],
["Dry mouth but good bladder control", "Lower the dose, sip water, or change to a slow-release drug if obtainable"],
["No better on oxybutynin", "Check tablets are taken, diary, caffeine, leftover urine and diagnosis. Change or stop"],
["Only night trips", "Look for too much night urine, swelling and sleep apnoea"],
["New confusion on a bladder tablet", "Stop it. Check for infection, retention and other causes"],
["Cannot empty after botulinum toxin", "Scan and use a clean catheter several times a day; call the specialist"],
["Traveller to a town with few toilets", "Plan stops, pad, fewer drinks for 2 hours before. Do not dehydrate"]])}
<h3>Worked case: a retired teacher who stopped going to the temple</h3>
<p>A 74-year-old woman rushes to the toilet 12 times a day and 3 times a night. She leaks on the way. She has had three courses of antibiotics. She takes amlodipine, amitriptyline for sleep, and chlorphenamine for itching. She drinks eight cups of tea. Her pressure is 186/96.</p>
<ol><li><b>Tests:</b> dipstick and glucose normal. Diary: 80–130 mL each time; night share 28%. Leftover urine 120 mL. Hard stool is felt.</li>
<li><b>What fits?</b> Small amounts with urgency suggest overactive bladder. Emptying is a little weak.</li>
<li><b>What is making it worse?</b> Two drugs with anticholinergic effect, constipation and tea.</li>
<li><b>Mirabegron now?</b> No. Systolic pressure is above 180.</li>
<li><b>Oxybutynin now?</b> No. It would add a third anticholinergic drug.</li>
<li><b>Plan:</b> slowly stop amitriptyline, change chlorphenamine, treat the bowel, fewer cups of tea, train from 1 hour, treat the pressure.</li>
<li><b>At 8 weeks:</b> 7 trips by day, one at night, leak once a week, leftover urine 45 mL, pressure 146/82. She is back at the temple and needs no bladder tablet.</li></ol>
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Problem", "Why", "Prevent or treat"], [
["Falls and broken bones", "Rushing at night", "Light, clear path, commode, treat night urine"],
["Skin damage", "Wet pads", "Change often, barrier cream, treat fungus"],
["Poor sleep, low mood, isolation", "Fear of leaking", "Ask, explain, treat"],
["Retention", "Antimuscarinic, mirabegron or toxin", "Scan first and again; return if unable to pass urine"],
["Confusion", "Anticholinergic effect", "Lowest load; stop the drug"],
["Constipation", "Drug and low fluid", "Fibre, fluid, laxative"],
["Urine infection", "Toxin, catheters, poor emptying", "Test only when symptoms suggest it"],
["Missed cancer, stone or TB", "Label given too early", "Look again when blood, pain or failure appears"]])}
<p>Most people improve, but few become fully free of symptoms with one treatment. In a comparison of botulinum toxin with tablets, symptoms cleared completely in 27% and 13%.${r(1)} Be honest: the goal is better control.</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["When", "Check"], [
["2 weeks after a new drug in frail people, or with weak flow", "Emptying, confusion, bowel. Practical timing"],
["4–8 weeks", "Goal, diary, side effects, blood pressure; change or stop" + r(1)],
["About 2 weeks after botulinum toxin", "Leftover urine, and as needed up to 12 weeks" + r(13)],
["Every 6–12 months", "Still needed? Anticholinergic load, memory, weight, bowel. Practical timing"],
["Any time", "Blood in urine, pain, fever or no urine"]])}
<h3>Words for the patient</h3>
<ul><li>"Your bladder has learned to shout too early. We can teach it to wait."</li>
<li>"When the urge comes, stop and squeeze. Do not run."</li>
<li>"Drinking less than your body needs makes strong urine and can irritate the bladder."</li>
<li>"It is common. It is not a punishment and not simply old age."</li>
<li>"If you cannot pass urine, come today."</li></ul>
` },

{ id: "images", title: "Images and what they show", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Sudden urge and many trips", [
F.s("History, examination, dipstick, glucose, 3-day diary"), F.a,
F.d("Red flag?"), F.a,
F.b([["Yes", F.e("Same-day or early referral")], ["No", F.d("Infection or diabetes?")]]), F.a,
F.b([["Yes", F.s("Treat, then look again")], ["No", F.d("Volumes in diary?")]]), F.a,
F.b([["Large", F.s("Too much urine: drinks, glucose, heart, sleep")], ["Small with urgency", F.ok("Overactive bladder: train for 6 weeks")]]), F.a,
F.d("Still troubled?"), F.a,
F.b([["No", F.ok("Keep habits")], ["Yes", F.s("Scan after passing urine; one safe medicine; review at 4–8 weeks")]]), F.a,
F.s("Not enough: change once, then refer")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>No urgency, no overactive bladder.</b> Look for another cause.</li>
<li>The diary is the cheapest and best test.</li>
<li>Constipation treatment is bladder treatment.</li>
<li>Check the whole medicine list before adding a tablet.</li>
<li>Write the patient's own goal, such as "sit through a prayer".</li></ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Repeated antibiotics without culture", "Resistance, no relief", "Culture, then think again"],
["Antimuscarinic for a man with a full bladder", "Retention", "Scan first"],
["Calling blood in urine \"overactive bladder\"", "Missed cancer", "Investigate"],
["Oxybutynin 5 mg three times a day in a frail person of 85", "Confusion and falls", "Training; 2.5 mg if needed"],
["Mirabegron without a pressure check", "Dangerous at 180/110", "Measure first and later"],
["Oxybutynin plus donepezil", "Opposite actions", "Choose another plan"],
["Telling the patient to stop drinking", "Strong urine, dizziness, stones", "Normal amount, better timing"],
["Never stopping a drug that does not help", "Harm without benefit", "Stop date at the start"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which symptom is needed for the diagnosis?", "Urgency: a sudden strong need to pass urine that is hard to put off.")}
${qa("Student", "Name three tests at the first visit.", "Urine dipstick, blood glucose and a bladder diary. Add a scan after passing urine in risk groups.")}
${qa("Student", "How do you tell a small overactive bladder from too much urine?", "The diary. Small amounts with urgency suggest the bladder. Large amounts suggest too much urine.")}
${qa("Intern/MO", "A healthy woman of 45 wants a tablet. What is the oxybutynin dose and ceiling?", "5 mg two or three times a day; maximum 5 mg four times a day, 20 mg in a day.")}
${qa("Intern/MO", "A man has urgency and 220 mL left after passing urine. What now?", "No bladder-relaxing drug. Look for blockage, drugs and constipation, check creatinine, and ask urology.")}
${qa("Intern/MO", "At what blood pressure is mirabegron not given?", "180 systolic or more, or 110 diastolic or more.")}
${qa("Intern/MO", "How long should bladder training be tried?", "At least 6 weeks.")}
${qa("Specialist", "What is the state of evidence on bladder drugs and dementia?", "Conflicting. Pooled observational studies show a link. A 2026 cohort of 830,393 adults did not show a lower rate with beta-3 drugs. Choice of drug for people already at risk may bias both.")}
${qa("Specialist", "Solifenacin 5 mg gives partial benefit. What does the European guideline prefer?", "Adding mirabegron rather than raising solifenacin.")}
${qa("Specialist", "What must be checked before botulinum toxin into the bladder?", "No infection, leftover urine 200 mL or less unless the patient already uses a catheter, willingness to use one, and blood-thinning drugs.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">American Urological Association and SUFU. The diagnosis and treatment of idiopathic overactive bladder, 2024. <a href="https://www.auanet.org/guidelines-and-quality/guidelines/idiopathic-overactive-bladder" target="_blank" rel="noopener">AUA</a></li>
<li id="ref-2">European Association of Urology. Non-neurogenic female lower urinary tract symptoms, March 2026. <a href="https://uroweb.org/guidelines/non-neurogenic-female-luts" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">European Association of Urology. Non-neurogenic male lower urinary tract symptoms, 2026. <a href="https://uroweb.org/guidelines/management-of-non-neurogenic-male-luts" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-4">Funada S, Yoshioka T, Luo Y, et al. Bladder training for treating overactive bladder in adults. Cochrane Database Syst Rev 2023;10:CD013571. <a href="https://doi.org/10.1002/14651858.CD013571.pub2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Stoniute A, Madhuvrata P, Still M, et al. Oral anticholinergic drugs versus placebo or no treatment for overactive bladder. Cochrane Database Syst Rev 2023;5:CD003781. <a href="https://doi.org/10.1002/14651858.CD003781.pub3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Sheyn D, Rhodes S, Mohamed Z, et al. Drug therapies and incidence of dementia among adults with overactive bladder. JAMA Netw Open 2026;9:e2642026. <a href="https://doi.org/10.1001/jamanetworkopen.2026.42026" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Painter CE, Stram D, Velasco VS, et al. Antimuscarinic use and dementia incidence in women with overactive bladder. Urogynecology 2026;32:652–9. <a href="https://doi.org/10.1097/spv.0000000000001708" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-9">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (oxybutynin and tamsulosin).</li>
<li id="ref-10">Oxybutynin chloride tablets, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0697b3cf-b146-47c0-b5a5-5905ae8d1c97" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-11">Oxybutynin extended-release tablets, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=02ff3be7-fc5c-4b91-8c67-ecdf6e19c42a" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-12">Mirabegron extended-release tablets, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=00826723-d25e-498a-b8d4-d17e5c14dda5" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-13">OnabotulinumtoxinA (Botox), United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=33d066a9-34ff-4a1a-b38b-d10983df3300" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-14">Solifenacin tablets, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=010c0657-c907-477f-8bd7-5d455a5f50eb" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-15">Tolterodine extended-release capsules, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=05b92da2-923b-3c04-e063-6394a90a69a1" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-16">Trospium chloride tablets, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=048b4bc7-c77e-40fc-9bfb-bb35c6a3f871" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-17">European Association of Urology. Paediatric urology, March 2026, section 13.3. <a href="https://uroweb.org/guidelines/paediatric-urology" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-18">Residual urine limits and training steps from the Merck Manual and NICE NG123, as set out on the <a href="#/d/urinary-incontinence-adult">incontinence page</a> of this app.</li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["American guideline (1)", "<span class='flag'>Read once, not checked again</span>", "The public page now shows a summary only. Its figures (seven daytime trips, night share, 12 weekly nerve sessions, 20% dementia rate, 27% against 13%) could not be read a second time"],
["European guidelines (2, 3, 17)", "<span class='pass'>Relevant sections read</span>", "2026 versions"],
["Cochrane reviews (4, 5) and the study of 16,249 women (7)", "<span class='flag'>Summary only</span>", "Abstracts"],
["Dementia study of 830,393 adults (6)", "<span class='flag'>Summary and selected parts read</span>", "Observational; cannot prove cause"],
["Oxybutynin dose", "<span class='pass'>Two sources</span>", "Bhutan formulary and label agree for adults. Child upper limit and the older person's limit differ; the lower one is used"],
["Solifenacin, tolterodine, mirabegron doses", "<span class='pass'>Two sources</span>", "Label and European table; kidney and liver limits from the label only"],
["Trospium, slow-release oxybutynin and toxin dose", "<span class='flag'>Label mainly</span>", "Toxin 100 units also in the European guideline"],
["Merck and NICE facts (18)", "<span class='flag'>Through another page of the app</span>", "NICE pages refuse automated reading"],
["Limit of 150 mL for women", "<span class='flag'>Caution of this page</span>", "The guideline limit is for men"],
["Bhutan supply", "<span class='pass'>List searched</span>", "Actual stock at each hospital not known"]], "qc")}
` }
]
});
