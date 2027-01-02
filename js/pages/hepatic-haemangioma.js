/* Hepatic haemangioma — adults, and infants with liver haemangiomas */
registerPage({
id: "hepatic-haemangioma",
title: "Liver Haemangioma (Harmless Blood Vessel Lump)",
subtitle: "Adults: confirm by scan and leave it alone. Babies: a different disease that can harm heart and thyroid",
age: "Adults and infants", specs: ["gi", "surg", "medicine", "paeds", "neo", "obg"],
keywords: ["hepatic haemangioma", "liver hemangioma", "haemangioma of the liver", "cavernous haemangioma", "giant haemangioma", "incidental liver lump", "bright spot on liver ultrasound", "hyperechoic liver lesion", "Kasabach-Merritt", "ruptured haemangioma", "infantile hepatic haemangioma", "hepatic hemangioendothelioma", "consumptive hypothyroidism", "propranolol", "Hemangeol", "Hemangiol", "liver lesion pregnancy"],
related: ["focal-liver-lesions","hepatocellular-adenoma","hcc-adult","kasabach-merritt-phenomenon","infantile-haemangioma","phace-syndrome","hepatomegaly-approach","hepatosplenomegaly-child","hepatoblastoma","neuroblastoma","congenital-hypothyroidism","polycystic-liver-disease","major-haemorrhage","dic-adult","abdominal-compartment-syndrome","hydatid"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">In adults this is the commonest harmless lump in the liver, usually found by chance. It is not cancer and does not become cancer. Most people need one good scan, a clear explanation and nothing more. In babies, "liver haemangioma" is a different disease: it can grow fast, strain the heart and use up thyroid hormone.</p>
<div class="glance">
<div><h4>How common</h4><p>About 5% of adults on scans.${r(1)}</p></div>
<div><h4>Ultrasound sign</h4><p>Even, bright, sharp-edged lump under 3 cm, with no dark rim.${r(1)}</p></div>
<div><h4>CT or MRI sign</h4><p>Bright nodules at the edge, filling slowly to the centre.${r(1, 2)}</p></div>
<div><h4>Biopsy</h4><p>Avoid. It can bleed and is rarely needed.${r(3, 4)}</p></div>
<div><h4>Follow-up scans</h4><p>None when typical and the liver is healthy.${r(1, 4)}</p></div>
<div><h4>Cirrhosis or hepatitis B</h4><p>Think liver cancer first. Scan again every 3–6 months for at least a year.${r(3)}</p></div>
<div><h4>Operate</h4><p>For bleeding, clotting trouble, pressure on organs, or unclear diagnosis. Not for size alone.${r(5)}</p></div>
<div><h4>Baby</h4><p>TSH, free T4 and a heart check. Propranolol by a specialist.${r(8, 9)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on this lump. In the 2025 medicines list, propranolol is supplied only as a 40 mg tablet, and thyroxine as 25 and 50 microgram tablets; all reach district hospitals. There is no propranolol liquid. Gadobenate, an MRI contrast, is for the national referral hospital. Sirolimus was not found.${r(21)} Chronic hepatitis B is not rare here, so check it before you call a bright spot harmless. No Bhutan figures were found for this lump. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
${tbl(["Question", "Adults", "Babies"], [
["What is it?", "A tangle of slow, wide blood channels, more like a vein malformation than a growth", `A true growth of vessel cells, like the red skin haemangioma${r(8)}`],
["How common?", `0.4–20%, about 5% on scans${r(1)}`, `Rare. Perhaps 1 in 200,000 children a year have a known one; silent ones are missed${r(8)}`],
["Who?", `Women more than men; most found at 30–50 years${r(1)}`, `Girls twice as often; 90% found before 6 months${r(8)}`],
["Number and size", `Usually one, under 4 cm${r(1)}`, "One, several, or most of the liver"],
["Becomes cancer?", `No case recorded${r(6)}`, "No, but a cancer can look like it"],
["Natural course", "Stays or grows slowly", "Grows for months, then shrinks"]])}
<h3>"Giant" has no fixed size</h3>
<p>Papers use 4, 5 or 10 cm.${r(5)} Size describes the lump; it does not decide the treatment.</p>
<h3>The three kinds in babies</h3>
<p>Older papers call them "hemangioendothelioma". Experts now advise against that word here.${r(7)}</p>
${tbl(["Kind", "Picture", "Risk"], [
["Focal (congenital)", "One lump, full size at birth, shrinks alone", `Sometimes heart strain or a short fall in platelets. Does not use up thyroid hormone${r(8)}`],
["Several (multifocal)", "Round lumps with normal liver between", `Most silent. Some cause heart failure or low thyroid${r(8)}`],
["Diffuse", "Almost the whole liver replaced", `Tense belly, breathing trouble, severe low thyroid. Deaths about 38%, against 9% with several lumps${r(8)}`]])}
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<h3>Adults</h3>
<p>The channels slowly widen. Growth is common but small. In 123 patients followed for a mean of 3.7 years, 39% of lumps grew by at least 5%. Those under 3 cm hardly changed, and those of 5 cm or more grew about 0.37 cm a year.${r(5)} In 236 Chinese patients 61% grew, fastest at 8–10 cm and under age 30.${r(2, 5)} Growth alone does not mean cancer, but a lump that grows needs a second look at the diagnosis.</p>
<h3>Babies</h3>
${F.chart("How a baby's liver haemangioma causes harm", [
F.s("Vessel cells multiply in the first weeks of life"), F.a,
F.b([["Blood short-cuts through the liver", F.s("Heart pumps too much: high-output heart failure")], ["Tumour enzyme breaks down T4 and T3", F.s("Low thyroid in spite of a normal gland and a normal birth screen")], ["Liver swells", F.s("Tense belly, poor breathing, poor blood return")]]), F.a,
F.e("Without treatment: shock, brain harm or death"), F.a,
F.ok("With treatment most shrink, and the heart and thyroid recover")])}
<p>The enzyme is type 3 deiodinase. The congenital (focal) kind does not make it.${r(8)}</p>
<h3>Two meanings of Kasabach–Merritt</h3>
<p>Our <a href="#/d/kasabach-merritt-phenomenon">Kasabach–Merritt page</a> uses the strict meaning: very low platelets and fibrinogen from two rare vascular tumours in babies, not from ordinary haemangiomas. Papers on adults use the same name for clotting trouble inside a very large liver haemangioma. It is very rare. The adult problem is treated by removing or shrinking the lump; sirolimus and steroid have done little.${r(5)} Babies with liver haemangiomas can also have a mild, short fall in platelets, which is not the strict phenomenon.${r(8)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Is ultrasound enough?", `Europe: yes, if typical, under 3 cm and the liver is healthy${r(1)}. United States: confirm with contrast CT or MRI${r(4)}. Brazil: scan may be skipped in expert centres without risk factors${r(4)}`, "Under 3 cm, typical, no cancer, no cirrhosis, no hepatitis B: ultrasound can be enough. Otherwise one contrast scan"],
["Scan again?", `Europe and United States: no for typical lumps. Brazil: ultrasound once or twice a year over 5 cm${r(4)}. A review suggests 6–12 months over 5 cm${r(2)}`, "None up to 5 cm. Over 5 cm: one scan at 6–12 months is fair, then stop if stable (practical choice)"],
["Biopsy?", `United States and Brazil: avoid. Europe: not forbidden if scans fail and normal liver lies between the lump and the surface; accuracy 96%${r(1, 4)}`, "Not in Bhutan without a liver specialist. MRI first"],
["Operate for size?", `The 2014 United States guideline says no treatment for a silent lump of any size, yet adds that surgery can be considered over 10 cm${r(4, 5)}`, "No surgery for size alone"],
["Pill and pregnancy?", `All three guidelines: not forbidden${r(1, 4)}. A review says growth has been seen with oestrogen and in pregnancy${r(6)}`, "Allowed. Tell patients with a large lump what to watch for"],
["How many skin haemangiomas before a liver scan in a baby?", `5 or more, in the American guideline and a study of 1,656 children${r(11, 12)}`, "5 or more, or a big liver with any number"]])}
<p>This agrees with our <a href="#/d/focal-liver-lesions">liver lump page</a>: no follow-up in a healthy liver, and close scans in cirrhosis or hepatitis B.</p>
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Adults</h3>
<p>Most have no symptoms. Large lumps can cause dull pain or fullness on the right, early fullness after food, or nausea.${r(2)} But look for another cause first. In one series of 87 patients with pain, 54% had another disease. Of 14 treated for the haemangioma, half still had pain.${r(2)}</p>
${tbl(["Finding", "Meaning"], [
["Sudden severe pain, fainting, pale, swollen belly", "Rupture or bleeding inside the lump"],
["Jaundice, vomiting, leg swelling", "Pressure on bile duct, stomach or main vein"],
["Bruises, bleeding gums, low platelets", "Clotting trouble, or cirrhosis"],
["Fever without infection, large lump", "Clot and dead tissue inside. Exclude infection first"],
["Weight loss, hard liver, past cancer", "Not a haemangioma until shown"]])}
<h3>Babies</h3>
<ul>
<li>Five or more small red skin lumps, a growing belly, or a liver found too big.</li>
<li>Fast breathing, sweating at feeds, poor weight gain, pale skin: heart failure.</li>
<li>Sleepy, cold, constipated, floppy, puffy face: low thyroid. The birth screen may have been normal.</li>
<li>Tense belly with hard breathing and little urine: see <a href="#/d/abdominal-compartment-syndrome">abdominal compartment syndrome</a>.</li></ul>
<p>In 42 babies with several liver lumps, 86% had skin haemangiomas, but only 64% had five or more. Symptoms were present in 29%.${r(9)} So few or no skin marks do not exclude it.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Adult condition", "Scan clue", "Setting"], [
[`<a href="#/d/hcc-adult">Liver cancer (HCC)</a>`, "Bright early, then darker than liver (washout)", "Cirrhosis, hepatitis B"],
["Spread from another cancer", "Many lumps, ring edge, dark rim on ultrasound", "Past cancer, weight loss"],
[`<a href="#/d/hepatocellular-adenoma">Adenoma</a>`, "Fat or blood inside, even early brightness", "Young woman, pill, anabolic steroid"],
["Focal nodular hyperplasia", "Even early brightness, central scar", "Young woman; no treatment"],
["Simple cyst", "Black on ultrasound, no wall", "No treatment"],
[`<a href="#/d/hydatid">Hydatid cyst</a>`, "Wall, daughter cysts", "Dogs, livestock. No needle"],
[`<a href="#/d/liverabscess-adult">Abscess</a>`, "Thick edge, fluid", "Fever, pain"],
["Angiosarcoma", "Odd, growing, patchy", "Very rare; bleeds on biopsy"],
["Focal fat", "Map-like, no mass effect", "Fatty liver"]])}
${tbl(["Baby condition", "Clue", "Test"], [
[`<a href="#/d/hepatoblastoma">Hepatoblastoma</a>`, "Single mass, AFP very high or rising", "AFP read against age; MRI"],
[`<a href="#/d/neuroblastoma">Neuroblastoma</a> spread`, "Big liver, bluish skin lumps, adrenal mass", "Urine catecholamines, adrenal scan"],
["Kaposiform tumour", "Firm purple mass, platelets very low", "Kasabach–Merritt page"],
["Vessel malformation", "Short-cut vessels, no mass", "Doppler"]])}
<p>AFP is naturally very high at birth and falls to near adult level by 8–9 months.${r(8)} Do not use the adult normal range in a baby.</p>
` },

{ id: "invest", title: "Investigations", html: `
<h3>Adults</h3>
${tbl(["Test", "Typical result", "Strength and limits"], [
["Ultrasound", `Even, bright, under 3 cm, sharp edge, brighter behind it, no dark rim${r(1)}`, `Finds 97%, but specificity only 60%: cancers can look alike${r(2)}. In a fatty liver the lump may look dark`],
["CT with contrast, three phases", "Broken ring of bright nodules at the edge, as bright as the aorta, filling inwards", "Very small lumps may fill at once. X-ray dose"],
["MRI with contrast", `Very bright on T2, dark on T1, same filling pattern${r(1, 2)}`, `Best test: sensitivity 90–100%, specificity 91–99%${r(2)}. Liver-specific contrast can give a false washout${r(1)}`],
["Contrast ultrasound", "Edge nodules filling inwards", "Few centres"],
["Blood tests", "Normal liver tests", "Platelets, INR and fibrinogen if large. Hepatitis B and C once. AFP only with liver disease or an unclear scan"],
["Biopsy", "—", "Last choice, by a specialist, never as a quick answer"]])}
${box("red", "Before you say harmless", `<p>Ask four things: cirrhosis? hepatitis B? past or present cancer? typical on the scan? Any "yes" to the first three, or "no" to the last, needs a contrast CT or MRI.</p>`)}
<h3>Babies</h3>
${tbl(["Test", "When", "Why"], [
["Liver ultrasound with Doppler", `5 or more skin haemangiomas, big liver, unexplained heart failure or low thyroid. If normal before 1 month of age, repeat at 2 months${r(8)}`, "Number, size, short-cut vessels"],
["TSH, free T4, and T3 if TSH is high", "At diagnosis and again while the lumps grow, above all with diffuse disease", `12.9% of babies found by screening had low thyroid${r(8)}. TSH can pass 100`],
["Heart scan and ECG", `Many lumps, diffuse disease, short-cut vessels, or any heart sign${r(8)}`, "Heart strain; safe start of propranolol"],
["Full blood count, INR, fibrinogen", "At diagnosis", "Anaemia, low platelets"],
["AFP", "At diagnosis, then follow the fall", "Hepatoblastoma"],
["MRI", "Unclear scan or before a procedure", "Needs sedation"]])}
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Adult group", "Action"], [
["Shock or sudden severe pain", "Emergency: treat as bleeding, transfer with blood"],
["Low platelets or fibrinogen, jaundice, vein pressure, fast growth", "Call the liver surgery team this week"],
["Not typical, cirrhosis, hepatitis B, past cancer", "Contrast CT or MRI within weeks"],
["Over 5 cm or lasting pain with no other cause", "Clinic referral"],
["Typical, 5 cm or less, no symptoms", "Explain and discharge"]])}
${tbl(["Baby group", "Action"], [
["Heart failure, hard breathing, tense belly, bleeding, TSH high", "Same-day transfer to a children's intensive care unit"],
["Diffuse disease, even if well", "Urgent specialist treatment"],
["Several lumps, well, normal heart and thyroid", "Specialist plan; scans every month at first"],
["5 or more skin haemangiomas, no scan yet", "Ultrasound within days"]])}
<p>The time limits are practical advice.</p>
<h3>Adult helper</h3>
<div class="calc" data-calc="livhaemcalc"></div>
<h3>Baby helper: checks and propranolol dose</h3>
<div class="calc" data-calc="ihhpropcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>Adults</h3>
${F.chart("Bright lump found in an adult liver", [
F.d("Cirrhosis, hepatitis B, cancer, or not typical?"), F.a,
F.b([["Yes", F.s("Contrast MRI or CT")], ["No", F.d("Under 3 cm and typical?")]]), F.a,
F.b([["Yes", F.ok("No symptoms: explain and stop")], ["No", F.s("One contrast MRI or CT")]]), F.a,
F.d("Haemangioma confirmed. Symptoms or complications?"), F.a,
F.b([["None", F.ok("No treatment. Over 5 cm: one more scan at 6–12 months")], ["Pain", F.s("Look for ulcer, stones, reflux, bowel disease first")], ["Bleeding, clotting trouble, pressure, growth", F.e("Liver surgery team")]])])}
${tbl(["Treatment", "For", "What is known"], [
["Leave alone", "Nearly everyone", "Safe"],
["Shelling out the lump (enucleation)", "Lump near the surface", `In 1,384 patients: less blood loss and fewer complications than cutting out a part of the liver${r(5)}`],
["Liver resection", "Deep or very large lump", "Larger operation"],
["Blocking the artery (embolisation)", "Bleeding, or to shrink before surgery", `Helps for a time; fever, liver abscess and liver failure are known harms${r(2)}`],
["Heat probe", "Selected lumps", `Over 10 cm: many complications, including kidney injury${r(2, 5)}`],
["Transplant", "Almost never", "Cannot be removed and life at risk"]])}
<h3>Rupture</h3>
<p>Very rare. In 1,067 people with a haemangioma, 5 bled without injury (0.47%); all had lumps of 4 cm or more, and 4 of the 5 stuck out from the liver.${r(5)} In older case reports 36% of those operated on died.${r(13)}</p>
<ol>
<li><b>First minutes</b> (these steps are usual emergency care)<b>:</b> oxygen, two large cannulas, cross-match, call surgeon, anaesthetist and intervention team. Follow <a href="#/d/major-haemorrhage">major haemorrhage</a>.</li>
<li><b>First 30 minutes:</b> bedside ultrasound for free fluid. ${dr("blood_products")} early. Keep warm. Check fibrinogen.</li>
<li><b>Stable enough:</b> contrast CT.</li>
<li><b>Stop the bleeding:</b> embolisation first where possible, then planned surgery. In one review none of the 4 treated this way died.${r(13)} If there is no such service and the patient is dying, the surgeon packs the liver and transfers.</li>
<li><b>Do not</b> put a needle into the lump.</li></ol>
<h3>Clotting trouble in an adult</h3>
<p>Platelets, INR, fibrinogen, D-dimer. Look for cirrhosis, sepsis and drugs. Replace for bleeding or before a procedure, not to treat a number. Definite control means removing or shrinking the lump.${r(5)} In five patients treated by surgery, mean blood loss was 3.2 litres and none died.${r(14)} This needs a large centre.</p>
<h3>Babies</h3>
${F.chart("Baby with liver haemangiomas", [
F.s("Ultrasound with Doppler, TSH, free T4, blood count, AFP, heart check"), F.a,
F.d("Heart failure, tense belly, TSH high, or diffuse disease?"), F.a,
F.b([["Yes", F.e("Intensive care: propranolol if the heart specialist agrees, thyroid hormone, sometimes steroid or embolisation")], ["No, several lumps", F.s("Watch: scan monthly until stable, then every 3 months")], ["One lump, full size at birth", F.ok("Watch. Propranolol is unlikely to help")]]), F.a,
F.s("Growing or new signs: start treatment"), F.a,
F.ok("Stop treatment slowly after the lumps shrink")])}
<p>In 42 babies, 28 had no treatment for the liver and did well. Scans were monthly until stable, then every 3 months until the lumps were gone. Propranolol made lumps clear faster than no treatment; steroid did not. Two treated babies died, both from severe disease.${r(9)} No trial has compared treatments.${r(8)}</p>
<h3>Where in Bhutan</h3>
${tbl(["Place", "What can be done"], [
["Primary health centre", "Count a baby's skin lumps, feel the liver, check breathing and feeding, refer. Calm an adult who has a harmless report"],
["District hospital", "Ultrasound, hepatitis B test, platelets. Baby: TSH sample, heart rate, blood pressure. Resuscitate bleeding"],
["Regional hospital", "Contrast CT where working, blood"],
["JDWNRH", "MRI, children's and newborn intensive care, surgery. Ask about embolisation and referral abroad"]])}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p><b>Adults:</b> no medicine treats this lump. Propranolol is not a treatment for the adult kind. For pain use simple tablets while you look for the cause.</p>
<h3>Propranolol for babies: specialist only</h3>
${tbl(["Scheme", "Start", "Step up", "Target and ceiling"], [
["Hospital guideline (London)", `1 mg/kg a day in 3 doses${r(15)}`, "After 1 week", "2 mg/kg a day in 3 doses"],
["Used in liver disease (China)", "Stepwise", "—", `2 mg/kg a day in 3 doses${r(9)}`],
["American children's guideline, skin haemangioma", "—", "—", `2–3 mg/kg a day${r(11)}`],
["Label for ready-made liquid, age 5 weeks to 5 months at start", `0.6 mg/kg twice a day, at least 9 hours apart${r(16)}`, "1.1 mg/kg twice a day after 1 week", "1.7 mg/kg twice a day after 2 weeks (3.4 mg/kg a day), for 6 months"]])}
<p>A safe reading of these: start ${dr("propranolol")} at 1 mg/kg a day, go to 2 mg/kg a day after a week, and let only the specialist go to 3 mg/kg a day. In three equal doses, the highest single dose is then 1 mg/kg. Treat for at least 6 months, often to 12 months of age.${r(11)} Case reports used 1–3 mg/kg a day for liver disease.${r(17)}</p>
<p><b>Worked sum.</b> Baby of 5 kg. Week 1: 1 × 5 = 5 mg a day = 1.67 mg three times a day. From week 2: 10 mg a day = 3.33 mg three times a day. Ceiling: 15 mg a day, 5 mg a dose. With the ready-made liquid of 4.28 mg/mL, 3.33 mg is 0.78 mL. Liquids differ: read the strength on your bottle.</p>
${box("red", "Propranolol safety", `<ul>
<li>Give during or just after a feed. <b>Miss the dose if the baby is not feeding or is vomiting:</b> low blood sugar can cause fits.</li>
<li>Check heart rate and blood pressure for 2 hours after the first dose and each increase. Stop if the heart rate is under 80 or systolic pressure under 50.</li>
<li>Do not use: under 2 kg, corrected age under 5 weeks, asthma or wheeze, heart block, heart failure that is not controlled.</li>
<li>Steroid at the same time raises the risk of low sugar.</li>
<li>Large patch on the face: check for <a href="#/d/phace-syndrome">PHACE</a> first, because of stroke.${r(16)}</li></ul>`)}
<p>Heart failure is the hard case: the label forbids propranolol when it is not controlled, yet in one baby it was used with digoxin and spironolactone and the heart improved within a week.${r(9)} Only a children's heart specialist in intensive care should decide.</p>
<p>In Bhutan only the 40 mg tablet is listed. Do not guess with tablet pieces. A pharmacist must make a liquid, write its strength and expiry date, and give an oral syringe.</p>
<h3>Thyroid hormone for babies</h3>
<p>${dr("thyroxine")} by mouth, by a children's hormone specialist. This is not ordinary <a href="#/d/congenital-hypothyroidism">congenital hypothyroidism</a>: the tumour destroys the hormone. Three babies needed 10–15 micrograms/kg a day.${r(17)} In a review of 64 cases the mean highest dose was 24 micrograms/kg a day, with a range of 1–110, and 29% also needed liothyronine.${r(18)} No standard dose or safe maximum exists. Test often, and cut the dose quickly as the lumps shrink, or the baby will get too much.</p>
<h3>Other treatments for babies</h3>
<p>Prednisolone was the first choice before propranolol; 25–33% did not respond.${r(8)} Vincristine, sirolimus and embolisation are for specialist centres. No dose is given here. Live vaccines must be discussed when a baby is on high-dose steroid.</p>
` },

{ id: "populations", title: "Special populations", html: `
<h3>Pregnancy</h3>
<p>Not forbidden.${r(1)} The obstetric team decides on the birth. Growth in pregnancy has been reported, and a rupture at 33 weeks.${r(19)} These are single cases. For a large lump (over 5 cm): one scan before or early in pregnancy, tell the labour team, avoid blows to the belly, and teach the warning signs. One of the three guidelines advises monitoring large lumps in pregnancy.${r(4)} The European one does not ask for it, but notes reports of clotting trouble in pregnancy with lumps over 5 cm.${r(1)} So check platelets too.</p>
<h3>Contraception and hormone treatment</h3>
<p>The European and American guidelines do not forbid the pill.${r(1, 4)} First be sure it is not an <a href="#/d/hepatocellular-adenoma">adenoma</a>, where oestrogen must stop. With a very large or growing lump, a method without oestrogen is a sensible choice. One old report links oestrogen treatment with regrowth in 3 women.${r(10)}</p>
<h3>Cirrhosis and hepatitis B</h3>
<p>A new lump is liver cancer until contrast imaging shows otherwise. If it looks like a haemangioma, scan every 3–6 months for at least 1 year.${r(3)}</p>
<h3>People with cancer</h3>
<p>Confirm with MRI before chemotherapy or surgery is changed because of the lump. Do not biopsy first.</p>
<h3>Blood thinners and sport</h3>
<p>No good evidence was found that a small haemangioma forbids blood thinners or sport. With a large lump at the liver edge, avoid contact sport and discuss.</p>
<h3>Premature babies</h3>
<p>In one series 29% of affected babies were premature.${r(9)} Use corrected age for propranolol.</p>
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
${tbl(["Scene", "What to do"], [
["2 cm bright spot, healthy 35-year-old", "Hepatitis B test. If negative and typical: explain and stop"],
["2 cm bright spot, hepatitis B", "Three-phase CT or MRI now; then every 3–6 months for a year"],
["7 cm typical lump, mild upper pain", "Treat the stomach, look for stones. Lump is often not the cause"],
["12 cm lump, platelets 60", "INR, fibrinogen, D-dimer, call liver surgery"],
["Asks to have it removed from fear of cancer", "It does not become cancer. Surgery carries more risk than the lump"],
["Baby with 9 skin haemangiomas", "Liver ultrasound, TSH, heart check this week"]])}
<h3>Worked case: a baby who stopped gaining weight</h3>
<p>A girl of 10 weeks, born at term, weighs 4.5 kg. Her birth thyroid screen was normal. Her mother says she sweats at feeds, sleeps a lot and is constipated. She has 8 small red skin lumps. Liver 5 cm below the ribs. Heart rate 176, breathing 62, oxygen 96%.</p>
<p><b>Question 1.</b> What links all of this? <b>Answer.</b> Liver haemangiomas with heart strain and low thyroid.</p>
<p><b>Question 2.</b> Tests today? <b>Answer.</b> Ultrasound with Doppler, TSH and free T4, blood count, glucose, fibrinogen, AFP, heart scan. TSH is 92. The liver has many lumps with little normal liver between.</p>
<p><b>Question 3.</b> The birth screen was normal. Can she have low thyroid? <b>Answer.</b> Yes. The tumour grew after birth and breaks down the hormone.</p>
<p><b>Question 4.</b> Start propranolol in the ward? <b>Answer.</b> No. She has signs of heart failure. Transfer today to intensive care, where heart and hormone specialists start treatment together.</p>
<p><b>Question 5.</b> The heart settles. What is the starting dose? <b>Answer.</b> 1 mg/kg a day = 4.5 mg a day = 1.5 mg three times a day after feeds, with checks for 2 hours. After a week: 9 mg a day = 3 mg three times a day.</p>
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Group", "Problem", "How often"], [
["Adults", "Rupture without injury", `0.47% of 1,067 imaged hospital patients; 3.2% of those with lumps of 4 cm or more${r(5)}. General risk is likely lower`],
["Adults", "Clotting trouble", `0.3% of all, up to 26% over 15 cm, in selected reports${r(2)}`],
["Adults", "Cancer change", `Not recorded${r(6)}`],
["Babies, several lumps", "Low thyroid, heart failure", `3 of 42 had heart failure${r(9)}`],
["Babies, all liver haemangiomas", "Death", `About 16%; 38% with diffuse disease${r(8)}. Older data, mostly before propranolol`],
["Babies with low thyroid from the tumour", "Death", `7 of 64 reported cases (11%)${r(18)}`]])}
<p>Babies found by screening do better than those found by illness: no deaths among 43 screened, and 28% in those not screened. Part of this is because screening also finds mild disease.${r(20)}</p>
<p>After surgery in adults, pain may stay if the lump was not the cause.</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["Who", "Plan"], [
["Adult, typical, up to 5 cm, healthy liver", `No scans${r(1, 4)}`],
["Adult, over 5 cm, well", "One scan at 6–12 months with the same test. Stop if stable"],
["Cirrhosis or hepatitis B", `Every 3–6 months for at least 1 year${r(3)}, then normal liver cancer checks`],
["Baby, no treatment", `Ultrasound monthly until stable, then every 3 months until gone${r(9)}. TSH at the same visits in the growth months`],
["Baby on propranolol", "Weight and new dose every month; feeding, sleep, wheeze; TSH; heart check if it was strained"],
["After stopping propranolol", "Scan and TSH: lumps and low thyroid can return"]])}
<h3>What to tell an adult</h3>
<ul>
<li>This is a knot of blood vessels. It is not cancer and will not turn into cancer.</li>
<li>You can work, exercise, eat and have children as normal.</li>
<li>Keep a copy of the scan report, to avoid repeat worry and a needle test.</li>
<li>Come at once for sudden strong belly pain, fainting, or a hard blow to the belly.</li></ul>
<h3>What to tell parents</h3>
<ul>
<li>Most liver haemangiomas in babies shrink.</li>
<li>No feed, no propranolol. Call us if the baby vomits, wheezes, is very sleepy or cold.</li>
<li>Use only the syringe given, and read the strength on each new bottle.</li>
<li>Do not stop thyroid medicine on your own.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Known haemangioma and sudden belly pain", [
F.d("Pale, fast pulse, low pressure or fainting?"), F.a,
F.b([["Yes", F.e("Bleeding: blood, surgeon, bedside ultrasound, embolisation team")], ["No", F.s("Blood count, liver tests, lipase, ultrasound")]]), F.a,
F.d("Free fluid, or haemoglobin falling?"), F.a,
F.b([["Yes", F.e("Contrast CT, admit, call the surgeon")], ["No", F.s("Look for stones, ulcer, pancreatitis. Clot inside the lump is possible")]])])}
${F.chart("Baby with red skin lumps: who needs a liver scan?", [
F.d("Big liver, heart signs, or low thyroid?"), F.a,
F.b([["Yes", F.e("Scan today, whatever the number")], ["No", F.d("5 or more lumps?")]]), F.a,
F.b([["Yes", F.s("Scan. If under 1 month and normal, repeat at 2 months")], ["No", F.ok("No scan. Look again at each visit")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Needle into an unknown bright lump", "Bleeding", "Contrast scan first"],
["Calling every bright spot a haemangioma", "Cancer missed in hepatitis B or cirrhosis", "Ask the four questions"],
["Yearly scans for a small typical lump", "Cost and fear", "Discharge with a written report"],
["Blaming the lump for all pain", "Ulcer or stones missed; useless surgery", "Look for other causes"],
["Operating because it is 10 cm", "Risk without gain", "Operate for complications"],
["Trusting the birth thyroid screen", "The tumour acts later; brain harm", "New TSH"],
["Propranolol in a baby who is not feeding", "Low sugar, fits", "Miss the dose"],
["Propranolol in uncontrolled heart failure", "Collapse", "Heart specialist first"],
["Adult AFP range in a baby", "False alarm, or false calm", "Use age ranges and the trend"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the classic contrast pattern of an adult liver haemangioma?", "Bright nodules at the edge in the early phase, then slow filling towards the centre that stays bright.")}
${qa("Student", "How does liver cancer differ on the same scan?", "It is bright early and then becomes darker than the liver (washout).")}
${qa("Student", "Does a haemangioma turn into cancer?", "No. No case has been recorded in adults.")}
${qa("Intern/MO", "A woman with a 3 cm confirmed haemangioma wants the combined pill. What do you say?", `The guidelines do not forbid it. Check that it is not an adenoma, and check her other risks.${r(1, 4)}`)}
${qa("Intern/MO", "A man with hepatitis B has a 2 cm bright lump. Is ultrasound enough?", `No. Contrast CT or MRI, then scans every 3–6 months for at least a year.${r(3)}`)}
${qa("Intern/MO", "A 6 kg baby is to start propranolol at 1 mg/kg a day in three doses. Dose?", "6 mg a day, which is 2 mg three times a day, after feeds.")}
${qa("Intern/MO", "When must a propranolol dose be missed?", `When the baby is not feeding, is vomiting, or has wheeze with a chest infection.${r(16)}`)}
${qa("Specialist", "Why does a baby with diffuse disease need very high thyroxine doses?", `The tumour makes type 3 deiodinase, which breaks down T4 and T3.${r(8)}`)}
${qa("Specialist", "Name the clear reasons to treat an adult haemangioma.", `Rupture or bleeding inside it, clotting trouble, pressure on organs or vessels, and cancer that cannot be excluded.${r(5)}`)}
${qa("Specialist", "Enucleation or resection?", `In pooled data enucleation had shorter operations, less blood loss and fewer complications (odds ratio 0.57). The studies were not randomised.${r(5)}`)}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">European Association for the Study of the Liver. Clinical practice guidelines on the management of benign liver tumours. J Hepatol 2016;65:386–98. <a href="https://easl.eu/wp-content/uploads/2016/10/EASL-CPG-on-Management-of-benign-liver-tumours.pdf" target="_blank" rel="noopener">pdf</a></li>
<li id="ref-2">Leon M, Chavez L, Surani S. Hepatic hemangioma: what internists need to know. World J Gastroenterol 2020;26:11–20. <a href="https://doi.org/10.3748/wjg.v26.i1.11" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Frenette C, et al. ACG clinical guideline: focal liver lesions. Am J Gastroenterol 2024;119:1235–71. <a href="https://doi.org/10.14309/ajg.0000000000002857" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Haring MPD, et al. Scoping review of clinical practice guidelines on the management of benign liver tumours. BMJ Open Gastroenterol 2021;8:e000592. <a href="https://doi.org/10.1136/bmjgast-2020-000592" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Nam SW. Rethinking giant hepatic hemangioma. J Korean Med Sci 2026;41:e348. <a href="https://doi.org/10.3346/jkms.2026.41.e348" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Kacała A, et al. Hepatic hemangioma: review of imaging and therapeutic strategies. Medicina 2024;60:449. <a href="https://doi.org/10.3390/medicina60030449" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Iacobas I, et al. Guidance document for hepatic hemangioma (infantile and congenital) evaluation and monitoring. J Pediatr 2018;203:294–300. <a href="https://doi.org/10.1016/j.jpeds.2018.08.012" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Gong X, et al. Infantile hepatic hemangiomas: looking backwards and forwards. Precis Clin Med 2022;5:pbac006. <a href="https://doi.org/10.1093/pcmedi/pbac006" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Ji Y, et al. Clinical features and management of multifocal hepatic hemangiomas in children: a retrospective study. Sci Rep 2016;6:31744. <a href="https://doi.org/10.1038/srep31744" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Conter RL, Longmire WP. Recurrent hepatic hemangiomas: possible association with estrogen therapy. Ann Surg 1988;207:115–9. <a href="https://doi.org/10.1097/00000658-198802000-00001" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Krowchuk DP, et al. Clinical practice guideline for the management of infantile hemangiomas. Pediatrics 2019;143:e20183475. <a href="https://doi.org/10.1542/peds.2018-3475" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Ji Y, et al. Screening for infantile hepatic hemangioma in patients with cutaneous infantile hemangioma. J Am Acad Dermatol 2021;84:1378–84. <a href="https://doi.org/10.1016/j.jaad.2020.11.062" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Corigliano N, et al. Hemoperitoneum from a spontaneous rupture of a giant hemangioma of the liver. Surg Today 2003;33:459–63. <a href="https://doi.org/10.1007/s10595-002-2514-z" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Liu X, et al. Giant liver hemangioma with adult Kasabach-Merritt syndrome. Medicine (Baltimore) 2017;96:e7688. <a href="https://doi.org/10.1097/md.0000000000007688" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Bajaj Y, et al. Great Ormond Street Hospital treatment guidelines for use of propranolol in infantile isolated subglottic haemangioma. J Laryngol Otol 2013;127:295–8. <a href="https://doi.org/10.1017/s0022215112003192" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Propranolol oral solution (Hemangeol), United States label, 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4f8341ee-dac6-1ca9-e063-6394a90ac960" target="_blank" rel="noopener">label</a></li>
<li id="ref-17">Siano MA, et al. Consumptive hypothyroidism due to hepatic hemangiomas. JPGN Rep 2022;3:e270. <a href="https://doi.org/10.1097/pg9.0000000000000270" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Bettini I, et al. Consumptive hypothyroidism complicating infantile hepatic hemangioma: case report and literature review. Ital J Pediatr 2025;51:198. <a href="https://doi.org/10.1186/s13052-025-02020-9" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Ward H, et al. Ruptured hepatic hemangioma in the third trimester of pregnancy. Cureus 2022;14:e25397. <a href="https://doi.org/10.7759/cureus.25397" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Rialon KL, et al. Impact of screening for hepatic hemangiomas in patients with multiple cutaneous infantile hemangiomas. Pediatr Dermatol 2015;32:808–12. <a href="https://doi.org/10.1111/pde.12656" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["References 1, 2, 4, 5, 8, 9", "<span class='pass'>Main parts read</span>", "Haemangioma parts of the European guideline, reviews and the series of 42 babies"],
["References 6, 16–18, 21", "<span class='pass'>Main parts read</span>", "Review, label, thyroid case series, Bhutan documents"],
["References 3, 7, 10–15, 19, 20", "<span class='flag'>Summary only</span>", "The 2024 American liver guideline itself was not open; its advice comes from summaries and our liver lump page"],
["Propranolol", "<span class='pass'>Checked</span>", "Four sources. None is a trial in liver haemangioma"],
["Thyroxine in tumour-related low thyroid", "<span class='flag'>Case reports only</span>", "Shown as what was used, not as an order"],
["Rupture rate", "<span class='flag'>One hospital study</span>", "Five events"],
["One scan at 6–12 months over 5 cm", "<span class='flag'>Middle way</span>", "Guidelines differ; this is a practical choice"],
["Referral times, sport, signs, rupture steps, pregnancy plan, TSH limit of 10 and platelet limit of 150 in the tools", "<span class='flag'>Practical advice</span>", "Usual care, no source read"],
["Bhutan embolisation service and case numbers", "<span class='flag'>Not confirmed</span>", "Ask JDWNRH"],
["Calculators", "<span class='pass'>Tested</span>", "Empty, usual and impossible entries"]], "qc")}
` }
]
});
