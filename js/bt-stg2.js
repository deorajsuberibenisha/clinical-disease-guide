/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 2 (Heart and circulation), pages 48 to 57. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "mi", pg: "50–51", pdf: 73, t: "Heart attack and angina (ischaemic heart disease)",
  one: ["Tight central chest pain on effort or emotion, relieved by rest, is angina. **If it does not settle, treat as a heart attack:** ECG, **aspirin 300 mg**, a high-dose statin, and refer."],
  b: [
    ["s", "Recognise it", ["Central chest “discomfort”, tight, squeezing or choking", "May spread to jaw, neck or arm; nausea, vomiting, sweating", "Clenched fist held over the chest (Levine’s sign)", "Fast pulse, sweating, low pressure"]],
    ["s", "Who is at risk", ["Smoking, high blood pressure, high cholesterol, diabetes, obesity"]],
    ["do", "What to do", ["ECG. Heart markers if possible.", "Complete bed rest, oxygen, IV line.", "Aspirin and statin now.", "Morphine and metoclopramide if needed.", "**Refer.**", "Also: blood count, glucose, lipids, liver and kidney tests."]],
    ["dose", "Drugs (adult)", [
      ["Aspirin", [["Dose", "300 mg by mouth, once now"]]],
      ["Statin", [["Dose", "40 to 80 mg by mouth, once now"]], "The guideline does not name the statin."],
      ["Morphine", [["Dose", "5 to 10 mg IV, if needed"]]],
      ["Metoclopramide", [["Dose", "10 mg IV, if needed"]]]]]],
  cmp: [
    ["Aspirin", "300 mg", "Europe 150 to 300 mg; America 162 to 325 mg", "300 mg chewed fits both", "same", ["esc23", "acc25"]],
    ["Oxygen", "For everyone", "Only if SpO₂ is under 90%, or in heart failure or shock. It does not lower deaths when oxygen is normal", "Measure SpO₂ first", "diff", ["esc23", "acc25"]],
    ["Opening the artery", "Not described; “refer”", "ST elevation within 12 hours: stent if possible within 120 minutes, otherwise a clot-dissolving drug", "**Call the referral hospital as soon as you see ST elevation.** Ask about tenecteplase before transfer", "adds", ["esc23", "acc25"]],
    ["Second antiplatelet drug", "Not mentioned", "A second drug with aspirin; clopidogrel when a clot-dissolving drug is used", "Agree this with the referral hospital", "adds", ["esc23", "acc25"]]],
  flag: ["“IV fluids” is listed for everyone. Fluid can harm a patient with wet lungs: listen to the chest first."],
  rel: [["acs-adult", "Heart attack and unstable angina"]] },

{ id: "hf", pg: "51–53", pdf: 74, t: "Heart failure",
  one: ["Breathless, worse lying flat, swollen legs, raised neck veins, wet lung bases. **Sit up, oxygen if low, furosemide 40 mg IV**, and refer."],
  b: [
    ["s", "Recognise it", ["Tired, breathless, cannot lie flat, leg swelling", "Fast pulse, raised neck veins, crackles at the lung bases", "Large liver, fluid in the belly"]],
    ["do", "What to do", ["Sit the patient up.", "High-flow oxygen if breathless **and** SpO₂ is low.", "Furosemide 40 mg IV now, then 40 mg a day.", "Beta blocker such as metoprolol or bisoprolol.", "Blood count, chest X-ray, ECG, echo, kidney, liver, lipids, glucose.", "Refer."]]],
  cmp: [
    ["Furosemide in the acute stage", "40 mg IV", "40 mg IV; more (1 to 2.5 times the oral dose) if already on it", "Check the urine after the first dose, and give more if little comes", "same", ["eschf21"]],
    ["When to start a beta blocker", "Listed with the first treatment", "Only when the lungs are **dry** and the patient is stable, at a low dose", "**Do not start it in a wet, breathless patient**", "diff", ["eschf21", "ahahf22"]],
    ["Long-term drugs for a weak heart", "Diuretic and beta blocker", "Four groups: ACE inhibitor or ARNI, beta blocker, spironolactone type, SGLT2 inhibitor", "Ask the specialist for all four", "adds", ["eschf23", "ahahf22"]]],
  flag: ["No doses are given for metoprolol or bisoprolol, and there is no advice on low blood pressure with heart failure."],
  rel: [["hf-adult", "Heart failure"], ["acute-heart-failure", "Acute heart failure"]] },

