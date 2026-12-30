/* Bhutan guidelines: Chronic Respiratory Disease Management Protocol v3.0 (one page). Our own summary; format in js/bt.js */
(function () {
const topics = [
{ id: "protocol", pg: "1", pdf: 1, t: "Asthma and COPD: protocol v3.0",
  one: ["Long cough, wheeze or short breath: **rule out TB**, then peak flow before and 15 minutes after **2 puffs of salbutamol**. Better by **20% or more: likely asthma**. Less: likely COPD. Danger sign: oxygen, nebulised salbutamol, **urgent referral**."],
  b: [
    ["s", "Think of it when", ["Short breath, cough, tight chest, wheeze, sputum", "It changes with the season or the time of day", "Cold, smoke, dust or incense makes it worse", "**Cough over 2 weeks: test for TB first**"]],
    ["tb", "Asthma or COPD?", ["", "Likely asthma", "Likely COPD"], [
      ["Began", "Child or young adult", "Middle age"],
      ["Course", "Comes and goes, with days free of symptoms", "There most days, little change from day to day"],
      ["Cough", "Changes with season and time of day; tight chest", "Long cough that slowly gets worse, with sputum"],
      ["Worse with", "Chest infection, exercise, weather, stress", "–"],
      ["History", "Allergy, eczema; symptoms can go away fully", "**Smoking or indoor smoke**"]]],
    ["do", "The peak flow test", ["Measure peak flow (PEFR).", "Give 2 puffs of salbutamol.", "Measure again after 15 minutes.", "Better by **20% or more**: likely asthma. **Less than 20%**: likely COPD."]],
    ["red", "Emergency signs", ["Cannot finish a sentence", "Confused or drowsy", "Breathing under 10 or over 20 a minute", "Blue lips, tongue or fingers", "SpO₂ **under 88%** in room air", "Wheeze or crackles all over, or **no breath sounds**", "Fever, or more sputum than usual"]],
    ["do", "In an emergency", ["Give oxygen.", "Nebulise with salbutamol.", "**Refer urgently** to secondary care."]],
    ["s", "Treatment when stable", ["First care: nebulised salbutamol, salbutamol inhaler", "Secondary care: further treatment, and the best long-term inhaler", "Back to primary care: peak flow every 6 months if there are symptoms"]],
    ["tb", "Follow-up by peak flow zone", ["Zone", "Do"], [
      ["**Green**", "Same inhalers. Lower the dose if possible"],
      ["**Yellow**", "Ask the doctor in secondary care"],
      ["**Red**", "Nebulise with salbutamol, refer to the nearest tertiary hospital: spirometry, better treatment"]]],
    ["s", "Asthma is controlled when", ["Symptoms only in the daytime; at night less than 2 times a month", "Daily life not limited, or very little", "No severe attack", "Salbutamol less than 2 times a week", "Peak flow over 80% of predicted"]],
    ["s", "Say it at every visit", ["Stop smoking", "Less smoke in the house; open windows, air the room", "Avoid work with dust or bad air", "Flu vaccine every year; pneumococcal vaccine by the schedule"]]],
  cmp: [
    ["Asthma, long-term", "Salbutamol; the rest is left to secondary care", "GINA: **never salbutamol alone.** Everyone with asthma needs an inhaler that contains a steroid", "Do not send a patient home for months with only a blue inhaler. Ask for a steroid inhaler", "diff", ["gina"]],
    ["Attack", "Oxygen, nebulised salbutamol, refer", "GINA: also **prednisolone 40–50 mg** early, and ipratropium if severe", "Give the steroid before the ambulance leaves if you can", "adds", ["gina"]],
    ["COPD: proof", "Peak flow better by under 20%", "GOLD: **spirometry after a bronchodilator, FEV₁/FVC under 0.70**", "Peak flow can suggest COPD but not prove it. Book spirometry", "diff", ["gold26"]],
    ["Night symptoms", "Under 2 times a month is still controlled", "GINA: **any** waking at night in 4 weeks counts against control", "Ask at each visit: “Did asthma wake you?”", "diff", ["gina"]],
    ["Oxygen", "Give it; no target", "Asthma 93–95%. COPD **88–92%**", "Too much oxygen can make a COPD patient drowsy", "adds", ["gina", "gold26"]],
    ["Follow-up", "Every 6 months **if symptomatic**", "GINA: 1–3 months after a start, then every 3–12 months, also when well", "See the patient before the inhaler runs out", "diff", ["gina"]]],
  flag: ["The page prints **no dose** except 2 puffs of salbutamol for the test. The doses on this page come from our asthma and COPD chapters.", "It does **not print the limits of the zones**. Usual: green over 80%, yellow 50–80%, red under 50% of the patient’s best.", "**Breathing over 20 a minute** is listed as an emergency sign. Alone it is common with fever or fear; look at the whole patient. GINA counts over 30 as severe. The same goes for **fever or more sputum alone**.", "**SpO₂ under 88%** fits COPD. In asthma 88% is already late: under 90% is severe."],
  rel: [["asthma-adult", "Asthma in adults"], ["asthma-child", "Asthma in children"], ["copd-adult", "COPD"], ["inhaler-devices", "Inhalers"], ["spirometry-interpretation", "Spirometry"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/crd.pdf", 0);
const D = (k, t) => dr(k, t);
CDG_BT.chapter({ g: "crd", title: "Asthma and COPD: Bhutan protocol 2023", pdf: PDF, topics,
subtitle: "Protocol v3.0 explained box by box, checked against GINA and GOLD, with flowcharts, attack doses and questions",
updated: "30 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["asthma-adult", "copd-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Two diseases with the same wheeze. <b>Asthma opens up with salbutamol; COPD mostly does not.</b> First make sure it is not TB.</p>
<div class="glance">
<div><h4>TB first</h4><p>Cough over 2 weeks: <a href="#/bt/tb">test for TB</a>.</p></div>
<div><h4>Test</h4><p>Peak flow, 2 puffs of ${D("salbutamol", "salbutamol")}, again after 15 minutes.</p></div>
<div><h4>20% or more</h4><p>Likely asthma. Less: likely COPD.</p></div>
<div><h4>Danger sign</h4><p>Oxygen, nebulised salbutamol, refer now.</p></div>
<div><h4>Every visit</h4><p>Smoke, inhaler technique, peak flow, vaccines.</p></div>
<div><h4>Asthma</h4><p>Needs a <b>steroid inhaler</b>, not salbutamol alone (GINA).</p></div>
</div>
${chart("Long cough, wheeze or short breath", [d("Any danger sign?"), a, b([["Yes, any", e("Oxygen, nebulised salbutamol, urgent referral")], ["None", d("Cough over 2 weeks?"), s("Yes: test for TB as well")]]), a, s("Peak flow. 2 puffs of salbutamol. Peak flow again after 15 minutes"), a, b([["Better by 20% or more", ok("Likely asthma")], ["Less than 20%", s("Likely COPD: book spirometry")]]), a, s("Secondary care chooses the long-term inhaler"), a, d("Peak flow zone at follow-up?"), a, b([["Green", ok("Same inhalers; lower the dose if possible")], ["Yellow", s("Ask the doctor in secondary care")], ["Red", e("Nebulise, refer to a tertiary hospital")]])])}
<p>${P(1)}</p>` },
{ id: "pefr", title: "Peak flow: do it right, count it right", html: `${O(["Stand up. Set the pointer to zero.", "Breathe in as deep as possible. Close the lips tightly round the mouthpiece.", "Blow out as <b>hard and fast</b> as you can: one short blast.", "Do it 3 times. Write down the <b>best</b> one."])}
<h3>Count the change</h3><p>(after − before) ÷ before × 100.</p>
${tbl(["Before", "After 15 minutes", "Sum", "Meaning"], [["200 L/min", "260 L/min", "60 ÷ 200 = <b>30%</b>", "Likely asthma"], ["200 L/min", "220 L/min", "20 ÷ 200 = <b>10%</b>", "Likely COPD, or asthma that is quiet or badly swollen today"]])}
<p>One normal test does not rule out asthma: test again when the patient is ill. Salbutamol taken just before also hides the change.</p>
<h3>The zones</h3><p>The protocol names the colours but prints no limits. These are the usual ones, from the patient’s <b>own best</b> peak flow.</p>
${tbl(["Zone", "Peak flow", "If the best is 400"], [["Green", "Over 80%", "Over 320"], ["Yellow", "50–80%", "200–320"], ["Red", "Under 50%", "Under 200"]])}` },
{ top: "protocol" },
{ id: "attack", title: "The attack: doses the protocol leaves out", html: `
<p>For adults, from our <a href="#/d/asthma-adult">asthma</a> and <a href="#/d/copd-adult">COPD</a> chapters. For a child use the <a href="#/d/asthma-child">asthma in children</a> chapter.</p>
${tbl(["", "Asthma attack", "COPD flare"], [["Oxygen", "To reach 93–95%", "To reach <b>88–92%</b>"], [D("salbutamol", "Salbutamol"), "4–10 puffs by spacer every 20 minutes in the first hour, or nebulised", "2.5–5 mg nebulised"], [D("ipratropium", "Ipratropium"), "Add if severe", "500 micrograms nebulised"], [D("prednisolone", "Prednisolone"), "40–50 mg by mouth once a day for 5–7 days, the first dose early", "40 mg once a day for <b>5 days</b>"], ["Antibiotic", "Not as a routine", "If sputum turns purulent: see the <a href=\"#/bt/nag\">antibiotic guideline</a>"]])}
<h3>A very bad sign</h3>${L(["<b>Silent chest:</b> no air is moving. This is worse than a loud wheeze.", "Drowsy, or too tired to breathe.", "Pulse over 120, breathing over 30, SpO₂ under 90%, peak flow half of best or less: severe asthma."])}` },
{ id: "smoke", title: "Smoke in the house", html: `<p>COPD is not only a smoker’s disease. Years of cooking or heating with wood in a closed room can cause it, also in women who never smoked.</p>${L(["Ask everyone: “What do you cook and heat with? Is there a chimney?”", "Cook with electricity or gas when possible. Mend the chimney of the bukhari.", "Open a window while the fire burns. Keep children out of the smoke.", "Incense: short, and in an aired room.", "Tobacco: use the <a href=\"#/bt/tobacco\">stopping tobacco</a> guideline."])}` },
{ id: "inhaler", title: "Before you change the treatment", html: `<p>Not controlled? Check these four first.</p>${O(["<b>Is it used?</b> Ask kindly how many days were missed.", "<b>Is it used right?</b> Watch one puff. See <a href=\"#/d/inhaler-devices\">inhalers</a>.", "<b>Is there still smoke,</b> dust, or a trigger at work?", "<b>Is it the right disease?</b> TB, heart failure, bronchiectasis and cancer also cough and wheeze."])}<p>Lowering the dose in the green zone: only after about 3 months of good control, one step at a time. In asthma, <b>do not stop the steroid inhaler fully</b>.</p>` },
{ id: "patient", title: "What to tell the patient", html: L(["The steroid inhaler prevents. The blue inhaler only helps for a few hours.", "Rinse your mouth after the steroid inhaler.", "Blue inhaler more than 2 times a week: come back. The asthma is not under control.", "Smoke makes every inhaler weaker: tobacco, bukhari, incense.", "Take the flu vaccine every year.", "Cannot finish a sentence, blue lips, or the blue inhaler does not help: hospital <b>at once</b>."]) },
{ id: "compare", title: "Bhutan compared with GINA and GOLD", html: `<p>GINA is the world guide for asthma, GOLD for COPD.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Peak flow goes from 250 to 310 after salbutamol. What is likely?", "60 ÷ 250 = 24%. That is 20% or more: likely asthma.")}
${qa("Student", "Why TB first?", "A cough of more than 2 weeks may be TB, and it spreads in the family. Asthma or COPD and TB can also be there together.")}
${qa("Intern", "An asthma patient has no wheeze now, but is drowsy. Better?", "No. A silent chest and drowsiness mean that very little air moves. Oxygen, salbutamol, ipratropium, steroid, and call for help to support breathing.")}
${qa("Intern", "Which oxygen target in COPD?", "88–92%. More can raise carbon dioxide and make the patient drowsy.")}
${qa("Doctor", "Can peak flow prove COPD?", "No. It needs spirometry: FEV₁/FVC under 0.70 after a bronchodilator. The protocol sends patients in the red zone for it; ask for it earlier when COPD is likely.")}
${qa("Doctor", "A patient uses salbutamol every day and nothing else. What now?", "Not controlled. In asthma start an inhaler that contains a steroid, check the technique, and look for smoke and other triggers.")}
${qa("Case", "A woman of 58, never smoked, has coughed for years and gets breathless uphill. She cooks on wood. Peak flow 180, after salbutamol 195. What do you do?", O(["Test for TB.", "15 ÷ 180 = 8%: likely COPD, from indoor smoke.", "Spirometry to prove it.", "Secondary care chooses a long-acting inhaler.", "Chimney, window, another way to cook. Flu and pneumococcal vaccine."]))}
` },
refs("crd", ["gina", "gold26"])
]});
})();
