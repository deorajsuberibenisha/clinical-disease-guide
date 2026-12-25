/* Clinical Quest cases, set 550 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-knee-that-jumped-back-27m",
   "chapter": "knee-ligament-injuries",
   "chapterTitle": "Knee ligament injuries (ACL, MCL, PCL, LCL)",
   "title": "The knee that jumped back",
   "teaser": "'It was quite crooked, then it jumped back in by itself.' He says it in passing, he's glad about it. The X-ray's normal. The knee wobbles in all directions like a puppet's. And that he said 'by itself' is the most important sentence of the night: for a while everything was stretched over an edge, the artery too.",
   "specialty": "Orthopaedics / Vascular surgery",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What He Said in Passing",
   "diagnosis": "Knee dislocation that went back by itself, with artery injury",
   "patient": "Man, 27 years, 67 kg",
   "setting": "Regional hospital emergency",
   "vitals": {
    "BP": "128/78",
    "Pulse": "96",
    "SpO2": "98%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The artery behind the knee has only a few hours after a tear. The pulse can still be felt at first, because the inner layer's only cracked. Then it closes, at home, at night."
   },
   "objectives": [
    {
     "t": "Recognise a dislocation that's no longer one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure the artery instead of only feeling it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know which knee needs time and which needs an operation",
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
   "intro": "<p><b>Slid under a taxi with his motorbike three hours ago.</b> Knee <b>swollen, only slightly painful</b>. <b>X-ray: no fracture, joint in place.</b> The registrar has written <b>'sprain'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exactly: which direction, how did it LOOK, who straightened it; time; bang; foot cold, numb, pale, now or then; can he lift the foot; head, neck, chest, belly (motorbike!); open wound; tetanus; smoking; drugs; last meal",
       "a": "<b>'Bent sideways, then it jumped'; foot pale and 'asleep' for a while; no other pain; 11.40 pm, now 2.40 am.</b>",
       "k": "key",
       "min": 1,
       "why": "Three hours have already gone. The limit's about six.",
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
       "t": "Whole man first. LEG: pulses foot + behind the ankle BOTH sides; ankle pressure index; colour, warm, refill; LIFT the foot + big toe, feeling between toe 1 and 2 (peroneal nerve); calf hard?; knee STRAIGHT: opens inward/outward?, Lachman, sag; skin dimple; no repeated testing",
       "a": "<b>Pulse can be felt, but weaker; index 0.74; can't lift the foot well; opens inward and outward when straight; Lachman positive; calf soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Opens when STRAIGHT: at least two ligaments + capsule. That's a dislocation.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT angiography, at once",
       "tier": 1,
       "tat": 20,
       "a": "<b>Tear in the inner layer of the artery behind the knee, half closed.</b>",
       "k": "key",
       "why": "Index under 0.9: picture. No pulse: straight to theatre, without a picture.",
       "sec": "invest"
      },
      {
       "t": "X-ray before and after",
       "tier": 1,
       "tat": 10,
       "a": "<b>No fracture; a small chip on the outside.</b>",
       "k": "key",
       "why": "The chip on the outside is a calling card: cruciate ligament torn (Segond).",
       "sec": "invest"
      },
      {
       "t": "Creatinine, CK, blood group, blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>0.9; 600; done; 13.2.</b>",
       "k": "key",
       "why": "For the operation tonight.",
       "sec": "invest"
      },
      {
       "t": "MRI of the knee",
       "tier": 3,
       "tat": 40,
       "a": "<b>Later, after the artery.</b>",
       "k": "key",
       "why": "The ligaments have weeks, the artery hours.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Sprain'",
     "q": "X-ray normal, knee in place, opens to both sides when straight. What is it really?",
     "sec": "scenarios",
     "teach": "≥ 2 big ligaments torn = KNEE DISLOCATION, though it's back (up to half!). Artery torn in ~1 in 5–10, peroneal nerve ~1 in 4–5. EVERY multi-ligament knee: index, check hourly 24–48 h, admit. Little pain = capsule torn, blood runs off.",
     "options": [
      {
       "t": "A dislocation that went back by itself. The artery has to be examined now",
       "ok": true,
       "why": "The registrar crosses out 'sprain' and starts running.",
       "ref": "Knee ligament chapter, glance, scenarios (spontaneous reduction, vascular emergency) and pearls; frequencies STANDARD"
      },
      {
       "t": "A sprain, bandage and home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He'd come back with a black foot."
      },
      {
       "t": "A single torn cruciate ligament",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then it wouldn't open to both sides."
      },
      {
       "t": "Loose joints by birth",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The other knee's firm, so he wasn't born with it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feel or measure",
     "q": "The pulse can be felt. Does that reassure you?",
     "sec": "pearls",
     "teach": "NO. ANKLE PRESSURE INDEX = ankle systolic ÷ arm systolic: 95 ÷ 128 = 0.74. < 0.9 → CT angio; ≥ 0.9 + good pulse: observe + repeat. HARD signs (no pulse, cold, bleeding, growing lump): THEATRE directly. Inner-layer tear closes within hours–days.",
     "options": [
      {
       "t": "No. Ankle pressure 95 divided by arm pressure 128 is 0.74: under 0.9, so CT angiography now",
       "ok": true,
       "why": "A cuff, a Doppler, one division.",
       "ref": "Knee ligament chapter, invest and pearls (ABPI); threshold STANDARD"
      },
      {
       "t": "Yes, pulse there, artery whole",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Many legs have been lost over that sentence."
      },
      {
       "t": "Feel again tomorrow morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "At six o'clock the time's up."
      },
      {
       "t": "Yes, because the foot's still warm",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The foot's the last to notice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "Artery half torn, three hours since the accident. What's the plan?",
     "sec": "manage",
     "teach": "Vascular surgeon NOW: flow back within 6 h: bypass from the vein of the OTHER leg; HEPARIN when no other bleeding (80 IU/kg ≈ 5,000 IU, surgeon decides); calf opened (4 compartments) if > 6 h/swollen; frame over the knee. LIGAMENTS later: 1–3 weeks. No surgeon here: TRANSFER at once, ring first.",
     "options": [
      {
       "t": "Repair the artery tonight, hold the knee with an outer frame, sew the ligaments in one to three weeks",
       "ok": true,
       "why": "First the river, then the bridge.",
       "ref": "Knee ligament chapter, glance, manage (urgent vascular assessment); sequence and timing STANDARD"
      },
      {
       "t": "First sew the ligaments, then the artery",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A firm knee on a dead leg."
      },
      {
       "t": "Aspirin and observe",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "For half-closed that's not enough."
      },
      {
       "t": "Transfer on Monday with a letter",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Monday's fifty hours after the end of the time limit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The ordinary knee",
     "q": "The next one: footballer, 22, twist, 'pop', thick within an hour, firm to the sides, Lachman positive, pulses good, index 1.05. What does he need?",
     "sec": "manage",
     "teach": "Isolated ACL: swelling, crutches, STRAIGHTEN fully, thigh training from day 1; MRI by plan. REHAB ≥ 3 months first; operation if it gives way, turning sport, meniscus repairable. LOCKED knee: bucket-handle: arthroscopy in days–weeks. After operation: sport ≥ 9 months + tests.",
     "options": [
      {
       "t": "Training first, at least three months. Operation if it keeps giving way or he wants to go on with turning sports",
       "ok": true,
       "why": "About half manage without an operation.",
       "ref": "Knee ligament chapter, glance, manage and scenarios; proportion STANDARD"
      },
      {
       "t": "Operation tomorrow",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "In a swollen, stiff knee it'd stay stiff."
      },
      {
       "t": "Plaster for six weeks",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The muscle he needs would melt."
      },
      {
       "t": "Back to football in three weeks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The meniscus would be next."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The year after",
     "multi": true,
     "q": "What do you plan for the young man with the dislocated knee? Select all.",
     "sec": "manage",
     "teach": "HOURLY checks 48 h: pulse, calf, toe stretch. FOOT DROP: splint today (heel cord!), nerve test 3–6 weeks, nerve/tendon transfer later. LIGAMENTS 1–3 weeks. CLOTS: enoxaparin 40 mg after the artery surgeon agrees. Aspirin 75–100 mg by surgeon. Rehab 9–12 months. Work, licence, money. Helmet, boots.",
     "options": [
      {
       "t": "Check pulse and calf every hour for two days",
       "ok": true,
       "why": "The repaired artery can close, the calf can swell.",
       "ref": "Knee ligament chapter, pearls (missing popliteal injury); check schedule STANDARD"
      },
      {
       "t": "A splint for the hanging foot from today, so that the heel cord doesn't shorten",
       "ok": true,
       "why": "The nerve needs months. The heel only weeks.",
       "ref": "Knee ligament chapter, scenarios; foot drop care STANDARD"
      },
      {
       "t": "Tell him honestly: it'll take about a year until the leg's really his again",
       "ok": true,
       "why": "Whoever knows the distance can pace himself.",
       "ref": "Knee ligament chapter, manage (criteria-based return); prognosis STANDARD"
      },
      {
       "t": "Full weight on it tomorrow so that he doesn't get stiff",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The frame stays until the ligaments are sewn."
      },
      {
       "t": "Compression stocking on this leg",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "On a freshly sewn artery that's dangerous."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Knee loose in two directions = dislocation, even when it's back in place and the X-ray's normal.</b></li><li>Pulse palpable isn't enough: ankle ÷ arm under 0.9 = CT angiography. No pulse: theatre.</li><li>Blood flow back within six hours. Ligaments later.</li><li>Single cruciate ligament: train first, operate if it gives way.</li></ul>"
  });

  add({
   "id": "she-is-only-asleep-31f",
   "chapter": "benzodiazepine-overdose",
   "chapterTitle": "Benzodiazepine and Z-drug overdose",
   "title": "She's only asleep",
   "teaser": "Empty strip of clonazepam beside the bed. She's sleeping deeply, breathes calmly, pressure good. 'There's an antidote!' says the young doctor and is already holding the ampoule. She's been taking this drug every evening for three years. And at the bottom of the handbag lies a second strip.",
   "specialty": "Emergency medicine / Toxicology",
   "hue": 262,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Second Strip",
   "diagnosis": "Clonazepam overdose with a hidden paracetamol poisoning",
   "patient": "Woman, 31 years, 50 kg",
   "setting": "Regional hospital emergency",
   "vitals": {
    "RR": "13",
    "SpO2": "95%",
    "BP": "108/66",
    "Pulse": "78",
    "Temp": "36.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "What's making her sleep will hardly kill her. What she'd die of on Thursday causes no complaint today. And the 'antidote' may bring on a fit that nobody can stop."
   },
   "objectives": [
    {
     "t": "Keep the airway free: that's the treatment",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the second poison in everyone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Be there when she wakes",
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
   "intro": "<p><b>Found by her sister at 9 pm, well at 5 pm.</b> <b>Wakes to loud calling, slurs, drops off again.</b> <b>Clonazepam for sleep for three years.</b> A letter lay on the table.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Sister, ambulance, HANDBAG, waste bin: which tablets, how many, WHEN; alcohol; which does she take daily, how long; fits; opioids, tramadol, amitriptyline, propranolol in the house; pregnant; lying how long; fall; letter; earlier attempts; children at home: safe?",
       "a": "<b>Handbag: paracetamol 500 mg, 20 of 20 missing; no alcohol; no epilepsy; the sister's got the two children with her.</b>",
       "k": "key",
       "min": 1,
       "why": "20 × 500 mg = 10 g. At 50 kg that's 200 mg per kilo.",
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
       "t": "AIRWAY: snores, gurgles, coughs?; GCS; breath rate, SpO₂, CO₂; PUPILS: pinpoint (opioid), wide (tricyclic); skin dry/wet; pulse, ECG; temperature; bowel sounds; reflexes, clonus; head, injuries; arms: cuts; muscles pressed (long lie)",
       "a": "<b>GCS 12; cough strong; pupils medium; ECG soon; no injury; muscles soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Sleeping with normal values: fits benzodiazepine alone. Every deviation = a second poison.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sugar, at once",
       "tier": 1,
       "tat": 2,
       "a": "<b>86.</b>",
       "k": "key",
       "why": "The cheapest wrong diagnosis in the world.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>QRS 88 ms, QTc 430.</b>",
       "k": "key",
       "why": "QRS over 100: tricyclics: bicarbonate, never flumazenil.",
       "sec": "invest"
      },
      {
       "t": "Paracetamol level 4 hours or more after swallowing",
       "tier": 1,
       "tat": 20,
       "a": "<b>168 mg/L at 4 hours.</b>",
       "k": "key",
       "why": "In EVERYONE with an overdose, asked for or not. The line at 4 hours lies at 100 mg/L (UK) or 150 (US). She's above both.",
       "sec": "invest"
      },
      {
       "t": "ALT, INR, creatinine, blood gas, salicylate, pregnancy test",
       "tier": 1,
       "tat": 15,
       "a": "<b>22; 1.0; 0.7; CO₂ 47; none; negative.</b>",
       "k": "key",
       "why": "All still normal: she's come in time.",
       "sec": "invest"
      },
      {
       "t": "Drug screen in the urine",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "It proves what she takes every evening anyway.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The antidote",
     "q": "'Flumazenil 0.2 mg?' asks the young doctor. What do you say?",
     "sec": "glance",
     "teach": "NO: dependent for 3 years (withdrawal FITS, and then diazepam no longer works), unknown mixture, tricyclic/wide QRS, epilepsy. Also wears off in 20–120 min: asleep again. ONLY: patient not used to it, oversedated by US with midazolam: ADULT 0.2 mg steps, max 1 mg; CHILD 0.01 mg/kg steps (max 0.2 mg), total max 0.05 mg/kg or 1 mg.",
     "options": [
      {
       "t": "'No. She's been taking it for three years: it could give her fits, and we don't know what else she's swallowed. She needs a free airway and time'",
       "ok": true,
       "why": "The ampoule goes back into the drawer.",
       "ref": "Benzodiazepine overdose chapter, glance, drugs, populations and pearls"
      },
      {
       "t": "'Yes, then we'll know at once'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "We'd know at once why one doesn't do it."
      },
      {
       "t": "'Yes, but the whole ampoule'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The fit would come more quickly."
      },
      {
       "t": "'Rather caffeine by vein'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It wakes nobody and makes the heart race."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The real treatment",
     "q": "GCS 12, coughs, breathes 13 times a minute, 95%. What does she need now?",
     "sec": "manage",
     "teach": "Recovery position LEFT side, head up 30° when awake, suck out; monitor, CO₂ trend; vein; every 15 min GCS + RR. Snores: jaw forward, airway. TUBE: doesn't protect airway + not improving, RR < 8, CO₂ rising. Naloxone 0.04–0.4 mg if pinpoint/slow breath. CHARCOAL now: no (drowsy, 4 h).",
     "options": [
      {
       "t": "On her side, monitor, look every fifteen minutes, suction beside the bed. A tube only if the airway or the breath fail",
       "ok": true,
       "why": "The best drug's a nurse who sits there.",
       "ref": "Benzodiazepine overdose chapter, glance, manage and scenarios; check schedule STANDARD"
      },
      {
       "t": "Tube straight away for all below 15",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She's coughing by herself. A tube has its own dangers."
      },
      {
       "t": "Stomach tube and wash it out",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "After four hours there's nothing to fetch, but plenty for the lung."
      },
      {
       "t": "Black charcoal quickly into the mouth",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Drowsy + charcoal = charcoal in the lung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The second strip",
     "q": "Paracetamol 168 mg/L four hours after swallowing. 50 kg. What do you give?",
     "sec": "invest",
     "teach": "ACETYLCYSTEINE by vein: 150 mg/kg = 7,500 mg in 200 mL glucose 5% over 1 h; 50 mg/kg = 2,500 mg in 500 mL over 4 h; 100 mg/kg = 5,000 mg in 1 L over 16 h. (Or 100 mg/kg over 2 h, then 200 mg/kg over 10 h.) Within 8 h: almost full protection. Itch, wheeze: pause, cetirizine, slower: go ON.",
     "options": [
      {
       "t": "Acetylcysteine by vein now: 7.5 g over one hour, then 2.5 g over four hours, then 5 g over sixteen",
       "ok": true,
       "why": "Within eight hours it saves almost every liver.",
       "ref": "Benzodiazepine overdose chapter, glance, invest, pearls (paracetamol level in all); acetylcysteine regimen STANDARD"
      },
      {
       "t": "Wait until ALT rises",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It rises tomorrow. The best hours would've gone."
      },
      {
       "t": "0.75 g over one hour",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A decimal point too far left, a liver too few."
      },
      {
       "t": "Nothing, she's got no pain",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "On the first day no one has."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When she wakes",
     "q": "Six o'clock in the morning. She opens her eyes, sees you and turns away: 'Why didn't you let me?' What do you say?",
     "sec": "manage",
     "teach": "Sit down. 'I'm glad you're here. It must have been unbearable.' Ask, don't preach. ASSESS when awake: plan, letter, hopeless, alcohol, violence at home?, children, what holds her. PSYCHIATRY before going home, always. 1:1 watch; no scissors, belt, tablets. Sister. No blame.",
     "options": [
      {
       "t": "'I'm glad that you're alive. It must've been too much to bear. I'm staying here, and if you like you can tell me'",
       "ok": true,
       "why": "For a long time nothing. Then: 'He hits me.'",
       "ref": "Benzodiazepine overdose chapter, glance, manage, pearls (psychiatric review); wording STANDARD"
      },
      {
       "t": "'Think of your children!'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's thinking of them. That's part of the pain."
      },
      {
       "t": "'It was only a cry for help'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then somebody should be hearing it."
      },
      {
       "t": "'You may go when you're awake'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Back to the same evening."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before she goes home",
     "multi": true,
     "q": "What must be in place before she leaves? Select all.",
     "sec": "pearls",
     "teach": "VIOLENCE: safe place, social worker, police only with her will (children in danger: duty). CLONAZEPAM: not stop suddenly! after ≥ 3 years: −10% every 2–4 weeks; weekly packs, sister keeps them. DEPRESSION: SSRI (safe in overdose; no amitriptyline), therapy. SAFETY PLAN, number, visit in ≤ 7 days. ALT/INR normal at the end of NAC.",
     "options": [
      {
       "t": "Clonazepam isn't stopped from one day to the next but reduced slowly, handed out in weekly packs",
       "ok": true,
       "why": "An abrupt end means fits, a full box the next chance.",
       "ref": "Benzodiazepine overdose chapter, populations (chronic users: withdrawal); taper and dispensing STANDARD"
      },
      {
       "t": "A safe place for her and the children, before evening comes",
       "ok": true,
       "why": "Tablets were her way out. She needs a door.",
       "ref": "Benzodiazepine overdose chapter, manage, pearls (assess risk); violence response STANDARD"
      },
      {
       "t": "A written safety plan, and somebody who sees her within a week",
       "ok": true,
       "why": "The first week's the most dangerous.",
       "ref": "Benzodiazepine overdose chapter, pearls (psychiatric review); follow-up timing STANDARD"
      },
      {
       "t": "Amitriptyline 75 mg, a pack of thirty, so that she sleeps",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That's a pack that kills."
      },
      {
       "t": "Ring the husband to pick her up",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Listen once more to her first sentence."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sleeps deeply, values normal: free airway, side position, watch. That's the treatment.</b></li><li>No flumazenil in regular users, unknown mixtures, epilepsy or a wide QRS.</li><li>Paracetamol level in EVERY overdose. Acetylcysteine within 8 hours.</li><li>Nobody goes home without a talk, a plan and a safe place.</li></ul>"
  });

  add({
   "id": "the-empty-packets-under-the-bed-42f",
   "chapter": "binge-eating-disorder",
   "chapterTitle": "Binge eating disorder (BED)",
   "title": "The empty packets under the bed",
   "teaser": "HbA1c 9.4%, third diet sheet, 'no willpower' says the note. She nods, as always. You put the sheet aside and ask what nobody's asked: 'Are there times when you eat and can't stop, even though it hurts?' She looks at the door, whether it's closed.",
   "specialty": "Mental health / Diabetes",
   "hue": 316,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Unasked Question",
   "diagnosis": "Binge eating disorder behind uncontrolled diabetes",
   "patient": "Woman, 42 years, 89 kg, 157 cm",
   "setting": "District hospital diabetes clinic",
   "vitals": {
    "BP": "144/90",
    "Pulse": "82",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every strict diet is the run-up to the next attack. And a sugar-lowering drug set for the evening of the attack can bring her down to 38 the next morning, when she's eating nothing out of shame."
   },
   "objectives": [
    {
     "t": "Ask without shaming",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the eating illness, not only the weight",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Fit the diabetes drugs to a life with attacks",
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
   "intro": "<p><b>Type 2 diabetes for five years, HbA1c 7.8, 8.6, now 9.4%.</b> <b>Weight up and down by 15 kg.</b> The next step on the sheet: <b>gliclazide doubled and a strict diet</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Door closed. 'Many people tell me...': attacks: how often, what, how much, can she stop?; afterwards: disgust, VOMITING, laxative, starving, sport?; when: evening, alone, after which feeling; since when; diets; NIGHT eating; missed INSULIN/tablets; low sugar; mood, wish to die; violence, abuse; snoring; drugs: olanzapine, steroid; periods; what have others said about her weight",
       "a": "<b>Four times a week, late evening, biscuits and rice until it hurts; never vomits; fasts the next morning; since her first diet at sixteen; 'my mother-in-law calls me a cow'; twice trembling with 58 mg/dL before noon.</b>",
       "k": "key",
       "min": 1,
       "why": "Fasting in the morning + gliclazide: hence the trembling.",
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
       "t": "Weigh only with her consent, back to the display; blood pressure, right cuff; feet: feeling, pulses; dark skin folds; liver; teeth, knuckles (vomiting); thyroid",
       "a": "<b>BMI 36; feet good; dark neck; teeth and hands healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "Healthy teeth + knuckles fit in with: she doesn't vomit.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "HbA1c, sugar diary with meals",
       "tier": 1,
       "tat": 10,
       "a": "<b>9.4%; nights 290–340, late mornings 58–70.</b>",
       "k": "key",
       "why": "Not 'bad compliance': a pattern with a reason.",
       "sec": "invest"
      },
      {
       "t": "Lipids, ALT, creatinine, urine protein, TSH",
       "tier": 1,
       "tat": 10,
       "a": "<b>High; 58; 0.8; +; normal.</b>",
       "k": "key",
       "why": "Liver and kidneys are suffering quietly along.",
       "sec": "invest"
      },
      {
       "t": "Mood (PHQ-9), potassium if vomiting",
       "tier": 1,
       "tat": 10,
       "a": "<b>14; not needed.</b>",
       "k": "key",
       "why": "Every second person has a depression along with it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "How do you ask so that she can answer?",
     "sec": "pearls",
     "teach": "NORMALISE: 'Many people with diabetes have times when they eat a lot and can't stop. Do you know that?' Permission before weight; words: 'weight', not 'fat'. BED: ≥ 1/week, 3 months, loss of control, distress, NO vomiting/laxative. Vomiting: BULIMIA. In sleep/night: other.",
     "options": [
      {
       "t": "'Many people have evenings when they eat and can't stop, even though they don't want to. Do you know that?'",
       "ok": true,
       "why": "'I thought I was the only one.' She cries, and then she tells.",
       "ref": "Binge eating chapter, glance, presentation, ddx and pearls (not asking); wording STANDARD"
      },
      {
       "t": "'You're not keeping to the diet, are you?'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She nods. The door's shut again."
      },
      {
       "t": "'How much do you weigh again?'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She's been told the number every month for five years."
      },
      {
       "t": "Not ask, it'd embarrass her",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The silence is what's embarrassing her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The strict diet",
     "q": "The sheet says: 1,000 kcal, no rice, no breakfast. What do you say about it?",
     "sec": "glance",
     "teach": "STRICT diet → hunger + forbidden → ATTACK → shame → fasting → attack. INSTEAD: REGULAR: 3 meals + 2 small ones, every 3–4 h, breakfast especially after an attack; nothing forbidden, plate model. Order: attacks FIRST, weight later. Weight stays or falls a bit.",
     "options": [
      {
       "t": "Tear it up. She eats regularly, three meals and two small ones, breakfast especially after an attack",
       "ok": true,
       "why": "That's the last thing she'd expected from a doctor.",
       "ref": "Binge eating chapter, glance (regular eating rather than dieting) and pearls; meal pattern STANDARD"
      },
      {
       "t": "Carry it through, this time under control",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The tightest diet makes the biggest attack."
      },
      {
       "t": "Fast for 24 hours after an attack",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's the start of the next one."
      },
      {
       "t": "Lock the kitchen",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then it's the shop, and more shame."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Trembling before noon",
     "q": "Gliclazide 80 mg × 2. After an evening attack she eats nothing until 2 pm: 58 mg/dL. What do you change?",
     "sec": "drugs",
     "teach": "SULFONYLUREA/insulin fixed + irregular eating = LOW sugar. Gliclazide DOWN/stop; METFORMIN up to 1 g × 2; then a drug without lows: SGLT2 inhibitor (kidney protein! not if fasting/vomiting: ketones), GLP-1 if obtainable (less hunger; watch mood/eating). Low: 15 g sugar. ACE inhibitor: urine +, 144/90. Statin.",
     "options": [
      {
       "t": "Reduce gliclazide or stop it, metformin to the full dose, and add a drug that doesn't cause lows",
       "ok": true,
       "why": "The lows had been driving her to the biscuits too.",
       "ref": "Binge eating chapter, drugs (metformin), manage (comorbidity); diabetes drug choice STANDARD"
      },
      {
       "t": "Double gliclazide because of 9.4%",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "At 11 am she'd be lying on the market."
      },
      {
       "t": "Fast-acting insulin in a fixed dose each evening",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "On an evening without an attack it could kill her."
      },
      {
       "t": "Stop all drugs until the attacks have gone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The sugar would go on doing harm for months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "What treats the attacks themselves?",
     "sec": "manage",
     "teach": "1 GUIDED SELF-HELP (booklet + short talks, ~4–9 sessions over 16 weeks); 2 not better after ~4 weeks: CBT-ED in a group/alone (16–20). Diary: feeling → attack; detour list (ring sister, walk, wash hair) 20 min. DRUG only in addition: fluoxetine 20 → 60 mg (depression!). Lisdexamfetamine: hardly obtainable, pressure.",
     "options": [
      {
       "t": "Guided self-help with a diary and regular talks, then special talk therapy if it isn't enough. Fluoxetine additionally because of her depression",
       "ok": true,
       "why": "In week eight one attack in place of four.",
       "ref": "Binge eating chapter, glance, manage and drugs; session numbers and dose STANDARD"
      },
      {
       "t": "Slimming tablets from the market",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Often with sibutramine: heart and mind pay."
      },
      {
       "t": "A stomach operation next month",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "First the attacks, then talk about it."
      },
      {
       "t": "More self-discipline",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's been disciplined for 26 years. It's an illness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What counts",
     "multi": true,
     "q": "What do you agree on for the next months? Select all.",
     "sec": "pearls",
     "teach": "GOALS: attacks/week, breakfasts, lows: not kilos. RELAPSE belongs: 'What happened before it?' ALONE at home: mother-in-law: talk/family session; no comments on weight or plate. MOOD: wish to die asked each time. Walk with a friend. HbA1c 3 months, eyes, feet. Team: ALL use neutral words.",
     "options": [
      {
       "t": "Count attacks and breakfasts, not kilos",
       "ok": true,
       "why": "Kilos disappoint. Breakfasts can be managed.",
       "ref": "Binge eating chapter, glance, pearls (weight stigma); goals STANDARD"
      },
      {
       "t": "With her consent talk with the family: no more remarks about her weight",
       "ok": true,
       "why": "'Cow' was the trigger on three evenings out of four.",
       "ref": "Binge eating chapter, glance (avoid stigma), presentation; family step STANDARD"
      },
      {
       "t": "After a relapse breakfast the next morning and a call, no punishment",
       "ok": true,
       "why": "One evening's an evening, not the end.",
       "ref": "Binge eating chapter, manage (regular eating); relapse plan STANDARD"
      },
      {
       "t": "Weigh her every week in the waiting room",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She'd be shamed, and wouldn't come back."
      },
      {
       "t": "Photos of slim women on the fridge",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Shame's what the attacks live on."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Diabetes out of control, weight up and down: ask kindly about attacks of eating.</b></li><li>No strict diet: regular meals, above all breakfast.</li><li>Sulfonylurea and fixed insulin are dangerous when meals are missed.</li><li>Guided self-help, then therapy. Count attacks, not kilos.</li></ul>"
  });

  add({
   "id": "a-little-of-everything-35f",
   "chapter": "mixed-connective-tissue-disease",
   "chapterTitle": "Mixed connective tissue disease",
   "title": "A little of everything",
   "teaser": "'A bit of lupus, a bit of scleroderma, a bit of muscle,' three letters from three clinics, three names. Her fingers look like small sausages and turn white in the cold. Everybody has treated a piece. Nobody has asked why she now stops on the stairs.",
   "specialty": "Rheumatology",
   "hue": 324,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Why Does She Stop?",
   "diagnosis": "Mixed connective tissue disease with beginning high lung pressure",
   "patient": "Woman, 35 years, 51 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "114/72",
    "Pulse": "92",
    "SpO2": "96%, 89% after stairs",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Fingers and joints are what she complains about. What she may die of is quieter: the pressure in the vessels of her lungs. In four months it's gone from 'a bit out of breath' to 'stops on the stairs'."
   },
   "objectives": [
    {
     "t": "See the one illness behind three names",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for lung pressure, every year",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat by organ and plan a pregnancy carefully",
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
   "intro": "<p><b>White fingers in the cold for six years, swollen hands, painful joints, weak thighs.</b> <b>For four months breathless on the second floor.</b> Takes <b>ibuprofen</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fingers: white–blue–red, sores; swollen hands; joints, morning stiffness; muscles: stairs, combing hair; skin, sun, mouth sores; SWALLOWING, burning; BREATH: stairs, lying, fainted, legs swollen, cough; dry eyes; pain in the face; clots, miscarriages; drugs: ibuprofen; children wanted; smoking",
       "a": "<b>All of it a bit; food sticks; almost fainted once when running for the bus; wants a second child next year.</b>",
       "k": "key",
       "min": 1,
       "why": "Almost fainted on exertion + white fingers: think of the lung vessels today.",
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
       "t": "Hands: puffy, nail fold, sores; skin upwards thick?; joints; strength thigh/upper arm; NECK VEINS, second heart sound LOUD, lift at the breastbone, liver, ankles; lungs: fine crackles below; mouth; face feeling",
       "a": "<b>Fingers puffy, wide loops in the nail fold; thighs 4/5; second heart sound loud; no crackles; ankles slim.</b>",
       "k": "key",
       "min": 1,
       "why": "The loud second sound is the lung valve slamming.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ANA with pattern, anti-U1-RNP, dsDNA, Sm, Scl-70, Jo-1",
       "tier": 1,
       "tat": 20,
       "a": "<b>1:2560 speckled; U1-RNP very high; others negative.</b>",
       "k": "key",
       "why": "The key: RNP very high + puffy hands + white fingers = one name.",
       "sec": "invest"
      },
      {
       "t": "CK, blood count, urine, creatinine, CRP",
       "tier": 1,
       "tat": 10,
       "a": "<b>640; white cells 3.2; clean; 0.7; 9.</b>",
       "k": "key",
       "why": "Muscle's affected, kidney not.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound + NT-proBNP",
       "tier": 1,
       "tat": 30,
       "a": "<b>Pressure estimate 52 mmHg, right chamber slightly wide; 480.</b>",
       "k": "key",
       "why": "At diagnosis and EVERY year. In between, when she stops on the stairs.",
       "sec": "invest"
      },
      {
       "t": "Lung function with gas transfer, fine CT",
       "tier": 1,
       "tat": 40,
       "a": "<b>Volume 88%, gas transfer 46%; lung tissue clear.</b>",
       "k": "key",
       "why": "Volume good, transfer bad: it's the vessels.",
       "sec": "invest"
      },
      {
       "t": "Right heart catheter",
       "tier": 2,
       "tat": 60,
       "a": "<b>Mean 34 mmHg, wedge 9: high lung pressure from the arteries.</b>",
       "k": "key",
       "why": "No treatment for lung pressure without it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One name",
     "q": "White fingers, puffy hands, joints, weak muscles, U1-RNP very high. What do you tell her?",
     "sec": "glance",
     "teach": "MCTD: RNP high + ≥ 3: Raynaud, puffy hands, arthritis, myositis, thick fingers. Changes over years (→ scleroderma, lupus): re-think yearly. dsDNA/kidney: lupus; Scl-70, tight skin: scleroderma. Dangers: LUNG PRESSURE, lung scarring.",
     "options": [
      {
       "t": "'It's ONE illness that carries pieces of several. It has a name: mixed connective tissue disease, and we'll look at your lungs above all'",
       "ok": true,
       "why": "She lays the three letters on top of one another.",
       "ref": "Mixed connective tissue chapter, glance, ddx, pearls (label not fixed); criteria STANDARD"
      },
      {
       "t": "'You've got three illnesses'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Three treatments, three doctors, nobody for the stairs."
      },
      {
       "t": "'It's rheumatism, live with it'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With that one overlooks what's life-threatening."
      },
      {
       "t": "'The blood test's wrong, too many things at once'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It's just the one that explains it all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The stairs",
     "q": "Why does she stop on the stairs?",
     "sec": "scenarios",
     "teach": "PULMONARY HYPERTENSION: breathless/near-faint on exertion, loud P2, gas transfer ↓ with good volume, echo. Others: LUNG SCAR (crackles, volume ↓), weak breathing muscles, anaemia, clots, heart muscle. ECHO + gas transfer yearly. Refer within WEEKS; fainted: at once.",
     "options": [
      {
       "t": "Presumably high pressure in the lung arteries: heart ultrasound and gas transfer this week, then the catheter",
       "ok": true,
       "why": "The chief cause of death in this illness, and treatable.",
       "ref": "Mixed connective tissue chapter, glance, invest, scenarios (falling DLCO) and pearls"
      },
      {
       "t": "Out of condition because of her joints",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Being unfit doesn't make a loud heart sound."
      },
      {
       "t": "Asthma: inhaler and come in half a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Half a year could be all the time there is."
      },
      {
       "t": "Anxiety",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's said to young women, until they faint."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "By organ",
     "q": "What does she get?",
     "sec": "manage",
     "teach": "LUNG PRESSURE: centre: SILDENAFIL 20 mg × 3 (+ ERA: bosentan/ambrisentan; NOT in pregnancy), in MCTD immunosuppression can help too. MUSCLE: prednisolone 0.5 mg/kg ≈ 25 mg → down + azathioprine/mycophenolate. BASIS: hydroxychloroquine ≤ 5 mg/kg = 255 mg: 200 mg/day. RAYNAUD: warm; nifedipine: careful with lung pressure. Omeprazole. NEVER nitrate + sildenafil.",
     "options": [
      {
       "t": "Hydroxychloroquine 200 mg, for the muscles prednisolone about 25 mg with a second drug, and with the lung centre sildenafil 20 mg three times daily",
       "ok": true,
       "why": "The sildenafil warms her fingers along with it.",
       "ref": "Mixed connective tissue chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Ibuprofen in a higher dose, it's helped so far",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Against the fingers, not the lungs, and there's a second reason too."
      },
      {
       "t": "Prednisolone 60 mg for a year, alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Bones and sugar would pay for it."
      },
      {
       "t": "Sildenafil, plus nitrate spray for the chest",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The pressure would collapse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ibuprofen",
     "q": "Two weeks later: headache, stiff neck, 38.4 °C, an hour after ibuprofen; the second time. What do you think of?",
     "sec": "scenarios",
     "teach": "NSAID ASEPTIC MENINGITIS (typical for MCTD/lupus): hours after the tablet, repeats. BUT first: BACTERIAL until disproved (immunosuppressed!): cultures, ceftriaxone 2 g + (listeria: ampicillin) + lumbar puncture. CSF: neutrophils possible, culture empty. Stop NSAIDs for ever: allergy card.",
     "options": [
      {
       "t": "Meningitis: treat and puncture as if it were bacterial. If everything's clean it was the ibuprofen, and she never takes it again",
       "ok": true,
       "why": "Twice an hour after the tablet: a rare, but true clue.",
       "ref": "Mixed connective tissue chapter, scenarios (NSAID aseptic meningitis); safety-first treatment STANDARD"
      },
      {
       "t": "Certainly the ibuprofen: home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If one's mistaken she dies overnight."
      },
      {
       "t": "Migraine: ibuprofen once more",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The third time, and with a high fever."
      },
      {
       "t": "Lupus in the brain: cyclophosphamide tonight",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Before the puncture nobody knows that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The second child",
     "multi": true,
     "q": "She wants a child next year. And what else belongs to the plan? Select all.",
     "sec": "populations",
     "teach": "LUNG PRESSURE + pregnancy: mother dies in up to ~1 in 4–10: ADVISE AGAINST, safe contraception (coil; implant not alone with bosentan; not oestrogen); talk gently, adoption. Without it: ≥ 6 months calm, hydroxychloroquine stays, anti-Ro (child's heart), no mycophenolate/methotrexate/ERA. YEARLY echo + gas transfer. Vaccines, eyes (HCQ), bones, warm hands, no smoking.",
     "options": [
      {
       "t": "With high lung pressure a pregnancy's life-threatening: say so honestly, take time, and offer safe contraception",
       "ok": true,
       "why": "The hardest sentence of the year. You don't say it standing up.",
       "ref": "Mixed connective tissue chapter, glance, populations (plan in remission); risk with pulmonary hypertension STANDARD"
      },
      {
       "t": "Heart ultrasound and gas transfer every year, for life",
       "ok": true,
       "why": "The illness changes its face. The check doesn't.",
       "ref": "Mixed connective tissue chapter, glance, manage and pearls (annual echo)"
      },
      {
       "t": "Swallowing trouble: omeprazole, eat upright, and look at it",
       "ok": true,
       "why": "Food in the lung is the quiet second danger.",
       "ref": "Mixed connective tissue chapter, drugs, pearls (ignoring dysphagia); posture STANDARD"
      },
      {
       "t": "The combined pill",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "With lung pressure and clot risk the wrong one."
      },
      {
       "t": "Stop all drugs as soon as she feels well",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She feels well because of them."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>White fingers + puffy hands + joints + muscles + very high U1-RNP: one illness, not three.</b></li><li>Breathless on the stairs: measure lung pressure. Heart ultrasound and gas transfer every year.</li><li>Treat by organ. Never nitrate with sildenafil.</li><li>High lung pressure: pregnancy is life-threatening. Say so gently and clearly.</li></ul>"
  });

  add({
   "id": "the-belly-ache-on-monday-8f",
   "chapter": "separation-anxiety-disorder",
   "chapterTitle": "Separation anxiety disorder",
   "title": "The belly ache on Monday",
   "teaser": "Belly ache every morning at seven, gone at nine, when the school bus has left. Never on Sundays. Worms treated, ultrasound done, blood fine. 'She's play-acting,' says her uncle. She isn't. She's keeping watch: whoever's at school can't look after Mother.",
   "specialty": "Child mental health",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never on Sundays",
   "diagnosis": "Separation anxiety after the grandmother's death",
   "patient": "Girl, 8 years, 24 kg",
   "setting": "District hospital children's clinic",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "90",
    "BP": "98/60"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every day at home feels kind, and makes the school gate a bit higher. After three weeks it's high, after three months hardly climbable."
   },
   "objectives": [
    {
     "t": "Recognise the pattern, and check for illness once",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for what's behind it: death, bullying, violence",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Back to school in small steps, soon",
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
   "intro": "<p><b>Belly ache on school mornings for seven weeks.</b> <b>Not been to school for three weeks.</b> <b>Sleeps only with her mother</b>, follows her as far as the toilet. <b>Grandmother died two months ago.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Timing: days, holidays, hour; pain: WAKES her at night?, where, vomits, blood, stool, weight, urine; what does she fear will happen?; sleep, nightmares; what happened 2–3 months ago; ALONE with her: school, teacher, children, way there, toilet; does someone hurt or touch her?; mother: ill, sad, afraid?; who's at home; earlier; reading, hearing, seeing",
       "a": "<b>Never on Sundays or holidays; round the navel; doesn't wake her; 'If I'm away Mother dies like Grandma'; nobody hurts her; Mother cries a lot and hasn't been sleeping either.</b>",
       "k": "key",
       "min": 1,
       "why": "The sentence was only spoken because Mother was waiting outside.",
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
       "t": "Growth curve; belly, once, thoroughly; mouth, skin; bruises; hearing/sight; how does she separate from her mother at the door?",
       "a": "<b>Grows normally; belly soft; no bruises; clings to her mother's kira, weeps, calms down after four minutes.</b>",
       "k": "key",
       "min": 1,
       "why": "Four minutes. Tell her mother that number.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine, blood count, stool: once",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "One time, properly, then finished.",
       "sec": "invest"
      },
      {
       "t": "Questionnaire for fears (SCARED/SCAS)",
       "tier": 1,
       "tat": 10,
       "a": "<b>Separation: very high.</b>",
       "k": "key",
       "why": "Shows which fear, and later whether it's shrinking.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound, endoscopy, CT",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Every further test tells her: 'You're ill after all.'",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pattern",
     "q": "What tells you that it's neither appendix nor worms, and yet isn't play-acting?",
     "sec": "glance",
     "teach": "SEPARATION: school mornings, gone when allowed to stay, never on Sundays; fears something happens to parents; can't sleep alone; ≥ 4 weeks (children). The pain is REAL. RED FLAGS: wakes at night, weight ↓, fever, blood, vomits bile, away from the navel, urine.",
     "options": [
      {
       "t": "Only on school mornings, gone by nine, never on Sundays, grows well. Fear really does hurt in the belly",
       "ok": true,
       "why": "'So she isn't lying?' asks the uncle. 'No.'",
       "ref": "Separation anxiety chapter, glance and presentation; red flags STANDARD"
      },
      {
       "t": "Children under ten don't get anxiety",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They do, only they call it 'belly'."
      },
      {
       "t": "She's lazy",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She used to be the first at the bus."
      },
      {
       "t": "Only an endoscopy can tell",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A calendar can tell, without a tube."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Grandmother",
     "q": "'If I'm away Mother dies like Grandma.' What do you say to her?",
     "sec": "presentation",
     "teach": "Honest, short, child's words: 'Grandma was very old and very ill. Mother's healthy. Children can't make it happen or stop it.' Don't say 'she's asleep' (fear of bed!). Let her ask, draw, light a butter lamp. Mother's grief: treat her too (sleep, mood).",
     "options": [
      {
       "t": "'Grandma was old and very ill. Your mother's healthy, I've looked. And nobody dies because a child is at school'",
       "ok": true,
       "why": "She thinks for a long time. 'Not even if I forget her for a moment?' 'Not even then.'",
       "ref": "Separation anxiety chapter, glance, populations (bereavement); wording STANDARD"
      },
      {
       "t": "'Grandma has just gone to sleep'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then sleeping's dangerous."
      },
      {
       "t": "'You mustn't think of such things'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She does so all day long, only alone now."
      },
      {
       "t": "'Mother will always be there'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She knows that that's not certain. Say what's true."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back",
     "q": "Three weeks without school. When and how does she go back?",
     "sec": "scenarios",
     "teach": "NOW, in STEPS, from this week: day 1 gate, 2 first lesson, 3 until break, week 2 half days, week 3 whole. SCHOOL in on it: favourite teacher receives her, friend, quiet corner 5 min, no calls home. FEVER/vomiting = home, belly ache = school. Not wait until fear's gone: it goes BY going.",
     "options": [
      {
       "t": "This week still, in small steps: first up to the gate, then one lesson, then until the break, with a teacher who receives her",
       "ok": true,
       "why": "On Thursday she stays till noon because they were painting.",
       "ref": "Separation anxiety chapter, glance, manage, scenarios (graded return) and pearls; steps STANDARD"
      },
      {
       "t": "When the fear's gone, after the holidays perhaps",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "At home it doesn't get smaller but bigger."
      },
      {
       "t": "Carry her in tomorrow, whole day, close the door",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That'd prove her fear right."
      },
      {
       "t": "Teach her at home for a year",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The gate would be a mountain by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the gate",
     "q": "At the gate she's crying and clinging. What does the mother do?",
     "sec": "pearls",
     "teach": "BRIEF goodbye: one hug, one sentence, same each day: 'I'll come at three. You can do it', GO, don't turn round, don't sneak off, be there ON TIME. Not 10 × 'nothing will happen' (feeds doubt). Something of Mother's in the pocket. Praise COURAGE. Mother's own fear: practises too.",
     "options": [
      {
       "t": "A hug, one sentence: 'I'll come at three, you can do it', and go. And be there at three on the dot",
       "ok": true,
       "why": "The crying lasts four minutes. The teacher sends a thumbs-up.",
       "ref": "Separation anxiety chapter, pearls (brief goodbyes, reassurance); routine STANDARD"
      },
      {
       "t": "Stay until she stops crying",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She'd learn: crying keeps Mother here."
      },
      {
       "t": "Sneak away while she isn't looking",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "From then on she'd never look away again."
      },
      {
       "t": "Promise a hundred times that nothing will happen",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Why would one say it a hundred times, if it were so?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it isn't enough",
     "multi": true,
     "q": "What belongs to the plan for the next three months? Select all.",
     "sec": "manage",
     "teach": "CBT with parents ~8–12 sessions: ladder (own bed: chair at the bed → door → corridor), brave diary, breathing. MOTHER: PHQ-9, grief, treatment. BULLYING/violence asked AGAIN. After 12 sessions/very severe: + SSRI: fluoxetine 10 mg or sertraline 25 mg, weekly check (restless, suicidal thoughts); no benzodiazepine. School + clinic: one page, one contact.",
     "options": [
      {
       "t": "Therapy together with her parents, with a ladder of brave steps: also for sleeping in her own bed",
       "ok": true,
       "why": "Seven rungs, one a week, at her own pace.",
       "ref": "Separation anxiety chapter, glance, manage; ladder STANDARD"
      },
      {
       "t": "Help the mother with her grief and her sleep",
       "ok": true,
       "why": "Children read our faces like the weather.",
       "ref": "Separation anxiety chapter, scenarios (anxious parent), manage (parent support)"
      },
      {
       "t": "Ask again, alone, about bullying and hurting",
       "ok": true,
       "why": "Some sentences only come at the third visit.",
       "ref": "Separation anxiety chapter, glance, ddx and pearls (missing bullying); repeat asking STANDARD"
      },
      {
       "t": "Diazepam before school",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She'd be asleep in the lesson, and not learning to be brave."
      },
      {
       "t": "Take away her cuddly toy so that she grows up",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's her companion on the first rung."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Belly ache only on school mornings, never on Sundays, grows well: fear of separation. The pain is real.</b></li><li>One proper check, then no more tests. Ask alone about bullying and violence.</li><li>Back to school this week, in small steps. Brief goodbyes, punctual return.</li><li>Help the mother along. Medicine only if therapy isn't enough.</li></ul>"
  });
})();
