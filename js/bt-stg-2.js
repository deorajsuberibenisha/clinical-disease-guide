/* Bhutan guidelines: Standard Treatment Guidelines 2024, chapter 2 (Cardiovascular system). Our own summary; format in js/bt.js */
CDG_BT.add("stg", [
{ id: "2-1", ch: 2, n: "2.1", pg: "50–51", pdf: 73, t: "Heart attack and angina (ischaemic heart disease)",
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

{ id: "2-2", ch: 2, n: "2.2", pg: "51–53", pdf: 74, t: "Heart failure",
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

{ id: "2-3", ch: 2, n: "2.3", pg: "53–55", pdf: 76, t: "High blood pressure (guideline text)",
  one: ["Above 140/90 again and again is high blood pressure. **Bhutan has two documents that start with different drugs.** The STG itself sends you to the newer flowchart for treatment."],
  b: [
    ["s", "Confirm and look for damage", ["Measure in both arms, on more than one day", "Blood count, glucose, lipids, kidney and liver tests, urine", "ECG and eye examination", "Any organ damage: refer"]],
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

{ id: "2-4", ch: 2, n: "2.4", pg: "55–57", pdf: 78, t: "Acute rheumatic fever",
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
]);
