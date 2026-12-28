/* HFMD guide on the Bhutan ministry's site (written by WHO Western Pacific Region and the REDI Centre, 2011). Our own summary; pages are the printed page numbers (PDF page = printed + 8) */
(function () {
const topics = [
{ id: "disease", pg: "3–10, 15–19, 35", pdf: 11, t: "The illness, the virus and how it spreads",
  one: ["A common virus illness of children under 5: **fever, mouth ulcers, blisters on palms and soles**. Most heal in a week. A few, mostly with **enterovirus A71 (EV71)**, get brain disease and can die within hours."],
  b: [
    ["tb", "Facts", ["Question", "Answer"], [
      ["Viruses", "**EV71** (dangerous), coxsackievirus A16 (mild, common), also A6 and A10. The rash looks the same"],
      ["Who", "Mostly children up to 5 years; severe illness mostly up to 3. A little more often boys"],
      ["Spread", "Stool to mouth, saliva, droplets, blister fluid, toys and hands"],
      ["Virus in the throat", "Up to 2 weeks"],
      ["Virus in the stool", "Usually 2 to 4 weeks, sometimes 12"],
      ["No signs at all", "Up to 71% of infected people in one study in Taiwan"],
      ["Season", "In warm countries all year, more in the rains"],
      ["Helps it spread", "Crowding, poor hygiene, bad water"]]],
    ["tb", "What large outbreaks showed", ["Place, year", "Cases", "Severe", "Deaths"], [
      ["Sarawak, Malaysia, 1997", "2,628", "39 meningitis or paralysis in hospital", "29, all under 6 years"],
      ["Taiwan, 1998", "129,106", "405 (0.3%)", "78; 83% of them had fluid or blood in the lungs"],
      ["Fuyang, China, 2008", "6,049", "353 (5.8%)", "22; the death rate fell from 2.9% to 0.07% after early treatment began"],
      ["China, 2009", "1,155,525", "13,810 (1.2%)", "353 (0.03%); 93% of tested deaths were EV71"]]],
    ["s", "Immunity", ["Antibody from the mother is gone in the first months", "About half of all children have had EV71 by the age of 5 to 6", "Quiet years leave many children without protection: then a large outbreak comes"]],
    ["s", "Types of EV71", ["Groups A, B (B1 to B6) and C (C1 to C5). They change from year to year. No type is proven to be more dangerous"]]],
  cmp: [
    ["Which virus today", "EV71 and A16", "**Coxsackievirus A6** is now common: rash also on arms, legs, trunk, around the mouth and on the buttocks; adults too", "A wide rash can still be HFMD", "adds", ["cdca6"]],
    ["Vaccine", "Several being developed", "Two doses, 28 days apart: about **96%** protection from EV71 illness after one year. A review of trials, 2025. Made for EV71 only", "Not in Bhutan’s programme", "adds", ["ev71vac"]]],
  flag: ["The report for Viet Nam, 2006 to 2007, gives three deaths among 305 as “0.01%”. Three of 305 is about 1%."],
  rel: [["hfmd-child", "Hand, foot and mouth disease"]] },

{ id: "define", pg: "35–39", pdf: 43, t: "Diagnosis: names, definitions, look-alikes",
  one: ["Look at **palms, soles, buttocks, knees, elbows and the back of the mouth**. The diagnosis is made by eye."],
  b: [
    ["tb", "Definitions", ["Name", "Means"], [
      ["**HFMD**", "Fever + small bumps and blisters on palms and soles, with or without mouth ulcers. In babies often flat red spots, also on buttocks, knees, elbows"],
      ["**Herpangina**", "Fever + many ulcers at the **back** of the mouth, no rash"],
      ["Aseptic meningitis", "Fever, headache, vomiting, stiff neck; over 5 to 10 white cells in the spinal fluid; no bacteria grow"],
      ["**Brainstem encephalitis**", "Jerks, unsteady body, jumping eyes, eye muscle or swallowing weakness. Without MRI: **frequent jerks + white cells in the spinal fluid**"],
      ["Encephalitis", "Sleepy, drowsy or coma, or seizures or jerks"],
      ["Encephalomyelitis", "The brainstem signs + sudden limp weakness"],
      ["Acute flaccid paralysis", "Sudden limp weakness, no reflexes"],
      ["**Autonomic storm** (ANS dysregulation)", "Cold sweat, mottled skin, fast heart, fast breathing, high blood pressure"],
      ["Lung oedema or bleeding", "Hard breathing, crackles, pink froth after the storm. X-ray: both lungs white, **heart size normal**"],
      ["Heart and lung failure", "All this + poor blood flow that needs heart medicines; weak heart on echo"]]],
    ["tb", "Look-alikes", ["Illness", "Clue"], [
      ["Herpes of the mouth", "Red, swollen, bleeding **gums**, blisters around the mouth, neck nodes. Hands and feet free"],
      ["Aphthous ulcers", "Larger, very painful, come again; older child, not ill"],
      ["Scabies", "Strong **itch**, between the fingers"],
      ["Chickenpox", "Trunk and **scalp**, spares palms and soles, crusts"],
      ["Measles", "Cough, runny nose, red eyes, Koplik spots"],
      ["Rubella", "Nodes at the back of the head"]]],
    ["s", "The usual problem is not the skin", ["Mouth pain stops the child from drinking: **dehydration**", "Ulcers may come 1 or 2 days before the skin blisters", "Skin heals without scars. Infected blisters are very rare"]]],
  cmp: [["Weeks later", "Not written", "**Nails may fall off** some weeks after the illness, above all after coxsackievirus A6. New nails grow", "Tell the parents; no treatment", "adds", ["hfmdnail"]]],
  flag: ["Page 39 calls the chickenpox rash “centrifugal” (outer body) and the rubella rash “centripetal”. Chickenpox is **thickest on the trunk**, which is called centripetal."],
  rel: [["hfmd-child", "Hand, foot and mouth disease"], ["chickenpox-child", "Chickenpox"], ["measles-child", "Measles"]] },

{ id: "warning", pg: "36–40, 43", pdf: 48, t: "Warning signs: check every child",
  one: ["**One warning sign is enough: hospital.** The child can look nearly well and die the same day."],
  b: [
    ["red", "Warning signs", ["Fever of **39 °C or more, or for 48 hours or more**", "Vomiting again and again", "Very sleepy, or restless and irritable", "**Sudden jerks**, first when falling asleep", "Weak arm or leg", "Body sways when sitting; “wandering” eyes", "Fast or hard breathing", "Mottled skin"]],
    ["s", "Ask the parents", ["Does the child jump or startle while falling asleep?", "How many days of fever, how high?", "Does the child drink? When was the last urine?"]],
    ["s", "Bad signs in the blood", ["White cells high, mostly neutrophils", "**Sugar high**", "Platelets over 400,000", "High lactate in spinal fluid; sometimes high CK or troponin"]],
    ["s", "How the illness runs", ["1. Rash and ulcers", "2. Brain and nerves", "3. Autonomic storm", "4. Heart and lung failure, **within hours** of fast heart, cold skin and fast breathing"]],
    ["s", "Why the lungs fill", ["The brainstem is inflamed. It drives the heart and vessels too hard and the lungs fill with water. The virus does not infect the heart or lungs themselves"]]],
  flag: ["Two fever limits stand in the guide: page 37 says 38.5 °C or more, or longer than 3 days; the flowchart on page 43 says **39 °C or 48 hours**. We use the flowchart; the other child also needs a careful look."],
  rel: [["viral-encephalitis", "Viral encephalitis"]] },

{ id: "home", pg: "40, 43", pdf: 48, t: "Stage 1: mild illness, at home",
  one: ["Rash or ulcers, **no** warning sign: paracetamol, drinks, and a clear plan for coming back."],
  b: [
    ["do", "Do", ["**Paracetamol** for fever and pain.", "Small cool drinks, often. Soft food, not sour or hot.", "Teach the warning signs. Come back **at once**, day or night.", "See the child every 1 to 2 days for 7 days if you can.", "No blood test needed."]],
    ["s", "Keep in hospital all the same", ["Parents very worried", "Lives far away or cannot come back quickly", "Cannot drink, or is dry"]],
    ["s", "No medicine kills this virus", ["No antibiotic for the blisters"]]],
  cmp: [["Mouth and fever care", "Paracetamol and fluids", "American Academy of Pediatrics: the same. School again when fever has gone, the child feels well and does not drool from ulcers", "**No aspirin** for children", "same", ["aaphfmd"]]],
  rel: [["hfmd-child", "Hand, foot and mouth disease"]] },

{ id: "cns", pg: "40–41, 43", pdf: 48, t: "Stage 2: brain and nerves",
  one: ["Children’s ward, spinal fluid test, and **pulse and blood pressure again and again**. Resting pulse over **150** or high blood pressure: ICU."],
  b: [
    ["s", "Any of these", ["Stiff neck, jerks, unsteady, tremor, very sleepy, weak limb"]],
    ["s", "Tests", ["Blood count, sugar, **spinal fluid**", "Echo if possible; MRI if needed. **CT does not help**: the brainstem is not seen well", "Throat swab, blister swab, stool or rectal swab for virus"]],
    ["s", "Treat", ["Paracetamol, oxygen", "Many painful jerks: midazolam, or an anticonvulsant such as phenytoin", "Seizures (rare): usual medicines", "**IVIG**: advised for encephalitis **with** limp paralysis; may be thought of in brainstem encephalitis; **not** in simple meningitis"]],
    ["s", "Outlook", ["Simple meningitis: heals", "Brainstem encephalitis or encephalomyelitis: may move to stage 3"]]],
  cmp: [["IVIG", "Used in Asia; no controlled trial", "We found no controlled trial since then that settles it", "Expensive and scarce: decide with the paediatrician at the referral hospital", "same", []]],
  rel: [["viral-encephalitis", "Viral encephalitis"], ["meningitis-child", "Meningitis in children"]] },

{ id: "ans", pg: "41–43", pdf: 49, t: "Stage 3: autonomic storm",
  one: ["Pulse 150 to 170 at rest, high blood pressure, sweat, fast breathing: **ICU now. Little fluid. Early tube. Milrinone.**"],
  b: [
    ["s", "Any of these, in a child with brain signs", ["Resting pulse 150 to 170", "High blood pressure", "Heavy sweating", "Fast or hard breathing"]],
    ["s", "Tests", ["Blood count, sugar, spinal fluid, blood gas, echo, chest X-ray"]],
    ["do", "Treat", ["ICU: pulse, arterial pressure, central pressure, gases, echo again and again.", "**Careful fluid. No fast bolus**: it can flood the lungs.", "**Tube early**: constant jerks, pulse stays high, bad breathing, low or changing oxygen, poor blood flow, less awake.", "Milrinone or dobutamine.", "IVIG."]]],
  cmp: [["Magnesium", "Not written", "A trial in Viet Nam gave magnesium by vein to lower the pressure. It **stopped early** (26 of 190 children): no proof that it helps", "Not a routine medicine for this", "adds", ["hfmdmg"]]],
  rel: [["viral-encephalitis", "Viral encephalitis"]] },

{ id: "cpf", pg: "42–43", pdf: 50, t: "Stage 4: heart and lungs fail",
  one: ["Shock, pink froth, weak heart: ventilator and heart medicines. **Take a blood culture and treat for sepsis until it is excluded.**"],
  b: [
    ["s", "Any of these", ["Low blood pressure or shock, water or blood in the lungs, heart failure"]],
    ["do", "Treat", ["Ventilator.", "Careful fluid.", "Milrinone, dobutamine.", "IVIG if not yet given.", "Watch central pressure, gases, echo.", "ECMO is a last way in a few centres abroad."]],
    ["red", "Mistakes that cost lives (table 2)", ["Not seeing the illness, or not asking for warning signs", "Not seeing the storm; pulse and pressure not checked often", "**Fast fluid boluses** when the heart is weak", "Trusting an early normal X-ray more than the sick child", "IVIG for simple meningitis"]]],
  flag: ["Page 42 lists dopamine and epinephrine (adrenaline) among the heart medicines. The flowchart on page 43 says they are **not recommended**. The guide gives no doses. The ICU doctor decides."],
  rel: [["sepsis-child", "Sepsis in children"]] },

{ id: "lab", pg: "21–25", pdf: 29, t: "Finding the virus",
  one: ["**Throat swab + swabs from 2 blisters.** No blister: throat + rectal swab. Mild single cases need no test."],
  b: [
    ["tb", "Samples", ["Sample", "Value"], [["Blister", "**Best**: shows the illness of today"], ["Throat", "Good, from every patient"], ["Stool, rectum", "Positive for weeks; may be an old infection"], ["Spinal fluid", "EV71 or A16 found in **under 5%**. A negative test does not exclude it"], ["Blood antibodies", "Not for routine use"]]],
    ["s", "Laboratory", ["Swabs in virus transport medium", "PCR finds and types the virus fast", "Cell culture is the old standard; naming the virus takes 5 to 7 days more", "Biosafety level 2"]],
    ["s", "When to test", ["Severe case, death, start of an outbreak"]]],
  rel: [["hfmd-child", "Hand, foot and mouth disease"]] },

{ id: "outbreak", pg: "46–51, 62–63", pdf: 54, t: "Outbreak in a school or crèche",
  one: ["**Two cases in one place = a cluster.** Report, wash hands, clean toys, sick children at home."],
  b: [
    ["s", "Words", ["Cluster: 2 or more cases in one institution", "Outbreak: cases more than 2 standard deviations above normal", "Single mild cases need not all be reported; clusters, severe cases and deaths must be"]],
    ["do", "Do", ["Tell the district health office.", "Wash hands with soap: after the toilet and nappies, before food.", "No shared cups, spoons, towels. No thumb-sucking or nail-biting.", "Clean toys, tables and door handles.", "Sick children stay at home.", "Look at every child each morning.", "Tell parents the warning signs."]],
    ["s", "Closing the school", ["Often done for 7 to 10 days, but **no good proof** that it helps", "It is hard for working parents and can cause fear"]],
    ["s", "Health service", ["Train staff in warning signs; plan who goes where", "Sort sick children at the door", "Work with the education office", "One clear message to the public"]],
    ["tb", "Good and hard sides", ["Measure", "Good", "Hard"], [["Watching case numbers", "Early alarm", "Needs staff and a laboratory"], ["Hygiene teaching", "Cheap, stops other illness too", "Needs water and soap"], ["Closing schools", "Protects small children", "Parents miss work"], ["Infection control", "Good for all infections", "Training, supplies"]]]],
  cmp: [
    ["Staying at home", "Closure 7 to 10 days is often used", "American Academy of Pediatrics: home while fever, unwell or drooling. Not until all virus is gone: it stays in stool for weeks", "Fever gone, eats, drinks, plays: back to school, unless the health office says otherwise", "diff", ["aaphfmd"]],
    ["Pregnant women and newborns", "Not written", "A mother ill near birth can pass it on; a few newborns became very sick", "Wash hands. Fever near birth: tell the maternity team and watch the baby", "adds", ["hfmdneo"]]],
  rel: [["hfmd-child", "Hand, foot and mouth disease"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/hfmd.pdf", 8);
CDG_BT.chapter({ g: "hfmd", title: "Hand, foot and mouth disease: full guide", pdf: PDF, topics,
subtitle: "Mild illness, warning signs, the four stages and school outbreaks. WHO’s guide of 2011, which Bhutan’s ministry uses, compared with newer evidence",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["hfmd-child", "chickenpox-child", "measles-child", "viral-encephalitis"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most children need only paracetamol and drinks. Your task is to find the <b>few with warning signs</b> before the heart and lungs fail.</p>
<div class="glance">
<div><h4>See</h4><p>Blisters on palms and soles, ulcers in the mouth.</p></div>
<div><h4>Ask</h4><p>Jerks in sleep? Fever 39 °C or 48 hours? Vomiting?</p></div>
<div><h4>Mild</h4><p>Home, ${dr("paracetamol", "paracetamol")}, drinks, see again for 7 days.</p></div>
<div><h4>Admit</h4><p>One warning sign.</p></div>
<div><h4>ICU</h4><p>Resting pulse over 150, high pressure, sweating.</p></div>
<div><h4>Never</h4><p>Fast fluid bolus when the heart is weak. No aspirin.</p></div>
<div><h4>School</h4><p>2 cases: report, soap, clean toys.</p></div>
</div>
${chart("Child with HFMD or herpangina", [d("Any warning sign?"), a, b([
 ["No warning sign", d("Drinks well, and can the family come back quickly?"), b([["Both true", ok("Stage 1. Home, paracetamol, drinks, check every 1 to 2 days for 7 days")], ["Not both", s("Keep in hospital and watch")]])],
 ["One or more", e("Admit. Pulse, blood pressure, sugar, brain and nerve check"), a, d("Shock, pink froth or heart failure?"), b([
   ["Present", e("Stage 4. Ventilator, milrinone or dobutamine, careful fluid, blood culture")],
   ["Absent", d("Resting pulse 150 or more, high pressure, sweating, or bad breathing?"), b([["Any of these", e("Stage 3. ICU, little fluid, early tube, milrinone or dobutamine, IVIG")], ["None of these", s("Stage 2. Children’s ward, spinal fluid, watch pulse and pressure closely")]])]])]])])}
<p>Built on the original flowchart, ${P(43)}.</p>` },
{ top: "disease" }, { top: "define" }, { top: "warning" }, { top: "home" },
{ top: "cns", post: `<p>Medicines: ${dr("ivig", "IVIG")}, ${dr("midazolam", "midazolam")}, ${dr("phenytoin", "phenytoin")}.</p>` },
{ top: "ans", pre: chart("From ward to ICU", [s("Child with jerks or other brain signs"), a, d("Resting pulse over 150 or high blood pressure?"), a, b([["Neither", s("Stay on the ward, check again and again")], ["Either one", e("ICU"), a, d("Constant jerks, low oxygen, bad breathing, poor blood flow, less awake?"), b([["Any of these", e("Tube and ventilator early")], ["None of these", s("Oxygen, arterial pressure, echo, be ready to tube")]])]])]), post: `<p>Medicines: ${dr("dobutamine", "dobutamine")}, ${dr("ivig", "IVIG")}. Milrinone doses come from the ICU specialist; the guide gives none.</p>` },
{ top: "cpf" }, { top: "lab" },
{ top: "outbreak", pre: chart("Two sick children in one crèche", [e("Report to the district health office"), a, s("Look at every child"), a, b([["Rash, well", ok("Home until no fever, eats and plays")], ["Warning sign", e("Hospital now")], ["Healthy", s("Soap, clean toys, look again every morning")]]), a, d("Severe case or death, or many cases?"), a, b([["Any of these", e("Swabs for virus type. Health and education offices decide on closing")], ["None of these", s("Stay open, go on watching")]])]) },
{ id: "compare", title: "This guide compared with newer evidence", html: `<p>WHO wrote this guide in 2011 for the Western Pacific, and Bhutan’s ministry offers it on its site. We found no newer full WHO guide. The newer studies below were read as summaries, not in full.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Which virus is the dangerous one?", "Enterovirus A71 (EV71).")}
${qa("Student", "HFMD or herpangina?", "Herpangina: ulcers at the back of the mouth, no rash on hands and feet.")}
${qa("Student", "Why do children with mild HFMD come to hospital most often?", "They do not drink because the mouth hurts.")}
${qa("Student", "HFMD or chickenpox?", "HFMD: palms, soles, mouth; blisters dry without crusts. Chickenpox: trunk and scalp, crusts.")}
${qa("Intern", "Which small sign do parents see at night?", "Sudden jerks while falling asleep. It points to the brainstem.")}
${qa("Intern", "Best samples?", "Throat swab and swabs from two blisters. No blister: throat and rectum.")}
${qa("Intern", "Spinal fluid PCR negative. Is EV71 excluded?", "No. It is found there in fewer than 5%.")}
${qa("Intern", "CT brain normal. Reassured?", "No. CT does not show the brainstem well. MRI if needed.")}
${qa("Intern", "Virus is still in the stool. Keep the child home for 6 weeks?", "No. Back when well. Good hand washing goes on for weeks.")}
${qa("Doctor", "When from ward to ICU?", "Resting pulse over 150, high blood pressure, heavy sweating or bad breathing.")}
${qa("Doctor", "Simple meningitis in HFMD: IVIG?", "No. It heals without it.")}
${qa("Doctor", "Fast heart, cold mottled skin. 20 mL/kg fast?", "Careful. In stage 3 or 4 the heart is weak and a fast bolus can flood the lungs. Echo, small amounts, heart medicine, ICU. Sepsis can look the same: culture and antibiotics.")}
${qa("Doctor", "Heart size normal on X-ray but lungs white. What does it mean?", "Typical for lung oedema from the brainstem, not for ordinary heart disease.")}
${qa("Doctor", "Six weeks after HFMD the nails come off. Tests?", "None. New nails grow.")}
${qa("Case", "Girl of 2 years, day 2, temperature 38.2 °C, blisters on palms, drinks, plays, lives 10 minutes away. Plan?", O(["No warning sign: stage 1.", "Paracetamol, cool drinks.", "Explain the warning signs, jerks in sleep above all.", "See her tomorrow or the day after, for 7 days.", "Crèche again when fever is gone and she is well."]))}
${qa("Case", "Boy of 18 months, day 3, 39.4 °C, vomits, jumps in his sleep. Pulse 165 at rest, pressure high, sweating, sugar 13 mmol/L. Which stage?", O(["Stage 3: autonomic storm.", "ICU at once. Do not wait for the spinal tap.", "Oxygen, prepare to tube early.", "Little fluid, no fast bolus. Echo. Milrinone or dobutamine by the ICU doctor.", "IVIG with the specialist. Blood culture and antibiotics if sepsis is possible.", "Throat, blister and rectal swabs. Report."]))}
${qa("Case", "Four children in one crèche have blisters within 5 days. Close it?", O(["Report as a cluster.", "Sick children at home, check the others each morning.", "Soap, no shared cups, clean toys.", "Closing is a decision of the health and education offices; proof that it helps is weak.", "Severe case: hospital, and find the virus type."]))}` },
refs("hfmd", ["aaphfmd", "cdca6", "hfmdnail", "ev71vac", "hfmdmg", "hfmdneo"])
]});
})();
