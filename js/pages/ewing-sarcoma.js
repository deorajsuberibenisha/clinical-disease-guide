/* Ewing sarcoma, children and adults. Batch 475, 2 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
const D = x => `<a href="https://doi.org/${x}" target="_blank" rel="noopener">doi</a>`;
registerPage({
id: "ewing-sarcoma",
title: "Ewing Sarcoma",
subtitle: "Bone pain, a lump and sometimes fever in a young person: X-ray, MRI, and no local biopsy",
age: "All ages", specs: ["onc", "ortho", "paeds", "medicine", "emerg"],
keywords: ["Ewing sarcoma", "Ewing's sarcoma", "Ewings", "Ewing tumour", "PNET", "small round blue cell tumour", "bone cancer child", "bone tumour", "bone pain at night", "swelling of thigh child", "onion skin", "periosteal reaction", "moth-eaten bone", "EWSR1", "FLI1", "CD99", "VDC/IE", "VIDE", "rib tumour", "pelvic tumour", "osteomyelitis mimic"],
related: ["bone-tumours","bonejoint-child","bonejoint-adult","chronic-nonbacterial-osteomyelitis","childhood-solid-tumours","febrile-neutropenia","cord-compression-adult","oncology-emergencies","fertility-preservation-cancer","cancer-pain","palliative-child","cancer-survivorship"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Ewing sarcoma is a fast-growing cancer of bone, and sometimes of soft tissue, mostly in older children and young adults. It can look just like a bone infection, with pain, swelling, warmth and fever. Most patients whose disease has not spread can be cured, but only with chemotherapy plus surgery or radiotherapy in a specialist centre. The local doctor's job is to think of it, take the X-ray, protect the limb, and refer before anyone cuts.</p>
<div class="glance">
<div><h4>Think of it</h4><p>Bone pain that lasts, wakes the child at night, or comes with a lump.${r(1)}</p></div>
<div><h4>Do not be fooled</h4><p>An old injury, a fever or a normal X-ray does not rule it out.${r(1, 8)}</p></div>
<div><h4>First test</h4><p>X-ray in two views. Then MRI of the whole bone with the joints at both ends.${r(1)}</p></div>
<div><h4>No local biopsy</h4><p>The first needle or cut belongs to the team that will remove the tumour.${r(1)}</p></div>
<div><h4>Proof</h4><p>A core of tissue, CD99 stain, and a gene test for EWSR1.${r(1)}</p></div>
<div><h4>Before chemotherapy</h4><p>Sperm storage or a fertility visit, heart scan and kidney tests.${r(1)}</p></div>
<div><h4>Two emergencies</h4><p>Weak legs or urine trouble. Fever after chemotherapy.</p></div>
<div><h4>Outlook</h4><p>About 8 in 10 live 5 years if localised, 2 to 4 in 10 if it has spread.${r(1)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have a short section on bone and muscle tumours (13.16): pain that is worse at night, swelling, less movement, fractures, weight loss. The advice is pain relief and referral.${r(15)} The 2025 medicines list has cyclophosphamide and doxorubicin injections at the national hospital only. Vincristine, ifosfamide and etoposide are not listed.${r(17)} So full treatment means referral through the national hospital, usually to India. Most patients will come back between cycles, so every hospital must know how to treat fever after chemotherapy. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>It is a cancer of small round cells caused by two genes joining by accident. It is not inherited in the usual sense, and nothing the family did caused it. It is the second most common bone cancer of children and teenagers, after osteosarcoma.${r(1)}</p>
${tbl(["Question", "Answer"], [
["Age", `Middle age at diagnosis about 15 years. Rare over 40${r(1)}`],
["Sex", `About 3 males for every 2 females${r(1)}`],
["Where", `Long bones, pelvis, ribs and spine. Some start in soft tissue${r(1)}`],
["India", `About 15% of bone cancers in five city registries. Highest at 10–14 years: 4.4 per million boys and 2.9 per million girls each year${r(9)}`],
["Spread at diagnosis", `About 1 in 4 in the UK${r(1)}. 1 in 3 in a series of 54 children in Gujarat${r(10)}`],
["Bhutan", "No reliable figure found"]])}
<h3>Why it matters</h3>
<ul>
<li>On average, people have symptoms for 3 months before diagnosis.${r(1)}</li>
<li>With surgery or radiotherapy alone, fewer than 1 in 10 lived 5 years. Hidden spread is almost always there. This is why everyone needs chemotherapy.${r(1)}</li>
<li>A badly placed biopsy can cost a limb that could have been saved.${r(8)}</li></ul>
<p>For the wider view, see ${P("bone-tumours", "bone tumours")}.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>In most tumours, the EWSR1 gene on chromosome 22 joins the FLI1 gene on chromosome 11.${r(2, 8)} The joined gene makes a faulty protein that turns other genes on and off and drives growth. The cells fill the marrow, eat through the bone, lift its outer lining and push into muscle. The lifted lining lays down new bone in thin layers. Dead tumour tissue causes fever and high inflammation tests, like an infection.</p>
${F.chart("How the disease moves", [
F.s("EWSR1 joins a partner gene in one cell"), F.a,
F.s("Growth in the marrow: deep ache, night pain"), F.a,
F.s("Through the bone: lump, weak bone, sometimes fever"), F.a,
F.d("Spread by blood?"), F.a,
F.b([["Seen on scans", F.e("Lung, other bones, bone marrow")], ["Not seen", F.s("Tiny hidden deposits are still likely: chemotherapy for all")]])])}
<p>Spread goes to the lungs in about 10% of patients, to bone or marrow in about 10%, and to several places or elsewhere in about 6%.${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Which chemotherapy?", `The American trial gave VDC/IE every 2 weeks and did better than every 3 weeks${r(3, 4)}. Europe used VIDE for years. The UK guideline now prefers the 2-weekly VDC/IE plan${r(1)}`, "The cancer centre chooses. Ask for the written plan so that local staff know the cycle"],
["Needle or open biopsy?", `UK: a core needle is the usual way${r(1)}. An older American study found open biopsy gave the answer in 22 of 25 (88%). Only 6 had a needle sample, and 3 of those gave it${r(7)}. A German review leaves it open${r(8)}`, "Either, but only in the tumour centre"],
["Bone marrow sample for all?", `The UK guideline no longer insists if a whole-body MRI or PET-CT has been done${r(1)}. Trial plans used it${r(2)}`, "May still be needed where PET-CT is hard to get"],
["Can MRI tell it from infection?", `A soft tissue lump and a sharp edge in the marrow favour tumour, but are right only about 60–80% of the time${r(6)}`, "MRI guides. It does not prove. Tissue is needed"],
["Fever level after chemotherapy", `WHO uses 38.0 °C or more with neutrophils below 1.0${r(18)}. ${P("febrile-neutropenia", "Febrile neutropenia")} in this app uses above 38 °C and 0.5 or less`, "At 38.0 °C treat first, count later"],
["How fast to refer?", `The UK bone guideline says urgent${r(1)}. ${P("bone-tumours", "Bone tumours")} in this app uses 48 hours for a child or young person`, "Use 48 hours"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>The story</h3>
<ul>
<li>Deep pain in one bone. It may come and go at first, then stays. <b>Night pain is a red flag.</b>${r(1)}</li>
<li>A lump that appears later and grows.${r(1)}</li>
<li>Often a knock or a fall is blamed. This does not rule out cancer.${r(1)}</li>
<li>Fever, tiredness and weight loss are less common. They may mean that the disease has spread.${r(1)}</li>
<li>Sometimes the first sign is a broken bone after a small injury.${r(1)}</li></ul>
<h3>By site</h3>
${tbl(["Site", "How it may show"], [
["Thigh, shin, arm", "Pain, limp, swelling between the joints rather than at the joint"],
["Pelvis", "Vague hip, buttock or groin pain. Nerve pain down the leg. Trouble with urine or stool. Often large before it is found"],
["Rib or chest wall", "Chest wall pain or lump, fluid around the lung, short breath"],
["Spine", "Back pain at rest or at night, weak legs, loss of bladder control"],
["Soft tissue", "A growing lump, with or without pain"]])}
<h3>Examination</h3>
<p>Feel the whole limb and compare sides. Measure the lump. Check movement, pulses, power and feeling. Feel nodes, liver and spleen. Listen to the chest. Examine the back and the legs in every child with back pain. In small children, pain may show only as a limp, poor sleep or refusing to play.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "For it", "Against it, or how to tell"], [
[P("bonejoint-child", "Bone or joint infection"), "Short history, high fever, cannot bear weight, positive blood culture", "Ewing may also have fever, high ESR and dead fluid like pus. No quick answer to antibiotics, or a big soft tissue mass, points to tumour"],
["Tuberculosis of bone", "Long history, contact, night sweats, cold abscess, spine with disc loss", "Needs tissue for both TB tests and cancer tests"],
[P("bone-tumours", "Osteosarcoma"), "Near the knee, end of a long bone, tumour makes bone", "Biopsy"],
[P("chronic-nonbacterial-osteomyelitis", "Non-infective bone inflammation"), "Many bones, comes and goes, well child", "A diagnosis made only after cancer and infection are ruled out"],
["Langerhans cell histiocytosis", "Young child, punched-out holes, skull", "Biopsy"],
["Lymphoma or leukaemia in bone", "Pale, bruises, nodes, low counts", "Blood film, marrow. Avoid steroids before the sample"],
["Stress fracture", "New sport, pain with use, better with rest", "MRI shows a line and no mass"],
["Growing pains", "Both legs, evening, normal by day, normal examination", "One-sided, constant or daytime pain is not growing pain"],
["Over 40 years: spread or myeloma", "Known cancer, weight loss, anaemia", P("myeloma-adult", "Myeloma") + " tests and a search for the first cancer"]])}
${box("amber", "Infection and tumour can look the same", `<p>In one study of MRI, two features helped: a soft tissue mass was right in about 8 of 10 cases, and a sharp edge between sick and normal marrow in about 6 of 10.${r(6)} In another, only the mass and the child's ethnic group separated the two.${r(7)} If a "bone infection" does not behave, think again.</p>`)}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "What to look for", "When"], [
["X-ray, two views, whole bone", `Bone eaten away with a blurred edge, new bone, lifted lining in layers ("onion skin") and a soft tissue shadow. <b>A normal film does not rule it out</b>${r(1)}`, "First day"],
["Blood count, ESR, kidney, liver, calcium, alkaline phosphatase", `High white cells, CRP and ESR, with fever, fit both infection and tumour${r(8)}`, "First day"],
["LDH", `A high value goes with a worse outlook${r(1)}`, "With first bloods"],
["Blood culture", "If there is fever, before antibiotics", "First day"],
["MRI of the whole bone and both joints", `Size, soft tissue, nerves, vessels, jumps within the same bone${r(1)}`, "Urgent, before biopsy"],
["Chest CT", `Lung deposits. A chest X-ray can miss small ones${r(1)}`, "Staging"],
["Whole-body MRI or PET-CT", `Other bones and marrow${r(1)}`, "Staging at the centre"],
["Biopsy at the centre", `Core needle in a line that can be cut out later. Stains include CD99. EWSR1 must be tested by FISH or a fusion test${r(1)}. Send part for culture, including TB`, "After scans"],
["Heart scan, kidney function", `Needed before these drugs${r(1)}`, "Before cycle 1"],
["Pregnancy test", "Every girl or woman who could be pregnant", "Before X-rays of the pelvis, CT and chemotherapy"]])}
<h3>Reading the X-ray</h3>
${F.chart("Is this film worrying?", [
F.d("Blurred edge, broken lining, layered new bone, or soft tissue mass?"), F.a,
F.b([["Yes", F.e("Call the tumour centre. MRI. No local biopsy")], ["No", F.d("Pain lasting, at night, or a lump?")]]), F.a,
F.b([["Yes", F.s("Urgent MRI or referral even with a normal film")], ["No", F.ok("Treat the clear cause. Look again in 2 weeks or sooner if worse")]])])}
<p class="small">The 2-week review is practical advice. It has no trial behind it.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
<p>In practice there are two stages: <b>localised</b> and <b>spread</b>. Where it has spread matters. Fewer than 21% with bone spread were free of relapse at 5 years, against 55% with spread only to the lung or its lining.${r(1)}</p>
${tbl(["Level", "Findings", "Action"], [
["Red: now", "Weak legs, numb saddle area, new bladder trouble. Fever after chemotherapy. Short breath from a chest mass. Uncontrolled pain or bleeding", "Treat here at once and arrange transfer the same day"],
["Orange: within 48 hours", "Suspicious X-ray. Lump on a bone. Break through an odd area of bone. Night pain in a child", "Phone the national hospital bone and children's teams. Send images"],
["Yellow: within 2 weeks", "Lasting pain with a normal film and no lump", "MRI or specialist visit"]])}
<h3>Features with a worse outlook</h3>
<p>Spread at diagnosis, pelvis or spine, large tumour, high LDH, age over 15, poor response to chemotherapy, and tumour that cannot be fully removed.${r(1)}</p>
<div class="calc" data-calc="ewingbonecheck"></div>
<h3>What to send from Bhutan</h3>
<ul>
<li>Original X-rays and MRI files, blood results, and a short note of when pain and fever began.</li>
<li>Limb in a splint. Pain plan in writing. Clear words: "No biopsy done."</li>
<li>If someone has already cut or drained: say where, what was seen, and send the glass slides and tissue block.</li></ul>
` },

{ id: "manage", title: "Management", html: `
${box("red", "Before transfer", `<ol>
<li>Good pain relief by weight. See the medicines section.</li>
<li>Splint a painful or broken limb. <b>No nail, plate or screws</b> in a suspected tumour.${r(1)}</li>
<li>No biopsy, no scraping, no drain unless the patient is in danger from pus.</li>
<li>If infection is possible, take blood cultures and start treatment as in ${P("bonejoint-child", "bone and joint infection in children")}, and still ask for MRI.</li>
<li>Call the centre, tell the family the truth in simple words, and give a date.</li></ol>`)}
<h3>Step by step</h3>
${tbl(["Step", "What happens", "When"], [
["1. Prove and stage", "Scans, then biopsy, gene test, chest CT", "First days at the centre"],
["2. Protect", `Sperm storage for males of reproductive age. Fertility visit for females${r(1)}. Heart and kidney tests. Dental check. Vaccines reviewed`, "Before the first dose"],
["3. First chemotherapy", "Shrinks the tumour and treats hidden spread", "Several cycles"],
["4. Local treatment", "Surgery, radiotherapy, or both", "After first chemotherapy"],
["5. More chemotherapy", `The 2-weekly plan has 14 cycles in all${r(1)}`, "Months"],
["6. Follow up", "For relapse and late harm", "For life"]])}
<h3>What the chemotherapy trials show</h3>
${tbl(["Trial", "Who", "Result"], [
["Every 2 weeks against every 3 weeks (AEWS0031)", "568 people under 50 years, localised disease", `Well at 5 years: 73% against 65%${r(3)}. At 10 years alive: 76% against 69%${r(4)}`],
["Newly found spread (AEWS1221)", "Standard plan, with or without an added antibody", `On the standard plan, 37% were free of the disease at 3 years and about 60% were alive. The antibody did not help${r(5)}`],
["Every 2 weeks in Kerala", "31 children", `Fever with very low white cells in 32% of cycles. No death from treatment${r(12)}`]])}
<p>VDC means vincristine, doxorubicin and cyclophosphamide. IE means ifosfamide and etoposide. <b>This page gives no chemotherapy doses.</b> They must come from the centre's written plan.</p>
<h3>Surgery</h3>
<p>The aim is to take out the whole area of bone with a rim of normal tissue, and keep a useful limb where this is safe.${r(1)} Amputation is sometimes the better choice for cure or function.</p>
<h3>Radiotherapy</h3>
<p>Used when the tumour cannot be fully removed, and after surgery if the edge is not clear, if 90% or less of the tumour died, if a broken bone had moved, in the spine or pelvis, or for a rib tumour with fluid in the chest.${r(1)} Radiotherapy to both lungs is considered for lung spread.${r(1)}</p>
<h3>If it comes back</h3>
<p>Return more than 2 years after diagnosis does better. Half of people live about 1 year after relapse. A trial that compared four drug plans ranked high-dose ifosfamide first.${r(1)} Ask early what the patient wants, and bring in ${P("palliative-care", "palliative care")} or ${P("palliative-child", "children's palliative care")} alongside treatment.</p>
<h3>Emergency 1: weak legs</h3>
<p>MRI of the whole spine within 24 hours. In adults this app gives dexamethasone 16 mg at once; see ${P("cord-compression-adult", "spinal cord compression")}. No reliable child dose was found for this page, so phone the children's cancer team. Try to avoid cutting the back of the spine before the tumour team has spoken. Some patients stay stable without surgery while the diagnosis is made.${r(1)}</p>
<h3>Emergency 2: fever after chemotherapy</h3>
${F.chart("Temperature 38.0 °C or more, or unwell, after chemotherapy", [
F.s("Blood culture, blood count, lactate. Look at the line site, mouth, skin, back passage from outside"), F.a,
F.e("Antibiotic into a vein within 1 hour. Do not wait for the count"), F.a,
F.d("Is piperacillin with tazobactam there?"), F.a,
F.b([["Yes", F.s("Give it")], ["No", F.s("Ceftriaxone plus gentamicin, and transfer")]]), F.a,
F.s("Fluids if in shock. Call the centre the same hour")])}
<p>No enema, suppository, rectal thermometer or injection into muscle when white cells or platelets may be low. This is usual cancer practice; no trial was read for it.</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>Only supportive medicines are given here. Under 18, weigh the child first.</p>
${tbl(["Medicine", "Adult", "Child", "Limits and supply"], [
[dr("paracetamol", "Paracetamol") + " by mouth", `0.5–1 g every 4–6 hours. Single maximum 1 g. Daily maximum 4 g${r(16)}`, `15 mg/kg every 6–8 hours${r(15)}. Single maximum 1 g. Daily maximum used here 60 mg/kg, never above 4 g. 20 kg: 300 mg`, `Severe kidney disease: at least 6 hours apart${r(16)}. Avoid in severe liver failure. Tablet and syrup at all levels${r(17)}. <b>After chemotherapy take the temperature first</b>`],
[dr("ibuprofen", "Ibuprofen") + " by mouth, with food", `400 mg every 8 hours${r(15, 16)}. Here stay at 1,200 mg a day`, `Over 6 months: 5 mg/kg every 8 hours${r(15)}. Single maximum 400 mg. Daily maximum 15 mg/kg at this dose. 20 kg: 100 mg`, `<b>Not during chemotherapy</b>, with low platelets, kidney disease, dialysis with urine left, or bleeding. 400 mg tablet at all levels${r(17)}`],
[dr("morphine", "Morphine") + " by mouth, quick form", `5–10 mg every 4 hours${r(16)}. Start at 5 mg or less if old or frail`, `1–11 years: 0.2–0.3 mg/kg every 4 hours, single maximum 10 mg. 12–17 years: 5–10 mg every 4 hours${r(16)}. 20 kg: 4–6 mg`, `No fixed daily maximum: raise only after review. Kidney failure or dialysis: avoid or ask. 10 mg tablet from district level${r(17)}. Always add a laxative`],
["Morphine into a vein", `0.1 mg/kg every 4–6 hours${r(15)}. First dose not above 5 mg${r(16)}`, `6 months–11 years: 0.1 mg/kg over at least 5 minutes${r(16)}, every 6 hours by the Bhutan guideline${r(15)}. 12–17 years: first dose up to 5 mg. 20 kg: 2 mg`, `Dilute so that it can be given slowly over 5 minutes. Fast injection can stop breathing and stiffen the chest wall${r(19)}. Keep naloxone and oxygen ready. The US label says safety by vein under 18 is not proved${r(19)}`],
[dr("piptazo", "Piperacillin with tazobactam") + " for fever", `4.5 g into a vein every 6 hours${r(18)}. Daily maximum 18 g`, `100 mg/kg of the piperacillin part every 8 hours${r(18, 20)}. Age 2–9 months: 80 mg/kg${r(20)}. Single maximum 4 g of piperacillin (4.5 g of the mixture), daily maximum 12 g at this dose. Over 40 kg: adult dose${r(20)}. 20 kg: 2 g of piperacillin`, `Infuse over 30 minutes. Adult clearance 20–40: 3.375 g every 6 hours. Below 20: 2.25 g every 6 hours. Haemodialysis: 2.25 g every 8 hours and 0.75 g after each session. Child with kidney disease: no dose worked out, ask${r(20)}. <b>Not on the Bhutan list</b>${r(17)}`],
[dr("ceftriaxone", "Ceftriaxone") + ", if the above is missing", `2 g once a day${r(16, 18)}`, `80 mg/kg once a day, the WHO dose for other severe infections${r(18)}. Single and daily maximum here 2 g, as on the US label for serious infection${r(20)}. 20 kg: 1.6 g`, `50 mg/kg or more must go by infusion, not a push${r(16)}: over 30 minutes, 10–40 mg/mL${r(20)}. eGFR below 10: not above 2 g a day; child not above 50 mg/kg${r(16)}. Never with calcium drips. 1 g vial: regional and national. 250 mg vial: all levels${r(17)}`],
[dr("gentamicin", "Gentamicin") + ", with ceftriaxone", `5 mg/kg once a day by infusion${r(16, 18)}`, `7 mg/kg once a day by infusion${r(16)}. 20 kg: 140 mg`, `Infuse over 30 minutes to 2 hours. One dose a day is the maximum. No milligram ceiling found: in obesity base the dose on lean weight${r(20)}. Avoid once-a-day dosing if clearance is below 20 or on dialysis${r(16)}. All levels${r(17)}`]])}
${box("amber", "Second-best antibiotics", `<p>Ceftriaxone with gentamicin is a bridge, not equal care. Ceftriaxone does not cover Pseudomonas, and gentamicin is hard on kidneys already stressed by ifosfamide. Give the first dose, then move the patient. The choice follows ${P("febrile-neutropenia", "febrile neutropenia")} in this app.</p>`)}
<h3>Harm to watch for from the cancer drugs</h3>
${tbl(["Drug", "Watch for"], [
["Vincristine", `Weak feet, severe constipation, blocked bowel. Fatal if given into the spine${r(21)}`],
["Doxorubicin", `Heart weakness, even years later${r(13)}. Tissue burn if it leaks${r(21)}`],
["Cyclophosphamide, ifosfamide", `Blood in urine, infertility. With ifosfamide also kidney damage, salt loss and confusion${r(21)}. Kidney disease was more common when ifosfamide and etoposide were added${r(14)}`],
["Etoposide", `Low blood pressure if run fast${r(21)}. Later leukaemia, a risk after this chemotherapy as a whole${r(1)}`]])}
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["Child under 5", "Rare. Think of infection, leukaemia, histiocytosis and neuroblastoma too. Radiotherapy harms growth"],
["Teenager", `Body image, school, sexual health and privacy matter. Offer sperm storage before the first dose${r(1)}`],
["Adult over 40", `Look for spread from another cancer first${r(1)}. Chemotherapy is harder to bear`],
["Pregnancy", "Rare. MRI without contrast and ultrasound first. Joint plan with the cancer and obstetric teams. No trial to guide doses"],
["Breastfeeding", "Stop during chemotherapy. Ask the centre"],
["Spine tumour", `In 85 patients in Delhi, 45% had spread and half lived about 29 months. Low albumin went with worse survival${r(11)}. Feed the patient well`],
["Kidney disease", "Ifosfamide and gentamicin need special care. Tell the centre"],
["Far from hospital", "Agree before discharge: thermometer, phone number, nearest hospital with antibiotics, travel money"]])}
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>Worked case: a boy with a hot, painful thigh</h3>
<p>A 12-year-old boy, 34 kg, from Zhemgang has had thigh pain for 10 weeks. It began after a fall at football and now wakes him at night. He had two courses of oral antibiotics. Temperature 38.1 °C. The mid-thigh is firm, warm and swollen. The knee and hip move freely. ESR is 78.</p>
<ol>
<li><b>Question 1: infection or something else?</b> Both are possible. Ten weeks, night pain, a firm mass and failed antibiotics are against simple infection.</li>
<li><b>X-ray:</b> moth-eaten mid-shaft with thin layers of new bone and a soft tissue shadow.</li>
<li><b>Done at the district hospital:</b> blood cultures, blood count, LDH, kidney tests, splint, no needle.</li>
<li><b>Pain relief:</b> paracetamol 15 × 34 = 510 mg, so 500 mg every 6 hours. Daily total 2 g, under the limit of 60 × 34 = 2,040 mg. Morphine by mouth 0.2 × 34 = 6.8 mg, so start with half of a 10 mg tablet (5 mg) every 4 hours, with a laxative.</li>
<li><b>Call the same day.</b> MRI at the national hospital shows a large mass with a sharp marrow edge. Chest CT is clear.</li>
<li><b>Referred to India without a biopsy.</b> Core biopsy there: CD99 positive, EWSR1 joined. Localised Ewing sarcoma.</li>
<li><b>Home after cycle 2:</b> temperature 38.4 °C on day 9. The local hospital gives ceftriaxone 80 × 34 = 2,720 mg, held at the 2 g maximum, by infusion, and gentamicin 7 × 34 = 238 mg, so 240 mg, within the hour. Then he is transferred.</li></ol>
<h3>Other situations</h3>
${tbl(["Situation", "What to do"], [
["Surgeon opened an \"abscess\" and found grey tissue", "Stop. Send tissue for cancer tests and TB tests. Close with a short straight cut in the line of the limb. Call the centre"],
["Break through a strange area of bone", "Splint. X-ray of the whole bone. MRI. No metalwork"],
["Girl of 16, back pain and weak legs", "MRI of the whole spine within 24 hours. Phone the centre at once"],
["Family asks for herbal treatment first", "Be kind and clear: most can be cured now, few once it spreads. Ask what they fear. Offer both teams"],
["Family cannot travel", "Ask the national hospital about support. If they still refuse, give good pain relief and palliative care, and keep the door open"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Group", "Outlook"], [
["Localised, full treatment", `Almost 80% alive at 5 years${r(1)}`],
["Spread at diagnosis", `20–40% alive at 5 years${r(1)}`],
["Bone or marrow spread, or relapse", `10–45% at 5 years in different reports${r(1)}`],
["Gujarat, children, all stages", `55% alive at 3 years${r(10)}. Seven who left treatment or had missing data were not counted, so true results may be worse`]])}
<h3>Early harm</h3>
<p>Infection with low white cells, bleeding, mouth sores, poor feeding, broken bone, clots, wound infection, implant infection.</p>
<h3>Late harm</h3>
${tbl(["Harm", "What is known", "What to do"], [
["Heart weakness", `About 1 in 7 long-term survivors of osteosarcoma or Ewing sarcoma in one study${r(13)}`, "Heart scan at times set by the centre. Extra care in pregnancy"],
["Kidney disease", `About 3% by 30 years with the five-drug plan, under 1% with the older three drugs${r(14)}`, "Blood pressure, creatinine, urine protein"],
["Second cancer", `Leukaemia can come 2–5 years after treatment${r(1)}. Bone cancer can grow in the radiotherapy field later`, "Blood count if pale or bruised. X-ray for new pain in the old field"],
["Early death", `Survivors had about 6 times the expected death rate in a large American study${r(14)}`, "Lifelong review, no smoking"],
["Infertility, short limb, joint failure, low mood", "Common and often not asked about", "Ask at every visit"]])}
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["Time after treatment", "Visits", "At each visit"], [
["Years 1–3", `Every 2–4 months${r(1)}`, "Examination, chest X-ray, X-ray of the old site"],
["Years 4–5", `Every 6 months${r(1)}`, "The same"],
["After 5 years", `Once a year${r(1)}`, "The same, with heart, kidney, blood pressure and mood"]])}
<h3>Tell the patient and family</h3>
<ul>
<li>This is a cancer, and in many it can be cured. Treatment takes most of a year.</li>
<li>You did not cause it. It does not spread to others.</li>
<li><b>Fever of 38.0 °C or more, or shivering: go to hospital now, day or night. Do not take paracetamol first and wait.</b></li>
<li>Go at once for weak legs, trouble passing urine, heavy bleeding, fits, confusion or short breath.</li>
<li>Carry the treatment plan and the centre's phone number.</li>
<li>No live vaccines during treatment. The family should be up to date with theirs.</li>
<li>Use good contraception during treatment.</li>
<li>After an implant, avoid contact sport unless the surgeon agrees.</li></ul>
<p>See ${P("fertility-preservation-cancer", "keeping fertility")} and ${P("cancer-survivorship", "life after cancer")}.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Child or young adult with bone pain or a lump", [
F.d("Weak legs, or fever after chemotherapy?"), F.a,
F.b([["Yes", F.e("Emergency care and same-day transfer")], ["No", F.s("X-ray two views, blood count, ESR, LDH")]]), F.a,
F.d("Suspicious film or a lump?"), F.a,
F.b([["Yes", F.e("Call the centre within 48 hours. MRI. No local biopsy")], ["No", F.s("Night pain or pain that lasts: MRI")]]), F.a,
F.s("Core biopsy at the centre, EWSR1 test, chest CT, whole-body scan"), F.a,
F.b([["Localised", F.ok("Chemotherapy, surgery or radiotherapy, more chemotherapy")], ["Spread", F.s("Chemotherapy, then treat each site if possible. Palliative team joins early")]])])}
${F.chart("\"Bone infection\" that is not getting better", [
F.s("48–72 hours of the right antibiotic"), F.a,
F.d("Fever, pain and CRP falling?"), F.a,
F.b([["Yes", F.ok("Carry on, repeat X-ray at 2 weeks")], ["No", F.s("MRI. Ask the tumour centre before any drain or scrape")]]), F.a,
F.s("Any tissue taken goes for culture, TB tests and cancer tests")])}
<p class="small">The times in the second chart are practical advice.</p>
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Better"], [
["Blaming a fall", "Delay of months", "X-ray if pain lasts or wakes the child"],
["\"The X-ray is normal\"", "Early disease can be missed", "MRI if pain or a lump stays"],
["Repeated antibiotics without a culture", "Hides the time lost", "Culture, MRI, then decide"],
["Draining or scraping locally", "Spreads tumour cells in the wound", "The centre takes the sample"],
["Nail or plate in a strange fracture", "Seeds the whole bone", "Splint and refer"],
["Cutting tissue only for culture", "The cancer is missed", "Always split the sample"],
["Waiting for the blood count in fever", "Sepsis kills in hours", "Antibiotic within 1 hour"],
["Starting chemotherapy before asking about fertility", "Cannot be undone", "Ask on the first day"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene test proves Ewing sarcoma?", `A joined EWSR1 gene, found by FISH or a fusion test. The CD99 stain helps but is not enough alone.${r(1)}`)}
${qa("Student", "Name four common sites.", `Long bones, pelvis, ribs and spine.${r(1)}`)}
${qa("Student", "Why does everyone need chemotherapy, even with one small tumour?", `Hidden spread is almost always there. With surgery or radiotherapy alone, fewer than 10% lived 5 years.${r(1)}`)}
${qa("Intern/MO", "A 14-year-old has fever, thigh swelling and ESR 80. What must you not do?", "Do not open or scrape the bone locally. Take cultures, X-ray and MRI, and treat infection if likely, while asking the tumour centre.")}
${qa("Intern/MO", "The X-ray is normal but night pain goes on. What next?", `Urgent MRI or referral. A normal film does not rule out a bone cancer.${r(1)}`)}
${qa("Intern/MO", "A 20 kg child has 38.3 °C nine days after chemotherapy. You have only ceftriaxone and gentamicin. Doses?", "After a blood culture, within 1 hour: ceftriaxone 80 × 20 = 1.6 g by infusion, and gentamicin 7 × 20 = 140 mg by infusion if kidney function allows. Then transfer.")}
${qa("Intern/MO", "A broken thigh bone shows a moth-eaten area. Fix it tonight?", `No. Splint, relieve pain, and refer. Metalwork must wait until tumour is ruled out.${r(1)}`)}
${qa("Specialist", "What did 2-weekly chemotherapy add in localised disease?", `Event-free survival at 5 years rose from 65% to 73%. At 10 years, 76% against 69% were alive.${r(3, 4)}`)}
${qa("Specialist", "When is radiotherapy added after surgery?", `Unclear edge, 90% or less tumour death, moved fracture, spine or pelvis, or a rib tumour with fluid in the chest.${r(1)}`)}
${qa("Specialist", "How reliable is MRI against osteomyelitis?", `A soft tissue mass was correct in about 80%, a sharp marrow edge in about 60%. Tissue is still needed.${r(6)}`)}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gerrand C, et al. UK guidelines for the management of bone sarcomas. Br J Cancer 2025. ${D("10.1038/s41416-024-02868-4")}</li>
<li id="ref-2">Euro Ewing 2012 trial protocol. Trials 2020. ${D("10.1186/s13063-019-4026-8")}</li>
<li id="ref-3">Womer RB, et al. Interval-compressed chemotherapy for localized Ewing sarcoma. J Clin Oncol 2012. ${D("10.1200/jco.2011.41.5703")}</li>
<li id="ref-4">Cash T, et al. Ten-year results of interval-compressed chemotherapy. J Clin Oncol 2023. ${D("10.1200/jco.23.00053")}</li>
<li id="ref-5">DuBois SG, et al. Ganitumab added to chemotherapy in metastatic Ewing sarcoma. J Clin Oncol 2023. ${D("10.1200/jco.22.01815")}</li>
<li id="ref-6">Kasalak Ö, et al. MRI signs of Ewing sarcoma and osteomyelitis. Acta Radiol 2019. ${D("10.1177/0284185118774953")}</li>
<li id="ref-7">McCarville MB, et al. Distinguishing osteomyelitis from Ewing sarcoma on radiography and MRI. AJR 2015. ${D("10.2214/ajr.15.14341")}</li>
<li id="ref-8">Zöllner SK, et al. Ewing sarcoma: diagnosis, treatment, clinical challenges. J Clin Med 2021;10:1685. ${D("10.3390/jcm10081685")}</li>
<li id="ref-9">Chakraborty D, et al. Trends in incidence of Ewing sarcoma of bone in India, 1982–2011. J Bone Oncol 2018. ${D("10.1016/j.jbo.2018.04.002")}</li>
<li id="ref-10">Doctor C, et al. Children and adolescents with Ewing sarcoma at a cancer centre in India. Cureus 2025. ${D("10.7759/cureus.77423")}</li>
<li id="ref-11">Sasi A, et al. Ewing sarcoma of the spine, Delhi. Pediatr Hematol Oncol 2024. ${D("10.1080/08880018.2023.2296949")}</li>
<li id="ref-12">Pal, et al. Interval-compressed chemotherapy in children, Kerala. J Pediatr Hematol Oncol 2025. ${D("10.1097/mph.0000000000002994")}</li>
<li id="ref-13">Bishop MW, et al. Cardiomyopathy in survivors of osteosarcoma and Ewing sarcoma. Cancer Epidemiol Biomarkers Prev 2020. ${D("10.1158/1055-9965.epi-20-0076")}</li>
<li id="ref-14">Ramsey, et al. Late outcomes of Ewing sarcoma, Childhood Cancer Survivor Study. Cancer 2026. ${D("10.1002/cncr.70504")}</li>
<li id="ref-15">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: section 13.16, and the pain medicine table in the burns section.</li>
<li id="ref-16">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: paracetamol, ibuprofen, morphine, ceftriaxone, gentamicin.</li>
<li id="ref-17">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-18">World Health Organization. The WHO AWaRe antibiotic book, 2022: febrile neutropenia, and severe infections in children.</li>
<li id="ref-19">US Food and Drug Administration. Morphine sulfate injection, prescribing information (read Jan 2027).</li>
<li id="ref-20">US Food and Drug Administration. Piperacillin–tazobactam, ceftriaxone and gentamicin injections, prescribing information (read Jan 2027).</li>
<li id="ref-21">US Food and Drug Administration. Vincristine, doxorubicin, cyclophosphamide, ifosfamide and etoposide, prescribing information: warnings only (read Jan 2027).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Item", "Status", "Note"], [
["Needed parts read in the full text", "<span class='pass'>Yes</span>", "1, 2, 6, 8, 9, 10 and 15–21"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "3, 4, 5, 7, 11, 12, 13, 14"],
["Pain doses", "<span class='pass'>Checked</span>", "Bhutan guideline against the Bhutan formulary. The guideline spaces paracetamol and child morphine further apart"],
["Ceftriaxone for a child", "<span class='flag'>Borrowed</span>", "80 mg/kg is the WHO dose for other severe infections. WHO names piperacillin with tazobactam, not ceftriaxone, for this fever. The US label gives 50–75 mg/kg a day and not above 2 g for serious infection"],
["Piperacillin with tazobactam", "<span class='pass'>Checked</span>", "WHO against the US label. The two agree for adults and for children over 9 months. The kidney steps are from the label"],
["Lines without a number", "<span class='flag'>General knowledge</span>", "Parts of the site, comparison, special group and advice tables. No dose depends on them"],
["Steroid in cord compression", "<span class='flag'>From this app</span>", "The adult dose is from our own chapter. No child dose found"],
["No trial behind it", "<span class='flag'>Gap</span>", "Review times in the charts, colour levels, daily limits set lower than the formulary for ibuprofen and paracetamol"],
["Bhutan figures", "<span class='flag'>Not available</span>", "No local count of cases found"],
["Calculator", "<span class='pass'>Tested</span>", "ewingbonecheck"]], "qc")}
` }
]
});
})();
