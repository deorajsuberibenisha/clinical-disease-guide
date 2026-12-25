/* Clinical Quest cases, set 569 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-thigh-that-keeps-growing-81f",
   "chapter": "doac-management",
   "chapterTitle": "Direct oral anticoagulants (DOACs): dosing, procedures and bleeding",
   "title": "The thigh that keeps growing",
   "teaser": "She only slipped off the lowest step. In the morning a bruise, at noon a melon. 'She takes something modern for her heartbeat,' says her daughter, 'you don't even need blood tests for it.' That's precisely the problem: nobody has looked for two years.",
   "specialty": "Heart and blood",
   "hue": 342,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counts Two of Three",
   "diagnosis": "Large thigh bleed on too much apixaban",
   "patient": "Woman, 81 years, 48 kg",
   "setting": "Emergency department, Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "36.3 °C",
    "Pulse": "112",
    "BP": "94/56",
    "SpO2": "96%",
    "RR": "22"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The new blood thinners need no regular clotting test. But they need three numbers: age, weight, kidney. Two of three cross a line. She crossed it long ago. And then came a tablet against foot fungus."
   },
   "objectives": [
    {
     "t": "Check the dose with age, weight and creatinine",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat a major bleed on the new thinners",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when and how to begin again",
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
   "intro": "<p><b>Fell this morning, left thigh now twice as thick, hard, blue.</b> <b>Apixaban 5 mg twice daily for irregular heartbeat, last tablet two hours ago.</b> Foot warm.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which thinner EXACTLY, dose, WHEN the last tablet (hour!), WHY (heartbeat, clot, valve?); head struck?; other medicines: KETOCONAZOLE, clarithromycin, aspirin, ibuprofen; weight now, kidney value when; earlier bleeding, stomach; fall: dizzy, tripped?; stroke before",
       "a": "<b>Two hours ago; for the heartbeat, no artificial valve; head not struck; for ten days ketoconazole tablets from a shop for her toenails; weighed 61 kg two years ago.</b>",
       "k": "key",
       "min": 1,
       "why": "13 kg lost and ketoconazole: both raise the level. No one passed on either.",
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
       "t": "A–B–C first; HEAD, pupils, neck; belly; thigh: circumference in cm, MARK it with a pen; hip and thigh bone: short, turned out?; PULSES, feeling, toes: compartment (pain on stretching)?; stool; skin",
       "a": "<b>Head free; thigh 58 cm (right 41); leg not short, hip moves; pulses felt, feeling normal, stretching bearable; cold hands.</b>",
       "k": "key",
       "min": 1,
       "why": "Up to two litres of blood fit into a thigh. She only has about three.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, group, clotting",
       "tier": 1,
       "tat": 30,
       "a": "<b>Hb 7.6 (11.8 in summer); platelets 190,000; INR 1.3.</b>",
       "k": "key",
       "why": "INR 1.3 doesn't mean 'nothing in the blood'! It hardly shows apixaban.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, lactate",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.3 mg/dL; 4.6; 3.4.</b>",
       "k": "key",
       "why": "Clearance: (140 − 81) × 48 × 0.85 ÷ (72 × 1.3) = 26 ml/min. She breaks the medicine down slowly.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Atrial fibrillation, 112 a minute.</b>",
       "k": "key",
       "why": "The reason for the thinner. It remains, after the bleeding too.",
       "sec": "invest"
      },
      {
       "t": "CT of head, thigh and pelvis with contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>Head free; bleeding in the muscle, a small artery is still leaking; no fracture.</b>",
       "k": "key",
       "why": "A leak you can see can be plugged through the groin.",
       "sec": "invest"
      },
      {
       "t": "Level of the thinner in the blood (anti-Xa)",
       "tier": 3,
       "tat": 240,
       "a": "<b>Not available.</b>",
       "k": "key",
       "why": "Therefore the hour of the last tablet is your laboratory.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First things",
     "multi": true,
     "q": "Two hours after the last tablet, Hb 7.6, 94/56. What does she get now? Select all that apply.",
     "sec": "manage",
     "teach": "STOP the thinner. TWO drips, RED CELLS (+ plasma, platelets in proportion). TRANEXAMIC ACID 1 g over 10 min. CHARCOAL 50 g if the tablet was < 2–4 HOURS ago and she swallows safely. PRESSURE bandage, leg up, cool. ANTIDOTE for Xa blockers: andexanet; or PCC 50 IU/kg = 48 × 50 = 2,400 IU, if available. KEEP WARM. PLUG the artery.",
     "options": [
      {
       "t": "Two units of red cells, tranexamic acid 1 g, bandage",
       "ok": true,
       "why": "Blood back, clot kept firm.",
       "ref": "DOAC chapter, manage (major bleeding: transfuse, tranexamic acid), glance"
      },
      {
       "t": "Activated charcoal 50 g, since she's awake and swallows well",
       "ok": true,
       "why": "The tablet from two hours ago is partly still in the gut.",
       "ref": "DOAC chapter, manage (charcoal if last dose within 2–4 h)"
      },
      {
       "t": "Clotting concentrate (PCC) 2,400 IU, if the blood bank has it",
       "ok": true,
       "why": "50 × 48. It outweighs the blocked factor.",
       "ref": "DOAC chapter, manage, qbank (PCC 50 IU/kg)"
      },
      {
       "t": "Vitamin K 10 mg into the vein, that's the antidote",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "For warfarin. Here it does nothing at all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The dose",
     "q": "The bleeding has been plugged. Was 5 mg twice daily right for her?",
     "sec": "overview",
     "teach": "APIXABAN: 5 mg × 2. HALVE (2.5 × 2) if TWO of three: AGE ≥ 80, WEIGHT ≤ 60 kg, CREATININE ≥ 1.5 mg/dL (133 µmol/L). ONE alone: do NOT halve: stroke! SHE: 81 + 48 kg = two. OTHERS: rivaroxaban 20 → 15 at clearance 15–49; dabigatran NOT < 30. WEIGH + KIDNEY yearly, from 75 or < 60 ml/min every 3–6 months.",
     "options": [
      {
       "t": "No: over 80 AND under 60 kg are two of three, so 2.5 mg twice daily",
       "ok": true,
       "why": "Two years ago, at 79 and 61 kg, she had none. No one has weighed her since.",
       "ref": "DOAC chapter, overview (apixaban reduction), scenarios (82 y, 55 kg), qbank"
      },
      {
       "t": "Yes, the creatinine is below 1.5",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It's only one of the three. The other two are enough."
      },
      {
       "t": "No, she should never have had any",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Without it she'd have a stroke risk of several percent a year."
      },
      {
       "t": "2.5 mg for everyone over 65, to be safe",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Half the dose without a reason: strokes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The foot fungus",
     "q": "What has ketoconazole got to do with a thigh?",
     "sec": "drugs",
     "teach": "KETOCONAZOLE, ritonavir, (clarithromycin) BRAKE the breakdown: level about DOUBLE: bleeding. RIFAMPICIN, carbamazepine, PHENYTOIN, St John's wort SPEED it: level falls by half: stroke: use warfarin or another. ASPIRIN, IBUPROFEN: bleed more. NAIL fungus: file, lacquer. CARD in the wallet: 'I take a blood thinner'.",
     "options": [
      {
       "t": "It brakes the breakdown of apixaban: about twice as much is left in the blood",
       "ok": true,
       "why": "Too high a dose, times two, times one step.",
       "ref": "DOAC chapter, drugs (strong CYP3A4/P-gp inhibitors: avoid)"
      },
      {
       "t": "Nothing, it works on the toe",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "As a tablet it works everywhere, above all in the liver."
      },
      {
       "t": "It makes the bones brittle",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "There's no fracture, only a bleed into the muscle."
      },
      {
       "t": "It thins the blood itself",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It doesn't. It keeps the other one back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Begin again?",
     "q": "Day ten: thigh soft, Hb 10.1, stable. The daughter: 'Never again that poison!' What do you advise?",
     "sec": "complications",
     "teach": "WITHOUT: stroke risk stays (age ≥ 75 = 2 points, woman, pressure...). MUSCLE bleed: begin again after about 7–14 days if stable. STOMACH: 7–14 days + acid blocker. HEAD: 4–8 weeks, specialist. DOSE right now, KETOCONAZOLE gone. FALLS are no reason to leave it: remove the reasons for falling. ASPIRIN is no substitute.",
     "options": [
      {
       "t": "Begin again now with 2.5 mg twice daily, without ketoconazole, and make the stairs safe",
       "ok": true,
       "why": "She bled because of the wrong dose, not because of the medicine.",
       "ref": "DOAC chapter, populations (falls not a reason to withhold), complications (thrombosis after interruption)"
      },
      {
       "t": "Aspirin instead",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Bleeds similarly, hardly protects."
      },
      {
       "t": "Never again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A stroke would cost her more than this thigh."
      },
      {
       "t": "5 mg twice daily as before",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The same dose, the same bleed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three phone calls",
     "q": "Three people with new blood thinners call before an operation. Which advice is right?",
     "sec": "scenarios",
     "teach": "BEFORE: small bleeding risk: STOP 1 day; big: 2 DAYS. DABIGATRAN with weak kidney: 2–4 days. AFTER: 24 h (small), 48–72 h (big). NO HEPARIN in between: only bleeding. TOOTH, skin, cataract: go on or leave out the morning tablet. MECHANICAL valve, tight mitral valve, pregnant: NOT these: warfarin/heparin.",
     "options": [
      {
       "t": "'Hip replacement on Thursday: take the last apixaban on Monday evening, no heparin, begin again two to three days later'",
       "ok": true,
       "why": "Two full days without. That's enough.",
       "ref": "DOAC chapter, manage (Xa inhibitors stop 2 days before high-risk; no bridging), glance"
      },
      {
       "t": "'Hip replacement: stop ten days before and inject heparin'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Ten days unprotected, then a bleed from the injections."
      },
      {
       "t": "'Mechanical heart valve: apixaban is as good as warfarin'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "On a metal valve these thinners fail: it clots."
      },
      {
       "t": "'Pulling a tooth: stop for a week'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Leave out the morning tablet at most, bite on gauze."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Counts two of three.</b></li><li>Apixaban is halved if two of three apply: 80 or older, 60 kg or lighter, creatinine 1.5 or more.</li><li>Weigh and test the kidney at least yearly.</li><li>Bleeding: stop, blood, tranexamic acid, charcoal early, PCC 50 units per kilo. No vitamin K.</li><li>Afterwards begin again with the right dose. Aspirin is no substitute.</li></ul>"
  });

  add({
   "id": "astride-the-log-22m",
   "chapter": "genitourinary-trauma",
   "chapterTitle": "Kidney, Bladder and Urethral Injuries",
   "title": "Astride the log",
   "teaser": "He fell onto the beam with his legs apart. Now he's trying to pass urine and can't. The nurse has already opened the catheter set: 'We'll have that in no time.' On his underpants there is one single drop of blood. It's the most important drop of the day.",
   "specialty": "Injury",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sees the Drop",
   "diagnosis": "Torn urethra after a straddle fall",
   "patient": "Man, 22 years, 68 kg",
   "setting": "Emergency room, District hospital Zhemgang",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "98",
    "BP": "126/78",
    "SpO2": "98%",
    "RR": "18"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The urethra is as thin as a straw. If it's half torn, it can heal. If someone pushes a catheter into it, it's whole torn, and he will have trouble all his life. So first look, then act. And the full bladder has a second door."
   },
   "objectives": [
    {
     "t": "Find the signs that forbid a catheter",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain the bladder from above",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Send the right injuries to the right picture",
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
   "intro": "<p><b>Slipped on a beam at a building site two hours ago, landed between his legs.</b> <b>Can't pass urine, lower belly tight.</b> A blue swelling behind the scrotum.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How did he fall, how high?; passed urine since? colour?; pelvis, back, belly pain; other injuries; last urine, last drink; feeling between the legs; penis bent with a crack (fracture)?; tetanus; allergies; has anyone already tried a catheter?",
       "a": "<b>1.5 m; no urine since; one drop of blood; pelvis free of pain; feels everything; nobody has tried yet; last tetanus as a child.</b>",
       "k": "key",
       "min": 1,
       "why": "'Nobody has tried yet': very good. Let's keep it that way.",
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
       "t": "Whole body first (A–E); pelvis: press ONCE gently; underpants, OPENING of the urethra: blood?; behind the scrotum: BUTTERFLY-shaped bruise; testicles: two, whole?; BLADDER by hand or ultrasound; finger in the rectum: prostate in its place, blood, bone?; woman: also the vagina",
       "a": "<b>Pelvis firm; a drop of blood at the opening; butterfly bruise; testicles normal; bladder up to the navel; prostate in its place.</b>",
       "k": "key",
       "min": 1,
       "why": "Drop + butterfly + full bladder: three signs, one ban.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the bladder and belly",
       "tier": 1,
       "tat": 5,
       "a": "<b>Bladder 750 ml, no free fluid, kidneys normal.</b>",
       "k": "key",
       "why": "Full and whole. And ultrasound shows you where to puncture.",
       "sec": "invest"
      },
      {
       "t": "Contrast from below into the urethra (X-ray)",
       "tier": 2,
       "tat": 30,
       "a": "<b>Contrast escapes in the lower part; a little still reaches the bladder: half torn.</b>",
       "k": "key",
       "why": "Half torn can heal itself. That's why nobody may tear it whole now.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the pelvis",
       "tier": 1,
       "tat": 20,
       "a": "<b>No fracture.</b>",
       "k": "key",
       "why": "With a broken pelvis the tear is usually higher up, by the prostate, and the bladder is at risk too.",
       "sec": "invest"
      },
      {
       "t": "Blood count, creatinine",
       "tier": 1,
       "tat": 60,
       "a": "<b>14.2; 0.9.</b>",
       "k": "key",
       "why": "No major bleeding. A starting value.",
       "sec": "invest"
      },
      {
       "t": "CT of the belly",
       "tier": 2,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Needed for red urine, shock, pelvic fracture, or a blow to the flank.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The catheter",
     "q": "The nurse is holding out the catheter. What do you say?",
     "sec": "presentation",
     "teach": "NO catheter from below with: BLOOD at the opening; BUTTERFLY bruise; prostate HIGH or not to be felt; can't pass urine + full bladder; unstable pelvis. IT turns HALF torn into WHOLE torn, brings germs. FIRST a contrast X-ray, or straight from ABOVE. ONE gentle try only by an experienced urologist.",
     "options": [
      {
       "t": "'Stop. Blood at the opening means: possibly torn. Nothing goes in there until we know'",
       "ok": true,
       "why": "This sentence saves him twenty years of trouble.",
       "ref": "GU trauma chapter, glance (blood at the meatus: no urethral catheter), pearls (forcing a catheter), qbank"
      },
      {
       "t": "'Take a thinner one'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It also finds the wrong way."
      },
      {
       "t": "'With plenty of gel it'll work'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Gel doesn't repair a tear."
      },
      {
       "t": "'Give furosemide, then it'll come by itself'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The bladder would fill even more behind the tear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The second door",
     "q": "750 ml, he's groaning, the urologist is six hours away. How do you relieve him?",
     "sec": "scenarios",
     "teach": "FROM ABOVE: ULTRASOUND, bladder FULL (≥ 300 ml), 2 finger-breadths above the pubic bone in the MIDDLE, local anaesthetic, needle straight down until urine comes, then catheter over the wire. EMERGENCY: just a needle, suck out 300–400 ml. NOT if: bladder empty, old scars there (gut!), clotting bad. TETANUS, painkiller.",
     "options": [
      {
       "t": "Catheter through the abdominal wall, two finger-breadths above the pubic bone, with ultrasound",
       "ok": true,
       "why": "Pain gone in one minute, the urethra untouched.",
       "ref": "GU trauma chapter, bt note (suprapubic at district level), scenarios (fall astride a log)"
      },
      {
       "t": "Let him wait for six hours with morphine",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "The bladder overstretches, and the urine seeps into the tissue."
      },
      {
       "t": "Puncture at the navel",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "There lies gut. The middle, just above the bone."
      },
      {
       "t": "Hot water bottle and running tap",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "The way is torn. It isn't fear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And then?",
     "q": "Bladder drained, contrast shows a half-torn urethra. What's the plan?",
     "sec": "manage",
     "teach": "HALF torn: catheter from above for 2–3 WEEKS, contrast again, then remove: heals. WHOLE torn: from above for 3 MONTHS, then join the ends by operation. NO passing urine through it at first. SCAR = narrowing in up to half: thin STREAM, long time: urologist. ERECTION: ask, not embarrassed. PELVIC fracture: more often a problem.",
     "options": [
      {
       "t": "Leave the catheter from above for two to three weeks, then a new contrast picture, then see the urologist",
       "ok": true,
       "why": "Time is the best surgeon here.",
       "ref": "GU trauma chapter, manage (suprapubic; delayed repair), followup (stricture surveillance)"
      },
      {
       "t": "Sew the urethra tonight",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "In fresh, bruised tissue the seams tear."
      },
      {
       "t": "Remove it tomorrow, he's young",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then urine runs into the wound."
      },
      {
       "t": "Daily stretching with metal rods",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's how scars are made."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six more",
     "multi": true,
     "q": "Others after accidents. Which decisions are right? Select all that apply.",
     "sec": "invest",
     "teach": "KIDNEY: RED urine after a blow, or shock: CT with contrast + LATE pictures; stable: lie, watch, Hb; most need no knife. BLADDER: broken pelvis + red urine: contrast into the bladder. Tear INTO the belly: OPERATE; outside: catheter 10–14 days. TESTICLE swollen after a kick: ultrasound today: torn = operate within 3 days. DIPSTICK only, well: no CT.",
     "options": [
      {
       "t": "Man, 30, crash, broken pelvis, red urine, no blood at the opening: catheter, then contrast into the bladder",
       "ok": true,
       "why": "Up to one in ten broken pelvises tears the bladder.",
       "ref": "GU trauma chapter, scenarios (pelvic fracture + gross haematuria: CT + cystogram)"
      },
      {
       "t": "Girl, 9, horse kick in the flank, red urine, 104/66, pulse 96: CT, bed rest, Hb every six hours",
       "ok": true,
       "why": "Children's kidneys are less well protected, and heal well without a knife.",
       "ref": "GU trauma chapter, populations (children), manage (kidney: stable, observation)"
      },
      {
       "t": "Boy, 15, kicked in the testicles, one side swollen like an orange: ultrasound today",
       "ok": true,
       "why": "A torn testicle can be saved within three days.",
       "ref": "GU trauma chapter, manage (testis: explore if rupture), overview"
      },
      {
       "t": "Man, 40, drunk with a full bladder, blow to the belly, passes nothing, hard belly: wait until he's sober",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "A full bladder bursts at the top. Urine is in his belly: operate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four months later",
     "q": "He writes, 'It takes me three minutes to empty my bladder, and the stream is as thin as a thread.' What do you think?",
     "sec": "complications",
     "teach": "NARROWING through scar: weeks to YEARS later: thin stream, pressing, dribbling, infections, urine stays behind: kidney at risk. TEST: stream measurement, leftover urine, contrast X-ray. SHORT: cut from inside once; LONG or back again: open repair (85–95% lasting). NOT: stretching for ever. TELL everyone about it on discharge.",
     "options": [
      {
       "t": "A scar has narrowed the urethra: urologist, contrast picture, repair",
       "ok": true,
       "why": "You had told him about it. That's why he wrote.",
       "ref": "GU trauma chapter, complications (urethral stricture), followup"
      },
      {
       "t": "An enlarged prostate: tamsulosin",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "At 22 and with this accident? Hardly."
      },
      {
       "t": "Infection: antibiotics for four weeks",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can come along with it, but the pipe is narrow."
      },
      {
       "t": "That's normal after an accident",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Untreated the bladder and later the kidneys suffer."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sees the drop.</b></li><li>Blood at the opening, a butterfly bruise, can't pass urine: no catheter from below.</li><li>Drain the full bladder from above, with ultrasound, two finger-breadths above the bone.</li><li>Broken pelvis with red urine: contrast into the bladder. Red urine after a flank blow: CT.</li><li>Thin stream months later: a scar. Say so on discharge.</li></ul>"
  });

  add({
   "id": "the-lid-that-fell-overnight-54f",
   "chapter": "diplopia-approach",
   "chapterTitle": "Diplopia (double vision): approach",
   "title": "The lid that fell overnight",
   "teaser": "She lifts her eyelid with her finger. Then she sees everything twice. 'It's from the sugar,' the last clinic wrote, 'it'll be gone in three months.' That may be true. But there's one detail that can be seen with a pocket torch, and it changes months into minutes.",
   "specialty": "Eyes and brain",
   "hue": 232,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks at the Pupil",
   "diagnosis": "Third nerve palsy pressed by a brain artery aneurysm",
   "patient": "Woman, 54 years, 64 kg",
   "setting": "Eye clinic, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "86",
    "BP": "168/96",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The nerve that lifts the lid carries the threads for the pupil on its outside. Sugar harms it from the inside: the pupil stays normal. Pressure comes from outside: the pupil becomes wide. A torch tells the two apart. And what presses there may burst tonight."
   },
   "objectives": [
    {
     "t": "Split double vision with one hand",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the third nerve by the pupil",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the other emergencies hidden behind double vision",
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
   "intro": "<p><b>Left lid down since yesterday, sees double, pain behind the left eye for four days.</b> <b>Diabetes for eight years.</b> Smokes.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "COVER one eye: still double? (then it's the eye itself); side by side or above each other; far or near; since when, sudden; PAIN, worst headache ever?; changing during the day (myasthenia); jaw pain when chewing, scalp, > 50 (vessel inflammation); weight, thyroid; vomiting, ALCOHOL; injury; family: brain bleed",
       "a": "<b>Gone when either eye is covered; pain came first, then the lid; no change during the day; no jaw pain; an aunt died 'of a burst head' at 50.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain first, and the aunt. Two sentences that cancel the 'three months'.",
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
       "t": "Lid; where does the eye stand (DOWN and OUT)?; movements in six directions; PUPILS in light and dark: equal? react?; other nerves: face, feeling, swallowing; lid tiring on looking up for 60 s; eye bulging, red; back of the eye: disc; neck, arms, legs, walking",
       "a": "<b>Left eye down and out, can't look in, up or down; left pupil 6 mm, hardly reacts, right 3 mm; no tiring; discs sharp; neck soft; the rest normal.</b>",
       "k": "key",
       "min": 1,
       "why": "WIDE pupil + this eye position = pressure from outside. An aneurysm until the picture says no.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the brain arteries with contrast",
       "tier": 2,
       "tat": 30,
       "a": "<b>7 mm bulge at the left connecting artery, pointing towards the nerve; no blood.</b>",
       "k": "key",
       "why": "Not yet burst. That's the best moment to find it.",
       "sec": "invest"
      },
      {
       "t": "CT without contrast",
       "tier": 2,
       "tat": 15,
       "a": "<b>No bleeding.</b>",
       "k": "key",
       "why": "If there were the headache of her life: blood would have to be looked for, by spinal tap too.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, pressure, ESR/CRP",
       "tier": 1,
       "tat": 60,
       "a": "<b>8.4%; 168/96; 18 / 4.</b>",
       "k": "key",
       "why": "Sugar explains a lot, but no wide pupil. The inflammation values are against a vessel inflammation.",
       "sec": "invest"
      },
      {
       "t": "Kidney value",
       "tier": 1,
       "tat": 60,
       "a": "<b>0.9.</b>",
       "k": "key",
       "why": "For the contrast. But it doesn't wait for the result.",
       "sec": "invest"
      },
      {
       "t": "Antibodies against the muscle switch (AChR)",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Not taken.</b>",
       "k": "key",
       "why": "In myasthenia the pupil is ALWAYS normal.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One hand",
     "q": "She sees double. What's the first test, and what does it tell you?",
     "sec": "glance",
     "teach": "COVER one eye. STILL double = ONE eye ill: lens, cornea, glasses: no hurry. GONE = eyes stand CROOKED: nerve, muscle, orbit, brain: search. THEN: side by side + far = SIXTH (pressure in the head!); above each other, stairs, head tilted = FOURTH; lid + down and out = THIRD; changes in the day = MYASTHENIA; bulging = THYROID.",
     "options": [
      {
       "t": "Cover one eye: if it's gone, the eyes are standing crooked, and I look for nerve, muscle or brain",
       "ok": true,
       "why": "It takes ten seconds and needs no device.",
       "ref": "Diplopia chapter, subtitle, glance (cover test), flows"
      },
      {
       "t": "Read the eye chart: if she sees well, everything's fine",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She sees perfectly with each eye. And has an aneurysm."
      },
      {
       "t": "New glasses",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With crooked eyes no glasses help."
      },
      {
       "t": "MRI, without examining",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "It takes three days, and nobody has looked at the pupil."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The torch",
     "q": "Lid down, eye down and out, and the pupil on this side 6 mm wide. What does the pupil change?",
     "sec": "presentation",
     "teach": "PUPIL WIDE/lazy = PRESSURE = ANEURYSM: CT of the arteries NOW, within the hour. PUPIL NORMAL + everything else completely paralysed + > 50 + sugar/pressure = small vessel: watch daily for a week, gone in 3 MONTHS; not gone: picture. HALF paralysed or < 50 or pain: picture anyway. MYASTHENIA: pupil never.",
     "options": [
      {
       "t": "Something is pressing on the nerve from outside: picture of the brain arteries within the hour",
       "ok": true,
       "why": "Sugar spares the pupil. An aneurysm doesn't.",
       "ref": "Diplopia chapter, subtitle (dilated pupil means compression), pearls (labelling CN3 with pupil as diabetic), scenarios"
      },
      {
       "t": "Nothing: diabetics have such things",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That sentence is in the file. It could have been her last."
      },
      {
       "t": "Eye drops widened it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Nobody gave her any. And drops don't drop a lid."
      },
      {
       "t": "It comes from the pain",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Pain widens both pupils, and both react."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until the operation",
     "q": "7 mm aneurysm, not burst. The team abroad can take her tomorrow. What until then?",
     "sec": "manage",
     "teach": "PRESSING = about to burst: treat within 24–72 h: COIL through the groin or CLIP. UNTIL then: bed, quiet, head raised; PRESSURE < 160 GENTLY (labetalol, nicardipine), not under 120; pain: paracetamol; laxative; NO aspirin, NO ibuprofen, NO thinner. WORST headache, vomits, drowsy: burst: CT, nimodipine 60 mg every 4 h.",
     "options": [
      {
       "t": "Quiet room, pressure gently below 160, paracetamol and a laxative, no aspirin, transfer with a doctor",
       "ok": true,
       "why": "Everything that makes pressure spikes has to go.",
       "ref": "Diplopia chapter, scenarios (painful ptosis: PComm aneurysm), complications (SAH); care STANDARD (AHA/ASA)"
      },
      {
       "t": "Aspirin 300 mg as with a stroke",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "If it bursts tonight, she'll bleed more."
      },
      {
       "t": "Pressure down to 100 at once",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Then the brain gets too little."
      },
      {
       "t": "Home, and fly in two weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "A pressing aneurysm is an alarm that's already ringing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Double, but otherwise",
     "multi": true,
     "q": "Four others who see double. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "JAW hurts when chewing, > 50, scalp: PREDNISOLONE 60 mg (sight threatened: methylprednisolone) TODAY, sample later. DRINKER/vomits a lot, staggers, confused: THIAMINE 500 mg i.v. × 3 daily BEFORE sugar. EYES inwards on both sides + swollen discs: PRESSURE: CT/MRI + veins. EVENING, lid tires: MYASTHENIA: how's the breathing? CHILD: always picture.",
     "options": [
      {
       "t": "Man, 72, jaw pain when chewing, tender temple, double since yesterday: prednisolone 60 mg today",
       "ok": true,
       "why": "Tomorrow he might be blind.",
       "ref": "Diplopia chapter, scenarios (GCA: steroids), pearls (forgetting GCA)"
      },
      {
       "t": "Man, 45, drinks heavily, staggers, confused, eyes don't go outwards: thiamine 500 mg into the vein before glucose",
       "ok": true,
       "why": "It costs next to nothing and saves a memory.",
       "ref": "Diplopia chapter, bt note (Wernicke), drugs (thiamine)"
      },
      {
       "t": "Woman, 25, both eyes turned inwards, headache, swollen discs: brain picture with veins today",
       "ok": true,
       "why": "The sixth nerve is the first to notice pressure.",
       "ref": "Diplopia chapter, scenarios (papilloedema, bilateral CN6: raised ICP)"
      },
      {
       "t": "Girl, 6, squinting for two weeks, vomits in the morning: glasses in spring",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In a child a new squint is a tumour until the picture says no."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six weeks later",
     "q": "The aneurysm is closed with coils. The lid is half open, she still sees double. What do you tell her, and what do you do?",
     "sec": "followup",
     "teach": "NERVE comes back over 3–12 MONTHS, often almost whole if treated early. DOUBLE: one EYE covered or frosted glass, prisms; swap sides. NO DRIVING. SMOKING stops: greatest factor for new aneurysms. PRESSURE < 130/80. FAMILY: if ≥ 2 first-degree relatives have one: pictures. CONTROL picture at 6 months. SUGAR.",
     "options": [
      {
       "t": "'The nerve needs months. Until then we cover one eye, no driving, no more smoking, pressure down, and a check picture in six months'",
       "ok": true,
       "why": "A plan for every day of waiting.",
       "ref": "Diplopia chapter, manage (occlusion/prisms), followup; aneurysm follow-up STANDARD"
      },
      {
       "t": "'Now it'll stay like this'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Too early. It can still improve a great deal."
      },
      {
       "t": "'Drive carefully, slowly'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With two roads before her eyes?"
      },
      {
       "t": "'Eye operation next week'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The eye position is still changing. Earliest after 6 to 12 months."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks at the pupil.</b></li><li>Cover one eye: if double vision goes, the eyes stand crooked, and you have to search.</li><li>Lid down, eye down and out, pupil wide: aneurysm. Picture of the arteries within the hour.</li><li>Pupil normal in an older diabetic: usually gone in three months, but watch it.</li><li>Jaw pain: cortisone today. Drinker who staggers: thiamine. Swollen discs: picture today.</li></ul>"
  });

  add({
   "id": "tired-bones-31f",
   "chapter": "osteomalacia-adult",
   "chapterTitle": "Osteomalacia in adults",
   "title": "Tired bones",
   "teaser": "For a year she's been climbing stairs like an old woman, pulling herself up by the rail. She has been told: rheumatism, sadness, 'all in the head'. In a year of silent retreat she saw the sun only through a paper window. Her bones have noticed.",
   "specialty": "Bones",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Thinks of the Sun",
   "diagnosis": "Osteomalacia (soft bones) from lack of vitamin D",
   "patient": "Woman, 31 years, 50 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "78",
    "BP": "106/68",
    "SpO2": "96%",
    "RR": "15"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Bone is a net into which lime is hung. Osteoporosis: too little net. Here the net is there, but the lime is missing: the bone is soft like green wood. It bends, it hurts, and its muscles are weak. And one can heal it for the price of a few cups of tea."
   },
   "objectives": [
    {
     "t": "Recognise soft bones by pain, gait and three blood values",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Replenish vitamin D with a clear plan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not give the osteoporosis tablet too early",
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
   "intro": "<p><b>Dull pain in the hips, back and ribs for a year; walks like a duck.</b> <b>Can't get up from the floor without hands.</b> A nun; one year of retreat indoors; phenytoin for fits since childhood.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: where, at night, on pressing?; stairs, floor, hair combing; SUN on the skin, veil, retreat, night work; food: milk, eggs, fish; pregnancies, breastfeeding; belly: diarrhoea, operation, coeliac; MEDICINES: PHENYTOIN, carbamazepine, RIFAMPICIN, tenofovir, iron drips; kidney; cramps, tingling; fractures, family",
       "a": "<b>No sun for fourteen months; rice, chilli, hardly any milk; phenytoin 300 mg for 18 years; tingling round the mouth in the mornings; no diarrhoea.</b>",
       "k": "key",
       "min": 1,
       "why": "Three reasons in one person: no sun, no milk, and a tablet that uses up vitamin D.",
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
       "t": "Walk (waddles?); stand up from squatting; muscles: thigh against upper arm; PRESS on shin, ribs, pubic bone; height; tap the CHEEK, cuff on the arm for 3 minutes (cramp = calcium); gums, thyroid scar; spine",
       "a": "<b>Waddles; gets up only by pushing off; shins and ribs painful when pressed with a thumb; hand cramps under the cuff after two minutes; joints free.</b>",
       "k": "key",
       "min": 1,
       "why": "Bones that hurt on pressing, with healthy joints: it isn't rheumatism.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium, phosphate, alkaline phosphatase",
       "tier": 1,
       "tat": 60,
       "a": "<b>7.8 (8.6–10.2); 1.9 (2.5–4.5); 486 (up to 120).</b>",
       "k": "key",
       "why": "Low, low, HIGH: the signature of soft bones. In osteoporosis all three are normal.",
       "sec": "invest"
      },
      {
       "t": "Vitamin D (25-OH), PTH",
       "tier": 2,
       "tat": 1440,
       "a": "<b>5 ng/mL; 240 pg/mL (to 65).</b>",
       "k": "key",
       "why": "Empty tank, and the gland is whipping the last lime out of the bones.",
       "sec": "invest"
      },
      {
       "t": "X-ray of pelvis and thighs",
       "tier": 1,
       "tat": 30,
       "a": "<b>A pale cross-line in the neck of the thigh bone on the right, on the inner side, and in the pubic bone.</b>",
       "k": "key",
       "why": "Looser zone: a tired crack that never finishes healing. Take the weight off!",
       "sec": "invest"
      },
      {
       "t": "Creatinine, liver, coeliac antibodies",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Kidney and gut would need another treatment.",
       "sec": "invest"
      },
      {
       "t": "Bone density",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "It would be low and tempt you to the wrong diagnosis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three values",
     "q": "Calcium low, phosphate low, alkaline phosphatase four times too high. What does she have?",
     "sec": "presentation",
     "teach": "SOFT bones (osteomalacia): Ca ↓/normal, PO₄ ↓, ALP ↑, PTH ↑, vit D < 10–12 ng/mL; pain, WEAK thighs, waddle. POROUS (osteoporosis): all NORMAL, painless until it breaks. MYELOMA/metastases: Ca ↑. PAGET: only ALP ↑. MUSCLE disease: CK ↑. PHOSPHATE very low + vit D normal: kidney leak, tumour, IRON DRIP, tenofovir.",
     "options": [
      {
       "t": "Soft bones: there's enough net, but the lime is missing",
       "ok": true,
       "why": "Three cheap values end a year of searching.",
       "ref": "Osteomalacia chapter, glance, subtitle (high ALP, low phosphate), ddx"
      },
      {
       "t": "Osteoporosis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then the three values would be normal, and she wouldn't be weak."
      },
      {
       "t": "Depression",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She was sad because nobody believed her."
      },
      {
       "t": "Rheumatoid arthritis",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The joints are free. It's the bones that hurt."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "q": "5 ng/mL, calcium 7.8, phenytoin. How do you fill her up?",
     "sec": "manage",
     "teach": "COLECALCIFEROL 50,000 units ONCE a WEEK for 6–10 weeks (total ~300,000–500,000), then 800–2,000 daily; with PHENYTOIN 2–3 times as much. CALCIUM 1,000–1,200 mg a day in portions, FROM day 1 (hungry bones suck it up: calcium may FALL). SUN: arms + face 15–30 min. NEVER one monthly dose of 300,000–600,000: falls.",
     "options": [
      {
       "t": "Vitamin D 50,000 units once a week for eight weeks, calcium 500 mg twice daily with meals, sun every day",
       "ok": true,
       "why": "8 × 50,000 = 400,000. Pain eases within weeks.",
       "ref": "Osteomalacia chapter, subtitle (loading 50,000 IU weekly, calcium 1000–1200 mg/day), drugs"
      },
      {
       "t": "Vitamin D 50,000 units every day for a year",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Poisoning: calcium too high, stones, kidney failure."
      },
      {
       "t": "Only vitamin D, no calcium",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The hungry bones pull the last lime out of the blood: cramps."
      },
      {
       "t": "Just more sun",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "For an empty tank with phenytoin it's not enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bone tablet",
     "q": "The bone density was measured after all: very low. The colleague prescribes alendronate. What do you say?",
     "sec": "pearls",
     "teach": "BISPHOSPHONATE in soft bones: blocks the release of lime: CALCIUM crashes: cramps, fits, heart; cracks heal worse. FIRST vitamin D, calcium, ALP normal (6–12 months), THEN measure again: often +20–40% by itself. RULE: BEFORE every bone tablet: calcium, ALP, vitamin D, kidney. DENOSUMAB likewise.",
     "options": [
      {
       "t": "'Not now. First harden the bones, then measure again. Now it could make her calcium crash'",
       "ok": true,
       "why": "Density rises here with vitamin D alone.",
       "ref": "Osteomalacia chapter, subtitle (avoid bisphosphonates until corrected), scenarios (low BMD on DXA, ALP high)"
      },
      {
       "t": "'Yes, twice a week, she's badly off'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Cramps and fits threaten."
      },
      {
       "t": "'Denosumab injection instead'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It makes calcium crash even more."
      },
      {
       "t": "'Yes, and stop the calcium'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Exactly the wrong way round."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The line in the hip",
     "q": "The X-ray shows a pale cross-line on the INNER side of the neck of the right thigh bone. What do you do about it?",
     "sec": "complications",
     "teach": "INNER side (pressure): usually heals: CRUTCHES, half the weight 6–8 weeks, X-ray after 2 weeks + 6 weeks. OUTER side (tension) or > half through: SCREW it now, otherwise it breaks through. SUDDEN pain, leg short: broken. ALWAYS X-ray the OTHER side too. FITS: a seizure could break it: is phenytoin working?",
     "options": [
      {
       "t": "Crutches, half the weight for six to eight weeks, X-ray again after two, and look at the other hip",
       "ok": true,
       "why": "It heals along with the vitamin D.",
       "ref": "Osteomalacia chapter, subtitle (Looser zones), complications (fractures); fracture care STANDARD"
      },
      {
       "t": "Nothing, it's just a shadow",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The shadow can become a broken hip at 31."
      },
      {
       "t": "A new hip",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The joint is healthy. The bone will heal."
      },
      {
       "t": "Jumping exercises to strengthen the bone",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "First the bone hardens, only then may it be loaded."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "Three months later: ALP 190, she climbs stairs freely. What belongs to the future? Select all that apply.",
     "sec": "followup",
     "teach": "CONTROL at 3 months: Ca, PO₄, ALP, PTH; vit D > 20–30. ALP first RISES, then falls: good. LIFELONG 2,000 units (phenytoin). FITS: change to LEVETIRACETAM slowly (doesn't use up vitamin D). OTHER nuns/monks in retreat, veiled women, TB on RIFAMPICIN: vitamin D as prevention. PREGNANT: the baby gets cramps/rickets.",
     "options": [
      {
       "t": "Vitamin D 2,000 units daily for as long as she takes phenytoin",
       "ok": true,
       "why": "The tablet empties the tank every day.",
       "ref": "Osteomalacia chapter, subtitle (maintenance 800–2000 IU daily, anticonvulsants), bt note"
      },
      {
       "t": "Talk about changing slowly from phenytoin to levetiracetam",
       "ok": true,
       "why": "It needs no vitamin D and fewer checks.",
       "ref": "Osteomalacia chapter, subtitle (phenytoin increases breakdown); change STANDARD"
      },
      {
       "t": "A note to the nunnery: a sunny courtyard and vitamin D for everyone in long retreat",
       "ok": true,
       "why": "One patient, forty protected.",
       "ref": "Osteomalacia chapter, bt note (monks and nuns in retreat)"
      },
      {
       "t": "Everything healed, no more tablets",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The cause is still there: phenytoin."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Thinks of the sun.</b></li><li>Bone pain, weak thighs, duck's gait: calcium, phosphate, alkaline phosphatase, vitamin D.</li><li>Low, low, high: soft bones. All normal: osteoporosis.</li><li>50,000 units a week for eight weeks, with calcium, then 2,000 daily. Never daily 50,000.</li><li>No bone tablet before the lime is back. And ask about phenytoin and rifampicin.</li></ul>"
  });

  add({
   "id": "the-vanishing-tumour-63m",
   "chapter": "primary-cns-lymphoma",
   "chapterTitle": "Primary CNS lymphoma (PCNSL)",
   "title": "The vanishing tumour",
   "teaser": "On the first picture: a glowing lump deep in the brain. He got cortisone 'against the swelling'. After ten days he could speak again, and on the second picture the lump was gone. The family wept with joy. The old neurologist looked at both pictures and said, 'Oh no.'",
   "specialty": "Brain and blood",
   "hue": 278,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keeps the Cortisone Back",
   "diagnosis": "Primary lymphoma of the brain, hidden by cortisone",
   "patient": "Man, 63 years, 71 kg",
   "setting": "Neurology ward, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "74",
    "BP": "134/82",
    "SpO2": "97%",
    "RR": "15"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "There's one brain tumour that melts away under cortisone like butter. That isn't healing. That's hiding. And the sample the surgeon then takes shows only dead cells. Whoever knows this holds the cortisone back for three days, and wins years."
   },
   "objectives": [
    {
     "t": "Recognise the picture that calls for caution with cortisone",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the one exception",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Name the treatment and the search in eye, water and body",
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
   "intro": "<p><b>Forgetful, slow, 'a different person' for six weeks; right hand clumsy.</b> <b>Dexamethasone 16 mg for ten days: much better, the lump invisible on the MRI.</b> Sees 'flies' floating.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What changed first: character, memory, speech, walking?; weeks or months; headache, vomiting, FITS; eyes: 'FLIES', fog; fever, night sweat, weight; HIV risk, transplant, tablets that weaken the defence; earlier cancer; WHICH medicines since WHEN: cortisone!; who decides with him?",
       "a": "<b>First indifferent and forgetful, then the hand; flies in both eyes for three months; no fever; HIV never tested; dexamethasone since ten days; he can still decide for himself.</b>",
       "k": "key",
       "min": 1,
       "why": "The 'flies' in the eye were there first. Nobody connected them.",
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
       "t": "Awake, orientation, remembering 3 words, clock; speech; strength, coordination, walking; back of the eye AND the jelly in front of it (slit lamp); lymph nodes, spleen, TESTICLES; skin",
       "a": "<b>Slow, remembers one of three words; right hand clumsy; slit lamp: cells in the jelly of both eyes; nodes, spleen, testicles normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Cells in the eye: the same illness, in a place where one can look at it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "First MRI, before the cortisone",
       "tier": 2,
       "tat": 60,
       "a": "<b>3 cm lump beside the brain chamber, shines evenly through and through, hardly dark in the middle.</b>",
       "k": "key",
       "why": "Deep, even, by the chamber: lymphoma. A ring with a dark middle: rather glioma, abscess, toxoplasma.",
       "sec": "invest"
      },
      {
       "t": "Second MRI, after ten days of dexamethasone",
       "tier": 2,
       "tat": 60,
       "a": "<b>Almost nothing left to be seen.</b>",
       "k": "key",
       "why": "A disappearing tumour is no proof of 'nothing', but a strong hint of exactly this one.",
       "sec": "invest"
      },
      {
       "t": "HIV test; blood count, LDH, kidney",
       "tier": 1,
       "tat": 60,
       "a": "<b>Negative; LDH 390; clearance 78 ml/min.</b>",
       "k": "key",
       "why": "HIV would change everything. The kidney decides whether he can be given the most important medicine.",
       "sec": "invest"
      },
      {
       "t": "Fluid from the eye or spinal water: cells",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Eye: large malignant B cells.</b>",
       "k": "key",
       "why": "So the diagnosis came without a hole in the skull. Rare luck.",
       "sec": "invest"
      },
      {
       "t": "CT of the body, ultrasound of the testicles, marrow",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Everything free.</b>",
       "k": "key",
       "why": "It must be made sure that it isn't sitting elsewhere as well.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Gone?",
     "q": "The lump has disappeared after ten days of dexamethasone. What do you tell the family?",
     "sec": "glance",
     "teach": "LYMPHOMA cells DIE of cortisone: lump melts for days to weeks, then comes BACK, always. SAMPLE under cortisone: often empty. THEREFORE: EVEN glowing, deep, at the chamber, patient STABLE: NO cortisone BEFORE the sample. OTHERS that shrink: sarcoid, MS lump, TB partly. GLIOMA hardly shrinks.",
     "options": [
      {
       "t": "'I'm happy that he's better. But this isn't healing. It's a hint of a lymphoma, and it'll come back unless we prove and treat it now'",
       "ok": true,
       "why": "True, warm and with a next step.",
       "ref": "PCNSL chapter, glance, scenarios (steroids already started), qbank (avoid before biopsy)"
      },
      {
       "t": "'Healed! Finish the tablets, then home'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In six weeks he'd be back, unable to speak."
      },
      {
       "t": "'It was only an inflammation'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Possible, but that has to be proven, not hoped."
      },
      {
       "t": "'Then he can stay on dexamethasone for ever'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It works for weeks. Then it grows against it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sample",
     "q": "The lump is gone, dexamethasone is still running. How do you get to the proof?",
     "sec": "scenarios",
     "teach": "STOP/taper cortisone if SAFE, MRI again after 1–3 weeks, SAMPLE when it glows. EASIER places first: EYE jelly, SPINAL water (if pressure allows). SAMPLE = thin needle with a frame (stereotactic). DON'T cut the tumour out: no benefit, it's everywhere. EXCEPTION: drowsy, one pupil wide = HERNIATION: dexamethasone AT ONCE, sample later.",
     "options": [
      {
       "t": "Taper the cortisone under close watch, take fluid from the eye, and needle sample as soon as the lump glows again",
       "ok": true,
       "why": "The eye has already given the answer in him.",
       "ref": "PCNSL chapter, scenarios (stop if safe; biopsy later), pearls (no eye exam), invest"
      },
      {
       "t": "Needle into the place where it was, tomorrow",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It would very probably catch only dead cells."
      },
      {
       "t": "Open the skull and cut everything out",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It brings nothing for this tumour and costs a lot of brain."
      },
      {
       "t": "No sample: just start chemotherapy",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without proof nobody may give this treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The exception",
     "q": "In the next room: the same picture, no sample yet, but the man is drowsy, vomits, the right pupil is wide. Cortisone or not?",
     "sec": "drugs",
     "teach": "HERNIATION beats every rule: DEXAMETHASONE 10 mg i.v., then 4 mg every 6 h; HEAD 30° up; MANNITOL 0.5–1 g/kg or salt 3% 250 ml; airway; NEUROSURGEON now. LIFE first, sample later. OTHERWISE for a headache with stable patient: paracetamol. FIT: levetiracetam.",
     "options": [
      {
       "t": "Dexamethasone 10 mg into the vein at once, head up, mannitol, neurosurgeon",
       "ok": true,
       "why": "A dead man needs no diagnosis.",
       "ref": "PCNSL chapter, scenarios (herniation: dexamethasone despite biopsy issue), drugs"
      },
      {
       "t": "No, first the sample",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He won't live to see the result of the sample."
      },
      {
       "t": "Spinal tap to be sure",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With this pressure in the head it can kill him."
      },
      {
       "t": "Dexamethasone 100 mg",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Ten times too much: bleeding, sugar, infections, no better effect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "Proven. Kidney 78 ml/min, fit. The son asks, 'Is there any point?' What do you answer?",
     "sec": "manage",
     "teach": "BACKBONE: METHOTREXATE HIGH-dose (3 g/m² and more) every 2 weeks: goes THROUGH into the brain. ONLY in a centre: WATER, urine ALKALINE, LEVELS, FOLINIC ACID as rescue; kidney ≥ 50. + rituximab, others. THEN: own stem cells or more chemo. RADIATION of the whole brain > 60: dementia. MANY live years, some healed.",
     "options": [
      {
       "t": "'Yes. High-dose methotrexate in a centre abroad. It helps more than half, and some are healed. Without it he has a few months'",
       "ok": true,
       "why": "Hope with numbers, not with promises.",
       "ref": "PCNSL chapter, manage (HD-MTX, consolidation), populations (elderly CrCl ≥ 50), bt note"
      },
      {
       "t": "'No, brain cancer is always fatal'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's true of some. Not of this one."
      },
      {
       "t": "'Radiation of the whole brain, that's gentler'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Over 60 it often steals his mind."
      },
      {
       "t": "'Methotrexate 15 mg a week as for rheumatism'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Hundreds of times too little to reach the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "While he waits",
     "multi": true,
     "q": "Transfer in eight days. What do you do and avoid until then? Select all that apply.",
     "sec": "populations",
     "teach": "FITS: levetiracetam only after a fit, not as prevention. LEG clots very common: movement, ENOXAPARIN 40 mg after the sample. AVOID before methotrexate: IBUPROFEN, CO-TRIMOXAZOLE, OMEPRAZOLE (brake it: poisoning). HEPATITIS B before rituximab: test. HIV + lump: toxoplasma treatment 2 weeks first, HIV tablets. His own WISH in writing now.",
     "options": [
      {
       "t": "Hepatitis B test, because rituximab can awaken the virus",
       "ok": true,
       "why": "A test for a few ngultrum prevents a liver failure.",
       "ref": "PCNSL chapter, subtitle; hepatitis B before rituximab STANDARD (WHO/EASL)"
      },
      {
       "t": "Write down with him what he wants, as long as he can say it",
       "ok": true,
       "why": "In a month he may not be able to.",
       "ref": "PCNSL chapter, presentation (cognitive change); advance care STANDARD"
      },
      {
       "t": "No ibuprofen, no co-trimoxazole, no omeprazole before the methotrexate",
       "ok": true,
       "why": "They hold it back in the body.",
       "ref": "PCNSL chapter, complications (MTX renal toxicity); interactions STANDARD"
      },
      {
       "t": "Raise dexamethasone because he looks so well with it",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Every day more makes the proof and the treatment harder."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Keeps the cortisone back.</b></li><li>A lump deep by the brain chamber that glows evenly: think of lymphoma. No cortisone before the sample.</li><li>Vanished under cortisone isn't healed. It comes back.</li><li>Herniation is the exception: then dexamethasone at once.</li><li>Look into the eye, the spinal water and for HIV. High-dose methotrexate in a centre gives years.</li></ul>"
  });
})();