{ id: "bp", pg: "53–55", pdf: 76, t: "High blood pressure (guideline text)",
  one: ["Above 140/90 again and again is high blood pressure. **Bhutan has two documents that start with different drugs.** The STG itself sends you to the newer flowchart for treatment."],
  b: [
    ["s", "Confirm and look for damage", ["Measure in both arms, on more than one day", "Blood count, glucose, lipids, kidney and liver tests, urine", "ECG and eye examination", "Any organ damage: refer"]],
    ["tb", "Grades in the STG (mmHg)", ["Grade", "Upper", "Lower"], [["Normal", "Under 130", "Under 85"], ["Borderline (prehypertension)", "130–139", "85–89"], ["Stage 1", "140–159", "90–99"], ["Stage 2", "Over 160", "Over 100"], ["Stage 3", "Over 180", "Over 120"]]],
    ["tb", "Which first drug?", ["Step", "STG 2024", "Protocol v3.5 (January 2025)"], [
      ["First", "Losartan **or** enalapril", "**Hydrochlorothiazide 25 mg** once a day"],
      ["Second", "Add a calcium channel blocker, such as nifedipine", "Add losartan 25 mg once a day"],
      ["Third", "Add hydrochlorothiazide", "Ask the higher centre"]]],
    ["p", "Which one to follow", "The STG says “for detailed treatment see the SCCI protocol (flow chart)”, and the flowchart is newer. Use the **Hypertension protocol v3.5** page here."],
    ["s", "Advice for every patient", ["Take the medicine and come for checks", "Lose weight if heavy, less salt, exercise", "Avoid heavy alcohol, stop smoking"]]],
  cmp: [
    ["First drug", "Losartan or enalapril (STG)", "WHO: a thiazide, an ACE inhibitor or ARB, or a long-acting calcium blocker. All are acceptable", "Both Bhutan choices are sound. Never combine an ACE inhibitor with an ARB", "same", ["whohtn21"]],
    ["One drug or two", "One, then add", "Europe: two low-dose drugs in one tablet from the start for most", "Think of two drugs early if the pressure is 20/10 or more above target", "diff", ["eschtn24", "ish20"]]],
  flag: [
    "The grading table leaves a gap: “above 160” is moderate and “above 180” severe, both open-ended. Exactly 160 and 180 fall in no row.",
    "It says **nifedipine** without saying long-acting. Quick-release nifedipine can drop the pressure too fast."],
  rel: [["htn-adult", "High blood pressure"], ["hypertensive-emergency", "Hypertensive emergency"], ["resistant-hypertension", "Resistant hypertension"]] },

