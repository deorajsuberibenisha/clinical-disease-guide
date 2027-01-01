/* Psoas (iliopsoas) abscess, all ages. Batch 464, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "psoas-abscess",
title: "Psoas Abscess (Iliopsoas Abscess)",
subtitle: "Back, hip or groin pain with a bent hip: scan, get pus, drain, and always think of TB",
age: "All ages", specs: ["surg", "id", "medicine", "emerg", "ortho", "paeds"],
keywords: ["psoas abscess", "iliopsoas abscess", "iliacus abscess", "retroperitoneal abscess", "psoas sign", "cold abscess", "TB psoas abscess", "tuberculous psoas abscess", "Pott disease abscess", "groin swelling cold", "flexed hip fever", "limp and fever", "pigtail drain", "Staphylococcus aureus", "Crohn psoas abscess", "flank pain fever", "hip pain child", "pus in back muscle"],
related: ["pyomyositis","spondylodiscitis","potts-adult","tb-adult","crohns-adult","septic-arthritis-adult","renal-perinephric-abscess","staphylococcus-aureus-bacteraemia","appendicitis-adult","hip-child","sepsis-adult","spinal-epidural-abscess"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A pocket of pus in the deep muscle that bends the hip. It hides behind vague back, belly, hip or groin pain, often for weeks. In our region two causes lead: <i>Staphylococcus aureus</i> and tuberculosis of the spine. The scan shows the pus; the pus shows the cause.</p>
<div class="glance">
<div><h4>Think of it</h4><ul><li>Pain in flank, back, hip or groin, with a limp</li><li>Lies with the hip bent; straightening hurts</li><li>Fever, but not always</li><li>Cold swelling in the groin</li></ul></div>
<div><h4>Do not wait for the triad</h4><p>Pain, fever and limp together were seen in only 41% in Nepal.${r(1)}</p></div>
<div><h4>Scan</h4><p>Ultrasound first. If it is clear but you still suspect it, CT. MRI when the spine may be the source.</p></div>
<div><h4>Before antibiotics</h4><p>Blood cultures, and pus for Gram stain, culture, GeneXpert and TB culture. Do not delay treatment in sepsis.</p></div>
<div><h4>Drain</h4><p>Large, septic or not improving: needle or pigtail drain. Small, well patient: medicines alone may work.</p></div>
<div><h4>Antibiotics</h4><p>Cover staphylococci and gut germs: ${dr("cloxacillin")} with ${dr("ceftriaxone")}; add ${dr("metronidazole")} for a bowel source.</p></div>
<div><h4>Find the source</h4><p>Spine, bowel, kidney, hip, blood stream.</p></div>
</div>
${box("red", "Urgent", `<ul><li>Low blood pressure, fast breathing or confusion: ${P("sepsis-adult", "sepsis")} care, antibiotics now, drain as soon as possible.</li><li>Weak legs, numb saddle area or no urine: possible ${P("spinal-epidural-abscess", "epidural abscess")}. MRI and a spinal surgeon today.</li><li>A child who will not move the hip: exclude a ${P("hip-child", "septic hip")} the same day.</li></ul>`)}
${box("bt", "Bhutan note", `<p>The national TB guideline says pus from spinal TB can track down the psoas and appear below the groin crease, and that testing the pus confirms it.${r(2)} The STG asks for IV antibiotic and urgent referral of a deep muscle abscess.${r(3)}</p>`)}
` },

{ id: "overview", title: "What it is, who gets it", html: `
<p>The psoas muscle runs from the lower spine, past the kidney and bowel, under the groin crease to the top of the thigh bone. Its neighbours are the spine, ureter, kidney, appendix, colon and hip joint. Infection reaches it in two ways.</p>
${tbl(["Kind", "How", "Typical person"], [
["Primary", "Germs travel in the blood from skin, mouth or an unknown place", "Younger adult or child; diabetes, HIV, injected drugs, poor nutrition, kidney failure. Mostly <i>S. aureus</i>"],
["Secondary", "Spread from a neighbour", "Spinal TB or bone infection, kidney infection, Crohn disease, appendix or diverticulum, infected hip or spinal surgery"]])}
<h3>What our region shows</h3>
${tbl(["Place", "People", "Main facts"], [
["Kathmandu, Nepal " + r(1), "32 adults", "56% primary. Of 23 positive cultures, 10 <i>S. aureus</i> and 8 <i>E. coli</i>. TB in 8 patients. Spinal TB was the commonest secondary source. No deaths"],
["North India " + r(4), "33 people, 5–65 years", "TB was the main cause; GeneXpert-type test positive in 39%. Pott spine in 53%. One quarter had pus on both sides"],
["South India drainage series " + r(5), "109 treated, 29 by catheter", "All 29 had infection of the spine. Pus grew TB in 6 and <i>S. aureus</i> in 2; 20 grew nothing"],
["Ho Chi Minh City, Vietnam " + r(6), "233 adults", "68% primary; 29% had diabetes; <i>S. aureus</i> 41% and <i>E. coli</i> 34% of positive cultures; 5.2% died in hospital"]])}
<p>The Vietnam paper quotes death rates from older literature of about 2.4% for primary and up to 18.9% for secondary disease.${r(6)} No Bhutan series was found.</p>
` },

{ id: "patho", title: "How it forms and spreads", html: `
${F.chart("Three roads to the psoas", [
F.b([["Blood", F.s("<i>S. aureus</i> from a boil, wound or drip site"), F.s("Settles in bruised or tired muscle")], ["Spine", F.s("TB or bacteria eat a disc and bone"), F.s("Pus slides down inside the muscle sheath")], ["Gut or kidney", F.s("Crohn fistula, appendix, diverticulum, infected kidney"), F.s("Mixed gut germs leak into the muscle")]]), F.a,
F.s("Pus collects; the muscle shortens; the hip bends"), F.a,
F.b([["Track down", F.e("Swelling in the groin or upper thigh")], ["Burst inwards", F.e("Hip joint, belly, spine canal")], ["Into blood", F.e("Sepsis")]])])}
<ul>
<li><b>Why the hip bends.</b> Bending slackens the muscle. Stretching it, by straightening the hip, hurts.</li>
<li><b>Cold abscess.</b> TB pus gathers slowly with little heat or redness, so the swelling feels cool and the fever is low or absent.</li>
<li><b>TB and the spine.</b> Spinal TB is found with 75–83% of TB psoas abscesses, by a Chinese report.${r(7)} An Indian paper puts psoas abscess in about 5% of people with lower spine TB.${r(5)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Question", "What they say", "This page"], [
["How big before you drain?", "India: catheter above 5 cm, and the authors say that number was their own choice." + r(5) + " California, USA: drained ones had a median of 6 cm, those treated with antibiotics alone 2 cm." + r(8) + " Baltimore, USA: above 2 cm was more often drained." + r(9), "No trial sets a cut-off. Drain if septic, large (about 5 cm or more), many pockets, not better in 2–3 days, or if you need pus for diagnosis"],
["Is a drain enough?", "Nepal: 30 of 30 settled by drain, 4 with a second one." + r(1) + " New York, with much bowel disease: drain alone worked in only 40%." + r(10), "The source decides. Bowel disease often needs surgery"],
["Is ultrasound enough?", "Nepal: found 84%." + r(1) + " North India: found all in their series." + r(4) + " Turkish child series: can miss it." + r(11), "Start with it. A clear scan does not end the search"],
["Treat as TB without proof?", "North India gave TB drugs to all, even with negative tests" + r(4), "Get pus first. Start without proof only if the picture fits TB, the patient is stable and a TB doctor agrees"],
["Child cloxacillin dose", "Bhutan: 50 mg/kg every 6 hours" + r(12) + ". WHO book: 25 mg/kg every 6 hours" + r(13), "Use the Bhutan dose for deep infection, no more than 2 g a dose"],
["Length of TB treatment", "Bhutan adults: 12 or 18 months in total by response; children 12 months" + r(2, 14) + ". WHO: 6 months core, longer for bone in some cases" + r(15), "Follow the Bhutan programme"]])}
<p>The Bhutan antibiotic guideline prints gentamicin 5 mg/kg as 8-hourly in one table. Treat this as a printing error: the 2025 sepsis guide uses once a day.${r(12, 16)}</p>
` },

{ id: "presentation", title: "Symptoms and signs", html: `
${tbl(["Feature", "Nepal " + r(1), "Vietnam " + r(6), "Ankara, Turkey " + r(17)], [
["Fever", "78%", "39%", "53%"],
["Back or flank pain", "69%", "56%", "78%"],
["Limp or trouble moving the hip", "75%", "–", "56%"],
["Bent hip that will not straighten", "72%", "Psoas sign in 7%", "–"],
["Belly pain", "66%", "–", "–"],
["Time to diagnosis", "Mean 21 days", "–", "Median 15 days"]])}
<h3>How to examine</h3>
<ol>
<li>Watch the patient lie down. A bent, outward-turned hip with the knee bent is the resting position.</li>
<li><b>Psoas sign.</b> Lie on the good side. Hold the knee straight and move the sore leg backwards. Pain in the belly or back is positive. Or ask the patient to raise the straight leg against your hand.</li>
<li><b>Is it the hip joint?</b> With the hip bent, gentle rotation is often comfortable in psoas disease and very painful in a septic hip. This is a guide, not proof.</li>
<li>Feel the groin below the crease for a soft swelling. Press each spine bone. Look for a hump.</li>
<li>Feel the belly for a mass. Look for boils, drip sites, dental sepsis and the anal area.</li>
<li>Test leg power, feeling, reflexes and bladder.</li></ol>
<h3>Clues to TB</h3>
<p>Weeks of pain, weight loss, night sweats, low fever, cool groin swelling, spinal tenderness, a TB contact, or a normal white cell count with raised ESR.</p>
<h3>Children</h3>
<p>In 28 Turkish children no child had the full triad. Limited movement was seen in 82%, hip pain in 75% and fever in 46%. About two thirds had another illness, such as weak immunity or a kidney anomaly.${r(11)} A limp with fever needs imaging, even with a normal hip X-ray. See ${P("limping-child", "the limping child")}.</p>
` },

{ id: "ddx", title: "What else could it be?", html: `
${tbl(["Condition", "Points for it", "Test"], [
[P("hip-child", "Septic hip"), "All hip movement very painful, child will not stand", "Ultrasound of the hip and joint tap"],
[P("spondylodiscitis", "Spine infection") + " or " + P("potts-adult", "spinal TB"), "Midline bone pain, hump, nerve signs", "MRI. Often both are present"],
[P("renal-perinephric-abscess", "Kidney abscess"), "Flank pain, urine symptoms, diabetes", "Urine, ultrasound, CT"],
[P("appendicitis-adult", "Appendicitis") + " behind the bowel", "Right-sided pain, psoas sign, short story", "Ultrasound, CT"],
[P("crohns-adult", "Crohn disease"), "Months of loose stools, weight loss, young", "CT, later colonoscopy"],
[P("spontaneous-retroperitoneal-haemorrhage", "Blood in the psoas"), "Blood thinners, haemophilia, sudden pain, pallor, weak thigh", "Haemoglobin, clotting, CT"],
[P("brucellosis", "Brucellosis"), "Farm animals, raw milk, sweats", "Brucella serology"],
[P("groin-lump-adult", "Groin lump"), "Hernia, lymph node, aneurysm", "Ultrasound before any needle"],
["Tumour", "Weight loss, slow growth, no response", "CT or MRI, biopsy"],
["Kidney stone, pelvic infection, ectopic pregnancy", "Colic, discharge, missed period", "Urine, pregnancy test, ultrasound"]])}
${box("amber", "Never cut a groin lump before a scan", `<p>A cold abscess, a hernia and an aneurysm can feel alike. Cutting a TB abscess open can leave a wound that drains for months.</p>`)}
` },

{ id: "invest", title: "Tests", html: `
${tbl(["Test", "Why", "Note"], [
["Full count, CRP, ESR", "Support infection and follow progress", "Nepal: white cells raised in 75%, ESR in 97% " + r(1)],
["Glucose or HbA1c, creatinine, liver tests, HIV test", "Find diabetes and weak immunity; choose doses", "Offer HIV test to all with suspected TB"],
["Blood cultures, two sets before antibiotics", "May give the only germ", "Positive in 36% of those tested in Vietnam " + r(6)],
["Urine test and culture", "Kidney source", ""],
["Chest X-ray", "Lung TB", "Bhutan asks for one in every case of TB outside the lung " + r(2)],
["Ultrasound", "First scan; guides the needle", "Looks at kidney, hip, appendix too. Deep gas and fat can hide pus"],
["CT with contrast", "Best view of pus, bowel and kidney", "Size, pockets, gas, both sides"],
["MRI of the spine", "Back pain, nerve signs, TB suspected", "Shows disc, bone and epidural pus"],
["Hip ultrasound", "Hip very painful", "Tap any fluid"]])}
<h3>What to do with the pus</h3>
<ol><li>Gram stain and ordinary culture. Ask for anaerobic culture if the bowel may be the source.</li>
<li>GeneXpert for TB and rifampicin resistance. Bhutan advises this at the start on tissue and pus.${r(2)}</li>
<li>TB culture and drug testing.</li>
<li>Ask about Brucella blood tests in herders and raw milk users.</li>
<li>Send a piece of wall for histology if open surgery is done.</li></ol>
<p>Cultures were negative in 61% of the Vietnam patients, and earlier antibiotics were a likely reason.${r(6)} A negative GeneXpert does not exclude TB.</p>
` },

{ id: "staging", title: "How serious is it?", html: `
${tbl(["Group", "Features", "Plan"], [
["Stable, small", "Well, normal blood pressure, one small pocket, source treatable", "Blood cultures, aspirate if safe, medicines, scan again in a few days"],
["Stable, large or many pockets", "About 5 cm or more, or several pockets", "Image-guided drain in the next day or so"],
["Septic", "Fast breathing, low pressure, confusion, high lactate", "Antibiotics at once, fluids, drain the same day, high-care bed"],
["Complicated", "Weak legs, hip joint pus, bowel leak, gas with shock", "Surgeon or spinal surgeon now"]])}
<p>In Vietnam, fast breathing and low platelets were linked with death; the authors say this needs more proof.${r(6)} Older age and low blood pressure also marked danger. There is no tested score for this disease; these groups are a guide.</p>
` },

{ id: "manage", title: "Treatment, step by step", html: `
${tbl(["Time", "Do", "Detail"], [
["First hour", "Airway, breathing, blood pressure, pain relief", "If septic: cultures and first antibiotic without delay"],
["Same day", "Ultrasound; CT if unclear", "Examine spine, hip, belly, skin"],
["Before antibiotics if stable", "Blood cultures and pus", "If bone infection is likely and the patient is well, wait for the sample, as on the " + P("spondylodiscitis", "spine infection") + " page"],
["Day 1–2", "Needle or pigtail drain", "Ultrasound or CT guided"],
["Day 2–3", "Read cultures; narrow the drugs", "No better? Scan again: blocked drain, new pocket, wrong drug, TB"],
["Week 1–2", "Treat the source", "Spine, bowel, kidney, hip"],
["Later", "Oral switch, exercises, scan, blood tests", "Until well, CRP normal and pus gone"]])}
<h3>Draining</h3>
<ul>
<li>In Nepal a 12–14 French pigtail was put in under ultrasound; stay was about 7 days.${r(1)} Clotting, route and bleeding risk are checked first.</li>
<li>Keep the drain until it is nearly dry. India removed it when less than 10 mL drained for 48 hours; the average was 8 days.${r(5)} North India needed 16 days on average.${r(4)}</li>
<li>Flow stops early? The tube may be blocked. Flush with sterile saline and scan before you remove it.</li>
<li>A drain can come back empty with thick pus. In one small ultrasound series only 6 of 10 were cured and 2 died; these were sick patients.${r(18)}</li>
<li><b>Open or keyhole surgery</b> if there are many pockets, thick pus, two failed drains, a bowel leak, dead bone or cord pressure.${r(4)}</li></ul>
<h3>Small abscess without a drain</h3>
<p>This can work. In an American series the ones treated with antibiotics alone had a median size of 2 cm, and a non-surgical start worked in about 90%.${r(8)} Keep the patient in hospital at first. Scan again in about a week, sooner if fever stays.</p>
<h3>If it is tuberculosis</h3>
<ol>
<li>Start the standard four drugs and notify. Doses by weight are on ${P("tb-adult", "TB in adults")}, ${P("potts-adult", "spinal TB")} and ${P("congtb-child", "TB in children")}.</li>
<li>Bhutan: adults 2 months of four drugs, then isoniazid and rifampicin to a total of 12 or 18 months by response. Children: 2 months of four drugs, then 10 months of two.${r(2, 14)} The 4-month regimen is not for bone TB.</li>
<li>Drain if large, painful, infected with other germs, pressing on something, or needed for a sample. Small ones may dry up on tablets alone.${r(4, 19)}</li>
<li>Rifampicin resistance on GeneXpert: ${P("drug-resistant-tb", "drug-resistant TB")} team.</li>
<li>Weak legs, a fast-growing hump or an unstable spine: spinal surgeon.</li></ol>
<h3>If it is Crohn disease</h3>
<ul>
<li>Cover gut germs and anaerobes, drain, rest the bowel if advised, feed well, and prevent clots.</li>
<li>In 86 reported patients, disease was mostly at the end of the small bowel. Drain alone often led to return. Drain with removal of the diseased bowel cured 78% in an older series.${r(20)}</li>
<li>Do not start or continue a biologic drug while pus is undrained. Most reports restarted only after the infection had cleared.${r(20)} High-dose steroids can hide the signs. Joint plan: gastroenterologist and surgeon. See ${P("crohns-adult", "Crohn disease")}.</li>
<li>In our region, ${P("abdominal-tuberculosis", "belly TB")} looks like Crohn disease. Send tissue for TB tests before immune-lowering drugs.</li></ul>
<h3>Bhutan: who does what</h3>
${tbl(["Level", "Can do", "Refer"], [
["PHC / 10-bedded", "Suspect, examine hip and spine, glucose, first IV dose if septic, pain relief, fluids", "Everyone suspected; same day if febrile, septic or a child"],
["District hospital", "Ultrasound, cultures, GeneXpert, IV antibiotics, simple aspiration if trained", "Need for CT, MRI or pigtail, many pockets, nerve signs, no better in 48–72 hours"],
["JDWNRH", "CT, MRI, guided drain, surgery, spine and TB teams", "Spine or bowel surgery that cannot be done here"]])}
<p>Local practice may differ. Send a letter with antibiotic times, culture sites, scan report and leg power.</p>
` },

{ id: "drugs", title: "Medicines with doses", html: `
<p>Gut germs were nearly as common as staphylococci in Nepal and Vietnam,${r(1, 6)} so a staphylococcal drug alone is not enough until the germ is known. This first choice matches our ${P("spondylodiscitis", "spine infection")} page. Doses are for normal kidneys.</p>
${tbl(["Drug", "Adult", "Child", "Use"], [
[dr("cloxacillin"), "2 g IV every 6 hours", "50 mg/kg IV every 6 hours, no more than 2 g a dose", "Staphylococci. Bhutan dose; adult dose same in WHO " + r(12, 13)],
["with " + dr("ceftriaxone"), "2 g IV once a day", "80 mg/kg IV once a day, no more than 2 g", "Gut germs, kidney source, Salmonella " + r(13, 16)],
["Add " + dr("metronidazole"), "500 mg IV or by mouth every 8 hours", "7.5 mg/kg every 8 hours, no more than 500 mg", "Bowel source, Crohn, gas " + r(13, 16)],
["Instead of cloxacillin: " + dr("cefazolin"), "2 g IV every 8 hours", "25 mg/kg IV every 8 hours, no more than 2 g", "Mild penicillin rash only " + r(12)],
["If MRSA or severe penicillin allergy: " + dr("vancomycin"), "1 g IV every 12 hours over at least 1 hour (WHO: 15–20 mg/kg every 12 hours). In sepsis the 2025 guide first gives 25–30 mg/kg once, over 2 hours", "15 mg/kg IV every 6 hours over at least 1 hour (WHO and the national formulary: every 8 hours). No more than 2 g a day", "Levels and creatinine if possible " + r(12, 13, 16, 21)],
["Clindamycin", "600 mg IV or by mouth every 8 hours", "10 mg/kg IV every 8 hours, no more than 600 mg", "MRSA shown to be sensitive " + r(13, 22)],
["Septic shock: " + dr("piptazo"), "4.5 g IV every 8 hours", "See " + P("sepsis-child", "sepsis in children"), "With vancomycin if MRSA is likely " + r(16)],
["or " + dr("meropenem"), "2 g IV at once, then 1 g every 8 hours", "20 mg/kg IV every 8 hours, no more than 1 g", "Resistant gut germs " + r(13, 16, 22)]])}
<p><b>What you may have.</b> Piperacillin-tazobactam, meropenem and clindamycin are not on the 2025 medicines list.${r(23)} The 2022 national formulary places vancomycin and the 1 g ceftriaxone vial at national and regional referral hospitals, and the 250 mg ceftriaxone vial at every level.${r(21)} If a patient is septic, give cloxacillin and ceftriaxone, with metronidazole for a bowel source, and refer; do not wait for a drug you do not have.</p>
${box("blue", "Worked sums", `<p><b>Child 15 kg.</b> Cloxacillin 50 × 15 = 750 mg every 6 hours. Ceftriaxone 80 × 15 = 1200 mg once a day. Metronidazole 7.5 × 15 = 112 mg every 8 hours; give 110 mg.</p><p><b>Adult 60 kg, MRSA.</b> Vancomycin 15 × 60 = 900 mg; 1 g every 12 hours is the Bhutan dose.</p>`)}
<p>After a severe penicillin reaction (collapse, swelling, wheeze) ask a senior before giving any cephalosporin.</p>
<h3>By mouth, when better</h3>
<p>Switch when the fever has gone, the patient eats, pain is less and CRP is clearly falling. Choose from the culture report.</p>
${tbl(["Germ", "Adult", "Child"], [
["Sensitive staphylococci", dr("cloxacillin") + " 500 mg every 6 hours, or " + dr("cefalexin") + " 500 mg every 8 hours " + r(13), "Cloxacillin 15 mg/kg every 6 hours, no more than 500 mg a dose. Or cefalexin 25 mg/kg every 12 hours; from 30 kg, 500 mg every 8 hours " + r(13)],
["MRSA", dr("cotrimoxazole") + " 960 mg every 12 hours, if sensitive " + r(12), "Ask the child specialist"],
["Gut germs", dr("ciprofloxacin") + " 500 mg every 12 hours with metronidazole, or " + dr("coamoxiclav") + " 875/125 mg every 8 hours, if sensitive " + r(13), "Ciprofloxacin 15 mg/kg every 12 hours, no more than 500 mg a dose, with metronidazole. Or co-amoxiclav, amoxicillin part 80–90 mg/kg a day split in 2 doses; from 20 kg, 500 mg every 8 hours or 1 g every 12 hours " + r(13)]])}
<p>These are the standard WHO oral doses. With bone infection some specialists use more; see ${P("bonejoint-adult", "bone and joint infection")}. Ciprofloxacin also acts on TB, so send TB tests before giving it.</p>
<h3>How long</h3>
${tbl(["Situation", "Length", "Source"], [
["Muscle only, well drained", "2–3 weeks in WHO advice for muscle abscess; many give longer for the psoas", r(13)],
["Real practice", "Median 48 days in Turkish adults, and 48 days in Turkish children (38 days IV)", r(11, 17)],
["Spine or bone also infected", "About 6 weeks", "As on the spine infection page; Bhutan 4–6 weeks for bone " + r(12)],
["TB", "12–18 months adults, 12 months children", r(2, 14)]])}
<p>No trial compares lengths. A safe rule: at least 3 weeks, and go on until the patient is well, CRP is normal and the scan shows little or no pus.</p>
<h3>Pain</h3>
<p>${dr("paracetamol")} adult 500 mg–1 g every 4–6 hours, no more than 4 g a day (2 g with liver disease); child 10–15 mg/kg every 6 hours.${r(13)} Add ${dr("morphine")} if severe.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Points"], [
["Children", "Hip pain and refusal to move. Exclude a septic hip. Look for weak immunity and kidney anomalies. Long stays are usual: median 38 days in Turkey, and no child in that series died " + r(11)],
["Newborn", "Swollen thigh and a still leg. Rare. The drug doses above do not fit newborns; call the neonatal team"],
["Pregnancy", "Ultrasound, then MRI. Cloxacillin and ceftriaxone are commonly used. Avoid ciprofloxacin and gentamicin if there is a choice. TB treatment goes on"],
["Diabetes", "29% of the Vietnam group " + r(6) + ". Gas in the muscle and gut germs are commoner. Control sugar"],
["HIV", "TB is more likely. Start HIV treatment at the time the TB team advises"],
["Kidney failure or dialysis", "Line infection. Lower vancomycin and meropenem doses"],
["Recent spine or hip surgery", "Metal may be infected. Call the surgeon who did it"],
["Injected drugs", "Also look for " + P("endocarditis-adult", "heart valve infection")]])}
<p><i>S. aureus</i> in the blood needs its own work-up: repeat cultures and an echo. See ${P("staphylococcus-aureus-bacteraemia", "S. aureus in the blood")}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: the weaver with a stiff back</h3>
<p>A 29-year-old weaver has had low back pain for two months. She was given painkillers and told to rest. For two weeks she walks bent over. She has lost weight and sweats at night. Temperature 37.6 °C. She lies with the right hip bent. There is a soft, cool swelling below the right groin crease. White cells are normal; ESR is 85.</p>
<ol>
<li><b>Most useful first test?</b> Ultrasound of the groin and flank. It shows a long pocket of 9 cm in the psoas that reaches the thigh.</li>
<li><b>Cut the groin?</b> No. Aspirate with a needle under ultrasound, through healthy skin.</li>
<li><b>What to send?</b> Gram stain, culture, GeneXpert, TB culture.</li>
<li><b>Result.</b> Thin yellow pus. GeneXpert finds TB without rifampicin resistance.</li>
<li><b>Next.</b> MRI of the spine, leg power, chest X-ray, HIV and sugar tests. MRI shows L2–L3 disease without cord pressure.</li>
<li><b>Treatment.</b> Pigtail drain, TB treatment by weight, a brace if the spinal team advises, notification, and contact checks at home. Total time by response.</li></ol>
${tbl(["Situation", "Approach"], [
["Ultrasound is normal but the hip stays bent and CRP is 150", "CT or MRI the same day. Ultrasound can miss it"],
["Drain has given nothing for a day; fever returns", "Blocked or a new pocket. Flush, scan, change"],
["Pus grows <i>E. coli</i> and anaerobes in a man of 25", "Look for Crohn disease, appendix or bowel TB"],
["Man on warfarin, sudden groin pain, weak thigh, no fever", "Blood in the psoas. CT; correct clotting. Do not put a needle in"],
["Given ceftriaxone for 5 days at a health centre; pus is sterile", "Still send GeneXpert and TB culture; treat the likely germ and watch CRP"]])}
` },

{ id: "complications", title: "Complications", html: `
${tbl(["Problem", "Clue", "Action"], [
["Sepsis", "Fast breathing, low pressure", "Antibiotics, fluids, drain"],
["Septic hip", "All movement painful", "Joint washout"],
["Epidural pus", "Weak legs, no urine", "MRI, surgery"],
["Return of the abscess", "12.5% in Nepal, settled by a second drain " + r(1), "Look for the missed source and missed tablets"],
["Bursting into the belly", "Sudden rigid belly", "Surgery"],
["Blocked ureter", "Flank pain, rising creatinine", "Ultrasound, drain the kidney"],
["Clot in the leg vein", "Swollen leg", "Ultrasound of veins"],
["Long-lasting drain hole", "TB or bowel leak", "Treat the cause"],
["Stiff, bent hip", "Cannot lie flat", "Early exercises"]])}
<p>Untreated, a pus-forming psoas abscess is very often fatal.${r(5)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
${tbl(["When", "Check"], [
["Daily in hospital", "Temperature, hip position, drain volume, leg power"],
["Twice a week at first", "White cells, CRP, creatinine; vancomycin level if possible"],
["About 1 week", "Repeat scan"],
["1 week after going home, then every 2–4 weeks", "Pain, walking, weight, CRP, drug side effects, drain site"],
["End of treatment", "Scan if the abscess was large or symptoms remain"],
["3–6 months", "Return of pain or swelling"]])}
<p>These visit times are practical; no study sets them. For TB, follow the programme visits.</p>
<h3>Tell the patient</h3>
<ul><li>Finish every dose, even when the pain has gone.</li><li>Bed rest is not needed once pain allows. Start gentle hip straightening and walk.</li><li>Come back the same day for fever, a new groin swelling, weak or numb legs, trouble passing urine, or a drain that falls out.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected psoas abscess", [
F.s("Back, flank, hip or groin pain with a bent hip, limp or fever"), F.a,
F.d("Septic, weak legs, or a child who will not move the hip?"), F.a,
F.b([["Yes", F.e("Cultures, antibiotics now, urgent scan and surgeon")], ["No", F.s("Bloods, ultrasound; CT if clear but still suspected")]]), F.a,
F.s("Pus found: blood cultures, aspirate, Gram, culture, GeneXpert"), F.a,
F.d("About 5 cm or more, many pockets, septic or not improving?"), F.a,
F.b([["Yes", F.s("Guided drain")], ["No", F.s("Medicines, scan again in a week")]]), F.a,
F.d("What is the source?"), F.a,
F.b([["Blood", F.e("Staphylococcal treatment, echo")], ["Spine or TB", F.e("MRI, TB treatment or 6 weeks of antibiotics")], ["Bowel or kidney", F.e("Add metronidazole; surgeon, urologist")]])])}
<h3>Calculator</h3>
<div class="calc" data-calc="psoascalc"></div>
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Waiting for fever, pain and limp together", "Most patients lack one", "Scan on suspicion"],
["Calling it sciatica for weeks", "Late sepsis or paralysis", "Check hip position, groin, ESR or CRP"],
["Stopping at a normal ultrasound", "Deep pus is missed", "CT or MRI"],
["Cutting a cool groin lump", "Lasting drain hole, hernia injury", "Scan, then needle"],
["Not sending GeneXpert", "TB missed", "Send on every pus sample"],
["Cloxacillin alone", "Misses gut germs", "Add ceftriaxone until culture"],
["Pulling the drain when flow stops", "May only be blocked", "Flush and scan first"],
["Draining but not looking for Crohn or spine disease", "It returns", "Find the source"]])}
<ul><li>A patient who walks bent and prefers a pillow under the knee has told you where to look.</li><li>Look at both sides on the scan.</li></ul>
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does the patient keep the hip bent?", "The psoas bends the hip. Bending slackens the sore muscle; straightening stretches it.")}
${qa("Student", "What is the difference between primary and secondary psoas abscess?", "Primary comes through the blood. Secondary spreads from a neighbour such as the spine, bowel, kidney or hip.")}
${qa("Student", "Name the two leading causes in South Asia.", "Staphylococcus aureus and tuberculosis, mostly from the spine. E. coli is also common.")}
${qa("Intern / MO", "What do you send the pus for?", "Gram stain, culture, GeneXpert, TB culture with drug testing, and anaerobic culture if the bowel may be the source.")}
${qa("Intern / MO", "First antibiotics for a stable adult after cultures?", "Cloxacillin 2 g IV every 6 hours with ceftriaxone 2 g IV once a day. Add metronidazole 500 mg every 8 hours for a bowel source. Vancomycin in place of cloxacillin if MRSA is likely.")}
${qa("Intern / MO", "A 15 kg child: cloxacillin and ceftriaxone doses?", "Cloxacillin 750 mg IV every 6 hours; ceftriaxone 1200 mg IV once a day.")}
${qa("Intern / MO", "Ultrasound is clear but suspicion is high. Next?", "CT with contrast, or MRI if the spine is suspected.")}
${qa("Specialist", "Is there a proven size for drainage?", "No. Indian authors used more than 5 cm by choice. Small ones near 2 cm have settled with antibiotics. Sepsis, several pockets or the need for a sample matter more.")}
${qa("Specialist", "Crohn disease with a psoas abscess: biologic now?", "Not while pus is present. Drain and give antibiotics, then plan bowel resection or later biologic with the team.")}
${qa("Specialist", "Drain or tablets alone for a TB psoas abscess?", "Small ones may settle on TB drugs. Drain when large, painful, superinfected, pressing on something, or when a sample is needed. Operate for cord pressure or an unstable spine.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Sah JK, et al. Presentation, management and outcomes of iliopsoas abscess at a university teaching hospital in Nepal. Innov Surg Sci 2023;8:17–22. <a href="https://doi.org/10.1515/iss-2022-0013" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Integrated National Tuberculosis Guidelines 2024.</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: §13.5 Osteomyelitis; §13.7 Pyomyositis.</li>
<li id="ref-4">Thakral A, et al. Characteristics and outcomes of psoas abscess: experience from a tertiary care center in North India. Cureus 2022;14:e21358. <a href="https://doi.org/10.7759/cureus.21358" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Dave BR, et al. Outcome of percutaneous continuous drainage of psoas abscess: a clinically guided technique. Indian J Orthop 2014;48:67–73. <a href="https://doi.org/10.4103/0019-5413.125506" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Thai KL, et al. Clinical characteristics and factors associated with in-hospital mortality in psoas abscess: Vietnam. BMC Infect Dis 2026;26:1059. <a href="https://doi.org/10.1186/s12879-026-13362-y" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Yu Y, et al. Application of ultrasound-guided percutaneous catheter drainage in the treatment of tuberculous psoas abscesses. Front Med 2026;13:1776413. <a href="https://doi.org/10.3389/fmed.2026.1776413" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Yacoub WN, et al. Psoas abscess rarely requires surgical intervention. Am J Surg 2008;196:223–7. <a href="https://doi.org/10.1016/j.amjsurg.2007.07.032" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Alonso CD, et al. Increasing incidence of iliopsoas abscesses with MRSA as a predominant pathogen. J Infect 2011;63:1–7. <a href="https://doi.org/10.1016/j.jinf.2011.05.008" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Tabrizian P, et al. Management and treatment of iliopsoas abscess. Arch Surg 2009;144:946–9. <a href="https://doi.org/10.1001/archsurg.2009.144" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Çetin FT, et al. Evaluation of pediatric patients diagnosed with psoas abscess over the last 20 years, Türkiye. BMC Infect Dis 2026;26:1729. <a href="https://doi.org/10.1186/s12879-026-13944-w" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Ministry of Health, Bhutan. National Antibiotic Guideline 2018: osteomyelitis and septic arthritis, adults and children.</li>
<li id="ref-13">World Health Organization. The WHO AWaRe antibiotic book. Geneva, 2022: chapters on pyomyositis, osteomyelitis and pyogenic liver abscess.</li>
<li id="ref-14">Ministry of Health, Bhutan. Paediatric tuberculosis guideline 2024.</li>
<li id="ref-15">World Health Organization. Consolidated operational handbook on tuberculosis: treatment, 2025.</li>
<li id="ref-16">Ministry of Health, Bhutan. Quick guide to sepsis management, 1st edition 2025.</li>
<li id="ref-17">Kayaaslan B, et al. Pyogenic psoas abscess: clinical profiles, imaging features, and outcomes in 32 cases. BMC Infect Dis 2026;26:683. <a href="https://doi.org/10.1186/s12879-026-12666-3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Liu J, et al. Ultrasound-guided anteroposterior percutaneous catheter drainage for the treatment of psoas abscess: a case series. Sci Prog 2026;109. <a href="https://doi.org/10.1177/00368504261448292" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Swarnakar R, Yadav SL. Psoas abscess in spinal tuberculosis. Am J Trop Med Hyg 2025;113:244–5. <a href="https://doi.org/10.4269/ajtmh.25-0088" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Alawlaqi B, et al. Iliopsoas abscess in Crohn's disease: systematic review of case reports and case series. BMC Gastroenterol 2026;26:809. <a href="https://doi.org/10.1186/s12876-026-05302-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: vancomycin, ceftriaxone, cloxacillin, metronidazole.</li>
<li id="ref-22">US Food and Drug Administration. Prescribing information for meropenem, clindamycin and ceftriaxone injection: children's doses (read Jan 2027).</li>
<li id="ref-23">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Status", "Note"], [
["Read in full or the needed section", "<span class='pass'>Yes</span>", "1–6, 11–16, 20–23"],
["Read in large part", "<span class='pass'>Yes</span>", "7, 17, 18, 19"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "8, 9, 10"],
["Doses", "<span class='pass'>Checked</span>", "Bhutan antibiotic or sepsis guideline against the WHO book. Differences are shown"],
["One source only", "<span class='flag'>Caution</span>", "Child oral doses and child ceftriaxone 80 mg/kg (WHO book; the US label gives 50–75 mg/kg with the same 2 g limit)"],
["No trial", "<span class='flag'>Gap</span>", "Size for drainage and length of antibiotics"],
["Calculator", "<span class='pass'>Tested</span>", "psoascalc"]], "qc")}
` }
]
});
})();
