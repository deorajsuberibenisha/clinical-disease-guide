/* Lathyrism (neurolathyrism), all ages. Batch 468, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "lathyrism",
title: "Lathyrism (Grass Pea Paralysis)",
subtitle: "Stiff weak legs after months of living on khesari dal: normal feeling, lasting damage, preventable",
age: "All ages", specs: ["neuro", "medicine", "paeds", "rehab", "ph"],
keywords: ["lathyrism", "neurolathyrism", "grass pea", "khesari dal", "kesari dal", "Lathyrus sativus", "teora", "lakh dal", "batri", "lang dal", "guaya", "chickling pea", "ODAP", "BOAA", "spastic paraparesis", "toxic spastic paraparesis", "famine paralysis", "scissor gait", "osteolathyrism", "stiff legs"],
related: ["hereditary-spastic-paraplegia","htlv-1-infection","cord-compression-adult","vitamin-b12-deficiency","subacute-combined-degeneration","transverse-myelitis","primary-lateral-sclerosis","potts-adult","spasticity-management","gait-disorder-adult","moderate-acute-malnutrition","cerebral-palsy"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Grass pea is a hardy pulse that feeds people when rains fail. Eaten as the main food for months, it can damage the nerve tracts to the legs. The legs become stiff and weak, often suddenly, while feeling stays normal. There is no cure, so most of the gain is in prevention, and in not missing a treatable cord disease.</p>
<div class="glance">
<div><h4>Think of it</h4><ul><li>Stiff, scissoring walk on the balls of the feet</li><li>Grass pea as the main food for 2 months or more</li><li>Drought, famine or deep poverty; often several people in one place</li></ul></div>
<div><h4>Expected signs</h4><p>Both legs, much the same. Brisk jerks, upgoing toes. Normal feeling.${r(5)}</p></div>
<div><h4>Not expected</h4><p>A sensory level, loss of feeling, back pain with fever, steady worsening. Look for another cause.</p></div>
<div><h4>Tests</h4><p>No blood test proves it. Use tests to rule out cord compression, ${P("vitamin-b12-deficiency", "B12 lack")}, HIV, syphilis and ${P("htlv-1-infection", "HTLV-1")}.</p></div>
<div><h4>Treat</h4><p>Stop grass pea, feed well, stretch, give a walking aid, treat stiffness with ${dr("baclofen")} if it causes trouble.</p></div>
<div><h4>Protect the others</h4><p>Check the family and village. Mix with cereal, soak and throw the water away, and get other food to them.</p></div>
</div>
${box("red", "Do not accept the label until these are excluded", `<ul><li>Weak legs with a sensory level, back pain, or new trouble passing urine: ${P("cord-compression-adult", "cord compression")} until MRI shows otherwise.</li><li>Fever, a hump or weight loss: ${P("potts-adult", "spinal TB")}.</li><li>Weak legs with absent jerks: this is not lathyrism. Think of Guillain-Barré syndrome and check breathing.</li></ul>`)}
${box("bt", "Bhutan note", `<p>We found no published case or survey from Bhutan, and the national treatment guideline has no section on it.${r(23)} Ask about khesari or mixed dal in anyone with unexplained stiff legs, above all people who lived or worked in the plains of India, Nepal or Bangladesh.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it", html: `
<p>Neurolathyrism is a toxic disease of the upper motor nerves caused by heavy, long eating of grass pea (<i>Lathyrus sativus</i>). It is not an infection and is not passed on. Two rarer forms are named: osteolathyrism (bone) and angiolathyrism (vessels).</p>
${tbl(["Place", "What was found"], [
[`Central India, Gondia ${r(2)}`, `Cases fell as intake fell. Most homes now ate less than 25 g a day, mainly as gravy`],
[`Chhattisgarh, India ${r(3)}`, `17,755 people seen; only 9 old cases`],
[`North-west Bangladesh, 1996 ${r(11)}`, `882 patients; 14 in every 10,000 people. Only 13% were female`],
[`Ethiopia, older epidemic ${r(9)}`, `Prevalence 2.4%. Median age at onset 11 years (range 3–44). Boys of 10–14 were hit most`],
[`North-east Ethiopia, 2021 ${r(13)}`, `5.5% of people in the area studied`],
[`North-east Ethiopia, 2026 ${r(14)}`, `Still active: 96% of patients needed a stick, and 21% reported divorce`]])}
<h3>Who is at risk</h3>
<ul>
<li>People for whom grass pea is the main food for more than about 2–4 months. In Ethiopia 48% of patients had eaten it for over 4 months, against 8% of healthy neighbours.${r(10)}</li>
<li>Boys and young men: 86% of patients in that study.${r(10)} In the 2026 survey men had about 3.6 times the odds.${r(14)}</li>
<li>Families without cereals, and those cooking in clay pots (over 4 times the risk).${r(7)}</li>
<li>People with blood group O had about 3 times the odds in one study.${r(10)} Nobody should use this to judge safety.</li></ul>
<p>Even then only a small share of those who eat it fall ill, and the reason is not known.${r(1)}</p>
` },

{ id: "patho", title: "How it harms", html: `
${F.chart("From the field to the stiff leg", [
F.s("Drought: rice, wheat or maize fails; grass pea survives"), F.a,
F.s("It becomes the main food for months, with few cereals or vegetables"), F.a,
F.s("The seed holds ODAP, an amino acid that over-excites nerve cells"), F.a,
F.d("Poor diet, heavy work, unknown personal risk?"), F.a,
F.b([["Most people", F.ok("Body breaks ODAP down. No illness")], ["A few", F.e("Long leg nerve tracts are damaged, often within days")]]), F.a,
F.e("Lasting stiff weakness of both legs")])}
<ul>
<li><b>ODAP</b> (also called BOAA) acts on a glutamate receptor in nerve cells. Humans can largely break it down, which is why ODAP alone does not explain the disease.${r(1)}</li>
<li><b>Amount in the seed.</b> Indian samples held about 0.63–0.65 g in 100 g,${r(3)} and about 1.25 g in one village.${r(2)} No level is proven safe for a person who eats little else.</li>
<li><b>Course.</b> Damage appears, settles and stays. It usually does not go on getting worse.${r(12)} Steady decline points to another disease.</li>
<li><b>Konzo</b>, seen in Africa with badly processed cassava, looks the same but has a different poison (cyanide).${r(6)} See ${P("cyanide-poisoning", "cyanide poisoning")}.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Question", "What they say", "This page"], [
[`Is some khesari safe?`, `Indian homes eating 64 g a day per adult share with other cereals had no cases.${r(4)} The national food rule still lists it as banned for sale, in each state from the date that state orders it.${r(22)}`, `Small amounts in a mixed diet look low-risk. That study had few daily-eating homes, so it does not prove safety. Never the main food`],
[`How much does soaking remove?`, `One laboratory: 12% after 9 hours of soaking, 27% with pressure cooking.${r(20)} A review quotes 70–80% after steeping split seed in hot water and throwing the water away.${r(21)}`, `Results depend on split or whole seed, hot or cold water, and whether water is thrown away. It lowers risk; it does not make the seed safe`],
[`Does soaking protect people?`, `Ethiopia: soaking before cooking about halved the risk.${r(7)}`, `Advise it, together with cereals and a time limit`],
[`Is it ever reversible?`, `A review and a Bangladeshi report: no.${r(6, 12)} An older study of 38 patients: some early symptoms partly eased.${r(5)}`, `Say that lasting stiffness is likely, and that early leg cramps or heaviness may ease`],
[`Sudden or slow onset?`, `Usually sudden;${r(6)} one survey definition says subacute or slow.${r(13)}`, `Accept both, but a slow course needs more tests`],
[`Is feeling always normal?`, `Examination: normal feeling.${r(5, 18)} In the 2026 survey 62.5% reported tingling.${r(14)}`, `Tingling as a complaint fits. Lost feeling on testing does not`]])}
` },

{ id: "presentation", title: "Symptoms and signs", html: `
<h3>The story</h3>
<p>A young man eating mostly grass pea wakes with heavy, stiff legs, or finds after hard work that he cannot run. Odd feelings in the legs are often reported at the start.${r(5)} Cramps, heavy legs and sudden spasms are common later complaints.${r(19)} Over days the stiffness settles at one level and stays.</p>
${tbl(["Look at", "Typical finding in 38 patients " + `${r(5)}`, "Worry if"], [
["Walk", "On the balls of the feet, knees crossing", "Staggering, or drop foot"],
["Tone", "High in thigh and calf muscles", "Low tone after the first days"],
["Power", "Weak in an upper motor nerve pattern, both sides", "One side only"],
["Jerks", "Brisk knees and ankles, clonus, upgoing toes", "Absent jerks"],
["Arms", "Usually spared; finger reflexes brisk in severe cases", "Wasting or clumsy hands: neck cord disease"],
["Feeling", "Normal", "A level on the trunk, or lost joint position sense"],
["Bladder and bowel", `Usually normal ${r(18)}`, `Cannot pass urine: urgent MRI. Some reports do describe urgency ${r(17)}`],
["Mind, speech, swallowing", "Normal", "Any change"]])}
<h3>Questions that make the diagnosis</h3>
<ol>
<li>What did you eat each day in the 6 months before this began? Which dal, how much, how many days a week?</li>
<li>Was there rice, maize, wheat or vegetables with it?</li>
<li>How was it cooked: raw, roasted, boiled, bread or gravy? Was the soaking water thrown away?</li>
<li>Was it wages in kind, food aid, or cheap mixed flour?</li>
<li>Is anyone else in the house or village walking stiffly?</li>
<li>Cassava as main food? Family history? Sex risk, transfusion, TB contact?</li></ol>
<h3>Children</h3>
<p>Children as young as 3 have been reported.${r(9)} A 12-year-old boy from Bihar had stiff legs with normal feeling, bladder, MRI and nerve tests. He had eaten grass pea as soup every day for years. He also had a leg vein clot and a bony lump.${r(17)} A child with stiff legs since infancy has ${P("cerebral-palsy", "cerebral palsy")} or a ${P("hereditary-spastic-paraplegia", "hereditary cause")}, not lathyrism.</p>
` },

{ id: "ddx", title: "What else could it be?", html: `
${tbl(["Condition", "Clue that separates it", "Test"], [
[P("cord-compression-adult", "Cord compression"), "Back pain, sensory level, bladder trouble, getting worse", "MRI whole spine, urgent"],
[P("potts-adult", "Spinal TB"), "Weeks of back pain, hump, weight loss", "MRI, GeneXpert on tissue"],
[P("cervical-spondylotic-myelopathy", "Neck cord disease"), "Older, clumsy hands, neck stiffness", "MRI neck"],
[P("vitamin-b12-deficiency", "B12 lack") + " with " + P("subacute-combined-degeneration", "cord damage"), "Lost position sense, tingling, anaemia, vegan diet", "Blood count, B12"],
[P("copper-deficiency", "Copper lack"), "Like B12 lack; past stomach surgery or high zinc", "Copper level"],
[P("htlv-1-infection", "HTLV-1 cord disease"), "Slow worsening over years, early bladder trouble, back pain", "HTLV-1 antibody and a confirming test"],
["Konzo", `Cassava as main food; children and women of child-bearing age; sudden ${r(6)}`, "Diet history"],
[P("transverse-myelitis", "Inflamed cord"), "Hours to days, sensory level, bladder", "MRI, spinal fluid"],
[P("ms-adult", "Multiple sclerosis"), "Attacks, eye pain, other signs", "MRI brain and cord"],
[P("hereditary-spastic-paraplegia", "Hereditary spastic paraplegia"), "Slow, family history, mild loss of vibration sense", "Genetic test if available"],
[P("primary-lateral-sclerosis", "Primary lateral sclerosis") + " or " + P("mnd-adult", "motor neurone disease"), "Keeps worsening, speech or arms involved, wasting", "EMG, time"],
["HIV or syphilis cord disease", "Risk history, other signs", "HIV test, " + P("syphilis", "syphilis") + " tests"]])}
<p>Why this matters: in the Bangladesh work 0.9% of supposed cases carried HTLV-1.${r(12)} Every item above with a treatment must be looked for once.</p>
` },

{ id: "invest", title: "Tests", html: `
<p>The diagnosis is made from diet, signs and exclusion. No test that a hospital can order confirms it.</p>
${tbl(["Test", "Why", "What to expect"], [
["MRI of the whole spine", "Compression, TB, inflammation", `Normal in the reported Indian child ${r(17)}. Needed urgently if any red flag`],
["Spine X-ray if no MRI", "Collapse, hump", "A normal film does not exclude compression"],
["Full count, B12", "B12 lack is treatable", "Treat on suspicion if B12 cannot be done soon"],
["HIV, syphilis tests", "Treatable cord disease", "Negative"],
["HTLV-1 antibody", "If slow, with bladder trouble, or no clear grass pea history", "Negative. May need sending out"],
["ESR, CRP, chest X-ray", "TB", "Normal"],
["Spinal fluid", "If MRI is normal and the story does not fit", "No set finding in the sources read"],
["Nerve tests", "If jerks are weak or muscles waste", `Normal in the Indian child ${r(17)}`],
["Creatinine", "Before baclofen", "Sets the dose"],
["Weight, height, arm circumference", "Hunger is part of the disease", "See " + P("moderate-acute-malnutrition", "malnutrition")],
["The food itself", "Keep 0.5–1 kg of the dal or flour if an outbreak is possible", "Food laboratory decides. The sample size is practical advice, without a source"]])}
<h3>A working definition</h3>
<p>Researchers count a case when a person has equal stiff weakness of both legs, no loss of feeling, and ate grass pea before or at the start.${r(13)} Add: no other cause found.</p>
<h3>What the seed looks like</h3>
<p>Khesari is a wedge-shaped, often grey-brown seed; split, it is yellow and can pass for other dals. This is general knowledge, not a test. When in doubt send a sample.</p>
` },

{ id: "staging", title: "How severe is it?", html: `
${tbl(["Stage " + `${r(15)}`, "Walking", "Main needs"], [
["1. Mild", "No stick", "Stretching, diet, avoid more damage"],
["2. Moderate", "One stick", "Add a stick, ankle supports, medicine if stiffness limits"],
["3. Severe", "Two sticks", "Add home changes, contracture care, work support"],
["4. Very severe", "Cannot walk even with sticks; crawls", "Wheelchair or cart, skin and hygiene care, full rehabilitation"]])}
<p>In Ethiopia more than half of 346 patients had severe loss of function, mostly in moving about.${r(16)} The stage at a few months is usually the stage for life, since the disease rarely moves on.${r(12)}</p>
<h3>Calculator: does it fit, and baclofen dose</h3>
<div class="calc" data-calc="lathcheck"></div>
` },

{ id: "manage", title: "Treatment, step by step", html: `
${tbl(["When", "Do", "Detail"], [
["Same day", "Look for red flags", "Sensory level, bladder, back pain, fever, absent jerks. If present: MRI or transfer now"],
["Same day", "Stop grass pea for the patient", "Replace with rice, maize, wheat, other dal, egg, vegetables. Find out what the family can really get"],
["Week 1", "Exclude treatable causes", "B12, HIV, syphilis, spine imaging, HTLV-1 where the story fits"],
["Week 1", "Start stretching and a walking aid", "Before any tablet"],
["Week 1–2", "Tell public health if two or more cases", "See prevention below and " + P("outbreak-notifiable", "outbreaks")],
["Week 2 on", "Treat stiffness that causes trouble", "Baclofen first. Goal: fewer spasms, easier washing, safer walking"],
["Month 1–3", "Review goals", "Stop tablets that do not help, slowly"],
["Later", "Ankle supports, casts, botulinum toxin or tendon surgery", "For a fixed or focal problem. No trials in lathyrism were found"]])}
${box("amber", "Be honest about cure", `<p>No drug is known to repair the nerve damage. The Indian child was given vitamin C, ${dr("gabapentin")} and perampanel for pain, heparin for the leg vein clot, and physiotherapy.${r(17)} One report cannot show that they worked. Do not sell tonics.</p>`)}
<h3>Rehabilitation</h3>
<ol>
<li><b>Stretch</b> calves, hamstrings and inner thighs every day. Hold each stretch long enough for the muscle to let go. Teach a family member.</li>
<li><b>Strengthen</b> hips, trunk and arms. Practise standing and turning.</li>
<li><b>Aids.</b> A stick of the right height, ankle supports to stop the foot pointing down, then crutches or a wheelchair.</li>
<li><b>Home and farm.</b> Level path, raised toilet seat, rail, seated work.</li>
<li><b>Skin and falls.</b> Shoes that protect the front of the foot. See ${P("pressure-ulcer", "pressure sores")} if the person cannot walk.</li>
<li><b>Life.</b> Work, school, marriage and mood suffer. Link to social support and a disability certificate where available.</li></ol>
<p>These steps follow general care of stiffness from cord damage (${P("spasticity-management", "spasticity")}, ${P("sci-rehab", "spinal cord rehabilitation")}). They were not tested in lathyrism trials.</p>
<h3>Bhutan: who does what</h3>
${tbl(["Level", "Can do", "Refer"], [
["PHC / 10-bedded", "Diet history, walk, jerks, feeling, bladder; find other cases; stop the food", "Everyone with new stiff legs. Same day if any red flag"],
["District hospital", "X-ray, blood count, HIV and syphilis tests, creatinine, baclofen, physiotherapy", "For MRI, unclear cause, children, fast change"],
["JDWNRH", "MRI, nerve tests, B12, rehabilitation, orthopaedic opinion", "HTLV-1 and toxin tests may need an outside laboratory"]])}
<p>Local practice may differ.</p>
` },

{ id: "drugs", title: "Medicines with doses", html: `
<p>These drugs ease stiffness. They do not treat the cause. Some patients stand only because their legs are stiff, so start low and check walking at each step.</p>
${tbl(["Drug", "Adult", "Child", "Limits and notes"], [
[`${dr("baclofen")} by mouth. In the Bhutan list: 10 mg tablet ${r(24)}`, `5 mg three times a day for 3 days, then 10 mg three times a day, then 15 mg, then 20 mg three times a day, going up every 3 days only if needed ${r(25, 26)}`, `Start about 0.3 mg/kg a day, split in 2–4 doses. Go up about once a week. Usual 0.75–2 mg/kg a day ${r(26)}`, `Adult: most in one dose 20 mg, most in a day 80 mg (US).${r(25)} UK: usually up to 60 mg; above 100 mg only in hospital.${r(26)} Child: never above 2 mg/kg a day, nor above 40 mg a day under 8 years or 60 mg from 8 years; split in 4, that is 10 mg or 15 mg a dose. This page does not start a child above 15 mg a day, the adult start. Tablets do not suit a child under 33 kg ${r(26)}`],
[`${dr("diazepam")} by mouth. In the list: 5 mg tablet ${r(24)}`, `2–10 mg 3–4 times a day. From 65 years or frail: 2–2.5 mg once or twice a day ${r(27)}`, `From 6 months: start 1–2.5 mg, 3–4 times a day; raise slowly ${r(27)}`, `Adult: most in one dose 10 mg, in a day 40 mg. Child: the label gives no upper limit, so do not pass the starting range without a specialist. Causes sleepiness, falls and dependence: short use, mainly at night, is our advice. Halve the dose in mild or moderate liver disease; do not use in severe liver disease. Reduce slowly, never stop suddenly ${r(27)}. Never with opioids or alcohol`],
[`Tizanidine. Not in the Bhutan list`, `2 mg every 6–8 hours, up to 3 doses a day. Raise by 2–4 mg a dose every 1–4 days ${r(28)}`, `No child dose found`, `Most in a day 36 mg; single doses above 16 mg not studied. Liver tests at the start and 1 month after the full dose. Never with ciprofloxacin or fluvoxamine. Can drop the blood pressure. Lower doses in kidney or liver disease. Reduce slowly when stopping ${r(28)}`],
[`Tolperisone. Not in the Bhutan list`, `150 mg twice a day for 12 weeks in the one trial ${r(19)}`, `No child dose found`, `See below`]])}
${box("red", "Baclofen: never stop suddenly", `<p>Sudden stopping can cause hallucinations and fits. Reduce over 1–2 weeks.${r(25, 26)} Kidney disease: about 5 mg a day only.${r(26)} It adds to the effect of alcohol and sedatives. Warn about sleepiness and falls.</p>`)}
<h3>Worked sums</h3>
<ul>
<li><b>Adult, 60 kg, normal kidneys.</b> Day 1–3: 5 mg × 3 = 15 mg a day. Day 4–6: 10 mg × 3 = 30 mg a day. If walking is better at 30 mg, stay there.</li>
<li><b>Child, 12 years, 36 kg.</b> 0.3 × 36 = 10.8 mg a day. Give 5 mg twice a day (10 mg), and go up about once a week. Usual range later: 0.75 × 36 = 27 mg to 2 × 36 = 72 mg, but the limit at this age is 60 mg a day.</li>
<li><b>Child, 20 kg.</b> The tablet is not suitable. Ask the child specialist about a liquid.</li></ul>
<h3>The evidence in lathyrism itself</h3>
<p>One blinded Ethiopian trial gave tolperisone 150 mg twice a day or a dummy tablet to 72 patients for 12 weeks. Of those on the drug, 75% felt better against 39%. Stiffness fell and walking was faster, mostly in milder stages.${r(19)} It is not on our list, and the summary gives no long-term result. Baclofen, diazepam and tizanidine have no trial in lathyrism that we could find; their use rests on other causes of stiffness.</p>
<p>The daily top dose of baclofen on our ${P("spasticity-management", "spasticity page")} is 100–120 mg. The labels read for this page stop at 80 mg (US), or 100 mg outside hospital (UK), so this page uses the lower figure.</p>
<h3>Not useful</h3>
<p>Steroids, antibiotics and repeated vitamin injections have no proven place. Give ${dr("vitamin_b12", "vitamin B12")} only when lack is found or cannot be excluded soon.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Points"], [
["Children", "Growth, school and contractures. Ankle supports early. Look for hunger in brothers and sisters. Diazepam may slow learning"],
["Pregnant women", "Stop grass pea. Use baclofen only if clearly needed. Taken through pregnancy it can cause stiffness, tremor and fits in the newborn when it stops, so reduce it slowly before birth " + r(25) + ". Diazepam near birth can make the baby sleepy. Tell the birth team"],
["Breastfeeding", "Improve the mother's food. Watch the baby for sleepiness if she takes diazepam"],
["Older people", "Falls. Lower drug doses. Neck cord disease is more likely than lathyrism"],
["Kidney disease", `Baclofen builds up and can cause coma. Use about 5 mg a day or avoid ${r(26)}`],
["Liver disease", "Avoid tizanidine if you can. Diazepam: half dose in mild or moderate disease, none in severe disease " + r(27)],
["Migrant and bonded workers", "Wages paid in khesari were a known pattern in the past. Ask privately, and involve social services"],
["Prisoners, refugees, famine relief", "Ask what the ration holds. A single-pulse ration is a warning sign"]])}
<p>Points without a reference are practical advice.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: the field hand who could not run</h3>
<p>A 19-year-old man returns from seasonal farm work in the plains. Five weeks ago he woke with heavy legs after a day of ploughing. He now walks on his toes and his knees rub together. He has no back pain or fever and passes urine normally. Knee jerks are very brisk, both toes go up, and pinprick, vibration and joint sense are normal. Hands are normal.</p>
<ol>
<li><b>First thought?</b> Upper motor nerve signs in both legs: a cord problem. MRI of the whole spine is asked for. It is normal.</li>
<li><b>Which history was missing?</b> Food. He was paid partly in dal. For 4 months he ate it boiled twice a day with little rice.</li>
<li><b>Tests?</b> Count, B12, HIV, syphilis and HTLV-1 tests are normal or negative.</li>
<li><b>Diagnosis?</b> Neurolathyrism, stage 2: he now needs one stick.</li>
<li><b>Treatment?</b> Stop the dal, full mixed diet, daily stretches, a stick. Baclofen 5 mg three times a day for night spasms, raised to 10 mg.</li>
<li><b>What else?</b> Two workmates also walk stiffly. Public health is called on both sides of the border.</li>
<li><b>At 6 months?</b> Cramps are less. The stiffness remains, and this was explained on day 1.</li></ol>
${tbl(["Situation", "Approach"], [
["Grass pea eater with a sensory level", "Do not blame the pea. MRI today"],
["Stiff legs slowly worse for 3 years", "HTLV-1, neck cord disease, hereditary and motor neurone disease"],
["Family asks if the baby can catch it", "No. But the baby shares the kitchen: change the food"],
["Patient falls more after baclofen", "He needed the stiffness to stand. Step down slowly"],
["Only food in the house is khesari", "Do not simply forbid it. Mix with any cereal, split and soak in hot water, throw the water away, and arrange food support this week"]])}
` },

{ id: "complications", title: "Complications and outlook", html: `
${tbl(["Problem", "Clue", "Action"], [
["Fixed short calf or hamstring", "Heel cannot reach the floor", "Stretch, cast, tendon surgery"],
["Falls and broken bones", "Bruises, fear of walking", "Aid, home changes"],
["Sores on feet or buttocks", "Broken skin", "Pressure relief, shoes"],
["Leg vein clot", `One swollen leg, as in the Indian child ${r(17)}`, P("vte-adult", "Scan and treat")],
["Bone pain or lumps (osteolathyrism)", `Linked with green shoots in Bangladesh ${r(12)}`, "X-ray"],
["Loss of work, divorce, low mood", "Ask directly", "Counselling, social support"],
["Hunger", "Low weight, anaemia", "Food, iron if needed"]])}
<p><b>Outlook.</b> The damage is usually permanent and usually does not progress.${r(12)} We found no reliable figure for life expectancy.</p>
` },

{ id: "followup", title: "Follow-up and prevention", html: `
${tbl(["When", "Check"], [
["2 weeks", "Results, diet in the house, drug effects, stretching technique"],
["6 weeks and 3 months", "Walk, falls, spasms, skin, weight. Any worsening: test again"],
["6–12 months, then yearly", "Aids, contractures, work, mood. Is baclofen still useful?"]])}
<p>These times are practical; no study sets them.</p>
<h3>Preventing new cases</h3>
${tbl(["Measure", "Evidence"], [
[`Never let it be the main food. Mix with cereals`, `In the famine study, boiled grass pea carried 2.8 times the odds with cereal and 5.2 times without.${r(8)} Mixing with cereals protected in a second study ${r(7)}. In a third, more than 3 parts grass pea to 1 part cereal carried about 6 times the odds, and eating only grass pea about 9 times ${r(15)}`],
[`Soak, throw the water away, then cook`, `About half the risk ${r(7)}. Keeping the water or only roasting removed under 5% in one laboratory ${r(20)}`],
[`Do not eat green unripe or plain boiled seed as a staple`, `At least 10 times the risk ${r(7)}`],
[`Gravy made with antioxidant-rich spices, not plain boiled seed`, `About a quarter of the risk ${r(7)}`],
[`Avoid clay cooking pots for it`, `Over 4 times the risk ${r(7)}`],
[`Do not sprout it`, `Germination raised ODAP by about 19% in one laboratory ${r(20)}`],
[`Fermenting`, `Cut ODAP by 13–62% ${r(20)}; fermented pancake was not linked with disease ${r(8)}`],
[`Send cereals early in drought`, `Food-aid cereal was linked with less disease ${r(8)}`]])}
<p>Home methods lower the toxin; they do not remove it.</p>
<h3>The law in India</h3>
<p>The national rule, in the version of 4 December 2026, bans the sale, and keeping or offering for sale, of kesari gram, its dal and flour, and any mix of these with Bengal gram or other pulses. The ban starts in a state only from the date that state's government orders it. Chance mixing of up to 2% is allowed in other pulses.${r(22)} Some states, such as Maharashtra, have lifted their bans,${r(1)} so it can still be met in markets and home fields. We found no Bhutan rule on khesari.</p>
<h3>Tell the family</h3>
<ul><li>This is not catching and not a curse.</li><li>Nobody in the house should live on this dal.</li><li>Come back at once for back pain, numbness, trouble passing urine or growing weakness.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Stiff weak legs and a grass pea diet", [
F.s("Both legs stiff and weak, brisk jerks, upgoing toes"), F.a,
F.d("Sensory level, bladder loss, back pain, fever or fast worsening?"), F.a,
F.b([["Yes", F.e("MRI whole spine today. Treat as cord emergency")], ["No", F.s("MRI soon; B12, HIV, syphilis; HTLV-1 if it fits")]]), F.a,
F.d("Another cause found?"), F.a,
F.b([["Yes", F.s("Treat that cause")], ["No", F.d("Grass pea as main food before it began?")]]), F.a,
F.b([["Yes", F.ok("Lathyrism: stop it, feed, stretch, aid, baclofen if needed")], ["No", F.s("Hereditary or motor nerve disease; neurologist")]]), F.a,
F.e("Look for others in the house and village. Tell public health")])}
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["No food history in a young person with stiff legs", "Diagnosis and the whole village missed", "Ask what was eaten for 6 months"],
["Calling it lathyrism despite a sensory level", "Cord compression becomes paralysis", "MRI first"],
["Promising recovery", "Money and hope lost", "Explain day 1; set walking goals"],
["Removing all stiffness", "Patient can no longer stand", "Small steps, watch the walk"],
["Stopping baclofen when tablets run out", "Fits, hallucinations", "Plan supply; taper"],
["Telling a hungry family only 'do not eat it'", "They will eat it in secret", "Arrange other food, teach soaking"],
["Treating one person", "Others fall ill next month", "Report and survey"]])}
<ul><li>Normal feeling with very stiff legs should make you ask about food.</li><li>The disease starts in the kitchen months before the clinic.</li></ul>
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which toxin is blamed, and in which plant?", "ODAP (also called BOAA), in grass pea, Lathyrus sativus, sold as khesari dal.")}
${qa("Student", "What are the key signs?", "Equal stiff weakness of both legs, scissor walk on the balls of the feet, brisk jerks and upgoing toes, with normal feeling.")}
${qa("Student", "How does konzo differ?", "The signs are the same. Konzo follows badly processed cassava and hits children and women of child-bearing age; lathyrism follows grass pea and hits young men most.")}
${qa("Intern / MO", "Which findings should stop you from making the diagnosis?", "A sensory level, lost position sense, back pain with fever, retention of urine, absent jerks or steady worsening.")}
${qa("Intern / MO", "First baclofen dose for a 60 kg adult with normal kidneys?", "5 mg three times a day for 3 days, then 10 mg three times a day. US label maximum 80 mg a day.")}
${qa("Intern / MO", "A 36 kg child of 12: starting baclofen?", "0.3 mg/kg a day is about 11 mg, so 5 mg twice a day. Maximum 60 mg a day from 8 years.")}
${qa("Intern / MO", "What do you tell a family whose only food is khesari?", "Mix it with any cereal, soak split seed in hot water, throw the water away, then cook. Arrange other food quickly. This lowers risk but does not remove it.")}
${qa("Specialist", "What is the trial evidence for treatment?", "One blinded placebo trial of tolperisone in 72 Ethiopian patients: 75% against 39% felt better at 12 weeks, with less stiffness. No trial shows repair of the damage.")}
${qa("Specialist", "Why is ODAP alone a weak explanation?", "Few heavy eaters fall ill, humans break down most ODAP, and mixed diets with the same pulse have caused no cases in Indian surveys. Poor diet and personal factors seem to matter.")}
${qa("Specialist", "How would you define a case in a survey?", "Equal stiff leg weakness without loss of feeling, grass pea eaten before or at onset, and other causes excluded.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Singh SS, Rao SLN. Lessons from neurolathyrism: a disease of the past and the future of Lathyrus sativus (khesari dal). Indian J Med Res 2013;138:32–7. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3767245/" target="_blank" rel="noopener">link</a></li>
<li id="ref-2">Khandare AL, et al. Grass pea consumption and present scenario of neurolathyrism in Maharashtra State of India. Indian J Med Res 2014;140:96–101. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4181167/" target="_blank" rel="noopener">link</a></li>
<li id="ref-3">Khandare AL, et al. Current scenario of consumption of Lathyrus sativus and lathyrism in three districts of Chhattisgarh State, India. Toxicon 2018;150:228–34. <a href="https://doi.org/10.1016/j.toxicon.2018.06.069" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Hari Kumar R, et al. Prolonged consumption of grass pea (64 g/Cu/day) along with millets and other cereals causes no neurolathyrism. Nutr Neurosci 2021;24:459–66. <a href="https://doi.org/10.1080/1028415x.2019.1642641" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Ludolph AC, et al. Studies on the aetiology and pathogenesis of motor neuron diseases. 1. Lathyrism: clinical findings in established cases. Brain 1987;110:149–65. <a href="https://doi.org/10.1093/brain/110.1.149" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Ngudi DD, et al. Research on motor neuron diseases konzo and neurolathyrism: trends from 1990 to 2010. PLoS Negl Trop Dis 2012;6:e1759. <a href="https://doi.org/10.1371/journal.pntd.0001759" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Getahun H, et al. Neurolathyrism risk depends on type of grass pea preparation and on mixing with cereals and antioxidants. Trop Med Int Health 2005;10:169–78. <a href="https://doi.org/10.1111/j.1365-3156.2004.01370.x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Getahun H, et al. Food-aid cereals to reduce neurolathyrism related to grass-pea preparations during famine. Lancet 2003;362:1808–10. <a href="https://doi.org/10.1016/s0140-6736(03)14902-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Getahun H, et al. Pattern and associated factors of the neurolathyrism epidemic in Ethiopia. Trop Med Int Health 2002;7:118–24. <a href="https://doi.org/10.1046/j.1365-3156.2002.00836.x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Getahun H, et al. ABO blood groups, grass pea preparation, and neurolathyrism in Ethiopia. Trans R Soc Trop Med Hyg 2002;96:700–3. <a href="https://doi.org/10.1016/s0035-9203(02)90355-x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Haque A, et al. Epidemiological study of lathyrism in northwestern districts of Bangladesh. Neuroepidemiology 1996;15:83–91. <a href="https://doi.org/10.1159/000109893" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Haque A, et al. New findings and symptomatic treatment for neurolathyrism, a motor neuron disease occurring in north west Bangladesh. Paraplegia 1994;32:193. <a href="https://doi.org/10.1038/sc.1994.35" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Hussien FM, et al. Lathyrism and socioeconomic disparities: a neglected public health problem in northeast Ethiopia. Am J Trop Med Hyg 2021;104:1889–94. <a href="https://doi.org/10.4269/ajtmh.20-1480" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Yesuf AE, et al. Neurolathyrism in Delanta, Ethiopia: prevalence, associated factors, and social impact. BMC Neurol 2026. <a href="https://doi.org/10.1186/s12883-026-04871-z" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Bimerew M, et al. Prevalence of neurolathyrism and its associated factors in grass pea cultivation areas of Dawunt District, north-eastern Ethiopia. BMC Neurol 2023. <a href="https://doi.org/10.1186/s12883-023-03379-0" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Getie AA, et al. Functional impairment among adults with neurolathyrism-related spastic paraparesis, Ethiopia. Int J Rehabil Res 2026;49:24. <a href="https://doi.org/10.1097/mrr.0000000000000694" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Kumar P, et al. Neurolathyrism with deep vein thrombosis and bony exostosis. Cureus 2022;14:e27720. <a href="https://doi.org/10.7759/cureus.27720" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Woldeamanuel YW, et al. Neurolathyrism: two Ethiopian case reports and review of the literature. J Neurol 2012;259:1263–8. <a href="https://doi.org/10.1007/s00415-011-6306-4" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Melka A, et al. Symptomatic treatment of neurolathyrism with tolperisone HCl (Mydocalm): a randomized double blind and placebo controlled drug trial. Ethiop Med J 1997;35:77–91. <a href="https://europepmc.org/article/MED/9577009" target="_blank" rel="noopener">link</a></li>
<li id="ref-20">Buta MB, et al. Effects of phytase-supplemented fermentation and household processing on the nutritional quality of Lathyrus sativus seeds. Heliyon 2020;6:e05484. <a href="https://doi.org/10.1016/j.heliyon.2020.e05484" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Yegrem L, et al. Scenario on production, processing, and utilization of grasspea in agromarginal geographies and its future prospects. Int J Food Sci 2024. <a href="https://doi.org/10.1155/2024/8247993" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Food Safety and Standards Authority of India. Food Safety and Standards (Prohibition and Restrictions on Sales) Regulations 2011, regulations 2.2.1 and 2.2.2; compendium version XII, 4 December 2026. <a href="https://fssai.gov.in/docs/food-law/regulations/Comp_Prohibition_Restriction_Sales_Version_XII_04_12_2026.pdf" target="_blank" rel="noopener">link</a></li>
<li id="ref-23">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: searched; no section on lathyrism.</li>
<li id="ref-24">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-25">US prescribing information: baclofen tablets (read Jan 2027).</li>
<li id="ref-26">UK summary of product characteristics: baclofen tablets (read Jan 2027). <a href="https://www.medicines.org.uk/emc/product/14297/smpc" target="_blank" rel="noopener">link</a></li>
<li id="ref-27">US prescribing information: diazepam tablets (read Jan 2027).</li>
<li id="ref-28">US prescribing information: tizanidine (read Jan 2027).</li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Status", "Note"], [
["Read in full or the needed section", "<span class='pass'>Yes</span>", "1, 2, 6, 14, 15, 17, 20, 21, 22, 23, 24, 25, 26, 27, 28"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 16, 18, 19"],
["Baclofen doses", "<span class='pass'>Checked</span>", "Baclofen: US and UK labels agree on the start and steps; they differ on the top dose. Child doses: a second UK label (oral liquid) gives the same figures"],
["One source only", "<span class='flag'>Caution</span>", "Child diazepam and tizanidine (US labels), tolperisone dose (one trial), the risk figures for cooking methods (Ethiopian studies)"],
["No source", "<span class='flag'>Gap</span>", "Any case or rule in Bhutan; review times; rehabilitation details; lathyrism trials of baclofen or physiotherapy"],
["Calculator", "<span class='pass'>Tested</span>", "lathcheck"]], "qc")}
` }
]
});
})();
