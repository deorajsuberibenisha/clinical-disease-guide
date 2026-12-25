/* Clinical Quest cases, set 566 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "two-lines-and-an-empty-womb-27f",
   "chapter": "pregnancy-unknown-location",
   "chapterTitle": "Pregnancy of unknown location (PUL) and serial hCG",
   "title": "Two lines and an empty womb",
   "teaser": "The test has two clear lines. The ultrasound shows a womb with nothing in it. 'Probably too early,' says the first doctor. 'Probably lost already,' says the second. Both are smiling. Neither has said the word that can kill her.",
   "specialty": "Early pregnancy",
   "hue": 338,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keeps the Question Open",
   "diagnosis": "Pregnancy of unknown location that turns out to be an ectopic in the tube",
   "patient": "Woman, 27 years, 55 kg, 155 cm",
   "setting": "Women's clinic, Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "82",
    "BP": "112/70",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Positive test, empty womb: that isn't a diagnosis but an open question with three answers. Too early, already ending, or in the wrong place. Two blood tests 48 hours apart, and her own body, give the answer. Until then nobody may close the file."
   },
   "objectives": [
    {
     "t": "Name the three possible answers",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the hormone after 48 hours",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when numbers no longer count",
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
   "intro": "<p><b>Period five weeks and four days ago, test positive, brown spotting for three days.</b> <b>A light pulling low on the right.</b> She has wanted a child for two years.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last PERIOD, cycle; first positive test; bleeding: how much, clots, tissue?; PAIN: side, SHOULDER TIP, on passing stool; fainting; earlier ectopic, tube infection, operation, coil; fertility treatment; wanted?; medicines, liver, kidney; blood group; how FAR does she live, who's with her?",
       "a": "<b>Regular cycle; treated for a belly infection four years ago; no fainting, shoulder free; lives three hours away with her mother-in-law; group O positive.</b>",
       "k": "key",
       "min": 1,
       "why": "An old tube infection makes the wrong place more likely. And three hours is too far.",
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
       "t": "Pulse, pressure lying and standing; pale; belly: guarding, one side?; speculum: blood, open, tissue; gentle examination: pain when moving the neck of the womb, swelling at the side; repeat all of it at every visit",
       "a": "<b>Pressure stays when standing; belly soft, slight pain low right; neck of the womb closed, a little brown blood; no pain on moving it.</b>",
       "k": "key",
       "min": 1,
       "why": "Stable. That gives you 48 hours, but only with a safety net.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound through the vagina",
       "tier": 1,
       "tat": 20,
       "a": "<b>Womb empty, lining 9 mm; both ovaries normal; no free fluid; no mass seen.</b>",
       "k": "key",
       "why": "With this and a positive test the state has a name: pregnancy of unknown location.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy hormone (hCG) in blood, today",
       "tier": 1,
       "tat": 120,
       "a": "<b>680 units.</b>",
       "k": "key",
       "why": "Under about 1,500 even a healthy pregnancy often can't be seen yet. One number alone says nothing.",
       "sec": "invest"
      },
      {
       "t": "Blood count, group, one tube kept ready",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 12.1; O positive.</b>",
       "k": "key",
       "why": "If it goes wrong, blood must be there within minutes. No anti-D needed.",
       "sec": "invest"
      },
      {
       "t": "Kidney and liver values",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Already now, so that later a decision takes no extra day.",
       "sec": "invest"
      },
      {
       "t": "Hormone again after 48 hours",
       "tier": 1,
       "tat": 2880,
       "a": "<b>884.</b>",
       "k": "key",
       "why": "(884 − 680) ÷ 680 = 30% more. Too little for healthy, too much for ending.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three answers",
     "q": "Test positive, womb empty, hormone 680, she's stable. What do you tell her on the first day?",
     "sec": "overview",
     "teach": "THREE answers: 1 too EARLY (healthy), 2 ENDING, 3 in the WRONG PLACE (about 1 in 10). ONE hormone value excludes NOTHING: tubes burst also below 1,000. NEVER scrape out or give tablets on the first day: it could be a wanted child. SAFETY NET: pain, SHOULDER, faint, dizzy: at once, day or night. Stay NEAR.",
     "options": [
      {
       "t": "'We don't know yet where it is. We'll test again in exactly 48 hours. Please stay in town, and at pain or dizziness come at once'",
       "ok": true,
       "why": "Honest, clear and safe. She needs all three.",
       "ref": "PUL chapter, overview (safety-critical classification), manage (safety-net), pearls (no safety-net)"
      },
      {
       "t": "'It's just too early, come in four weeks'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In four weeks a tube has long burst."
      },
      {
       "t": "'It's lost, we'll clean out the womb today'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It could be a living, wanted child."
      },
      {
       "t": "'With 680 nothing dangerous can happen'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Tubes burst also with low values."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "48 hours",
     "q": "680 has become 884. What does this rise mean?",
     "sec": "invest",
     "teach": "CHANGE in 48 h: MORE than +63%: probably healthy: scan in 7–14 days (sooner from 1,500). MORE than −50%: ending: urine test in 2 weeks. IN BETWEEN: specialist within 24 HOURS: tube more likely. NOT after 24 h: misleading. SAME laboratory. SYMPTOMS weigh more than numbers.",
     "options": [
      {
       "t": "30% lies between the two limits: early pregnancy specialists within 24 hours",
       "ok": true,
       "why": "It's rising, but crippled. That's how a tube often looks.",
       "ref": "PUL chapter, subtitle (NICE NG126: between 50% fall and 63% rise), scenarios (25% rise)"
      },
      {
       "t": "It's rising, so everything's fine",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A healthy one would be above 1,108 by now."
      },
      {
       "t": "It's rising too slowly, so it's a miscarriage: give misoprostol",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It doesn't empty a tube, and the danger stays."
      },
      {
       "t": "Test again in two weeks",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Exactly in these two weeks tubes burst."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Found",
     "q": "Next day: 1,010 units, an 18 mm ring beside the right ovary, no heartbeat, no free fluid, she's stable with little pain. What do you offer?",
     "sec": "manage",
     "teach": "METHOTREXATE if: stable, little PAIN, not burst, < 35 mm, no HEARTBEAT, hormone < 1,500 (up to 5,000 discuss), NO pregnancy in the womb, liver + kidney + blood fine, COMES BACK. DOSE 50 mg per m², ONCE into the muscle: √(155 × 55 ÷ 3,600) = 1.54 m² → 77 mg. OPERATE: pain, ≥ 35 mm, ≥ 5,000, heartbeat, can't come.",
     "options": [
      {
       "t": "Methotrexate 77 mg once into the muscle, or an operation if she prefers it",
       "ok": true,
       "why": "She fulfils every condition. 1.54 × 50 = 77.",
       "ref": "PUL chapter, subtitle (methotrexate criteria), qbank; dose 50 mg/m² STANDARD (NICE/RCOG)"
      },
      {
       "t": "Methotrexate 77 mg every day for a week",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Once! Daily it destroys marrow and gut."
      },
      {
       "t": "Wait, because the hormone is low",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It's still rising. Waiting is only for falling values."
      },
      {
       "t": "Take out both tubes, to be safe",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The other one can still give her a child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day four",
     "multi": true,
     "q": "Injection given. What must she know and what do you check? Select all that apply.",
     "sec": "followup",
     "teach": "HORMONE day 4 and day 7: day 4 may still RISE; from 4 to 7 at least −15% (1,240 → 980 = −21%: good). Then weekly until gone. PULLING pain days 3–7 is common; STRONG pain, dizzy, shoulder = burst. NO folic acid, NO ibuprofen, NO alcohol, no sex until gone. NEXT pregnancy: wait 3 months, then EARLY scan.",
     "options": [
      {
       "t": "Hormone on day 4 and day 7: it must fall by at least 15% between them",
       "ok": true,
       "why": "If not: second injection or operation.",
       "ref": "PUL chapter, management follow-up; 15% rule STANDARD (RCOG)"
      },
      {
       "t": "No folic acid, no ibuprofen and no alcohol until it's over",
       "ok": true,
       "why": "Folic acid cancels the effect, ibuprofen makes it poisonous.",
       "ref": "Methotrexate safety STANDARD (BNF); PUL chapter, drugs"
      },
      {
       "t": "Strong pain, shoulder pain or fainting: come at once, even at night",
       "ok": true,
       "why": "The tube can still burst after the injection.",
       "ref": "PUL chapter, complications (rupture), presentation"
      },
      {
       "t": "If the day 4 value is higher, operate at once",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "On day 4 that's expected. Day 7 decides."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The waiting bench",
     "q": "On the bench outside sits another woman: test positive yesterday, hormone 310, 'only a little dizzy', grey, pulse 124, pressure 84/50. What first?",
     "sec": "scenarios",
     "teach": "UNSTABLE + POSITIVE test = BURST TUBE, whatever the hormone says. TWO wide drips, call for BLOOD, OPERATION now. NO waiting for hormone, NO trip to the ultrasound room (a quick look at the bedside is fine). PRESSURE 80–90 is enough until the clamp. SLOW pulse doesn't rule it out.",
     "options": [
      {
       "t": "Two drips, blood, theatre: burst tube until proven otherwise",
       "ok": true,
       "why": "310 proves nothing. Her pulse does.",
       "ref": "PUL chapter, glance (unstable = ruptured ectopic regardless of hCG), scenarios (collapse)"
      },
      {
       "t": "Repeat the hormone in 48 hours",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She doesn't have 48 minutes."
      },
      {
       "t": "Methotrexate at once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It takes days. She's bleeding now."
      },
      {
       "t": "Glucose drink and lie down",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Grey, 124 and 84 don't come from hunger."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Keeps the question open.</b></li><li>Positive test and empty womb: too early, ending or in the wrong place. Nobody may guess.</li><li>Two values 48 hours apart: over 63% more is good, over 50% less is ending, in between go to the specialist within a day.</li><li>A low hormone never protects against a burst tube.</li><li>Unstable with a positive test: theatre. No more numbers.</li></ul>"
  });

  add({
   "id": "two-hundred-and-four-58f",
   "chapter": "severe-asymptomatic-hypertension",
   "chapterTitle": "Severe asymptomatic hypertension (hypertensive urgency)",
   "title": "Two hundred and four",
   "teaser": "She only came for a new pair of glasses. Then someone put a cuff on her, and now five people are running. 'Two hundred and four! Quick, the capsule under the tongue!' She sits there, chews doma, and asks who's so ill.",
   "specialty": "Heart and vessels",
   "hue": 4,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Doesn't Chase Numbers",
   "diagnosis": "Severe high blood pressure without organ damage, after stopping the tablets",
   "patient": "Woman, 58 years, 74 kg",
   "setting": "Primary health centre with ten beds, Lhuentse",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "84",
    "BP": "204/112",
    "SpO2": "96%",
    "RR": "16"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "The number is loud, the woman is quiet. What counts isn't how high it is but whether something is breaking right now. If not, the most dangerous thing in the room is the capsule in the nurse's hand."
   },
   "objectives": [
    {
     "t": "Tell a high number from an emergency in ten minutes",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Understand why falling fast is dangerous",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Bring it down over days, and keep it there",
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
   "intro": "<p><b>No complaints at all.</b> <b>High pressure for nine years; stopped amlodipine and enalapril three weeks ago</b> because she felt well and the road was closed.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "CHEST pain, breath, back (tearing); headache with VOMITING, confused, seeing, arm/leg, speech, fit; urine less, red; PREGNANT?; tablets: which, since when stopped, WHY; ibuprofen, cold tablets, cortisone, herbs; pain, fear, full bladder; alcohol stopped suddenly; salt, butter tea; kidneys, stroke in the family",
       "a": "<b>Nothing hurts, sees as always, passes urine normally; takes ibuprofen for her knees almost daily; four cups of salted butter tea.</b>",
       "k": "key",
       "min": 1,
       "why": "No sign of damage. Two reasons for the number: no tablets, and ibuprofen.",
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
       "t": "Sit quietly for 15–30 MINUTES, bladder empty, back supported, right CUFF, both ARMS; then again; awake, face, arms, speech; BACK of the EYE; heart, lungs, legs; pulses on all four; belly murmur",
       "a": "<b>After 30 minutes: 188/106, both arms equal; nerves normal; back of the eye: narrow vessels, no bleeding, disc sharp; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "16 points without any medicine. Rest is the first drug.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine dip",
       "tier": 1,
       "tat": 5,
       "a": "<b>Protein trace, no blood.</b>",
       "k": "key",
       "why": "Blood and a lot of protein would speak for a kidney that's breaking now.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium",
       "tier": 1,
       "tat": 60,
       "a": "<b>0.9 mg/dL, as last year; 4.2.</b>",
       "k": "key",
       "why": "Compared with before! Low potassium in someone untreated: think of the adrenal gland.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm, normal.</b>",
       "k": "key",
       "why": "No sign of a heart in need.",
       "sec": "invest"
      },
      {
       "t": "Troponin, CT of the head",
       "tier": 2,
       "tat": 120,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "Without chest pain or nerve signs they only bring false alarms.",
       "sec": "invest"
      },
      {
       "t": "Sugar, blood fats",
       "tier": 1,
       "tat": 1440,
       "a": "<b>HbA1c 6.1%; LDL 142.</b>",
       "k": "key",
       "why": "For her long-term plan, not for tonight.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Emergency?",
     "q": "188/106 after rest, no complaints, eye, urine, kidney and nerves fine. What is it?",
     "sec": "glance",
     "teach": "EMERGENCY = high + organ BREAKING NOW: BRAIN (confused, stroke, fit), EYE (bleeding, swollen disc), HEART (pain, water), AORTA, KIDNEY, PREGNANT ≥ 160/110. Then drip + monitoring. OTHERWISE: high WITHOUT damage: tablets, days. The NUMBER alone never makes the emergency. Mild headache isn't damage.",
     "options": [
      {
       "t": "Very high, but nothing is breaking: no emergency, treat with tablets",
       "ok": true,
       "why": "You've looked at brain, eye, heart and kidney. That's why you may say so.",
       "ref": "Severe asymptomatic hypertension chapter, glance, subtitle (exclude target-organ damage)"
      },
      {
       "t": "Emergency: over 180 always is",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The number alone isn't the line."
      },
      {
       "t": "Harmless: send her home without anything",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In ten years it breaks her brain or heart."
      },
      {
       "t": "White coat only",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Nine years of high pressure and no tablets for three weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The capsule",
     "q": "The nurse has the nifedipine capsule open: 'Under the tongue, then it's down in ten minutes!' Why do you stop her?",
     "sec": "patho",
     "teach": "After YEARS of high pressure the brain vessels have ADAPTED: they need more to let blood through. FALLS from 200 to 120 in ten minutes: brain, heart, eye and kidney go hungry: STROKE, INFARCTION, blindness. NEVER: capsule under the tongue, drip hydralazine, 'something quick', without organ damage.",
     "options": [
      {
       "t": "'Because her brain is used to high pressure. If it falls suddenly, she may have the stroke we want to prevent'",
       "ok": true,
       "why": "The capsule treats our fright, not her illness.",
       "ref": "Severe asymptomatic hypertension chapter, patho (shifted autoregulation), pearls (sublingual nifedipine)"
      },
      {
       "t": "Because the capsule tastes bitter",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's about the brain, not the tongue."
      },
      {
       "t": "Because two capsules would be needed",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Twice as fast, twice as dangerous."
      },
      {
       "t": "Because labetalol by drip is better",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without organ damage no drip at all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "q": "What do you give her, and when should the pressure be where?",
     "sec": "manage",
     "teach": "RESTART what she had: AMLODIPINE 5 mg + ENALAPRIL 5 mg today. FIRST DAYS towards 160/100, in WEEKS to months under 130–140/80–90. IBUPROFEN: out, paracetamol 1 g. SALT: 5 g a day; butter tea unsalted. WAIT in the clinic an hour, not until it's normal. GO HOME is allowed. REVIEW in 3–7 days, bloods after 1–2 weeks.",
     "options": [
      {
       "t": "Amlodipine 5 mg and enalapril 5 mg today, no ibuprofen, home, check in 3 to 7 days",
       "ok": true,
       "why": "Goal for this week: about 160/100. No more.",
       "ref": "Severe asymptomatic hypertension chapter, manage, scenarios (196/112, ran out), followup"
      },
      {
       "t": "Admit until 120/80",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It would take days and help nobody."
      },
      {
       "t": "Five medicines at full dose, so it works at once",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She'll fall over at home."
      },
      {
       "t": "Amlodipine 50 mg once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times too much: shock for days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why did she stop?",
     "q": "'I felt fine,' she says, 'so I was healed.' What do you do with that?",
     "sec": "followup",
     "teach": "MOST common cause of a very high number = tablets STOPPED. ASK without blame: road, cost, side effect (COUGH, swollen feet), belief. EXPLAIN: it doesn't hurt, it wears away. ONE time of day, tie it to something (morning tea). TWO months' SUPPLY before winter and monsoon. PARTNER, own device. Repeat it in HER words.",
     "options": [
      {
       "t": "'High pressure doesn't hurt, it works quietly. The tablets hold it, they don't heal it', and give her two months' supply",
       "ok": true,
       "why": "The road will be closed again. Plan for that.",
       "ref": "Severe asymptomatic hypertension chapter, subtitle (address adherence), bt note (HEARTS/PEN)"
      },
      {
       "t": "'You nearly died because of your stupidity'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Next time she won't come at all."
      },
      {
       "t": "'If you feel fine, one tablet a week will do'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It lasts a day, not a week."
      },
      {
       "t": "Write 'refuses treatment' in the file",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She never refused. The road was closed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four numbers",
     "multi": true,
     "q": "The same day, four more high readings. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "PREGNANT ≥ 160/110: within 30–60 MINUTES: nifedipine 10 mg to SWALLOW or labetalol; magnesium. BLURRED + swollen disc 210/130: hospital, drip, −20 to 25% in the FIRST HOUR. KIDNEY STONE 185/105: treat the PAIN, measure again. TEARING back: aorta: CT, pulse and pressure down FAST. YOUNG + potassium 2.9: adrenal.",
     "options": [
      {
       "t": "Woman, 34 weeks pregnant, 166/112, headache: treat within the hour, magnesium, transfer",
       "ok": true,
       "why": "In pregnancy this lower number is already an emergency.",
       "ref": "Severe asymptomatic hypertension chapter, populations (≥ 160/110 within 30–60 min)"
      },
      {
       "t": "Man, 41, 212/132, blurred sight, swollen discs: emergency, treat by drip on a monitored bed",
       "ok": true,
       "why": "Here the vessels really are breaking.",
       "ref": "Severe asymptomatic hypertension chapter, scenarios (210/130 with papilloedema)"
      },
      {
       "t": "Man, 35, writhing with kidney stones, 185/105: painkiller, measure again afterwards",
       "ok": true,
       "why": "Pain raises the pressure. Take away the pain.",
       "ref": "Severe asymptomatic hypertension chapter, scenarios (renal colic: analgesia, recheck)"
      },
      {
       "t": "Woman, 70, tearing pain between the shoulder blades, 198/90, weaker pulse on the left: tablets and home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's a tearing aorta until the CT says otherwise."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Doesn't chase numbers.</b></li><li>Let her sit for half an hour, then measure again. Then look: brain, eye, heart, kidney, pregnant?</li><li>Nothing is breaking: tablets, days to weeks, home.</li><li>Never a nifedipine capsule under the tongue. A sudden fall causes strokes.</li><li>Ask why the tablets were stopped, and give enough for the closed road.</li></ul>"
  });

  add({
   "id": "the-stroke-that-keeps-growing-36m",
   "chapter": "progressive-multifocal-leukoencephalopathy",
   "chapterTitle": "Progressive multifocal leukoencephalopathy (PML)",
   "title": "The stroke that keeps growing",
   "teaser": "The first week his left hand dropped cups. The second week he walked into the door frame. Now he looks for words. 'Stroke,' it says in the file, and he's been given aspirin. But a stroke comes in a second and then gets better. This one comes every day a little further.",
   "specialty": "Brain and infection",
   "hue": 252,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watches the Speed",
   "diagnosis": "Progressive multifocal leukoencephalopathy in late-recognised HIV",
   "patient": "Man, 36 years, 52 kg",
   "setting": "Medical ward, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "80",
    "BP": "114/72",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The speed gives away the illness. Seconds: vessel. Hours to days: germ. Weeks without fever: look at the immune system. A virus that sleeps in most of us wakes only when nobody guards it any more."
   },
   "objectives": [
    {
     "t": "Read an illness by its speed",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell the three great brain illnesses of advanced HIV apart",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the guard, not the virus",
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
   "intro": "<p><b>Left arm and leg weaker for three weeks, day by day.</b> <b>Sees nothing on the left, now has trouble finding words.</b> No fever, no headache. 11 kg lost in a year.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "BEGIN: second, day or week? still getting WORSE?; fever, headache, fits; seeing, speech, walking, memory, behaviour; weight, thrush, shingles, diarrhoea, cough; HIV test ever? partners, injections, blood; medicines: natalizumab, RITUXIMAB, chemotherapy, transplant; TB contact; who lives with him?",
       "a": "<b>Worse from day to day; shingles last year, white coating in the mouth for months; never tested for HIV; no medicines; married, one child of four.</b>",
       "k": "key",
       "min": 1,
       "why": "Shingles at 35, thrush and lost weight: three doors with the same sign on them.",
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
       "t": "Awake, neck stiff?; fields of VISION with the finger; speech; strength, reflexes, walking, coordination; back of the eye; mouth, skin, nodes; lungs; alone: talk about the test",
       "a": "<b>Awake, neck soft; blind to the left in both eyes; left arm and leg 3 of 5; searches for words; thrush; eyes: discs sharp.</b>",
       "k": "key",
       "min": 1,
       "why": "Two places in the brain at least: right behind and left at the side. One stroke doesn't do that.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "HIV test (three tests), CD4 cells",
       "tier": 1,
       "tat": 60,
       "a": "<b>Positive; CD4 34.</b>",
       "k": "key",
       "why": "Below 100 the sleeping illnesses wake up. With his consent.",
       "sec": "invest"
      },
      {
       "t": "MRI of the head with contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>White matter bright in several places, uneven, right up to the cortex; nothing pressed aside, no ring, takes up no contrast.</b>",
       "k": "key",
       "why": "Toxoplasma: rings, swelling. Lymphoma: one lump at the ventricle. This: neither.",
       "sec": "invest"
      },
      {
       "t": "Nerve water: JC virus, cryptococcus, TB, cells",
       "tier": 3,
       "tat": 4320,
       "a": "<b>JC virus POSITIVE; everything else negative; 3 cells.</b>",
       "k": "key",
       "why": "Together with the picture that's the proof. One negative test wouldn't exclude it: repeat.",
       "sec": "invest"
      },
      {
       "t": "Cryptococcus test in blood, chest X-ray, Xpert",
       "tier": 1,
       "tat": 240,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Before the HIV tablets: cryptococcus or TB in the brain would change the timing.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis B, kidney, blood count",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Negative; normal; Hb 10.8.</b>",
       "k": "key",
       "why": "For choosing the tablets.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Speed",
     "q": "Three weeks, worse every day, no fever, two places in the brain. Why isn't it a stroke?",
     "sec": "presentation",
     "teach": "SPEED: SECONDS = vessel; HOURS–DAYS = germ (fever, headache); WEEKS = PML, tumour, TB; MONTHS = shrinking. PML: weak, HALF-SIGHT, speech, stagger; NO fever, NO headache. A 'STROKE' that grows, or under 50: HIV test ALWAYS. Aspirin gives false peace.",
     "options": [
      {
       "t": "A stroke is there at once and then stays or improves. This one is growing and jumping",
       "ok": true,
       "why": "Write down the speed in every nerve illness.",
       "ref": "PML chapter, presentation, pearls (treating as stroke), subtitle"
      },
      {
       "t": "It's a stroke, he's just unlucky",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Two areas, three weeks, 36 years old."
      },
      {
       "t": "He's sad and doesn't try",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He's blind on one side, on both eyes."
      },
      {
       "t": "Multiple sclerosis: cortisone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "With CD4 34 cortisone alone would feed the virus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three brains",
     "q": "Advanced HIV, something in the brain. How do you tell the three great ones apart in the picture?",
     "sec": "ddx",
     "teach": "TOXOPLASMA: SEVERAL RINGS, swelling, fever, headache: treat at once (co-trimoxazole), better within 2 WEEKS. LYMPHOMA: ONE–few lumps, at the ventricle, takes contrast evenly. PML: WHITE matter to the cortex, NO swelling, NO contrast. TB: ring + meninges. CRYPTO: headache, pressure, picture often normal.",
     "options": [
      {
       "t": "Toxoplasma: rings with swelling. Lymphoma: a glowing lump. PML: bright white matter that pushes nothing aside",
       "ok": true,
       "why": "This sentence saves a brain operation.",
       "ref": "PML chapter, subtitle (MRI: U-fibres, no mass effect), ddx, flows"
      },
      {
       "t": "They can't be told apart: open the skull",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The picture and the nerve water suffice here."
      },
      {
       "t": "All three get the same treatment",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Co-trimoxazole heals toxoplasma, not the others."
      },
      {
       "t": "Whoever has HIV has toxoplasma",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then after two weeks he'd be no better, only worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No medicine?",
     "q": "'Is there a medicine against this virus?' asks his wife. What do you answer and begin?",
     "sec": "manage",
     "teach": "AGAINST the virus itself: NOTHING proven (not aciclovir, not cidofovir). HELP comes from his OWN defence: HIV TABLETS now: tenofovir 300 + lamivudine 300 + DOLUTEGRAVIR 50, once daily. Survival at 1 year from 10 to about 50%. CO-TRIMOXAZOLE 960 mg daily. RITUXIMAB/natalizumab: STOP. EXERCISE, swallowing, home.",
     "options": [
      {
       "t": "'Not against the virus. But the HIV tablets wake up his own guards, and they can stop it. We begin at once'",
       "ok": true,
       "why": "Honest, and with a real chance: about half live after a year.",
       "ref": "PML chapter, manage (immune reconstitution), subtitle (10% to 50%), drugs (dolutegravir)"
      },
      {
       "t": "Aciclovir 500 mg three times a day by drip",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It works against herpes, not against this virus."
      },
      {
       "t": "'Nothing can be done, take him home'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Half of them live, if they get the tablets."
      },
      {
       "t": "First wait until he's stronger",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "He gets weaker every day without them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week five",
     "q": "CD4 now 118, virus almost gone. And yet: worse, two fits, MRI now glows at the edges with swelling. What's happening?",
     "sec": "complications",
     "teach": "IRIS: the guards WAKE and storm the brain: worse although CD4 RISES, contrast, swelling, weeks 1–12. DON'T STOP the HIV tablets. SWELLING/worse: METHYLPREDNISOLONE 1 g daily by drip 3–5 days, then slowly down. FITS: LEVETIRACETAM (carbamazepine, phenytoin, phenobarbital destroy dolutegravir). First exclude: new infection, tablets not taken.",
     "options": [
      {
       "t": "The defence has woken and storms too hard: methylprednisolone 1 g daily for some days, levetiracetam, KEEP the HIV tablets",
       "ok": true,
       "why": "He gets worse because he's getting better. It has to be explained to the family.",
       "ref": "PML chapter, scenarios (worsening after ART: PML-IRIS), drugs (methylprednisolone), subtitle"
      },
      {
       "t": "The HIV tablets don't work: stop them",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Without them the virus wins."
      },
      {
       "t": "Phenytoin for the fits",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It lowers dolutegravir: the HIV comes back."
      },
      {
       "t": "Toxoplasma now after all: only co-trimoxazole",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He's been taking it for five weeks, and there are no rings."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "multi": true,
     "q": "He's stable, walks with a stick. What else is part of the treatment? Select all that apply.",
     "sec": "followup",
     "teach": "WIFE + CHILD: test, with his consent, together, no blame. She negative: condom + PrEP until his virus is gone 6 months: UNDETECTABLE = doesn't pass it on. EXERCISE, reading aids, NO DRIVING (half-blind). SWALLOWING. SADNESS. CD4 + virus after 3–6 months; MRI. DAMAGE that stays is a scar, no sign of failure.",
     "options": [
      {
       "t": "Offer the test to his wife and child, and protect her with daily tablets if she's negative",
       "ok": true,
       "why": "Two more people's lives depend on this talk.",
       "ref": "HIV care STANDARD; PML chapter, bt note (national HIV programme)"
      },
      {
       "t": "No driving as long as he sees nothing on the left",
       "ok": true,
       "why": "He'd not see the child running from the left.",
       "ref": "PML chapter, presentation (hemianopia); driving STANDARD"
      },
      {
       "t": "Physiotherapy, speech practice and swallowing test from the first week",
       "ok": true,
       "why": "What the virus has taken, the rest of the brain has to learn.",
       "ref": "PML chapter, subtitle (rehabilitation), followup"
      },
      {
       "t": "Tell the neighbours, so that they can be careful",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Without his consent nobody. And nobody catches it from a neighbour."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Watches the speed.</b></li><li>A stroke comes in seconds. If it grows for weeks, it isn't one: test for HIV.</li><li>White matter bright, no swelling, no contrast: think of PML. Nerve water for JC virus.</li><li>No medicine kills it. The HIV tablets bring back the guards.</li><li>Worse with rising CD4: the defence is storming. Cortisone, and keep the tablets.</li></ul>"
  });

  add({
   "id": "only-a-small-cut-in-the-neck-29f",
   "chapter": "winged-scapula",
   "chapterTitle": "Scapular winging (long thoracic, spinal accessory and dorsal scapular nerve palsy)",
   "title": "Only a small cut in the neck",
   "teaser": "Ten minutes under local anaesthetic, two stitches, 'nothing at all'. Since then her right shoulder hangs like a wet coat. She can't hang up washing any more. For nine weeks she's been treated for a frozen shoulder. Nobody has yet connected the scar and the shoulder blade.",
   "specialty": "Nerves and shoulder",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks at the Back",
   "diagnosis": "Injury of the accessory nerve after a neck node biopsy",
   "patient": "Woman, 29 years, 54 kg",
   "setting": "Orthopaedic outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "74",
    "BP": "110/70",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "A nerve as thin as a thread runs just beneath the skin at the side of the neck, exactly there where nodes are popular to cut out. If it's severed, there's a time window for sewing it. Every week of 'exercises for the frozen shoulder' takes a piece of that window."
   },
   "objectives": [
    {
     "t": "Read a shoulder blade from behind",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Name the nerve by the direction of the wing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the time window for the repair",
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
   "intro": "<p><b>Right shoulder hangs and aches, arm hardly above shoulder height, for nine weeks.</b> <b>Ten weeks ago a node was taken from the side of the neck.</b> Weaver.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since WHEN, right after the cut or suddenly with terrible pain (nerve inflammation)?; what doesn't work: lifting, combing, carrying, pushing?; numb?; hoarse, swallowing, tongue; loads, rucksack, chest drain, breast operation; both sides, face weak, family; result of the node; hand and work",
       "a": "<b>Felt a jolt into the shoulder during the cut; arm heavy the next day; no numbness; node: tuberculosis, tablets since then, tolerates them well.</b>",
       "k": "key",
       "min": 1,
       "why": "The jolt during the cut is the sentence that says it all. It isn't in any file.",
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
       "t": "UNDRESSED from behind: height of the shoulders, neck muscle thin?, blade: stands off INNER edge (serratus) or slides OUTWARDS (trapezius); SHRUG against the hand; arm sideways; PUSH against the wall; turn the head; move the shoulder PASSIVELY; feeling; scar; face",
       "a": "<b>Right shoulder 3 cm lower, neck line hollow; blade slides outwards, clearer when lifting sideways; shrug very weak; sideways to 80°; passively FREE to 170°; turning the head strong; 2 cm scar in the side triangle of the neck.</b>",
       "k": "key",
       "min": 1,
       "why": "Passively free: so not frozen. Turning is strong: the nerve is damaged below that muscle, exactly under the scar.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Nerve and muscle test (EMG)",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Trapezius muscle: no voluntary signal, wild resting activity.</b>",
       "k": "key",
       "why": "Meaningful from 3–4 weeks after the injury. Complete, no sign of regrowth.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the nerve at the scar",
       "tier": 2,
       "tat": 60,
       "a": "<b>Nerve ends 2 cm apart, thickened stump.</b>",
       "k": "key",
       "why": "A cut nerve with a gap doesn't grow together by itself.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the shoulder",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It doesn't show nerves. Normal means: keep looking.",
       "sec": "invest"
      },
      {
       "t": "MRI of the shoulder tendons",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "The strength of the cuff is good, and the cause is in the neck.",
       "sec": "invest"
      },
      {
       "t": "Muscle value CK, genes",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Only when both sides and the face are weak.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "From behind",
     "q": "Shoulder hangs, blade slides outwards, shrugging weak, the arm can be lifted freely by you. Which nerve?",
     "sec": "presentation",
     "teach": "FROM BEHIND, undressed! OUTWARDS + shoulder HANGS + shrug weak = TRAPEZIUS = ACCESSORY nerve (neck cut). INNER edge stands off when PUSHING at the wall = SERRATUS = LONG THORACIC nerve (rucksack, breast operation, chest drain). BOTH sides + face weak = muscle disease. PASSIVELY stiff = frozen shoulder.",
     "options": [
      {
       "t": "The accessory nerve: the trapezius muscle is paralysed",
       "ok": true,
       "why": "The scar lies exactly on its path.",
       "ref": "Winged scapula chapter, glance (lateral: trapezius, CN XI), subtitle, pearls (look at scapula)"
      },
      {
       "t": "None: frozen shoulder",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then you couldn't lift the arm to 170° either."
      },
      {
       "t": "The long thoracic nerve",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Then the inner edge would stand off when pushing."
      },
      {
       "t": "Torn tendon",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It doesn't let the whole shoulder sink."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'It'll come back'",
     "q": "The surgeon says, 'Bruised. Give it a year.' What do you answer?",
     "sec": "manage",
     "teach": "BRUISED nerve: signs of return after 3 months. CUT nerve with a gap: NEVER comes back alone. WINDOW: explore and SEW best within 3 MONTHS, up to 6; after 12 months the muscle is lost. Gap: a piece of skin nerve in between. TOO LATE: move muscles (Eden–Lange). EMG shows nothing + jolt during the cut = look NOW.",
     "options": [
      {
       "t": "'The ends are 2 cm apart, and the muscle is silent. It has to be explored and sewn now, in the third month'",
       "ok": true,
       "why": "After a year the muscle would be fat, and no nerve helps any more.",
       "ref": "Winged scapula chapter, subtitle (early exploration within 6 months), scenarios, pearls (delaying CN XI repair)"
      },
      {
       "t": "'Good, then in a year'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "In a year the window is shut."
      },
      {
       "t": "Prednisolone 60 mg for two weeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It doesn't sew a nerve, and she has tuberculosis."
      },
      {
       "t": "Injection into the shoulder joint",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The joint is healthy. The nerve isn't."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tell her",
     "q": "She asks, 'Did somebody make a mistake?' What do you say?",
     "sec": "overview",
     "teach": "OPEN, soon, in person: WHAT happened, what it means, what you'll do now. 'I'm sorry' isn't a confession. NO hiding, NO accusing the colleague before all is known. RISK is known: nodes in the side of the neck: up to a few in 100. REPORT it so that the clinic learns. WRITE it down. WORK: letter, support.",
     "options": [
      {
       "t": "'The nerve was injured during that cut. I'm sorry. This can happen there, and it should have been seen sooner. Here's what we'll do now'",
       "ok": true,
       "why": "The truth is hers. And most people can bear it.",
       "ref": "Winged scapula chapter, qbank (iatrogenic injury); open disclosure STANDARD"
      },
      {
       "t": "'No, that comes from weaving'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's a lie, and she'll find out."
      },
      {
       "t": "'The colleague is a butcher'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It helps neither her nor the next patient."
      },
      {
       "t": "Say nothing and write 'cause unclear'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then the right treatment is missing too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next node",
     "q": "How would you have looked at this neck node without danger to the nerve?",
     "sec": "pearls",
     "teach": "NEEDLE first (fine or core, with ultrasound) + XPERT + cells: proves most neck TB without a cut. IF you cut: experienced hand, good light, NOT deep in the side triangle under local; explain the RISK; CHECK the SHRUG before and after, write it down. AFTERWARDS weak shrug: back within DAYS, not months.",
     "options": [
      {
       "t": "Needle under ultrasound with Xpert and cells first, a cut only if that isn't enough",
       "ok": true,
       "why": "In her the needle would have found the tuberculosis.",
       "ref": "Winged scapula chapter, qbank (posterior triangle biopsy); node work-up STANDARD (WHO Xpert)"
      },
      {
       "t": "Always cut, it's more certain",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "More certain for the node, more dangerous for the nerve."
      },
      {
       "t": "Don't test at all, treat for tuberculosis at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It could have been cancer."
      },
      {
       "t": "Only cut under local, then it's harmless",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That's exactly what was done."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three shoulder blades",
     "multi": true,
     "q": "Three more people with wings. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "PORTER, inner edge, pushing weak: LONG THORACIC: no load on the shoulder, exercises: 6–24 MONTHS, most recover. TERRIBLE night pain, then weak: NERVE INFLAMMATION: painkillers, early prednisolone sometimes; recovers in 1–3 years. BOTH + can't whistle, sleeps with eyes open: FSHD: genes, family, eyes, ears. BREAST operation: serratus.",
     "options": [
      {
       "t": "Porter, 24, inner edge stands off when pushing the wall: no load on the shoulder, exercises, most recover within two years",
       "ok": true,
       "why": "The strap has pressed the nerve, not cut it.",
       "ref": "Winged scapula chapter, subtitle (long thoracic 6–24 months), bt note (porters)"
      },
      {
       "t": "Boy, 16, both blades stand off, can't whistle: look for the inherited muscle disease in the family",
       "ok": true,
       "why": "Both sides plus the face: that isn't a nerve.",
       "ref": "Winged scapula chapter, scenarios (FSHD), pearls (check face)"
      },
      {
       "t": "Man, 40, three nights of terrible shoulder pain, then weak: nerve inflammation, strong painkillers, exercises",
       "ok": true,
       "why": "The pain comes first, the weakness when it goes.",
       "ref": "Winged scapula chapter, scenarios (neuralgic amyotrophy)"
      },
      {
       "t": "All three need an operation this month",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In all three patience or a gene test comes first."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks at the back.</b></li><li>Every weak shoulder is examined undressed and from behind.</li><li>Slides outwards and hangs: accessory nerve. Inner edge stands off when pushing: long thoracic nerve.</li><li>Weak shoulder after a neck cut: test in weeks, sew within three to six months.</li><li>Neck node: needle first. And check the shrug before and after.</li></ul>"
  });

  add({
   "id": "too-much-iron-says-the-internet-47m",
   "chapter": "hyperferritinaemia-approach",
   "chapterTitle": "High ferritin (hyperferritinaemia): approach",
   "title": "Too much iron, says the internet",
   "teaser": "Ferritin 840, printed in red. At night he read: heart failure, liver cancer, diabetes. A private clinic has since taken half a litre of blood from him three times. He's now tired as well. In his folder there are nineteen tests. The one that matters is missing.",
   "specialty": "Blood and liver",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks for the Second Number",
   "diagnosis": "High ferritin from fatty liver and alcohol, not iron overload",
   "patient": "Man, 47 years, 94 kg, 172 cm",
   "setting": "Medical outpatient, Phuentsholing Hospital",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "80",
    "BP": "142/90",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Ferritin is the store where iron is kept. But it also rises when the building itself is on fire: with inflammation, fat and alcohol. Only one second number shows whether there's really too much iron in it. Whoever bleeds him without it takes iron away from someone who has none to spare."
   },
   "objectives": [
    {
     "t": "Always read ferritin together with saturation",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the usual causes: fat, alcohol, inflammation",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the few who truly have too much, or are gravely ill",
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
   "intro": "<p><b>Ferritin 840 at a health check.</b> <b>Three units of blood taken off, now tired.</b> No joint pain, no illness in the family. Trader, three large beers every evening.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Why was it measured?; ALCOHOL in grams: 3 × 650 ml × 5% × 0.8 = 78 g a day; weight, sugar, exercise; fever, infection, joint swelling; BLOOD transfusions (how many?), iron tablets, tonics; tired, joints of the hand, skin darker, potency; family: liver, diabetes young; hepatitis; what has been done?",
       "a": "<b>78 g a day for twenty years; 14 kg more in ten years; an 'iron tonic' for strength for a year; no transfusions; tired only since the blood-letting.</b>",
       "k": "key",
       "min": 1,
       "why": "He's drinking iron tonic and having iron drained. That's worth writing down.",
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
       "t": "Height, weight, WAIST, pressure; liver, spleen; palms, spider veins, water, yellow; skin bronze?; knuckles 2 and 3; heart; testicles; pale; fever, nodes",
       "a": "<b>BMI 31.8; waist 108 cm; liver smooth, 2 cm below the ribs; no spider veins; skin and knuckles normal; a little pale.</b>",
       "k": "key",
       "min": 1,
       "why": "The belt says more than the ferritin.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Transferrin saturation: iron ÷ binding capacity",
       "tier": 1,
       "tat": 240,
       "a": "<b>78 ÷ 300 = 26%.</b>",
       "k": "key",
       "why": "UNDER 45%: no iron overload. The missing number, and the cheapest of all.",
       "sec": "invest"
      },
      {
       "t": "CRP, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>3; Hb 12.6 (14.8 before the blood-letting); platelets 210,000.</b>",
       "k": "key",
       "why": "No inflammation. But he's been bled into anaemia.",
       "sec": "invest"
      },
      {
       "t": "Liver values, sugar, fats, hepatitis B and C",
       "tier": 1,
       "tat": 1440,
       "a": "<b>ALT 62, AST 48, GGT 190; HbA1c 6.4%; triglycerides 310; both negative.</b>",
       "k": "key",
       "why": "That's the fire: fat, sugar and alcohol in the liver.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound; FIB-4 = age × AST ÷ (platelets × √ALT)",
       "tier": 1,
       "tat": 60,
       "a": "<b>Fatty liver; 47 × 48 ÷ (210 × 7.87) = 1.36.</b>",
       "k": "key",
       "why": "A hair over 1.3: measure the stiffness of the liver. Below that nothing more would be needed.",
       "sec": "invest"
      },
      {
       "t": "Gene test for haemochromatosis, MRI for iron",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Only from a saturation of 45% on. And that gene is rare in South Asia.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The second number",
     "q": "Ferritin 840, saturation 26%. Has he too much iron?",
     "sec": "glance",
     "teach": "FERRITIN high = STORE full OR FIRE. SATURATION decides: ≥ 45% = really iron: genes, MRI, blood diseases, transfusions. < 45% = FAT, ALCOHOL, INFLAMMATION, sugar, kidney: 9 out of 10. FASTING, in the morning. > 1,000: how scarred is the liver? > 10,000: gravely ill NOW.",
     "options": [
      {
       "t": "No: with 26% the iron isn't too much. Fat, alcohol and sugar are driving up the ferritin",
       "ok": true,
       "why": "This one cheap number makes three blood-lettings senseless.",
       "ref": "Hyperferritinaemia chapter, glance (key test TSAT), subtitle, scenarios (ferritin 800, TSAT 30)"
      },
      {
       "t": "Yes: 840 is far above the limit",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The limit measures the fire as well."
      },
      {
       "t": "Yes, and his children must be tested",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "For a gene he most probably doesn't have."
      },
      {
       "t": "It must be cancer: CT of the whole body",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Fat, sugar and alcohol explain everything."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fourth bag",
     "q": "The private clinic has already booked the fourth blood-letting. What do you say?",
     "sec": "pearls",
     "teach": "BLOOD-LETTING only for PROVEN overload (haemochromatosis: 450 ml weekly to ferritin about 50–100, then 2–6 a year). WITH NORMAL SATURATION: brings nothing for liver or sugar and makes IRON DEFICIENCY + tired. ALSO stop: iron TONIC, vitamin C in large amounts. HB returns within weeks by itself.",
     "options": [
      {
       "t": "'Cancel it. It only makes you weaker. And stop the iron tonic too'",
       "ok": true,
       "why": "His haemoglobin has fallen from 14.8 to 12.6 for nothing.",
       "ref": "Hyperferritinaemia chapter, pearls (venesecting with normal TSAT), manage"
      },
      {
       "t": "'Do it, it can't hurt'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It already has. Look at the haemoglobin."
      },
      {
       "t": "'Every week until ferritin is 50'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's the goal in real haemochromatosis, not in fatty liver."
      },
      {
       "t": "'Desferrioxamine by pump would be gentler'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It's for people with hundreds of transfusions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Put out the fire",
     "q": "He asks, 'So what do I do?' What do you give him to take home?",
     "sec": "manage",
     "teach": "ALCOHOL: 78 g → ZERO for 3 months; ferritin often halves within weeks. ASK about shaking, sweating, fits: then don't stop alone (diazepam, THIAMINE 100 mg). WEIGHT −7 to 10% = 7–9 kg in a year. WALK 150 min a week. PRESSURE, sugar, fats treat. COFFEE is good for the liver. FERRITIN again after 3–6 months.",
     "options": [
      {
       "t": "No alcohol, seven to nine kilos less within a year, walk every day, treat pressure and sugar",
       "ok": true,
       "why": "It lowers ferritin, protects liver and heart, and costs nothing.",
       "ref": "Hyperferritinaemia chapter, manage, subtitle (weight loss and alcohol cessation lower ferritin)"
      },
      {
       "t": "Iron-free food: no meat, no spinach",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Too much iron isn't his problem."
      },
      {
       "t": "Liver tonic from the shop",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It lightens the wallet, not the liver."
      },
      {
       "t": "Stop drinking tonight, no matter if he shakes",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Fits and confusion threaten. Ask first, then plan."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who truly has it?",
     "multi": true,
     "q": "Four other high values. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "SATURATION ≥ 45% + ferritin 1,500: genes, MRI for iron, liver scarring, sugar, heart, hormones; blood-letting. THALASSAEMIA with many transfusions: ferritin > 1,000: iron-binding medicine (deferasirox), MRI heart + liver. FEVER + cells falling + > 10,000: HLH: hospital TODAY. INFECTION: ferritin up: treat it, repeat after 6 weeks.",
     "options": [
      {
       "t": "Man, 52, ferritin 1,500, saturation 70%, diabetes, dark skin: look for haemochromatosis, MRI, liver",
       "ok": true,
       "why": "Here both numbers are high. This is the real thing.",
       "ref": "Hyperferritinaemia chapter, scenarios (1500, TSAT 70), invest"
      },
      {
       "t": "Girl, 11, thalassaemia, 60 transfusions, ferritin 3,200: iron-binding medicine",
       "ok": true,
       "why": "Every bag brings about 200 mg of iron that never leaves by itself.",
       "ref": "Hyperferritinaemia chapter, populations (thalassaemia chelation), manage"
      },
      {
       "t": "Woman, 24, fever for ten days, ferritin 25,000, all blood cells falling: hospital today",
       "ok": true,
       "why": "The defence is eating up the body.",
       "ref": "Hyperferritinaemia chapter, scenarios (ferritin 25,000: HLH), glance"
      },
      {
       "t": "Man, 60, pneumonia, ferritin 620, saturation 14%: iron tablets off for ever, blood-letting",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's only the inflammation. Repeat it when he's well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six months later",
     "q": "9 kg less, no alcohol. Ferritin 290, ALT 31, Hb 14.6, liver not stiff. He wants to have ferritin tested every month. What do you say?",
     "sec": "followup",
     "teach": "SUCCESS is measured by the BELT, sugar, ALT, not by ferritin. FERRITIN: no more routine test. LIVER: FIB-4 every 1–3 years. SUGAR yearly. HEART is his greatest danger: pressure, LDL, tobacco. A TEST without a question gives an answer without sense: that's how the whole story began.",
     "options": [
      {
       "t": "'You've put out the fire yourself. We'll look at pressure, sugar and liver once a year, and leave the ferritin alone'",
       "ok": true,
       "why": "It never was the illness, only the smoke.",
       "ref": "Hyperferritinaemia chapter, followup (repeat after treating cause); follow-up intervals STANDARD"
      },
      {
       "t": "'Yes, every month, to be safe'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Then the next cold frightens him again."
      },
      {
       "t": "'Healed: a beer in the evening is fine again'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It was the beer that lit the fire."
      },
      {
       "t": "'290 is still too high: one more blood-letting'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The number is following the liver, not the iron."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks for the second number.</b></li><li>Ferritin alone says little. Saturation decides: under 45% it isn't iron overload.</li><li>Usual causes: fatty liver, alcohol, inflammation, sugar.</li><li>No blood-letting without proven overload. It only makes people anaemic.</li><li>Over 45%: look for haemochromatosis. Over 10,000 with fever: hospital today.</li></ul>"
  });
})();
