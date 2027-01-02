/* Restrictive cardiomyopathy, adults and children. Batch 475, 2 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
const D = x => `<a href="https://doi.org/${x}" target="_blank" rel="noopener">doi</a>`;
registerPage({
id: "restrictive-cardiomyopathy",
title: "Restrictive Cardiomyopathy",
subtitle: "A stiff heart that cannot fill: find the cause, rule out a tight pericardium, go gently with diuretics",
age: "All ages", specs: ["cardio", "medicine", "paeds", "emerg"],
keywords: ["restrictive cardiomyopathy", "RCM", "stiff heart", "endomyocardial fibrosis", "EMF", "Loeffler endocarditis", "Löffler", "cardiac amyloid", "iron overload heart", "haemochromatosis heart", "storage disease heart", "Fabry", "biatrial enlargement", "diastolic heart failure", "ascites with raised neck veins", "Kussmaul sign", "constriction versus restriction", "TNNI3", "heart transplant"],
related: ["cardiomyopathy-adult","constrictive-pericarditis","cardiac-amyloidosis","cardiac-sarcoidosis","hypereosinophilic-syndrome","wilson-haemochromatosis","beta-thalassaemia","lysosomal-storage-disorders","hf-adult","hf-child","af-adult","cirrhosis-adult"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">In restrictive cardiomyopathy the heart muscle or its lining is stiff. The heart squeezes fairly well but cannot fill. Blood backs up, so the patient has swollen legs, a big liver, ascites or breathlessness, while the heart size on echo looks nearly normal and both upper chambers are large. Two questions decide the outcome: is it really a tight pericardium, which surgery can cure, and is there a treatable cause? Diuretics help, but too much makes the patient worse.</p>
<div class="glance">
<div><h4>Think of it</h4><p>Heart failure with normal-sized ventricles, normal squeeze and two very large atria.${r(1)}</p></div>
<div><h4>Always ask</h4><p>Could this be ${P("constrictive-pericarditis", "constrictive pericarditis")}? TB is common here and it can be cured.</p></div>
<div><h4>Look for a cause</h4><p>Amyloid, endomyocardial fibrosis, iron, sarcoid, storage disease, radiation, genes.${r(1, 2)}</p></div>
<div><h4>Diuretic</h4><p>Small dose, check in hours, stop before the patient is dry.${r(1)}</p></div>
<div><h4>Care with</h4><p>Beta-blockers, diltiazem, verapamil, ACE inhibitors and digoxin.${r(1, 12)}</p></div>
<div><h4>Fast irregular pulse</h4><p>Blood thinner, whatever the stroke score.${r(1, 2)}</p></div>
<div><h4>Children</h4><p>Refer at diagnosis. Lung pressure can rise quietly and close the door to transplant.${r(2)}</p></div>
<div><h4>Outlook</h4><p>The worst of all heart muscle diseases, but it depends on the cause.${r(2)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on this disease.${r(18)} Echo is the key test and is done mainly at referral hospitals. Heart MRI, heart catheter, biopsy, endocardial surgery and transplant need referral abroad. Furosemide and spironolactone are listed from district level. Digoxin tablets are listed at all levels, so take care not to start them by habit. Apixaban 2.5 mg is at national and regional hospitals, and warfarin also where INR can be tested.${r(20)} Tafamidis is not listed. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>The stiff wall means that the ventricles fill fast, then stop. Each beat sends out a small, fixed amount of blood, so the body depends on heart rate.${r(1)} The pattern must last. A stiff pattern that goes away with treatment, as in some other heart disease, is not the same illness.</p>
${tbl(["Group", "Causes"], [
["In the spaces between cells", `Amyloid: see ${P("cardiac-amyloidosis", "cardiac amyloidosis")}. Sarcoid early on: ${P("cardiac-sarcoidosis", "cardiac sarcoidosis")}. Scleroderma. Radiation`],
["Inside the cells", `Iron: ${P("beta-thalassaemia", "thalassaemia")} with many transfusions, and ${P("wilson-haemochromatosis", "haemochromatosis")}. ${P("lysosomal-storage-disorders", "Fabry disease")}, ${P("glycogen-storage-disease", "glycogen disease")} and Danon disease`],
["On the inner lining", `Endomyocardial fibrosis, ${P("hypereosinophilic-syndrome", "high eosinophil disease")}, carcinoid, fibroelastosis in babies`],
["In the genes", `Troponin I (TNNI3) is the commonest gene. Others are desmin and filamin C${r(2)}`],
["Drugs", `Chloroquine and hydroxychloroquine over years${r(2, 4)}`]])}
<h3>How common</h3>
<ul>
<li>Rare in rich countries: about 3% of children's heart muscle disease in an American register. In Kerala it was 33 of 233 children (14%).${r(6)}</li>
<li>Endomyocardial fibrosis is a disease of poor tropical areas: Uganda, Mozambique, Nigeria, coastal Kerala and parts of Brazil.${r(7)} In Kerala new cases have fallen greatly as living conditions improved.${r(8, 9)}</li>
<li>In a Delhi biopsy series of 52 adults with stiff hearts, after amyloid was left out, 30 had endomyocardial fibrosis and 22 had no cause found.${r(10)}</li>
<li>Bhutan: no reliable figure found.</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("From a stiff wall to a swollen patient", [
F.s("Protein, iron, scar or faulty muscle stiffens the wall or its lining"), F.a,
F.s("Pressure rises sharply as blood enters. Filling stops early"), F.a,
F.b([["Backwards", F.s("Large atria, wet lungs, big liver, ascites, swollen legs")], ["Forwards", F.s("Small fixed stroke. Tired, dizzy, faint")]]), F.a,
F.b([["Stretched atria", F.e("Atrial fibrillation and clots")], ["Scarred wiring", F.e("Heart block, sudden death")], ["High lung pressure", F.e("May rule out a simple heart transplant")]])])}
<h3>Why small changes matter</h3>
<p>The heart needs a high filling pressure. Losing a little fluid can drop the blood pressure. Gaining a little can flood the lungs. Slowing the pulse can also lower output, because each beat cannot get bigger.${r(1)}</p>
<h3>Endomyocardial fibrosis</h3>
<p>It may begin with fever and high eosinophils, then clots form on the lining, then scar fills the tip of one or both ventricles and ties down the valves.${r(7)} In India most people are seen only at the late, scarred stage.${r(8)} Worms, poor diet, and cerium in soil have all been suggested. None is proved.${r(7, 8)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Does a rising neck vein on breathing in (Kussmaul sign) mean constriction?", `The Merck Manual says it is absent in restriction${r(4)}. In practice it is not fully reliable. This app's constriction page lists it for constriction`, "It supports constriction. It does not settle the question. Get an echo"],
["Digoxin", `The US label lists this disease and amyloid among hearts more easily harmed, and says to avoid it in amyloid${r(12)}. In 69 amyloid patients at one hospital, 12% had suspected harm and no death was blamed on it. It asked for careful choice and close watching${r(13)}. Europe allows it with caution in amyloid with atrial fibrillation${r(2)}. The endomyocardial review still lists it for rate control${r(7)}`, `Do not start it in a district. With amyloid, avoid. Our ${P("cardiac-amyloidosis", "amyloid page")} says the same`],
["Blood thinner in atrial fibrillation", `Amyloid: recommended for all. Other stiff hearts: should be considered for all${r(2)}`, "Treat both the same unless bleeding risk is very high"],
["ACE inhibitor or ARB", `No proved gain, and low pressure is common${r(1)}. In Kerala, 9 of 33 children were on one${r(6)}`, "Not routine. Only if the squeeze has also fallen, and by a heart team"],
["Furosemide start for a child", `US label: 1 mg/kg into a vein, 2 mg/kg by mouth${r(11)}. Bhutan formulary: 1–2 mg/kg on one page, 0.5–1 mg/kg into a vein on its heart failure page${r(19)}. ${P("hf-child", "Heart failure in children")} in this app: 0.5–1 mg/kg`, "Use 0.5–1 mg/kg here, because a stiff heart is easily over-dried"],
["Implanted shock device", `Yes after a cardiac arrest or unstable rhythm. In children with fainting and poor heart blood flow it may be considered${r(2)}`, "Specialist choice"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>The story</h3>
<ul>
<li>Breathless on effort, tired, waking at night short of breath.</li>
<li>Swollen belly and legs, poor appetite, fullness after a few bites.</li>
<li>Palpitations, fainting, or a stroke from a clot.</li>
<li>Children: short breath on play, chest infections that keep coming back, poor growth, big belly, or fainting. In Kerala just over half came with short breath on effort and about 1 in 5 were found by chance.${r(6)}</li></ul>
<h3>Examination</h3>
<ul>
<li><b>Neck veins first.</b> They are high in heart disease and not in simple cirrhosis.</li>
<li>Large tender liver, ascites, swollen legs, wet lung bases.</li>
<li>Small pulse, low or normal blood pressure, extra heart sound, leaky valve murmur, loud second sound.</li>
<li>Right-sided endomyocardial fibrosis may cause <b>massive ascites with little or no leg swelling</b>.${r(7, 8)}</li></ul>
<h3>Clues to the cause</h3>
${tbl(["Clue", "Think of"], [
["Carpal tunnel on both sides, torn biceps, narrow spine canal, older person", `Transthyretin amyloid${r(1)}`],
["Large tongue, bruised eyelids, protein in urine, numb feet", "Light chain amyloid"],
["Bronze skin, diabetes, joint pain, low sex hormones, many transfusions", `Iron${r(1)}`],
["Burning hands and feet, small dark red skin spots, kidney disease", `Fabry${r(1)}`],
["Young person from a poor tropical area, high eosinophils", `Endomyocardial disease${r(1, 7)}`],
["Heart block, lung nodes, eye inflammation", "Sarcoid"],
["Weak muscles, high creatine kinase, family history", `Desmin or other gene disease${r(1)}`],
["Chest radiotherapy 10–15 years ago", `Radiation. The pericardium may be tight too${r(1)}`]])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
<p>The most important one is a tight pericardium, because an operation can cure it.</p>
${tbl(["Feature", "Restrictive heart", "Constrictive pericarditis"], [
["Past history", "Amyloid, iron, family, transfusions", "TB, heart surgery, radiation, pericarditis"],
["Kussmaul sign", `Usually absent${r(4)}`, "Often present"],
["Septal bounce with breathing on echo", "Usually absent", `Present: picks up 82%, right in 78%${r(5)}`],
["Change in mitral flow with breathing", "Small", `14.6% or more: picks up 71%, right in 82%${r(5)}`],
["Septal e′ on tissue Doppler", "Low, under 8 cm/s", `8 cm/s or more: picks up 83%, right in 90%. Less useful in the young${r(5)}`],
["Septal e′ compared with side wall e′", "Side wall is usually faster", `Ratio 0.88 or more: picks up 74%, right in 81%${r(5)}`],
["Backward flow in liver veins", `On breathing in${r(1)}`, "On breathing out"],
["NT-proBNP", `High. Middle value 1,775 pg/mL in an Indian study of 49${r(22)}`, `Lower: middle value 124. A cut-off of 459 was right in 88%, with overlap${r(22)}`],
["CT or MRI", "Scar or amyloid in muscle", `Thick or bright pericardium. Normal thickness in 18% of proved cases${r(23)}`],
["Catheter", "Little link between the two ventricles", `As one ventricle fills, the other is squeezed. This sign picked up 97%${r(24)}`]])}
<p class="small">"Picks up" is sensitivity and "right in" is specificity, for constriction, from 17 studies with 889 patients. Septal bounce plus a septal e′ of 9 cm/s or more was the strongest pair in a surgical study: 87% and 91%.${r(5, 14)}</p>
${tbl(["Other condition", "Clue"], [
[P("cirrhosis-adult", "Cirrhosis"), "Neck veins not raised, spider marks, small liver"],
["Heart failure with normal squeeze from high blood pressure", "Old, obese, diabetes, thick wall, milder filling change"],
[P("hypertrophic-cardiomyopathy", "Hypertrophic cardiomyopathy"), "Thick wall, family history, high voltage ECG"],
["Severe tricuspid leak, rheumatic valve disease", "Murmur, valve changes on echo"],
["Nephrotic syndrome", "Heavy protein in urine, puffy face, neck veins normal"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "What to look for", "Where"], [
["ECG", `Atrial fibrillation, tall or wide P waves, heart block, ST change. <b>Low voltage with a thick wall points to amyloid.</b> High voltage with a short PR points to storage disease${r(1)}`, "Every hospital"],
["Chest X-ray", "Wet lungs, large atria, normal-sized heart or not. Calcium around the heart points to constriction", "Every hospital"],
["Echo", "See the table below", "Referral hospital"],
["Blood count with <b>eosinophils</b>, kidney, liver, potassium, sugar, thyroid, BNP if possible", "Cause, and safe drug use", "District up"],
["Ferritin and transferrin saturation", `Iron${r(1)}: see ${P("iron-studies-interpretation", "iron tests")}`, "Referral"],
["Free light chains, blood and urine immunofixation", `<b>Before</b> a bone scan for amyloid. Light chain disease is urgent`, "Send out"],
["Urine protein, HIV, TB tests, stool for worms", "Other causes, and constriction", "District up"],
["Heart MRI", `Scar pattern, clot, iron (T2*), amyloid, pericardium${r(1, 2)}`, "Abroad or where available"],
["Catheter", `If the diagnosis is still in doubt. In <b>every child</b> at diagnosis and every 6–12 months for lung pressure${r(2)}`, "Heart centre"],
["Biopsy, gene test", `If the cause is unclear after scans, or a child or young adult, or a family pattern${r(2)}`, "Heart centre"]])}
<h3>Echo values</h3>
${tbl(["Finding", "Restrictive pattern"], [
["Ventricle size and squeeze", `Not enlarged. Squeeze normal or near normal${r(1)}`],
["Atria", `Both large. In Kerala all 33 children had this${r(6)}`],
["E/A ratio", `Above 1.5 in the Merck Manual${r(4)}. Average 1.7 in Kerala children${r(6)}`],
["Deceleration time", `Short${r(1)}. Average 86 ms in Kerala children${r(6)}`],
["e′ and E/e′", `e′ low, E/e′ high${r(1)}`],
["Tip of the ventricle", `Filled in, with a dimple or clot: endomyocardial fibrosis${r(7, 8)}`],
["Wall", "Thick and sparkling: think of amyloid. Thin: genes, iron, no cause found"],
["Vena cava", "Wide, with little change on breathing"]])}
<p class="small">In atrial fibrillation there is no A wave. Use the other signs.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Level", "Findings", "Action"], [
["Red: now", "Fainting, very low pressure, lung oedema, heart block, fast rhythm with low pressure, stroke, cold limb, clot in the heart", "Treat and transfer the same day"],
["Orange: within 1 week", "Ascites or oedema with high neck veins. New atrial fibrillation. Any child with the suspected pattern", "Echo and heart specialist"],
["Yellow: within 1 month", "Mild symptoms, stable, echo suggests stiffness", "Full work-up for cause"]])}
<p class="small">The times are practical advice.</p>
<h3>Worse signs</h3>
<p>Symptoms of heart failure, falling squeeze, very large left atrium, fainting, and chest pain or ST change in a child.${r(2)}</p>
<div class="calc" data-calc="rcmdiureticcheck"></div>
<p class="small">The low blood pressure limits in the tool (90 from age 12; 70 + 2 × age from 1 to 11 years; 70 in the first year) are common safety limits, not taken from a study of this disease.</p>
<h3>Referral from Bhutan</h3>
<ul>
<li>Send the echo clips, not only the report. Ask in the letter: "Constriction or restriction?"</li>
<li>Send ECG, eosinophil count, kidney tests, TB history, transfusion history and family tree.</li>
<li>Adults: national hospital first, then a heart centre in India for MRI, catheter, biopsy or surgery.</li>
<li>Children: ask for a centre that does heart transplant assessment, early, before lung pressure rises.</li></ul>
` },

{ id: "manage", title: "Management", html: `
<h3>First hour in acute breathlessness</h3>
<ol>
<li>Sit up. Oxygen if low. ECG, pressure, sugar, potassium, creatinine.</li>
<li>Furosemide, small first dose (see below). Look again at 1–2 hours: urine, pressure, breathing.</li>
<li>Avoid large fluid boluses <b>and</b> avoid large diuretic doses. Both can harm.</li>
<li>Fast rhythm with very low pressure: shock the heart as in ${P("af-adult", "atrial fibrillation")}.</li>
<li>Very slow pulse: pacing. These hearts cope badly with a slow rate.${r(1)}</li></ol>
<h3>Ongoing care</h3>
${tbl(["Step", "What to do", "Check"], [
["1. Water", `Loop diuretic at the lowest dose that keeps the patient comfortable. <b>Do not force it.</b>${r(1, 3)} Accept a little ankle swelling`, "Weight daily. Aim for slow loss, about 0.5–1 kg a day in adults (practical advice)"],
["2. Salt", "No added salt. Limit salted butter tea, pickles and noodles", "Talk to the cook of the house"],
["3. Spironolactone", `Helps ascites and keeps potassium${r(1, 7)}`, "Potassium within 1 week" + r(15)],
["4. Rhythm", `Keep normal rhythm if possible${r(1)}. Rate drugs in tiny doses only`, "Pulse and pressure after each change"],
["5. Clots", "Blood thinner for atrial fibrillation, flutter or a clot", "Kidney, blood count"],
["6. Cause", "See the next table", "Early"],
["7. Advanced care", "Transplant, surgery or palliative care", "Ask at diagnosis, not at the end"]])}
<h3>Treat the cause</h3>
${tbl(["Cause", "Treatment"], [
["Light chain amyloid", `Blood cancer team urgently. Four-drug treatment that includes daratumumab${r(1)}`],
["Transthyretin amyloid", `Tafamidis was tested in 441 people and lowered deaths${r(16)}. Not listed in Bhutan. Newer drugs are in use abroad`],
["Endomyocardial fibrosis", `Diuretic, blood thinner if atrial fibrillation or clot, good food. For severe cases, surgery to peel off the scar and repair or replace valves. In expert centres more than 60% were alive at 5–10 years. Scar returned in about 6–19%${r(7)}`],
["High eosinophils", `Find the cause: worms, drugs, blood cancer. Steroid in the active stage is a specialist choice. Rule out Strongyloides first. See ${P("hypereosinophilic-syndrome", "hypereosinophilic syndrome")}`],
["Iron", `Regular blood removal for haemochromatosis${r(2)}. Iron-binding drugs for transfusion iron, often after 10–20 transfusions${r(1)}. Early treatment can reverse it`],
["Sarcoid", `Steroid or other immune drugs, and rhythm care${r(1, 2)}`],
["Fabry or Pompe", `Enzyme replacement${r(2)}`],
["Drug", `Stop chloroquine or hydroxychloroquine if it is the cause, with the clinic that gave it${r(2)}`],
["TB or constriction found instead", P("constrictive-pericarditis", "Constrictive pericarditis") + ": TB treatment and surgery"]])}
<h3>Transplant</h3>
<p>It can be the only lasting treatment for gene-related or unexplained disease. Up to 40% of children already have high lung vessel resistance, and it can climb with no new symptoms. This is why every child needs early catheter tests.${r(2)}</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p><b>Under 18, weigh first.</b> Start low. Check again before every repeat.</p>
${tbl(["Medicine", "Adult", "Child", "Speed, limits and supply"], [
[dr("furosemide", "Furosemide") + " into a vein", `<b>20 mg</b>, up to 40 mg for wet lungs. Raise by 20 mg, not sooner than 2 hours${r(11, 19)}. In this disease, above 80 mg in one dose or 160 mg a day needs a heart specialist (practical limit). Label: 80 mg after 1 hour in lung oedema; formulary ceiling 1.5 g a day in resistant swelling${r(11, 19)}`, `<b>0.5–1 mg/kg</b>, not above 20–40 mg for the first dose. Not again within 2 hours. Bhutan formulary, 1 month–11 years: up to every 8 hours. Single maximum 40 mg, daily maximum 6 mg/kg${r(19)}. Premature baby: 1 mg/kg a day at most${r(11)}. 12 kg: 6–12 mg, daily maximum 72 mg`, `10 mg/mL. Give 20–40 mg over 1–2 minutes. Above 50 mg: infusion${r(19)}, not faster than <b>4 mg a minute</b>${r(11)}. Fast pushes can cause deafness${r(11)}. Not if no urine. Dialysis: only if urine is still passed, with the kidney team. District level up${r(20)}`],
[dr("furosemide", "Furosemide") + " by mouth", `20–40 mg once a day. Raise by 20–40 mg, not sooner than 6–8 hours${r(11)}. Label maximum 600 mg a day for severe swelling: specialist only${r(11)}`, `0.5–1 mg/kg once or twice a day, not above 40 mg a dose here. Ceiling in resistant swelling: 12 mg/kg or 80 mg a day, whichever is less${r(19)}, specialist only. 12 kg: 6–12 mg`, `40 mg tablet${r(20)}. For small children the pharmacy must make a liquid. Gut swelling can block uptake`],
[dr("spironolactone", "Spironolactone"), `25 mg once a day if potassium is 5.0 or less and eGFR above 50. Daily maximum for heart failure 50 mg${r(15, 19)}`, `1 mg/kg once a day. Used here up to 3 mg/kg a day and not above 50 mg. The formulary allows more in resistant ascites${r(19)}. 12 kg: 12.5 mg, half a tablet. Specialist`, `eGFR 30–50: 25 mg every other day${r(15, 19)}. Below 30, dialysis or potassium above 5.0: do not start. Not with potassium tablets. 25 mg, district level up${r(20)}`],
[dr("apixaban", "Apixaban") + " for atrial fibrillation", `5 mg twice daily (two 2.5 mg tablets). Use 2.5 mg twice daily if two of these: age 80 or more, 60 kg or less, creatinine 1.5 mg/dL or more${r(17)}. Daily maximum 10 mg`, "Not approved for this use. Children's heart centre decides", `Dialysis: the US label allows the usual dose, but proof of benefit is lacking${r(17)}. Not with metal valves. Severe liver disease: not recommended. Moderate: no dose advice${r(17)}, so check clotting when the liver is swollen. National and regional${r(20)}`],
[dr("warfarin", "Warfarin"), `If apixaban cannot be used, or with a metal valve or severe mitral narrowing. INR 2–3, as in ${P("af-adult", "atrial fibrillation")}`, "Specialist only", "Needs regular INR. Start low when the liver is swollen: it acts more strongly. Not in pregnancy without a specialist"]])}
<h3>Worked sums</h3>
<ul>
<li>Child, 12 kg: furosemide 0.5 × 12 = 6 mg, which is 0.6 mL of 10 mg/mL. Spironolactone 1 × 12 = 12 mg, so 12.5 mg.</li>
<li>Adult, 58 kg, aged 82, in atrial fibrillation: two of the three points, so apixaban 2.5 mg twice daily.</li></ul>
<h3>Usual heart drugs that need care</h3>
${tbl(["Drug", "Why", "Rule"], [
["Beta-blocker", `Output depends on pulse rate. Slowing it can cause low pressure${r(1)}`, "No routine use. If needed for fast atrial fibrillation: lowest dose, in hospital"],
["Diltiazem, verapamil", `Weaken the squeeze and slow the pulse. May worsen heart failure in amyloid${r(2)}`, "Avoid in amyloid and in low pressure"],
["ACE inhibitor, ARB, nitrate", `Lower the pressure that fills the heart. No proved gain${r(1)}`, "Not routine"],
[dr("digoxin", "Digoxin"), `Harm at usual blood levels, above all with amyloid${r(12)}. The Bhutan formulary forbids it in constrictive pericarditis${r(19)}`, "Do not start outside a heart unit. If already on it: kidney, potassium, ECG, and ask"],
["SGLT2 inhibitor", `Suggested by some sources${r(4)}. Good trials in this disease are lacking`, "Specialist choice. Stop when sick or not eating"],
["NSAID", "Holds salt and harms the kidney", "Avoid"],
["Large fluid bolus", "Floods the lungs", "Small amounts, then look again"]])}
<p>In children with amyloid or storage disease, drug doses for rhythm must come from a heart centre.</p>
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["Children", `More than half are at risk of death or transplant soon after diagnosis${r(2)}. In Kerala 67% were alive at 5 years and 48% at 10 years, but 18 of 33 were lost to follow-up, so this is too hopeful. Half of the 8 known deaths were sudden${r(6)}. In a French study of 53 children, those with muscle protein gene faults did worse${r(21)}. No competitive sport until seen. Screen brothers, sisters and parents`],
["Pregnancy", "High risk. Extra blood volume and a fast pulse are badly borne. Advice before pregnancy. Heart and obstetric team together. No warfarin, spironolactone or ACE inhibitor without a specialist"],
["Breastfeeding", "Furosemide can reduce milk. Apixaban: too little is known"],
["Older adults", "Think of transthyretin amyloid, above all in men with past carpal tunnel surgery. Falls and kidney injury follow over-drying"],
["Kidney disease", "Smaller room for error. No spironolactone below eGFR 30"],
["Dialysis", "Fluid is removed by dialysis. Go slowly: pressure falls easily"],
["Thalassaemia", `Ask about iron-binding treatment and heart MRI: ${P("beta-thalassaemia", "thalassaemia")}`],
["High altitude", "Low oxygen raises lung pressure. We found no study in this disease. Advise against new travel to high passes until stable"]])}
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>Worked case: a big belly that kept coming back</h3>
<p>A 41-year-old farm worker from Samtse, 52 kg, who spent his youth in coastal Kerala, has had ascites for 8 months. He drinks little. He was told that he has cirrhosis, and his belly has been drained three times. His legs are only slightly swollen. Pressure 102/70. Pulse 88 and irregular.</p>
<ol>
<li><b>The step that was missed:</b> his neck veins are up to the ear. Cirrhosis alone does not do this.</li>
<li><b>First tests:</b> ECG shows atrial fibrillation. Eosinophils 4%. Potassium 4.1, eGFR 74. Albumin and clotting near normal. HIV negative.</li>
<li><b>Two heart causes are likely:</b> TB constriction or a stiff heart.</li>
<li><b>Echo:</b> both atria very large, the right ventricle tip is filled in, leaky tricuspid valve, no septal bounce, septal e′ 5 cm/s. No clot. This is right-sided endomyocardial fibrosis.</li>
<li><b>Treatment:</b> furosemide 20 mg by mouth once a day, spironolactone 25 mg once a day (potassium under 5.0 and eGFR above 50). Apixaban: he is under 60 kg, but that is only one of three points, so 5 mg twice daily.</li>
<li><b>Day 3:</b> weight down 2 kg, pressure 98/66, creatinine unchanged. Dose kept, not raised.</li>
<li><b>Day 10:</b> dizzy on standing, pressure 86/60, creatinine up. Diuretics held for a day and restarted lower. He feels better with slightly swollen ankles.</li>
<li><b>Referral</b> to a heart centre in India about surgery, with echo clips.</li></ol>
<h3>Other situations</h3>
${tbl(["Situation", "What to do"], [
["Older man, thick wall on echo, small ECG waves", "Light chain tests first, then bone scan. " + P("cardiac-amyloidosis", "Cardiac amyloidosis")],
["Child of 6 with chest infections, big atria on echo", "Refer now for catheter and transplant advice. Small diuretic dose. Family screening"],
["Fast atrial fibrillation, 150 a minute, pressure 84/50", "Shock the heart under sedation. Do not give diltiazem"],
["Given 80 mg furosemide, now cold with no urine", "Too dry is likely. Stop diuretic. Small fluid trial with close watch. Call a specialist"],
["Thalassaemia, poor iron treatment, new breathlessness", "Urgent iron treatment in hospital by the specialist. Heart MRI if possible"],
["Past chest radiotherapy", "Both muscle and pericardium may be stiff. Surgery results are less good"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Group", "Outlook"], [
["Adults, no cause found, 94 people", `64% alive without transplant at 5 years. 85% would be expected at that age${r(4)}`],
["Adults with gene disease", `About 50% alive at 5 years in groups that included thick hearts with a stiff pattern${r(2)}`],
["Children, Kerala", `67% at 5 years, 48% at 10 years${r(6)}. More than half were lost to follow-up. The authors say true survival is lower`],
["Endomyocardial fibrosis, Kerala, 1980s", `37% alive at 10 years${r(8)}`]])}
${tbl(["Complication", "Watch for", "Act"], [
["Clot and stroke", "Atrial fibrillation, large atria, weak limb, cold leg", "Blood thinner. Emergency care"],
["Heart block", "Slow pulse, faint", "ECG, pacing"],
["Sudden death", "Fainting, chest pain, ST change in a child", "Urgent heart centre"],
["Liver scarring", "Long-lasting ascites, yellow eyes", "Control congestion. Check other liver causes"],
["High lung pressure", "Worse breathlessness, blue lips", "Echo, catheter"],
["Kidney injury", "Rising creatinine on diuretic", "Too dry or too wet? Examine before changing"],
["Wasting", "Thin arms, big belly", "Small, frequent meals with protein"]])}
` },

{ id: "followup", title: "Follow-up and counselling", html: `
<ul>
<li><b>After any dose change:</b> weight, pressure lying and standing, potassium and creatinine within 1 week.</li>
<li><b>Stable:</b> every 3 months, with ECG. Echo each year or if worse (practical advice).</li>
<li><b>Children:</b> catheter every 6–12 months${r(2)} at the heart centre.</li>
<li><b>Family:</b> ask about early heart failure, sudden death and pacemakers. First-degree relatives need ECG and echo if it may be inherited.</li></ul>
<h3>Tell the patient</h3>
<ul>
<li>Your heart squeezes but does not relax. Small changes in water matter.</li>
<li>Weigh yourself each morning. Come if you gain 2 kg in 3 days, or if you are dizzy or pass little urine.</li>
<li>In vomiting or diarrhoea, stop the water tablets for the day and call us.</li>
<li>Do not miss the blood thinner. Report black stool or heavy bleeding.</li>
<li>Gentle daily walking is good. Avoid heavy competition.</li>
<li>Avoid ibuprofen and diclofenac.</li></ul>
<p class="small">The weight rule and sick-day rule are practical advice used in heart failure care. See ${P("hf-adult", "heart failure in adults")}.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Ascites or oedema with raised neck veins", [
F.s("ECG, chest X-ray, eosinophils, kidney, potassium, then echo"), F.a,
F.d("Normal-sized ventricles with two large atria?"), F.a,
F.b([["No", F.s("Follow the other heart failure pages")], ["Yes", F.d("Septal bounce, septal e′ 8 cm/s or more, or thick pericardium?")]]), F.a,
F.b([["Yes", F.e("Constriction likely: TB tests, CT or MRI, surgeon")], ["No", F.s("Restriction likely: look for the cause")]]), F.a,
F.b([["Thick wall, low voltage", F.s("Amyloid tests, light chains first")], ["Filled-in tip", F.s("Endomyocardial disease")], ["High ferritin", F.s("Iron")], ["None", F.s("MRI, biopsy, genes")]])])}
${F.chart("Diuretic in a stiff heart", [
F.d("Wet and blood pressure not low?"), F.a,
F.b([["No", F.e("Do not give. Ask a specialist")], ["Yes", F.s("Adult 20 mg. Child 0.5 mg/kg")]]), F.a,
F.s("Check at 2 hours: urine, pressure, breathing"), F.a,
F.b([["Better", F.ok("Keep this dose")], ["Still wet, pressure fine", F.s("Raise one step")], ["Dizzy, pressure down", F.e("Hold. Too dry")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Better"], [
["Calling ascites \"cirrhosis\" without looking at the neck", "Curable constriction is missed", "Neck veins in every patient with ascites"],
["\"The echo is normal, the squeeze is 60%\"", "The problem is filling", "Ask about the atria and the filling pattern"],
["Large diuretic doses", "Low output and kidney injury", "Small steps, two-hour check"],
["Chasing the last bit of ankle swelling", "Over-drying", "Accept a little"],
["Digoxin by habit", "Poisoning risk, above all in amyloid", "Ask first"],
["Waiting for a stroke score", "Clots form early in large atria", "Plan a blood thinner at the first atrial fibrillation"],
["Bone scan before light chain tests", "Light chain disease is missed and kills in months", "Blood and urine tests first"],
["Late referral of a child", "Lung pressure closes the door to transplant", "Refer at diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the main fault in this disease?", `The heart cannot fill because it is stiff. The squeeze is normal or near normal.${r(1)}`)}
${qa("Student", "What is the typical echo picture?", `Ventricles that are not enlarged, two large atria, short deceleration time and a low e′.${r(1)}`)}
${qa("Student", "Name five causes.", "Amyloid, endomyocardial fibrosis, iron, sarcoid, and storage disease such as Fabry. Also radiation and genes.")}
${qa("Intern/MO", "Why can a beta-blocker make the patient worse?", `The stroke is fixed, so output depends on rate. Slowing the pulse lowers output.${r(1)}`)}
${qa("Intern/MO", "First furosemide dose into a vein for a 12 kg child?", "0.5 × 12 = 6 mg, which is 0.6 mL of 10 mg/mL, over 1–2 minutes. Look again at 2 hours.")}
${qa("Intern/MO", "Potassium is 5.3. Start spironolactone?", `No. The limit to start is 5.0.${r(15)}`)}
${qa("Intern/MO", "A man of 41 weighs 52 kg, has atrial fibrillation and normal creatinine. Apixaban dose?", `5 mg twice daily. He has only one of the three points for a lower dose.${r(17)}`)}
${qa("Specialist", "Best single echo value for constriction against restriction?", `Septal e′ of 8 cm/s or more: sensitivity 83%, specificity 90%.${r(5)}`)}
${qa("Specialist", "Why does every child need a catheter test early?", `Up to 40% have raised lung vessel resistance and it can rise with no symptoms. This affects transplant.${r(2)}`)}
${qa("Specialist", "What does surgery offer in endomyocardial fibrosis?", `In expert centres, over 60% alive at 5–10 years. Risks are heart block, bleeding and low output, and scar returns in about 6–19%.${r(7)}`)}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rapezzi C, et al. Restrictive cardiomyopathy: definition and diagnosis. Eur Heart J 2022. ${D("10.1093/eurheartj/ehac543")}</li>
<li id="ref-2">Arbelo E, et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J 2023;44:3503. ${D("10.1093/eurheartj/ehad194")}</li>
<li id="ref-3">Bart NK, et al. Cardiac amyloidosis in older adults with a focus on frailty. JACC Adv 2025. ${D("10.1016/j.jacadv.2025.101784")}</li>
<li id="ref-4">Merck Manual Professional. Restrictive cardiomyopathy. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/cardiomyopathies/restrictive-cardiomyopathy" target="_blank" rel="noopener">link</a></li>
<li id="ref-5">Diaz-Arocutipa C, et al. Echocardiographic criteria to differentiate constrictive pericarditis from restrictive cardiomyopathy. CJC Open 2023. ${D("10.1016/j.cjco.2023.06.002")}</li>
<li id="ref-6">Kawoos GM, et al. Restrictive cardiomyopathy in children at a South Indian centre: three decades. Ann Pediatr Cardiol 2025;18:33. ${D("10.4103/apc.apc_169_24")}</li>
<li id="ref-7">Adhikari S, et al. A narrative review on endomyocardial fibrosis. Cureus 2025. ${D("10.7759/cureus.96651")}</li>
<li id="ref-8">Vijayaraghavan G, Sivasankaran S. Tropical endomyocardial fibrosis in India: a vanishing disease! Indian J Med Res 2012;136:729. <a href="https://europepmc.org/article/PMC/PMC3573593" target="_blank" rel="noopener">link</a></li>
<li id="ref-9">Sivasankaran S. Restrictive cardiomyopathy in India: the story of a vanishing mystery. Heart 2009;95:9. ${D("10.1136/hrt.2008.148437")}</li>
<li id="ref-10">Seth S, et al. Clinico-pathological evaluation of restrictive cardiomyopathy in India. Eur J Heart Fail 2004;6:723. ${D("10.1016/j.ejheart.2003.11.009")}</li>
<li id="ref-11">US Food and Drug Administration. Furosemide injection and tablets, prescribing information (read Jan 2027).</li>
<li id="ref-12">US Food and Drug Administration. Digoxin, prescribing information (read Jan 2027).</li>
<li id="ref-13">Donnelly JP, et al. Digoxin use and toxicity in cardiac amyloidosis. Am J Cardiol 2020. ${D("10.1016/j.amjcard.2020.07.034")}</li>
<li id="ref-14">Welch TD, et al. Echocardiographic diagnosis of constrictive pericarditis: Mayo Clinic criteria. Circ Cardiovasc Imaging 2014. ${D("10.1161/circimaging.113.001613")}</li>
<li id="ref-15">US Food and Drug Administration. Spironolactone tablets, prescribing information (read Jan 2027).</li>
<li id="ref-16">Maurer MS, et al. Tafamidis treatment for transthyretin amyloid cardiomyopathy. N Engl J Med 2018. ${D("10.1056/nejmoa1805689")}</li>
<li id="ref-17">US Food and Drug Administration. Apixaban, prescribing information (read Jan 2027).</li>
<li id="ref-18">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (searched; no section on this disease).</li>
<li id="ref-19">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: furosemide, spironolactone, digoxin.</li>
<li id="ref-20">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-21">Gardin C, et al. Prognosis of pediatric restrictive cardiomyopathy: more severe in sarcomeric variants. Front Genet 2025. ${D("10.3389/fgene.2025.1659218")}</li>
<li id="ref-22">Parakh N, et al. NT-proBNP in constrictive pericarditis and restrictive cardiomyopathy. Indian Heart J 2015. ${D("10.1016/j.ihj.2015.02.008")}</li>
<li id="ref-23">Talreja DR, et al. Constrictive pericarditis with normal pericardial thickness. Circulation 2003. ${D("10.1161/01.cir.0000087606.18453.fd")}</li>
<li id="ref-24">Talreja DR, et al. Constrictive pericarditis in the modern era: catheter criteria. J Am Coll Cardiol 2008. ${D("10.1016/j.jacc.2007.09.039")}</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Item", "Status", "Note"], [
["Needed parts read in the full text", "<span class='pass'>Yes</span>", "1, 2, 4–8, 11, 12, 15, 17–21. In 3, only the parts on diuretics"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "9, 10, 13, 14, 16, 22, 23, 24"],
["Furosemide", "<span class='pass'>Checked</span>", "US label against the Bhutan formulary. Our start dose is at the low end, for a stated reason. The child daily maximum is from the formulary's heart failure page"],
["Spironolactone for a child", "<span class='flag'>Weak proof</span>", "The US label says it is not proved in children. The dose rests on the Bhutan formulary and our child heart failure page. The 3 mg/kg limit is set lower than the formulary"],
["Limits set by us", "<span class='flag'>Practical</span>", "80 mg single and 160 mg daily furosemide before asking a specialist, weight loss of 0.5–1 kg a day, referral times, blood pressure limits"],
["Lines without a number", "<span class='flag'>General knowledge</span>", "Parts of the clue, comparison and advice tables. No dose depends on them"],
["Warfarin target", "<span class='flag'>From this app</span>", "INR 2–3 is from our atrial fibrillation page"],
["Bhutan figures", "<span class='flag'>Not available</span>", "No local count found"],
["Calculator", "<span class='pass'>Tested</span>", "rcmdiureticcheck"]], "qc")}
` }
]
});
})();
