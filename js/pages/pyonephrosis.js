/* Pyonephrosis (infected blocked kidney) — adults and children */
registerPage({
id: "pyonephrosis",
title: "Pyonephrosis (Infected Blocked Kidney)",
subtitle: "Pus behind a blockage: antibiotics buy time, but only drainage treats it",
age: "Adults and children", specs: ["uro", "surg", "emerg", "medicine", "neph", "paeds", "id"],
keywords: ["pyonephrosis", "infected hydronephrosis", "infected obstructed kidney", "obstructive pyelonephritis", "pus in kidney", "septic stone", "urosepsis with stone", "nephrostomy", "PCN", "JJ stent", "DJ stent", "double J stent", "blocked kidney with fever", "obstructive urosepsis", "kidney drainage"],
related: ["uti-adult","uti-child","stones-adult","hydronephrosis-adult","renal-perinephric-abscess","emphysematous-pyelonephritis","xanthogranulomatous-pyelonephritis","genitourinary-tuberculosis","sepsis-adult","sepsis-child","aki-adult","safe-transfer"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever or sepsis with a blocked kidney is an emergency. Pus is trapped under pressure and antibiotics reach it poorly. Give antibiotics at once, scan the kidney, and arrange drainage the same day. Do not wait to see if the fever settles.</p>
<div class="glance">
<div><h4>Suspect it</h4><p>Loin pain with fever, a known stone, pregnancy, diabetes, one kidney, or a urine infection that is not improving.</p></div>
<div><h4>Fever may be absent</h4><p>People with diabetes or weak immunity can be very ill with little fever.${r(1)}</p></div>
<div><h4>Scan first</h4><p>Ultrasound: a wide collecting system with echoes or layers inside. Clear black fluid does not exclude pus.${r(1)}</p></div>
<div><h4>First antibiotic</h4><p>${dr("ceftriaxone", "Ceftriaxone")} 2 g IV over 30 minutes after cultures.${r(3, 13)} Use ${dr("meropenem", "meropenem")} 1 g IV if critically ill or if resistance is likely.${r(3)}</p></div>
<div><h4>Drain</h4><p>Nephrostomy or ureteric stent. Neither is proven better. Use the one that can be done first.${r(1, 2, 6)}</p></div>
<div><h4>Time</h4><p>Within hours if very ill; all infected blocked kidneys within 24 hours.${r(5, 6)}</p></div>
<div><h4>Culture the pus</h4><p>Bladder urine misses the germ in about one third to two thirds.${r(1)}</p></div>
<div><h4>Stone later</h4><p>Remove the stone after the infection has cleared, not on the same day.${r(2)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on pyonephrosis or kidney drainage. For pyelonephritis they give ampicillin with gentamicin if kidney function is normal, and say to refer to a higher centre.${r(11)} This page starts with ceftriaxone instead, because many local germs resist ampicillin-type drugs (see <a href="#/d/uti-adult">urine infection</a>). Ceftriaxone, gentamicin, cefotaxime and ciprofloxacin infusion are in the 2025 medicines list. Meropenem and piperacillin–tazobactam were not found in it.${r(11)} No document read says which hospitals can place a nephrostomy today. Phone first. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>Pyonephrosis means pus under pressure in a blocked kidney, with damage to the kidney tissue around it.${r(1)} It differs from simple kidney infection, where urine can still drain.</p>
${tbl(["Word", "Meaning", "What it needs"], [
["Hydronephrosis", "Wide collecting system, not infected", "Find the cause"],
["Infected hydronephrosis", "Blocked system with infected urine, not yet thick pus", "Same urgent drainage"],
["Pyonephrosis", "Blocked system full of pus. Proved by needle, at drainage or at surgery" + r(1), "Urgent drainage"],
["Kidney or perinephric abscess", "Pus in the kidney tissue or around it", "Drain the abscess itself; see <a href=\"#/d/renal-perinephric-abscess\">that page</a>"],
["Emphysematous pyelonephritis", "Gas-forming infection, mostly with diabetes", "See <a href=\"#/d/emphysematous-pyelonephritis\">that page</a>"]])}
<h3>How common, and why</h3>
${tbl(["Series", "Finding"], [
["India, 550 adults admitted with pyelonephritis", "10.9% had pyonephrosis. Pain in the loin was the main symptom in 76.7%" + r(1)],
["Kolkata, 100 adults", "Causes: ureteric stone 35%, stone at the kidney outlet 23%, stricture at the lower ureter with bladder cancer 18%, ureteric stricture 13%, narrow kidney outlet 11%. Diabetes in 29%" + r(7)],
["Kashmir, 90 adults", "Stone 46.7%, narrow kidney outlet 16.7%, cancer 13.3%. Both kidneys in 10%." + r(8)]])}
<p>Germs are mostly <i>Escherichia coli</i>, then Klebsiella, Proteus, Pseudomonas and Enterococcus. Tuberculosis and fungi are less common and need special tests.${r(1)}</p>
<p>In 9,172 United States admissions with sepsis and a blocking ureteric stone, 2.5% died: 1.6% of those drained and 4.0% of those not drained.${r(5)} No Bhutan figures were found.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("Why antibiotics alone fail", [
F.s("Stone, stricture, narrow outlet, cancer, clot or pregnancy blocks the ureter"), F.a,
F.s("Urine stops moving and pressure rises"), F.a,
F.s("Germs climb from the bladder and multiply"), F.a,
F.e("Pus under pressure: blood flow in the kidney falls"), F.a,
F.b([["Inward", F.e("Germs enter the blood: sepsis and shock")], ["Kidney", F.e("Tissue dies; function is lost")], ["Outward", F.e("Pus breaks through: abscess, peritonitis, fistula")]]), F.a,
F.ok("Drainage lowers the pressure and lets antibiotics reach the kidney")])}
<ul><li>The closed space is poorly supplied with blood. Antibiotics cannot clean it alone.${r(1)}</li>
<li>Urine in the bladder may look and grow clean, because the infected urine cannot come down.${r(1)}</li>
<li>Forcing contrast or fluid into the infected system raises the pressure and can push germs into the blood.${r(4)}</li>
<li>Some lost function returns after drainage. In one early series, raised urea settled in all 10 affected patients, and 25 of 26 followed kept function in that kidney.${r(1)} Judge the kidney later, not on the first day.</li></ul>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "Different views", "What this page does, and why"], [
["Nephrostomy or stent?", "European urology: both are equally effective. CIRSE (European interventional radiology): nephrostomy is the procedure of choice, and active infection is a reason not to stent" + r(2, 4), "Either one, whichever can be done soonest by a trained person. See the trial table below"],
["How fast?", "European guideline: urgently, no hours given. A 2025 review: within hours for high-risk patients and within 24–48 hours for all" + r(2, 6), "Within hours if sepsis; same day for the rest, and never beyond 24 hours by choice. A large study found more deaths after 24 hours" + r(5)],
["First antibiotic", "European guideline: a carbapenem when the tract is blocked or the patient is critically ill. Bhutan: ampicillin and gentamicin for pyelonephritis" + r(3, 11), "Ceftriaxone 2 g if stable; meropenem if critically ill, resistant germ before, recent hospital stay, or getting worse. Meropenem is a reserve drug and is not in the national list"],
["Gentamicin dose", "European guideline 6–7 mg/kg once a day. United States label up to 5 mg/kg a day in divided doses" + r(3, 14), "5 mg/kg once a day, as on the urine infection page in this app"],
["When to remove the stone", "European guideline: after the infection clears. One small trial did it at once in stable patients" + r(2), "Drain first. A 2026 trial favours ureteroscopy 14–21 days after drainage over 7 days" + r(9)]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<p>The picture runs from weeks of dull loin ache and tiredness to shock within hours.${r(1)}</p>
${tbl(["Ask", "Why"], [
["Loin pain, colic, rigors, vomiting", "Common start"],
["Known stone, earlier stent, kidney surgery", "Strong link with pyonephrosis" + r(1)],
["One kidney, transplant, or no urine for hours", "Kidney failure can follow fast"],
["Diabetes, steroids, HIV, cancer", "Few signs but severe illness"],
["Pregnant?", "Changes scan, drugs and drainage"],
["Antibiotics already taken, and for how long?", "No better after 48–72 hours means scan for a blockage"],
["Cervical, bladder or prostate disease", "Cancer pressing on the ureter"]])}
<h3>Look for</h3>
<ul><li>Temperature, heart rate, breathing rate, blood pressure, oxygen level, alertness, capillary refill and urine output.</li>
<li>Loin tenderness or a mass. Feel the bladder: a full bladder may be the block.</li>
<li>Peritonitis, hip held bent (psoas abscess), swelling or redness of the loin.</li>
</ul>
${box("red", "Call for help now", `<p>Low blood pressure, confusion, fast breathing, raised lactate, no urine, a single kidney, both sides blocked, pregnancy with sepsis, or gas in the kidney on a scan.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points towards it", "How to separate it"], [
["Acute pyelonephritis without blockage", "Fever, loin pain, painful urine", "No wide collecting system; improves in 48–72 hours"],
["Stone colic without infection", "Comes in waves, restless, no fever", "Normal temperature and white cells; urine may have blood"],
["Kidney or perinephric abscess", "Fever for many days, diabetes", "Pocket in or around the kidney on scan. Can occur with pyonephrosis"],
["Psoas abscess", "Limp, pain on straightening the hip", "CT or MRI; see <a href=\"#/d/psoas-abscess\">psoas abscess</a>"],
["Normal widening in pregnancy", "Right side more than left, no fever", "No debris; clinical signs of infection decide" + r(4)],
["Appendicitis or gallbladder infection", "Right-sided pain", "Ultrasound; see <a href=\"#/d/appendicitis-adult\">appendicitis</a>"],
["Renal infarct", "Sudden loin pain, irregular pulse", "Contrast CT"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "What to know"], [
["Blood cultures, two sets", "Before antibiotics, without delaying them", "Needed in every septic patient"],
["Urine dipstick, microscopy and culture", "At once", "A clean bladder sample does not exclude pus above a block" + r(1)],
["Full blood count and platelets, INR", "At once", "For sepsis and before a needle. Low platelets also mark a sicker patient" + r(6)],
["Creatinine, potassium, glucose, lactate, blood gas", "At once", "Potassium over 6 or pH below 7.2 needs kidney advice before the procedure" + r(4)],
["Ultrasound of both kidneys and bladder", "First scan for all, at the bedside if ill", "Shows widening, debris, stones, one kidney, full bladder"],
["CT without contrast", "When stable, or when ultrasound is unclear", "Finds the stone and the level. Often enough by itself" + r(1)],
["CT with contrast", "Suspected abscess, gas spread, tumour", "Weigh kidney function; do not let it delay drainage"],
["Pregnancy test", "Every woman who could be pregnant", "Before CT and drug choice"],
["Pus from the kidney", "At drainage", "Gram stain and culture every time. Add TB tests and fungal culture when the story fits" + r(1, 2)]])}
<h3>Scan signs</h3>
${tbl(["Scan", "Sign", "How far to trust it"], [
["Ultrasound", "Echoes, sludge or a fluid level inside a wide system; thick wall; gas shadows", "First study: sensitivity 90%, specificity 97%. Later study: sensitivity only 62%. So a clear system does not exclude pus" + r(1)],
["CT", "Thick pelvic wall, fat streaks around the kidney, gas, stone, denser fluid", "Signs are often not certain. A wide system plus clinical infection was a more sensitive clue than the CT signs" + r(1)],
["MRI with diffusion", "Pus stays very bright", "Small studies only; useful in pregnancy when ultrasound is unclear" + r(1, 2)]])}
` },

{ id: "staging", title: "Severity and when to refer", html: `
<p>There is no tested severity score for pyonephrosis. Use sepsis signs, kidney reserve and the blood tests.</p>
${tbl(["Group", "Findings", "Drainage target"], [
["Most urgent", "Shock, confusion, high lactate, no urine, single kidney, both sides, pregnancy with sepsis, gas, low platelets", "As soon as the team can do it, while resuscitation goes on. Aim for within hours" + r(4, 6)],
["Urgent", "Fever or raised white cells with a blocked kidney, blood pressure normal", "Same day, within 24 hours" + r(5)],
["Not yet infected", "Blocked kidney, no fever, normal white cells", "Check again every few hours; move up at the first rigor"]])}
<div class="calc" data-calc="pyonephcalc"></div>
${tbl(["Place", "Can do", "Send"], [
["Primary health centre", "Oxygen, IV line, fluid, first dose of antibiotic, pain relief, urine test, pregnancy test", "At once, if fever with loin pain and sepsis, known stone, pregnancy, one kidney or no urine"],
["10-bedded or district hospital", "The same, plus blood tests, cultures where possible, ultrasound, catheter if the bladder is full", "As soon as a wide kidney is seen with fever. Call the urology or surgical team while the antibiotic runs"],
["Regional or national referral hospital", "CT, nephrostomy or stent if a trained operator is present, intensive care, dialysis", "Between hospitals if the operator or the equipment is missing"]])}
${box("amber", "What to say on the phone", `<p>"Infected obstructed kidney, needs drainage today." Give age, blood pressure, urine output, creatinine, platelets, INR, blood thinners, pregnancy, one or two kidneys, and the antibiotic with its time. Ask two questions: who can drain tonight, and where? See <a href="#/d/safe-transfer">safe transfer</a>.</p>`)}
` },

{ id: "manage", title: "Management", html: `
${tbl(["Time", "Step", "Detail"], [
["0–15 minutes", "Airway, breathing, circulation", "Oxygen if low. Two IV lines. Fluid and sepsis steps below"],
["Within 1 hour", "Cultures, then antibiotic", "Within 1 hour in shock or likely sepsis" + r(10)],
["Within 1 hour", "Bedside ultrasound", "Both kidneys and bladder. Full bladder: pass a catheter"],
["As soon as a block is seen", "Call the operator or the referral hospital", "Do not wait for CT, creatinine to fall or fever to settle"],
["Within hours (very ill) or the same day", "Drain", "Nephrostomy or stent. Send pus for culture"],
["First hours after drainage", "Watch closely", "Sepsis can get worse just after drainage"],
["48–72 hours", "Review germ and response", "Narrow the antibiotic. No better: scan again"],
["2–3 weeks", "Treat the cause", "Stone, stricture or narrow outlet"]])}
<h3>A. Sepsis steps</h3>
<ul><li><b>Adult fluid:</b> ${dr("ringer_lactate", "Ringer's lactate")} 300–500 mL over 15–30 minutes, check again, up to 30 mL/kg in the first 3 hours.${r(28)} Give less if the patient makes no urine or has heart failure.</li>
<li><b>Child:</b> 10–20 mL/kg over 5–20 minutes, checking after each; follow <a href="#/d/sepsis-child">child sepsis</a>.</li>
<li><b>Still low pressure:</b> ${dr("noradrenaline", "noradrenaline")} to keep the mean pressure at 65 mmHg or more.${r(10)}</li>
<li>Do not mix or run ceftriaxone with Ringer's lactate in the same line. Flush the line between them.${r(13)}</li>
<li>More detail: <a href="#/d/sepsis-adult">adult sepsis</a>.</li></ul>
<h3>B. Drainage: the two ways</h3>
${tbl(["", "Nephrostomy (tube through the back)", "Ureteric stent (from the bladder)"], [
["Who and where", "Trained radiologist, urologist or surgeon with ultrasound, with or without X-ray. Local anaesthetic often enough", "Urologist, theatre, cystoscope and X-ray. Usually more anaesthesia"],
["Good for", "Large or tight upper stone, failed stent, very ill patient, thick pus" + r(1), "Bleeding risk that cannot be corrected, patient cannot lie on the front" + r(4)],
["Problems", "Tube falls out (18%) or bleeds (5%) in an Indian series" + r(7) + ". Needs a bag", "Urgency, pain and blood in urine. Cannot see if it has blocked"],
["Blood tests before", "Platelets above 50 × 10⁹/L and INR about 1.5 or less, if this can be reached without a dangerous delay" + r(4), "Useful when clotting is poor"]])}
<h3>C. What the comparison trials found</h3>
${tbl(["Study", "Patients", "Result"], [
["Pearle 1998, randomised", "42, stone with infection signs", "Fever gone at 2.3 days (nephrostomy) and 2.6 days (stent). No clear difference" + r(1)],
["Xu 2021, randomised", "65, stone with urosepsis", "Fever settled sooner after nephrostomy: 3 against 5 days" + r(1)],
["Lu 2023, randomised", "150, stone with inflammatory response", "Sepsis after drainage 15.4% (nephrostomy) and 22.2% (stent); difference could be chance" + r(1)],
["Dutch trial 2025, randomised", "204, only 35% infected", "Recovery time much the same (1.7 and 1.5 days). Placement failed and the other method was used in 11 of 101 nephrostomies and 2 of 103 stents" + r(1)],
["United States records 2016–2022", "9,172 with sepsis", "More deaths after nephrostomy (5.5% against 2.8%), but sicker patients were given it" + r(5)]])}
<p>No trial enrolled only patients with proven pus. So: similar recovery, neither proved better, and speed matters more than route.${r(1, 6)}</p>
<h3>D. During and after drainage</h3>
<ul><li>Use as little contrast and wire movement as possible. Drain first; take the detailed pictures another day.${r(4)}</li>
<li>Send the first sample for culture. Write on the form "from kidney".</li>
<li>In one series of 122 patients, 52% of patients with pus had sepsis after drainage, against 13% without pus.${r(1)} Check pulse, pressure, breathing and urine often for the first hours. Every 15–30 minutes at first is a practical suggestion with no trial behind it.</li>
<li>Measure urine from the tube and the bladder separately. Large flows can follow; replace fluid and check potassium.</li>
<li>Bright blood, clots or falling pressure: call the operator now.</li>
<li>Tube fixed to the skin, bag below the kidney, no pulling. Ask the operator before any flush, and never flush hard.</li></ul>
<h3>E. Treat the cause</h3>
<p>After drainage and a full antibiotic course, treat the stone. In 96 randomised adults, infection after ureteroscopy happened in 56.8% at 7 days and 30.8% at 14–21 days. The longer wait brought more unplanned visits (36.5% against 11.4%).${r(9)} A stent left with an active stone should not stay beyond 2–3 months.${r(4)}</p>
<h3>F. When the kidney must be removed</h3>
<p>Emergency removal during sepsis carries more risk. Drain first whenever possible.${r(1)}</p>
${tbl(["Consider removal when", "Before deciding"], [
["Kidney shows almost no function after drainage and recovery", "Split function scan weeks later. In Kolkata, the team looked again at about 2 months and removed kidneys with filtration below 10 mL/min" + r(7)],
["Sepsis or abscess continues although the tube works well", "Repeat CT; drain other pockets first"],
["Gas infection or destroyed kidney that fails drainage", "Senior urology decision the same day"]])}
<p>Removal was needed in 15.6% in Kolkata and 46.7% in Kashmir.${r(7, 8)} In Kashmir, late arrival, sepsis, kidney failure and cortex under 5 mm went with loss of the kidney.${r(8)}</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Medicine", "Adult", "Child", "How to give and limits"], [
[dr("ceftriaxone"), "2 g IV once a day. Severe: 2 g 12-hourly" + r(3) + ". Maximum 4 g a day" + r(13), "75 mg/kg IV once a day" + r(12) + "; maximum 2 g a day" + r(13) + ". <b>Septic shock:</b> 80–100 mg/kg a day" + r(12) + ", maximum 4 g a day, as on the <a href=\"#/d/sepsis-child\">child sepsis page</a>", "10–40 mg/mL over 30 minutes; 60 minutes in newborns. Never with calcium fluids in newborns; avoid if jaundiced or preterm" + r(13) + ". Severe kidney failure: see below"],
[dr("gentamicin") + ", added if kidney function is known to be good", "5 mg/kg IV once a day; label ceiling 5 mg/kg a day" + r(14), "5–7.5 mg/kg IV once a day" + r(12) + "; ceiling 7.5 mg/kg a day" + r(14) + ". First month of life, and from 12 years: 5 mg/kg (caution of this page)", "Adult: in 50–200 mL saline over 30 minutes to 2 hours. Use lean weight in obesity. Check creatinine and levels. No fixed milligram limit was found" + r(14) + ". Not in myasthenia gravis; no longer than 7 days" + r(11)],
[dr("meropenem"), "1 g IV 8-hourly, maximum for this use 3 g a day" + r(3, 15), "From 3 months: 20 mg/kg 8-hourly, maximum 1 g a dose, 3 g a day" + r(15), "Infusion over 15–30 minutes. Not found in the Bhutan 2025 list"],
[dr("piptazo", "Piperacillin–tazobactam"), "4.5 g IV 8-hourly; severe 4.5 g 6-hourly" + r(3) + ". Maximum 18 g a day" + r(16), "Over 9 months and up to 40 kg: 112.5 mg/kg 8-hourly. 2–9 months: 90 mg/kg 8-hourly. Never above 4.5 g a dose. Over 40 kg: adult dose" + r(16), "Over 30 minutes, not with Ringer's lactate. Child dose is from abdominal infection" + r(16) + ". Not found in the Bhutan 2025 list"],
[dr("ciprofloxacin") + " for a sensitive germ or severe allergy", "400 mg IV 12-hourly (800 mg a day)" + r(3), "10 mg/kg IV 12-hourly" + r(12) + ", maximum 400 mg a dose" + r(17) + ", so 800 mg a day", "Over 60 minutes" + r(17) + ". Avoid in pregnancy when another drug will work. Resistance is common"],
[dr("cefotaxime") + " for young babies", "2 g IV 8-hourly" + r(3) + "; maximum 12 g a day" + r(18), "0–7 days: 50 mg/kg 12-hourly. 8–28 days: 50 mg/kg 8-hourly. Older, under 50 kg: 50–180 mg/kg a day in 4–6 doses, never above the adult dose" + r(18), "1–2 g in 10 mL water. Inject over 3–5 minutes, never faster" + r(18)],
[dr("paracetamol"), "IV 1 g 6-hourly; maximum 4 g a day. Under 50 kg: 15 mg/kg (never above 750 mg) 6-hourly, maximum 60 mg/kg a day" + r(11, 27), "From 29 days: 15 mg/kg IV 6-hourly (never above 750 mg under 50 kg), maximum 60 mg/kg a day. The label allows 75 mg/kg a day from 2 years" + r(27), "Over 15 minutes. Clearance 30 or less: longer gaps, smaller daily total" + r(27) + ". Avoid anti-inflammatory pain tablets"],
[dr("noradrenaline"), "Bhutan single strength: 4 mg in 50 mL (80 micrograms/mL)" + r(28) + ". Label start 8–12 micrograms/min = 6–9 mL/h of this strength, by pump, then adjust to the pressure" + r(29), "Specialist infusion only", "Never by push. May start in a large arm vein above the elbow crease, as on the <a href=\"#/d/sepsis-adult\">adult sepsis page</a>. Check pressure every 2 minutes at the start" + r(29)]])}
<h3>Poor kidney function</h3>
${tbl(["Medicine", "Adult dose by creatinine clearance (mL/min)"], [
["Ceftriaxone", "Under 10: no more than 2 g a day. Child with severe kidney failure: no more than 50 mg/kg a day, and never above 2 g" + r(11)],
["Meropenem", "Over 50: 1 g 8-hourly. 26–50: 1 g 12-hourly. 10–25: 500 mg 12-hourly. Under 10: 500 mg once a day" + r(15)],
["Piperacillin–tazobactam", "Over 40: full dose. 20–40: 2.25 g 6-hourly. Under 20: 2.25 g 8-hourly. In severe illness the label's pneumonia doses are higher: 3.375 g and 2.25 g, both 6-hourly" + r(16)],
["Ciprofloxacin IV", "Over 30: full dose. 5–29: 200–400 mg every 18–24 hours" + r(17)]])}
<p>The first dose in sepsis should not be delayed for a creatinine result. Do not repeat gentamicin if creatinine is raised or unknown.</p>
<h3>Ampicillin and gentamicin</h3>
<p>This is the Bhutan guideline choice for pyelonephritis when kidney tests are normal.${r(11)} Use it if nothing else is at hand, then refer. Dose: see <a href="#/d/uti-adult">adults</a> and <a href="#/d/uti-child">children</a>.</p>
<h3>How long?</h3>
<ul><li>European advice for serious urine infection: 7–10 days for penicillin-type and cephalosporin drugs when the patient improves within 72 hours. Men often need 14 days.${r(3)}</li>
<li>Count from good drainage. Go longer if pus, an abscess or an infected stone remains.</li>
<li>Change to tablets by the culture result when fever has gone and the patient can eat.${r(3)}</li></ul>
<h3>Worked sums</h3>
<ul><li><b>Woman, 60 kg, septic:</b> fluid up to 30 × 60 = 1,800 mL, in boluses. Gentamicin 5 × 60 = 300 mg = 7.5 mL of 40 mg/mL, in 100 mL saline over 1 hour, only if kidney function is good.</li>
<li><b>Child, 20 kg:</b> ceftriaxone 75 × 20 = 1,500 mg. At 40 mg/mL this is 37.5 mL over 30 minutes. In septic shock: 80–100 × 20 = 1,600–2,000 mg a day. Meropenem, if needed: 20 × 20 = 400 mg 8-hourly.</li></ul>
` },

{ id: "populations", title: "Pregnancy, children, tuberculosis and other groups", html: `
<h3>Pregnancy</h3>
<ul><li>Sepsis with a blocked kidney is a danger to mother and baby. Call obstetrics, urology and anaesthesia together.</li>
<li>Ultrasound first, MRI next, low-dose CT only if it cannot be avoided.${r(2)}</li>
<li>Ceftriaxone is the usual start. Avoid gentamicin and ciprofloxacin if another drug will work, as on the <a href="#/d/uti-adult">urine infection page</a>.</li>
<li>Drain by stent or nephrostomy with ultrasound and little or no X-ray.${r(1)}</li></ul>
${tbl(["Source", "View on route in pregnancy"], [
["CIRSE 2026", "Avoid stents because they crust quickly; prefer nephrostomy before week 22" + r(4)],
["European urology 2026", "No clear difference in pregnancy harm; fewer admissions, tube changes and new infections after a stent" + r(2)],
["Turkish study, 84 women", "Fewer repeat procedures after nephrostomy" + r(21)]])}
<p>So the local skill decides. Tubes block early in pregnancy. An Australian team changed them after about 5 weeks on average, and the American advice it quotes is every 4–6 weeks.${r(20)}</p>
<h3>Children</h3>
<ul><li>Rare but serious. In one hospital, 3 of 602 children admitted with urine infection had pyonephrosis.${r(22)}</li>
<li>Think of it in a baby with fever, vomiting, a swollen belly or a known wide kidney before birth. A 48-day-old boy in Nepal had only fever, vomiting, crying and a swollen belly; ultrasound showed debris, and a nephrostomy saved the kidney.${r(25)}</li>
<li>Causes are mostly narrow kidney outlet, ureterocele, duplex kidney, posterior urethral valves and stones. In a boy with a full bladder, drain the bladder first.</li>
<li>European children's guidance, in its ureterocele section: immediate drainage when sepsis or pus meets an obstruction.${r(26)}</li>
<li>Nephrostomy worked in 99% of 675 procedures in children; major problems were 0.1%.${r(23)} Tubes moved or fell out more often in infants: 10%, against 6% in older children.${r(24)}</li>
<li>Babies need paediatric anaesthesia, warmth and very careful local anaesthetic dosing. In 75 infants who had nephrostomy, a 10-day-old stopped breathing because of the local anaesthetic.${r(24)}</li></ul>
<h3>Tuberculosis</h3>
<p>Renal TB narrows the tubes and can end in a pus-filled kidney that does not work.${r(19)} Think of it when pus cells are present but ordinary cultures do not grow. Send urine and kidney pus for TB molecular test and culture. Start TB treatment by the national programme, drain with a stent or nephrostomy, and remove a dead kidney only after planning.${r(19)} See <a href="#/d/genitourinary-tuberculosis">genitourinary tuberculosis</a>.</p>
${tbl(["Group", "What changes"], [
["Diabetes", "Look for gas on X-ray or CT. Control glucose. Fever may be low"],
["One kidney or transplant", "Same-hour call. Save the kidney; avoid removal" + r(1)],
["Both kidneys blocked", "Drain both, the better or more painful side first if only one can be done"],
["Blood thinners", "Stent may be safer. Reverse when needed, but do not let sepsis wait" + r(4)]])}
` },

{ id: "scenarios", title: "Hard situations and a worked case", html: `
${tbl(["Situation", "What to do"], [
["No one can drain tonight", "Antibiotic, fluid, pressure support, and transfer now. Keep calling. A planned wait until morning is not treatment"],
["Too ill for the procedure?", "Stabilise and drain together. CIRSE advises not to wait for a perfect patient" + r(4)],
["Low platelets or high INR", "Give blood products on the way, or choose a stent" + r(4)],
["Ultrasound shows a wide clear kidney and the patient is septic", "Treat as infected until shown otherwise"],
["Tube has fallen out", "Urgent. Cover the hole, do not push it back, call the operator"]])}
<h3>Worked case: a farmer with three days of back pain</h3>
<p>A 46-year-old woman, 55 kg, with diabetes has right loin pain and shaking for three days. She took ciprofloxacin tablets for two days. At the district hospital: temperature 37.6, pulse 118, blood pressure 88/54, breathing 26, drowsy. The dipstick is almost clear. Creatinine is 2.3 mg/dL and platelets 92 × 10⁹/L.</p>
<ol><li><b>Trap:</b> low fever and a nearly clear dipstick. A blocked side sends no infected urine to the bladder.</li>
<li><b>First hour:</b> cultures, ceftriaxone 2 g over 30 minutes through a line flushed of Ringer's lactate. Fluid in 500 mL steps, up to 30 × 55 = 1,650 mL.</li>
<li><b>Gentamicin?</b> No. Kidney function is poor.</li>
<li><b>Scan:</b> wide right kidney with moving echoes and a bright shadow at the outlet.</li>
<li><b>Call at once:</b> pus behind a stone, shock, needs drainage tonight. Meropenem is asked for at the receiving hospital. Noradrenaline runs during the journey.</li>
<li><b>Drainage:</b> nephrostomy gives 120 mL of pus. Platelets were above 50, so no wait. Pressure falls for two hours after the tube, then rises.</li>
<li><b>Later:</b> culture guides a narrower drug. Stone surgery is booked for two to three weeks after drainage.</li></ol>
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Complication", "Clue", "Action"], [
["Septic shock", "Before drainage or in the hours after it", "Intensive care, pressure support, check drainage"],
["Loss of the kidney", "Late arrival, thin cortex, severe widening" + r(8), "Drain early; test function weeks later"],
["Abscess around the kidney or in the psoas", "Fever goes on", "CT and another drain"],
["Forgotten stent", "Pain, infection, stone on the stent", "Written removal date before going home; keep a stent list" + r(4)]])}
<h3>Outlook</h3>
<ul><li>In older United States records, 19.2% of septic patients with a ureteric stone died without drainage and 8.8% with it.${r(1)} Sicker or dying patients may not have been drained, so part of this gap is not due to drainage.</li>
<li>Drainage after 24 hours was linked with about twice the odds of death in newer records, though one way of testing the same data found no clear difference at 24 hours.${r(1, 5)}</li>
<li>In Kashmir, 53% of kidneys were saved.${r(8)}</li></ul>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["When", "Check"], [
["Daily in hospital", "Temperature, pressure, tube output, creatinine, potassium, tube site"],
["48–72 hours", "Kidney culture result. Change or narrow the antibiotic"],
["2–3 weeks after drainage", "Stone treatment" + r(9)],
["About 2 months", "Kidney function; split function scan if the kidney looks poor" + r(7)],
["Later", "Stone prevention, blood pressure and creatinine."]])}
<h3>Words for the patient</h3>
<ul><li>"Your kidney was blocked and full of pus. Medicine alone could not reach it."</li>
<li>"Come back the same day for fever, shaking, no urine in the bag, a loose tube, or bright blood."</li>
</ul>
` },

{ id: "images", title: "Images and what they show", html: `${fig({ title: "Widened collecting system on ultrasound", src: "images/hydronephrosis-moderate.jpg", mod: "Ultrasound, right kidney", ctx: "Loin pain with fever", loc: "Renal pelvis and calyces", find: "Wide, connected, fluid-filled spaces; cortex still thick", signs: "Moderate hydronephrosis without visible debris", interp: "Clear fluid does not exclude infection. With fever or sepsis, treat as an infected blocked kidney", by: "Cerevisae (own work)", page: "https://commons.wikimedia.org/wiki/File:Ultrasound_of_right_kidney_moderate_hydronephrosis.jpg", lic: "CC BY-SA 4.0" })}` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Fever with loin pain", [
F.s("Sepsis check, cultures, antibiotic, ultrasound"), F.a,
F.d("Wide kidney?"), F.a,
F.b([["No", F.s("Treat as pyelonephritis; scan again if not better in 48–72 h")], ["Yes, bladder full", F.s("Catheter, then scan again")], ["Yes, bladder empty", F.e("Infected blocked kidney")]]), F.a,
F.d("Shock, one kidney, both sides, pregnant, no urine?"), F.a,
F.b([["Yes", F.e("Drain within hours; intensive care")], ["No", F.s("Drain the same day")]]), F.a,
F.ok("Culture kidney pus, narrow the drug, treat the cause in 2–3 weeks")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Fever plus obstruction equals drainage.</b></li>
<li>The hours after drainage are dangerous too.</li>
</ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Waiting for the fever to settle on antibiotics", "Pus stays under pressure", "Drain the same day"],
["Trusting a clear ultrasound", "Up to 38% of pus-filled kidneys showed no echoes in one study" + r(1), "Act on the clinical picture"],
["Breaking or removing the stone during sepsis", "Germs are pushed into the blood", "Drain, treat, then return"],
["Full contrast study through a new tube", "Raises pressure" + r(4), "Few drops only, or none"],
["Gentamicin again and again with rising creatinine", "Kidney and ear damage", "Change drug"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why can bladder urine look clean?", "Infected urine cannot pass the block.")}
${qa("Intern/MO", "Ultrasound shows a wide kidney with no echoes. The patient has rigors and low pressure. Is pus excluded?", "No. One study found sensitivity of only 62%. Treat as infected obstruction.")}
${qa("Intern/MO", "Ceftriaxone for a child of 24 kg without shock?", "75 × 24 = 1,800 mg IV once a day, over 30 minutes; maximum 2 g. In septic shock, 80–100 mg/kg a day.")}
${qa("Intern/MO", "Name three reasons to drain within hours.", "Shock, single kidney, both sides blocked, no urine, pregnancy with sepsis, or gas in the kidney.")}
${qa("Intern/MO", "What platelet count and INR are wanted before a nephrostomy?", "Platelets above 50 × 10⁹/L and INR about 1.5 or less, if this can be reached without a dangerous delay. If not, give blood products on the way or choose a stent.")}
${qa("Specialist", "What did the randomised trials show about nephrostomy and stent?", "Similar recovery in most. One small trial found faster fever control with nephrostomy. None studied only proven pus, so they do not prove the two are equal.")}
${qa("Specialist", "Why do database studies show more deaths after nephrostomy?", "Sicker patients were given nephrostomy. The records cannot fully adjust for this.")}
${qa("Specialist", "When is ureteroscopy safer after drainage?", "At 14–21 days: 30.8% had infection afterwards, against 56.8% at 7 days, in one trial of 96 patients.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Latcu S, Novacescu D, Baloi A, et al. Pyonephrosis: an updated morphological glimpse into the contemporary management. Diagnostics 2026;16:3334. <a href="https://doi.org/10.3390/diagnostics16203334" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">European Association of Urology. Guidelines on urolithiasis, March 2026 (sections 3.3.3, 3.4.2, 3.4.14). <a href="https://uroweb.org/guidelines/urolithiasis" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">European Association of Urology. Guidelines on urological infections, March 2026 (sections 3.6, 3.7). <a href="https://uroweb.org/guidelines/urological-infections" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-4">Ryan AG, Irvine I, Bardgett H, et al. CIRSE standards of practice on nephrostomy and ureteric stent placement and exchange. Cardiovasc Intervent Radiol 2026;49:464–79. <a href="https://doi.org/10.1007/s00270-025-04328-9" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Dogha MM, Hassan AA, Mohamed OM, et al. Early urinary decompression and mortality in septic obstructing ureteral stones. BMC Urol 2026;26:155. <a href="https://doi.org/10.1186/s12894-026-02119-z" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Benea A, Porav-Hodade D, Turaiche M, et al. Time to decompression in obstructive urosepsis from ureteral calculi: a systematic review. J Clin Med 2025;14:8546. <a href="https://doi.org/10.3390/jcm14238546" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Maiti K, Maity S, Santra A, et al. Outcome of pyonephrosis and infected hydronephrosis drained by percutaneous nephrostomy. Turk J Surg 2025;41:411–17. <a href="https://doi.org/10.47717/turkjsurg.2025.2025-4-26" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Arsalan SS, Raina AB, Khawaja AR, et al. Renal salvage in pyonephrosis: a tertiary centre in north India. Cureus 2026;18:e102343. <a href="https://doi.org/10.7759/cureus.102343" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Helal ME, El-Nahas AR, Laymon M, et al. Optimal duration between drainage and ureteroscopic lithotripsy: a randomized trial. World J Urol 2026;44:227. <a href="https://doi.org/10.1007/s00345-025-06124-z" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign guidelines 2021. Intensive Care Med 2021;47:1181–247. <a href="https://doi.org/10.1007/s00134-021-06506-y" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (sections 6.1 and 6.4); National Essential Medicines List 2025; National Essential Medicines Formulary 2022.</li>
<li id="ref-12">Ministry of Health, Bhutan. Hospital-based Integrated Management of Neonatal and Childhood Illness 2024 (urine infection and septicaemia).</li>
<li id="ref-13">Ceftriaxone for injection, United States label (Hospira), 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=03283208-8616-4117-9d2b-aa8046017a4f" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-14">Gentamicin injection, United States label, 2023. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=09cf88af-59da-f147-e063-6294a90aac99" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-15">Meropenem for injection, United States label (Xellia), 2024. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=06d84c55-94ff-46e5-8477-b8881c12eb0a" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-16">Piperacillin and tazobactam for injection, United States label (Civica), 2025. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=19e89f8b-316b-4dd2-9724-bfe0faeba408" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-17">Ciprofloxacin in dextrose injection, United States label, 2025. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=42c758be-4d44-018a-e063-6294a90ae041" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-18">Cefotaxime (Claforan), United States label (SteriMax), 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=434fb630-c8d6-4583-b3ee-8e4ba6552c3d" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-19">Agrawal M, Chowhan AK. Renal tuberculosis revisited. World J Nephrol 2026;15:125161. <a href="https://doi.org/10.5527/wjn.125161" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Khanna Y, Huynh TNA, Wei G, et al. Dwell time of percutaneous nephrostomies in pregnancy. BMC Urol 2026;26:74. <a href="https://doi.org/10.1186/s12894-026-02079-4" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Şimşir A, Kızılay F, Semerci B. Percutaneous nephrostomy and double J stent in symptomatic pregnancy hydronephrosis. Turk J Med Sci 2018;48:405–11. <a href="https://doi.org/10.3906/sag-1711-5" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Bitsori M, Raissaki M, Maraki S, et al. Acute focal bacterial nephritis, pyonephrosis and renal abscess in children. Pediatr Nephrol 2015;30:1987–93. <a href="https://doi.org/10.1007/s00467-015-3141-3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Shellikeri S, Daulton R, Sertic M, et al. Pediatric percutaneous nephrostomy: a multicenter experience. J Vasc Interv Radiol 2018;29:328–34. <a href="https://doi.org/10.1016/j.jvir.2017.09.017" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Taydaş O, Ünal E, Akıncı D, et al. Percutaneous nephrostomy in infants: a 20-year single-center experience. Diagn Interv Radiol 2024;30:318–24. <a href="https://doi.org/10.4274/dir.2023.232276" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">Adhikari N, Koirala D, Sapkota R, et al. Management of neonatal pyonephrosis in a low-resource setting. Ann Med Surg 2026;88:4577–82. <a href="https://doi.org/10.1097/ms9.0000000000005057" target="_blank" rel="noopener">doi</a></li>
<li id="ref-26">European Association of Urology. Guidelines on paediatric urology, 2026 (infection and ureterocele sections). <a href="https://uroweb.org/guidelines/paediatric-urology" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-27">Acetaminophen injection, United States label (Baxter), 2024. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0f67c1bd-915b-4681-88dd-22f5154a80b3" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-28">Ministry of Health, Bhutan. Quick Guide to Sepsis Management, 1st edition 2025, as set out on the <a href="#/d/sepsis-adult">adult sepsis page</a> of this app.</li>
<li id="ref-29">Norepinephrine bitartrate injection, United States label (Biocon), 2025. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0ea48ab6-e166-df31-b132-70ef982a2d02" target="_blank" rel="noopener">DailyMed</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["Main review (reference 1)", "<span class='pass'>Read in full</span>", "Older trials and scan studies are quoted from this review, not from the first papers"],
["European urology guidelines (2, 3, 26)", "<span class='pass'>Relevant sections read</span>", "The European urosepsis section is being rewritten and sends readers to the sepsis guideline"],
["CIRSE standard (4)", "<span class='pass'>Main parts read</span>", "Its text prints haemoglobin in the wrong unit, so no haemoglobin limit is given here"],
["References 5–9, 19, 20, 25", "<span class='flag'>Summary and selected parts read</span>", "Most are one-hospital series"],
["References 21–24", "<span class='flag'>Summary only</span>", "Abstracts"],
["Antibiotic doses", "<span class='pass'>Checked</span>", "Two sources for ceftriaxone, gentamicin, adult meropenem and ciprofloxacin. Paracetamol: the lower Bhutan daily limit is used"],
["Child piperacillin–tazobactam, child meropenem and baby cefotaxime", "<span class='flag'>One source</span>", "Label doses for other infections; cefotaxime agrees with the child urine infection page"],
["Bhutan sepsis guide", "<span class='flag'>Read through the app's sepsis page</span>", "Leaflet not opened directly"],
["How often to check after drainage; pain tablet advice", "<span class='flag'>Practical advice</span>", "No study found"],
["Where drainage is available in Bhutan", "<span class='flag'>Not available</span>", "No document found; phone to ask"]], "qc")}
` }
]
});
