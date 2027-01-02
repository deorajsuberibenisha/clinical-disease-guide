/* Telogen effluvium (sudden shedding after a shock), adults and children. Batch 474, 2 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "telogen-effluvium",
title: "Telogen Effluvium (Shedding After Illness, Birth or Weight Loss)",
subtitle: "Hair falling in handfuls 2–3 months after a shock: find the trigger, test little, reassure well",
age: "Adults and children", specs: ["derm", "medicine", "paeds", "obg"],
keywords: ["telogen effluvium", "hair shedding", "hair fall", "hair loss after fever", "hair loss after dengue", "hair loss after COVID", "post-COVID hair loss", "postpartum hair loss", "telogen gravidarum", "hair loss after childbirth", "hair loss after surgery", "hair loss weight loss", "crash diet hair loss", "semaglutide hair loss", "chronic telogen effluvium", "diffuse hair loss", "hair pull test", "ferritin hair loss", "club hair", "trichodynia"],
related: ["androgenetic-alopecia","hair-loss","iron-deficiency-without-anaemia","anaemia-adult","anaemia-child","thyroid-adult","postpartum-thyroiditis","syphilis","dengue-adult","long-covid","fungal-skin","postnatal-care"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A shock to the body pushes many growing hairs into rest at the same time. They fall together 2–3 months later. By then the fever, birth or operation is over, so the patient does not see the link. The hair roots are alive. In about 95% of sudden cases the shedding stops by itself. Your work is to find the trigger, rule out a few other diseases, and explain the time course.</p>
<div class="glance">
<div><h4>Key question</h4><p>"What happened to you 2–5 months ago?"${r(1)}</p></div>
<div><h4>Look</h4><p>Thinning all over. No bare patches, no scale, no scar.${r(2)}</p></div>
<div><h4>Pull test</h4><p>Hold about 40 hairs and slide. More than 2 hairs is above the newer normal.${r(3)}</p></div>
<div><h4>Tests</h4><p>Blood count, ferritin and TSH if shedding is heavy, long, or has no clear trigger. Syphilis test if at risk.${r(1)}</p></div>
<div><h4>Iron</h4><p>Only if iron is low. Iron for all does not help.${r(1, 4)}</p></div>
<div><h4>Recovery</h4><p>Shedding stops in 3–6 months for most. Full thickness takes longer: hair grows about 1 cm a month.${r(1)}</p></div>
<div><h4>Chronic</h4><p>More than 6 months. Mostly women of 30–60. It does not lead to baldness.${r(1, 2, 5)}</p></div>
<div><h4>Not this</h4><p>Round patches, scale, broken hairs, pain with scar, or moth-eaten gaps.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on this condition.${r(6)} Dengue, COVID-19 and other long fevers are common triggers to ask about here, and so are birth and heavy work with poor diet. Iron with folic acid tablets are listed at every level, PHC included.${r(7)} Blood count is widely available. Ferritin and TSH usually need a larger hospital. A PHC can make this diagnosis and give most of the care. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>"Telogen" is the resting phase of a hair. "Effluvium" means flowing out. Up to about 100 hairs a day is normal. In this condition it can reach 300.${r(1, 2)}</p>
${tbl(["Trigger", "What is known"], [
["High fever or severe infection", "The classic cause. Hair falls after about 2–3 months" + r(1, 8)],
["COVID-19", "Starts sooner. Median 45 days after a positive test in 30 patients, and it lasted a median of 47.5 days" + r(9) + ". A review of 465 patients found a mean of 74 days from the first symptom" + r(10)],
["Dengue", "15 of 1,302 hospital patients in China (1.15%), mostly women, during recovery" + r(11)],
["Childbirth", "Starts 2–5 months after birth" + r(1, 8) + ". Figures run from 20% to half of women" + r(1, 12) + "; one review says the true rate is unknown" + r(13)],
["Surgery, major injury, heavy bleeding", "Same timing" + r(1, 8)],
["Weight loss", "In 140 Korean patients the mean loss was 15% of body weight, about 3.5 kg a month" + r(14) + ". After weight-loss surgery 57% lost hair" + r(15)],
["Thyroid disease, iron, zinc or protein lack", "Look for them; they can be treated" + r(1, 2, 8)],
["Medicines", "Usually 6–12 weeks after starting" + r(1) + ". See the list below"],
["No trigger found", "Up to 1 in 3" + r(1, 8)]])}
<h3>Medicines that can do it</h3>
<p>Blood thinners such as heparin, retinoids and too much vitamin A, beta-blockers, ACE inhibitors, lithium, antithyroid drugs, antiseizure drugs, antidepressants, and starting or stopping hormonal contraception.${r(8, 16)} Merck also lists the GLP-1 weight-loss injections.${r(16)} Whether the drug or the weight loss is to blame is not settled.${r(17)}</p>
<h3>Why it matters</h3>
<ul>
<li>It frightens people. Mothers with very heavy hair loss after birth had over four times the odds of anxiety in a Japanese study.${r(18)}</li>
<li>It can be the first sign of thyroid disease, iron lack or syphilis.</li>
<li>It can uncover ${P("androgenetic-alopecia", "pattern hair loss")}.</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${tbl(["Phase", "What the hair does", "Length", "Share of scalp hair"], [
["Anagen", "Grows", "2–5 years" + r(8), "About 85–90%" + r(2, 8)],
["Catagen", "Shrinks", "3–6 weeks" + r(8), "About 1%" + r(1)],
["Telogen", "Rests, then falls", "3–5 months" + r(8), "About 10–15%" + r(2, 8)]])}
<p>A shock can send up to 70% of growing hairs into rest.${r(2)} The old hair stays in place until a new hair under it pushes it out. So the falling hair is a sign that regrowth has begun.</p>
${F.chart("Why the hair falls late", [
F.s("Day 0: fever, birth, surgery or crash diet"), F.a,
F.s("Within weeks: many hairs stop growing and rest"), F.a,
F.s("Month 2–3: new hairs push the old ones out. Handfuls fall"), F.a,
F.d("Is the trigger gone?"), F.a,
F.b([["Yes", F.ok("Month 3–6: shedding stops. Short new hairs at the front")], ["No, or several triggers", F.e("Over 6 months: chronic shedding")]])])}
<p>After birth the cause is slightly different. Pregnancy hormones keep hairs growing for longer, and then they all rest together.${r(12)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["What is a normal pull test?", "Older teaching: abnormal above 4–6 hairs. Our " + P("hair-loss", "hair loss") + " page gives both limits. Study of 181 people: normal is 2 or fewer, and washing does not matter" + r(3), "0–2 normal. 3–6 doubtful: repeat in other places. More than 6 clearly abnormal"],
["Which ferritin is low?", "Below 30 µg/L is iron deficiency" + r(19) + ". Some hair doctors aim for above 40, 60 or 70" + r(1, 20), "Treat below 30. At 30–70 the benefit for hair is not proven"],
["Does low iron cause the shedding?", "381 women: iron lack was no more common with chronic shedding than in others" + r(4) + ". A pooled study found lower ferritin in women with hair loss" + r(21), "Treat the iron lack for its own sake. Do not promise hair"],
["Iron dose", "Older hair review: 60 mg iron three or four times a day" + r(1) + ". Merck now: 65 mg once every other day, because more is not absorbed" + r(19), "Use the newer low dose"],
["Iron dose for a child", "Trial: 3 mg/kg a day" + r(27) + ". Bhutan IMNCI 2024: 4–8 mg/kg" + r(29) + ". Bhutan formulary 2022: 1–2 mg/kg, never above 15 mg a day" + r(25), "3 mg/kg, as in the trial. Tell the children's doctor if you use another"],
["How long does it last?", "3–6 months in most" + r(1) + ". DermNet: may taper over 6–9 months" + r(2), "Say 3–6 months, sometimes up to 9"],
["Is hair loss after birth a disease?", "One review doubts it is a clear disease at all" + r(13), "Call it a normal change that passes"],
["Minoxidil?", "No good human trials in this condition" + r(1) + ". A 2% label for women says do not use if the loss is linked with childbirth" + r(22), "Not routine. Consider it only if pattern loss is also present"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<ul>
<li>Sudden start. Hair on the pillow, in the drain, on the comb. Many bring a bag of it.</li>
<li>Thinning all over, and often at the temples. Up to half the hair can go, but not all of it.${r(2)}</li>
<li>Some have a sore or tingling scalp, called trichodynia.${r(12)}</li>
<li>Skin is normal.</li></ul>
<h3>History: go back 2–5 months</h3>
${tbl(["Ask about", "Examples"], [
["Illness", "Dengue, COVID-19, typhoid, scrub typhus, any admission"],
["Events", "Birth, miscarriage, surgery, accident, blood loss, grief"],
["Food", "Crash diet, fasting, less meat, weight-loss surgery or injections, eating disorder"],
["Medicines", "Started, stopped or changed dose, also herbal and vitamin products"],
["Body clues", "Heavy periods, tiredness, cold or heat intolerance, weight change, rash, joint pain, genital sore"],
["Hair clues", "Patches, scale, itching, pulling, tight styles, chemicals"],
["Feelings", "Mood, sleep, and mother's mood after birth"]])}
<h3>Examination</h3>
<ul>
<li><b>Parting:</b> the same width at the top and back. A wider parting on top suggests pattern loss.</li>
<li><b>Front edge:</b> many short new hairs with fine tips are a good sign.</li>
<li><b>Pull test:</b> hold about 40 hairs near the scalp. Slide firmly to the ends. Do this at the top, both sides and back. Look at the roots: a small white bulb is a resting hair.</li>
<li><b>Nails:</b> a groove across all nails dates the shock. A nail takes about 5 months to grow out, so a groove halfway means about 2.5 months ago.${r(2)}</li>
<li><b>Rest of the body:</b> pallor, thyroid, lymph nodes, rash on palms and soles, mouth ulcers.</li></ul>
<h3>Wash test, if numbers are needed</h3>
<p>Do not wash for 5 days. Then wash over a basin with a cloth and count the hairs. Over 100 hairs with fewer than 10% short fine ones (under 3 cm) fits telogen effluvium. Under 100 with more than 10% fine ones fits pattern loss. Over 100 with more than 10% fine ones means both.${r(8, 12)}</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["", "Telogen effluvium", "Pattern hair loss", "Alopecia areata", "Scalp ringworm", "Syphilis"], [
["Start", "Sudden, after a trigger", "Slow, over years", "Sudden", "Weeks", "Weeks"],
["Where", "All over", "Top, or temples and crown", "Round bare patches; can be all over", "Patches", "Moth-eaten gaps, or all over" + r(23)],
["Skin", "Normal", "Normal", "Smooth", "Scale, broken hairs, sometimes pus", "Normal or slight scale"],
["Pull test", "Positive in many places", "Normal, or only on top", "Strongly positive at the edge" + r(1), "Hairs break", "May be positive"],
["Root of the hair", "White bulb", "White bulb, fine hairs", "Tapered or broken, like a pencil point" + r(20), "Broken", "White bulb"],
["Other signs", "Nail grooves", "Family history", "Nail pits, vitiligo", "Neck nodes, a child, contact with animals", "Rash on palms, mouth patches"],
["Next step", "Trigger, few tests", P("androgenetic-alopecia", "Pattern hair loss"), P("hair-loss", "Hair loss"), P("fungal-skin", "Ringworm") + ": KOH test", P("syphilis", "Syphilis") + ": blood test"]])}
<h3>Also think of</h3>
<ul>
<li><b>Hair loss days to weeks after cancer drugs, poisons or radiation:</b> growing hairs break. This is anagen effluvium, not telogen. See ${P("chemo-symptoms", "chemotherapy symptoms")}.</li>
<li>${P("sle-adult", "Lupus")}: rash, joint pain, mouth ulcers.</li>
<li>${P("trichotillomania-excoriation", "Hair pulling")}: odd shapes, hairs of different lengths.</li>
<li>Breaking hair from heat, bleach or tight styles: the hairs have no bulb.</li></ul>
${box("red", "Do not miss syphilis", `<p>Hair loss can be its only sign, and it can look just like this condition.${r(23)} Offer a test to any sexually active person with no clear trigger, patchy gaps, a rash, or nodes. Early treatment protects the patient, the partner and a future baby.</p>`)}
` },

{ id: "invest", title: "Investigations", html: `
<p>If there was a clear trigger 2–3 months ago, the scalp is normal and the person is well, no test is needed. This is practical advice. Test if shedding is heavy, lasts more than 3 months, has no trigger, or if the story suggests a cause.</p>
${tbl(["Test", "Why", "How to use it"], [
["Blood count", "Anaemia", "Adjust haemoglobin for altitude. See " + P("anaemia-adult", "anaemia in adults")],
["Ferritin", "Iron stores", "Below 30 µg/L: low. Up to 100 µg/L can still be low if there is inflammation, so wait until the fever illness is over" + r(19)],
["TSH", "Under- or over-active thyroid", "After birth, think of " + P("postpartum-thyroiditis", "postpartum thyroiditis")],
["Syphilis serology", "See the red box", "See " + P("syphilis-serology", "syphilis blood tests")],
["ANA", "Only with rash, joint pain or mouth ulcers" + r(1), "Not for everyone"],
["Zinc", "Poor diet, long diarrhoea, weight-loss surgery" + r(1, 15), "Rarely available. See " + P("zinc-deficiency", "zinc deficiency")],
["KOH test", "Scale or broken hairs", "Simple and cheap"],
["HIV test", "Weight loss, infections, or with a syphilis test", "With consent"],
["Scalp biopsy", "Unclear after 6 months, or scar" + r(8), "Thick to fine hair ratio above 8:1 fits chronic shedding; below 4:1 fits pattern loss" + r(1)],
["Plucked hair count (trichogram)", "Rarely needed", "More than 25% resting hairs supports the diagnosis" + r(1, 2)]])}
<p>No need for: hair mineral tests, large vitamin panels, or hormone tests in a woman with regular periods and no signs of high male hormones.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Group", "Findings", "Action"], [
["Acute, clear trigger", "Under 6 months, scalp normal, person well", "Explain, treat any lack, review at 3 months"],
["Acute, no trigger", "As above, but nothing found in the story", "Blood count, ferritin, TSH, syphilis test"],
["Chronic", "More than 6 months, comes and goes" + r(1, 8), "Tests, drug review, consider biopsy"],
["Mixed", "Shedding plus a wide parting on top", "Treat both. See " + P("androgenetic-alopecia", "pattern hair loss")],
["Not this disease", "Patches, scale, scar, pus, broken hairs", "Test or refer"]])}
<div class="calc" data-calc="teshedcalc"></div>
${box("amber", "Refer", `<ul><li>Scar, pus or pain: soon, because roots may be lost for good.</li><li>Not settling after 6 months, or doubt about the diagnosis: dermatologist.</li><li>Child with patches, scale, poor growth or brittle hair.</li><li>Fast weight loss, eating disorder, or a low body weight.</li><li>Severe low mood or thoughts of self-harm: the same day.</li></ul>`)}
${tbl(["Level in Bhutan", "What can be done"], [
["PHC and 10-bedded hospital", "History, pull test, explanation, diet advice, iron if anaemia is found, mood check, rapid syphilis test where stocked"],
["District hospital", "Blood count, KOH test; ferritin and TSH where available or sent away"],
["Regional or national hospital", "Dermatologist, dermoscopy, biopsy"]])}
` },

{ id: "manage", title: "Management", html: `
${F.chart("Hair falling in handfuls", [
F.d("Patches, scale, scar or broken hairs?"), F.a,
F.b([["Yes", F.e("Another disease: test or refer")], ["No", F.d("Trigger 2–5 months ago?")]]), F.a,
F.b([["Yes", F.s("Explain. Test iron or thyroid only if the story suggests it")], ["No", F.s("Blood count, ferritin, TSH, syphilis test, drug review")]]), F.a,
F.d("Something to treat?"), F.a,
F.b([["Yes", F.s("Treat it")], ["No", F.s("Good food, gentle care, time")]]), F.a,
F.d("Still heavy at 6 months?"), F.a,
F.b([["No", F.ok("Recovered")], ["Yes", F.s("Chronic form or hidden pattern loss: dermatologist")]])])}
${tbl(["Step", "What to do", "When"], [
["1", "Name it and explain the timing. Draw the line: shock, 2–3 months, shedding, regrowth", "First visit"],
["2", "Remove the trigger: stop the crash diet, change a suspected drug with the prescriber", "First visit"],
["3", "Treat what is low or abnormal: iron, thyroid, zinc", "When proven"],
["4", "Food: enough protein and energy. Under 1,200 kcal a day or under 0.8 g of protein per kg can start shedding" + r(1), "From now. A 60 kg adult needs at least 48 g of protein a day"],
["5", "Hair care: wash as normal, gentle comb, no tight styles, no heat", "From now"],
["6", "Ask about mood, above all after birth", "Every visit"],
["7", "Review with photographs", "3 and 6 months"]])}
${box("red", "Do not stop a needed medicine for hair", `<p>Stopping a blood thinner, an epilepsy drug, lithium or a beta-blocker suddenly can be fatal. Talk to the prescriber and plan a change. To test whether a drug is the cause, it must be off for at least 3 months.${r(1)}</p>`)}
<h3>What does not help</h3>
<ul>
<li>Biotin. It does not change this condition unless there is a true lack.${r(1, 24)}</li>
<li>Extra vitamin A. Too much causes hair loss.${r(16)}</li>
<li>Iron, zinc or vitamins when nothing is low.</li>
<li>Platelet injections, laser and costly tonics. The condition gets better by itself, so anything seems to work.${r(12)}</li></ul>
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>Most people need no medicine. Iron is given only when iron is low.</p>
${tbl(["Who", "Iron dose by mouth", "Most in a day", "How long"], [
["Adult, ferritin below 30 µg/L", dr("ferrous") + " + folic acid, 1 tablet (60 mg iron) every other day, or once a day" + r(19, 25), "1 tablet. For severe anaemia the Bhutan formulary allows 1 tablet twice a day, 120 mg" + r(25), "At least 3 months after haemoglobin is normal" + r(26) + "; Merck says 6 months" + r(19)],
["Child with iron-deficiency anaemia", "3 mg/kg of iron once a day" + r(27), "60 mg, one adult tablet. The old WHO formulary uses a fixed 60 mg at 2–12 years and 25 mg under 2 years" + r(28), "8–12 weeks after haemoglobin is normal" + r(29)],
["Child, Bhutan IMNCI 2024", "4–8 mg/kg a day" + r(29), "Same ceiling used here", "As above. Recheck blood count at 1 month" + r(29)],
["Child, Bhutan formulary 2022", "1–2 mg/kg a day" + r(25), "15 mg", "Not stated. This is far lower than the other sources"]])}
<h3>Worked sums</h3>
${tbl(["Child's weight", "3 mg/kg", "What to give"], [
["10 kg", "30 mg iron a day", "1.5 mL of syrup with 20 mg iron per mL, or half a tablet"],
["15 kg", "45 mg iron a day", "2.25 mL of the same syrup"],
["20 kg or more", "60 mg iron a day", "1 tablet, or 3 mL of the same syrup"]])}
<p>Why three child doses? The sources disagree and no reason is given. A trial and a pooled study support low doses, under 5 mg/kg a day.${r(27, 30)} This page uses 3 mg/kg. The lower dose is easier on the stomach. Syrups differ in strength: read the bottle for the iron content, not the salt.</p>
<ul>
<li>Take iron on an empty stomach with water or fruit juice, not with tea or milk. If it upsets the stomach, take it after food. Dark stools are normal.</li>
<li>Do not give it in haemochromatosis or haemolytic anaemia. Ask first with a stomach ulcer, ulcerative colitis or regular transfusions. Do not go past 6 months unless bleeding goes on.${r(25)}</li>
<li>Find the cause of low iron. Men and women after menopause need a check for bleeding from the bowel.</li></ul>
${box("red", "Keep iron tablets locked away", `<p>A handful can kill a small child. If swallowed, go to hospital at once, even if the child looks well. See ${P("iron-poisoning", "iron poisoning")}.</p>`)}
<p><b>Iron by vein:</b> not for hair. Use it only for the reasons on the ${P("anaemia-adult", "anaemia")} page.</p>
<h3>Other treatments</h3>
${tbl(["Medicine", "Place here"], [
["Thyroid hormone or antithyroid drugs", "Only for proven disease. Doses are on " + P("thyroid-adult", "thyroid disease in adults")],
[dr("zinc"), "Only if lack is likely. Doses are on " + P("zinc-deficiency", "zinc deficiency")],
["Penicillin for syphilis", "Doses and partner care are on the " + P("syphilis", "syphilis") + " page"],
["Minoxidil", "Not routine. Not in pregnancy or breastfeeding. Not in the Bhutan list. Stopping it can itself cause shedding after 3–4 months" + r(12)],
["Steroid tablets", "Not advised for simple shedding" + r(12) + ". Only for a disease such as lupus that needs them" + r(8)]])}
<h3>Supply in Bhutan (2025 list)</h3>
<p>Ferrous sulphate with folic acid tablets, folic acid 5 mg and zinc sulphate 20 mg: all levels, PHC included. The iron tablet is written as "60 mg + 0.4 mg" in one column and "200 mg + 0.4 mg" in another. Both mean the same tablet: 200 mg of the salt holds about 60 mg of iron. No iron syrup was found in the list, although the IMNCI booklet describes one. Check with the pharmacy.${r(7)}</p>
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["After childbirth", "Starts 2–5 months after birth and usually lasts about 2 months, with full recovery" + r(12) + ". It is not caused by breastfeeding or washing the hair. Check blood count, mood and, if she is tired, hot, cold or shaky, TSH. See " + P("postpartum-anaemia", "anaemia after birth")],
["Breastfeeding", "Keep eating well and carry on with iron if it is low. No minoxidil" + r(22)],
["Newborn", "Hair often falls at 8–12 weeks of age and regrows" + r(12)],
["Children", "Uncommon: 2.7% of child hair loss in one study" + r(1, 8) + ". In 76 children in the United States, 67% had a trigger: stress, fever, then poor nutrition. Most were only watched" + r(31) + ". Always rule out ringworm, alopecia areata and hair pulling"],
["Child with rash round the mouth and bottom, and diarrhoea", "Think of zinc lack. See " + P("zinc-deficiency", "zinc deficiency")],
["Older adults", "More likely after fever, surgery or bleeding" + r(1) + ". Review medicines and weight loss"],
["After weight-loss surgery", "In the first 3 months it is usually shock. After 6 months look for lack of iron, zinc and protein" + r(32)],
["On weight-loss injections", "Slow the loss if it is very fast, and check protein. Do not stop a diabetes drug without a plan"],
["After dengue", "Comes in recovery. Platelets have long been normal. No special test. See " + P("dengue-adult", "dengue in adults")],
["After COVID-19", "Usually sooner and shorter. See " + P("long-covid", "long COVID")]])}
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>Worked case: a shopkeeper with a bag of hair</h3>
<p>A woman of 32 from Phuentsholing has lost handfuls of hair for 3 weeks. She is afraid of going bald. The scalp is clean and the parting is the same width everywhere. The pull test gives 7 hairs at the top and 6 at the back, all with a white bulb. There is a groove halfway up each fingernail. Her periods are heavy.</p>
<ul>
<li><b>What do the nails say?</b> Something happened about 2.5 months ago.</li>
<li><b>Ask again.</b> She had dengue with 6 days of high fever 11 weeks ago. She had not linked the two.</li>
<li><b>Tests?</b> Heavy periods are a reason for blood count and ferritin. Haemoglobin is normal after altitude adjustment. Ferritin is 12 µg/L.</li>
<li><b>Diagnosis?</b> Shedding after dengue, and also low iron from heavy periods.</li>
<li><b>Treatment:</b> 1 iron and folic acid tablet every other day, care for the heavy periods, and a clear talk. Recheck ferritin after 3 months.</li>
<li><b>At 3 months:</b> shedding has stopped and there is a fringe of short hair at the front. She finishes the iron course.</li></ul>
<h3>Short scenarios</h3>
${tbl(["Story", "Thinking", "Action"], [
["Mother, 4 months after birth, hair fall, shaky, losing weight", "More than normal shedding", "TSH for thyroid disease"],
["Man, 24, moth-eaten gaps, sore throat, rash on palms", "Syphilis", "Blood test, treat, partner care"],
["Girl, 6, scaly patch and broken hairs", "Ringworm", "KOH test; tablets, not cream"],
["Woman, 50, shedding for 2 years, full head of hair, normal tests", "Chronic form", "Reassure. Biopsy only if in doubt"],
["Woman, 28, lost 14 kg in 3 months on 900 kcal a day", "Crash diet", "Diet plan with protein, ask about eating disorder"],
["Man, 60, new beta-blocker 2 months ago", "Possible drug cause", "Ask the prescriber about a change; never stop suddenly"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Form", "Outcome"], [
["Acute", "Stops within months in about 95%" + r(1, 8)],
["After COVID-19", "Most recover; a few have lasting hair fall" + r(10)],
["After weight loss", "All 140 improved without treatment, after a mean of 4.8 months" + r(14)],
["After birth", "Usually about 2 months, rarely chronic" + r(12)],
["Chronic", "Goes up and down for years. In 5 women followed for at least 7 years, 4 kept their density and 1 developed pattern loss" + r(5)]])}
<ul>
<li>Anxiety and low mood can be the worst part. One report describes body dysmorphic disorder after dengue hair loss.${r(33)}</li>
<li>Hidden pattern loss may be seen for the first time, and that part will not come back by itself.</li>
<li>No scar and no total baldness. If either is present, the diagnosis is wrong.</li></ul>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["Time", "Check"], [
["First visit", "Photographs, pull test, mood"],
["4 weeks", "Blood count in a child on iron" + r(29)],
["3 months", "Pull test, new hairs, ferritin if treated, mood"],
["6 months", "If still shedding: call it chronic, repeat the history, think of pattern loss or biopsy"]])}
<h3>Words that help</h3>
<ul>
<li>"Your hair is falling because new hair is pushing it out."</li>
<li>"The cause was weeks ago. The hair is late to show it."</li>
<li>"You will not go bald from this."</li>
<li>"Washing does not cause it. It only collects hairs that were ready to fall."</li>
<li>"Shedding stops first. Thickness comes back slowly, about 1 cm of length a month."</li>
<li>"Save your money. No oil or vitamin makes this faster if you lack nothing."</li></ul>
<h3>Come back if</h3>
<ul>
<li>Bare patches, scale, pain or pus appear.</li>
<li>Shedding lasts more than 6 months.</li>
<li>There is a rash, genital sore, weight loss, shaking or great tiredness.</li>
<li>You feel hopeless, or cannot sleep or care for the baby. Come the same day.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Is it shedding or shrinking?", [
F.s("Compare the parting at the top and the back"), F.a,
F.d("Wider on top, hairs of mixed width?"), F.a,
F.b([["Yes", F.d("Sudden heavy shedding too?")], ["No", F.s("Telogen effluvium likely if the scalp is normal")]]), F.a,
F.b([["Yes", F.s("Both together")], ["No", F.s("Pattern hair loss")]])])}
${F.chart("Low iron and hair fall", [
F.d("Ferritin below 30 µg/L?"), F.a,
F.b([["Yes", F.s("Treat with iron and find the cause")], ["No", F.d("Inflammation or recent fever?")]]), F.a,
F.b([["Yes, and below 100", F.s("May still be low: repeat when well")], ["No", F.ok("No iron")]])])}
${F.chart("Mother with hair fall after birth", [
F.d("2–5 months after birth, scalp normal?"), F.a,
F.b([["Yes", F.s("Reassure; blood count; ask about mood")], ["No", F.s("Look for another cause")]]), F.a,
F.d("Shaky, hot, cold, very tired or low?"), F.a,
F.b([["Yes", F.e("TSH, and depression check")], ["No", F.ok("Review at 3 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul>
<li>Ask about the time 2–5 months ago, not last week.</li>
<li>Look at the nails. They keep a date.</li>
<li>Short new hairs at the front are the best news you can show a patient. Use a mirror.</li>
<li>A patient who sheds much but still has thick hair usually has this, not pattern loss.</li></ul>
${tbl(["Mistake", "Why it harms", "Do this"], [
["\"It is only stress\"", "Thyroid, iron lack and syphilis are missed", "Short test list when there is no trigger"],
["Iron for every patient", "No benefit, stomach upset, poisoning risk at home", "Ferritin or blood count first"],
["Ferritin during a fever", "It reads falsely high", "Repeat when well"],
["Starting minoxidil at once", "Cost, extra shedding, and it takes the credit", "Wait 6 months unless pattern loss is present"],
["Stopping heparin or epilepsy drugs", "Clot or seizure", "Speak with the prescriber"],
["Missing low mood after birth", "Harm to mother and baby", "Ask every time"],
["Cream for a scaly patch in a child", "Ringworm of the scalp needs tablets", "KOH test and the right drug"],
["No follow-up date", "Patient buys false cures", "Book 3 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does hair fall 2–3 months after the fever and not during it?", "The fever sends growing hairs into rest. They stay in place for about 3 months, until new hairs push them out.")}
${qa("Student", "How many hairs a day are normal?", "Up to about 100.")}
${qa("Student", "What does the root of a resting hair look like?", "A small white club-shaped bulb.")}
${qa("Intern/MO", "Which blood tests are worth doing when there is no clear trigger?", "Blood count, ferritin, TSH and a syphilis test. Others only if the story suggests them.")}
${qa("Intern/MO", "What iron dose does a 12 kg child with iron-deficiency anaemia get at 3 mg/kg?", "36 mg of iron once a day. That is 1.8 mL of syrup with 20 mg iron per mL. The ceiling is 60 mg.")}
${qa("Intern/MO", "How do you tell this from alopecia areata with spread-out loss?", "Areata gives tapered or broken roots, a strongly positive pull test, nail pits and often small patches. This condition gives white bulbs and a trigger.")}
${qa("Specialist", "How does a biopsy separate chronic shedding from pattern loss?", "The ratio of thick to fine hairs: above 8:1 fits chronic shedding, below 4:1 fits pattern loss.")}
${qa("Specialist", "What did the controlled study of iron in women with hair loss find?", "Iron lack was no more common in 381 women with pattern loss or chronic shedding than in women without hair loss.")}
${qa("Specialist", "What is known about shedding after COVID-19?", "It starts earlier, at a median of 45 days in one series, lasts a median of 47.5 days, and most recover.")}
${qa("Viva", "A mother 3 months after birth asks for minoxidil. What do you say?", "No. It is not for loss after childbirth or in breastfeeding. The shedding usually ends in about 2 months. Check her blood count, mood and, if she has symptoms, her thyroid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Grover C, Khurana A. Telogen effluvium. Indian J Dermatol Venereol Leprol 2013;79:591–603. <a href="https://doi.org/10.4103/0378-6323.116731" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">DermNet. Telogen effluvium (read Jan 2027). <a href="https://dermnetnz.org/topics/telogen-effluvium" target="_blank" rel="noopener">link</a></li>
<li id="ref-3">McDonald KA, et al. Hair pull test: evidence-based update and revision of guidelines. J Am Acad Dermatol 2017;76:472–7. <a href="https://doi.org/10.1016/j.jaad.2016.10.002" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Olsen EA, et al. Iron deficiency in female pattern hair loss, chronic telogen effluvium, and control groups. J Am Acad Dermatol 2010;63:991–9. <a href="https://doi.org/10.1016/j.jaad.2009.12.006" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Sinclair R. Chronic telogen effluvium: a study of 5 patients over 7 years. J Am Acad Dermatol 2005;52:12–16. <a href="https://doi.org/10.1016/j.jaad.2004.05.040" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: skin chapter.</li>
<li id="ref-7">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-8">Asghar F, et al. Telogen effluvium: a review of the literature. Cureus 2020;12:e8320. <a href="https://doi.org/10.7759/cureus.8320" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Abrantes TF, et al. Time of onset and duration of post-COVID-19 acute telogen effluvium. J Am Acad Dermatol 2021;85:975–6. <a href="https://doi.org/10.1016/j.jaad.2021.07.021" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Hussain N, et al. A systematic review of acute telogen effluvium, a harrowing post-COVID-19 manifestation. J Med Virol 2022;94:1391–1401. <a href="https://doi.org/10.1002/jmv.27534" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Gai Z, et al. Low platelet count and hematocrit as risk factors for alopecia in dengue fever. Am J Trop Med Hyg 2026;114:170–3. <a href="https://doi.org/10.4269/ajtmh.25-0381" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Rebora A. Telogen effluvium: a comprehensive review. Clin Cosmet Investig Dermatol 2019;12:583–590. <a href="https://doi.org/10.2147/ccid.s200471" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Mirallas O, Grimalt R. The postpartum telogen effluvium fallacy. Skin Appendage Disord 2016;1:198–201. <a href="https://doi.org/10.1159/000445385" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Kang DH, et al. Telogen effluvium associated with weight loss. Ann Dermatol 2024;36:384–8. <a href="https://doi.org/10.5021/ad.24.043" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Zhang W, et al. Hair loss after metabolic and bariatric surgery: meta-analysis. Obes Surg 2021;31:2649–59. <a href="https://doi.org/10.1007/s11695-021-05311-2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">MSD (Merck) Manual, professional version: Alopecia (read Jan 2027).</li>
<li id="ref-17">Desai DD, et al. GLP-1 agonists and hair loss: a call for further investigation. Int J Dermatol 2024;63:1128–30. <a href="https://doi.org/10.1111/ijd.17246" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Hirose A, et al. Postpartum hair loss is associated with anxiety. J Obstet Gynaecol Res 2024;50:2239–45. <a href="https://doi.org/10.1111/jog.16130" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">MSD (Merck) Manual, professional version: Iron deficiency anemia (read Jan 2027).</li>
<li id="ref-20">Werner B, Mulinari-Brenner F. Differential diagnosis of diffuse alopecia, part II. An Bras Dermatol 2012;87:884–90. <a href="https://doi.org/10.1590/S0365-05962012000600010" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Treister-Goltzman Y, et al. Iron deficiency and nonscarring alopecia in women: meta-analysis. Skin Appendage Disord 2022;8:83–92. <a href="https://doi.org/10.1159/000519952" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">US Food and Drug Administration. Labels: minoxidil 5% foam for women, and 2% solution for women (read Jan 2027).</li>
<li id="ref-23">Tognetti L, et al. Syphilitic alopecia: uncommon trichoscopic findings. Dermatol Pract Concept 2017;7:55–59. <a href="https://doi.org/10.5826/dpc.0703a12" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Patel DP, et al. A review of the use of biotin for hair loss. Skin Appendage Disord 2017;3:166–9. <a href="https://doi.org/10.1159/000462981" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: ferrous sulphate with folic acid.</li>
<li id="ref-26">This app: ${P("anaemia-adult", "Anaemia in adults")}, for the length of iron treatment.</li>
<li id="ref-27">Powers JM, et al. Low-dose ferrous sulfate vs iron polysaccharide complex in young children with iron-deficiency anemia. JAMA 2017;317:2297–2304. <a href="https://doi.org/10.1001/jama.2017.6846" target="_blank" rel="noopener">doi</a></li>
<li id="ref-28">World Health Organization. WHO Model Formulary 2008: ferrous salt with folic acid.</li>
<li id="ref-29">Ministry of Health, Bhutan. Hospital Based Integrated Management of Neonatal and Childhood Illness, 2024; IMNCI Chart Booklet 2025.</li>
<li id="ref-30">Rehman T, et al. Optimal dose and duration of iron for iron deficiency anaemia in children and adolescents: meta-analysis. PLoS One 2025;20:e0319068. <a href="https://doi.org/10.1371/journal.pone.0319068" target="_blank" rel="noopener">doi</a></li>
<li id="ref-31">Chen V, et al. Etiology, management, and outcomes of pediatric telogen effluvium. Pediatr Dermatol 2023;40:120–4. <a href="https://doi.org/10.1111/pde.15154" target="_blank" rel="noopener">doi</a></li>
<li id="ref-32">Cohen-Kurzrock RA, Cohen PR. Bariatric surgery-induced telogen effluvium. Cureus 2021;13:e14617. <a href="https://doi.org/10.7759/cureus.14617" target="_blank" rel="noopener">doi</a></li>
<li id="ref-33">Hafi B, Uvais NA. Dengue-associated telogen effluvium causing body dysmorphic disorder. Prim Care Companion CNS Disord 2023;25:22cr03241. <a href="https://doi.org/10.4088/pcc.22cr03241" target="_blank" rel="noopener">doi</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Item", "Status", "Note"], [
["Needed parts read in the full text", "<span class='pass'>Yes</span>", "1, 2, 6–9, 12, 14, 16, 19, 20, 22, 25, 28, 29, and parts of 30"],
["Read as an abstract or title only", "<span class='flag'>Abstract</span>", "3–5, 10, 11, 13, 15, 17, 18, 21, 23, 24, 27, 31, 32. Reference 33: title only"],
["Iron dose, adult", "<span class='pass'>Checked</span>", "Merck against the Bhutan formulary"],
["Iron dose, child", "<span class='flag'>Sources differ</span>", "3 mg/kg (trial), 4–8 mg/kg (Bhutan IMNCI), 1–2 mg/kg up to 15 mg (Bhutan formulary). All shown. Ceiling from the WHO formulary of 2008"],
["Practical advice without a trial", "<span class='flag'>Gap</span>", "When to skip tests, the 3–6 hair grey zone, review dates, hair care"],
["Dengue and COVID-19 figures", "<span class='flag'>Caution</span>", "From hospital series in other countries. No Bhutan figure found"],
["Calculator", "<span class='pass'>Tested</span>", "teshedcalc"]], "qc")}
` }
]
});
})();
