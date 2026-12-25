/* Clinical Quest upgrades, part 2 (17 Dec 2026): teaching points, source labels, learning objectives, pitfalls and fuller
   explanations for the cases in game-cases-5 to 8. Every line restates facts already in the case or its chapter. */
(function () {
  if (!window.CDG_GAME || !window.CDG_GAME.upgrade) return;
  const U = window.CDG_GAME.upgrade;

  /* ---------- set 5 ---------- */
  U("sepsis-kidney", {
    objectives: [
      { t: "Screen with NEWS and start the hour-1 bundle", stages: [2, 3] },
      { t: "Give fluids in measured boluses and start noradrenaline on time, with the right rate", stages: [5, 7, 8, 11] },
      { t: "Control the source and dose antibiotics correctly in kidney injury", stages: [9, 10] },
      { t: "Treat refractory shock and plan recovery", stages: [6, 12, 13] }
    ],
    pitfalls: [
      { id: "abx-delay", t: "Delaying antibiotics for cultures, procalcitonin or kidney function in septic shock." },
      { id: "fluid-flood", t: "Unlimited fluid to chase the MAP: overload and lung failure." },
      { id: "pressor-late", t: "Waiting for all 30 mL/kg before starting noradrenaline." },
      { id: "no-source", t: "Antibiotics alone for an obstructed infected kidney: it must be drained." }
    ],
    stages: {
      2: { teach: "NEWS 5 or more with suspected infection activates the hour-1 sepsis bundle (Bhutan Quick Guide 2025); procalcitonin should not decide whether to start antibiotics.",
        opts: { "Sepsis with organ dysfunction": { ref: "Bhutan Quick Guide to Sepsis 2025; NEWS2" }, "Wait for a procalcitonin": { pit: "abx-delay" } } },
      3: { teach: "Hour-1 bundle: two blood culture sets (without delaying antibiotics), lactate, antibiotic within the hour, balanced crystalloid boluses with reassessment, oxygen and access. No starches.",
        opts: { "Ceftriaxone 2 g IV": { ref: "Bhutan Quick Guide 2025; SSC 2026" }, "Wait for the culture result": { pit: "abx-delay" } } },
      5: { teach: "Up to 30 mL/kg crystalloid in the first 3 hours if still hypotensive (70 kg = 2,100 mL), as 300–500 mL boluses over 15–30 minutes with reassessment after each.",
        opts: { "6 litres": { pit: "fluid-flood" } } },
      6: { teach: "A high lactate reflects tissue hypoperfusion: vasodilatation and capillary leak starve cells of oxygen, so they switch to anaerobic metabolism.",
        opts: { "The infection produces lactate directly": { why: "The bacteria are not the main source; poorly perfused tissues produce the lactate." }, "Laboratory error": { why: "A lactate of 5.1 fits his shock; it is a real marker of hypoperfusion." } } },
      7: { teach: "If the MAP stays under 65 during fluids, start noradrenaline (it can run peripherally into a large vein); do not wait for the full 30 mL/kg.",
        opts: { "Start noradrenaline": { ref: "SSC 2026; Bhutan Quick Guide 2025" }, "Wait until all 30 mL/kg": { pit: "pressor-late" }, "Keep giving fluid until the MAP": { pit: "fluid-flood" } } },
      8: { teach: "Infusion rate (mL/h) = dose (µg/kg/min) × weight × 60 ÷ concentration (µg/mL): 0.1 × 70 × 60 ÷ 80 = 5.25 mL/h." },
      9: { teach: "Source control (drain pus, relieve obstruction) ideally within 6 hours: an obstructed infected kidney needs a nephrostomy or stent.",
        opts: { "Urgent drainage": { ref: "SSC 2026" }, "Antibiotics alone for 2 weeks": { pit: "no-source" } } },
      10: { teach: "Give the full antibiotic dose for the first 24 hours whatever the kidney function; adjust from day 2.",
        opts: { "Withhold antibiotics": { pit: "abx-delay" } } },
      11: { teach: "Stop giving fluid when there are signs of overload: falling SpO₂, new crackles, spreading B-lines. Good capillary refill and urine output mean perfusion is adequate." },
      12: { teach: "When noradrenaline is 0.25 µg/kg/min or more for at least 4 hours, add hydrocortisone 50 mg IV 6-hourly; vasopressin is the next pressor." },
      13: { teach: "Survivors often have post-sepsis syndrome (weakness, memory and mood problems for months): rehabilitation, follow-up and mental health support.",
        opts: { "A new course of antibiotics": { why: "Weakness and forgetfulness after sepsis are not a new infection; they need rehabilitation." }, "Long-term steroids": { why: "Steroids are stopped once off pressors; they do not treat post-sepsis syndrome." } } }
    }
  });

  U("tb-cough", {
    objectives: [
      { t: "Classify TB and explain why it needs several drugs", stages: [3, 4] },
      { t: "Choose the regimen and the weight-band dose, with pyridoxine", stages: [5, 6, 7] },
      { t: "Meet public-health duties and counsel on side effects", stages: [8, 9] },
      { t: "Manage liver injury, follow-up smears and treatment interruption", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "monotherapy", t: "Isoniazid alone for TB disease: resistance." },
      { id: "stop-early", t: "Stopping tablets once the cough is gone: relapse and resistance." },
      { id: "continue-dili", t: "Continuing anti-TB drugs through jaundice: liver failure." },
      { id: "no-b6", t: "No pyridoxine for someone at risk of isoniazid neuropathy." }
    ],
    stages: {
      3: { teach: "A positive Xpert in a never-treated patient without rifampicin resistance is bacteriologically confirmed, new, rifampicin-susceptible pulmonary TB.",
        opts: { "Bacteriologically confirmed": { ref: "Bhutan TB guidelines 2024" } } },
      4: { teach: "M. tuberculosis divides slowly (every 15–20 hours) and hides in closed lesions and macrophages, so several drugs for months are needed to kill every population and prevent resistance.",
        opts: { "It is a virus": { why: "M. tuberculosis is a bacterium; the long course is about its slow growth and hiding places." },
          "The drugs are weak": { why: "The drugs are potent; the organism's slow growth and hiding places make treatment long." }, "To prevent vomiting": { why: "Vomiting is not the reason; long multi-drug treatment kills all bacterial populations." } } },
      5: { teach: "New pulmonary TB: 2HRZE / 4HR daily: two months of isoniazid, rifampicin, pyrazinamide and ethambutol, then four of isoniazid and rifampicin.",
        opts: { "2HRZE / 4HR": { ref: "Bhutan TB guidelines 2024; WHO Module 4" }, "Isoniazid alone": { pit: "monotherapy" } } },
      6: { teach: "Fixed-dose combinations by weight band: 35–54 kg takes 3 tablets of 4-FDC in the intensive phase, then 3 of 2-FDC." },
      7: { teach: "Give pyridoxine 25 mg daily to anyone at risk of isoniazid neuropathy (diabetes, alcohol, malnutrition, HIV, pregnancy), separated from the TB drugs, and treat the diabetes.",
        opts: { "Pyridoxine 25 mg": { ref: "Bhutan TB guidelines 2024" }, "Nothing": { pit: "no-b6", why: "Diabetes puts him at risk of isoniazid neuropathy; pyridoxine prevents it." },
          "Vitamin C": { why: "Vitamin C does not prevent isoniazid neuropathy; pyridoxine (vitamin B6) does." } } },
      8: { teach: "Notify the NTCP within 7 days, start contact investigation within 72 hours (young children first), daily DOT with tracing of missed doses, and treat comorbid diabetes." },
      9: { teach: "Counsel: orange urine and tears are harmless; stop ethambutol and return if vision blurs or colours change; return at once with jaundice, vomiting or abdominal pain; never stop early.",
        opts: { "Stop all tablets once the cough": { pit: "stop-early" } } },
      10: { teach: "Jaundice, vomiting or abdominal pain on TB treatment: stop all anti-TB drugs, check liver tests and refer; drugs are reintroduced one by one by a specialist.",
        opts: { "Drug-induced liver injury": { ref: "WHO Module 4" }, "Continue the tablets": { pit: "continue-dili" } } },
      11: { teach: "On the 6-month regimen, sputum smears at the end of months 2, 4 and 6; positive at month 5 means treatment failure." },
      12: { teach: "An interruption changes the plan: after 1–2 months of treatment, 2–8 weeks missed and a positive smear, check Xpert for rifampicin resistance and add an extra month of intensive phase." }
    }
  });

  U("hf-oedema", {
    objectives: [
      { t: "Treat acute pulmonary oedema in the first minutes", stages: [1, 4] },
      { t: "Start and titrate the four pillars for HFrEF, and switch to an ARNI safely", stages: [5, 6, 7, 8] },
      { t: "Accept small creatinine rises and plan discharge", stages: [9, 10] },
      { t: "Recognise cardiogenic shock", stages: [11] }
    ],
    pitfalls: [
      { id: "flat-fluid", t: "Lying the patient flat or giving a fluid bolus in pulmonary oedema." },
      { id: "arni-acei", t: "Sacubitril/valsartan with an ACE inhibitor: angioedema. Wait 36 hours." },
      { id: "stop-pillars", t: "Stopping the pillars for a small creatinine rise or once well." },
      { id: "gtn-shock", t: "GTN in cardiogenic shock: the BP falls further." }
    ],
    stages: {
      1: { teach: "Acute pulmonary oedema: sit upright, oxygen to SpO₂ 90% or more, IV furosemide titrated to urine output, and sublingual GTN if SBP is over 110. Morphine is not routine.",
        opts: { "Furosemide 40 mg IV": { ref: "ESC 2021 HF guideline; Bhutan STG 2024 §2.2" }, "Lie him flat": { pit: "flat-fluid" }, "A 1-litre saline bolus": { pit: "flat-fluid" } } },
      4: { teach: "HFrEF is LVEF 40% or less; HFpEF is 50% or more. The congestive triad, bat-wing X-ray and high NT-proBNP confirm decompensated heart failure." },
      5: { teach: "The four pillars each block a harmful neurohormonal pathway (RAAS, sympathetic, aldosterone, SGLT2-related): that is why they prolong life, unlike diuretics, which only relieve symptoms.",
        opts: { "They raise blood pressure": { why: "They do not raise BP; they block harmful neurohormonal pathways." }, "They kill bacteria": { why: "Heart failure drugs have no antibacterial action; they modify the neurohormonal response." } } },
      6: { teach: "Once euvolaemic, start all four pillars at low doses: ARNI (or ACE inhibitor), beta-blocker, MRA and SGLT2 inhibitor, regardless of diabetes.",
        opts: { "An ARNI": { ref: "PARADIGM-HF (McMurray 2014); ESC 2021" }, "Dapagliflozin 10 mg": { ref: "DAPA-HF (McMurray 2019)" }, "Sacubitril/valsartan together": { pit: "arni-acei" } } },
      7: { teach: "Stop the ACE inhibitor and wait 36 hours before the first ARNI dose, to prevent angioedema.",
        opts: { "Give both together": { pit: "arni-acei" }, "Switch the same day": { pit: "arni-acei" } } },
      8: { teach: "Start low and double the dose every 2–4 weeks as tolerated, checking BP, potassium and creatinine; continue even if the EF recovers.",
        opts: { "Stop them once he feels well": { pit: "stop-pillars" } } },
      9: { teach: "A small creatinine rise during decongestion and pillar therapy is expected; balance diuretics and perfusion and keep the pillars.",
        opts: { "Stop all four pillars": { pit: "stop-pillars" }, "Start dialysis": { why: "A small creatinine rise in a well, decongested patient is not an indication for dialysis." } } },
      10: { teach: "Before discharge: daily home weights, replace iron deficiency, and explain why the medicines must never be stopped." },
      11: { teach: "Cold, clammy, confused, hypotensive and oliguric: cardiogenic shock. Hold the beta-blocker, use inotropes or vasopressors and refer urgently; GTN only if SBP is over 110.",
        opts: { "GTN and furosemide as usual": { pit: "gtn-shock" } } }
    }
  });

  U("copd-co2", {
    objectives: [
      { t: "Give controlled oxygen to 88–92% and read a hypercapnic gas", stages: [1, 4, 5] },
      { t: "Treat the exacerbation and start NIV when indicated", stages: [6, 7] },
      { t: "Look for other causes and choose maintenance inhalers", stages: [8, 9] },
      { t: "Prevent the next admission", stages: [10] }
    ],
    pitfalls: [
      { id: "high-o2", t: "High-flow oxygen in a CO₂ retainer: CO₂ rises and consciousness falls." },
      { id: "o2-neb", t: "Oxygen-driven nebulisers in hypercapnia: drive them with air." },
      { id: "late-niv", t: "Waiting when NIV criteria are met." },
      { id: "ics-laba-alone", t: "ICS–LABA alone as the COPD maintenance inhaler." }
    ],
    stages: {
      1: { teach: "In COPD with hypercapnia, use controlled oxygen (Venturi 24–28% or nasal 1–2 L/min) to SpO₂ 88–92%. High-flow oxygen raised mortality in a randomised trial.",
        opts: { "Switch to controlled oxygen": { ref: "Austin 2010 (BMJ); GOLD 2025" }, "Keep 15 L": { pit: "high-o2" }, "Sedate her": { pit: "high-o2", why: "She is drowsy from CO₂ narcosis; sedation would stop her breathing." } } },
      4: { teach: "pH under 7.35 with PaCO₂ over 45 mmHg is acute hypercapnic respiratory acidosis; a very high PaO₂ shows the oxygen was uncontrolled." },
      5: { teach: "Too much oxygen worsens ventilation–perfusion matching and removes hypoxic drive, so CO₂ rises and she becomes drowsy: hence the 88–92% target.",
        opts: { "She is allergic to oxygen": { why: "Oxygen allergy does not exist; the problem is rising CO₂ from uncontrolled oxygen." } } },
      6: { teach: "Exacerbation: nebulised salbutamol and ipratropium driven by air (with nasal oxygen), prednisolone 40 mg for 5 days, a 5-day antibiotic for purulent sputum, and sit her up.",
        opts: { "Prednisolone 40 mg": { ref: "REDUCE (Leuppi 2013)" }, "Oxygen-driven nebulisers": { pit: "o2-neb" } } },
      7: { teach: "NIV (BiPAP) when pH is under 7.35 and PaCO₂ over 45 despite treatment: it halves the need for intubation and reduces death. Intubate if NIV fails or is contraindicated.",
        opts: { "Start NIV": { ref: "GOLD 2025; NICE NG115" }, "Carry on and recheck tomorrow": { pit: "late-niv" } } },
      8: { teach: "In every exacerbation look for pneumonia, heart failure, pulmonary embolism and pneumothorax." },
      9: { teach: "GOLD group E with eosinophils 100/µL or more: triple therapy (LAMA + LABA + ICS). With the NEML that is tiotropium plus fluticasone–salmeterol; never ICS–LABA alone.",
        opts: { "Tiotropium plus fluticasone–salmeterol": { ref: "GOLD 2025; NEML 2025" }, "Fluticasone–salmeterol alone": { pit: "ics-laba-alone" } } },
      10: { teach: "Prevent the next admission: cut wood smoke, vaccinate (influenza yearly, pneumococcal), pulmonary rehabilitation, and check inhaler technique every visit." }
    }
  });

  /* ---------- set 6 ---------- */
  U("appendix-woman", {
    objectives: [
      { t: "Consider the gynaecological and urological mimics, including ectopic pregnancy", stages: [3] },
      { t: "Use the AIR score and explain the migration of pain", stages: [4, 5] },
      { t: "Give early analgesia and the right antibiotics", stages: [6, 7] },
      { t: "Choose surgery or antibiotics, and recognise complicated appendicitis", stages: [8, 9, 10, 11] }
    ],
    pitfalls: [
      { id: "no-hcg", t: "No pregnancy test in a woman with right iliac fossa pain: a missed ectopic." },
      { id: "no-analgesia", t: "Withholding analgesia until the surgeon comes: it does not mask the signs." },
      { id: "abx-only-remote", t: "Antibiotics alone for someone who cannot return easily." },
      { id: "postop-abx", t: "Post-operative antibiotics after an uncomplicated appendicectomy." }
    ],
    stages: {
      3: { teach: "Right iliac fossa pain in a young woman: ectopic pregnancy (hCG in every woman of reproductive age), ovarian cyst rupture or torsion, PID, ureteric colic and mesenteric adenitis.",
        opts: { "Ectopic pregnancy": { ref: "WSES 2020 (Di Saverio)" } } },
      4: { teach: "AIR score: 0–4 low, 5–8 intermediate (admit, nil by mouth, analgesia, repeat examination and imaging), 9 or more high probability.",
        opts: { "Intermediate probability": { ref: "Andersson 2008 (AIR score)" }, "The diagnosis is certain": { why: "A score estimates probability; an intermediate score means more information is needed." } } },
      5: { teach: "A blocked, stretched appendix first gives dull central visceral pain; when the inflammation reaches the parietal peritoneum, the pain localises to the right iliac fossa.",
        opts: { "She has two diseases": { why: "One process causes both: visceral pain first, then parietal pain as inflammation spreads." } } },
      6: { teach: "Give analgesia early (paracetamol, titrated IV morphine with an antiemetic): it does not mask the signs or delay diagnosis.",
        opts: { "Give analgesia early": { ref: "WSES 2020" }, "No analgesia until the surgeon": { pit: "no-analgesia" } } },
      7: { teach: "Once appendicitis is likely: IV ceftriaxone 2 g plus metronidazole 500 mg (WHO AWaRe), or ampicillin plus metronidazole with STG drugs.",
        opts: { "Ceftriaxone 2 g IV": { ref: "WHO AWaRe antibiotic book" }, "No antibiotics before surgery": { why: "A single pre-operative dose reduces wound infection and is part of standard care." },
          "Meropenem": { why: "Meropenem is a Reserve antibiotic; it is not needed for community appendicitis." } } },
      8: { teach: "Uncomplicated appendicitis: appendicectomy within 24 hours is standard; antibiotics alone suit only patients who can return easily (about 3 in 10 need surgery within a year).",
        opts: { "Appendicectomy": { ref: "CODA 2020; APPAC (Salminen 2018)" }, "Antibiotics alone and send her home": { pit: "abx-only-remote" } } },
      9: { teach: "After an uncomplicated appendicectomy no post-operative antibiotics are needed; complicated disease needs about 4 days after source control.",
        opts: { "None": { ref: "WSES 2020; STOP-IT (Sawyer 2015)" }, "IV antibiotics for 7 days": { pit: "postop-abx" }, "Lifelong antibiotics": { pit: "postop-abx", why: "No condition here needs long-term antibiotics." } } },
      10: { teach: "An appendiceal phlegmon is usually managed without immediate surgery (IV antibiotics, fluids, analgesia); drain abscesses over about 3 cm, and exclude a tumour in adults over 40." },
      11: { teach: "Complicated appendicitis: pain over 48 hours with high fever, peritonism, sudden relief then worsening (perforation), and signs of sepsis." }
    }
  });

  U("status-child", {
    objectives: [
      { t: "Start a benzodiazepine at 5 minutes at the right dose", stages: [2, 3] },
      { t: "Escalate to a second-line drug on time", stages: [4, 5, 9] },
      { t: "Search for the cause, including CNS infection and poisoning", stages: [6, 7, 8] },
      { t: "Plan for home", stages: [10] }
    ],
    pitfalls: [
      { id: "wait-30", t: "Waiting 30 minutes before treating: treat at 5 minutes." },
      { id: "third-benzo", t: "A third benzodiazepine dose: apnoea. Move to second line." },
      { id: "phenytoin-dextrose", t: "Phenytoin in dextrose or as a fast push." },
      { id: "febrile-home", t: "Sending a child home after status without excluding meningitis." }
    ],
    stages: {
      2: { teach: "Convulsive status: treat at 5 minutes. Without IV access, buccal midazolam 0.3 mg/kg (maximum 10 mg): 14 kg = 4.2 mg; oxygen and glucose check.",
        opts: { "Buccal midazolam 0.3 mg/kg": { ref: "AES 2016 (Glauser)" }, "Wait until the seizure has lasted 30 minutes": { pit: "wait-30" } } },
      3: { teach: "If still fitting 5–10 minutes after the first benzodiazepine, repeat it once; no more than two doses." },
      4: { teach: "As a seizure goes on, GABA receptors are internalised, so benzodiazepines lose their target: hence time-based escalation.",
        opts: { "The drug is broken down by fever": { why: "Fever does not destroy the drug; the brain removes the receptors benzodiazepines act on." },
          "Children are resistant": { why: "Children respond well early; the problem is receptor loss over time." }, "The brain becomes immune": { why: "There is no immune effect; GABA receptors are internalised as the seizure continues." } } },
      5: { teach: "After two benzodiazepine doses: a second-line drug. Levetiracetam 40–60 mg/kg over 5–15 minutes is equally effective and safest; phenytoin only in saline, over 20 minutes with ECG.",
        opts: { "A second-line drug": { ref: "ESETT; ConSEPT; EcLiPSE (2019)" }, "A third benzodiazepine dose": { pit: "third-benzo" }, "Phenytoin diluted in 5% dextrose": { pit: "phenytoin-dextrose" }, "Phenytoin 20 mg/kg as a fast push": { pit: "phenytoin-dextrose" } } },
      6: { teach: "Causes of status in children: febrile status, CNS infection (meningitis, encephalitis, cerebral malaria), metabolic (glucose, sodium, calcium), toxins (isoniazid, organophosphates, tricyclics) and missed antiepileptics.",
        opts: { "Febrile status": { why: "A prolonged febrile seizure is a common cause, but infection must still be excluded." } } },
      7: { teach: "After status with fever: once stable, LP and ceftriaxone if meningitis is suspected (aciclovir if encephalitis); never send home as 'just a febrile fit'.",
        opts: { "Send home": { pit: "febrile-home" } } },
      8: { teach: "Status after access to TB tablets suggests isoniazid toxicity: give pyridoxine alongside the usual status drugs." },
      9: { teach: "Refractory status at 40 minutes: another second-line agent, then rapid sequence intubation with thiopental or ketamine in intensive care.",
        opts: { "A fourth benzodiazepine": { pit: "third-benzo" } } },
      10: { teach: "Before discharge: a written rescue-medication plan, neurology follow-up, and a search for the cause.",
        opts: { "A rescue medication plan": { why: "A home plan with buccal midazolam lets parents stop the next long seizure early." },
          "Neurology follow-up": { why: "A neurologist decides on investigation and long-term treatment after status." }, "Find the cause": { why: "The cause decides the treatment and the risk of recurrence." } } }
    }
  });

  U("bronchiolitis-baby", {
    objectives: [
      { t: "Diagnose bronchiolitis and decide on admission", stages: [3, 4] },
      { t: "Give the supportive care that works, and avoid drugs that do not", stages: [5, 6, 7] },
      { t: "Interpret SpO₂ at altitude and escalate a failing infant", stages: [8, 9] },
      { t: "Use the discharge criteria", stages: [10] }
    ],
    pitfalls: [
      { id: "salbutamol", t: "Salbutamol, steroids or nebulisers for bronchiolitis: no benefit." },
      { id: "abx", t: "Antibiotics 'to be safe': no benefit, harm and resistance." },
      { id: "late-cpap", t: "Turning up the nasal oxygen and waiting when an infant is failing." }
    ],
    stages: {
      3: { teach: "Bronchiolitis (most often RSV): an infant under a year with a cold, then cough, widespread crackles and wheeze, and mild fever.",
        opts: { "Bronchiolitis": { ref: "NICE NG9; AAP 2014 (Ralston)" } } },
      4: { teach: "Admit if SpO₂ is under 90% or feeding falls to 50–75% of normal or less, or with apnoea or severe distress.",
        opts: { "Yes: SpO₂ under 90%": { ref: "NICE NG9; JDWNRH paediatric handbook" } } },
      5: { teach: "Supportive care: oxygen to SpO₂ 90–94%, saline drops and gentle nasal suction before feeds, NG feeds if intake is low, head slightly up and minimal handling. No salbutamol, steroids or chest physiotherapy.",
        opts: { "Salbutamol nebuliser": { pit: "salbutamol" }, "Oral steroids": { pit: "salbutamol", why: "Steroids do not shorten bronchiolitis or reduce admission." }, "Chest physiotherapy": { why: "Chest physiotherapy does not help bronchiolitis and distresses the infant." } } },
      6: { teach: "Bronchiolitis is viral: antibiotics only for proven or strongly suspected bacterial infection; there is no effective drug treatment for routine cases.",
        opts: { "Give amoxicillin": { pit: "abx" }, "Give ceftriaxone": { pit: "abx" }, "Give antivirals": { why: "Antivirals are not recommended for routine bronchiolitis." } } },
      7: { teach: "Infected bronchiolar cells die and slough; mucus and oedema block tiny airways, trapping air and causing patchy collapse: small airways, big trouble.",
        opts: { "The virus attacks the heart": { why: "The heart is not the target; the virus damages the small airways." }, "Her lungs have filled with blood": { why: "There is no bleeding; mucus, debris and oedema block the small airways." } } },
      8: { teach: "At altitude healthy infants have slightly lower SpO₂: judge oxygen need alongside work of breathing and feeding (JDWNRH threshold under 90%).",
        opts: { "Target 100%": { why: "The target is 90–94%; aiming for 100% adds oxygen without benefit and delays discharge." } } },
      9: { teach: "Exhaustion, recurrent apnoea, SpO₂ under 92% despite oxygen or a rising CO₂: escalate to HDU or PICU for CPAP or high-flow nasal oxygen.",
        opts: { "HDU/PICU for CPAP": { ref: "NICE NG9" }, "Increase the nasal cannula only": { pit: "late-cpap" } } },
      10: { teach: "Discharge when feeding 50–75% or more of normal, SpO₂ 90% or more in air for 4 hours including sleep, and no significant distress. The cough can last up to 4 weeks.",
        opts: { "Feeding at least 50–75%": { why: "Adequate feeding shows she can stay hydrated at home." }, "No significant distress": { why: "Without distress she is safe to manage at home." } } }
    }
  });

  U("burn-bukhari", {
    objectives: [
      { t: "Give first aid and estimate the burn size", stages: [2, 3] },
      { t: "Calculate Parkland fluids, time them from the burn, and titrate to urine output", stages: [4, 5, 6, 10] },
      { t: "Explain burn shock and give safe analgesia and wound care", stages: [7, 8, 9] },
      { t: "Recognise inhalation injury", stages: [11] }
    ],
    pitfalls: [
      { id: "ice", t: "Ice on a burn: it deepens the injury." },
      { id: "clock", t: "Timing Parkland from arrival instead of from the burn." },
      { id: "nsaid-burn", t: "NSAIDs in major burns: kidney injury." },
      { id: "spo2-co", t: "Trusting a normal SpO₂ after smoke exposure: carbon monoxide fools the oximeter." }
    ],
    stages: {
      2: { teach: "Cool with running water for 20 minutes (it still helps up to 3 hours after the burn), remove jewellery, cover with cling film, keep the patient warm. Never ice.",
        opts: { "Cool with running water": { ref: "ISBI 2016; Bhutan STG 2024 §1.9" }, "Apply ice packs": { pit: "ice" } } },
      3: { teach: "Rule of nines in adults: each arm 9%, front of trunk 18%, back 18%, each leg 18%, head 9%. Count only partial- and full-thickness burns." },
      4: { teach: "Parkland: 4 mL × kg × %TBSA of Ringer's lactate in 24 hours, half in the first 8 hours from the time of the burn.",
        opts: { "5,940 mL": { ref: "ATLS 10th ed.; ISBI 2016" } } },
      5: { teach: "The 8-hour clock starts at the burn: if 2 hours have passed, the first half goes in over the remaining 6 hours.",
        opts: { "About 370 mL/hour": { pit: "clock" } } },
      6: { teach: "Parkland is a starting point: catheterise and titrate to urine output 0.5 mL/kg/hour; over-resuscitation causes oedema and compartment syndromes.",
        opts: { "Watch the blood pressure only": { why: "BP stays normal until late; urine output is the target for burn resuscitation." } } },
      7: { teach: "Burns over about 15–20% TBSA release mediators that make capillaries leak everywhere, so plasma shifts out of the circulation: burn shock.",
        opts: { "The heart is burned": { why: "The heart is not burned; the shock comes from capillary leak of plasma." }, "Pain alone": { why: "Pain does not cause this shock; plasma leaking out of the vessels does." } } },
      8: { teach: "Analgesia: titrated IV morphine (0.1 mg/kg) plus paracetamol; avoid NSAIDs in major burns.",
        opts: { "Diclofenac IM": { pit: "nsaid-burn" } } },
      9: { teach: "Wound care: silver sulfadiazine for deep burns, tetanus prophylaxis, elevation, referral to a burns unit; no routine systemic antibiotics." },
      10: { teach: "Urine under 0.5 mL/kg/hour means under-resuscitation: increase the Ringer's lactate and recheck hourly. Diuretics make it worse." },
      11: { teach: "Hoarseness, soot and singed nasal hair mean inhalation injury: 100% oxygen (pulse oximetry is falsely normal with carbon monoxide) and early intubation before swelling closes the airway.",
        opts: { "100% oxygen": { ref: "ATLS 10th ed." }, "His SpO₂ is 99%": { pit: "spo2-co" } } }
    }
  });

  /* ---------- set 7 ---------- */
  U("ectopic-rupture", {
    objectives: [
      { t: "Resuscitate a ruptured ectopic and take her straight to theatre", stages: [3, 4, 6] },
      { t: "Explain how a tubal ectopic ruptures", stages: [5] },
      { t: "Apply the anti-D rule and manage a pregnancy of unknown location", stages: [7, 8] },
      { t: "Choose surgery, methotrexate or expectant care, and plan follow-up", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "scan-delay", t: "Waiting for a formal scan in an unstable woman: theatre now." },
      { id: "gastro", t: "Calling it gastroenteritis without a pregnancy test." },
      { id: "pul-home", t: "Discharging a pregnancy of unknown location as 'nothing seen'." },
      { id: "mtx-wrong", t: "Methotrexate with a heartbeat, a large mass, high hCG or rupture." }
    ],
    stages: {
      3: { teach: "Ruptured or unstable ectopic: call for help, two large cannulas, fluid 20 mL/kg then blood, cross-match, analgesia, and straight to theatre.",
        opts: { "Call for help": { ref: "Bhutan STG 2024 §11.3" }, "IV fluid 20 mL/kg": { ref: "Bhutan STG 2024 §11.3" }, "Wait for a formal transvaginal scan": { pit: "scan-delay" }, "Methotrexate": { pit: "mtx-wrong" } } },
      4: { teach: "Collapse, a positive pregnancy test, a distended abdomen and free fluid mean ruptured ectopic pregnancy with haemorrhagic shock.",
        opts: { "Gastroenteritis": { pit: "gastro" } } },
      5: { teach: "A damaged tube delays the embryo, which implants in the tube wall, grows and ruptures it: haemoperitoneum and shock.",
        opts: { "An infection of the tube": { why: "Previous infection damages the tube, but the shock comes from rupture and bleeding." } } },
      6: { teach: "Unstable: laparotomy and salpingectomy. Laparoscopy suits stable women where skills allow; salpingotomy only with other fertility risk factors.",
        opts: { "Laparotomy and salpingectomy": { ref: "NICE NG126" } } },
      7: { teach: "Anti-D is not needed up to 11+6 weeks; from 12+0 weeks give at least 250 IU to RhD-negative women having surgery or medical treatment.",
        opts: { "Yes, always": { why: "Before 12 weeks the fetal red-cell mass is too small to matter; anti-D is not given." }, "Only if she has twins": { why: "Twins are not the criterion; gestation (12+0 weeks or more) and treatment type are." } } },
      8: { teach: "Pregnancy of unknown location: two serum hCG levels 48 hours apart, treating her as a possible ectopic. A rise over 63% suggests intrauterine; a fall over 50% a failing pregnancy; in between, review within 24 hours.",
        opts: { "Serum hCG twice": { ref: "NICE NG126" }, "Reassure and discharge": { pit: "pul-home" } } },
      9: { teach: "Surgery for an ectopic with a heartbeat, a mass of 35 mm or more, or hCG of 5,000 or more. Methotrexate and expectant care suit small, stable, low-hCG ectopics.",
        opts: { "Methotrexate": { pit: "mtx-wrong" } } },
      10: { teach: "After salpingectomy: urine pregnancy test at 3 weeks, written warning signs, early self-referral next pregnancy, and support for grief and anxiety." }
    }
  });

  U("head-edh", {
    objectives: [
      { t: "Recognise an extradural haematoma and its herniation signs", stages: [2, 5, 8] },
      { t: "Prevent secondary brain injury", stages: [3, 4] },
      { t: "Treat herniation with the right osmotic dose and prepare a safe transfer", stages: [6, 7] },
      { t: "Give seizure prophylaxis and know who needs a CT after minor head injury", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "alcohol", t: "Blaming alcohol for a low GCS." },
      { id: "steroid-tbi", t: "Steroids for head injury: CRASH showed more deaths." },
      { id: "lower-bp", t: "Lowering a Cushing-response BP instead of treating the herniation." },
      { id: "transfer-airway", t: "Transferring with GCS 8 or less without securing the airway." }
    ],
    stages: {
      2: { teach: "Temporal impact, a lucid interval, then a falling GCS with a dilating pupil is the classic extradural haematoma (middle meningeal artery).",
        opts: { "Extradural haematoma": { ref: "NICE NG232; BTF 2016" }, "Alcohol intoxication": { pit: "alcohol" } } },
      3: { teach: "Prevent secondary injury: SpO₂ 94–98%, systolic BP at least 110 (age 15–49) with 0.9% saline, head up 30° with a neutral neck, and tranexamic acid within 3 hours (CRASH-3). No steroids, no glucose fluids.",
        opts: { "Tranexamic acid 1 g": { ref: "CRASH-3 (2019)" }, "Dexamethasone for brain swelling": { pit: "steroid-tbi" } } },
      4: { teach: "The primary injury cannot be undone; hypoxia, hypotension and delay cause secondary injury. A single SBP under 90 or SpO₂ under 90% roughly doubles mortality.",
        opts: { "They cause the haematoma": { why: "The torn artery causes the haematoma; hypoxia and low BP add secondary injury to the brain." },
          "They only affect the kidneys": { why: "The injured brain is the organ most sensitive to low oxygen and pressure." } } },
      5: { teach: "A dilating pupil with slow pulse and high BP means herniation: 3% saline 250 mL (or mannitol 0.5–1 g/kg) and urgent neurosurgery; brief hyperventilation only as a bridge.",
        opts: { "3% saline 250 mL": { ref: "BTF 2016" }, "Lower his BP with labetalol": { pit: "lower-bp" } } },
      6: { teach: "Mannitol 0.5–1 g/kg over 15–20 minutes: 70 kg = 35–70 g. Avoid it if hypotensive; catheterise." },
      7: { teach: "Before transfer: secure the airway if GCS is 8 or less, oxygen, access, BP support and a cervical collar; no sedation without a secured airway.",
        opts: { "Secure the airway": { ref: "NICE NG232" }, "Transfer without the airway secured": { pit: "transfer-airway" }, "Sedate him with diazepam": { pit: "transfer-airway" } } },
      8: { teach: "On CT, an extradural haematoma is bright and lens-shaped (biconvex); a subdural is crescent-shaped." },
      9: { teach: "Severe TBI: levetiracetam load 20 mg/kg (maximum 3 g), then 500–1,000 mg twice daily for 7 days to reduce early seizures.",
        opts: { "Levetiracetam load": { ref: "BTF 2016" }, "Lifelong phenytoin": { why: "Prophylaxis covers early seizures only, for 7 days." } } },
      10: { teach: "Anyone on an anticoagulant with a head injury needs a CT within 8 hours even if well, with reversal of warfarin (vitamin K and prothrombin complex) if bleeding.",
        opts: { "CT within 8 hours": { ref: "NICE NG232" }, "Skull X-ray only": { why: "A skull X-ray misses intracranial bleeding; CT is the test." } } }
    }
  });

  U("pe-postpartum", {
    objectives: [
      { t: "Use the Wells score to decide between D-dimer and imaging", stages: [2] },
      { t: "Start interim anticoagulation at the treatment dose", stages: [3] },
      { t: "Explain why the clot formed and decide on thrombolysis", stages: [5, 6, 9] },
      { t: "Choose a breastfeeding-safe anticoagulant and its duration", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "ddimer-likely", t: "A D-dimer when PE is likely: go straight to imaging." },
      { id: "prophylactic-dose", t: "A prophylactic enoxaparin dose for suspected PE." },
      { id: "lyse-stable", t: "Thrombolysis for stable PE: bleeding without benefit." },
      { id: "doac-bf", t: "A DOAC while breastfeeding: use LMWH or warfarin." }
    ],
    stages: {
      2: { teach: "Two-level Wells: over 4 = PE likely → CTPA now (interim anticoagulation if imaging takes over 4 hours); 4 or less → D-dimer first.",
        opts: { "PE likely": { ref: "NICE NG158; Wells 2000" }, "PE unlikely: D-dimer first": { pit: "ddimer-likely" }, "Wait for a D-dimer": { pit: "ddimer-likely" } } },
      3: { teach: "Interim therapeutic anticoagulation while waiting: enoxaparin 1 mg/kg SC 12-hourly (60 kg = 60 mg). Thrombolysis is only for unstable PE.",
        opts: { "Enoxaparin 1 mg/kg": { ref: "ESC 2019 PE guideline" }, "Enoxaparin 40 mg once daily": { pit: "prophylactic-dose" } } },
      5: { teach: "Virchow's triad: stasis, endothelial injury and hypercoagulability. The postpartum state and a caesarean add up to a high risk.",
        opts: { "A heart valve infection": { why: "Endocarditis emboli are rare and septic; her risk is the postpartum state and surgery." },
          "Breastfeeding causes clots": { why: "Breastfeeding does not cause clots; the postpartum state and the caesarean do." }, "Low platelets": { why: "Low platelets do not cause venous clots; stasis and hypercoagulability do." } } },
      6: { teach: "Stable PE is anticoagulated, not thrombolysed, even with RV dysfunction; rescue thrombolysis only if she deteriorates.",
        opts: { "No: stable PE": { ref: "ESC 2019" }, "Yes, alteplase 100 mg": { pit: "lyse-stable" } } },
      7: { teach: "While breastfeeding: LMWH, or warfarin overlapped with LMWH for at least 5 days until INR 2 or more twice.",
        opts: { "Apixaban": { pit: "doac-bf", why: "DOACs pass into breast milk; LMWH or warfarin are the breastfeeding choices." } } },
      8: { teach: "Provoked VTE after pregnancy: at least 3 months and until 6 weeks postpartum.",
        opts: { "At least 3 months": { ref: "ASH 2020; ESC 2019" } } },
      9: { teach: "High-risk PE (sustained hypotension with RV dilatation): unfractionated heparin and systemic thrombolysis.",
        opts: { "High-risk PE": { ref: "ESC 2019" } } }
    }
  });

  U("pancreatitis-ara", {
    objectives: [
      { t: "Diagnose acute pancreatitis with two of three criteria", stages: [3, 4] },
      { t: "Give moderate fluids, analgesia, thiamine and early feeding", stages: [5, 6] },
      { t: "Judge severity and manage infected necrosis", stages: [7, 8] },
      { t: "Prevent recurrence: same-admission cholecystectomy and alcohol help", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "aggressive", t: "Aggressive fluids: more overload with no benefit (WATERFALL)." },
      { id: "prophylactic-abx", t: "Prophylactic antibiotics in pancreatitis." },
      { id: "nbm", t: "Keeping patients nil by mouth until the lipase normalises." },
      { id: "early-necrosectomy", t: "Immediate open necrosectomy: step up from antibiotics and drainage." }
    ],
    stages: {
      3: { teach: "Acute pancreatitis needs two of three: typical pain, lipase or amylase over 3 times normal, and imaging. The lipase level does not predict severity.",
        opts: { "Yes: typical pain": { ref: "Revised Atlanta 2012 (Banks)" } } },
      4: { teach: "Trypsinogen activates inside acinar cells and the pancreas digests itself; inflammation spreads, causing third-space losses and a systemic response.",
        opts: { "Insulin deficiency": { why: "Insulin deficiency is a consequence, not the mechanism; enzyme activation inside the gland starts it." },
          "A stomach ulcer eroding into it": { why: "A penetrating ulcer is a different condition; alcohol triggers enzyme activation here." } } },
      5: { teach: "Moderate fluids (WATERFALL): Ringer's lactate 10 mL/kg over 2 hours if hypovolaemic, then 1.5 mL/kg/hour, reassessed often.",
        opts: { "Ringer's lactate 10 mL/kg": { ref: "WATERFALL (de-Madaria 2022)" }, "Aggressive fluids": { pit: "aggressive" } } },
      6: { teach: "Supportive care: regular paracetamol plus titrated morphine, thiamine before glucose in alcohol use, low-fat oral diet within 24–48 hours, and thromboprophylaxis. No prophylactic antibiotics.",
        opts: { "Prophylactic meropenem": { pit: "prophylactic-abx" }, "Nil by mouth until lipase is normal": { pit: "nbm" } } },
      7: { teach: "BISAP 1 without organ failure: likely mild; treat on the ward with daily checks for organ failure, and refer if it develops.",
        opts: { "ICU now": { why: "Without organ failure he does not need intensive care; daily monitoring decides." } } },
      8: { teach: "Infected necrosis (fever, rising CRP, gas in a collection): meropenem, then step-up drainage; necrosectomy only after walling-off.",
        opts: { "Infected necrosis": { ref: "PANTER step-up (van Santvoort 2010)" }, "Immediate open necrosectomy": { pit: "early-necrosectomy" } } },
      9: { teach: "Mild gallstone pancreatitis: cholecystectomy during the same admission reduces recurrent biliary events from about 1 in 6 to 1 in 20.",
        opts: { "During the same admission": { ref: "PONCHO (da Costa 2015)" } } },
      10: { teach: "Alcohol-related pancreatitis: a brief alcohol intervention and referral to alcohol services, because continued drinking causes recurrence.",
        opts: { "Lifelong antibiotics": { why: "Antibiotics do not prevent recurrence; stopping alcohol does." }, "A routine CT every month": { why: "Routine monthly CT adds radiation without changing care." },
          "Avoid all fat forever": { why: "Fat is not the cause; alcohol is, so the key step is stopping drinking." } } }
    }
  });

  /* ---------- set 8 ---------- */
  U("pneumonia-infant", {
    objectives: [
      { t: "Classify child pneumonia at the bedside with WHO danger signs", stages: [1, 8] },
      { t: "Start oxygen and weight-based antibiotics for severe pneumonia", stages: [2, 5] },
      { t: "Reassess a non-responder at 48 hours", stages: [6, 7] },
      { t: "Prevent the next pneumonia", stages: [9] }
    ],
    pitfalls: [
      { id: "xray-classify", t: "Waiting for an X-ray to classify: child pneumonia is classified at the bedside." },
      { id: "codeine", t: "Cough syrups with codeine in children." },
      { id: "wait-48", t: "Keeping the same antibiotics without reassessing at 48 hours." },
      { id: "overinvestigate", t: "Admitting or over-investigating a well child with non-severe pneumonia." }
    ],
    stages: {
      1: { teach: "Severe pneumonia: any danger sign (unable to drink or breastfeed, vomiting everything, convulsions, lethargy) or SpO₂ under 90% → admit, oxygen, injectable antibiotics.",
        opts: { "Severe pneumonia": { ref: "WHO Pocket Book 2013; Bhutan STG 2024 §12.2.1" }, "Wait for a chest X-ray": { pit: "xray-classify" } } },
      2: { teach: "Severe pneumonia: oxygen to keep SpO₂ above 90%, ampicillin 50 mg/kg 6-hourly plus gentamicin 7.5 mg/kg once daily for at least 5 days, paracetamol, and continued breastfeeding or NG feeds.",
        opts: { "Ampicillin 50 mg/kg": { ref: "WHO Pocket Book 2013" }, "Cough syrup with codeine": { pit: "codeine" } } },
      5: { teach: "An infant's chest wall is compliant, so when stiff, fluid-filled lungs make breathing hard, the lower chest sucks in: a reliable sign of increased work of breathing.",
        opts: { "Weak abdominal muscles": { why: "The abdominal muscles are not the cause; the soft chest wall is pulled in by stiff lungs." }, "Fever alone": { why: "Fever raises the breathing rate but does not cause chest indrawing." } } },
      6: { teach: "Not improving at 48 hours: think empyema (often staphylococcal), TB, HIV or a foreign body. An empyema must be drained, with cloxacillin cover for staphylococcus.",
        opts: { "Keep the same antibiotics": { pit: "wait-48" } } },
      7: { teach: "A non-responding pneumonia in a child: check for TB (Xpert on gastric aspirate, contacts), HIV and an inhaled foreign body." },
      8: { teach: "Fast breathing (40 or more at 1–5 years) with mild indrawing, no danger sign and normal SpO₂ is non-severe pneumonia: oral amoxicillin at home for 5 days (WHO 40 mg/kg twice daily; Bhutan IMNCI 25 mg/kg twice daily for 5 days; the STG gives 15 mg/kg 8-hourly and refers for chest indrawing).",
        opts: { "Non-severe pneumonia": { ref: "WHO 2024 pneumonia guideline; Bhutan IMNCI 2025" }, "Chest X-ray and bloods": { pit: "overinvestigate" }, "Admit for IV ampicillin": { pit: "overinvestigate", why: "Without danger signs and with normal SpO₂ she can be treated at home." } } },
      9: { teach: "Prevention: Hib and pneumococcal vaccination, exclusive breastfeeding to 6 months and continued, and cleaner indoor air.",
        opts: { "Nothing can prevent pneumonia": { why: "Vaccines, breastfeeding and clean air prevent much child pneumonia." } } }
    }
  });

  U("sam-gasa", {
    objectives: [
      { t: "Classify complicated SAM and explain reductive adaptation", stages: [2, 4] },
      { t: "Treat hypoglycaemia, hypothermia, infection and dehydration the SAM way", stages: [3, 5, 6, 9] },
      { t: "Feed and give micronutrients safely", stages: [7, 8] },
      { t: "Find the cause and move to rehabilitation", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "ors", t: "Standard ORS or fast IV boluses in SAM: heart failure." },
      { id: "iron-early", t: "Iron during stabilisation: it feeds infection." },
      { id: "refeed", t: "Feeding too much too fast: refeeding syndrome." },
      { id: "no-abx", t: "No antibiotics without fever: infection is often silent in SAM." }
    ],
    stages: {
      2: { teach: "Complicated SAM needs inpatient care: a danger sign, failed appetite test, hypothermia, hypoglycaemia or oedema. Marasmus has no oedema.",
        opts: { "Complicated SAM": { ref: "WHO Pocket Book 2013; WHO SAM update 2013" } } },
      3: { teach: "Steps 1–2: give 50 mL of 10% glucose orally or by NG now, warm her skin-to-skin, and start F-75 every 2 hours, day and night." },
      4: { teach: "Reductive adaptation: a slow metabolism, weak heart and limited liver capacity mean standard fluids, iron and large feeds can cause heart failure and refeeding syndrome.",
        opts: { "She is allergic to milk": { why: "Milk allergy is not the issue; her body has slowed down and cannot handle normal loads." },
          "Her kidneys work too well": { why: "Her kidneys are weak, not too strong; they cannot handle salt and fluid loads." }, "Normal treatment is fine": { pit: "refeed" } } },
      5: { teach: "Complicated SAM: antibiotics for all, as infection is often silent: ampicillin 50 mg/kg 6-hourly for 2 days then oral amoxicillin, plus gentamicin 7.5 mg/kg daily.",
        opts: { "Ampicillin 50 mg/kg": { ref: "WHO Pocket Book 2013" }, "No antibiotics without fever": { pit: "no-abx" } } },
      6: { teach: "Dehydration in SAM: ReSoMal 5 mL/kg every 30 minutes for 2 hours, then 5–10 mL/kg/hour; IV fluid only for shock.",
        opts: { "Standard ORS freely": { pit: "ors" } } },
      7: { teach: "F-75 at 130 mL/kg/day (100 mL/kg/day with severe oedema), in 12 two-hourly feeds; F-100 only in rehabilitation.",
        opts: { "F-100 at 200 mL/kg/day": { pit: "refeed" } } },
      8: { teach: "Give folic acid, zinc and copper now; iron only once she is gaining weight; vitamin A only with eye signs, measles or no recent dose; transfuse only for Hb under 4 (or under 6 with distress).",
        opts: { "Start iron today": { pit: "iron-early" } } },
      9: { teach: "Shock in SAM: 15 mL/kg IV over 1 hour (Ringer's with 5% dextrose), watching breathing and pulse for overload. No fast boluses.",
        opts: { "20 mL/kg bolus": { pit: "ors" } } },
      10: { teach: "Look for the cause: TB, HIV, congenital heart disease, and neglect or food insecurity." },
      11: { teach: "Once appetite returns, rehabilitation: F-100 or RUTF for catch-up growth (over 10 g/kg/day), add iron, stimulation and play, and follow-up." }
    }
  });

  U("rabies-bite", {
    objectives: [
      { t: "Categorise the exposure and wash the wound", stages: [2, 3] },
      { t: "Infiltrate immunoglobulin into the wounds at the right dose", stages: [4, 5] },
      { t: "Give the intradermal vaccine schedule and handle missed doses", stages: [6, 9] },
      { t: "Add antibiotics where needed, notify, and know the special situations", stages: [7, 8, 10] }
    ],
    pitfalls: [
      { id: "watch-dog", t: "Delaying PEP to watch or test the dog." },
      { id: "suture", t: "Primary suturing of a bite wound before immunoglobulin." },
      { id: "buttock", t: "Injecting immunoglobulin into the buttock instead of the wounds." },
      { id: "child-dose", t: "Halving the vaccine for a child: the dose is the same at every age." }
    ],
    stages: {
      2: { teach: "WHO categories: I licks on intact skin (no PEP); II nibbling or scratches without bleeding (vaccine); III bites or scratches that bleed, or licks on broken skin or mucosa (vaccine plus immunoglobulin).",
        opts: { "Category III": { ref: "WHO 2018 position paper; Bhutan rabies guideline 2023" }, "Cannot say until the dog": { pit: "watch-dog" } } },
      3: { teach: "Wash and flush every wound with soap and running water for about 15 minutes, then an antiseptic; no primary suturing.",
        opts: { "Suture the cheek": { pit: "suture" } } },
      4: { teach: "Once the virus enters a nerve, antibody cannot reach it: immunoglobulin must neutralise virus in the wound before it gets there. Bites near the head travel fastest.",
        opts: { "Because IM injections hurt": { why: "The route is chosen to neutralise virus at the wound, not for comfort." }, "To stop bleeding": { why: "Immunoglobulin does not stop bleeding; it neutralises virus in the wound." } } },
      5: { teach: "ERIG 40 IU/kg (maximum 3,000 IU), infiltrated into and around every wound: 22 kg = 880 IU (about 2.9 mL of 300 IU/mL), diluted if needed to cover all wounds.",
        opts: { "880 IU, about": { ref: "Bhutan rabies guideline 2023" }, "880 IU into the buttock": { pit: "buttock" } } },
      6: { teach: "Intradermal vaccine: 0.1 mL at 2 sites on days 0, 3 and 7, the same dose at every age. Never wait for the dog.",
        opts: { "0.1 mL intradermal": { ref: "WHO 2018; Bhutan rabies guideline 2023" }, "Half the adult dose": { pit: "child-dose" }, "Wait to see if the dog": { pit: "watch-dog" } } },
      7: { teach: "Deep punctures and hand or face bites: co-amoxiclav prophylaxis for 3–5 days, and check tetanus. No skin test before ERIG, but keep IM adrenaline ready.",
        opts: { "IV meropenem": { why: "Meropenem is a Reserve antibiotic; co-amoxiclav covers dog-bite organisms." } } },
      8: { teach: "Exposure to a probable rabid animal is notified at once through NEWARS.",
        opts: { "Nothing": { why: "Rabies exposures are notifiable so the animal and other exposed people can be traced." },
          "Repeat the vaccine monthly": { why: "The schedule is days 0, 3 and 7; extra doses add nothing." } } },
      9: { teach: "A missed dose: give it now and continue the schedule; never restart.",
        opts: { "Restart from day 0": { why: "Restarting wastes doses; the immune response continues from the doses already given." },
          "Give double dose": { why: "A double dose is not needed; give the missed dose and continue." } } },
      10: { teach: "Rodent bites need no rabies PEP; late presenters still get full PEP (the incubation can be long); previously vaccinated people need only a booster on days 0 and 3; pregnancy is not a contraindication." }
    }
  });

  U("gbs-farmer", {
    objectives: [
      { t: "Recognise GBS and its mechanism", stages: [3, 4, 8] },
      { t: "Refer to ICU before breathing fails", stages: [5] },
      { t: "Give IVIg or plasma exchange correctly, with full supportive care", stages: [6, 7] },
      { t: "Report AFP in children and counsel on recovery", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "ward", t: "Keeping a patient with falling VC on the ward overnight." },
      { id: "steroids-gbs", t: "Steroids for GBS: no benefit; oral steroids worsen outcome." },
      { id: "combine", t: "Plasma exchange followed by IVIg: do not combine." },
      { id: "afp", t: "Not reporting acute flaccid paralysis in a child under 15." }
    ],
    stages: {
      3: { teach: "GBS: ascending symmetrical weakness with absent reflexes, often after an infection; bulbar weakness and a falling single-breath count or VC mean threatened respiratory failure.",
        opts: { "Guillain–Barré syndrome": { ref: "Leonhard 2019 (Nat Rev Neurol)" } } },
      4: { teach: "Molecular mimicry: antibodies made against an infection (classically Campylobacter) cross-react with nerve gangliosides and damage the peripheral nerves.",
        opts: { "Dehydration damaged the nerves": { why: "Dehydration does not damage nerves; the immune response to the infection does." },
          "The bacteria invaded the spinal cord": { why: "There is no direct invasion; antibodies attack the peripheral nerves." } } },
      5: { teach: "Refer to ICU early when the single-breath count is under 15, VC under 1 L, there is bulbar weakness or rapid progression: about 1 in 5 need ventilation in the first week.",
        opts: { "Refer now to the ICU": { ref: "Leonhard 2019" }, "General ward": { pit: "ward" } } },
      6: { teach: "Unable to walk 10 m within 2 weeks of onset: IVIg 0.4 g/kg daily for 5 days (60 kg = 24 g a day), or plasma exchange within 4 weeks. Not steroids, and not both.",
        opts: { "IVIg 0.4 g/kg": { ref: "Leonhard 2019" }, "IV methylprednisolone": { pit: "steroids-gbs" }, "Plasma exchange followed by IVIg": { pit: "combine" } } },
      7: { teach: "Supportive care: early intubation before exhaustion, cardiac monitoring for autonomic swings, DVT prophylaxis and nursing care, neuropathic pain treatment, early physiotherapy, and talk to the patient." },
      8: { teach: "Doubt GBS with a sensory level, early bladder dysfunction, CSF cells over 50/µL, or brisk reflexes with extensor plantars: think of the spinal cord or infection.",
        opts: { "Absent reflexes": { why: "Absent reflexes are typical of GBS and support the diagnosis." } } },
      9: { teach: "Any child under 15 with acute flaccid paralysis is reported as AFP the same day, with two stool samples at least 24 hours apart, for polio surveillance.",
        opts: { "Report as acute flaccid paralysis": { ref: "Bhutan VPD surveillance guideline" }, "Nothing: GBS is not notifiable": { pit: "afp" } } },
      10: { teach: "GBS is monophasic: weakness peaks within about 2 weeks, then recovers over weeks to months; about 80% walk independently at 6 months (mortality 3–10%)." }
    }
  });

})();
