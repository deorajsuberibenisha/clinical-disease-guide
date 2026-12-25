/* Clinical Quest cases, set 537 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "too-tired-to-love-him-27f",
   "chapter": "postpartum-anaemia",
   "chapterTitle": "Postpartum anaemia",
   "title": "Too tired to love him",
   "teaser": "'I'm a bad mother,' she says on the third day. The baby cries, and she can't get up. The ward thinks of sadness after birth. Next to the bed lies a slip of paper nobody has read: Hb 7.8. Before you treat her soul, read the paper.",
   "specialty": "Obstetrics",
   "hue": 342,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read the Slip of Paper",
   "diagnosis": "Anaemia after birth from blood loss and empty iron stores",
   "patient": "Woman, 27 years, 50 kg, third day after birth",
   "setting": "Regional hospital maternity ward",
   "vitals": {
    "BP": "108/66",
    "Pulse": "98",
    "Temp": "36.9 °C",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One needs blood, another iron, a third has only just begun to bleed again. All three are pale."
   },
   "objectives": [
    {
     "t": "Make sure first that she isn't still bleeding",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose between tablets, iron by vein and blood",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look at body and mood together",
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
   "intro": "<p>Lost <b>about 900 mL</b> at the birth. <b>Dizzy on standing up, breathless on the stairs, little milk, cries a lot.</b> <b>Discharge is planned for today.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Bleeding NOW: pads per hour, clots; amount at the birth; dizzy, fainted, chest; fever, smelling flow; iron in pregnancy: really taken?; food, births, periods before; thalassaemia in the family; stool black, worms; mood, sleep, thoughts of harming herself or the child; milk",
       "a": "<b>One pad in four hours, no clots; stopped iron in the fifth month 'because of the stomach'; third child in four years; no thoughts of harm, 'only so tired'.</b>",
       "k": "key",
       "min": 1,
       "why": "The stores were empty before the birth began.",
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
       "t": "Pulse, pressure lying AND standing; colour; WOMB: hard, height; pads yourself; wound, tear; belly; calves; heart; the baby at the breast",
       "a": "<b>Lying 98, standing 116, pressure steady; womb hard, below the navel; no bleeding, no lump at the tear.</b>",
       "k": "key",
       "min": 1,
       "why": "A hard womb and a dry pad: the leak is closed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count again today",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 7.8 (yesterday 7.9), MCV 71, platelets 310.</b>",
       "k": "key",
       "why": "Steady: not bleeding. Small cells: iron has been missing for long.",
       "sec": "invest"
      },
      {
       "t": "Ferritin, CRP",
       "tier": 1,
       "tat": 10,
       "a": "<b>9; 48.</b>",
       "k": "key",
       "why": "After birth ferritin is falsely high. At 9 in spite of that: empty.",
       "sec": "invest"
      },
      {
       "t": "Only if it doesn't fit: film, reticulocytes, bilirubin, thalassaemia test, B12/folate",
       "tier": 2,
       "tat": 15,
       "a": "<b>Not needed today.</b>",
       "k": "key",
       "why": "MCV very low with good ferritin: thalassaemia trait.",
       "sec": "invest"
      },
      {
       "t": "Mood questionnaire (EPDS), now and after 6 weeks",
       "tier": 2,
       "tat": 10,
       "a": "<b>9 of 30.</b>",
       "k": "key",
       "why": "Watch and ask again. From about 13, or thoughts of harm: help today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First question",
     "q": "Third day, pale, Hb 7.8. What do you clarify first?",
     "sec": "pearls",
     "teach": "STILL BLEEDING? womb, pads, tear/haematoma, pulse, Hb course. Also: fever (sepsis), platelets low + pain (HELLP). After birth: Hb < 10 g/dL = anaemia. Tiredness, low mood, little milk come from it.",
     "options": [
      {
       "t": "Is she still bleeding? Womb, pads, tear, pulse, and Hb compared with yesterday",
       "ok": true,
       "why": "Filling a bucket makes sense only once the hole is shut.",
       "ref": "Postpartum anaemia chapter, glance, ddx and pearls"
      },
      {
       "t": "Whether she loves her baby",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She does. She's no strength to show it."
      },
      {
       "t": "Whether she can go home today",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "First the slip, then the suitcase."
      },
      {
       "t": "Which iron tablet she likes",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Useful to know, only not first of all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood, vein or tablet",
     "q": "Hb 7.8, steady, dizzy, breathless on the stairs, tablets not tolerated. What do you give?",
     "sec": "scenarios",
     "teach": "IRON BY VEIN: sucrose 200 mg in 100 mL saline over ≥ 15–30 min, ≤ 3 × a week. Need (Ganzoni): 50 kg × (13 − 7.8) × 2.4 + 500 = 1,124 mg → ~5 × 200 mg. Hb 9–10, well: tablet 65 mg elemental daily/every other day. BLOOD: bleeding, shock, chest, Hb < 6(–7).",
     "options": [
      {
       "t": "Iron by vein, altogether about 1,000 mg in portions of 200 mg",
       "ok": true,
       "why": "In a week she carries him herself across the yard.",
       "ref": "Postpartum anaemia chapter, glance, manage, drugs and scenarios; dose calculation STANDARD"
      },
      {
       "t": "Two bags of blood, so it goes quickly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Steady and not bleeding: the risk isn't worth it."
      },
      {
       "t": "Iron sucrose 1,000 mg as a quick injection",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Too much at once: pressure falls, collapse."
      },
      {
       "t": "Tablets again, as in pregnancy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She stopped them then, and would now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "While it drips",
     "q": "During the first iron drip her back hurts and her face is red, pressure good, no wheeze, no rash. What do you do?",
     "sec": "drugs",
     "teach": "Harmless (Fishbane): flush, back/chest pressure, NO wheeze/swelling/pressure fall: STOP 15 min, restart slower. No reflex adrenaline/antihistamine. TRUE allergy: rash + wheeze/pressure fall: adrenaline 0.5 mg IM. Watch for 30 min after each. Arm: brown stain if it leaks. Not with fever/infection.",
     "options": [
      {
       "t": "Stop for a quarter of an hour, stay with her, then restart more slowly. Adrenaline is ready in case of wheezing or falling pressure",
       "ok": true,
       "why": "It passes in ten minutes, and she's allowed the rest.",
       "ref": "Postpartum anaemia chapter, drugs (IV iron); reaction care STANDARD"
      },
      {
       "t": "Never iron by vein again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It wasn't an allergy, and she needs it."
      },
      {
       "t": "Run it faster, to be finished sooner",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The speed was the trigger."
      },
      {
       "t": "Promethazine quickly by vein",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It lowers the pressure, and is then mistaken for allergy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two hours later",
     "q": "A neighbour, Hb 6.4, pulse 128, pressure 84/50, fourth pad in an hour. Iron as well?",
     "sec": "scenarios",
     "teach": "PPH (late too): shout; womb rub, bladder empty, oxytocin 10 IU IM/drip, tranexamic acid 1 g over 10 min (within 3 h of birth; ask later), 2 large veins, warm fluid, BLOOD, 4T: tone, tear, tissue, thrombin. Theatre.",
     "options": [
      {
       "t": "No: she's bleeding. Call for help, rub the womb, oxytocin, blood, and look for the cause",
       "ok": true,
       "why": "For her every minute counts, not every milligram of iron.",
       "ref": "Postpartum anaemia chapter, scenarios; PPH bundle STANDARD"
      },
      {
       "t": "Yes, iron helps with Hb 6.4",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In a week. She has an hour."
      },
      {
       "t": "First ferritin",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It won't stop any bleeding."
      },
      {
       "t": "Two iron tablets and lie down",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She'd bleed to death lying down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Going home",
     "multi": true,
     "q": "What do you give her for home? Select all.",
     "sec": "pearls",
     "teach": "Tablet iron only ≥ 5 days after the last drip? With 1 g given: none needed at first, check in 4 weeks (Hb > 11, ferritin). Otherwise tablets 3 months. Spacing ≥ 24 months. EPDS week 6. Come: pads soaked per hour, fever, chest, fainting. Meat, eggs, greens, tea 1 h apart from meals. Dad cooks.",
     "options": [
      {
       "t": "Hb and ferritin again in four weeks, and fill the stores for three months, not only until she feels better",
       "ok": true,
       "why": "Hb rises first, the store comes last.",
       "ref": "Postpartum anaemia chapter, glance and pearls; recheck date STANDARD"
      },
      {
       "t": "Ask about her mood again at six weeks. If the blood is good and she's still sad, it's her soul",
       "ok": true,
       "why": "Both may exist, one after the other.",
       "ref": "Postpartum anaemia chapter, presentation (low mood); screening STANDARD"
      },
      {
       "t": "Talk about contraception today: three children in four years empty every store",
       "ok": true,
       "why": "The best iron is time between two births.",
       "ref": "Postpartum anaemia chapter, glance (treat antenatally); spacing advice STANDARD"
      },
      {
       "t": "No breastfeeding because of the iron",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Iron by vein doesn't harm the child."
      },
      {
       "t": "Strong tea with every meal, for strength",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Tea with meals holds the iron back."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tired, sad, little milk after birth: read the Hb.</b></li><li>First make sure she's no longer bleeding.</li><li>Steady with Hb 7–9 or no tablets: iron by vein. Bleeding or shock: blood.</li><li>Three months until the stores are full. Ask about mood again.</li></ul>"
  });

  add({
   "id": "three-months-after-the-tablet-62m",
   "chapter": "statin-intolerance",
   "chapterTitle": "Statin intolerance and statin-associated muscle symptoms",
   "title": "Three months after the tablet",
   "teaser": "The heart tablet made his muscles weak. It was stopped, as is right. That was three months ago, and now he can't get up from the toilet. 'It takes a while,' they said. No. A side effect goes when the tablet goes. This is no longer a side effect.",
   "specialty": "Neurology / Heart medicine",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "It Should Be Gone",
   "diagnosis": "Immune-mediated necrotising myopathy after a statin (anti-HMGCR)",
   "patient": "Man, 62 years, 70 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "134/80",
    "Pulse": "76",
    "Temp": "36.6 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Hundreds have aches from statins and need patience. One in many thousands has an immune system that has turned on his own muscles. He needs treatment this week."
   },
   "objectives": [
    {
     "t": "Separate aches, true damage and immune attack",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the immune attack early and long",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect his heart without a statin",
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
   "intro": "<p>Heart attack two years ago, <b>since then atorvastatin 80 mg</b>. <b>Thighs and shoulders weaker and weaker, for three months without statin.</b> <b>Hardly any pain.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weak or painful?; stairs, chair, combing hair; SWALLOWING, breath; dark urine; start and stop date, dose; new drugs (clarithromycin, azoles, amlodipine/simvastatin, ciclosporin, colchicine), grapefruit; thyroid; alcohol; rash, joints; weight, cancer; family; how others fare",
       "a": "<b>Weak, not painful; needs his arms to get up; food sticks sometimes; stopped 12 weeks ago; no other new drug; no rash.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak without pain, and worse after stopping: alarm.",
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
       "t": "Get up from the chair with arms crossed; raise arms for 1 minute; neck lifting; feet, hands (strong?); reflexes, feeling; eyelids, knuckles; swallow water; count in one breath",
       "a": "<b>Can't get up; thighs 3/5, neck 4/5; hands strong; reflexes and feeling normal; no rash; swallows slowly.</b>",
       "k": "key",
       "min": 1,
       "why": "Near the trunk weak, feeling normal: muscle, not nerve.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK; creatinine, potassium; urine",
       "tier": 1,
       "tat": 10,
       "a": "<b>8,400 (normal under 200); 0.9; 4.4; clear.</b>",
       "k": "key",
       "why": "Three months without a statin: it should have been normal long ago.",
       "sec": "invest"
      },
      {
       "t": "TSH, vitamin D",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.1; 24.</b>",
       "k": "key",
       "why": "A slow thyroid makes both: muscle pain and statin trouble.",
       "sec": "invest"
      },
      {
       "t": "Antibodies against HMGCR (and SRP)",
       "tier": 2,
       "tat": 20,
       "a": "<b>HMGCR strongly positive.</b>",
       "k": "key",
       "why": "The body is attacking the very enzyme the statin blocks.",
       "sec": "invest"
      },
      {
       "t": "Muscle MRI or biopsy",
       "tier": 3,
       "tat": 60,
       "a": "<b>Muscle fibres dying, few inflammatory cells.</b>",
       "k": "key",
       "why": "That's why it's called 'necrotising'.",
       "sec": "invest"
      },
      {
       "t": "ECG, heart ultrasound, lung capacity lying",
       "tier": 2,
       "tat": 20,
       "a": "<b>Old scar; 84%.</b>",
       "k": "key",
       "why": "Heart and breathing muscles can be involved.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three kinds",
     "q": "Many have muscle trouble on statins. What tells you that his is a different illness?",
     "sec": "scenarios",
     "teach": "ACHES: symmetrical, CK normal/< 4×, gone in 2–4 weeks. DAMAGE: CK > 10×, brown urine: rhabdomyolysis: fluids. IMMUNE: true WEAKNESS, CK in thousands, goes on or gets worse > 2–3 months after stopping.",
     "options": [
      {
       "t": "Real weakness, and CK of 8,400 three months after stopping",
       "ok": true,
       "why": "A side effect says goodbye. This one has moved in.",
       "ref": "Statin intolerance chapter, ddx, invest and scenarios; distinguishing details STANDARD"
      },
      {
       "t": "Aches in both thighs",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That's what the harmless kind makes."
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "62 is no reason to be unable to rise."
      },
      {
       "t": "That he took 80 mg",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It can begin on any dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "This week",
     "q": "What do you do this week?",
     "sec": "scenarios",
     "teach": "Neurology/rheumatology. Prednisolone 1 mg/kg = 70 mg (or MP pulse if swallowing/breathing) + early methotrexate/azathioprine; IMMUNOGLOBULIN 2 g/kg = 140 g over 2–5 days: works especially well with HMGCR. Before: TB, hep B, strongyloides, sugar. Search for cancer (chest, belly, by age). Swallowing: soft food, speech therapist.",
     "options": [
      {
       "t": "Start immune treatment with the specialist: steroid, a second drug, and immunoglobulin if obtainable. Look for TB, hepatitis B and cancer",
       "ok": true,
       "why": "Each month without treatment turns muscle into fat.",
       "ref": "Statin intolerance chapter, invest and scenarios; regimen STANDARD"
      },
      {
       "t": "Wait another three months",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Then he won't be able to lift his head."
      },
      {
       "t": "Coenzyme Q10 and vitamin D",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Neither calms an immune attack."
      },
      {
       "t": "Strength training until it hurts",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "First calm the fire, then build."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His heart",
     "q": "His heart still needs low cholesterol. What does he get?",
     "sec": "manage",
     "teach": "HMGCR+: NEVER a statin again (nor red yeast rice!). Ezetimibe 10 mg (−20%); then bempedoic acid (acts in the liver: caution, specialist), PCSK9 injection/inclisiran: safe. LDL < 55. Aspirin, pressure, no smoking.",
     "options": [
      {
       "t": "Never a statin again. Ezetimibe, and if that isn't enough an injection such as a PCSK9 blocker, if obtainable",
       "ok": true,
       "why": "The door is closed, but the house has others.",
       "ref": "Statin intolerance chapter, manage; lifelong statin avoidance and targets STANDARD"
      },
      {
       "t": "Another statin at a low dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Correct for all the others, dangerous for him."
      },
      {
       "t": "Nothing, cholesterol isn't important any more",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His next heart attack thinks otherwise."
      },
      {
       "t": "Red yeast rice, it's natural",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It contains a natural statin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next patient",
     "q": "A woman after a heart attack: thighs ache since atorvastatin 80 mg. CK 240, strong, TSH normal. She's stopped it. What do you say?",
     "sec": "manage",
     "teach": "Usual kind (~9 of 10 tolerate one after all). Pause 2–4 weeks → gone? → other/lower: rosuvastatin 5 mg (Asian: start low) or pravastatin 20–40 mg, or 1–3 × a week. + ezetimibe. Don't end forever! Nocebo: explain honestly. Interactions: clarithromycin → pause.",
     "options": [
      {
       "t": "'Pause for a few weeks. If it goes, we'll try another in a small dose. Most people find one they tolerate'",
       "ok": true,
       "why": "A pause is not a farewell.",
       "ref": "Statin intolerance chapter, glance, manage, populations and pearls; share STANDARD"
      },
      {
       "t": "'Never a statin again'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would take her best protection from her."
      },
      {
       "t": "'You're imagining it'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The pain is real, whatever it comes from."
      },
      {
       "t": "'Bear it, 80 mg stays'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She'd simply stop it in secret."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His next year",
     "multi": true,
     "q": "What do you organise for the coming months? Select all.",
     "sec": "manage",
     "teach": "CK + strength (chair test) every 4 weeks; steroid down slowly over months; bones, sugar, PJP protection; physio from the start, gently; falls: toilet rail, high chair. ALLERGY FIELD: 'statins: HMGCR myopathy'. Relapse common when stopping: ~2 years. Swallowing/breath worse: today.",
     "options": [
      {
       "t": "Every month: get up from the chair, and measure CK",
       "ok": true,
       "why": "A chair is the best measuring device he has at home.",
       "ref": "Statin intolerance chapter, invest; follow-up STANDARD"
      },
      {
       "t": "Write 'no statin, ever: antibody HMGCR' in red in all papers",
       "ok": true,
       "why": "The next colleague sees: heart attack, no statin, and prescribes.",
       "ref": "Statin intolerance chapter, scenarios and pearls; alert STANDARD"
      },
      {
       "t": "Physiotherapy, high chair, rail by the toilet, and protection for bones and stomach under the steroid",
       "ok": true,
       "why": "Muscle needs time, and until then a rail.",
       "ref": "Statin intolerance chapter, manage; supportive care STANDARD"
      },
      {
       "t": "Stop everything as soon as he can stand",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It comes back in many who stop early."
      },
      {
       "t": "A statin test every year",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The antibody has no expiry date."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Weak and CK in the thousands long after stopping the statin: immune attack. Test anti-HMGCR.</b></li><li>Steroid, a second drug, immunoglobulin. Never a statin again.</li><li>Usual aches: pause, other statin, low dose. Don't end it forever.</li><li>Always check CK, TSH and interacting drugs.</li></ul>"
  });

  add({
   "id": "walking-on-embers-51f",
   "chapter": "small-fibre-neuropathy",
   "chapterTitle": "Small fibre neuropathy",
   "title": "Walking on embers",
   "teaser": "At night she stands on the cold stone floor because she can't bear the blanket on her feet. The nerve test: normal. The next one: normal. 'Then you've nothing.' The test measured the wrong wires. There are thick ones and thin ones, and the thin ones are burning.",
   "specialty": "Neurology",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Thin Wires",
   "diagnosis": "Small fibre neuropathy from prediabetes",
   "patient": "Woman, 51 years, 76 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "138/86",
    "Pulse": "82",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The thin fibres carry burning, heat and cold, and they also steer sweat, heart and stomach. If they die, one doesn't notice a hot stone any more."
   },
   "objectives": [
    {
     "t": "Prove the damage with a pin and a cold spoon",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the cause that can still be reversed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the pain without opioids",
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
   "intro": "<p>For a year <b>both feet burn, worst at night, even the bed sheet hurts</b>. <b>Two nerve tests 'normal'</b>, then the word <b>'psychological'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Burn, prick, touch hurts; both sides, rising?; numb, weak, unsteady (= thick fibres); sweating, dizzy on standing, stomach, bladder; dry eyes/mouth; thirst, weight; alcohol, food without meat; drugs (metronidazole, isoniazid, linezolid, chemo, HIV); family, kidney, young strokes; leprosy patches",
       "a": "<b>Began in the toes, now to the ankles; feet sweat less; walks steadily; doma, no alcohol, no such drugs; mother diabetic.</b>",
       "k": "key",
       "min": 1,
       "why": "Begins at the longest wires: in the toes.",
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
       "t": "PIN and COLD spoon from toe upwards; then vibration, position, reflexes, strength, walking; skin: dry, hair; pale numb patches, thick nerves; pulses; pressure lying/standing; feet, shoes",
       "a": "<b>Pin and cold missing up to the ankle; vibration, reflexes, strength normal; no patches; pulses good; pressure steady.</b>",
       "k": "key",
       "min": 1,
       "why": "Thin fibres gone, thick ones well: that is the whole diagnosis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sugar, HbA1c; two-hour sugar test",
       "tier": 1,
       "tat": 10,
       "a": "<b>108 mg/dL; 6.1%; 176 mg/dL.</b>",
       "k": "key",
       "why": "Not yet diabetes, but already enough for the thin fibres.",
       "sec": "invest"
      },
      {
       "t": "B12, TSH, creatinine, blood count, protein electrophoresis",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal, B12 410.</b>",
       "k": "key",
       "why": "The other treatable causes. From about 50: also think of amyloid.",
       "sec": "invest"
      },
      {
       "t": "HIV, hepatitis B/C, syphilis; coeliac test; Ro/La with dry eyes",
       "tier": 2,
       "tat": 10,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Ask by history, not everything at once.",
       "sec": "invest"
      },
      {
       "t": "Nerve conduction",
       "tier": 2,
       "tat": 30,
       "a": "<b>Normal (as twice before).</b>",
       "k": "key",
       "why": "It can only see the thick fibres. Normal is part of the picture.",
       "sec": "invest"
      },
      {
       "t": "Skin biopsy, 3 mm wide, 10 cm above the outer ankle",
       "tier": 3,
       "tat": 30,
       "a": "<b>Few nerve endings left.</b>",
       "k": "key",
       "why": "The proof, if it's needed. Sent abroad.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Normal test",
     "q": "Two nerve tests were normal. What does it mean?",
     "sec": "pearls",
     "teach": "Conduction = THICK fibres (vibration, strength, reflexes). THIN = pain, temperature, sweat, heart, gut: invisible to it. Examine: pin + cold. Diagnosis: complaints + thin-fibre loss + normal conduction ± skin biopsy.",
     "options": [
      {
       "t": "Only that the thick fibres are well. Burning and cold run in the thin ones, and the test can't see those",
       "ok": true,
       "why": "It's not in her head but in her toes.",
       "ref": "Small fibre neuropathy chapter, glance, invest and pearls"
      },
      {
       "t": "There's no nerve disease",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The pin says something different."
      },
      {
       "t": "It's psychological",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Two normal tests, and one wrong conclusion."
      },
      {
       "t": "The machine is broken",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It works, only not for thin wires."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which cause",
     "q": "HbA1c 6.1%, two-hour sugar 176. Is that a cause?",
     "sec": "scenarios",
     "teach": "PREDIABETES: HbA1c 5.7–6.4%, 2 h 140–199: most common finding. Reversible in part: −5–7% weight (76 kg → 4–5 kg), 150 min/week walking, less white rice/sugar; metformin if young/BMI high. Check yearly. Nerves can grow again.",
     "options": [
      {
       "t": "Yes, prediabetes is a common cause. Lose four to five kilos and walk every day: thin fibres can grow again",
       "ok": true,
       "why": "The only treatment that repairs instead of covering up.",
       "ref": "Small fibre neuropathy chapter, glance and scenarios; targets STANDARD"
      },
      {
       "t": "No, that only happens after ten years of diabetes",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The thin ones are the first to go."
      },
      {
       "t": "Insulin at once",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "At 6.1% it'd only make her fall."
      },
      {
       "t": "Vitamin B12 injections for everyone",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Hers is normal. It heals only what's missing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The nights",
     "q": "What do you give her for the pain?",
     "sec": "drugs",
     "teach": "ONE, start low, 4–8 weeks: amitriptyline 10 mg in the evening → 25–75 (ECG, not with heart block/glaucoma/old age); OR duloxetine 30 → 60 mg; OR gabapentin 300 → 900–3,600 mg/day (kidney). Goal: −30–50% and sleep, not zero. Capsaicin, cool (not ice!), blanket frame. NO opioids long-term.",
     "options": [
      {
       "t": "One drug, low to begin with: amitriptyline 10 mg in the evening, raise slowly, look again after some weeks",
       "ok": true,
       "why": "The goal is a night with a blanket.",
       "ref": "Small fibre neuropathy chapter, manage and drugs; doses STANDARD"
      },
      {
       "t": "Morphine tablets for good",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It helps little here, and soon rules her day."
      },
      {
       "t": "Amitriptyline 100 mg at once",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Dry, muddled, and she'd fall at night."
      },
      {
       "t": "Diclofenac for a year",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The kidney would pay, the nerves notice nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The young man",
     "q": "A man of 24: burning attacks in hands and feet since childhood, never sweats, protein in the urine, little dark red dots around the navel. What do you think of?",
     "sec": "scenarios",
     "teach": "FABRY: enzyme α-galactosidase A low (men), gene (women!); kidney, heart, stroke; replacement treatment. Family! Others in the young: sodium channel. Dry eyes: Sjögren. Heart + carpal tunnel both sides, > 50: amyloid. Pale numb patch: LEPROSY.",
     "options": [
      {
       "t": "Fabry disease: measure the enzyme alpha-galactosidase, and look at kidney, heart and family",
       "ok": true,
       "why": "He has gone from 'growing pains' to 'faking' for fifteen years.",
       "ref": "Small fibre neuropathy chapter, glance, populations and scenarios; signs STANDARD"
      },
      {
       "t": "Prediabetes as with her",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It isn't in the kidney at 24, and not since childhood."
      },
      {
       "t": "Rheumatism",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It doesn't stop sweat or make red dots."
      },
      {
       "t": "He wants a certificate",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's what was said for fifteen years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect the feet",
     "multi": true,
     "q": "Whoever doesn't feel heat needs protection. What do you teach her? Select all.",
     "sec": "manage",
     "teach": "Feet daily: look, between toes; never barefoot, not on the hot stone/bukhari, no hot water bottle; bath water with the elbow; cream. ICE burns too. Come: wound, blister, WEAK, unsteady, rises above the knee, dizzy on standing. Apologise for 'psychological'.",
     "options": [
      {
       "t": "Look at her feet every evening, and test the bath water with the elbow",
       "ok": true,
       "why": "Her feet no longer say 'hot' in time.",
       "ref": "Small fibre neuropathy chapter, glance (temperature loss); foot care STANDARD"
      },
      {
       "t": "Never put her feet against the bukhari or on a hot water bottle",
       "ok": true,
       "why": "The burn is seen before it's felt.",
       "ref": "Small fibre neuropathy chapter, complications; burn prevention STANDARD"
      },
      {
       "t": "Come if she becomes weak or unsteady, or dizzy on standing",
       "ok": true,
       "why": "Then the thick fibres or the nerves of the heart are affected.",
       "ref": "Small fibre neuropathy chapter, presentation and ddx; warning signs STANDARD"
      },
      {
       "t": "Put her feet into ice water every night",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Cold damages too, and she notices it too late."
      },
      {
       "t": "Tell her it's nothing serious",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That sentence has already cost her a year."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Burning feet, normal nerve test: test pin and cold. It's the thin fibres.</b></li><li>Look for sugar first, prediabetes counts. Then B12, thyroid, HIV.</li><li>Young with kidney trouble: Fabry. Dry eyes: Sjögren.</li><li>Weight and walking heal, one tablet at night soothes. No opioids.</li></ul>"
  });

  add({
   "id": "awake-and-cannot-lift-a-hand-47m",
   "chapter": "icu-acquired-weakness",
   "chapterTitle": "ICU-acquired weakness and post-intensive care syndrome (PICS)",
   "title": "Awake, and cannot lift a hand",
   "teaser": "The lung is healed. The machine could go. He opens his eyes, understands everything, and can't lift his hand from the sheet. The family whispers: 'Has he had a stroke?' For nineteen days nobody had moved him.",
   "specialty": "Intensive care",
   "hue": 212,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Nineteen Still Days",
   "diagnosis": "Intensive care unit-acquired weakness after sepsis",
   "patient": "Man, 47 years, 64 kg (was 72 kg)",
   "setting": "National referral hospital intensive care unit",
   "vitals": {
    "RR": "30 when breathing by himself",
    "SpO2": "96%",
    "Temp": "36.9 °C",
    "BP": "124/74"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Two mistakes lie close together: to believe it's 'only weakness' when it's something else, and to let him sleep on until he's stronger. Asleep nobody gets stronger."
   },
   "objectives": [
    {
     "t": "Measure strength instead of guessing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Not overlook the treatable look-alikes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Free him from the machine by moving him",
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
   "intro": "<p><b>Severe pneumonia with septic shock, 19 days on the ventilator, nine of them deeply asleep.</b> Now <b>twice failed to come off the machine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Family: how strong BEFORE?; when noticed; ventilator, sedation, muscle relaxants, STEROID, sugar, food; order: legs first or all; double vision, swallowing before?; diarrhoea or cold before (Guillain–Barré); pain in the back; HIV; what worries him: can he write, blink?",
       "a": "<b>Healthy, farmer; weakness since the first waking; midazolam for 9 days, cisatracurium 2 days, hydrocortisone; sugar often over 250.</b>",
       "k": "key",
       "min": 1,
       "why": "Sepsis, bed rest, sugar, steroid: four at once.",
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
       "t": "Awake? follows 5 commands?; MRC: 6 muscle groups on both sides 0–5 = 60; FACE, eyes; SIDES equal; reflexes; feeling, level on the trunk; bladder; cough; pressure sores",
       "a": "<b>MRC 28 of 60; face and eyes strong; both sides equal; reflexes weak; feeling dulled in the feet; no level.</b>",
       "k": "key",
       "min": 1,
       "why": "Under 48: weakness. Under 36: severe. Face spared: typical.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Potassium, phosphate, magnesium, calcium, CK",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.1; 1.4 (low); 1.5; normal; 480.</b>",
       "k": "key",
       "why": "Low phosphate weakens the breathing muscle. That can be put right TODAY.",
       "sec": "invest"
      },
      {
       "t": "Sugar, thyroid, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>214; normal; 1.0.</b>",
       "k": "key",
       "why": "Goal 140–180: neither high nor low.",
       "sec": "invest"
      },
      {
       "t": "Nerve and muscle test, if he isn't better in 1–2 weeks or doesn't fit",
       "tier": 3,
       "tat": 40,
       "a": "<b>Small signals, no block.</b>",
       "k": "key",
       "why": "Speaks against myasthenia and the usual Guillain–Barré. The axonal form can look alike: here the history (weak only after sepsis, face spared) decides; in doubt, spinal fluid.",
       "sec": "invest"
      },
      {
       "t": "CT/MRI, lumbar puncture: only if ONE side, a level, face, or no reflexes and rising",
       "tier": 2,
       "tat": 60,
       "a": "<b>Not needed here.</b>",
       "k": "key",
       "why": "The sides are equal, his face is strong.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Awake, both sides equally weak, face strong, 19 days in intensive care. What do you say to the family?",
     "sec": "glance",
     "teach": "ICU-AW: nerve (CIP) + muscle (CIM) damaged by sepsis + bed rest: 1–2% of muscle a day. MRC < 48. ONE side = stroke; LEVEL = spine; FACE/eyes = myasthenia/GBS; pain, bladder = cord.",
     "options": [
      {
       "t": "'No stroke. The severe infection and lying still have weakened nerves and muscles. It gets better, but it takes months'",
       "ok": true,
       "why": "His wife takes his hand, and he squeezes it a little.",
       "ref": "ICU weakness chapter, glance, presentation, ddx; share and explanation STANDARD"
      },
      {
       "t": "'He's had a stroke'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then one side would hang, not both equally."
      },
      {
       "t": "'He doesn't want to'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He's crying because he wants to."
      },
      {
       "t": "'He'll stay paralysed'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most regain much of their strength."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "What can you improve today, before you wait for the nerves?",
     "sec": "ddx",
     "teach": "PHOSPHATE 1.4 → 10–20 mmol slowly IV over 4–6 h or by tube; POTASSIUM > 4; MAGNESIUM. Refeeding? thiamine. Aminoglycoside/magnesium drip/relaxant: stop. Sugar 140–180. Energy + protein 1.2–1.5 g/kg = 77–96 g/day.",
     "options": [
      {
       "t": "Give phosphate, potassium and magnesium, sugar 140 to 180, and enough protein",
       "ok": true,
       "why": "Without phosphate the diaphragm runs without current.",
       "ref": "ICU weakness chapter, glance (glycaemia), ddx (low K and phosphate); amounts STANDARD"
      },
      {
       "t": "High-dose steroid for the nerves",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It weakens the muscle still more."
      },
      {
       "t": "Immunoglobulin as in Guillain–Barré",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Not without its signs and spinal fluid."
      },
      {
       "t": "Nothing, only time helps",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Time helps, and so does phosphate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Off the machine",
     "q": "'Let him sleep until he's stronger.' What do you say?",
     "sec": "manage",
     "teach": "ABCDEF: pain first, sedation off/light DAILY, breathing trial daily, delirium test, MOVE: day 1: edge of the bed on the machine; standing aid; then walk. Breathing muscle: training pauses. > 10–14 days/repeatedly failed: opening in the neck. Extubation: mask/high flow afterwards.",
     "options": [
      {
       "t": "No: awake by day, sitting on the edge of the bed even with the tube, a breathing trial every day. If it takes longer: a small opening in the windpipe",
       "ok": true,
       "why": "On the fourth day he sits, and holds his cup.",
       "ref": "ICU weakness chapter, glance, manage, scenarios and pearls; daily plan STANDARD"
      },
      {
       "t": "Yes, sleep gives strength",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Midazolam takes it from him."
      },
      {
       "t": "Pull out the tube, he'll manage",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "With 28 of 60 he'd be back in an hour."
      },
      {
       "t": "Wait for the nerve test first",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "He can sit today without it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next bed",
     "q": "Next to him: 29, had diarrhoea three weeks ago. First the feet, then the hands, now her FACE is weak, no reflexes at all. 'Another one with weak nerves from intensive care?'",
     "sec": "pearls",
     "teach": "GUILLAIN–BARRÉ: rising, no reflexes, face, before/at admission. Vital capacity 6-hourly (< 20 mL/kg: tube), pulse/pressure swing. Lumbar puncture. Immunoglobulin 0.4 g/kg × 5 days or plasma exchange. NOT steroid. NOT suxamethonium!",
     "options": [
      {
       "t": "No: rising, face involved, no reflexes: Guillain–Barré. Measure breathing, spinal fluid, immunoglobulin",
       "ok": true,
       "why": "Her illness brought her here, it didn't start here.",
       "ref": "ICU weakness chapter, ddx and pearls (missing GBS); treatment STANDARD"
      },
      {
       "t": "Yes, early exercise",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Correct as well, but she needs an antidote first."
      },
      {
       "t": "Hysteria, she's young",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Reflexes can't be simulated away."
      },
      {
       "t": "High-dose prednisolone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It's been shown not to help here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After the ward",
     "multi": true,
     "q": "In three weeks he goes home. What still belongs to it? Select all.",
     "sec": "manage",
     "teach": "PICS: body, MIND (memory), SOUL (nightmares, fear, sadness) – and the FAMILY. Follow-up 4–6 weeks, 3, 6, 12 months. Diary with photos. Muscles: 6–24 months. Eat, exercise plan, wheelchair for transition. Swallowing, voice, sores, driving. Drug list: what was started only for the ward goes.",
     "options": [
      {
       "t": "Exercise plan for home, and an appointment after four to six weeks and again later",
       "ok": true,
       "why": "It takes months, and he must know it.",
       "ref": "ICU weakness chapter, glance and manage (ICU follow-up); schedule STANDARD"
      },
      {
       "t": "Ask about nightmares, fear and memory, also his wife",
       "ok": true,
       "why": "Many dream for months of what they half lived through.",
       "ref": "ICU weakness chapter, glance, scenarios and pearls (PICS)"
      },
      {
       "t": "Go through his tablets: quetiapine and omeprazole were meant only for the ward",
       "ok": true,
       "why": "Otherwise they stay for ten years.",
       "ref": "ICU weakness chapter, manage; medicine review STANDARD"
      },
      {
       "t": "He should lie down as much as possible at home",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Lying down is what made him so weak."
      },
      {
       "t": "Working in the field again next week",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He'd fall, and lose heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Weak on both sides, face strong, after sepsis and ventilation: intensive care weakness. Count MRC: under 48.</b></li><li>One side, a level, a weak face or no reflexes and rising: something else.</li><li>Phosphate, potassium, sugar, protein. Awake by day and up.</li><li>Afterwards ask about body, mind and soul.</li></ul>"
  });

  add({
   "id": "the-small-tube-in-the-arm-55m",
   "chapter": "mrsa-infection",
   "chapterTitle": "MRSA (meticillin-resistant Staphylococcus aureus): infection and decolonisation",
   "title": "The small tube in the arm",
   "teaser": "The operation went well. The drip has been in for six days, although nobody gives anything through it. Around it the arm is red. Then come shivers, and a call from the laboratory: 'All four bottles.' How many days does the smallest tube in the hospital cost?",
   "specialty": "Infectious diseases",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "All Four Bottles",
   "diagnosis": "MRSA bloodstream infection from a cannula",
   "patient": "Man, 55 years, 70 kg",
   "setting": "National referral hospital surgical ward",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "116",
    "BP": "104/62",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This germ likes to settle: on heart valves, in the spine, in joints. Whoever stops when the fever stops will meet it again in the spine in six weeks."
   },
   "objectives": [
    {
     "t": "Remove the source before anything else",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose a drug that hits it, in the right amount",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not treat a germ in the blood for only a week",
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
   "intro": "<p><b>Sixth day after a hernia operation.</b> <b>Shivers, red hard cord on the forearm at the drip.</b> <b>Ceftriaxone since yesterday, no better.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when the cannula, needed?; other lines, catheter; heart valve, pacemaker, joint of metal; earlier MRSA/boils; kidney; BACK pain, joint, vision, weakness; needles; allergy: what exactly; family with boils",
       "a": "<b>Six days, 'just in case'; no metal; kidneys well; since this morning his lower back hurts.</b>",
       "k": "key",
       "min": 1,
       "why": "New back pain with this germ is never 'from the mattress'.",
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
       "t": "Cannula: pus on pressing, cord; WOUND; heart: new murmur; fingers, toes, eyes: spots; spine: tap; legs: strength, bladder; joints; lungs",
       "a": "<b>Pus at the entry; wound clean; no murmur; tapping L3 hurts; legs strong.</b>",
       "k": "key",
       "min": 1,
       "why": "Tapping pain: the germ may already be there.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures: 2 × 2, BEFORE changing the drug",
       "tier": 1,
       "tat": 10,
       "a": "<b>4 of 4 bottles: Staphylococcus aureus, resistant (MRSA).</b>",
       "k": "key",
       "why": "Never 'contamination' with this germ, not even in one bottle.",
       "sec": "invest"
      },
      {
       "t": "Creatinine; blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>0.9; white cells 18.</b>",
       "k": "key",
       "why": "Vancomycin needs the kidney value every day at first.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures AGAIN every 24–48 h until clean",
       "tier": 1,
       "tat": 10,
       "a": "<b>Day 2 still positive, day 4 clean.</b>",
       "k": "key",
       "why": "From the first CLEAN day the counting begins.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 2,
       "tat": 30,
       "a": "<b>No growth on the valves.</b>",
       "k": "key",
       "why": "For everyone with this germ in the blood. Doubt: through the gullet.",
       "sec": "invest"
      },
      {
       "t": "MRI of the spine",
       "tier": 2,
       "tat": 40,
       "a": "<b>Inflamed disc L3/4, no abscess.</b>",
       "k": "key",
       "why": "This turns two weeks into at least six.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First of all",
     "q": "What do you do in the next ten minutes?",
     "sec": "manage",
     "teach": "Cannula OUT NOW (new one on the other arm), 2 × cultures, pus swab, abscess? open. Ceftriaxone doesn't reach MRSA. Fluid if pressure falls. NOT: antibiotics through the old tube.",
     "options": [
      {
       "t": "Pull the cannula, take blood cultures twice, and look whether there's pus to be drained",
       "ok": true,
       "why": "As long as the splinter is in, no antibiotic helps.",
       "ref": "MRSA chapter, manage, scenarios and pearls (source control)"
      },
      {
       "t": "Double ceftriaxone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Twice nothing is still nothing with this germ."
      },
      {
       "t": "Leave the cannula in, we need access",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It's the source of the infection itself."
      },
      {
       "t": "Paracetamol and wait for the laboratory",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The laboratory has already rung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much",
     "q": "Vancomycin, 70 kg, kidneys good. How much as the first dose, and how fast?",
     "sec": "drugs",
     "teach": "25 mg/kg = 1,750 mg in 500 mL over ≥ 2 h (≤ 10–15 mg/min; faster: flush). Then 15–20 mg/kg = ~1,250 mg/12 h; level (AUC 400–600 or trough 15–20). Creatinine daily, avoid gentamicin/pip-tazo + NSAID. Alternative: daptomycin 6–10 mg/kg (NOT lung), linezolid.",
     "options": [
      {
       "t": "1,750 mg slowly over at least two hours, then every 12 hours by level and kidney",
       "ok": true,
       "why": "A large beginning, so that the level is there today.",
       "ref": "MRSA chapter, glance, drugs and populations; mg/kg and rate STANDARD"
      },
      {
       "t": "175 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too little. The germ would laugh."
      },
      {
       "t": "1,750 mg in ten minutes",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Red as a crab, and his pressure would collapse."
      },
      {
       "t": "Vancomycin as a capsule",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Swallowed it stays in the bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "The fever's gone on the third day. The ward asks: 'Tablets and home?'",
     "sec": "pearls",
     "teach": "NO. UNCOMPLICATED (clean ≤ 72–96 h, no focus, no metal, echo clean): ≥ 14 days IV from the first CLEAN culture. COMPLICATED (spine, valve, > 72 h positive): ≥ 4–6 weeks; spine ≥ 6, with MRSA often ≥ 8 (fewer relapses). Ring infectious diseases.",
     "options": [
      {
       "t": "No: fourteen days by vein would be the minimum. With the disc of his spine at least six weeks, with this germ often eight or more, counted from the first clean culture",
       "ok": true,
       "why": "The fever goes first, the germ last.",
       "ref": "MRSA chapter, glance, scenarios and pearls; spine duration STANDARD"
      },
      {
       "t": "Yes, five days of doxycycline",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In six weeks he couldn't walk."
      },
      {
       "t": "Yes, without fever he's healthy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's hiding in his third lumbar vertebra."
      },
      {
       "t": "Lifelong antibiotics",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Some weeks heal it, for life only harms."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A boil",
     "q": "A 20-year-old comes with a boil of 4 cm on the thigh, soft in the middle, well otherwise. Vancomycin as well?",
     "sec": "glance",
     "teach": "OPEN it (cut, empty, rinse; no packing needed if small) = the treatment. + co-trimoxazole 960 mg × 2 (or doxycycline 100 mg × 2) 5–7 days if > 2 cm, several, fever, spreading, weak immunity. Culture. Recurring in the family: washing plan.",
     "options": [
      {
       "t": "No: open it and let the pus out, and tablets such as co-trimoxazole for some days because of the size",
       "ok": true,
       "why": "A knife the size of a fingernail does more than a week of drip.",
       "ref": "MRSA chapter, glance, manage and pearls; doses STANDARD"
      },
      {
       "t": "Vancomycin for 14 days",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The germ isn't in his blood but in a small pouch."
      },
      {
       "t": "Only tablets, no cut",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "No tablet swims into pus."
      },
      {
       "t": "Squeeze it at home",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It's pressed deeper, sometimes into the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So that it doesn't repeat",
     "multi": true,
     "q": "What do you change on this ward tomorrow? Select all.",
     "sec": "manage",
     "teach": "Every cannula: date on it, look each shift, 'still needed?' daily, out if not. Hands before and after EVERY patient. Contact precautions, own stethoscope. Carrier: mupirocin in the nose × 2 + chlorhexidine wash, 5 days. Him: back worse, legs weak, bladder: MRI at once (abscess). Tell him honestly.",
     "options": [
      {
       "t": "Ask at each bed every day: 'Does he still need this tube?' If not: out",
       "ok": true,
       "why": "His had been useless for five days.",
       "ref": "MRSA chapter, manage (infection control); daily check STANDARD"
      },
      {
       "t": "Rub hands before and after each patient",
       "ok": true,
       "why": "The germ travels on hands, not through the air.",
       "ref": "MRSA chapter, manage; hand hygiene STANDARD"
      },
      {
       "t": "Tell him openly where it came from, and to call at once with weak legs or trouble passing urine",
       "ok": true,
       "why": "He's a right to the truth, and it protects his spine.",
       "ref": "MRSA chapter, complications (deep foci); disclosure and warning signs STANDARD"
      },
      {
       "t": "Give everyone vancomycin before each operation",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "So one breeds the next resistant germ."
      },
      {
       "t": "Close the ward and burn the mattresses",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Washed hands do more than any fire."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + red drip site: cannula out, cultures twice.</b></li><li>Staphylococcus aureus in the blood is never contamination: heart ultrasound, cultures until clean.</li><li>Vancomycin 25 mg/kg first, slowly. At least 14 days, with a valve or the spine at least 6 weeks (MRSA in the spine often 8).</li><li>Boil: cut it open. Every cannula needs a reason every day.</li></ul>"
  });
})();
