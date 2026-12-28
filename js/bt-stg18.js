/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 18 (Palliative care), pages 432 to 451. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "what", pg: "432–434, 446", pdf: 455, t: "What palliative care is, and when it starts",
  one: ["**From the day of the diagnosis**, together with treatment, not only at the end. Aim: a good life, for the patient **and the family**, also after the death."],
  b: [
    ["tb", "Old and new", ["Old", "New"], [["First treatment against the disease, palliative care only when it stops", "**Both together from the start**; the palliative part grows, then death, then **support in grief**"]]],
    ["s", "What it means (WHO)", ["Better quality of life for adults and children with a life-threatening illness, and their families", "Find early, assess correctly, treat **pain and other problems: body, mind, social life, spirit**"]],
    ["s", "“Total pain”", ["Body + mind + social + spiritual pain. Morphine heals only one of the four"]],
    ["do", "Five principles", ["Pain and other symptoms, also distress of mind and spirit.", "Communication.", "Patient and family in the centre.", "Care at the end of life.", "Support in grief."]],
    ["s", "Every person is different", ["Not “the lung cancer in bed 4”. No judgement about character, origin or belief"]]],
  cmp: [
    ["When", "From diagnosis", "The same: early palliative care gives a better life and less useless treatment", "Also **heart, lung, kidney, liver failure, dementia, HIV, TB**", "same", ["whopall"]],
    ["Who needs it", "Severe suffering", "Ask: “**Would I be surprised if this patient died within a year?**” No: start to plan", "", "adds", ["spcg"]],
    ["Morphine", "Third step", "WHO: oral morphine is an **essential medicine** that must be there at every level", "", "adds", ["whopall"]]],
  rel: [["palliative-care", "Palliative care"], ["palliative-child", "Palliative care for children"]] },
{ id: "pain", pg: "434–438", pdf: 457, t: "Pain: ask, measure, treat",
  one: ["**Believe the patient.** Score 0 to 10. **By mouth, by the clock, for the person, with an extra dose ready.** Morphine: always with a laxative."],
  b: [
    ["tb", "Ask (PQRST)", ["", "Question"], [["Onset", "When did it start?"], ["**P**", "What makes it worse, what better?"], ["**Q**uality", "Dull, sharp, burning, shooting?"], ["**R**adiation", "Where does it go?"], ["**S**everity", "Mild, moderate, severe; 0 to 10"], ["**T**ime", "Comes and goes? Worse at a time of day?"]]],
    ["s", "Kinds", ["Somatic, visceral (organs), **nerve pain**, bone pain, mixed"]],
    ["tb", "Ladder", ["Step", "Cancer pain", "Long pain without cancer"], [["1", "No opioid ± helper medicine", "The same"], ["2", "**Weak opioid** + non-opioid ± helper", "The same"], ["3", "**Strong opioid** + non-opioid ± helper", "**First other ways**: small procedures, acupuncture, cupping, yoga, massage"], ["4", "", "Strong opioid"]]],
    ["s", "Five rules", ["**By mouth, by the clock, by the ladder, by the person, attention to detail**"]]],
  cmp: [
    ["Ladder", "Step by step", "WHO 2018: **start where the pain is**; severe pain: strong opioid at once. The ladder is only a guide", "Do not lose days with tramadol", "diff", ["whocancer18"]],
    ["Morphine dose", "**None given for pain**", "Never had an opioid: **5 mg by mouth every 4 hours** (old, thin, bad kidney: 2.5 mg, less often)", "Then add up 24 hours and adjust by 30 to 50%", "adds", ["spcg"]],
    ["Extra dose", "Under wounds only", "**One sixth to one tenth of the daily dose**, whenever needed", "More than 3 a day: raise the daily dose", "adds", ["spcg"]],
    ["What always goes with it", "Laxative under constipation", "**Senna from day 1**; something against vomiting in the first week", "", "adds", ["whocancer18"]],
    ["Bone pain", "Named", "**One session of radiotherapy (8 Gy)**, NSAID; breaking bone: surgeon", "", "adds", ["whocancer18"]],
    ["Nerve pain", "Named", "Amitriptyline 10–25 mg at night or gabapentin; dexamethasone when a tumour presses", "", "adds", ["spcg"]],
    ["Back pain, weak legs, cancer", "Named only as a cause of constipation", "**Spinal cord compression: dexamethasone 16 mg, MRI today**", "", "adds", ["ng234"]]],
  flag: ["The book gives **no starting dose of morphine for pain** and no word on overdose. We add both from international sources: too much is **under 8 breaths a minute and not wakeable**; small steps of naloxone, 0.04–0.1 mg IV.", "The four kinds of pain are printed as sub-kinds of “somatic pain”. They stand side by side."],
  rel: [["cancer-pain", "Cancer pain"], ["opioid-conversion", "Changing opioids"], ["opioid-overdose", "Opioid overdose"]] },
{ id: "breath", pg: "438–439", pdf: 461, t: "Breathlessness, cough, blood from the lung",
  one: ["Window, **fan on the face**, sit up, calm person beside. **Small morphine dose helps.** Large bleeding: stay, dark towels, midazolam."],
  b: [
    ["tb", "Compare", ["", "Do"], [
      ["**Breathlessness**", "Oxygen 4 L/min for 15 minutes as a trial, go on only if it helps. **Morphine 2.5–5 mg every 4 hours**; already on morphine: 30–50% more. Dexamethasone 4–8 mg a day. Fresh air, fan or hand fan, loose clothes, **best position, lean forward**, sips of water, few people; breathing exercises learned **before**"],
      ["**Cough**", "Other cough medicines help few; salbutamol often; **opioid is the best** in advanced disease"],
      ["**Blood**", "Suction, oxygen, fluid; stop NSAID and blood thinner. Vitamin K 1–2.5 (up to 5) mg IV or tranexamic acid 1.5 g, then 1 g 3 times a day: of little use. **Midazolam 2.5–5 mg or lorazepam 1–2 mg under the tongue; dark sheets**"]]],
    ["s", "Assess", ["Ask, score, examine; X-ray or ultrasound **only if it changes something**"]]],
  cmp: [
    ["Oxygen", "15-minute trial for all", "Only with saturation **under 90%**; otherwise a fan is as good", "Dries the nose, ties to the bed", "diff", ["esmobreath"]],
    ["Morphine for breath", "2.5–5 mg every 4 hours", "Scotland: **2 mg when needed, at most 6 doses a day; frail 1 mg**", "Start low when the patient never had opioids", "diff", ["spcg"]],
    ["Can the cause be treated?", "Not mentioned", "**Fluid in the chest, heart failure, clot, anaemia, infection, asthma**", "One tap can help more than morphine", "adds", ["esmobreath"]],
    ["Last, great bleeding", "Midazolam 2.5–5 mg", "**Midazolam 5–10 mg** IM or IV; have it drawn up; someone holds the hand", "Tell the family before", "diff", ["spcg"]]],
  rel: [["palliative-breathlessness", "Breathlessness near the end"], ["haemoptysis-adult", "Coughing blood"]] },
{ id: "gut", pg: "440–441", pdf: 463, t: "Vomiting, constipation, diarrhoea",
  one: ["Ask **why**, then choose the medicine. Opioid = laxative every day. **Diarrhoea after constipation: a finger into the rectum first**, it may only run around hard stool."],
  b: [
    ["tb", "Vomiting", ["Cause", "Think of", "Medicine"], [
      ["Blood, chemistry", "Opioid, digoxin, anti-seizure medicine, antibiotic, chemotherapy; **calcium high**, kidney, sugar acids, sodium low", "**Haloperidol**; ondansetron with steroid for chemotherapy"],
      ["Stomach and bowel", "Slow stomach, ascites, big liver, gastritis, constipation, **blocked bowel**, tumour stretch", "**Metoclopramide**; blocked: glycopyrrolate or atropine against juice; steroid"],
      ["Head", "Tumour, swelling, bleeding, infection", "**Dexamethasone**"],
      ["Movement", "", "Cinnarizine"],
      ["Fear, before chemotherapy", "", "Benzodiazepine"]]],
    ["tb", "Bowel", ["Constipation", "Diarrhoea"], [[
      "Opioid, **high calcium, blocked bowel, spinal cord pressed**. Feel the rectum; X-ray or ultrasound",
      "Magnesium, theophylline, antibiotic, brain and heart medicines? **Laxative too much?**"], [
      "**Senna 2 tablets or lactulose 30 mL at night**, bisacodyl, glycerine suppository, soap-water enema",
      "ORS. **Loperamide 4 mg, then 2 mg after each loose stool.** Does not stop: octreotide (expensive)"], [
      "Food, drink, moving, **a toilet with a door**, pain", ""]]]],
  cmp: [
    ["Metoclopramide in blocked bowel", "Under stomach causes", "**Not when completely blocked with cramps**: hole", "", "adds", ["spcg"]],
    ["Haloperidol dose for vomiting", "Not given", "**0.5–1.5 mg** at night", "Not in Parkinson disease", "adds", ["spcg"]],
    ["Opioid constipation", "Senna or lactulose", "**Senna first**, add a softener; no fibre without much water", "", "same", ["spcg"]],
    ["Loperamide", "No limit", "At most **16 mg a day**; not with fever, blood or infection after antibiotics", "", "adds", ["spcg"]],
    ["High calcium", "Named", "Thirsty, confused, vomits: **saline and zoledronic acid**, if it fits the wishes", "", "adds", ["spcg"]]],
  rel: [["nausea-vomiting-adult", "Vomiting"], ["constipation-adult", "Constipation"], ["malignant-bowel-obstruction", "Blocked bowel from cancer"]] },
{ id: "lymph", pg: "441–444", pdf: 464, t: "Lymphoedema and open tumour wounds",
  one: ["Swollen limb: **skin care, compression, massage, movement**, for life. Tumour wound: pain relief **30 minutes before** the dressing, soak it off, **metronidazole against the smell**."],
  b: [
    ["tb", "Compare", ["", "Lymphoedema", "Tumour wound (fungating)"], [
      ["Why", "Nodes removed, injury, burn, **cancer in the nodes**, infection, bad veins, no movement", "Tumour grows through the skin: skin cancer, melanoma or spread"],
      ["Signs", "Heavy, tight; soft or hard; thick skin, warts, stiff joint, lymph leaks. **Skin at the base of the 2nd toe or middle finger cannot be lifted (Stemmer)**", "Like a mushroom or cauliflower; pain, **smell**, much fluid, sore skin around, bleeds, infected"],
      ["Do", "Team: skin care, compression garments, massage, exercise. Not curable, but can be eased", "Comfort, confidence, **never alone**, quality of life"]]],
    ["do", "Changing the dressing", ["Extra pain dose **half an hour before**, or do it half an hour after the regular dose.", "or ketamine 0.25–0.5 mg/kg under the tongue, 15 minutes before.", "**Soak completely** before taking off.", "Paraffin gauze does not stick (not in active infection); bupivacaine gauze before the new dressing.", "**Metronidazole powder with lidocaine jelly** on the wound: less smell, less pain."]]],
  cmp: [
    ["One leg swells quickly in cancer", "Cancer in the nodes", "**Clot first**: ultrasound before compression", "Bad arteries: no compression", "adds", ["isl20"]],
    ["Red, hot, fever", "Not mentioned", "Cellulitis: antibiotic at once, comes back often", "No blood pressure or needle in this limb when possible", "adds", ["isl20"]],
    ["Village with filariasis", "Not mentioned", "Swollen leg from worms: wash, dry, raise, treat small wounds", "", "adds", []],
    ["Wound bleeds", "Bleeding from small vessels named", "Press 10 minutes, **tranexamic acid or adrenaline 1:1000 on gauze**, radiotherapy", "", "adds", ["spcg"]]],
  rel: [["lymphoedema", "Lymphoedema"], ["malignant-fungating-wounds", "Tumour wounds"]] },
{ id: "talk", pg: "444–446", pdf: 467, t: "Talking, bad news, mind and spirit, the family",
  one: ["**Sit down, door closed, enough time.** First ask what the patient knows and wants to know. **Small pieces, then silence.** SPIKES."],
  b: [
    ["s", "Look beyond the body", ["Mind: thinking, mood, behaviour. Social: role, work, relations. Spirit: how do they understand the illness?", "No tested questionnaire exists for Bhutan yet"]],
    ["s", "Rules", ["**In person, not by phone**; private, no interruption; sit, time; at least one relative or friend", "Say: how things are, what can be done, what is good and hard about it; **no exact time of death**; as much or as little as they want", "Warm, clear, **true, no hidden words**; positive; an independent interpreter", "Social worker, counsellor, lama or priest, palliative care champion; refer"]],
    ["do", "SPIKES", ["**S**etting: yourself, the patient, the room.", "**P**erception: what do they know and think?", "**I**nvitation: how much do they want to know?", "**K**nowledge: warning (“I am afraid I have serious news”), small pieces, check, let them ask.", "**E**motions: name them, allow them.", "**S**trategy and summary: plan, what comes next."]],
    ["s", "The family needs (study in Bhutan)", ["To understand the illness, handle symptoms, nursing, **money**, own feelings, **what to expect**", "Home care lasts only as long as the family can"]]],
  cmp: [
    ["“Do not tell him”", "Family beside", "Ask the **patient**: “What do you want to know, or should I speak with your family?”", "Do not promise to lie", "adds", ["spikes00"]],
    ["How long do I have?", "No exact time", "Speak in **days, weeks, months**; “hope for the best, prepare for the rest”", "", "same", ["spcg"]],
    ["Wishes for later", "Explore wishes", "Write down: **place, resuscitation, who decides**, rituals", "Before the patient is too weak to speak", "adds", ["ng31"]]],
  rel: [["breaking-bad-news", "Breaking bad news"], ["anticipatory-grief", "Grief before the death"]] },
{ id: "end", pg: "446–449", pdf: 469, t: "The last days: rattle, restlessness, confusion",
  one: ["**Four medicines ready: morphine, midazolam, haloperidol, one against secretions.** Restless: bladder? pain? stool? Rattle: turn on the side, explain to the family; it does not hurt."],
  b: [
    ["tb", "Compare", ["", "Death rattle", "Restless", "Confused (delirium)"], [
      ["Why", "Too weak to clear saliva and mucus; **no lack of oxygen**", "Pain, delirium, medicines, thirst", "Opioid, steroid; alcohol, nicotine, sedative stopped; infection, **constipation, full bladder**, thirst, liver, kidney, pain"],
      ["Without medicine", "Calm the family, **half on the belly**, stop IV fluid", "Treat the cause", "Treat the cause, stop what is not needed, **too much opioid?** Less or another"],
      ["Medicine (under the skin)", "**Glycopyrrolate 0.2 mg or atropine 1 mg**, 3–4 times a day (also under the tongue); hyoscine butylbromide 20 mg or hydrobromide 0.4 mg. **Early**: does not dry what is already there. Or morphine 1.5–3 mg ± midazolam 2–3 mg", "**Midazolam 2–3 mg every 30 minutes** until calm. With delirium: add haloperidol 3–5 mg a day", "**Haloperidol 3 mg**; olanzapine 2.5–5 mg or quetiapine 25–100 mg are not better. **Alcohol withdrawal, Parkinson: diazepam 2–10 mg**"]]],
    ["s", "The aim", ["Live well to the end, die in peace and with dignity, by the wishes of the patient"]]],
  cmp: [
    ["Rattle: first choice", "Glycopyrrolate, atropine", "Scotland: **hyoscine butylbromide 20 mg**, at most 120 mg a day; glycopyrronium second", "Does not go into the brain. **Atropine and hydrobromide do: more confusion**", "diff", ["spcg"]],
    ["Atropine 1 mg", "3–4 times a day", "Higher than usual (0.4–0.6 mg); prefer the others", "Watch pulse, confusion, bladder", "diff", ["spcg"]],
    ["Haloperidol", "3 mg; 3–5 mg a day", "**Start 0.5–1 mg** in old or frail people", "", "diff", ["spcg"]],
    ["Fluid", "Stop", "**Look every day** at thirst and benefit, talk about it; wet the mouth often", "", "diff", ["ng31"]],
    ["Medicines beforehand", "Not mentioned", "Prescribe **now for later**: pain, breath, vomiting, restlessness, secretions; dose, route, reason", "", "adds", ["ng31"]],
    ["What to stop", "What is not needed", "Statin, vitamins, blood pressure medicine, needles, monitors", "Go on: pain relief, anti-seizure medicine", "adds", ["ng31"]]],
  flag: ["For Parkinson disease the book prefers a benzodiazepine; **haloperidol, olanzapine and metoclopramide make Parkinson worse**. Quetiapine in a small dose is the usual exception."],
  rel: [["syringe-driver-palliative", "Syringe driver"], ["palliative-sedation", "Palliative sedation"], ["delirium-adult", "Delirium"]] },
{ id: "grief", pg: "449–451", pdf: 472, t: "Grief",
  one: ["Grief is **normal and not an illness**. Listen, be there, remember together. **Say nothing that makes it small.** A few need a professional: suicide plan, no life at all after many months."],
  b: [
    ["s", "Normal", ["No sleep, no appetite, tired, deep sadness, “going crazy”", "To wish to be with the dead person and to speak of suicide is not rare: **ask**"]],
    ["s", "Helps", ["**Listen.** Visits, rituals, community", "The first times: shop, temple, school, birthday, **anniversary**", "Tell stories, good ones and hard ones, also about the time of caring"]],
    ["red", "Do not say", ["“They are better off now”, “It is the will of God”, “I know exactly how you feel, when my father…”"]],
    ["s", "Community", ["Groups, leaflets. Most are carried by family and friends; **only few need a counsellor**"]]],
  cmp: [
    ["When is it too much?", "Few need help", "**Prolonged grief**: over 6 months (WHO) or 12 months (American), daily, life stands still: therapy", "Sleeping tablets do not help grief", "adds", ["icd11"]],
    ["Talk of suicide", "Not rare", "**Ask directly**: plan, means, date? Plan: do not leave alone", "", "adds", ["mhgap23"]],
    ["Children", "Not mentioned", "Say **“died”**, not “sleeps”; let them take part; same school, same rhythm", "", "adds", ["spcg"]]],
  rel: [["grief-bereavement-adult", "Grief"], ["childhood-grief", "Grief in children"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg18", title: "Palliative care: STG 2024, chapter 18", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Pain, breathlessness, vomiting, wounds, bad news, the last days and grief, compared with WHO, NICE and the Scottish guidelines",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["palliative-care", "cancer-pain", "breaking-bad-news", "syringe-driver-palliative"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>When?</h4><p>From the diagnosis, beside treatment.</p></div>
<div><h4>Severe pain</h4><p>Morphine by mouth, by the clock, extra dose, senna.</p></div>
<div><h4>Breathless</h4><p>Fan, sit up, small morphine dose.</p></div>
<div><h4>Vomits</h4><p>Find the cause, then the medicine.</p></div>
<div><h4>Restless at the end</h4><p>Bladder, pain, stool; midazolam.</p></div>
<div><h4>Rattle</h4><p>On the side, explain, glycopyrrolate.</p></div>
<div><h4>Cancer, back pain, weak legs</h4><p>Dexamethasone, MRI today.</p></div>
<div><h4>Bad news</h4><p>Sit, ask, small pieces, silence.</p></div>
</div>
${chart("A person with a serious illness", [d("What hurts most?"), a, b([
 ["Body", s("Score it, find the cause, treat, look again within a day")],
 ["Mind", s("Fear, sadness, delirium: listen, treat")],
 ["Social", s("Money, children, work, who cares at home?")],
 ["Spirit", s("Meaning, guilt, rituals: lama, priest, family")]]), a, s("What does the person know, want, not want? Write it down"), a, d("How much time is likely?"), a, b([["Months to years", s("Treatment and palliative care together")], ["Weeks", s("Comfort first, stop what does not help, place of care")], ["Days", e("Four medicines ready, mouth care, family beside")]]), a, s("Afterwards: visit the family")])}` },
top("what", "", calc("ppscheck", "Calculator: how active is the patient (PPS)")),
top("pain", chart("Cancer pain", [d("Weak legs, bladder, broken bone, blocked bowel, infection?"), a, b([["Yes", e("Emergency of its own: treat now, with pain relief")], ["No", d("Score 0 to 10"), b([["1 to 3", s("Paracetamol or NSAID")], ["4 to 6", s("Tramadol, or a small dose of morphine")], ["7 to 10", e("Morphine 5 mg by mouth every 4 hours (frail 2.5 mg)")]])]]), a, s("Extra dose ready, senna, against vomiting"), a, d("After 24 hours"), a, b([["Good", ok("Go on by the clock")], ["Pain", s("Add all doses, raise by 30–50%")], ["Sleepy, jerks, pinpoint pupils", e("Too much: less, kidney? Under 8 breaths and not wakeable: naloxone in small steps")]]), a, s("Nerve pain: amitriptyline. Bone pain: NSAID, radiotherapy")]), drugs(["morphine", "morphine"], ["paracetamol", "paracetamol"], ["ibuprofen", "ibuprofen"], ["tramadol", "tramadol"], ["amitriptyline", "amitriptyline"], ["gabapentin", "gabapentin"], ["naloxone", "naloxone"]) + calc("cpainplan", "Calculator: cancer pain") + calc("opioidconvcalc", "Calculator: changing from one opioid to another")),
top("breath", "", drugs(["morphine", "morphine"], ["dexamethasone", "dexamethasone"], ["midazolam", "midazolam"], ["lorazepam", "lorazepam"], ["tranexamic_acid", "tranexamic acid"])),
top("gut", "", drugs(["haloperidol", "haloperidol"], ["ondansetron", "ondansetron"], ["metoclopramide", "metoclopramide"], ["senna", "senna"], ["lactulose", "lactulose"], ["loperamide", "loperamide"], ["octreotide", "octreotide"], ["ors", "ORS"])),
top("lymph", "", drugs(["ketamine", "ketamine"], ["metronidazole", "metronidazole"], ["bupivacaine", "bupivacaine"])),
top("talk", "", calc("spikes", "Tool: SPIKES")),
top("end", chart("Restless in the last days", [d("Something you can remove?"), a, b([["Bladder full", s("Catheter")], ["Pain or breathlessness", s("Morphine dose")], ["Hard stool", s("Suppository")], ["Alone, afraid", s("Family, light, quiet voice")], ["Nothing found", d("Sees or hears things, confused?"), b([["Yes", s("Haloperidol small dose (not in Parkinson), then midazolam")], ["No", s("Midazolam 2–3 mg under the skin, again after 30 minutes")]])]]), a, d("Still suffering?"), b([["Calm", ok("Same dose over 24 hours")], ["Still suffering", e("Ask a specialist: palliative sedation")]])]), drugs(["midazolam", "midazolam"], ["haloperidol", "haloperidol"], ["morphine", "morphine"], ["atropine", "atropine"], ["olanzapine", "olanzapine"], ["diazepam", "diazepam"])),
top("grief", "", calc("griefcheck", "Tool: grief")),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The Scottish, WHO, NICE and ESMO guidelines were read as summaries for this page; the list of references says which were not read.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What is “total pain”?", "Pain of body, mind, social life and spirit together.")}
${qa("Student", "The five rules of the ladder?", "By mouth, by the clock, by the ladder, by the person, with attention to detail.")}
${qa("Student", "What does SPIKES stand for?", "Setting, perception, invitation, knowledge, emotions, strategy and summary.")}
${qa("Student", "Is palliative care the same as end-of-life care?", "No. It starts at diagnosis; end-of-life care is its last part.")}
${qa("Student", "Does the rattle hurt?", "Very probably not, and oxygen is not lacking. It hurts those who listen: explain.")}
${qa("Intern", "Morphine and addiction in cancer pain?", "Very rare when it is given for pain. The body gets used to it: do not stop suddenly.")}
${qa("Intern", "Morphine 10 mg every 4 hours; how much is the extra dose?", "60 mg a day; one sixth to one tenth = 6 to 10 mg.")}
${qa("Intern", "On morphine, liquid stool for 2 days after 8 days of nothing?", "Finger into the rectum: probably overflow. Suppository, enema, senna; no loperamide.")}
${qa("Intern", "Breathless, saturation 96%. Oxygen?", "Fan and small morphine dose. Look for a cause you can treat.")}
${qa("Doctor", "Morphine, creatinine 3, jerks, sleepy?", "Its breakdown products collect. Less and less often, or fentanyl; fluid if it fits.")}
${qa("Doctor", "Parkinson disease, vomiting?", "No metoclopramide, no haloperidol. Ondansetron, or domperidone after an ECG.")}
${qa("Doctor", "Family says: do not tell her it is cancer.", "Ask why, they want to protect. Then ask her what she wants to know, and respect the answer.")}
${qa("Case", "Man of 60, lung cancer, pain 8 of 10, takes only paracetamol.", O(["Ask PQRST, examine, legs strong?", "Morphine 5 mg by mouth every 4 hours, 5 mg extra when needed (daily dose ÷ 6).", "Paracetamol goes on; senna; metoclopramide some days.", "See again within 24 hours, add up, raise by 30 to 50%.", "Bone pain: radiotherapy?", "Ask about fear, money, family."]))}
${qa("Case", "Woman of 55, breast cancer, back pain 2 weeks, today weak legs.", O(["Spinal cord compression.", "Dexamethasone 16 mg now, pain relief, lie flat until the spine is judged safe.", "MRI of the whole spine today, refer.", "Bladder: catheter.", "Those who still walk at treatment mostly keep walking."]))}
${qa("Case", "Woman of 80, dying at home, moans, pulls at the sheet.", O(["Feel the bladder: full? Catheter.", "Pain dose, hard stool?", "Midazolam 2 mg under the skin, again after 30 minutes.", "Wet the mouth, soft light, family holds the hand.", "Stop tablets that no longer help.", "Tell the family what comes: cold hands, pauses in breathing."]))}` },
refs("stg18", ["whopall", "whocancer18", "spcg", "ng234", "esmobreath", "isl20", "spikes00", "ng31", "icd11", "mhgap23"])
]});
})();
