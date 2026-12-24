/* Clinical Quest cases, set 521 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the second look.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "still-breathless-in-spring-49f",
   "chapter": "cteph",
   "chapterTitle": "Chronic thromboembolic pulmonary hypertension (CTEPH)",
   "title": "Cured in autumn, breathless in spring",
   "teaser": "In autumn she survived a clot in the lung. 'All good now, you can stop the tablets.' In spring she has to rest twice on the way to the temple. The CT was read as 'no new clot'.",
   "specialty": "Chest medicine / Cardiology",
   "hue": 204,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Clot That Stayed",
   "diagnosis": "Chronic thromboembolic pulmonary hypertension (CTEPH)",
   "patient": "Woman, 49 years, 60 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "90%",
    "Pulse": "102",
    "BP": "108/76",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Old clots turned to scar are choking her right heart. It can be healed by an operation, but only if someone looks."
   },
   "objectives": [
    {
     "t": "Ask the right question three months after a clot",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the test which a CT cannot replace",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know that there is a cure",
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
   "intro": "<p>Seven months after her lung clot she <b>gets breathless on the first flight of stairs</b>. Last week she <b>almost fainted while carrying water</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Clot: when, how large, how treated, tablets stopped when; breath BEFORE and AFTER, ever normal?; fainting on effort, swelling, chest pain; miscarriages, clots in the family; spleen removed, shunt, thyroid; pill; blood spitting",
       "a": "<b>Tablets for three months, then stopped; never became quite normal again; two miscarriages; nearly fainted twice on effort.</b>",
       "k": "key",
       "min": 1,
       "why": "'Never quite normal again': this one sentence should have led to the echo.",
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
       "t": "Neck veins, second heart sound, lift beside the breast bone, murmur over the lungs, liver, legs, fingers",
       "a": "<b>Veins full; second sound loud; right heart lifts the hand; a soft whoosh over the back; ankles swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "Whoosh over the lung: blood squeezing past a scar.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>High pressure in the right heart (estimated 72 mmHg), right chamber large and thick.</b>",
       "k": "key",
       "why": "THICK: this has been growing for months, no fresh clot does it.",
       "sec": "invest"
      },
      {
       "t": "Air and blood picture of the lungs (V/Q scan)",
       "tier": 2,
       "tat": 30,
       "a": "<b>Air everywhere; blood missing in six places.</b>",
       "k": "key",
       "why": "Normal would practically exclude it. This makes it probable.",
       "sec": "invest"
      },
      {
       "t": "CT angiography, read anew",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bands and webs in the arteries, one narrowing like a sack; no fresh clot.</b>",
       "k": "key",
       "why": "Whoever looks only for fresh clots misses scars.",
       "sec": "invest"
      },
      {
       "t": "Right heart catheter",
       "tier": 2,
       "tat": 40,
       "a": "<b>Mean pressure 46 mmHg; pressure on the left normal.</b>",
       "k": "key",
       "why": "It proves it, and measures the resistance.",
       "sec": "invest"
      },
      {
       "t": "Antiphospholipid antibodies",
       "tier": 1,
       "tat": 10,
       "a": "<b>All three positive.</b>",
       "k": "key",
       "why": "Together with the miscarriages: it decides about the tablet.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Seven months after the clot, still breathless. What should have been asked at three months?",
     "sec": "glance",
     "teach": "After every lung clot, 3 months of thinner, then: 'Are you as fit as BEFORE?' No = echo → V/Q. It affects a few in a hundred.",
     "options": [
      {
       "t": "'Can you do as much as before the clot?' If not: an ultrasound of the heart",
       "ok": true,
       "why": "One question would have saved four months.",
       "ref": "CTEPH chapter, glance, scenarios and pearls"
      },
      {
       "t": "'Do you still cough?'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not ask about the heart's strength."
      },
      {
       "t": "Nothing, three months are enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In her the clots have turned to scar."
      },
      {
       "t": "'You are unfit: do more sport'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "On the next slope she could collapse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The best test",
     "q": "The CT says 'no new clot'. Which test do you order to rule out scars?",
     "sec": "glance",
     "teach": "V/Q normal = CTEPH practically excluded. CT normal = NOT excluded. V/Q abnormal → CT/angiography + right heart catheter.",
     "options": [
      {
       "t": "A V/Q scan: if it is normal, it is as good as excluded, which a CT cannot promise",
       "ok": true,
       "why": "It shows where the blood does not arrive.",
       "ref": "CTEPH chapter, glance and pearls"
      },
      {
       "t": "None: the CT is enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "This is the most common way to overlook it."
      },
      {
       "t": "D-dimer",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "After months it can be normal in spite of scars."
      },
      {
       "t": "A sputum test",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It says nothing about the vessels."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablet",
     "q": "All three antibodies are positive. Which blood thinner, and for how long?",
     "sec": "populations",
     "teach": "LIFELONG for all CTEPH. Triple-positive antiphospholipid: WARFARIN (INR 2–3), not a DOAC. Start with heparin overlap ≥ 5 days until INR ≥ 2 for 24 h.",
     "options": [
      {
       "t": "Warfarin with INR 2–3, for life. Not one of the new tablets, because of the antibodies",
       "ok": true,
       "why": "With these antibodies more clots form on the new tablets.",
       "ref": "CTEPH chapter, manage, drugs, populations and scenarios; INR and overlap STANDARD"
      },
      {
       "t": "Apixaban for three more months",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Wrong drug and wrong time for her."
      },
      {
       "t": "Aspirin alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Aspirin is too weak for this."
      },
      {
       "t": "None: there is no fresh clot",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would let the next ones settle on the scars."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cure",
     "q": "What is the best treatment, and why must she be sent soon?",
     "sec": "manage",
     "teach": "Operation: peel the scars out of the lung arteries (endarterectomy), can cure. Decision only by an expert centre. Not operable: balloon + riociguat. The right heart must still have strength.",
     "options": [
      {
       "t": "Referral to an expert centre: scars can be peeled out of the arteries, and often this cures it",
       "ok": true,
       "why": "Before the right heart gives up.",
       "ref": "CTEPH chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Dissolve the clot with alteplase",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Scar does not dissolve, but she could bleed."
      },
      {
       "t": "Sildenafil, and no referral",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It would hide an illness that can be cured."
      },
      {
       "t": "Oxygen at home, nothing more",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It eases, but the heart would go on failing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "What do you do until the operation, and what do you warn against? Select all.",
     "sec": "drugs",
     "teach": "Furosemide by weight; oxygen under 90%; no pregnancy (dangerous) — reliable contraception WITHOUT oestrogen. No nitrates + riociguat, no sildenafil + riociguat. High altitude with care. Fainting = same day.",
     "options": [
      {
       "t": "A little furosemide for the swelling, controlled by weight",
       "ok": true,
       "why": "It relieves the right heart, but do not dry her out.",
       "ref": "CTEPH chapter, drugs"
      },
      {
       "t": "Reliable contraception without oestrogen, since a pregnancy would be very dangerous",
       "ok": true,
       "why": "Say it openly, before it happens.",
       "ref": "CTEPH chapter, populations; method STANDARD"
      },
      {
       "t": "Never miss the warfarin, and come the same day if she faints",
       "ok": true,
       "why": "Fainting on effort: the right heart is at its limit.",
       "ref": "CTEPH chapter, presentation and manage; warning STANDARD"
      },
      {
       "t": "Riociguat and sildenafil together",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her pressure could collapse."
      },
      {
       "t": "Train hard, against the breathlessness",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The heart cannot raise its output."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Three months after a lung clot ask: as fit as before? If not: echo.</b></li><li>V/Q scan: normal excludes it, a CT does not.</li><li>Blood thinner for life; with antiphospholipid antibodies warfarin.</li><li>An operation can cure it: refer early.</li></ul>"
  });

  add({
   "id": "twelve-puffs-a-day-27f",
   "chapter": "dysfunctional-breathing",
   "chapterTitle": "Dysfunctional breathing (breathing pattern disorder)",
   "title": "The fourth asthma step",
   "teaser": "She is on the highest asthma dose, for the third time on prednisolone, and still 'cannot get a full breath'. Her peak flow is perfect. She sighs eleven times while telling her story.",
   "specialty": "General practice / Chest medicine",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Count the Sighs",
   "diagnosis": "Dysfunctional breathing on top of mild asthma",
   "patient": "Woman, 27 years, 54 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "SpO2": "99%",
    "RR": "24",
    "Pulse": "112",
    "BP": "122/78"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each further step brings side effects, and no air. But one mistake in the other direction kills: to call something dangerous 'nerves'."
   },
   "objectives": [
    {
     "t": "Exclude what kills",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the pattern",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Step down, not up",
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
   "intro": "<p>She <b>feels tingling round the mouth and in the fingers, is dizzy, and must keep yawning</b>. She has <b>used salbutamol twelve times today</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When: at rest or on effort, at night?; in or out difficult; tingling, chest tight, sighs; wheeze heard by whom; triggers; thirst, weight; calf, pill, flight; heart stumbling; what happened then; work, sleep, worries; sprays: how",
       "a": "<b>At rest, at her desk, never at night; more air never comes IN; no wheeze; no thirst, no swollen calf; since her father's death in spring.</b>",
       "k": "key",
       "min": 1,
       "why": "Asthma wakes you at night, and it is the OUT that is hard.",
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
       "t": "Watch for one minute without saying so: chest or belly, sighs, pauses; listen; peak flow; calves; fingers, ankles; temperature",
       "a": "<b>Breathes high in the chest, shoulders lift; 4 sighs a minute; lungs clear; peak flow 440 (98% of her best).</b>",
       "k": "key",
       "min": 1,
       "why": "The trembling and the pulse come from salbutamol.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, blood gas from a vein, ketones",
       "tier": 1,
       "tat": 5,
       "a": "<b>Glucose 92; pH 7.48; CO₂ 28; HCO₃ 21; ketones negative.</b>",
       "k": "key",
       "why": "Alkaline: she blows off too much. In a sour illness (diabetes!) pH would be LOW.",
       "sec": "invest"
      },
      {
       "t": "ECG, chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>Fast, otherwise normal; normal.</b>",
       "k": "key",
       "why": "Clot, heart muscle, collapse: nothing points to them.",
       "sec": "invest"
      },
      {
       "t": "Spirometry DURING her symptoms, FeNO",
       "tier": 1,
       "tat": 15,
       "a": "<b>FEV₁ 101%; FeNO 14.</b>",
       "k": "key",
       "why": "Full breathlessness with full lung function: that is the proof she can see herself.",
       "sec": "invest"
      },
      {
       "t": "Nijmegen questionnaire",
       "tier": 1,
       "tat": 5,
       "a": "<b>36 out of 64.</b>",
       "k": "key",
       "why": "Over 23 supports it, but alone it proves nothing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First the killers",
     "q": "A young woman, breathing fast, afraid. Before you say 'nerves': what do you rule out?",
     "sec": "glance",
     "teach": "Sugar + ketones + gas (diabetic acidosis breathes DEEP), SpO₂, ECG, peak flow, chest: collapse, clot, infection, aspirin poisoning. Panic is what is LEFT OVER.",
     "options": [
      {
       "t": "Acid blood (measure glucose!), clot in the lung, asthma attack, collapsed lung, heart",
       "ok": true,
       "why": "Five quick checks, then you may calm her with a good conscience.",
       "ref": "Dysfunctional breathing chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Nothing: one sees that it is nerves",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This is how young diabetics die."
      },
      {
       "t": "A CT of the whole body",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Much radiation, and glucose is still not measured."
      },
      {
       "t": "First diazepam, then think",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It could hide or worsen a real danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Right now",
     "q": "All normal, she is scared and tingles. How do you help in this minute?",
     "sec": "pearls",
     "teach": "Sit, hand on the belly, in through the nose 4 s, out slowly through pursed lips 6 s, together, 5 min. NEVER a paper bag (lack of oxygen, deadly with a missed clot). No oxygen, no salbutamol.",
     "options": [
      {
       "t": "Sit with her, and breathe together: quietly in through the nose, slowly out, hand on the belly",
       "ok": true,
       "why": "The tingling fades in minutes, and she has done it herself.",
       "ref": "Dysfunctional breathing chapter, manage; exercise STANDARD"
      },
      {
       "t": "A paper bag over mouth and nose",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "People have died of it, when it was something else."
      },
      {
       "t": "Four more puffs of salbutamol",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Pulse and trembling would rise, and fear with them."
      },
      {
       "t": "'Pull yourself together'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Her hunger for air is real."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Up or down",
     "q": "She is on high-dose spray, montelukast, and prednisolone for the third time. What do you do with it?",
     "sec": "scenarios",
     "teach": "Is it asthma? Normal function during symptoms, FeNO low = asthma quiet. Prednisolone: short course can stop; over 3 weeks: taper. Spray: down in steps every 2–3 months, NEVER stop the steroid spray completely in proven asthma.",
     "options": [
      {
       "t": "Do not go up. End prednisolone, and step the spray down slowly under control, but keep a low steroid spray",
       "ok": true,
       "why": "The mild asthma is there, but it is not today's problem.",
       "ref": "Dysfunctional breathing chapter, glance, manage and scenarios; step-down STANDARD"
      },
      {
       "t": "One step up: biologic drug",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It costs much, and treats the wrong thing."
      },
      {
       "t": "Stop all sprays today, she has no asthma",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Her asthma is mild, but real."
      },
      {
       "t": "Prednisolone all year round",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Bones, sugar and weight would pay for it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you tell her",
     "q": "She asks: 'So I'm imagining it?' What do you answer?",
     "sec": "manage",
     "teach": "'The hunger for air is real. Your lungs are healthy, the RHYTHM is disturbed. You blow off too much, so it tingles. One can train it.' Show the curve. Physiotherapy: 3–6 sessions + 10 min twice daily.",
     "options": [
      {
       "t": "'No. The lack of air is real, but it comes from the rhythm, not from the lung. And rhythm can be trained'",
       "ok": true,
       "why": "She cries, because someone believes her.",
       "ref": "Dysfunctional breathing chapter, glance and manage; wording STANDARD"
      },
      {
       "t": "'Yes, it's psychological'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She would go on to the next doctor, and the next spray."
      },
      {
       "t": "'You have severe asthma'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her curve shows the opposite."
      },
      {
       "t": "'You have nothing'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She has something, and it has a name."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "multi": true,
     "q": "What does she take home? Select all.",
     "sec": "manage",
     "teach": "Breathing physio; grief/panic: talk therapy, SSRI only if panic or depression proven. TWO plans: 'tingling + sighs: exercise' versus 'wheeze, night, peak flow under 80%: spray; under 50%: hospital'. See again in 4–6 weeks.",
     "options": [
      {
       "t": "Breathing training with the physiotherapist",
       "ok": true,
       "why": "It is the actual treatment.",
       "ref": "Dysfunctional breathing chapter, glance, Bhutan note and manage"
      },
      {
       "t": "A sheet with two columns: this is rhythm, this is asthma, and at this peak flow you go to hospital",
       "ok": true,
       "why": "She must never mistake a real attack for the other.",
       "ref": "Dysfunctional breathing chapter, populations; action plan STANDARD"
      },
      {
       "t": "Time to talk about her father",
       "ok": true,
       "why": "The body often breathes what the mouth does not say.",
       "ref": "Dysfunctional breathing chapter, manage; grief support STANDARD"
      },
      {
       "t": "Diazepam whenever she needs it",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It makes dependent, and teaches her nothing."
      },
      {
       "t": "Avoid all effort",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She would become weaker, and breathless sooner."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fast breathing: first measure glucose and gas, then speak of nerves.</b></li><li>Sighs, tingling, at rest, normal lung function: the rhythm is disturbed.</li><li>No paper bag. No further step up.</li><li>Breathing training and a two-column plan.</li></ul>"
  });

  add({
   "id": "on-her-fathers-side-31f",
   "chapter": "hereditary-breast-ovarian-cancer",
   "chapterTitle": "Hereditary breast and ovarian cancer (BRCA1/2)",
   "title": "Only on her father's side",
   "teaser": "She is 31, healthy, and comes for a contraceptive. 'Cancer in the family?' 'No. Only on my father's side.' That sentence is usually where the conversation ends. For her it has to start there.",
   "specialty": "General practice / Women's health",
   "hue": 322,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About the Father",
   "diagnosis": "Inherited breast and ovarian cancer risk (BRCA1) through the father",
   "patient": "Woman, 31 years, 58 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "BP": "114/72",
    "Pulse": "72",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There is no lump and no pain. The danger lies in a family tree that nobody has drawn."
   },
   "objectives": [
    {
     "t": "Draw three generations, both sides",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test the right person first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Turn a gene into a plan",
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
   "intro": "<p>She is <b>healthy and feels nothing</b>. Her <b>father's sister had breast cancer at 38, his mother 'something in the belly' at 47</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Paper and pen, three generations, BOTH sides: breast (age, both sides, men!), ovary, 'belly water', pancreas, prostate, womb, bowel; age at illness and death; who is alive; her own lumps, periods, children wished; operations",
       "a": "<b>Father's mother: ovarian cancer at 47. Aunt: breast cancer at 38, alive. Father's brother: prostate at 52. Father healthy, 60. Mother's side: nobody. She has one daughter, would like one more child.</b>",
       "k": "key",
       "min": 1,
       "why": "A father passes it on just as often as a mother does: half and half.",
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
       "t": "Breasts and armpits lying and sitting; belly",
       "a": "<b>Normal.</b>",
       "k": "key",
       "min": 1,
       "why": "It is needed, but it does not lower the risk.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Risk calculation from the family tree",
       "tier": 1,
       "tat": 15,
       "a": "<b>Chance of a gene change in the family well over 10%.</b>",
       "k": "key",
       "why": "Enough for genetic counselling and a test.",
       "sec": "invest"
      },
      {
       "t": "Gene test of the AUNT, who has had cancer",
       "tier": 2,
       "tat": 30,
       "a": "<b>BRCA1: harmful change.</b>",
       "k": "key",
       "why": "Test someone who is ill first: then one knows what to search for.",
       "sec": "invest"
      },
      {
       "t": "After counselling: test for exactly this change in her",
       "tier": 2,
       "tat": 20,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "A daughter who does NOT have it has only the normal risk.",
       "sec": "invest"
      },
      {
       "t": "Breast MRI",
       "tier": 2,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "From about 25 on every year; in young breasts better than mammography.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family tree",
     "q": "'Only on my father's side.' What does this mean for her?",
     "sec": "pearls",
     "teach": "The gene lies on a normal chromosome: father → daughter 50%. Father stays healthy, risk hides. Red flags: under 50, both breasts, man with breast cancer, OVARY, pancreas, several relatives.",
     "options": [
      {
       "t": "As much as if it were on her mother's side: a father passes on such a gene to half of his children",
       "ok": true,
       "why": "He is healthy, and carries it all the same.",
       "ref": "Hereditary breast and ovarian cancer chapter, glance, presentation and pearls"
      },
      {
       "t": "Nothing: breast cancer comes only through the mother",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This error costs lives in every country."
      },
      {
       "t": "Only sons can get it from him",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not work like that."
      },
      {
       "t": "She will certainly get cancer",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Not even with the gene is it certain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whom to test",
     "q": "Who should be tested first, if possible?",
     "sec": "invest",
     "teach": "The ILL relative (aunt). Positive: search for this change in the family. If you test the healthy one first and it is negative: you don't know whether the family has another gene. Counselling BEFORE. No children.",
     "options": [
      {
       "t": "The aunt who had cancer, with her consent. Then one knows what to look for in the others",
       "ok": true,
       "why": "A 'no' in her would otherwise mean nothing.",
       "ref": "Hereditary breast and ovarian cancer chapter, invest and manage; order STANDARD"
      },
      {
       "t": "Her four-year-old daughter",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For a child it changes nothing, and it takes away her choice."
      },
      {
       "t": "Nobody, one cannot do anything anyway",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "One can do a great deal for her."
      },
      {
       "t": "Everyone at once, without telling them why",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A gene result concerns life, so ask first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The breasts",
     "q": "She has the BRCA1 change. What is right for her breasts?",
     "sec": "manage",
     "teach": "MRI yearly from ~25, + mammography from 30; clinical exam. Pregnant: ultrasound. Removal of both breasts: lowers risk by ~90+%, HER choice, no hurry. Tamoxifen: can be discussed.",
     "options": [
      {
       "t": "MRI every year with mammography from 30, and offer to talk about preventive removal, without pressure",
       "ok": true,
       "why": "Two good ways, and she chooses.",
       "ref": "Hereditary breast and ovarian cancer chapter, glance, manage"
      },
      {
       "t": "Feel them herself, that is enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It finds late what an MRI finds early."
      },
      {
       "t": "Mammography every five years from 50",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Her aunt was only 38 when it came."
      },
      {
       "t": "Remove both this week, no discussion",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is not an emergency, and not our decision."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The ovaries",
     "q": "And her ovaries? Ultrasound every six months?",
     "sec": "manage",
     "teach": "Ultrasound and CA-125 do NOT save lives reliably. What protects: remove tubes + ovaries at 35–40 (BRCA1), 40–45 (BRCA2) after the last child. Then hormones until ~50 if no breast cancer. Pill lowers ovarian risk.",
     "options": [
      {
       "t": "Remove tubes and ovaries between 35 and 40, once her family is complete. Ultrasound does not protect her",
       "ok": true,
       "why": "Her grandmother was 47: do not wait so long.",
       "ref": "Hereditary breast and ovarian cancer chapter, glance, manage, scenarios and pearls; screening limits STANDARD"
      },
      {
       "t": "Ultrasound each half-year is just as safe",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It finds this cancer mostly too late."
      },
      {
       "t": "Remove them today, she is 31",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She wishes for another child."
      },
      {
       "t": "Wait until 60",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Most would be ill by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "multi": true,
     "q": "Whom does it concern as well, and what do you tell her? Select all.",
     "sec": "manage",
     "teach": "Father, brothers, sisters, cousins: counselling. Men: prostate checks from 40 (BRCA2 above all), breast lump = show it. Daughter: from about 18–25 her own choice. If cancer comes: PARP drugs (olaparib). Letter for the family.",
     "options": [
      {
       "t": "Her father, brothers and sisters may be tested as well. A letter helps her to tell them",
       "ok": true,
       "why": "One person's test can protect ten.",
       "ref": "Hereditary breast and ovarian cancer chapter, manage; letter STANDARD"
      },
      {
       "t": "Men too: prostate checks and any lump in the breast",
       "ok": true,
       "why": "Her uncle's prostate at 52 was a sign.",
       "ref": "Hereditary breast and ovarian cancer chapter, presentation and manage"
      },
      {
       "t": "Plan the next child in peace, there is time for it",
       "ok": true,
       "why": "The plan follows her life, not the other way round.",
       "ref": "Hereditary breast and ovarian cancer chapter, manage and populations"
      },
      {
       "t": "Tell her employer",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is her secret, and hers alone."
      },
      {
       "t": "Her daughter must be tested this year",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She may decide this herself as an adult."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Always ask about both sides: the father passes it on too.</b></li><li>Test the relative who was ill first.</li><li>Breasts: MRI every year. Ovaries: removal at 35–40 with BRCA1.</li><li>One result concerns the whole family, also the men.</li></ul>"
  });

  add({
   "id": "the-report-nobody-opened-58m",
   "chapter": "colorectal-polyps",
   "chapterTitle": "Colorectal polyps and post-polypectomy surveillance",
   "title": "The report nobody opened",
   "teaser": "His polyp was removed fourteen months ago. 'If it's something bad, you'll hear from us.' He heard nothing, and was glad. The report lies in the drawer: the third line has changed everything.",
   "specialty": "Surgery / General practice",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read Line Three",
   "diagnosis": "High-risk polyp, removed in pieces and never checked",
   "patient": "Man, 58 years, 74 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "136/84",
    "Pulse": "78",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Silence is not a result. In a rest of this polyp cancer could have been growing for a year."
   },
   "objectives": [
    {
     "t": "Read a polyp report like a consultant",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the right interval, neither too long nor too short",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Build a net, so that no report is lost",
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
   "intro": "<p>He comes <b>about his knee</b>. While leafing through the file you find a <b>report of 14 months ago, unread</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Who told him what; blood in the stool, habit, weight; family: bowel, womb, age; earlier colonoscopies, how clean, all the way?; number of polyps; blood thinner; the report itself",
       "a": "<b>Nobody rang; now and then dark blood; no weight loss; his brother had bowel cancer at 49; bowel 'moderately clean'.</b>",
       "k": "key",
       "min": 1,
       "why": "Brother at 49: his whole family needs a plan.",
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
       "t": "Belly, finger into the rectum, colour of the lids",
       "a": "<b>Normal; no lump.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal is what one expects. It rules out nothing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "The old report, read slowly",
       "tier": 1,
       "tat": 5,
       "a": "<b>1: Tubulovillous adenoma, 24 mm. 2: Severe dysplasia. 3: 'Removed in PIECES, edge cannot be judged.' Two more, 4 mm, harmless type.</b>",
       "k": "key",
       "why": "Size, dysplasia, pieces: three separate reasons to look again.",
       "sec": "invest"
      },
      {
       "t": "Colonoscopy now, bowel washed clean",
       "tier": 1,
       "tat": 30,
       "a": "<b>At the scar: 9 mm of new growth. Otherwise clean.</b>",
       "k": "key",
       "why": "Pieces often leave remains; that is why one looks after 3–6 months.",
       "sec": "invest"
      },
      {
       "t": "Sample/removal of the remainder",
       "tier": 1,
       "tat": 20,
       "a": "<b>Adenoma with severe dysplasia, NO cancer. Edge free.</b>",
       "k": "key",
       "why": "He has been lucky. Luck is not a system.",
       "sec": "invest"
      },
      {
       "t": "Hb, ferritin",
       "tier": 1,
       "tat": 10,
       "a": "<b>13.1; 28.</b>",
       "k": "key",
       "why": "Low stores: fits with slow bleeding.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three lines",
     "q": "Which facts in this report say 'look again soon'?",
     "sec": "glance",
     "teach": "HIGH: 10 mm or more, severe dysplasia, 5 or more adenomas, serrated ≥ 10 mm/dysplastic: 3 years. PIECES ≥ 20 mm: scar in 3–6 MONTHS. 1–4 small, harmless type: no special check.",
     "options": [
      {
       "t": "24 mm, severe dysplasia, and removal in pieces: look at the scar after three to six months",
       "ok": true,
       "why": "The third line has the shortest deadline.",
       "ref": "Colorectal polyps chapter, glance and manage"
      },
      {
       "t": "Only the two small ones of 4 mm",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They are the harmless ones."
      },
      {
       "t": "None: the polyp is out",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Whether it is all out, nobody knows."
      },
      {
       "t": "The colour of the polyp",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not decide the interval."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you say",
     "q": "It is 14 months too late. What do you tell him, before talking about his knee?",
     "sec": "glance",
     "teach": "Open and at once: what happened, that it was OUR mistake, sorry, what we do now (colonoscopy within 2 weeks), what we change. No excuses, no blaming of a colleague.",
     "options": [
      {
       "t": "'There is a report which we should have told you about. That was our mistake, and I am sorry. We are going to look now, within two weeks'",
       "ok": true,
       "why": "He is shocked, and he trusts you.",
       "ref": "Colorectal polyps chapter, Bhutan note (reports must reach the clinician); disclosure STANDARD"
      },
      {
       "t": "Say nothing, and order the colonoscopy 'as routine'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would hear it one day, and from someone else."
      },
      {
       "t": "'You should have asked'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He was told that he would be called."
      },
      {
       "t": "Put the report back",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would now be a second mistake, and a conscious one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And afterwards",
     "q": "The remainder is out with a free edge, severe dysplasia, no cancer. When next?",
     "sec": "manage",
     "teach": "Scar once more in about 6 (–12) months after a second treatment, then 3 years. Cancer in a polyp: team: edge, depth, vessels → operation or not. Clean preparation in 2 halves.",
     "options": [
      {
       "t": "The scar once more within the next months, then a colonoscopy after three years",
       "ok": true,
       "why": "Neither every six weeks nor never again.",
       "ref": "Colorectal polyps chapter, glance and manage; second scar check STANDARD"
      },
      {
       "t": "Every three months for life",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Each time carries a small risk, and takes a place from others."
      },
      {
       "t": "Never again, as it was not cancer",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "New ones grow in this bowel."
      },
      {
       "t": "Remove the whole bowel",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For one removed polyp this is far too much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next in the queue",
     "q": "Next report: 55 years, two adenomas of 5 mm, slight dysplasia. The colleague writes 'again in a year'. What do you say?",
     "sec": "pearls",
     "teach": "1–4 small (<10 mm), low grade: back to normal screening (ESGE); US guideline: 3–4 small ones 3–5 years. Not every year: risk, cost, waiting list. 12 adenomas: gene advice!",
     "options": [
      {
       "t": "Not needed: she goes back to the usual screening, and her place goes to someone like him",
       "ok": true,
       "why": "Too much for one is too little for another.",
       "ref": "Colorectal polyps chapter, glance, scenarios and pearls"
      },
      {
       "t": "Better every year, to be safe",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is not safer, but it takes places away."
      },
      {
       "t": "Gene test because of two small polyps",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A gene test is for ten or more."
      },
      {
       "t": "Operation on the bowel",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Two tiny polyps are already out."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The net",
     "multi": true,
     "q": "How do you make sure that no report ever lies in a drawer again? Select all.",
     "sec": "scenarios",
     "teach": "List of all samples sent: who signs, by when. Result ALWAYS to the patient, good or bad: 'no news' is not a result. Date of next colonoscopy on his card. Brother at 49: his brothers and sisters + children from ~40 or 10 years earlier; Lynch test on the brother's tumour.",
     "options": [
      {
       "t": "A list of all samples sent, checked weekly, with a name behind each",
       "ok": true,
       "why": "A drawer does not call anyone.",
       "ref": "Colorectal polyps chapter, Bhutan note; system STANDARD"
      },
      {
       "t": "Every patient hears his result, also a good one: 'If you have heard nothing in three weeks, ring us'",
       "ok": true,
       "why": "The patient is the last safety net.",
       "ref": "Colorectal polyps chapter, Bhutan note; rule STANDARD"
      },
      {
       "t": "Colonoscopy for his close relatives, and ask about testing his brother's tumour",
       "ok": true,
       "why": "Cancer at 49 can be a family matter.",
       "ref": "Colorectal polyps chapter, invest and populations; relatives' rule STANDARD"
      },
      {
       "t": "Dismiss the secretary",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the next drawer waits."
      },
      {
       "t": "Tell patients: 'No news is good news'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This sentence is where it all began."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Read the report: size, dysplasia, number, whole or in pieces.</b></li><li>In pieces from 20 mm: scar after 3–6 months. High risk: 3 years.</li><li>One to four small harmless ones: no extra checks.</li><li>No news is not good news: every result reaches the patient.</li></ul>"
  });

  add({
   "id": "the-heartburn-that-went-away-62m",
   "chapter": "barretts-oesophagus",
   "chapterTitle": "Barrett's oesophagus",
   "title": "The heartburn that went away",
   "teaser": "For twenty years his chest burned every night. For three years it has been quiet: 'Healed by itself!' But the lining has only stopped complaining. It has changed into something else.",
   "specialty": "Gastroenterology / Surgery",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Quiet Is Not Healed",
   "diagnosis": "Barrett's oesophagus with severe dysplasia",
   "patient": "Man, 62 years, 91 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "142/86",
    "Pulse": "76",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It is one step before cancer. Now it can be taken away through a tube; in two years it may need a great operation, or none may help."
   },
   "objectives": [
    {
     "t": "Know whose gullet one should look into",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Describe and sample it so that others can rely on it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the right step, neither too much nor too little",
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
   "intro": "<p>He has <b>no complaints</b>. He comes only because his <b>brother died of cancer of the gullet</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Heartburn how long, now gone?; sticking food, weight, black stool; smoking, waist, alcohol; brother/father; drugs; earlier endoscopies; other illnesses, fitness",
       "a": "<b>Twenty years, then quiet; no sticking; smoked for 30 years; waist 112 cm; brother dead at 58.</b>",
       "k": "key",
       "min": 1,
       "why": "Man, over 50, long reflux, belly, smoke, brother: six reasons to look.",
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
       "t": "Weight, nodes at the collar bone, belly, lids",
       "a": "<b>Normal apart from the waist.</b>",
       "k": "key",
       "min": 1,
       "why": "No finding on the outside. One has to look inside.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Endoscopy with sharp picture, taking time",
       "tier": 1,
       "tat": 20,
       "a": "<b>Salmon-red lining: all round 3 cm, longest tongue 5 cm (C3 M5). At 2 o'clock a small bump of 8 mm.</b>",
       "k": "key",
       "why": "C and M: numbers any colleague can compare. A bump = most dangerous place.",
       "sec": "invest"
      },
      {
       "t": "Samples: from the bump, then four all round every 2 cm",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bump: SEVERE dysplasia. Rest: Barrett's without dysplasia.</b>",
       "k": "key",
       "why": "With two random samples the bump would have been missed.",
       "sec": "invest"
      },
      {
       "t": "Second pathologist",
       "tier": 2,
       "tat": 20,
       "a": "<b>Agrees: severe dysplasia.</b>",
       "k": "key",
       "why": "Pathologists often disagree about dysplasia. Two heads before any treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Why did his heartburn stop, although the acid is still there?",
     "sec": "glance",
     "teach": "White skin burns; it is replaced by a red lining that stands acid: no more pain, but a small risk of cancer (without dysplasia well under 1% a year). Counts from 1 cm up + sample.",
     "options": [
      {
       "t": "The burnt skin has been replaced by another lining. It feels acid less, but can turn into cancer",
       "ok": true,
       "why": "Pain had been a guard, and he has gone to sleep.",
       "ref": "Barrett's oesophagus chapter, glance, presentation and invest; feeling STANDARD"
      },
      {
       "t": "The acid has dried up with age",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It has not, and that is the problem."
      },
      {
       "t": "It has healed",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It looks quiet, but is one step before cancer."
      },
      {
       "t": "He drank enough milk",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Milk does not change the lining back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sampling",
     "q": "How do you take the samples so that you can rely on them?",
     "sec": "invest",
     "teach": "Bump/irregular spot FIRST. Then 4 round the clock every 2 cm, each height in its own pot. Inflamed? First omeprazole 8–12 weeks, then again. Report C and M.",
     "options": [
      {
       "t": "First every bump, then four all round every two centimetres, each height in its own pot",
       "ok": true,
       "why": "So the pathologist can also say WHERE.",
       "ref": "Barrett's oesophagus chapter, glance, Bhutan note, invest and pearls"
      },
      {
       "t": "Two anywhere, that is quick",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would have missed the bump."
      },
      {
       "t": "None, one can see it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Dysplasia is seen only under the microscope."
      },
      {
       "t": "All in the same pot",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then nobody can find the bad place again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bump",
     "q": "Bump with severe dysplasia, confirmed twice. What is the right treatment?",
     "sec": "manage",
     "teach": "1. Cut the bump out through the endoscope (also shows the depth). 2. Then burn the REST of the red lining (ablation, 2–4 sessions). 3. Omeprazole high. 4. Lifelong checks. Deep cancer: other pathway.",
     "options": [
      {
       "t": "Remove the bump through the endoscope, then burn the rest of the lining in sessions",
       "ok": true,
       "why": "Without the rest, a new one can grow beside it.",
       "ref": "Barrett's oesophagus chapter, glance, manage and scenarios"
      },
      {
       "t": "Remove the whole gullet at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For this step it is too much, and dangerous."
      },
      {
       "t": "Look again in three years",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then it may be deep cancer."
      },
      {
       "t": "Omeprazole alone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It lowers acid, but does not remove the bump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "q": "Four others on your list: which plan is WRONG?",
     "sec": "glance",
     "teach": "No dysplasia: ≥ 3 cm every 2–3 years, under 3 cm every 3–5. Slight dysplasia, confirmed: burn it, or 6-monthly. Unclear: omeprazole, again after 6 months. Frail/not treatable: STOP checks.",
     "options": [
      {
       "t": "88 years, bedridden, no dysplasia: endoscopy every year",
       "ok": true,
       "why": "It gives him only the burden, no benefit.",
       "ref": "Barrett's oesophagus chapter, manage, populations and pearls"
      },
      {
       "t": "4 cm without dysplasia: again in 2–3 years",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Every two to three years is right for this length."
      },
      {
       "t": "Slight dysplasia, confirmed by two: burn it away",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Burning it away is right once two agree."
      },
      {
       "t": "Unclear dysplasia: more omeprazole, then again after six months",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "First calm it, then look again: that is right."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His part",
     "multi": true,
     "q": "What do you talk about with him for the coming years? Select all.",
     "sec": "manage",
     "teach": "Omeprazole daily; no smoke, less belly, late meals off, bed head up. Aspirin only if needed for the heart. After ablation: checks for life. Food sticks, weight falls, black stool: at once. Brother/son: over 50 + reflux: look once.",
     "options": [
      {
       "t": "Omeprazole every day, even without heartburn, and stop smoking",
       "ok": true,
       "why": "No pain does not mean no acid.",
       "ref": "Barrett's oesophagus chapter, manage and drugs"
      },
      {
       "t": "Checks remain necessary even when all the red lining is gone",
       "ok": true,
       "why": "It can come back beneath the new skin.",
       "ref": "Barrett's oesophagus chapter, manage; follow-up STANDARD"
      },
      {
       "t": "Come at once if food sticks or weight falls",
       "ok": true,
       "why": "These are no longer signs of reflux.",
       "ref": "Barrett's oesophagus chapter, presentation"
      },
      {
       "t": "Aspirin every day against the cancer",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is not a routine, and he could bleed."
      },
      {
       "t": "Once the burning is gone, stop the tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "This was how he slept through it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Heartburn of twenty years that suddenly goes quiet: look inside.</b></li><li>Samples: every bump, then four every 2 cm. Two pathologists.</li><li>Severe dysplasia: remove the bump, burn the rest.</li><li>No checks for people who could not be treated anyway.</li></ul>"
  });
})();
