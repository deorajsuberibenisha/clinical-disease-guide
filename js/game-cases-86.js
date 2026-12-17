/* Clinical Quest cases, set 86 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   hepatitis B in pregnancy, penicillin allergy label, heparin-induced thrombocytopenia, postnatal check, fragility fracture.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Hepatitis B in pregnancy ===================== */
  add({
    id: "hbv-pregnancy-high-load", chapter: "hepatitis-b-pregnancy", chapterTitle: "Hepatitis B in pregnancy",
    title: "Positive at booking", teaser: "A 27-year-old is HBsAg positive at her 16-week booking. Her viral load decides tenofovir, and the first 24 hours of her baby's life decide the rest.", specialty: "Obstetrics", hue: 75, level: 3, diff: 3, band: 3,
    badge: "Birth Dose Within 24 Hours", diagnosis: "Chronic hepatitis B in pregnancy with high viral load",
    patient: "Woman, 27, G2P1, 16 weeks", setting: "District hospital ANC, Samtse",
    vitals: { BP: "112/70", HR: "80", T: "36.7 °C", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Work up an HBsAg-positive mother", stages: [3] },
      { t: "Start tenofovir at the right time and dose", stages: [4] },
      { t: "Protect the newborn and support breastfeeding", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Tenofovir dose errors." },
      { id: "late-vaccine", t: "Delaying the birth dose." },
      { id: "no-bf", t: "Stopping breastfeeding." }
    ],
    intro: "<p>A 27-year-old at <b>16 weeks</b> has a positive <b>HBsAg</b> at booking. She feels well. Her first child, aged 4, has never been tested.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Symptoms of liver disease", a: "None.", k: "ok", why: "Most mothers with chronic HBV are well.", sec: "presentation" },
        { t: "Family", a: "<b>Husband and 4-year-old never tested.</b>", k: "key", why: "Partner and children should be tested and vaccinated.", sec: "presentation" },
        { t: "HIV status", a: "Negative at booking.", k: "ok", why: "HIV/HCV are tested in HBsAg-positive mothers.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Liver signs", a: "<b>No jaundice, no hepatomegaly.</b>", k: "key", why: "Looks for active liver disease.", sec: "presentation" },
        { t: "Fundal height", a: "Appropriate for 16 weeks.", k: "low", why: "Routine ANC.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HBV DNA (national laboratory)", tier: 3, tat: 10080, a: "<b>3,500,000 IU/mL.</b>", k: "key", why: "Viral load ≥ 200,000 IU/mL means tenofovir from 28 weeks; send early so results are back by 28 weeks.", sec: "invest" },
        { t: "HBeAg", tier: 2, tat: 1440, a: "Positive.", k: "ok", why: "Used if DNA is unavailable.", sec: "invest" },
        { t: "ALT", tier: 2, tat: 60, a: "<b>32 U/L.</b>", k: "key", why: "ALT each trimester to detect a flare.", sec: "invest" }
      ] },
      { type: "choose", tag: "Work-up", q: "What does she need now?", sec: "presentation",
        teach: "HBsAg positive at booking: LFT, HBV DNA or HBeAg (by 24–28 weeks), HIV/HCV, liver ultrasound if indicated; partner and children tested and vaccinated.",
        options: [
          { t: "LFT, HBV DNA early, HIV/HCV; test and vaccinate husband and child", ok: true, why: "Completes her assessment and protects the family.", ref: "WHO 2020; HBV in pregnancy chapter" },
          { t: "Nothing until delivery", ok: false, harm: 30, why: "Viral load must be known by 28 weeks to decide tenofovir." },
          { t: "Advise termination", ok: false, harm: 35, why: "Transmission is preventable with tenofovir and vaccine." },
          { t: "Start interferon", ok: false, harm: 25, why: "Tenofovir is the drug used in pregnancy." }
        ] },
      { type: "choose", tag: "Tenofovir", q: "HBV DNA 3.5 million IU/mL. Plan?", sec: "manage", heal: 15,
        teach: "Mothers with HBV DNA ≥ 200,000 IU/mL (or HBeAg positive if DNA unavailable) take tenofovir 300 mg daily from 28 weeks until at least birth (WHO 2020). It is safe in pregnancy and breastfeeding.",
        options: [
          { t: "Tenofovir 300 mg daily from 28 weeks until at least birth", ok: true, why: "Lowering viral load before delivery reduces transmission despite vaccine.", ref: "WHO 2020" },
          { t: "Tenofovir 3000 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 300 mg daily." },
          { t: "No tenofovir — the vaccine is enough", ok: false, harm: 25, why: "With high load, vaccine alone fails more often." },
          { t: "Start tenofovir only after delivery", ok: false, harm: 25, why: "It must lower the load before birth, from 28 weeks." }
        ] },
      { type: "choose", tag: "Newborn", scene: "<p>She delivers a healthy girl at 39 weeks at 2 a.m.</p>", q: "Newborn plan?", sec: "manage", heal: 10,
        teach: "All infants get hepatitis B vaccine with a timely birth dose (within 24 hours); add HBIG where available; complete the schedule; test the infant (HBsAg/anti-HBs) at 9–12 months.",
        options: [
          { t: "Hepatitis B vaccine birth dose within 24 h + HBIG where available; complete schedule; test at 9–12 months", ok: true, why: "Timely birth dose prevents most mother-to-child transmission.", ref: "WHO 2020; Bhutan EPI" },
          { t: "Vaccine at the 6-week clinic", ok: false, harm: 35, pit: "late-vaccine", why: "Infection in infancy usually becomes chronic; the birth dose must be within 24 h." },
          { t: "HBIG only, no vaccine", ok: false, harm: 30, why: "The vaccine is essential; HBIG adds protection." },
          { t: "Test the baby first, then vaccinate if negative", ok: false, harm: 30, pit: "late-vaccine", why: "Testing delays the birth dose." }
        ] },
      { type: "choose", tag: "Breastfeed", q: "She asks if she can breastfeed.", sec: "drugs",
        teach: "Breastfeeding is encouraged; tenofovir is safe in breastfeeding. Mothers with active disease continue tenofovir long term.",
        options: [
          { t: "Yes — breastfeed; tenofovir is safe; review her own liver long term", ok: true, why: "Breastfeeding does not add meaningful risk once the baby is vaccinated.", ref: "WHO 2020" },
          { t: "No — formula only", ok: false, harm: 25, pit: "no-bf", why: "Breastfeeding is safe and protective." },
          { t: "Only after the baby's 9-month test", ok: false, harm: 20, pit: "no-bf", why: "There is no need to delay breastfeeding until the test." },
          { t: "Stop tenofovir to breastfeed", ok: false, harm: 15, why: "Tenofovir is safe in breastfeeding." }
        ] }
    ],
    debrief: `<ul><li><b>HBsAg for all</b> at booking; DNA/HBeAg by 24–28 weeks.</li>
      <li><b>DNA ≥ 200,000 IU/mL</b> (or HBeAg+): tenofovir 300 mg daily from 28 weeks.</li>
      <li><b>Birth dose within 24 h</b> + HBIG where available.</li>
      <li><b>Breastfeed.</b> Test and vaccinate the family.</li></ul>`
  });

  /* ===================== 2. Penicillin allergy label ===================== */
  add({
    id: "penicillin-label-rhd-girl", chapter: "penicillin-allergy", chapterTitle: "Penicillin allergy label",
    title: "'Allergic to penicillin' — really?", teaser: "A 19-year-old with rheumatic heart disease is due for benzathine penicillin, but her card says 'penicillin allergy'. She vomited amoxicillin as a child. A wrong label could cost her a valve.", specialty: "Clinical pharmacology", hue: 150, level: 3, diff: 2, band: 3,
    badge: "Question the Label", diagnosis: "Incorrect penicillin allergy label (intolerance)",
    patient: "Woman, 19, rheumatic heart disease", setting: "District hospital OPD, Trongsa",
    vitals: { HR: "84", BP: "108/68", T: "36.6 °C", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Take a proper allergy history", stages: [3] },
      { t: "Remove or keep the label correctly", stages: [4, 5] },
      { t: "Never rechallenge severe reactions", stages: [6] }
    ],
    pitfalls: [
      { id: "accept-label", t: "Accepting a wrong label." },
      { id: "rechallenge", t: "Rechallenging after SJS." }
    ],
    intro: "<p>A 19-year-old with <b>rheumatic heart disease</b> needs <b>benzathine penicillin</b> prophylaxis. Her card says <b>'Allergy: penicillin'</b>. Her mother says she <b>vomited after amoxicillin</b> aged 5.</p>",
    stages: [
      { type: "history", q: "Ask exactly what happened.", items: [
        { t: "Reaction details", a: "<b>Vomited twice after the first dose; no rash, swelling or breathing problem.</b>", k: "key", why: "Nausea and vomiting are intolerance, not allergy.", sec: "ddx" },
        { t: "Timing and treatment", a: "<b>14 years ago; no treatment needed.</b>", k: "key", why: "Time since reaction and treatment needed are part of PEN-FAST.", sec: "presentation" },
        { t: "Later exposures", a: "Unknown.", k: "ok", why: "Later tolerance would support removing the label.", sec: "presentation" },
        { t: "Family history", a: "Brother 'allergic'.", k: "low", why: "Family history alone is not allergy.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Heart", a: "Mitral regurgitation murmur.", k: "key", why: "Rheumatic heart disease makes penicillin prophylaxis essential.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Skin testing", tier: 3, tat: 10080, a: "Not available in Bhutan.", k: "low", why: "Specialist-led challenge is at JDWNRH.", sec: "invest" },
        { t: "PEN-FAST score", tier: 1, tat: 2, a: "<b>0 — low risk.</b>", k: "key", why: "PEN-FAST < 3 = low risk (~96% tolerate).", sec: "invest" }
      ] },
      { type: "choose", tag: "Interpret", q: "Is she allergic?", sec: "ddx",
        teach: "GI upset is intolerance, not allergy. Childhood viral rashes, intolerance and family history are often mislabelled as allergy. PEN-FAST < 3 = low risk.",
        options: [
          { t: "No — vomiting is intolerance; PEN-FAST 0 (low risk)", ok: true, why: "No allergic features; the label is wrong.", ref: "PEN-FAST; NICE" },
          { t: "Yes — any reaction is an allergy", ok: false, harm: 30, pit: "accept-label", why: "Accepting a wrong label deprives her of penicillin." },
          { t: "Yes — her brother is allergic", ok: false, harm: 20, why: "Family history alone is not allergy." },
          { t: "Unclear — switch to erythromycin forever", ok: false, harm: 25, pit: "accept-label", why: "Penicillin is the only effective prophylaxis; question the label." }
        ] },
      { type: "choose", tag: "Act", q: "What do you do?", sec: "manage", heal: 15,
        teach: "Document accurately (NICE). Intolerance → remove the label. Low risk: supervised oral amoxicillin challenge where possible (PALACE), with adrenaline ready. Benzathine penicillin is essential in Bhutan for rheumatic fever prophylaxis.",
        options: [
          { t: "Remove the label after a supervised oral amoxicillin challenge with adrenaline ready; then benzathine penicillin; update card and notes", ok: true, why: "A direct oral challenge safely removes a low-risk label.", ref: "PALACE; NICE; Bhutan note" },
          { t: "Keep the label and skip prophylaxis", ok: false, harm: 35, pit: "accept-label", why: "Without prophylaxis rheumatic fever recurs and damages her valves." },
          { t: "Give benzathine without asking anything", ok: false, harm: 15, why: "Assess and record first; a challenge is safer." },
          { t: "Skin test before every dose", ok: false, harm: 10, why: "Skin testing is not available and not needed for low risk." }
        ] },
      { type: "choose", tag: "Hives", scene: "<p>Another patient had <b>hives 2 years ago</b> after amoxicillin and <b>needed an antihistamine</b>.</p>", q: "Plan?", sec: "scenarios",
        teach: "Hives within 5 years that needed treatment: PEN-FAST 3 — avoid and refer for specialist assessment. Refer after anaphylaxis, severe skin reactions, or when a beta-lactam is needed.",
        options: [
          { t: "PEN-FAST 3 — avoid penicillin; refer for specialist challenge if a beta-lactam is needed", ok: true, why: "Not low risk, so challenge is specialist-led.", ref: "PEN-FAST; NICE" },
          { t: "Oral challenge in OPD today", ok: false, harm: 25, why: "PEN-FAST 3 is not low risk." },
          { t: "Remove the label — hives don't matter", ok: false, harm: 30, why: "Hives are a true allergic reaction." },
          { t: "Benzathine injection now", ok: false, harm: 35, why: "Risk of anaphylaxis with an injected long-acting drug." }
        ] },
      { type: "choose", tag: "SJS", scene: "<p>A third patient had <b>Stevens–Johnson syndrome</b> after amoxicillin.</p>", q: "Plan?", sec: "scenarios",
        teach: "SJS/TEN or DRESS after penicillin: never rechallenge. Record clearly. Alternatives: azithromycin, doxycycline, co-trimoxazole (expert opinion).",
        options: [
          { t: "Never rechallenge; record clearly; use an alternative", ok: true, why: "Rechallenge after SJS can be fatal.", ref: "NICE; chapter" },
          { t: "Oral challenge to check", ok: false, harm: 40, pit: "rechallenge", why: "Never rechallenge after SJS." },
          { t: "Remove label after 10 years", ok: false, harm: 35, pit: "rechallenge", why: "Severe skin reactions are lifelong." },
          { t: "Desensitise in OPD", ok: false, harm: 35, pit: "rechallenge", why: "SJS is a contraindication to rechallenge." }
        ] }
    ],
    debrief: `<ul><li><b>Ask what happened:</b> GI upset = intolerance.</li>
      <li><b>PEN-FAST < 3</b> = low risk; supervised oral challenge removes the label.</li>
      <li><b>Hives needing treatment</b> → avoid, refer.</li>
      <li><b>SJS/DRESS</b> → never again.</li>
      <li>Benzathine penicillin is essential in Bhutan — don't let a wrong label take it away.</li></ul>`
  });

  /* ===================== 3. HIT ===================== */
  add({
    id: "hit-day7-heparin", chapter: "heparin-induced-thrombocytopenia", chapterTitle: "Heparin-Induced Thrombocytopenia (HIT)",
    title: "Platelets falling, leg swelling", teaser: "Day 7 of heparin for a 68-year-old man: platelets have fallen from 250 to 90 and his other leg is now swollen. The danger is clotting, not bleeding.", specialty: "Haematology", hue: 355, level: 3, diff: 3, band: 3,
    badge: "Stop Every Drop of Heparin", diagnosis: "Heparin-induced thrombocytopenia with new DVT",
    patient: "Man, 68", setting: "District hospital medical ward, Gelephu",
    vitals: { HR: "96", BP: "136/82", RR: "18", SpO2: "96%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise HIT with the 4Ts", stages: [3] },
      { t: "Stop all heparin and start a non-heparin anticoagulant", stages: [4] },
      { t: "Avoid platelets and early warfarin", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "lmwh", t: "Switching to LMWH." },
      { id: "platelets", t: "Giving platelets." },
      { id: "warfarin-early", t: "Starting warfarin early." }
    ],
    intro: "<p>A 68-year-old has been on <b>unfractionated heparin for 7 days</b> for a left-leg DVT. Today his <b>platelets are 90</b> (250 on admission) and his <b>right leg</b> is newly swollen.</p>",
    stages: [
      { type: "history", q: "Ask and review the chart.", items: [
        { t: "Heparin timing", a: "<b>Started 7 days ago; flushes in his cannula too.</b>", k: "key", why: "HIT typically appears 5–10 days after starting heparin.", sec: "glance" },
        { t: "Bleeding", a: "None.", k: "ok", why: "HIT causes thrombosis, not bleeding.", sec: "overview" },
        { t: "Sepsis or new drugs", a: "No fever; no new drugs.", k: "ok", why: "Sepsis/DIC and other drugs are alternatives.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Right leg", a: "<b>Swollen, tender calf.</b>", k: "key", why: "New thrombosis in HIT.", sec: "presentation" },
        { t: "Skin, chest", a: "No petechiae; chest clear.", k: "ok", why: "Looks for bleeding and PE.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Serial platelets", tier: 2, tat: 60, a: "<b>250 → 90 (fall 64%).</b>", k: "key", why: "A fall > 50% fits HIT.", sec: "invest" },
        { t: "Clotting screen", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Normal clotting makes DIC unlikely.", sec: "ddx" },
        { t: "PF4–heparin antibody", tier: 3, tat: 10080, a: "Not available locally.", k: "low", why: "Use the 4Ts score and act clinically.", sec: "invest" }
      ] },
      { type: "choose", tag: "4Ts", q: "Probability of HIT?", sec: "glance",
        teach: "4Ts: Thrombocytopenia (> 50% fall), Timing (5–10 days), Thrombosis (new clot), oTher cause (none). 0–3 low, 4–5 intermediate, 6–8 high. Danger is thrombosis.",
        options: [
          { t: "High 4Ts: > 50% fall, day 7, new clot, no other cause", ok: true, why: "All four features point strongly to HIT.", ref: "Merck: HIT" },
          { t: "Low — he isn't bleeding", ok: false, harm: 30, why: "HIT causes clots, not bleeding." },
          { t: "Dilution — recheck next week", ok: false, harm: 30, why: "Dilution causes an early fall that recovers." },
          { t: "ITP — give steroids", ok: false, harm: 20, why: "Timing after heparin and new clot point to HIT." }
        ] },
      { type: "choose", tag: "Act", q: "Management?", sec: "manage", heal: 15,
        teach: "Stop all heparin — including LMWH and line flushes. Start a non-heparin anticoagulant: argatroban, bivalirudin, fondaparinux, apixaban or rivaroxaban (Merck). Apixaban is on the NEML.",
        options: [
          { t: "Stop all heparin including flushes; start apixaban (non-heparin anticoagulant)", ok: true, why: "Removes the trigger and treats the clotting state.", ref: "Merck; Bhutan note" },
          { t: "Switch to enoxaparin", ok: false, harm: 35, pit: "lmwh", why: "LMWH must not be used in HIT." },
          { t: "Stop heparin and give no anticoagulant", ok: false, harm: 30, why: "HIT keeps forming clots; a non-heparin anticoagulant is needed." },
          { t: "Continue heparin with more frequent platelet counts", ok: false, harm: 40, why: "Continuing heparin drives the thrombosis." }
        ] },
      { type: "choose", tag: "Platelets", q: "The nurse asks for a platelet transfusion as the count is 90.", sec: "pearls",
        teach: "No routine platelet transfusion in HIT — avoid unless bleeding.",
        options: [
          { t: "No — platelets are not routine in HIT unless bleeding", ok: true, why: "Merck: platelet transfusion is not routine in HIT; avoid unless bleeding.", ref: "Merck: HIT" },
          { t: "Yes — 4 units now", ok: false, harm: 30, pit: "platelets", why: "Not routine; may worsen thrombosis." },
          { t: "Yes — and restart heparin", ok: false, harm: 40, pit: "platelets", why: "Platelets are not routine and heparin must stay stopped." },
          { t: "Give FFP instead", ok: false, harm: 20, why: "Clotting is normal; FFP is not indicated." }
        ] },
      { type: "choose", tag: "Later", q: "He wants to go home on warfarin now. Plan?", sec: "manage",
        teach: "Warfarin only after platelet recovery. Daily platelets until recovery; record 'heparin-induced thrombocytopenia' as an allergy.",
        options: [
          { t: "Warfarin only after platelets recover; record HIT as an allergy", ok: true, why: "Merck advises warfarin only after platelet recovery; the allergy label prevents re-exposure.", ref: "Merck: HIT" },
          { t: "Start warfarin today", ok: false, harm: 30, pit: "warfarin-early", why: "Warfarin only after platelet recovery." },
          { t: "Heparin again next admission is fine", ok: false, harm: 30, why: "Record HIT as an allergy." },
          { t: "No further anticoagulation", ok: false, harm: 20, why: "He has DVTs that need treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Platelets fall > 50%, 5–10 days after heparin</b> → 4Ts.</li>
      <li><b>Danger is thrombosis.</b></li>
      <li><b>Stop all heparin</b> (flushes, LMWH); non-heparin anticoagulant (apixaban on NEML).</li>
      <li><b>No routine platelets;</b> warfarin only after recovery; record as allergy.</li></ul>`
  });

  /* ===================== 4. Postnatal check ===================== */
  add({
    id: "postnatal-day-check-ara-eggs", chapter: "postnatal-care", chapterTitle: "Postnatal care of the mother",
    title: "Ara with eggs on day 3", teaser: "A health assistant brings you a day-3 postnatal mother: sore perineum, tearful, being fed ara with eggs. Run the danger-sign check — then she comes back on day 8 with a fever.", specialty: "Obstetrics", hue: 315, level: 3, diff: 2, band: 3,
    badge: "Danger Signs Every Contact", diagnosis: "Routine postnatal care; puerperal sepsis on day 8",
    patient: "Woman, 25, P2, day 3", setting: "District hospital postnatal ward, Tsirang",
    vitals: { T: "36.9 °C", HR: "84", BP: "124/78", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Check the danger signs at every contact", stages: [3] },
      { t: "Give safe analgesia and respectful advice", stages: [4] },
      { t: "Recognise sepsis and plan contraception", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Analgesic dose errors." },
      { id: "stop-bf", t: "Stopping breastfeeding for medicines." },
      { id: "miss-sepsis", t: "Missing puerperal sepsis." }
    ],
    intro: "<p>A 25-year-old is <b>3 days after a vaginal birth</b> with a sutured tear. Her perineum is sore, she cried this morning, and her family is feeding her <b>ara with eggs</b> as tradition.</p>",
    stages: [
      { type: "history", q: "Ask the danger-sign questions.", items: [
        { t: "Bleeding, fever, foul lochia", a: "<b>Lochia red, moderate; no fever, no smell.</b>", k: "key", why: "Heavy bleeding and foul lochia are danger signs.", sec: "glance" },
        { t: "Headache, fits, breathlessness, calf pain", a: "<b>None.</b>", k: "key", why: "Pre-eclampsia and VTE danger signs.", sec: "glance" },
        { t: "Mood and thoughts of harm", a: "Tearful on day 3; no thoughts of harm.", k: "ok", why: "Baby blues on days 3–10 resolve by 2 weeks.", sec: "overview" },
        { t: "Feeding", a: "Breastfeeding well.", k: "ok", why: "Feeding is part of every check.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Uterus and lochia", a: "<b>Firm, at the umbilicus less 3 fingers; normal lochia.</b>", k: "key", why: "Involution on track.", sec: "presentation" },
        { t: "Perineum", a: "Sutures intact, mild swelling.", k: "ok", why: "Healing by 2–3 weeks.", sec: "overview" },
        { t: "Calves, BP, breasts", a: "Normal.", k: "ok", why: "Completes the postnatal check.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb", tier: 2, tat: 30, a: "<b>9.8 g/dL.</b>", k: "key", why: "Anaemia needs iron with folic acid.", sec: "manage" }
      ] },
      { type: "choose", tag: "Screen", q: "Which danger signs must be checked at every postnatal contact?", sec: "glance",
        teach: "Danger signs: heavy bleeding, fever/foul lochia, severe headache or fits, calf pain or breathlessness, thoughts of harm. Then BP, Hb, uterus, perineum, bladder and breasts. MCH contacts: within 24 h, day 3, week 1–2 and 6 weeks.",
        options: [
          { t: "Bleeding, fever/foul lochia, headache/fits, calf pain/breathlessness, thoughts of harm", ok: true, why: "These are the killers: PPH, sepsis, pre-eclampsia, VTE, suicide.", ref: "Bhutan STG; Merck" },
          { t: "Only the baby's weight", ok: false, harm: 25, why: "The mother's danger signs must be checked too." },
          { t: "Only bleeding", ok: false, harm: 20, why: "Sepsis, pre-eclampsia, VTE and depression also kill." },
          { t: "Nothing if she looks well", ok: false, harm: 25, why: "Danger signs are asked every contact." }
        ] },
      { type: "choose", tag: "Comfort", q: "Analgesia and advice?", sec: "drugs", heal: 15,
        teach: "Paracetamol 1 g four times daily and ibuprofen 400 mg three times daily are safe in breastfeeding. Ferrous with folic acid twice daily if anaemic. Respect confinement customs but advise against alcohol and encourage iron-rich foods.",
        options: [
          { t: "Paracetamol 1 g QDS + ibuprofen 400 mg TDS; iron + folic acid; eggs yes, ara no; continue breastfeeding", ok: true, why: "Safe analgesia, treats anaemia, and respectful advice on custom.", ref: "Merck; Bhutan note" },
          { t: "Paracetamol 10 g four times daily", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 1 g four times daily." },
          { t: "Stop breastfeeding while on ibuprofen", ok: false, harm: 20, pit: "stop-bf", why: "Both are safe in breastfeeding." },
          { t: "Ara helps milk — continue", ok: false, harm: 20, why: "Advise against alcohol while respecting the tradition of eggs." }
        ] },
      { type: "choose", tag: "Day 8", scene: "<p>On <b>day 8</b> she returns: <b>T 38.8 °C, HR 118</b>, foul-smelling lochia, tender uterus.</p>", q: "What now?", sec: "ddx",
        teach: "Fever with foul lochia and a tender uterus = endometritis/puerperal sepsis — treat as sepsis (see puerperal sepsis page). Days 2–10 are the peak for sepsis, pre-eclampsia and VTE.",
        options: [
          { t: "Puerperal sepsis: admit, cultures, IV antibiotics per the puerperal sepsis protocol, fluids", ok: true, why: "Fever, foul lochia and uterine tenderness mean sepsis.", ref: "Bhutan STG; puerperal sepsis chapter" },
          { t: "Normal lochia smell — reassure", ok: false, harm: 35, pit: "miss-sepsis", why: "Foul lochia with fever is sepsis." },
          { t: "Paracetamol and review in a week", ok: false, harm: 35, pit: "miss-sepsis", why: "Sepsis can kill within days." },
          { t: "Treat as mastitis", ok: false, harm: 20, why: "The uterus is the source." }
        ] },
      { type: "choose", tag: "6 weeks", q: "At 6 weeks she is breastfeeding and wants contraception.", sec: "drugs",
        teach: "While breastfeeding: DMPA 150 mg IM every 3 months (from 6 weeks if breastfeeding), implant, progestin-only pill or IUD (immediately after placenta or after 4–6 weeks).",
        options: [
          { t: "DMPA 150 mg IM every 3 months, implant, POP or IUD — her choice", ok: true, why: "Progestin methods and IUD are safe while breastfeeding.", ref: "Merck" },
          { t: "DMPA 1500 mg IM", ok: false, harm: 30, pit: "dose-error", why: "Tenfold error: 150 mg every 3 months." },
          { t: "No contraception — breastfeeding protects fully", ok: false, harm: 20, why: "Ovulation can return; offer contraception." },
          { t: "Stop breastfeeding to start contraception", ok: false, harm: 20, pit: "stop-bf", why: "Several methods are safe with breastfeeding." }
        ] }
    ],
    debrief: `<ul><li><b>Danger signs every contact:</b> bleeding, fever/foul lochia, headache/fits, calf/chest, thoughts of harm.</li>
      <li><b>Paracetamol 1 g QDS + ibuprofen 400 mg TDS</b> — safe in breastfeeding.</li>
      <li><b>Days 2–10:</b> sepsis, pre-eclampsia, VTE.</li>
      <li><b>Contraception:</b> DMPA 150 mg 3-monthly, implant, POP, IUD.</li>
      <li>Respect confinement; eggs yes, ara no.</li></ul>`
  });

  /* ===================== 5. Fragility fracture ===================== */
  add({
    id: "osteoporosis-wrist-trip", chapter: "osteoporosis-adult", chapterTitle: "Osteoporosis & Fragility Fractures",
    title: "A trip at home, a broken wrist", teaser: "A 68-year-old woman broke her wrist tripping over a rug. The cast fixes the wrist; your job is to prevent the hip fracture that comes next.", specialty: "Medicine", hue: 40, level: 3, diff: 2, band: 3,
    badge: "First Fracture, Last Warning", diagnosis: "Fragility fracture (osteoporosis)",
    patient: "Woman, 68", setting: "District hospital orthopaedic OPD, Paro",
    vitals: { HR: "76", BP: "138/82", T: "36.6 °C", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise a fragility fracture", stages: [3] },
      { t: "Start bone treatment correctly", stages: [4] },
      { t: "Prevent falls and spot secondary causes", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Alendronate dose or schedule errors." },
      { id: "cast-only", t: "Treating only the fracture." }
    ],
    intro: "<p>A 68-year-old woman <b>tripped on a rug at home</b> and broke her <b>right wrist</b>. It has been reduced and casted. She takes diazepam at night for sleep.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism", a: "<b>Fell from standing height.</b>", k: "key", why: "A fracture from minimal trauma is a fragility fracture.", sec: "presentation" },
        { t: "Risk factors", a: "<b>Menopause at 44; mother broke a hip; smoker.</b>", k: "key", why: "Early menopause, parental hip fracture and smoking raise risk.", sec: "overview" },
        { t: "Medicines", a: "Diazepam at night; amlodipine.", k: "ok", why: "Sedatives and antihypertensives raise fall risk.", sec: "manage" },
        { t: "Bone pain, weight loss", a: "None.", k: "ok", why: "Myeloma and metastases are differentials.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Spine and height", a: "<b>Mild kyphosis; 4 cm height loss.</b>", k: "key", why: "May indicate silent vertebral fractures.", sec: "presentation" },
        { t: "Vision and gait", a: "Cataract; slow gait.", k: "ok", why: "Falls risk factors.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Calcium, phosphate, ALP, creatinine, vitamin D, TSH, FBC", tier: 2, tat: 120, a: "<b>All normal; vitamin D slightly low.</b>", k: "key", why: "Excludes osteomalacia and secondary causes; creatinine for alendronate.", sec: "invest" },
        { t: "DXA", tier: 3, tat: 10080, a: "Available at JDWNRH.", k: "low", why: "Useful but not required to treat a fragility fracture.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What does this fracture mean?", sec: "overview",
        teach: "One in three women over 50 will have an osteoporotic fracture. A first fracture is the best predictor of the next.",
        options: [
          { t: "Fragility fracture — she has osteoporosis and high risk of the next fracture", ok: true, why: "A fall from standing causing a fracture means fragile bone.", ref: "Osteoporosis chapter; Bhutan STG 13.15" },
          { t: "Just bad luck — cast and discharge", ok: false, harm: 30, pit: "cast-only", why: "Treating only the fracture misses the chance to prevent a hip fracture." },
          { t: "Must be cancer", ok: false, harm: 15, why: "Normal bloods; most are osteoporosis." },
          { t: "Osteomalacia", ok: false, harm: 10, why: "ALP and phosphate are normal." }
        ] },
      { type: "choose", tag: "Treat", q: "Bone treatment?", sec: "manage", heal: 15,
        teach: "Alendronate 70 mg once weekly for 5 years then review; take upright with water and stay upright 30 minutes. Calcium 1000–1200 mg and vitamin D 800 IU daily. Weight-bearing exercise, stop smoking, limit alcohol.",
        options: [
          { t: "Alendronate 70 mg once weekly (upright 30 min) + calcium 1000–1200 mg and vitamin D 800 IU daily", ok: true, why: "The correct dose and schedule with calcium and vitamin D.", ref: "Osteoporosis chapter" },
          { t: "Alendronate 700 mg weekly", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 70 mg weekly." },
          { t: "Alendronate 70 mg daily", ok: false, harm: 30, pit: "dose-error", why: "70 mg is a weekly dose; daily is 7 times too much." },
          { t: "Calcium alone", ok: false, harm: 15, why: "Alendronate reduces the next fracture; calcium alone is not enough." }
        ] },
      { type: "choose", tag: "Falls", q: "How do you prevent the next fall?", sec: "manage",
        teach: "Falls prevention: vision, footwear, home hazards, review sedatives and antihypertensives; exercise.",
        options: [
          { t: "Taper diazepam, cataract referral, remove rugs, good footwear, balance exercise", ok: true, why: "Each falls risk is addressed.", ref: "Osteoporosis chapter" },
          { t: "Add another sleeping tablet", ok: false, harm: 25, why: "Sedatives such as diazepam increase the risk of falls." },
          { t: "Stay in bed to avoid falls", ok: false, harm: 20, why: "Inactivity weakens bone and muscle." },
          { t: "Nothing — the cast will protect her", ok: false, harm: 20, pit: "cast-only", why: "Falls cause the hip fractures that follow." }
        ] },
      { type: "choose", tag: "Steroids", scene: "<p>A 72-year-old man is starting <b>prednisolone 10 mg daily for at least 3 months</b> for polymyalgia.</p>", q: "Bone protection?", sec: "populations",
        teach: "Prednisolone 7.5 mg/day or more for 3 months or more: start bone protection at the same time if age 70+ or prior fracture.",
        options: [
          { t: "Start alendronate with calcium/vitamin D at the same time as the steroid", ok: true, why: "Age 70+ on ≥ 7.5 mg for ≥ 3 months needs bone protection from the start.", ref: "Osteoporosis chapter" },
          { t: "Wait for a fracture first", ok: false, harm: 25, why: "Protection should start with the steroid." },
          { t: "Avoid steroids", ok: false, harm: 15, why: "He needs the steroid; protect the bone." },
          { t: "Check DXA in 5 years", ok: false, harm: 20, why: "Treatment starts now at his age." }
        ] }
    ],
    debrief: `<ul><li><b>Fragility fracture</b> = osteoporosis; the first fracture predicts the next.</li>
      <li><b>Alendronate 70 mg weekly</b> (upright 30 min) + calcium 1000–1200 mg + vitamin D 800 IU.</li>
      <li><b>Falls:</b> vision, footwear, home hazards, sedatives.</li>
      <li><b>Steroids ≥ 7.5 mg ≥ 3 months, age 70+:</b> protect from the start.</li></ul>`
  });
})();
