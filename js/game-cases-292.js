/* Clinical Quest cases, set 292 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — medication safety.
   A prescribing cascade in a confused 80-year-old and a hospital that never reports ADRs (stop the cause, record on
   card and notes, report to BFDA), a warfarin clinic where metronidazole is started without an INR (hold doses, oral
   vitamin K for INR >8, PCC or FFP 15 mL/kg for major bleeding, no full reversal of a valve without bleeding), older
   patients dosed by 'normal' creatinine (Cockcroft–Gault, triple whammy, paracetamol 2–3 g in liver disease), local
   anaesthetic toxicity (mg/kg to mL before injecting, 20% lipid 1.5 mL/kg then 15 mL/kg/h, long CPR) and children
   with rheumatic heart disease denied benzathine by wrong penicillin labels (PEN-FAST, oral challenge, never after
   SJS). Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. ADR cascade ===================== */
  add({
    id: "hod-adr-cascade-amitriptyline-haloperidol-bfda", chapter: "adverse-drug-reactions", chapterTitle: "Adverse drug reactions",
    title: "Confused, so they added haloperidol", teaser: "An 80-year-old man was started on amitriptyline for back pain. Five days later he became confused and fell, so haloperidol was added for agitation, and he is now stiff and drowsy. The pharmacy tells you the hospital has sent no ADR reports to the regulator in two years.", specialty: "Medicine / Pharmacy / Leadership", hue: 100, level: 3, diff: 5, band: 7,
    badge: "Stop the Cascade", diagnosis: "Prescribing cascade (amitriptyline ADR treated with haloperidol) in an older adult",
    patient: "Man, 80 (and a hospital with no pharmacovigilance)", setting: "District hospital medical ward",
    vitals: { Confusion: "new", Falls: "1", "New drugs": "amitriptyline, then haloperidol", "ADR reports": "0 in 2 years" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each added drug causes more harm; without reporting, the same reaction keeps happening." },
    objectives: [
      { t: "Recognise the ADR", stages: [3] },
      { t: "Treat the patient", stages: [4, 5] },
      { t: "Build the system", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "cascade", t: "Treating an adverse reaction with another drug." },
      { id: "norecord", t: "Not recording or reporting the reaction." }
    ],
    intro: "<p><b>New confusion after amitriptyline, treated with haloperidol</b>, in a hospital that never reports ADRs.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug timeline", a: "<b>Amitriptyline started 5 days before the confusion; haloperidol added yesterday; nothing else new.</b>", k: "key", min: 1, why: "A new symptom soon after a new drug suggests an ADR.", sec: "manage" },
        { t: "Ask the pharmacy about reporting", a: "<b>No ADR reports to the Bhutan Food and Drug Authority in 2 years; no reporting form on the wards.</b>", k: "key", min: 1, why: "Without reports, there is no signal detection.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mental state, tone, bladder, pupils", a: "<b>Drowsy and confused; rigid limbs; palpable bladder; dilated pupils.</b>", k: "key", min: 1, why: "Anticholinergic signs and new rigidity fit drug effects.", sec: "populations" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, sodium, creatinine, urine", tier: 2, tat: 60, a: "<b>Normal glucose and sodium; creatinine stable; urine clear.</b>", k: "key", why: "Exclude other causes of confusion before blaming the drug.", sec: "populations" }
      ] },
      { type: "choose", tag: "ADR", q: "What happened?", sec: "glance",
        teach: "In older adults ADRs present as confusion, falls and poor appetite. Most ADRs are type A — predictable and dose-related; type B (allergy, SJS) are unpredictable. Older adults have higher incidence and severity.",
        options: [
          { t: "A type A adverse reaction to amitriptyline, then a prescribing cascade with haloperidol", ok: true, why: "Confusion and falls after a new anticholinergic drug are a classic ADR in older adults.", ref: "Merck; adverse-drug-reactions chapter" },
          { t: "Dementia that started this week", ok: false, harm: 10, why: "Sudden confusion after a new drug points to an ADR, not new dementia." },
          { t: "A type B allergy", ok: false, harm: 10, why: "This is dose-related and predictable, not an allergic reaction." },
          { t: "He needs more haloperidol", ok: false, harm: 20, pit: "cascade", why: "Adding drugs to treat an ADR worsens harm." }
        ] },
      { type: "choose", tag: "Treat", q: "What do you do for him?", sec: "manage",
        teach: "Stop or reduce the suspect drug. A prescribing cascade (treating an ADR with another drug) causes more ADRs — stop the cause.",
        options: [
          { t: "Stop amitriptyline and haloperidol, catheterise for retention, and treat back pain another way", ok: true, why: "Stopping the cause reverses the reaction; the cascade drug goes too.", ref: "Merck; adverse-drug-reactions chapter" },
          { t: "Add procyclidine for the stiffness", ok: false, harm: 15, pit: "cascade", why: "That adds a third drug to treat the second's side effect." },
          { t: "Keep both drugs and sedate with diazepam", ok: false, harm: 20, pit: "cascade", why: "More sedatives worsen confusion and falls." },
          { t: "Double the amitriptyline for better pain control", ok: false, harm: 20, why: "This would worsen the dose-related reaction." }
        ] },
      { type: "choose", tag: "Record", q: "How do you record it?", sec: "manage",
        teach: "Write the drug and reaction in the notes, prescription and a patient-held card. Not recording leads to re-exposure.",
        options: [
          { t: "Record the drug and reaction in the notes, on the prescription chart and on a card he keeps", ok: true, why: "Clear records prevent re-exposure at other facilities.", ref: "adverse-drug-reactions chapter" },
          { t: "Tell him verbally only", ok: false, harm: 10, pit: "norecord", why: "Verbal warnings are forgotten; written records travel with him." },
          { t: "Record 'allergic to everything'", ok: false, harm: 10, why: "Vague labels deprive patients of useful drugs." },
          { t: "Nothing — he is better now", ok: false, harm: 15, pit: "norecord", why: "Without a record, someone will prescribe it again." }
        ] },
      { type: "choose", tag: "System", multi: true, q: "Pharmacovigilance system — select all.", sec: "pearls",
        teach: "Report suspected ADRs to the Bhutan Food and Drug Authority. Commonly implicated locally: co-trimoxazole, anti-TB drugs, antiepileptics, NSAIDs, allopurinol. Not reporting means no signal detection.",
        options: [
          { t: "ADR reporting forms on every ward with a named pharmacist sending reports to the BFDA", ok: true, why: "Easy reporting creates national safety signals.", ref: "adverse-drug-reactions chapter (Bhutan note)" },
          { t: "Teach staff that new confusion or falls in older adults may be an ADR", ok: true, why: "Older adults present ADRs atypically.", ref: "Merck" },
          { t: "Review high-risk drugs locally: co-trimoxazole, anti-TB drugs, antiepileptics, NSAIDs, allopurinol", ok: true, why: "These are the commonly implicated drugs locally.", ref: "adverse-drug-reactions chapter" },
          { t: "Report only fatal reactions", ok: false, harm: 15, pit: "norecord", why: "Non-fatal reactions are the main signals." }
        ] },
      { type: "choose", tag: "Severe", q: "A woman develops fever and a rash 3 weeks after starting carbamazepine. What is your hospital rule?", sec: "scenarios",
        teach: "Rash 3 weeks after carbamazepine with fever: DRESS or SJS — stop and admit.",
        options: [
          { t: "Stop carbamazepine and admit: suspect DRESS or SJS", ok: true, why: "Severe cutaneous reactions are emergencies.", ref: "adverse-drug-reactions chapter" },
          { t: "Continue carbamazepine and give an antihistamine", ok: false, harm: 25, pit: "cascade", why: "Continuing the drug risks SJS or DRESS progressing." },
          { t: "Increase the dose to control seizures", ok: false, harm: 20, why: "The suspect drug must be stopped." },
          { t: "Send her home with calamine", ok: false, harm: 20, why: "She needs admission and assessment." }
        ] }
    ],
    debrief: `<ul><li>ADRs cause <b>3–6% of admissions</b>; type A dose-related, type B allergic/SJS.</li>
      <li>Older adults: <b>confusion, falls, poor appetite</b> can be ADRs.</li>
      <li><b>Stop the cause</b> — don't add drugs (prescribing cascade).</li>
      <li>Record in notes, chart and patient card; <b>report to BFDA</b>; fever and rash weeks after carbamazepine = DRESS/SJS — stop, admit.</li></ul>`
  });

  /* ===================== 2. Warfarin clinic ===================== */
  add({
    id: "hod-warfarin-clinic-metronidazole-inr11-valve", chapter: "warfarin-inr-management", chapterTitle: "Warfarin and high INR",
    title: "INR 11 after a course of metronidazole", teaser: "A 45-year-old woman with a mechanical mitral valve on warfarin was given metronidazole for diarrhoea without an INR check. Her INR is now 11 with no bleeding. Last month another patient on warfarin came in with melaena and shock. You run the anticoagulation service.", specialty: "Cardiology / Haematology / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Check the INR First", diagnosis: "Supratherapeutic INR from a drug interaction; anticoagulation service gaps",
    patient: "Woman, 45, 60 kg, mechanical mitral valve (and the warfarin service)", setting: "Regional referral hospital",
    vitals: { INR: "11", Bleeding: "none", Valve: "mechanical mitral", Interaction: "metronidazole" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "A very high INR risks bleeding; over-reversal risks valve thrombosis." },
    objectives: [
      { t: "Manage the high INR safely", stages: [3, 4] },
      { t: "Major bleeding protocol", stages: [5] },
      { t: "Prevent interactions", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "overrev", t: "Full reversal of a mechanical valve without bleeding." },
      { id: "interact", t: "Starting interacting drugs without INR checks." }
    ],
    intro: "<p><b>INR 11 after metronidazole</b> in a woman with a mechanical valve, and a service with no interaction checks.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding symptoms, dose, new drugs", a: "<b>No bleeding, bruising, melaena or headache; warfarin 5 mg daily; metronidazole for 5 days.</b>", k: "key", min: 1, why: "Bleeding decides the urgency of reversal; metronidazole raises INR.", sec: "drugs" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding signs, valve sounds", a: "<b>No bruising; crisp mechanical valve clicks; BP 118/76.</b>", k: "key", min: 1, why: "Valve clicks are reassuring; no bleeding is seen.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Repeat INR and FBC", tier: 2, tat: 60, a: "<b>INR 11.2; Hb 12.8.</b>", k: "key", why: "Confirms the value and excludes occult blood loss.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "INR 11", q: "INR 11 without bleeding. What do you do?", sec: "scenarios",
        teach: "INR 5–9 without bleeding: hold 1–2 doses ± oral vitamin K 1–2.5 mg. INR over 8–9: oral vitamin K 1–5 mg; daily INR. Oral vitamin K works; SC is less effective.",
        options: [
          { t: "Hold warfarin, give oral vitamin K 1–5 mg (low end with her valve), and check INR daily", ok: true, why: "Oral vitamin K lowers a very high INR without over-reversing.", ref: "ACCP 2012; warfarin chapter" },
          { t: "IV vitamin K 10 mg and FFP now", ok: false, harm: 20, pit: "overrev", why: "Full reversal without bleeding risks valve thrombosis." },
          { t: "Continue warfarin at the same dose", ok: false, harm: 20, why: "An INR of 11 carries a high bleeding risk." },
          { t: "Subcutaneous vitamin K 1 mg", ok: false, harm: 10, why: "Oral vitamin K works; SC is less effective." }
        ] },
      { type: "choose", tag: "Valve", q: "Why the caution with her valve?", sec: "pearls",
        teach: "Full reversal for a mechanical valve without bleeding causes thrombosis — use low-dose oral vitamin K. Target INR 2–3 (valve higher).",
        options: [
          { t: "Full reversal could cause valve thrombosis; she needs her INR lowered, not erased", ok: true, why: "Mechanical valves clot quickly without anticoagulation.", ref: "warfarin chapter (pearls)" },
          { t: "Valves don't matter for warfarin", ok: false, harm: 15, why: "Mechanical valves need a higher target and careful reversal." },
          { t: "Stop warfarin permanently", ok: false, harm: 25, pit: "overrev", why: "She needs lifelong anticoagulation." },
          { t: "Swap to aspirin alone", ok: false, harm: 20, pit: "overrev", why: "Aspirin does not protect a mechanical valve." }
        ] },
      { type: "choose", tag: "Bleeding", q: "Write the major bleeding protocol (e.g. melaena, BP 80/50) for a 60 kg patient.", sec: "manage",
        teach: "Major bleed: 4-factor PCC 25–50 U/kg + vitamin K 5–10 mg IV; FFP 15 mL/kg if no PCC (PCC may not be stocked in Bhutan). 60 kg: FFP 900 mL.",
        options: [
          { t: "PCC 25–50 U/kg plus IV vitamin K 5–10 mg; if no PCC, FFP 15 mL/kg (900 mL for 60 kg)", ok: true, why: "Major bleeding needs rapid full reversal; FFP is the local fallback.", ref: "ACCP 2012; warfarin chapter (Bhutan note)" },
          { t: "Oral vitamin K 1 mg and wait", ok: false, harm: 25, why: "Too slow for a life-threatening bleed." },
          { t: "FFP 150 mL/kg", ok: false, harm: 25, why: "A tenfold overdose would cause fluid overload." },
          { t: "Hold warfarin only", ok: false, harm: 25, why: "Holding alone takes days; she is bleeding now." }
        ] },
      { type: "choose", tag: "Interactions", multi: true, q: "Interaction rules for the service — select all.", sec: "drugs",
        teach: "Metronidazole, co-trimoxazole and fluconazole raise INR; rifampicin and carbamazepine lower it. Starting metronidazole without an INR check causes bleeds. Steady greens in the diet.",
        options: [
          { t: "Check INR within days of starting metronidazole, co-trimoxazole or fluconazole", ok: true, why: "These three drugs raise the INR and can cause bleeding.", ref: "warfarin chapter" },
          { t: "Expect INR to fall with rifampicin or carbamazepine and monitor closely", ok: true, why: "These lower the INR and risk clots.", ref: "warfarin chapter" },
          { t: "A warfarin alert on the prescription and patient card", ok: true, why: "Alerts prompt prescribers elsewhere to check interactions.", ref: "warfarin chapter" },
          { t: "Tell patients to avoid all green vegetables", ok: false, harm: 10, why: "Advice is a steady intake of greens, not avoidance." }
        ] },
      { type: "choose", tag: "Service", q: "How do you organise the warfarin service?", sec: "glance",
        teach: "Warfarin is used mainly for RHD with AF or mechanical valves; INR available at JDWNRH and regional/district hospitals. Target 2–3 (valve higher). New drug → check INR.",
        options: [
          { t: "A warfarin register with target INRs, recall dates, an interaction checklist and a written reversal protocol", ok: true, why: "Registers and protocols prevent missed checks and unsafe reversal.", ref: "warfarin chapter" },
          { t: "Check INR only when patients feel unwell", ok: false, harm: 15, why: "Most high INRs cause no symptoms until bleeding." },
          { t: "Stop warfarin for all RHD patients", ok: false, harm: 25, why: "AF and mechanical valves need anticoagulation." },
          { t: "Leave reversal to individual judgement with no protocol", ok: false, harm: 10, why: "Protocols reduce both bleeding and over-reversal." }
        ] }
    ],
    debrief: `<ul><li>INR 5–9, no bleeding: <b>hold 1–2 doses</b> ± oral vitamin K 1–2.5 mg; INR >8–9: <b>oral vitamin K 1–5 mg</b>, daily INR.</li>
      <li>Major bleed: <b>PCC 25–50 U/kg + vitamin K 5–10 mg IV</b>; no PCC → <b>FFP 15 mL/kg</b>.</li>
      <li><b>No full reversal of a mechanical valve</b> without bleeding.</li>
      <li>Metronidazole, co-trimoxazole, fluconazole ↑ INR; rifampicin, carbamazepine ↓ — check INR when starting.</li></ul>`
  });

  /* ===================== 3. Renal/hepatic prescribing ===================== */
  add({
    id: "hod-crcl-normal-creatinine-82-45kg-gent", chapter: "prescribing-renal-hepatic", chapterTitle: "Prescribing in kidney and liver disease",
    title: "Her creatinine was 'normal'", teaser: "An 82-year-old 45 kg woman with a creatinine of 110 µmol/L — reported as 'normal' — was given full-dose gentamicin, gabapentin and diclofenac with her enalapril and furosemide. She is now drowsy with acute kidney injury. On the same ward, a man with cirrhosis was given diazepam for sleep and became encephalopathic.", specialty: "Medicine / Pharmacy / Leadership", hue: 40, level: 3, diff: 5, band: 7,
    badge: "Count the Clearance", diagnosis: "Drug harm from dosing by serum creatinine and unsafe drugs in liver disease",
    patient: "Woman, 82, 45 kg (and a man with cirrhosis)", setting: "District hospital medical ward",
    vitals: { Creatinine: "110 µmol/L ('normal')", CrCl: "not calculated", Drugs: "gentamicin, gabapentin, diclofenac, ACEi, diuretic", Cirrhosis: "diazepam given" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each day of unadjusted dosing worsens kidney injury, falls and encephalopathy." },
    objectives: [
      { t: "Estimate kidney function", stages: [3] },
      { t: "Fix the drugs", stages: [4, 5] },
      { t: "Liver disease rules and system", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "creat", t: "Trusting a 'normal' creatinine in an older person." },
      { id: "liver", t: "Sedatives or NSAIDs in liver disease." }
    ],
    intro: "<p><b>Full doses on a 'normal' creatinine</b> in an 82-year-old, and diazepam in cirrhosis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug chart and weight", a: "<b>Gentamicin full adult dose, gabapentin 300 mg three times daily, diclofenac, enalapril, furosemide; 45 kg.</b>", k: "key", min: 1, why: "Several renally cleared or nephrotoxic drugs together.", sec: "drugs" },
        { t: "The cirrhosis patient's sedative", a: "<b>Diazepam 10 mg at night for 3 nights.</b>", k: "key", min: 1, why: "Sedatives precipitate encephalopathy in cirrhosis.", sec: "pearls" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Her conscious level and fluid state", a: "<b>Drowsy, unsteady; dry mucosa.</b>", k: "key", min: 1, why: "Gabapentin accumulation and dehydration on diuretics fit.", sec: "pearls" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Repeat creatinine and gentamicin level", tier: 2, tat: 60, a: "<b>Creatinine 190 µmol/L; gentamicin trough high.</b>", k: "key", why: "AKI and high levels confirm accumulation.", sec: "drugs" }
      ] },
      { type: "choose", tag: "Clearance", q: "Was her kidney function really normal at a creatinine of 110?", sec: "scenarios",
        teach: "Estimate creatinine clearance (Cockcroft–Gault). 82-year-old woman, 45 kg, creatinine 110: (140 − 82) × 45 × 1.04 ÷ 110 = ~25 mL/min (1.04 for women, 1.23 for men) — adjust despite 'normal' creatinine. Trusting a 'normal' creatinine in the old (low muscle mass) is a mistake. Renal clearance at 80 is about half that at 30.",
        options: [
          { t: "No — her estimated creatinine clearance was about 25 mL/min; low muscle mass hides poor function", ok: true, why: "Cockcroft–Gault shows severe impairment that the creatinine number hides.", ref: "Cockcroft–Gault 1976; Merck" },
          { t: "Yes — creatinine 110 is in the normal range, so full doses were fine", ok: false, harm: 20, pit: "creat", why: "Older, small patients have low muscle mass, so creatinine underestimates impairment." },
          { t: "Kidney function doesn't change with age", ok: false, harm: 15, pit: "creat", why: "Renal clearance at 80 is about half that at 30." },
          { t: "Only urine output matters", ok: false, harm: 10, why: "Calculated clearance guides dosing." }
        ] },
      { type: "choose", tag: "Drugs", multi: true, q: "Changes for her — select all.", sec: "manage",
        teach: "Gentamicin: extend interval, use levels; stop or level-guided in AKI. Gabapentin: reduce in CKD (full dose causes falls and coma). Avoid nephrotoxic combinations (NSAID + ACE inhibitor + diuretic).",
        options: [
          { t: "Stop or level-guide gentamicin", ok: true, why: "Gentamicin accumulates in AKI and is nephrotoxic.", ref: "prescribing-renal-hepatic chapter" },
          { t: "Reduce gabapentin", ok: true, why: "Full-dose gabapentin in CKD causes drowsiness, falls and coma.", ref: "prescribing-renal-hepatic chapter" },
          { t: "Stop diclofenac and pause the ACE inhibitor and diuretic while she recovers", ok: true, why: "NSAID + ACE inhibitor + diuretic is a nephrotoxic combination.", ref: "prescribing-renal-hepatic chapter" },
          { t: "Add ibuprofen for her pain instead", ok: false, harm: 15, why: "Ibuprofen is also an NSAID." }
        ] },
      { type: "choose", tag: "Metformin", q: "Another patient on metformin has a CrCl of 35. What does the chapter advise?", sec: "drugs",
        teach: "Metformin: reduce at CrCl 30–45; stop below that. Recalculate when creatinine changes.",
        options: [
          { t: "Reduce the metformin dose (CrCl 30–45) and recalculate if creatinine changes", ok: true, why: "Metformin accumulates as clearance falls.", ref: "prescribing-renal-hepatic chapter" },
          { t: "Double metformin for better control", ok: false, harm: 20, why: "Higher doses risk lactic acidosis in reduced clearance." },
          { t: "Metformin needs no adjustment", ok: false, harm: 15, why: "Dose is adjusted by clearance." },
          { t: "Switch to nitrofurantoin", ok: false, harm: 10, why: "Unrelated drug; nitrofurantoin is avoided in reduced clearance anyway." }
        ] },
      { type: "choose", tag: "Liver", q: "Rules for prescribing in cirrhosis?", sec: "manage",
        teach: "Liver: paracetamol max 2–3 g/day; avoid sedatives; lactulose if encephalopathy risk; avoid NSAIDs. Cirrhosis with back pain: low-dose paracetamol, no NSAIDs.",
        options: [
          { t: "Avoid sedatives and NSAIDs; paracetamol up to 2–3 g/day; lactulose if encephalopathy risk", ok: true, why: "Sedatives cause encephalopathy; NSAIDs cause bleeding and kidney injury.", ref: "prescribing-renal-hepatic chapter" },
          { t: "Diazepam is safe for sleep in cirrhosis", ok: false, harm: 20, pit: "liver", why: "Sedatives precipitate encephalopathy." },
          { t: "Paracetamol is banned in liver disease", ok: false, harm: 10, why: "Low-dose paracetamol is the preferred analgesic." },
          { t: "Diclofenac for back pain in cirrhosis", ok: false, harm: 20, pit: "liver", why: "NSAIDs are avoided in cirrhosis." }
        ] },
      { type: "choose", tag: "System", q: "How do you stop this happening again?", sec: "glance",
        teach: "Estimate creatinine clearance; each drug library monograph lists renal/hepatic notes; recalculate when creatinine changes; gentamicin, metformin, NSAIDs and herbal medicines are common causes of harm.",
        options: [
          { t: "Weight on every chart, CrCl calculated on admission and when creatinine changes, and pharmacist review of high-risk drugs", ok: true, why: "Calculated clearance and review catch dosing errors early.", ref: "prescribing-renal-hepatic chapter" },
          { t: "Rely on the lab's 'normal' flag", ok: false, harm: 15, pit: "creat", why: "The flag is what misled the prescriber." },
          { t: "Ban gentamicin", ok: false, harm: 10, why: "Gentamicin is useful with correct dosing and levels." },
          { t: "Leave dosing to each doctor's memory", ok: false, harm: 10, why: "Systems beat memory for safety." }
        ] }
    ],
    debrief: `<ul><li><b>Calculate CrCl</b> (Cockcroft–Gault): 82 y, 45 kg, creatinine 110 → ~25 mL/min (woman: factor 1.04) despite a 'normal' value.</li>
      <li>Gentamicin: extend interval, levels; gabapentin reduce; metformin reduce at CrCl 30–45; nitrofurantoin avoid.</li>
      <li>Avoid <b>NSAID + ACEi + diuretic</b>.</li>
      <li>Liver: <b>no sedatives or NSAIDs</b>; paracetamol 2–3 g/day max; lactulose if encephalopathy risk.</li></ul>`
  });

  /* ===================== 4. LAST ===================== */
  add({
    id: "hod-last-lipid-pack-15kg-lignocaine-mL", chapter: "local-anaesthetic-toxicity", chapterTitle: "Local anaesthetic safe doses and toxicity (LAST)",
    title: "A seizure during suturing", teaser: "A 15 kg child having a large scalp laceration sutured in the emergency room had a seizure after 8 mL of 2% plain lignocaine. The team had no lipid emulsion and did not know where it was stored. As head of department you review the event.", specialty: "Emergency medicine / Anaesthesia / Leadership", hue: 270, level: 3, diff: 5, band: 7,
    badge: "Lipid on the Wall", diagnosis: "Local anaesthetic systemic toxicity from overdose in a child; no lipid rescue pack",
    patient: "Child, 15 kg (and an emergency department)", setting: "District hospital emergency department",
    vitals: { Weight: "15 kg", Given: "8 mL of 2% lignocaine (160 mg)", Event: "seizure", Lipid: "not found" }, start: 55, target: 42,
    decay: { grace: 37, every: 5, drop: 4, why: "Without dose calculation and a lipid pack, the next overdose could be fatal." },
    objectives: [
      { t: "Calculate safe doses", stages: [3, 4] },
      { t: "Treat LAST", stages: [5, 6] },
      { t: "Make it safe", stages: [7] }
    ],
    pitfalls: [
      { id: "mL", t: "Not converting mg/kg into mL before injecting." },
      { id: "rescue", t: "Wrong LAST treatment or stopping CPR early." }
    ],
    intro: "<p><b>A seizure after 8 mL of 2% lignocaine in a 15 kg child</b>; no lipid emulsion available.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Dose given and calculation", a: "<b>8 mL of 2% plain lignocaine = 160 mg; no dose was calculated beforehand; no aspiration before injecting.</b>", k: "key", min: 1, why: "Not converting mg/kg to mL and not aspirating are the classic causes.", sec: "pearls" },
        { t: "Symptoms before the seizure", a: "<b>Tingling lips and agitation 2 minutes before the seizure.</b>", k: "key", min: 1, why: "Perioral tingling and agitation are early warnings.", sec: "glance" }
      ] },
      { type: "exam", q: "Inspect the emergency department.", hint: "Each step takes about 1 minute.", items: [
        { t: "Find the lipid emulsion", a: "<b>Two bottles of 20% lipid in the pharmacy store, not in the ED; no protocol card.</b>", k: "key", min: 1, why: "Lipid must be at hand wherever blocks are done.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose and ECG after the event", tier: 2, tat: 30, a: "<b>Glucose normal; sinus tachycardia.</b>", k: "key", why: "Exclude other causes and watch for arrhythmia.", sec: "manage" }
      ] },
      { type: "choose", tag: "Max dose", q: "What was the maximum dose of plain 2% lignocaine for 15 kg?", sec: "scenarios",
        teach: "Lignocaine 3 mg/kg (7 mg/kg with adrenaline); bupivacaine 2 mg/kg. 15 kg child: max 45 mg = 2.25 mL of 2% plain (2% = 20 mg/mL) — dilute or use the adrenaline mix.",
        options: [
          { t: "45 mg = 2.25 mL of 2% plain lignocaine", ok: true, why: "3 mg/kg × 15 kg = 45 mg; 2% is 20 mg/mL, so 2.25 mL.", ref: "AAGBI; local-anaesthetic-toxicity chapter" },
          { t: "22.5 mL of 2% lignocaine", ok: false, harm: 25, pit: "mL", why: "That is a tenfold overdose." },
          { t: "8 mL is safe for any child", ok: false, harm: 25, pit: "mL", why: "8 mL was 160 mg, more than three times the maximum." },
          { t: "There is no maximum for local anaesthetic", ok: false, harm: 25, pit: "mL", why: "Every local anaesthetic has a weight-based maximum." }
        ] },
      { type: "choose", tag: "Bigger wound", q: "How could more volume have been used safely?", sec: "scenarios",
        teach: "Dilute, or use lignocaine with adrenaline (max 7 mg/kg). Use exact weight in children; lower limits in older, heart or liver disease; ideal or lean weight in obesity. Aspirate and inject slowly.",
        options: [
          { t: "Use lignocaine with adrenaline (max 7 mg/kg = 105 mg) or dilute, aspirating and injecting slowly", ok: true, why: "Adrenaline slows absorption, allowing a higher dose.", ref: "AAGBI; local-anaesthetic-toxicity chapter" },
          { t: "Use bupivacaine because it is stronger", ok: false, harm: 20, pit: "mL", why: "Bupivacaine (max 2 mg/kg) is the most cardiotoxic." },
          { t: "Inject quickly to finish sooner", ok: false, harm: 15, pit: "mL", why: "Rapid injection without aspiration risks IV injection." },
          { t: "Give the adrenaline mix into the fingertips and nose freely", ok: false, harm: 10, why: "Weight-based limits still apply; care is needed at end-arteries." }
        ] },
      { type: "choose", tag: "Treat", q: "What is the immediate LAST treatment?", sec: "manage",
        teach: "Stop injecting; call for help, arrest trolley and lipid pack; 100% oxygen, airway; IV access; seizures: small incremental benzodiazepine (midazolam 1–2 mg, diazepam 5 mg IV increments in adults); 20% lipid 1.5 mL/kg over 1 min then 15 mL/kg/h (max 12 mL/kg). 15 kg: 22.5 mL bolus, 225 mL/h, max 180 mL.",
        options: [
          { t: "Stop injecting, oxygen and airway, small benzodiazepine doses for seizures, and 20% lipid 1.5 mL/kg (22.5 mL) then 15 mL/kg/h", ok: true, why: "Lipid emulsion binds the anaesthetic and reverses toxicity.", ref: "AAGBI QRH 3-10" },
          { t: "Keep suturing and give more lignocaine to settle her", ok: false, harm: 25, pit: "rescue", why: "More local anaesthetic worsens toxicity." },
          { t: "20% lipid 225 mL as a bolus", ok: false, harm: 20, pit: "rescue", why: "That is a tenfold error; the bolus is 1.5 mL/kg." },
          { t: "Wait for the seizure to stop and send her home", ok: false, harm: 25, pit: "rescue", why: "Cardiac toxicity can follow seizures." }
        ] },
      { type: "choose", tag: "Arrest", q: "If she arrested, how long would you resuscitate?", sec: "manage",
        teach: "Arrest: continuous CPR + lipid; recovery may take more than 1 hour. Stopping CPR early is a mistake.",
        options: [
          { t: "Continue CPR with lipid for well over an hour if needed", ok: true, why: "Recovery from LAST arrest can take more than an hour.", ref: "AAGBI QRH 3-10" },
          { t: "Stop after 10 minutes", ok: false, harm: 25, pit: "rescue", why: "LAST arrests can recover with prolonged CPR." },
          { t: "No CPR — LAST is always fatal", ok: false, harm: 25, pit: "rescue", why: "LAST is treatable with lipid and prolonged CPR." },
          { t: "Give lipid only after CPR stops", ok: false, harm: 20, pit: "rescue", why: "Lipid is given during CPR." }
        ] },
      { type: "choose", tag: "System", multi: true, q: "Department actions — select all.", sec: "glance",
        teach: "Calculate the maximum dose in mL before injecting. NEML 2025 lists lignocaine 2% (plain and with adrenaline), bupivacaine 0.5% and lipid 20%. Every theatre, labour room and ED using blocks should keep a labelled lipid rescue pack.",
        options: [
          { t: "A labelled lipid rescue pack with a protocol card in the ED, theatre and labour room", ok: true, why: "Rescue must be within reach where blocks are done.", ref: "local-anaesthetic-toxicity chapter (Bhutan note)" },
          { t: "Write the maximum dose in mg and mL on the chart before any block", ok: true, why: "Converting to mL prevents overdose.", ref: "local-anaesthetic-toxicity chapter (pearls)" },
          { t: "Report the event and share learning without blame", ok: true, why: "Reporting and learning prevent repeats.", ref: "local-anaesthetic-toxicity chapter (after)" },
          { t: "Keep lipid locked in the pharmacy store", ok: false, harm: 15, pit: "rescue", why: "That is why it could not be found." }
        ] }
    ],
    debrief: `<ul><li>Max doses: <b>lignocaine 3 mg/kg, at most 200 mg (with adrenaline 7 mg/kg, at most 500 mg)</b>, bupivacaine 2 mg/kg, at most 150 mg; 2% = 20 mg/mL → 15 kg child: <b>45 mg = 2.25 mL</b>.</li>
      <li><b>Convert mg/kg to mL before injecting</b>; aspirate, inject slowly.</li>
      <li>LAST: stop, help, oxygen, benzodiazepine, <b>20% lipid 1.5 mL/kg then 15 mL/kg/h (max 12 mL/kg)</b>; CPR may need >1 h.</li>
      <li>Labelled lipid packs in ED, theatre and labour room.</li></ul>`
  });

  /* ===================== 5. Penicillin labels ===================== */
  add({
    id: "hod-penicillin-labels-rhd-benzathine-penfast", chapter: "penicillin-allergy", chapterTitle: "Penicillin allergy label",
    title: "Allergic to the only drug that protects them", teaser: "In your rheumatic heart disease clinic, 9 of 70 children are labelled 'penicillin allergic' and get no benzathine penicillin. Most labels came from vomiting or a vague rash years ago. A pregnant woman with syphilis is also labelled allergic. You lead a review.", specialty: "Paediatrics / Allergy / Leadership", hue: 140, level: 3, diff: 5, band: 7,
    badge: "Unlabel the Penicillin", diagnosis: "Inaccurate penicillin allergy labels depriving patients of essential treatment",
    patient: "An RHD clinic (and a pregnant woman with syphilis)", setting: "Regional referral hospital",
    vitals: { "RHD children": "70", Labelled: "9", "Benzathine withheld": "9", "Syphilis in pregnancy": "1 labelled" }, start: 55, target: 41,
    decay: { grace: 36, every: 5, drop: 4, why: "Children without prophylaxis risk recurrent rheumatic fever and worse valve damage." },
    objectives: [
      { t: "Take the history properly", stages: [3] },
      { t: "Assess risk and de-label", stages: [4, 5] },
      { t: "True allergy and special cases", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "accept", t: "Accepting a label without asking what happened." },
      { id: "rechal", t: "Rechallenging after a severe reaction." }
    ],
    intro: "<p><b>Children with rheumatic heart disease labelled penicillin allergic</b> and getting no prophylaxis.</p>",
    stages: [
      { type: "history", q: "Review the labels.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ask what happened for each label", a: "<b>5 vomited or had diarrhoea; 2 had a mild rash more than 5 years ago without treatment; 1 had hives needing an antihistamine 2 years ago; 1 had SJS after amoxicillin.</b>", k: "key", min: 1, why: "The details separate intolerance, low-risk rashes and true severe allergy.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Check the records.", hint: "Each step takes about 1 minute.", items: [
        { t: "How labels are recorded", a: "<b>Only 'penicillin allergy' written; no reaction details or dates.</b>", k: "key", min: 1, why: "Allergy status needs the reaction details.", sec: "glance" }
      ] },
      { type: "tests", q: "Risk tool.", items: [
        { t: "PEN-FAST score for each child", tier: 1, tat: 30, a: "<b>Low risk (<3) in 7; 3 in the child with hives; SJS child excluded.</b>", k: "key", why: "PEN-FAST under 3 means about 96% tolerate penicillin.", sec: "glance" },
        { t: "Formal skin testing at the hospital", tier: 3, tat: 60, a: "Not available in Bhutan.", k: "low", why: "Formal testing is not available; specialist-led challenge is the route.", sec: "glance" }
      ] },
      { type: "choose", tag: "Intolerance", q: "What about the five who vomited?", sec: "scenarios",
        teach: "'Allergic' — vomited amoxicillin as a child: intolerance; remove the label. GI upset is not allergy.",
        options: [
          { t: "Vomiting is intolerance, not allergy — remove the label and restart benzathine", ok: true, why: "GI upset is not an immune reaction.", ref: "NICE CG183; penicillin-allergy chapter" },
          { t: "Keep the label to be safe", ok: false, harm: 20, pit: "accept", why: "A wrong label deprives them of the only effective prophylaxis." },
          { t: "Switch them to erythromycin for life", ok: false, harm: 15, pit: "accept", why: "Penicillin is the best prophylaxis and they are not allergic." },
          { t: "Desensitise them all in ICU", ok: false, harm: 10, why: "They are not allergic, so desensitisation is unnecessary." }
        ] },
      { type: "choose", tag: "Low risk", q: "The two with a mild old rash and PEN-FAST under 3?", sec: "manage",
        teach: "PEN-FAST under 3 = low risk (~96% tolerate); a direct oral challenge can remove the label (PALACE). Supervised oral amoxicillin challenge where possible; specialist-led at JDWNRH.",
        options: [
          { t: "Supervised oral amoxicillin challenge; if tolerated, remove the label", ok: true, why: "Low-risk patients almost all tolerate penicillin; a challenge confirms it.", ref: "PEN-FAST 2020; PALACE trial" },
          { t: "Give benzathine IM without any challenge or supervision", ok: false, harm: 15, why: "A supervised oral challenge comes first for a past rash." },
          { t: "Never give penicillin to anyone with a past rash", ok: false, harm: 15, pit: "accept", why: "Most past rashes are not true allergy." },
          { t: "Skin test at the BHU", ok: false, harm: 10, why: "Skin testing isn't available; challenge is the route." }
        ] },
      { type: "choose", tag: "Higher risk", q: "The child with hives 2 years ago (PEN-FAST 3)?", sec: "scenarios",
        teach: "Hives 2 years ago, needed antihistamine: PEN-FAST 3 — avoid, refer. Refer after anaphylaxis, severe skin reactions, or when a beta-lactam is needed. True allergy: alternatives — azithromycin, doxycycline, co-trimoxazole.",
        options: [
          { t: "Avoid penicillin for now and refer to the specialist; use an alternative meanwhile", ok: true, why: "A score of 3 is not low risk; specialist assessment is needed.", ref: "NICE CG183; PEN-FAST" },
          { t: "Oral challenge in the clinic today", ok: false, harm: 15, why: "PEN-FAST 3 is not low risk." },
          { t: "Remove the label without testing", ok: false, harm: 15, why: "Hives within 2 years is a possible true allergy." },
          { t: "No prophylaxis at all", ok: false, harm: 15, why: "An alternative should be used while waiting." }
        ] },
      { type: "choose", tag: "SJS", q: "The child who had SJS after amoxicillin?", sec: "pearls",
        teach: "SJS after amoxicillin: never rechallenge. Rechallenging SJS can cause death.",
        options: [
          { t: "Never rechallenge; keep a clear documented label and use a non-beta-lactam alternative", ok: true, why: "Rechallenge after SJS can be fatal.", ref: "NICE CG183" },
          { t: "Oral challenge with a small dose", ok: false, harm: 25, pit: "rechal", why: "Any rechallenge after SJS is dangerous." },
          { t: "Desensitisation", ok: false, harm: 25, pit: "rechal", why: "Desensitisation does not apply to SJS." },
          { t: "Remove the label because it was long ago", ok: false, harm: 25, pit: "rechal", why: "SJS risk does not fade with time." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "The pregnant woman with syphilis labelled allergic?", sec: "populations",
        teach: "Syphilis in pregnancy needs penicillin — specialist desensitisation if truly allergic. Document accurately; ask what happened.",
        options: [
          { t: "Take a full history; if truly allergic, specialist desensitisation so she gets penicillin", ok: true, why: "Penicillin is the only reliable treatment to protect the baby.", ref: "penicillin-allergy chapter" },
          { t: "Use azithromycin and stop there", ok: false, harm: 20, pit: "accept", why: "Penicillin is needed in pregnancy." },
          { t: "Defer treatment until after delivery", ok: false, harm: 25, why: "Delay risks congenital syphilis." },
          { t: "Give penicillin without any history or precautions", ok: false, harm: 15, why: "She needs proper assessment first." }
        ] }
    ],
    debrief: `<ul><li><b>Ask what happened</b>: vomiting/diarrhoea = intolerance → remove the label.</li>
      <li><b>PEN-FAST <3</b> = low risk (~96% tolerate) → supervised oral amoxicillin challenge.</li>
      <li>Hives within years (PEN-FAST 3), anaphylaxis, severe skin reactions → avoid and refer; <b>never rechallenge SJS</b>.</li>
      <li>Benzathine is essential for RHD and syphilis; desensitise in pregnancy if truly allergic; record reaction details.</li></ul>`
  });
})();