{ id: "rhf", pg: "55–57", pdf: 78, t: "Acute rheumatic fever",
  one: ["Joint pain that moves from joint to joint, fever, or a new murmur, **2 to 4 weeks after a sore throat**. Give penicillin now, aspirin for the joints, and refer. **Monthly penicillin protects the heart for years.**"],
  b: [
    ["tb", "Jones criteria", ["Major", "Minor"], [
      ["Arthritis of several joints", "Fever"], ["Carditis (heart)", "Joint pain"], ["Sydenham’s chorea", "Raised ESR or CRP"], ["Erythema marginatum (ring rash)", "First degree AV block"], ["Lumps under the skin", ""]]],
    ["p", "Diagnosis", "**2 major, or 1 major and 2 minor, plus** proof of a recent streptococcal infection: recent scarlet fever, raised ASO titre, or positive throat culture."],
    ["do", "What to do", ["Blood count, ESR or CRP, throat swab, ASO titre, ECG, chest X-ray, echo.", "Bed rest.", "Penicillin now.", "Aspirin for the joints.", "Refer.", "Start long-term prevention."]],
    ["dose", "Drugs", [
      ["Penicillin, first treatment", [["Injection", "benzathine penicillin 24 lakh units IM, once"], ["Or by mouth", "penicillin V 250 mg every 6 hours for 10 days"]]],
      ["Aspirin", [["Dose", "60 mg/kg a day, in divided doses"]]],
      ["Penicillin, prevention", [["Under 30 kg", "benzathine penicillin 6 lakh units IM, every month"], ["30 kg or more", "12 lakh units IM, every month"], ["Or by mouth", "penicillin V 250 mg every 12 hours"]]]]],
    ["tb", "How long to prevent", ["Patient", "Until"], [
      ["No heart involvement", "18 years of age, **and** at least 5 years after the last attack"],
      ["Heart was involved", "25 years of age or 10 years after the last attack, whichever is **longer**"],
      ["Lasting valve disease", "At least 40 years of age, perhaps for life"],
      ["Artificial valve", "For life"]]],
    ["p", "Every year", "ECG, echo, ASO titre, blood count and ESR."]],
  cmp: [
    ["How often to inject", "Every month", "Every 3 to 4 weeks; every 3 weeks protects better where the disease is common", "Go to every 3 weeks after a breakthrough attack. Bhutan’s own medicines formulary already says 3-weekly", "diff", ["msdarf"]],
    ["No heart involvement: until", "18 years of age", "5 years or **21** years of age, whichever is longer", "Consider going on to 21", "diff", ["msdarf"]],
    ["Heart involved: until", "25 years of age or 10 years, the longer", "10 years or 21 years of age without lasting damage; to 40 or for life with damage", "Bhutan is a little more careful. Follow it", "same", ["msdarf"]],
    ["Aspirin", "60 mg/kg a day", "15 to 25 mg/kg 4 times a day, or naproxen 7.5 to 10 mg/kg twice a day. WHO: no proof that it protects the heart", "Use it for pain and fever only", "same", ["msdarf", "whorf24"]],
    ["Jones criteria where the disease is common", "One set for all", "2015 revision: in moderate and high-risk groups, one-joint arthritis or joint pain can count as major, and **echo** can show silent carditis", "In a suspicious case ask for an echo even without a murmur", "adds", ["jones15"]],
    ["Skin infection as a cause", "Listed as a cause", "The MSD Manual says only throat infection leads to rheumatic fever", "Treat both infections, but ask about the throat", "diff", ["msdarf"]]],
  flag: [
    "**The first injection of 24 lakh units has no weight limit**, although prevention uses 6 lakh under 30 kg. Check the dose before you inject a small child.",
    "Benzathine penicillin is for **deep IM injection only**, never IV.",
    "The sentence for lasting valve disease is garbled in the original (“may be better than life time”). We read it as “perhaps for life”."],
  rel: [["rhd-child", "Rheumatic fever and heart disease, children"], ["rhd-adult", "Rheumatic heart disease, adults"]] }
];
topics.unshift({ id: "exam", pg: "48–49", pdf: 71, t: "Questions and examination of the heart",
  one: ["Ask six things: **chest pain, breathlessness, palpitation, tiredness, dizziness or fainting, swollen feet**. Then look, feel, tap and listen in that order."],
  b: [
    ["s", "Diseases of this chapter’s list", ["High pressure, high fats, angina, heart attack, coronary disease, chronic heart failure", "Mitral and aortic stenosis, rheumatic fever, atrial fibrillation, clot in a deep vein, pulmonary hypertension", "The book treats four of them in detail: coronary disease, heart failure, high pressure, rheumatic fever"]],
    ["s", "Whole body", ["Pale, blue, swollen feet, clubbed fingers, neck veins up", "Pulse fast or slow, murmur, wet lungs, big spleen"]],
    ["do", "The heart", ["**Look:** shape of the chest, scar, apex beat, pulsations.", "**Feel:** apex beat, usually 5th or 6th space in the mid-collarbone line; thrills with the palm at the base of the fingers.", "**Tap:** dullness left; on the right in dextrocardia.", "**Listen:** mitral, left 5th space in the mid-collarbone line; tricuspid, left 4th space beside the breastbone; pulmonary, left 2nd space; aortic, right 2nd space."]]],
  cmp: [
    ["Apex beat", "5th or 6th space", "**5th space**, mid-collarbone line; lower or further out = enlarged heart", "In the 6th space, look for a large heart", "diff", []],
    ["Where to listen", "Four areas", "Aortic: 2nd right space. Pulmonary: 2nd left. Tricuspid: lower left edge of the breastbone. Mitral: apex. **Left side for mitral stenosis; sitting forward, breathed out, for aortic leak**", "Feel the neck pulse at the same time: with it = systole", "adds", []],
    ["Fainting", "Listed", "On effort, lying, with palpitations, or a sudden death in the family: **ECG and refer today**", "", "adds", []]],
  flag: ["Clot in a deep vein, atrial fibrillation, valve stenosis and pulmonary hypertension are listed but **not treated** in the book. Use the linked chapters."],
  rel: [["vte-adult", "Clot in a deep vein or the lung"], ["af-adult", "Atrial fibrillation"], ["valvular-heart-disease", "Valve disease"], ["heart-murmur-adult", "Heart murmur"]] });
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg2", title: "Heart and circulation: STG 2024, chapter 2", pdf: "pdf/bt/stg.pdf", topics, old: { "2-1": "mi", "2-2": "hf", "2-3": "bp", "2-4": "rhf" },
subtitle: "Heart attack, heart failure, high blood pressure and rheumatic fever, compared with European, American and WHO guidance",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["acs-adult", "hf-adult", "htn-adult", "rhd-adult", "rhd-child"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Chest pain over 15 minutes</h4><p>ECG within 10 minutes, aspirin 300 mg.</p></div>
<div><h4>ST elevation</h4><p>Call at once: open the artery.</p></div>
<div><h4>Breathless, wet lungs</h4><p>Sit up, furosemide 40 mg IV, oxygen if low.</p></div>
<div><h4>Lungs still wet</h4><p>No new beta blocker.</p></div>
<div><h4>Pressure over 140/90 again and again</h4><p>Protocol v3.5: hydrochlorothiazide first.</p></div>
<div><h4>Pain jumps from joint to joint, child</h4><p>Rheumatic fever: penicillin, echo.</p></div>
<div><h4>After rheumatic fever</h4><p>Penicillin every 3 to 4 weeks for years.</p></div>
<div><h4>Fainting on effort</h4><p>ECG, refer today.</p></div>
</div>
${chart("Chest pain or breathlessness", [e("Oxygen if under 90%, line, ECG within 10 minutes, pressure in both arms"), a, d("What fits?"), a, b([
 ["Tight, arm or jaw, sweat", e("Heart attack: aspirin 300 mg")],
 ["Tearing, back, pressure differs", e("Torn aorta: NO aspirin or clot-dissolver, CT")],
 ["Worse on breathing, one leg thick", e("Clot in the lung")],
 ["Crackles, neck veins, legs", e("Heart failure: sit up, furosemide")],
 ["Quiet side", e("Air in the chest")],
 ["Fever, cough", s("Pneumonia")],
 ["Better on leaning forward", s("Pericarditis")]])])}` },
top("exam"),
top("mi", chart("Heart attack", [e("Aspirin 300 mg chewed, ECG, monitor, defibrillator near"), a, d("ST elevation or new block with typical pain?"), a, b([
 ["Yes", d("Stent possible within 120 minutes?"), b([["Possible", e("Transfer now")], ["Not possible", e("No bleeding danger: clot-dissolver within 10 minutes, clopidogrel, enoxaparin; then transfer")]])],
 ["No", s("Troponin now and after 1 to 3 hours, ECG again with pain"), a, d("Troponin up, pain, shock, rhythm?"), b([["Yes", e("Refer: catheter within 24 hours, at once with shock")], ["No", s("Another cause; angina: test later")]])]]), a, s("Statin high dose. Nitrate only with pressure over 90 and no sildenafil"), a, s("Afterwards: aspirin + second medicine, statin, beta blocker, ACE inhibitor, stop smoking")]), drugs(["aspirin", "aspirin"], ["atorvastatin", "atorvastatin"], ["clopidogrel", "clopidogrel"], ["tenecteplase", "tenecteplase"], ["morphine", "morphine"], ["metoclopramide", "metoclopramide"]) + calc("heart", "Calculator: HEART score") + calc("grace", "Calculator: GRACE")),
top("hf", chart("Heart failure, acute", [d("Systolic pressure?"), a, b([
 ["Over 110", s("Sit up, furosemide 40 mg IV, nitrate, mask ventilation when working hard")],
 ["90 to 110", s("Furosemide, small steps")],
 ["Under 90, cold", e("Cardiogenic shock: ECG, echo, noradrenaline or dobutamine, transfer")]]), a, d("Why now?"), a, s("Heart attack, rhythm, very high pressure, infection, medicines not taken, salt, NSAID, anaemia, pregnancy, valve"), a, d("Urine at least 100 to 150 mL an hour in the first 6 hours?"), a, b([["Enough", s("Go on, weigh daily, potassium")], ["Too little", s("Double the dose")]]), a, ok("Dry and stable: start the four medicines one by one, low")]), drugs(["furosemide", "furosemide"], ["bisoprolol", "bisoprolol"], ["metoprolol", "metoprolol"], ["enalapril", "enalapril"]) + calc("ahfcalc", "Tool: acute heart failure")),
top("bp", "", `<p><a class="btn primary" href="#/bt/htn">Open the full chapter: Hypertension protocol v3.5</a></p>` + drugs(["hydrochlorothiazide", "hydrochlorothiazide"], ["losartan", "losartan"], ["enalapril", "enalapril"], ["nifedipine", "nifedipine"]) + calc("bpclass", "Calculator: blood pressure class")),
top("rhf", chart("Rheumatic fever?", [d("Moving joint pain, new murmur, jerky movements, ring rash or lumps under the skin, 2 to 4 weeks after a sore throat?"), a, s("ESR or CRP, ECG, ASO titre, throat swab, echo"), a, d("Proof of streptococcus, and 2 major or 1 major + 2 minor?"), a, b([
 ["Yes", e("Penicillin now, aspirin for joints, refer"), a, d("Heart ill?"), b([["No", s("Penicillin to 18 (others say 21) and at least 5 years")], ["Yes", s("To 25, or 10 years, the longer")], ["Lasting valve disease", e("At least to 40, perhaps for life")]])],
 ["Not quite", d("Jerky movements alone, or silent carditis on echo?"), b([["Yes", s("Can be enough: refer")], ["No", s("Septic joint? Malaria? Leukaemia? Lupus?")]])]]), a, s("Register, next date in the hand, teeth, contraception advice")]), drugs(["benzylpenicillin", "penicillin"], ["aspirin", "aspirin"]) + calc("rhdprophylaxis", "Calculator: how long to give penicillin")),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Each card names its source. Cards without a source rest on general teaching.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "The Jones criteria, major?", "Joints, heart, chorea, ring rash, lumps under the skin.")}
${qa("Student", "Minor criteria?", "Fever, joint pain, high ESR or CRP, long PR (first degree block).")}
${qa("Student", "Angina or heart attack?", "Angina goes within minutes with rest. Longer than 15 to 20 minutes or at rest: treat as a heart attack.")}
${qa("Student", "What does a displaced apex beat mean?", "A large left ventricle, or the heart pushed over by lung or fluid.")}
${qa("Intern", "Heart attack, saturation 97%. Oxygen?", "No benefit. From under 90%.")}
${qa("Intern", "Wet lungs, pulse 120. Beta blocker?", "Not now. When dry and stable, low dose.")}
${qa("Intern", "Normal first ECG, typical pain?", "Again every 15 to 30 minutes, right and back leads, troponin twice.")}
${qa("Intern", "Losartan and enalapril together?", "Never: potassium, kidneys.")}
${qa("Doctor", "The STG says losartan first, the protocol hydrochlorothiazide. Which?", "The protocol v3.5: newer, and the STG itself points to it. In diabetes with protein in the urine, pregnancy or gout choose otherwise.")}
${qa("Doctor", "Child of 22 kg, rheumatic fever. The book gives 24 lakh units for the first dose?", "Without a weight limit: check. Usual under 27 to 30 kg: 6 lakh units IM once.")}
${qa("Doctor", "Woman with mitral stenosis, pregnant, breathless at week 28?", "The heart fails now: slow the pulse with a beta blocker, furosemide, specialist today; go on with penicillin.")}
${qa("Case", "Man of 54, 70 minutes of chest pain, ST up in V1 to V4, 5 hours by road to a stent.", O(["Aspirin 300 mg, clopidogrel 300 mg (75 mg over 75 years).", "Bleeding, stroke, operation, pressure over 180/110?", "None: tenecteplase by weight within 10 minutes, enoxaparin.", "Monitor, defibrillator, morphine in small steps.", "ECG after 60 to 90 minutes: ST down by half?", "Transfer to a catheter centre in every case."]))}
${qa("Case", "Woman of 70, cannot lie flat, 172/98, crackles to the middle, saturation 86%.", O(["Sit up, oxygen, mask ventilation if she works hard.", "Furosemide 40 mg IV; nitrate.", "ECG and troponin: silent heart attack?", "Catheter or bag: urine each hour.", "Not enough: double the dose.", "Dry: ACE inhibitor, beta blocker, spironolactone, SGLT2 inhibitor."]))}
${qa("Case", "Girl of 11, knee last week, ankle today, 38.4 °C, new murmur, sore throat 3 weeks ago.", O(["Joints and heart: 2 major; proof of streptococcus by ASO.", "ECG (long PR), CRP, echo.", "Penicillin now, dose by weight.", "Aspirin after the diagnosis is firm.", "Bed rest, refer.", "Penicillin every 3 to 4 weeks for at least 10 years: register, date, family."]))}` },
refs("stg2", ["esc23", "acc25", "eschf21", "ahahf22", "eschf23", "whohtn21", "eschtn24", "ish20", "msdarf", "whorf24", "jones15"])
]});

})();
