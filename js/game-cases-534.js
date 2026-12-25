/* Clinical Quest cases, set 534 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "cola-with-every-sore-throat-23m",
   "chapter": "iga-nephropathy",
   "chapterTitle": "IgA nephropathy",
   "title": "Cola with every sore throat",
   "teaser": "Day one: sore throat. Day two: urine like cola. Three times already, and three times 'bladder infection'. No burning, no germs. The bladder is innocent. The clock between throat and urine reveals who's bleeding.",
   "specialty": "Kidney medicine",
   "hue": 14,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Two-Day Clock",
   "diagnosis": "IgA nephropathy",
   "patient": "Man, 23 years, 64 kg",
   "setting": "Regional hospital clinic",
   "vitals": {
    "BP": "148/94",
    "Pulse": "76",
    "Temp": "37.4 °C"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "At 23 he feels nothing. At 45 he could need dialysis. What he does now with pressure and protein decides."
   },
   "objectives": [
    {
     "t": "Read the time between throat and urine",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find protein, not only blood",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the kidney for decades",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Student. <b>Dark brown urine since yesterday, without pain.</b> Sore throat <b>since the day before yesterday</b>. Third antibiotic this year.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Colour, at the beginning/throughout, clots, pain; DAYS since the throat; earlier times; swelling, headache; rash, joints, belly pain; hearing loss, family; painkillers, herbs; sport; urine at school checks",
       "a": "<b>Brown throughout, no clots; each time one to two days after a cold; no rash; mother's brother 'on the machine'.</b>",
       "k": "key",
       "min": 1,
       "why": "1–2 days = IgA. 1–3 weeks = after streptococci.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pressure twice, eyelids, legs; skin (legs, bottom); joints; tonsils; heart, lungs; back of the eye",
       "a": "<b>148/94; no swelling; throat red; no rash.</b>",
       "k": "key",
       "min": 1,
       "why": "High pressure at 23 is a finding, not nerves.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine under the microscope",
       "tier": 1,
       "tat": 10,
       "a": "<b>Red cells deformed like small ears, red cell casts.</b>",
       "k": "key",
       "why": "Deformed: they've been squeezed through the filter. It is the kidney that's bleeding.",
       "sec": "invest"
      },
      {
       "t": "Protein/creatinine in urine (repeat when well)",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.4 g/g; three weeks later still 1.1.</b>",
       "k": "key",
       "why": "THE number: over 0.5 g a day decides on the future.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, albumin",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.3 (eGFR about 78); 4.4; 3.9.</b>",
       "k": "key",
       "why": "For 23 it's already too little.",
       "sec": "invest"
      },
      {
       "t": "C3, C4, ANA, ANCA, hepatitis B/C, HIV",
       "tier": 1,
       "tat": 20,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "C3 low: after streptococci or lupus.",
       "sec": "invest"
      },
      {
       "t": "Kidney biopsy",
       "tier": 3,
       "tat": 60,
       "a": "<b>IgA between the loops, some scars.</b>",
       "k": "key",
       "why": "Only this proves it, and shows how much can be saved.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clock",
     "q": "Brown urine ONE to TWO days after a sore throat. What does it tell you?",
     "sec": "presentation",
     "teach": "1–2 days: IgA nephropathy (C3 normal). 1–3 weeks: post-streptococcal (C3 low, swelling). Family + hearing: Alport. Clots, pain, over 40, smoker: urology (stone, tumour).",
     "options": [
      {
       "t": "The kidney filter is bleeding in step with the throat: IgA nephropathy is likely",
       "ok": true,
       "why": "After streptococci it'd take one to three weeks.",
       "ref": "IgA nephropathy chapter, glance, presentation, ddx and scenarios"
      },
      {
       "t": "A bladder infection",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A bladder infection burns, and has germs."
      },
      {
       "t": "After streptococci",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "One to two days is too soon for that."
      },
      {
       "t": "He drinks too little",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Thirst makes urine yellow, not brown."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What counts",
     "q": "Which value says most about his future?",
     "sec": "glance",
     "teach": "PROTEIN in the urine over time: goal < 0.5 g/day, best < 0.3. + pressure + eGFR + scars. The spectacular blood says little. Always dipstick PROTEIN too, 2 × when healthy.",
     "options": [
      {
       "t": "The protein in the urine over months: the aim is below 0.5 g a day",
       "ok": true,
       "why": "The loud blood frightens, the silent protein scars.",
       "ref": "IgA nephropathy chapter, glance and invest"
      },
      {
       "t": "How brown the urine is",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A single drop colours a whole jug."
      },
      {
       "t": "IgA in the blood",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It's often raised, and doesn't tell the course."
      },
      {
       "t": "The size of his tonsils",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It says nothing about his filters."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "1.1 g of protein, 148/94. What do you start?",
     "sec": "manage",
     "teach": "ACE blocker UP TO THE HIGHEST tolerated dose: enalapril 5 → 10 → 20 mg × 2; creatinine + potassium after 1–2 weeks (up to +30% is ok). Pressure ≤ 120–130/80. Salt < 5 g. + SGLT2 (dapagliflozin 10 mg). No smoke. No antibiotic without tonsil pus.",
     "options": [
      {
       "t": "Enalapril, stepped up to the highest dose he tolerates, less salt, then dapagliflozin as well. Creatinine and potassium after one to two weeks",
       "ok": true,
       "why": "A small dose for ever would be half a treatment.",
       "ref": "IgA nephropathy chapter, glance, manage, drugs and pearls; doses and checks STANDARD"
      },
      {
       "t": "Enalapril and losartan together",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Together they bring high potassium and kidney failure."
      },
      {
       "t": "Enalapril 2.5 mg, it's enough",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Pressure perhaps, protein no."
      },
      {
       "t": "Prednisolone 60 mg at once, for everyone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "First protect, then weigh up: the infections are real."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still protein",
     "q": "After four months on the full dose: still 0.9 g. What now?",
     "sec": "scenarios",
     "teach": "Check: salt, tablets, pressure. Then specialist: budesonide released in the bowel for 9 months, or sparsentan INSTEAD of ACE blocker/ARB (never in addition). Prednisolone: selected, TB/hepatitis B excluded, PJP protection. Creatinine rises within DAYS–weeks: crescents: emergency.",
     "options": [
      {
       "t": "Check salt and tablets, then kidney specialist: budesonide for the bowel or sparsentan instead of enalapril",
       "ok": true,
       "why": "0.9 isn't a success one leaves alone.",
       "ref": "IgA nephropathy chapter, glance, manage, scenarios and pearls; checks STANDARD"
      },
      {
       "t": "Be satisfied: it was 1.1",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In twenty years this difference will be a machine."
      },
      {
       "t": "Sparsentan in addition to enalapril",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It must replace it, not join it."
      },
      {
       "t": "Take out the tonsils in everyone",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The benefit isn't proven for all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "multi": true,
     "q": "What do you teach him? Select all.",
     "sec": "pearls",
     "teach": "No NSAID, no herbs. Sick days (vomiting): pause enalapril + dapagliflozin. Pressure at home. Protein + creatinine every 3–6 months. WOMEN: stop ACE/SGLT2 before pregnancy. Vaccines. Brown urine + little urine/swelling: at once. Brothers, sisters: urine test. Not: sports ban.",
     "options": [
      {
       "t": "No ibuprofen for the sore throat, and with vomiting pause enalapril and dapagliflozin for some days",
       "ok": true,
       "why": "Precisely with a cold he'd reach for it.",
       "ref": "IgA nephropathy chapter, manage; NSAID and sick-day advice STANDARD"
      },
      {
       "t": "Protein, creatinine and pressure every three to six months, however well he feels",
       "ok": true,
       "why": "The kidney doesn't complain until it's too late.",
       "ref": "IgA nephropathy chapter, glance and invest; interval STANDARD"
      },
      {
       "t": "Come at once if the urine is brown AND little, or if he swells up",
       "ok": true,
       "why": "Then the kidney may be failing within days.",
       "ref": "IgA nephropathy chapter, presentation and scenarios (rapid rise); STANDARD"
      },
      {
       "t": "An antibiotic with every cold",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It doesn't stop the bleeding."
      },
      {
       "t": "No sport any more",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Sport keeps his pressure down."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Brown urine 1–2 days after a sore throat: IgA nephropathy. After 1–3 weeks: streptococci.</b></li><li>Always look for protein: the goal is below 0.5 g a day.</li><li>ACE blocker or ARB (one of them!) in the highest dose, then an SGLT2 blocker.</li><li>No painkillers of the ibuprofen kind.</li></ul>"
  });

  add({
   "id": "twenty-minutes-into-the-operation-7f",
   "chapter": "latex-allergy",
   "chapterTitle": "Latex allergy",
   "title": "Twenty minutes into the operation",
   "teaser": "The seventh operation of her life. For twenty minutes everything goes as it should. Then the pressure falls, the lungs get tight, and the anaesthetist thinks of the antibiotic. It was given 45 minutes ago. What's been touching her insides for twenty minutes?",
   "specialty": "Anaesthesia / Allergy",
   "hue": 190,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What Is Touching Her?",
   "diagnosis": "Latex anaphylaxis during surgery",
   "patient": "Girl, 7 years, 20 kg",
   "setting": "National referral hospital, operating theatre",
   "vitals": {
    "BP": "52/28",
    "Pulse": "168",
    "SpO2": "84%",
    "Temp": "36.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Under the drapes nobody sees the rash. And as long as the cause is lying in her belly, adrenaline alone isn't enough."
   },
   "objectives": [
    {
     "t": "Recognise anaphylaxis under anaesthesia",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Remove the cause while treating",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make her safe for life",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Born with an open back (<b>spina bifida</b>), several operations, <b>her mother uses a catheter for her several times a day</b>. Her belly is open.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before the operation (now from the chart): how many operations; reaction to BALLOONS, gloves, catheter, dentist; lips itch after BANANA, kiwi, avocado, chestnut; asthma, eczema; earlier anaesthetics; allergy list",
       "a": "<b>In the nurse's notes: 'Swollen lips when blowing up a balloon'. On the anaesthetic sheet: 'allergies: none'.</b>",
       "k": "key",
       "min": 1,
       "why": "The mother had said it. It was on the wrong sheet.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pressure, pulse, CO₂ curve, airway pressure, lungs; lift the drape: skin; eyelids, tongue; tube in the right place?; blood loss?",
       "a": "<b>CO₂ falls; airway pressure 38; wheezing; wheals under the drape; blood loss 30 mL.</b>",
       "k": "key",
       "min": 1,
       "why": "Under anaesthesia she can't say 'I itch'. Low pressure is often the first and only sign.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "None before treatment",
       "tier": 1,
       "tat": 1,
       "a": "<b>Adrenaline first.</b>",
       "k": "key",
       "why": "The diagnosis is made by eye.",
       "sec": "invest"
      },
      {
       "t": "Tryptase after 1–2 hours, again after 24 hours",
       "tier": 1,
       "tat": 2,
       "a": "<b>42, then 4 µg/L.</b>",
       "k": "key",
       "why": "A rise and fall proves the reaction, not the trigger.",
       "sec": "invest"
      },
      {
       "t": "After 4–6 weeks: latex IgE; also test muscle relaxant, antibiotic, chlorhexidine",
       "tier": 2,
       "tat": 30,
       "a": "<b>Latex strongly positive, the others negative.</b>",
       "k": "key",
       "why": "At once after the reaction the test may be falsely negative.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "52/28, 84%, tight lungs. 20 kg. What do you do first?",
     "sec": "manage",
     "teach": "Call for help. ADRENALINE: IV by the experienced: 1 µg/kg = 20 µg = 0.2 mL of 1:10,000 (0.1 mg/mL), repeat; or IM 0.01 mg/kg = 0.2 mg = 0.2 mL of 1 mg/mL. 100% oxygen; fluid 20 mL/kg = 400 mL; legs up; anaesthetic down. No pulse: resuscitation 10 µg/kg.",
     "options": [
      {
       "t": "Adrenaline at once: 20 micrograms into the vein by the anaesthetist, or 0.2 mg into the muscle, 100% oxygen, and 400 mL of fluid",
       "ok": true,
       "why": "Seconds count, and the dose does too.",
       "ref": "Latex allergy chapter, glance and drugs; intraoperative doses STANDARD"
      },
      {
       "t": "Cetirizine and hydrocortisone first",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "They help the skin, not the heart."
      },
      {
       "t": "2 mg of adrenaline into the muscle",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: her heart would race itself to death."
      },
      {
       "t": "Give more anaesthetic, she's too light",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It takes away the last of her pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The culprit",
     "q": "After the first dose the pressure rises, and falls again. What's still in her belly?",
     "sec": "scenarios",
     "teach": "Latex: gloves in the belly, drains, catheter: typically after 20–60 min (muscle relaxant/antibiotic: minutes after the injection). Chlorhexidine: skin/lines. ALL: gloves change, wash out the belly, catheter out/silicone, stoppers. Then finish quickly/close.",
     "options": [
      {
       "t": "Latex: everyone out of their gloves, rinse the belly, remove the latex catheter, go on only latex-free",
       "ok": true,
       "why": "The hands of the helpers were the poison.",
       "ref": "Latex allergy chapter, glance, scenarios; timing clues STANDARD"
      },
      {
       "t": "Nothing: it will wear off",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "As long as it touches her it begins afresh."
      },
      {
       "t": "The antibiotic, 45 minutes ago",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It'd have come within minutes."
      },
      {
       "t": "The bright lamp",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Light doesn't bring on tight lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why her",
     "q": "Why was she of all people in danger?",
     "sec": "presentation",
     "teach": "Spina bifida: up to half sensitised; many operations + catheters from birth. Also: health workers, rubber workers, asthma/eczema. Cross: BANANA, avocado, kiwi, chestnut. Therefore: spina bifida = latex-free from the FIRST day.",
     "options": [
      {
       "t": "Many operations and daily catheters since birth: with spina bifida one works latex-free from day one",
       "ok": true,
       "why": "The body has learned it at each contact.",
       "ref": "Latex allergy chapter, glance, presentation and populations; frequency STANDARD"
      },
      {
       "t": "She has eaten too many sweets",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "They have nothing to do with rubber."
      },
      {
       "t": "Because she's a girl",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Boys with spina bifida are just as affected."
      },
      {
       "t": "By chance",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Balloon, seven operations, catheter: three announcements."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Gloves",
     "q": "The theatre nurse has had cracked, itching hands for years, without wheals. Does she have the same?",
     "sec": "ddx",
     "teach": "3 forms: IRRITATION (most common: washing, powder): dry, cracks. TYPE IV (accelerators): blisters after 1–2 DAYS: patch test. TYPE I (latex): wheals, nose, asthma within MINUTES: IgE. Cream, nitrile powder-free, alcohol rub instead of soap.",
     "options": [
      {
       "t": "Probably not: more likely irritation, or a delayed allergy. A patch test decides, and nitrile gloves help both",
       "ok": true,
       "why": "Minutes or days: it's the time that separates.",
       "ref": "Latex allergy chapter, ddx, scenarios and pearls; timing STANDARD"
      },
      {
       "t": "Yes, she must give up her job",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "This would be a career for a pair of gloves."
      },
      {
       "t": "Yes, an adrenaline pen",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Without a sudden reaction she doesn't need one."
      },
      {
       "t": "Never wear gloves again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That would endanger her and the patients."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Safe for life",
     "multi": true,
     "q": "What must happen before she goes home? Select all.",
     "sec": "manage",
     "teach": "Wristband + RED note on the chart cover + in the system; letter to school, dentist, BHU. Silicone catheter. Balloons, erasers, gloves, plasters, condoms later. Pen: 150 µg (7.5–25 kg), teach. Next op: first on the list, latex-free trolley. Fruit: only avoid if she reacts.",
     "options": [
      {
       "t": "A red note where everyone looks, a bracelet, and a letter to school, dentist and health post",
       "ok": true,
       "why": "The sentence was there, but on the wrong sheet.",
       "ref": "Latex allergy chapter, manage and pearls; carriers STANDARD"
      },
      {
       "t": "Silicone catheters for home, and an adrenaline pen which her mother has practised with",
       "ok": true,
       "why": "The danger lay in her own bathroom.",
       "ref": "Latex allergy chapter, manage (avoidance, emergency plan); device details STANDARD"
      },
      {
       "t": "A latex-free trolley for the hospital, and ask everyone about balloons before an operation",
       "ok": true,
       "why": "The next child is already on the list.",
       "ref": "Latex allergy chapter, populations and pearls; checklist STANDARD"
      },
      {
       "t": "Never operate on her again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She'll need operations, done safely."
      },
      {
       "t": "Get her used to it: a balloon every day",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This would be Russian roulette."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pressure falls and lungs tighten during an operation: adrenaline first, then the question: what's touching her?</b></li><li>After 20–60 minutes: think of latex. Change gloves, rinse, catheter out.</li><li>Spina bifida: latex-free from the first day.</li><li>Ask about balloons and bananas, and write it where all see it.</li></ul>"
  });

  add({
   "id": "the-spike-in-the-blood-66m",
   "chapter": "mgus",
   "chapterTitle": "Monoclonal gammopathy of undetermined significance (MGUS)",
   "title": "The spike on the paper",
   "teaser": "A chance finding: a small spike in the protein curve. He's looked it up: 'Bone marrow cancer.' For three weeks he hasn't slept, he has written his will. Most probably he'll die at ninety, of something else. But one drop of urine must be checked first.",
   "specialty": "Haematology",
   "hue": 246,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Spike Is Not a Cancer",
   "diagnosis": "Low-risk monoclonal gammopathy (MGUS)",
   "patient": "Man, 66 years, 72 kg",
   "setting": "National referral hospital clinic",
   "vitals": {
    "BP": "134/80",
    "Pulse": "76",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Too much alarm robs him of his peace, too little overlooks the one in whom the protein is eating kidney, heart or nerves."
   },
   "objectives": [
    {
     "t": "Separate a harmless spike from a dangerous one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for silent harm by the protein",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Calm with numbers, and with a plan",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Feels well.</b> A check for tiredness showed a <b>'monoclonal IgG protein, 8 g/L'</b>. He <b>has already said goodbye to his son abroad</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Bone pain at night, fractures; weight, sweats, infections; tired since when; breathless, swollen legs; frothy urine; tingling feet; tongue, bruises around the eyes, carpal tunnel on both sides; family; what does he believe it is?",
       "a": "<b>Nothing of all this; tired for months, worse since he hasn't slept.</b>",
       "k": "key",
       "min": 1,
       "why": "Tingling, froth, tongue, eyelids: the protein harms (amyloid).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Nodes, liver, spleen; spine tapping; tongue; skin around the eyes; feeling in the feet; legs; pressure standing",
       "a": "<b>All normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Ten minutes that weigh more than ten scans.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, calcium, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>14.2; 9.4; 0.9: all normal.</b>",
       "k": "key",
       "why": "CRAB: Calcium, Renal, Anaemia, Bones: none.",
       "sec": "invest"
      },
      {
       "t": "Protein curve with typing",
       "tier": 1,
       "tat": 15,
       "a": "<b>IgG kappa, 8 g/L.</b>",
       "k": "key",
       "why": "Under 30: MGUS. Under 15 AND IgG: low risk.",
       "sec": "invest"
      },
      {
       "t": "Free light chains",
       "tier": 1,
       "tat": 15,
       "a": "<b>Ratio 1.2 (normal 0.26–1.65).</b>",
       "k": "key",
       "why": "The third point: normal too.",
       "sec": "invest"
      },
      {
       "t": "Protein in urine",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "The forgotten test: with protein he'd be a different patient.",
       "sec": "invest"
      },
      {
       "t": "Marrow and whole-body CT",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "At low risk it finds next to nothing, and costs nights.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Myeloma?",
     "q": "IgG 8 g/L, no complaints, all four CRAB values good. What is it?",
     "sec": "glance",
     "teach": "MGUS: < 30 g/L, marrow < 10%, NO harm. ~3% of people over 50. Smouldering: ≥ 30 or 10–59%. Myeloma: + CRAB. A broad hump (polyclonal) = inflammation, liver, HIV: not a clone.",
     "options": [
      {
       "t": "A small, quiet clone of protein cells, as in about three out of a hundred over 50. Not a cancer",
       "ok": true,
       "why": "It's a birthmark in the blood that one keeps an eye on.",
       "ref": "MGUS chapter, glance and ddx; definitions STANDARD"
      },
      {
       "t": "Myeloma, start treatment",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He'd be treated for something he doesn't have."
      },
      {
       "t": "A laboratory error, forget it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's real, and stays for life."
      },
      {
       "t": "An infection",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "That makes a broad hill, not a spike."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How high",
     "q": "He asks: 'How probable is it that it becomes cancer?' What do you say?",
     "sec": "glance",
     "teach": "~1% per YEAR on average. Mayo: ≥ 15 g/L, not IgG, light chains abnormal: 0 points: ~5% in 20 years; 3 points: ~58%. He: 0. Pictures help: 100 men, 95 not.",
     "options": [
      {
       "t": "'Of a hundred men with your values about five will get a disease from it in twenty years. Ninety-five won't'",
       "ok": true,
       "why": "He puts away the will, for the first time he laughs.",
       "ref": "MGUS chapter, glance; 20-year figures STANDARD (Mayo model)"
      },
      {
       "t": "'It can't be ruled out'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "True for everyone, and helps no one."
      },
      {
       "t": "'Never'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "If he then belongs to the five, he'll have been deceived."
      },
      {
       "t": "'It's only a matter of time'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For most that time never comes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another one",
     "q": "Next man: IgG 9 g/L, also small. But froth in the urine, swollen legs, tongue thick, both hands numb at night. What do you think?",
     "sec": "scenarios",
     "teach": "Small spike ≠ small danger: AL AMYLOID or kidney damage by the protein (MGRS): urine protein, albumin, NT-proBNP, troponin, ECG/echo; tissue (belly fat, kidney) with Congo red. Haematologist THIS WEEK.",
     "options": [
      {
       "t": "Here the protein is harming organs: amyloid. Examine heart and kidneys and get tissue this week",
       "ok": true,
       "why": "It isn't the amount that decides, but where it settles.",
       "ref": "MGUS chapter, presentation, scenarios and pearls; work-up STANDARD"
      },
      {
       "t": "Also MGUS, see him in a year",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In a year his heart could be stone."
      },
      {
       "t": "Water tablets and rest",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They empty the legs, not the heart."
      },
      {
       "t": "Thyroid",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It could make the tongue thick, not the spike."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When again",
     "q": "When does our man have to come again?",
     "sec": "manage",
     "teach": "After 6 months; stable + low risk: every 2–3 years or only with symptoms. Medium/high: yearly. Come early: bone pain, tired/pale, froth, infections, tingling, weight. Rise ≥ 5 g/L and ≥ 25–50%: haematology.",
     "options": [
      {
       "t": "Once in six months, then every two to three years. Earlier with bone pain, froth, tingling, weight loss or frequent infections",
       "ok": true,
       "why": "Seldom enough to live, often enough to be safe.",
       "ref": "MGUS chapter, glance, manage and scenarios; symptom list STANDARD"
      },
      {
       "t": "Every month",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He'd live from one laboratory to the next."
      },
      {
       "t": "Never again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The clone stays, so the look stays too."
      },
      {
       "t": "Marrow every year",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Twenty needles for one spike."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His weeks of fear",
     "multi": true,
     "q": "What else does this visit need? Select all.",
     "sec": "pearls",
     "teach": "Written summary, one contact. Bones: fracture risk up: DXA/vitamin D, exercise. Note in the file: contrast/other doctors: 'MGUS, low risk, not myeloma'. Tiredness: sleep, mood, thyroid, iron. Vaccines per age. No drug.",
     "options": [
      {
       "t": "Write it down for him in five sentences, with the word 'not cancer', and ring his son with him if he wishes",
       "ok": true,
       "why": "At home he'd otherwise only remember 'marrow'.",
       "ref": "MGUS chapter, manage and pearls; communication STANDARD"
      },
      {
       "t": "Check bones: density, vitamin D, exercise",
       "ok": true,
       "why": "With this protein bones break more often.",
       "ref": "MGUS chapter, manage (bone health) and drugs"
      },
      {
       "t": "Look for the true reason for his tiredness",
       "ok": true,
       "why": "The spike doesn't make tired. And he was tired before the fear.",
       "ref": "MGUS chapter, presentation (asymptomatic); fatigue STANDARD"
      },
      {
       "t": "Dexamethasone as a precaution",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "For a quiet clone it's only harm."
      },
      {
       "t": "Tell him he should have not looked it up",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He was frightened, and alone with it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Small spike, under 30 g/L, CRAB values good: MGUS, not myeloma.</b></li><li>ALWAYS check urine protein, heart and nerves: a small spike can harm greatly.</li><li>IgG under 15 with normal light chains: about 5% in 20 years.</li><li>After 6 months, then every 2–3 years. No treatment.</li></ul>"
  });

  add({
   "id": "when-he-does-up-his-collar-81m",
   "chapter": "carotid-sinus-hypersensitivity",
   "chapterTitle": "Carotid sinus hypersensitivity and carotid sinus syndrome",
   "title": "When he does up his collar",
   "teaser": "Five falls in one year. 'He trips, he's 81.' The carpet was taken away, then the threshold. His wife says: 'Always when he turns to look at the bus. Or on Sundays, when he's wearing a tie.' Nobody has written that down.",
   "specialty": "Heart / Older people",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Sunday Tie",
   "diagnosis": "Carotid sinus syndrome",
   "patient": "Man, 81 years, 66 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "142/78",
    "Pulse": "66",
    "SpO2": "96%",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Whoever doesn't stretch out his hands was already gone before he hit the floor. The next time it may be the stairs."
   },
   "objectives": [
    {
     "t": "Recognise a faint behind a 'fall'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do the neck test safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose between tablets away and pacemaker",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Lies on the floor and doesn't know how he got there.</b> Broken wrist, two black eyes. <b>Takes three pressure drugs, one for the prostate</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Him AND a witness: warning?, colour, how long, jerks, tongue; does he REMEMBER hitting the floor?; doing what: turning the head, collar, shaving, standing up, after eating, passing urine; heart, stroke in the last 3 months; all tablets, times; neck lumps, radiation",
       "a": "<b>No warning, pale as chalk, back in ten seconds; when turning his head, tight collar, shaving; no stroke; three pressure drugs, tamsulosin.</b>",
       "k": "key",
       "min": 1,
       "why": "Black eyes = no hand came forward. That's a faint, not tripping.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Injuries; pressure lying, after 1 and 3 minutes standing; heart: murmur (aortic valve!); neck: listen for a BRUIT on both sides, lumps; gait, eyes, feet",
       "a": "<b>142/78 → 128/72; no murmur; no bruit; neck soft.</b>",
       "k": "key",
       "min": 1,
       "why": "The bruit decides on whether you may press.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Sinus, 66, PR normal, no block.</b>",
       "k": "key",
       "why": "A bundle branch block would lead elsewhere.",
       "sec": "invest"
      },
      {
       "t": "Neck pressure 10 seconds, right then left, lying AND upright, with ECG and beat-by-beat pressure",
       "tier": 2,
       "tat": 20,
       "a": "<b>Right: heart stands still for 5.2 seconds, he turns pale: 'That's it!'</b>",
       "k": "key",
       "why": "From 3 seconds of pause or a fall of 50 mmHg AND his own complaint: proven.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound; blood count, sugar, sodium",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Valve and anaemia excluded.",
       "sec": "invest"
      },
      {
       "t": "CT of the head, as he's hit it",
       "tier": 1,
       "tat": 20,
       "a": "<b>No bleeding.</b>",
       "k": "key",
       "why": "Two black eyes at 81: look.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tripped?",
     "q": "What tells you that he didn't simply trip?",
     "sec": "pearls",
     "teach": "Doesn't remember falling, no warning, injuries to the FACE (no hands), pale, short. A third of older people deny having fainted. Unexplained fall over 60 = faint until disproved: ECG, standing pressure, neck pressure.",
     "options": [
      {
       "t": "Injuries to the face, no memory of the fall, and pale as chalk for ten seconds",
       "ok": true,
       "why": "Whoever trips stretches out his hands, and swears.",
       "ref": "Carotid sinus chapter, glance, presentation, populations and pearls; injury clue STANDARD"
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Age is not a cause of falling."
      },
      {
       "t": "The carpet",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's gone, and he still falls."
      },
      {
       "t": "That he takes tablets",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The tablets are a clue, but not proof."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "May you press",
     "q": "In whom must you NOT do the neck pressure test?",
     "sec": "glance",
     "teach": "NOT: stroke/TIA/infarct within 3 months, bruit/known narrowing (first Doppler), VT/VF earlier. Risk of a stroke ~1 in 1,000: explain. ECG running, vein, atropine, defibrillator; never both sides at once; 10 s.",
     "options": [
      {
       "t": "After a stroke or TIA in the last three months, or with a bruit over the neck artery",
       "ok": true,
       "why": "A crumb could come loose and go to the brain.",
       "ref": "Carotid sinus chapter, glance, invest, scenarios and pearls; other limits STANDARD"
      },
      {
       "t": "In everyone over 60",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's precisely they who need it."
      },
      {
       "t": "In those with high blood pressure",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "High pressure is no obstacle to the test."
      },
      {
       "t": "In nobody: it's harmless",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "About one in a thousand has a stroke. Say so."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How to do it",
     "q": "The registrar presses while lying down only, on both sides at once, without an ECG. What do you say?",
     "sec": "invest",
     "teach": "One side after the other, 1 minute's break. 10 seconds, firm, at the pulse at the level of the thyroid cartilage. LYING and UPRIGHT (otherwise a third missed). ECG + pressure beat by beat. Count seconds, watch HIM.",
     "options": [
      {
       "t": "Stop! One side at a time, ten seconds, lying and upright, with ECG and pressure running",
       "ok": true,
       "why": "Both together would switch off his brain.",
       "ref": "Carotid sinus chapter, glance, invest and pearls; technique STANDARD"
      },
      {
       "t": "Fine, just press harder",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He'd be unconscious, and no one would see why."
      },
      {
       "t": "Fine, but for a minute",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Ten seconds suffice, sixty can kill."
      },
      {
       "t": "Leave it, order a brain MRI",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It doesn't show a pausing heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Heart stands still for 5.2 seconds, five faints, injured. What helps?",
     "sec": "scenarios",
     "teach": "CARDIOINHIBITORY (≥ 3 s) + recurrent + injured: dual-chamber pacemaker. VASODEPRESSOR (pressure ≥ 50 down): drugs off, fluids, stockings; pacemaker useless. Mixed: both. Until then: soft collar, turn the body not the head, shave sitting, no driving.",
     "options": [
      {
       "t": "A dual-chamber pacemaker, and until then no tie, turn with the whole body, shave sitting down",
       "ok": true,
       "why": "If the heart makes pauses, something must fill them.",
       "ref": "Carotid sinus chapter, glance, manage and scenarios; precautions STANDARD"
      },
      {
       "t": "Bisoprolol",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It'd make the pause longer still."
      },
      {
       "t": "A soft helmet",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It pads the fall, not the cause."
      },
      {
       "t": "Operate on the neck nerve in everyone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That is only for rare exceptions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What else",
     "multi": true,
     "q": "What else do you put in order? Select all.",
     "sec": "manage",
     "teach": "Tablets: tamsulosin at night/change; 3 pressure drugs → fewer (stop diltiazem/verapamil, clonidine, beta-blocker). Bones: wrist fracture = osteoporosis: treat. Home, lamp, emergency call. Driving: only after pacing + local rule. Wife: thank her.",
     "options": [
      {
       "t": "Go through his four drugs: which slow the heart or lower the pressure, and are they still needed?",
       "ok": true,
       "why": "Perhaps two of them have helped to push him.",
       "ref": "Carotid sinus chapter, manage, drugs and scenarios (deprescribe)"
      },
      {
       "t": "Treat osteoporosis, the wrist was the warning",
       "ok": true,
       "why": "The next fall would find the hip.",
       "ref": "Carotid sinus chapter; fragility fracture STANDARD"
      },
      {
       "t": "No driving until he's treated, and ask his wife how things go",
       "ok": true,
       "why": "She found the diagnosis, on a Sunday.",
       "ref": "Carotid sinus chapter, presentation (triggers); driving STANDARD"
      },
      {
       "t": "Forbid him to go out",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then he falls indoors, and is lonely."
      },
      {
       "t": "Diazepam against his fear of falling",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "With diazepam he'd really fall."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Falls on the face, remembers nothing: it was a faint.</b></li><li>Turning the head, collar, shaving: neck pressure test with ECG, lying and upright.</li><li>Not after a recent stroke or with a neck bruit. One side at a time.</li><li>Pause of 3 seconds or more with faints: pacemaker. Pressure falls: fewer tablets.</li></ul>"
  });

  add({
   "id": "the-ship-that-never-lands-38f",
   "chapter": "pppd",
   "chapterTitle": "Persistent postural-perceptual dizziness (PPPD)",
   "title": "The ship that never lands",
   "teaser": "The dizziness attack was eight months ago, and long healed. Yet she still sways, in the market, in front of shelves, in front of the screen. Two MRIs normal. 'It's nothing.' She now holds on to walls. And takes four times a day the drug that keeps her brain from getting well.",
   "specialty": "Neurology / Ear, nose and throat",
   "hue": 224,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Brain Still at Sea",
   "diagnosis": "Persistent postural-perceptual dizziness",
   "patient": "Woman, 38 years, 55 kg",
   "setting": "Regional hospital clinic",
   "vitals": {
    "BP": "116/74",
    "Pulse": "78",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "'Nothing found' keeps her ill. An illness with a name, a reason and exercises can go again."
   },
   "objectives": [
    {
     "t": "Make the diagnosis by what IS there, not by what is missing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude treatable companions in ten minutes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take away the wrong drug, and train the brain",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Not spinning, but swaying, nearly every day for eight months. Lying down it's gone.</b> <b>Since then she's no longer gone to work.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What does it feel like: spinning, swaying, light-headed?; how it began; every day?, for how long; worse: upright, moving, patterns, crowds, screen; better: lying, distracted; hearing, ringing; headache, light; fainting; panic, mood; drugs; falls; what has she given up?",
       "a": "<b>Began with three days of violent spinning (nerve inflammation); then swaying; supermarket worst, dancing better (!); prochlorperazine and betahistine for eight months; stopped riding the bus.</b>",
       "k": "key",
       "min": 1,
       "why": "Better when distracted: the brain CAN do it, if it isn't watching itself.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Eyes: jerks, direction; quick head turn; laying down to the side (Dix–Hallpike); walk, tandem, stand with eyes closed; finger–nose; pressure standing; hearing",
       "a": "<b>All normal apart from a stiff, careful walk; positional test negative; pressure stable.</b>",
       "k": "key",
       "min": 1,
       "why": "She walks as if on ice: stiff muscles make her sway even more.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Balance test of both ears, if the head turn test is unclear",
       "tier": 2,
       "tat": 30,
       "a": "<b>Right almost recovered.</b>",
       "k": "key",
       "why": "The old damage is healed, the alarm remained.",
       "sec": "invest"
      },
      {
       "t": "Blood count, sugar, TSH",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Doing these once is enough.",
       "sec": "invest"
      },
      {
       "t": "A third MRI",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Only with new signs: one-sided deafness, double vision, weakness, unsteady gait.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A real name",
     "q": "What makes this diagnosis, without any further test?",
     "sec": "glance",
     "teach": "ALL: (1) swaying/unsteady on most days ≥ 3 MONTHS; (2) worse: upright, moving, patterns; (3) began with an attack (vertigo, panic, concussion); (4) suffers; (5) nothing explains it better. A POSITIVE diagnosis.",
     "options": [
      {
       "t": "Swaying on most days for over three months, worse when upright, moving and seeing patterns, and an attack at the beginning",
       "ok": true,
       "why": "One recognises it by itself, not by what's left over.",
       "ref": "PPPD chapter, glance, presentation and pearls; full criteria STANDARD"
      },
      {
       "t": "That the MRI is normal",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It's normal in many, that isn't a name."
      },
      {
       "t": "That she's anxious",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Fear often comes along, but isn't the condition."
      },
      {
       "t": "Low blood pressure",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Her pressure is stable on standing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How explained",
     "q": "How do you explain it to her?",
     "sec": "manage",
     "teach": "'Your balance system had a real injury. Meanwhile the brain switched to emergency: eyes and stiff muscles. The nerve has healed, the emergency hasn't been switched off. Like a computer: the device is whole, the program hangs. That can be trained.'",
     "options": [
      {
       "t": "'The nerve is healed, but your brain is still in emergency mode, like after a storm at sea. This is real, and it can be retrained'",
       "ok": true,
       "why": "For the first time her ship has a harbour.",
       "ref": "PPPD chapter, manage, scenarios and pearls; wording STANDARD"
      },
      {
       "t": "'You have nothing'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "So she goes for a third MRI."
      },
      {
       "t": "'It's all psychological'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She stands up and doesn't come back."
      },
      {
       "t": "'You'll have to live with it'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can improve, so that's not true."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her drugs",
     "q": "Prochlorperazine and betahistine for eight months. What do you do?",
     "sec": "pearls",
     "teach": "Dampeners: 2–3 days at an attack, then away: they prevent the brain from relearning; prochlorperazine/cinnarizine long: stiffness, Parkinson, depression. Taper over 1–2 weeks. Also no diazepam.",
     "options": [
      {
       "t": "Taper both off: they dampen exactly what the brain needs in order to learn",
       "ok": true,
       "why": "For three days a help, for eight months a brake.",
       "ref": "PPPD chapter, pearls; duration and side effects STANDARD"
      },
      {
       "t": "Increase the dose",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She'd get stiffer, and no steadier."
      },
      {
       "t": "Add diazepam",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It numbs balance altogether."
      },
      {
       "t": "Go on, they do no harm",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They do: tremor, stiffness, low mood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The training",
     "q": "What is the actual treatment?",
     "sec": "manage",
     "teach": "Vestibular exercises daily 2 × 5–10 min: head turns with fixed gaze, stand on a cushion, walk + turn head, videos of patterns, supermarket in small steps. Dizziness mild and gone in ~15 min = right dose. ± talk therapy; sertraline 25 mg → 50–100 mg, slowly. 3–6 months.",
     "options": [
      {
       "t": "Exercises every day that make her slightly dizzy, step by step up to the market, perhaps with sertraline in a small dose and talk therapy",
       "ok": true,
       "why": "The brain learns to land only by going to sea.",
       "ref": "PPPD chapter, glance, manage and drugs; exercise dose STANDARD"
      },
      {
       "t": "Rest and lie down until it's gone",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Lying down has kept it alive."
      },
      {
       "t": "Avoid markets and buses",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The world gets smaller, the swaying bigger."
      },
      {
       "t": "Sertraline 200 mg from the first day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Too quick: dizziness and restlessness would grow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch out",
     "multi": true,
     "q": "What do you look for, although the diagnosis is certain? Select all.",
     "sec": "ddx",
     "teach": "Companions: BPPV (crystals: Epley FIRST, in 5 min), vestibular migraine, pressure drop on standing, panic, depression. RED: suddenly deaf, double vision, slurred speech, one-sided weakness, falls to one side, new severe headache → hospital. Follow-up 4–6 weeks.",
     "options": [
      {
       "t": "Test for loose ear crystals each time, they can be put right in five minutes",
       "ok": true,
       "why": "It can come along at any time, and is the easiest to heal.",
       "ref": "PPPD chapter, ddx, invest, manage and scenarios"
      },
      {
       "t": "Ask about migraine, panic and low mood, and treat them too",
       "ok": true,
       "why": "Two in one bed keep each other awake.",
       "ref": "PPPD chapter, ddx and manage"
      },
      {
       "t": "Tell her what is NOT part of it: sudden deafness, double vision, slurred speech, weakness",
       "ok": true,
       "why": "A name mustn't make one blind to the next thing.",
       "ref": "PPPD chapter, invest (red flags); list STANDARD"
      },
      {
       "t": "Repeat the MRI every half year",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Each repeat only feeds the doubt."
      },
      {
       "t": "Write her unfit for work for a year",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Work is part of the training."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Swaying on most days for over 3 months, worse upright and with patterns, better lying down: a positive diagnosis.</b></li><li>'The nerve is healed, the brain is still in emergency mode.'</li><li>Dampening drugs away after 3 days at most.</li><li>Daily exercises, small steps, perhaps an SSRI. Always test for ear crystals.</li></ul>"
  });
})();
