/* Clinical Quest cases, set 533 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-tablet-for-a-number-79f",
   "chapter": "subclinical-hypothyroidism",
   "chapterTitle": "Subclinical hypothyroidism",
   "title": "The tablet for a number",
   "teaser": "One slightly high value, two years ago, during pneumonia. Since then a small tablet each morning, then a larger one. Now her heart is fluttering, and she has broken her wrist. She's never had a thyroid disease.",
   "specialty": "Hormones / Older people",
   "hue": 172,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treat Her, Not the Number",
   "diagnosis": "Overtreatment of a passing high TSH",
   "patient": "Woman, 79 years, 51 kg",
   "setting": "Regional hospital clinic",
   "vitals": {
    "Pulse": "118, irregular",
    "BP": "136/70",
    "Temp": "37.0 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A drug that nobody questions any more goes on working: on the heart, on the bones, day after day."
   },
   "objectives": [
    {
     "t": "Repeat a value before treating it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know who benefits and who does not",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get a needless tablet out again",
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
   "intro": "<p>Comes <b>because of her heart, she's lost 4 kilos and sleeps badly</b>. Takes <b>levothyroxine 100 µg 'for the thyroid'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHY was it started? the first values, on which day, how ill was she?; repeated?; antibodies?; dose steps; when does she take it; weight, heat, tremor, heart, chest pain; falls, fractures; other drugs (amiodarone, lithium, biotin!); family",
       "a": "<b>TSH 7.4 with normal fT4 on day three of a pneumonia; never repeated; raised twice 'because she was still tired'.</b>",
       "k": "key",
       "min": 1,
       "why": "During and after severe illness TSH swings up. It says nothing then.",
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
       "t": "Pulse for a full minute, heart, lungs, legs; tremor; eyes, thyroid; reflexes; weight; back (vertebrae!)",
       "a": "<b>Irregularly irregular; fine tremor; thyroid not felt; 3 cm shorter than ten years ago.</b>",
       "k": "key",
       "min": 1,
       "why": "Smaller: vertebrae have quietly collapsed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TSH and free T4",
       "tier": 1,
       "tat": 10,
       "a": "<b>TSH under 0.01; fT4 high.</b>",
       "k": "key",
       "why": "Now she HAS a thyroid disease: from a tablet.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Atrial fibrillation, 118 per minute.</b>",
       "k": "key",
       "why": "Too much thyroid hormone multiplies it in older people.",
       "sec": "invest"
      },
      {
       "t": "TPO antibodies",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Positive would mean: rather a true weakness to come.",
       "sec": "invest"
      },
      {
       "t": "Bone density",
       "tier": 2,
       "tat": 20,
       "a": "<b>Osteoporosis.</b>",
       "k": "key",
       "why": "The wrist was the first warning.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What went wrong",
     "q": "TSH 7.4 with normal fT4, once, in the middle of a pneumonia. What would have been right?",
     "sec": "glance",
     "teach": "Repeat after 2–3 months, healthy, with fT4 + TPO antibodies. More than half are then normal. Never measure in acute illness without strong suspicion. Over 70: TSH up to ~7–8 is often normal for age.",
     "options": [
      {
       "t": "Let her get well, and repeat TSH, fT4 and antibodies after two to three months",
       "ok": true,
       "why": "Half of the numbers heal by themselves.",
       "ref": "Subclinical hypothyroidism chapter, glance, invest and pearls; share and age range STANDARD"
      },
      {
       "t": "Levothyroxine 50 µg at once",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "So a lifelong error began."
      },
      {
       "t": "Ultrasound and a needle into the thyroid",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Without a lump there's nothing to puncture."
      },
      {
       "t": "Iodine drops",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They can set off real disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who benefits",
     "q": "Who does benefit from treatment with raised TSH and normal fT4?",
     "sec": "manage",
     "teach": "TSH ≥ 10 twice, younger: treat, 25–50 µg. PREGNANT/child wish: early, low threshold. TSH 4.5–10: observe, yearly if TPO+. Over 65–70 with < 10: trials (TRUST): no better energy. Tiredness: look for something else.",
     "options": [
      {
       "t": "A 45-year-old with TSH 12 twice, and a woman who is pregnant",
       "ok": true,
       "why": "The number, twice, and the person together decide.",
       "ref": "Subclinical hypothyroidism chapter, glance, manage, populations and scenarios"
      },
      {
       "t": "Everyone who is tired",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "In studies the tablet made nobody livelier."
      },
      {
       "t": "Everyone with TSH over 4.5",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It'd be millions of healthy people."
      },
      {
       "t": "Those over 75 above all",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is they whom it harms most."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "Pulse 118, irregular, TSH under 0.01. What do you do with levothyroxine and the heart?",
     "sec": "pearls",
     "teach": "Never truly hypothyroid + overtreated: STOP (works on for ~1–2 weeks). Bisoprolol 1.25–2.5 mg (or propranolol). CHA₂DS₂-VASc ≥ 3 (75+, woman): anticoagulant after bleeding check. TSH after 6–8 weeks; then 3 and 12 months.",
     "options": [
      {
       "t": "Stop levothyroxine, slow the heart gently, protect her from stroke, and check TSH in six to eight weeks",
       "ok": true,
       "why": "The cause is lying in her tablet box.",
       "ref": "Subclinical hypothyroidism chapter, pearls (AF from overtreatment); stopping plan STANDARD"
      },
      {
       "t": "Carbimazole against the hyperthyroidism",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Her gland isn't overactive, it's asleep."
      },
      {
       "t": "Digoxin, and continue the tablet",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It turns up the tap and mops the floor."
      },
      {
       "t": "Nothing, the number is nicely low",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The nice number broke her wrist."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "She hesitates",
     "q": "'But I need it for my thyroid! Won't I get fat and tired?' How do you explain it?",
     "sec": "manage",
     "teach": "Simple: 'Your thyroid was only disturbed by the pneumonia. The tablet pushed it aside. We stop, look after 6–8 weeks: if it is really weak, we begin again with a small dose.' Tiredness: look: anaemia, sleep, mood, drugs, heart.",
     "options": [
      {
       "t": "'Your thyroid was only upset by the pneumonia. We'll leave the tablet out, and check. If it's really weak, you'll get a small dose again'",
       "ok": true,
       "why": "She gets a safety net, not an order.",
       "ref": "Subclinical hypothyroidism chapter, invest (repeat) and drugs; wording STANDARD"
      },
      {
       "t": "'You never needed it, that was a mistake', and out",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "True, and yet she'll secretly go on taking it."
      },
      {
       "t": "Leave it, she believes in it",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Belief doesn't protect against a stroke."
      },
      {
       "t": "Give her sugar pills and say nothing",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One doesn't heal with a lie."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tidy up",
     "multi": true,
     "q": "What else belongs to it? Select all.",
     "sec": "invest",
     "teach": "Osteoporosis after fracture: treat (alendronate 70 mg/week + calcium/D after kidney + swallow check). Fall risk: eyes, home, pressure standing. Each tablet yearly: 'Why? Still?' Whoever really needs levothyroxine: empty stomach, 30–60 min, 4 h apart from iron/calcium.",
     "options": [
      {
       "t": "Treat her bones and prevent the next fall",
       "ok": true,
       "why": "After the wrist comes the hip.",
       "ref": "Subclinical hypothyroidism chapter, pearls (overtreatment harm); osteoporosis STANDARD"
      },
      {
       "t": "Once a year ask of every tablet: 'Why? Still?'",
       "ok": true,
       "why": "This question would have found it a year ago.",
       "ref": "Subclinical hypothyroidism chapter, pearls (lifelong unnecessary drug); review STANDARD"
      },
      {
       "t": "Write into her booklet: 'Levothyroxine stopped, because…'",
       "ok": true,
       "why": "Otherwise the next one will prescribe it again.",
       "ref": "Subclinical hypothyroidism chapter; documentation STANDARD"
      },
      {
       "t": "TSH every week from now on",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It needs weeks to settle down."
      },
      {
       "t": "Take out the thyroid",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is healthy, and only asleep."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>TSH raised once: repeat after 2–3 months when healthy.</b></li><li>Treat: TSH of 10 or more twice in younger people, and pregnancy. Observe older ones.</li><li>Too much thyroid hormone: atrial fibrillation and fractures.</li><li>Write down why a tablet was stopped.</li></ul>"
  });

  add({
   "id": "the-urine-was-not-guilty-84m",
   "chapter": "asymptomatic-bacteriuria",
   "chapterTitle": "Asymptomatic bacteriuria: when to screen and treat",
   "title": "The urine was not guilty",
   "teaser": "He is confused, and the dipstick is positive. 'A urine infection, of course.' Third antibiotic course this year. But he has no fever, no burning. What he has had for five days is a new sleeping syrup, and no bowel movement.",
   "specialty": "Older people",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not Every Positive Is Guilty",
   "diagnosis": "Delirium from a drug, constipation and urine retention, with harmless bacteria in the urine",
   "patient": "Man, 84 years, 58 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "92",
    "BP": "128/74",
    "RR": "16",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Whoever stops searching at the dipstick misses the true cause. And the antibiotic gives him diarrhoea from which he can die."
   },
   "objectives": [
    {
     "t": "Know when bacteria in the urine are an illness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the true cause of confusion",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Withstand the wish for antibiotics",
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
   "intro": "<p><b>Since yesterday muddled, plucks at the blanket, sleeps by day.</b> His son says: <b>'It's the urine again, give him the strong tablets.'</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, swings during the day?; NEW drugs, also from the shop; pain, burning, fever, shivers; urine: amount, dribbling; last stool; eating, drinking; falls, head; alcohol; sight, hearing; how was he a week ago?",
       "a": "<b>Five days: syrup with diphenhydramine for sleep; no stool for five days; dribbles; no burning, no fever; fell on his behind, not on the head.</b>",
       "k": "key",
       "min": 1,
       "why": "Anticholinergic: dries mouth, bowel, bladder and mind.",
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
       "t": "Alertness, months backwards; mouth; belly, bladder; rectum; lungs, skin, feet, joints; head; pain?",
       "a": "<b>Drifts off; mouth dry; bladder up to the navel; rectum full of hard stool; no flank pain.</b>",
       "k": "key",
       "min": 1,
       "why": "A full bladder and a full bowel make many an old man confused.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bladder scan",
       "tier": 1,
       "tat": 3,
       "a": "<b>780 mL.</b>",
       "k": "key",
       "why": "This is the pain he cannot name.",
       "sec": "invest"
      },
      {
       "t": "Sodium, sugar, calcium, kidney, blood count, CRP",
       "tier": 1,
       "tat": 15,
       "a": "<b>132; 118; normal; 1.6; white cells and CRP normal.</b>",
       "k": "key",
       "why": "There is no sign of an infection.",
       "sec": "invest"
      },
      {
       "t": "Urine dipstick: SHOULD it have been done?",
       "tier": 2,
       "tat": 2,
       "a": "<b>Nitrite and white cells positive.</b>",
       "k": "key",
       "why": "Over 65 useless: up to half of the frail have bacteria without illness. With a catheter: everyone.",
       "sec": "invest"
      },
      {
       "t": "ECG, chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Silent infarct and pneumonia also make people confused.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Guilty?",
     "q": "The dipstick is positive, no fever, no burning, CRP normal. Is it a urinary infection?",
     "sec": "glance",
     "teach": "Needs SYMPTOMS: new burning, urge, flank pain, fever/shivers, blood. Confusion alone does NOT count. Cloudy/smelly: drink, no test. Bacteria without symptoms: guests.",
     "options": [
      {
       "t": "No. Bacteria without urinary complaints and without fever are guests in old age, not an illness",
       "ok": true,
       "why": "The dipstick finds them in every other room of the nursing home.",
       "ref": "Asymptomatic bacteriuria chapter, glance, invest, scenarios and pearls; share STANDARD"
      },
      {
       "t": "Yes: nitrite is positive",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It proves bacteria, not illness."
      },
      {
       "t": "Yes: he is confused",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Confusion has twenty causes."
      },
      {
       "t": "Yes: it smells",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It smells because he drinks too little."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The culprits",
     "q": "Who are the true culprits?",
     "sec": "pearls",
     "teach": "PINCH ME: Pain, INfection, Constipation, Hydration, Medication, Environment. His: M (diphenhydramine), C, bladder, H. Always also: sugar, oxygen, head (fall/blood thinner), alcohol.",
     "options": [
      {
       "t": "The sleeping syrup, which paralysed bladder and bowel, and too little to drink",
       "ok": true,
       "why": "One spoon at night, four consequences.",
       "ref": "Asymptomatic bacteriuria chapter, scenarios and pearls (look elsewhere); delirium list STANDARD"
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Age doesn't come overnight."
      },
      {
       "t": "Dementia, suddenly",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Dementia comes over years, delirium over hours."
      },
      {
       "t": "The full moon",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It isn't written in his drug box."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "What do you do tonight?",
     "sec": "manage",
     "teach": "Syrup away. Bladder: catheter once/briefly, let it off (watch pressure, urine), out in 1–3 days. Bowel: glycerine/enema, then lactulose/macrogol. Drink. Glasses, hearing aid, clock, light, son at the bedside, no ropes, let him sleep. No haloperidol as long as he's harmless.",
     "options": [
      {
       "t": "Stop the syrup, empty bladder and bowel, give him fluids, glasses, hearing aid, light and his son at the bedside",
       "ok": true,
       "why": "Within an hour he knows his son's name.",
       "ref": "Asymptomatic bacteriuria chapter, manage; delirium care STANDARD"
      },
      {
       "t": "Ceftriaxone and see",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Urine clean, man still confused."
      },
      {
       "t": "Haloperidol 5 mg, so that he's quiet",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Then he's quiet, stiff, and still full."
      },
      {
       "t": "Lorazepam for the night",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It deepens the confusion."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The son",
     "q": "'Last time the antibiotic helped!' What do you say to the son?",
     "sec": "manage",
     "teach": "Take seriously; 'Last time he also got a drip and bowels…'. Risk: C. difficile, resistance, tendons, confusion from quinolones. Offer: 'We look at him every 4 hours; with fever, shivers, pain we start at once.'",
     "options": [
      {
       "t": "'I understand. This time we've found the cause: the syrup and a full bladder. We'll look at him every four hours. If fever or pain comes, he gets it at once'",
       "ok": true,
       "why": "A plan calms better than a no.",
       "ref": "Asymptomatic bacteriuria chapter, manage (educate families); wording STANDARD"
      },
      {
       "t": "'All right, then a small dose'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A small dose breeds large resistance."
      },
      {
       "t": "'I'm the doctor here'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He'd buy it at the shop this evening."
      },
      {
       "t": "'Then sign here that you refuse'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He hasn't refused anything."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who then",
     "multi": true,
     "q": "In whom do you look for bacteria without complaints, and treat them? Select all.",
     "sec": "glance",
     "teach": "ONLY: PREGNANT (culture at the first visit; 5–7 days; control culture) and before urological operations with bleeding mucosa (TURP, stone): one dose/short. NOT: catheter, diabetes, old, paraplegia, before hip operation, small children healthy.",
     "options": [
      {
       "t": "In pregnant women: it can turn into a kidney infection and early labour",
       "ok": true,
       "why": "This is where the culture belongs.",
       "ref": "Asymptomatic bacteriuria chapter, glance, populations and scenarios; risks STANDARD"
      },
      {
       "t": "Before a prostate operation through the urethra",
       "ok": true,
       "why": "The knife opens the way into the blood for them.",
       "ref": "Asymptomatic bacteriuria chapter, glance and scenarios"
      },
      {
       "t": "In everyone with a catheter once a month",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "After four weeks all of them have bacteria."
      },
      {
       "t": "In every person with diabetes",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Treating them has shown no benefit."
      },
      {
       "t": "Before every hip operation",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It doesn't protect the joint."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Bacteria without complaints are not an illness. No dipstick in confused old people without fever or urinary signs.</b></li><li>Confused: drugs, bladder, bowel, fluid, pain, sugar, oxygen.</li><li>Treat only in pregnancy and before mucosal urology.</li><li>Instead of an antibiotic: a plan with fixed checks.</li></ul>"
  });

  add({
   "id": "three-children-with-thick-fingers-9f",
   "chapter": "kashin-beck-disease",
   "chapterTitle": "Kashin–Beck disease (endemic osteoarthropathy)",
   "title": "Three children with thick fingers",
   "teaser": "From one high valley, from one class. 'Rheumatism in the child,' and since then prednisolone. She's 9, and can't close her fist. Two neighbours' children look the same. A family that eats one thing all winter: barley from the chest under the stairs.",
   "specialty": "Paediatrics / Public health",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Valley, Not a Child",
   "diagnosis": "Kashin–Beck disease",
   "patient": "Girl, 9 years, 22 kg",
   "setting": "District hospital, high valley",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "88",
    "RR": "20",
    "SpO2": "93%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her growth plates are dying quietly. What's lost now stays short and crooked for life. But the next child can be protected."
   },
   "objectives": [
    {
     "t": "Recognise a pattern instead of a single case",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop what harms",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat a valley, not only a girl",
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
   "intro": "<p>For two years <b>knees and elbows stiff in the morning, fingers thick at the joints, tires on the way to school</b>. <b>On prednisolone for three months, no better, a round face.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when; stiff how long; fever, rash, eyes; WHO ELSE: brothers, sisters, class; food: what staple, how stored, smell; salt: iodised?, where is it kept; water; growth; mother's thyroid; prednisolone: how much, how long",
       "a": "<b>Three in the class, two adults with waddling gait; barley and roasted flour, often damp; coarse salt from traders; prednisolone 20 mg for three months.</b>",
       "k": "key",
       "min": 1,
       "why": "Several people, one valley, one food: think beyond the joints.",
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
       "t": "Height against the curve; fingers (first joints), fist; elbows, knees, ankles; walk; thyroid; eyes, skin; moon face, pressure",
       "a": "<b>Height under the 3rd line; finger joints thick, but NOT hot; elbows don't stretch (−20°); small goitre.</b>",
       "k": "key",
       "min": 1,
       "why": "Bony, not swollen with fluid: no inflammation.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CRP, ESR, blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Juvenile arthritis with thirty bad joints rarely stays silent.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the hands",
       "tier": 1,
       "tat": 10,
       "a": "<b>Growth plates ragged and hard at the edge, bone ends crumbled.</b>",
       "k": "key",
       "why": "The picture makes the diagnosis.",
       "sec": "invest"
      },
      {
       "t": "TSH, fT4; urine iodine",
       "tier": 1,
       "tat": 15,
       "a": "<b>TSH 9.8, fT4 low-normal; iodine low.</b>",
       "k": "key",
       "why": "Iodine lack was an important partner in Tibet.",
       "sec": "invest"
      },
      {
       "t": "Selenium, if a laboratory is available",
       "tier": 3,
       "tat": 20,
       "a": "<b>Low (sent away).</b>",
       "k": "key",
       "why": "Don't wait for it before acting.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rheumatism?",
     "q": "What speaks against juvenile arthritis?",
     "sec": "ddx",
     "teach": "JIA: warm, soft swelling, often CRP up, erosions late. Kashin–Beck: hard thick finger joints, CRP normal, ragged growth plate, several from one high valley, short. Also rule out: rickets (wide soft wrist, ALP), storage disease, fluorosis.",
     "options": [
      {
       "t": "Cool hard joints, normal CRP, ragged growth plates, and three children from one valley",
       "ok": true,
       "why": "One child has a disease, three have a cause.",
       "ref": "Kashin–Beck chapter, glance, presentation, ddx, invest and pearls"
      },
      {
       "t": "Nothing: stiff in the morning is rheumatism",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Damaged cartilage is stiff in the morning too."
      },
      {
       "t": "She is a girl",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Boys and girls both fall ill."
      },
      {
       "t": "That she is short",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Children with arthritis can also stay short."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prednisolone",
     "q": "She has taken 20 mg a day for three months. What do you do with it?",
     "sec": "pearls",
     "teach": "No benefit. Don't stop suddenly after > 3–4 weeks: adrenal asleep: taper e.g. 20→15→10→5 weekly, then slower; sick-day rule: fever: double/hydrocortisone. Explain to mother. It also stops growth!",
     "options": [
      {
       "t": "Taper it off over some weeks, for it doesn't help here, slows growth, and her own cortisol is asleep",
       "ok": true,
       "why": "Not another day longer than needed, but no fall from the roof either.",
       "ref": "Kashin–Beck chapter, pearls; tapering STANDARD"
      },
      {
       "t": "Stop it today",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "After three months this can throw her into a crisis."
      },
      {
       "t": "Double it",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A rounder face, the same fingers."
      },
      {
       "t": "Continue for years",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her bones are already ill enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat her",
     "q": "What helps the girl herself?",
     "sec": "manage",
     "teach": "Iodised salt + selenium as per programme (never high dose: hair, nails fall out). TSH 9.8 + low iodine: iodine, look again in 6–8 weeks, levothyroxine if it stays. Varied food: eggs, meat, milk, pulses, rice. Paracetamol 15 mg/kg = 330 mg. Physio daily, warmth. School closer/bench. Bent joints as an adult: surgeon.",
     "options": [
      {
       "t": "Iodised salt, selenium through the programme, varied food, daily movement exercises, and paracetamol when in pain",
       "ok": true,
       "why": "What is lost stays. What is still growing can be saved.",
       "ref": "Kashin–Beck chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Selenium, five times the amount, to be quick",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Too much makes hair and nails fall out."
      },
      {
       "t": "Methotrexate",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "There's no inflammation to put out."
      },
      {
       "t": "Plaster on all joints for half a year",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "They would become completely stiff."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The valley",
     "q": "What do you do for the other children?",
     "sec": "scenarios",
     "teach": "Report to district health officer. Examine the school (hands!). Test salt with the drop kit in every house. Barley: dry, off the floor, throw mouldy away. Mix rice/wheat from outside. Selenium/iodine in the school programme. Not contagious!",
     "options": [
      {
       "t": "Report it, look at the hands of the whole school, test the salt in the houses, and get the grain dry",
       "ok": true,
       "why": "The most effective treatment takes place in the store room.",
       "ref": "Kashin–Beck chapter, glance, manage, populations and pearls; steps STANDARD"
      },
      {
       "t": "Keep them apart, it could be contagious",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It isn't, and they'd be outcasts."
      },
      {
       "t": "Each family should come by itself if something hurts",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "By then the growth plates have closed."
      },
      {
       "t": "Move the village",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "So big a hammer isn't needed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Salt",
     "multi": true,
     "q": "What do you show each household? Select all.",
     "sec": "pearls",
     "teach": "Iodine evaporates: closed box, away from fire and light, add at the END of cooking. Test drop turns blue. Grain: dry in the sun, on slats, sorted, no musty taste. Colour on the plate: egg, pulses, greens, dried fish/meat. Clean water. Goitre/pregnant: check.",
     "options": [
      {
       "t": "Buy iodised salt, keep it closed, and add it at the end of cooking",
       "ok": true,
       "why": "The coarse trader's salt has none.",
       "ref": "Kashin–Beck chapter, pearls (check iodised salt); kitchen advice STANDARD"
      },
      {
       "t": "Store grain dry and off the ground, throw away what is mouldy",
       "ok": true,
       "why": "Mould probably eats into the cartilage as well.",
       "ref": "Kashin–Beck chapter, glance, manage and scenarios; storage STANDARD"
      },
      {
       "t": "Something besides barley every day: egg, pulses, milk, greens",
       "ok": true,
       "why": "The poorest plate is the one with only one colour.",
       "ref": "Kashin–Beck chapter, glance and manage; foods STANDARD"
      },
      {
       "t": "Drink iodine tincture",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It's poisonous, and burns the throat."
      },
      {
       "t": "Wash mouldy barley and eat it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The poison isn't washed out."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Several children of one valley with thick, cool finger joints and normal CRP: X-ray the hands.</b></li><li>No steroid. If already taken for months: taper off.</li><li>Iodised salt, selenium by programme, dry grain, varied food, exercises.</li><li>Report it: the valley is the patient.</li></ul>"
  });

  add({
   "id": "every-winter-under-the-new-quilt-49f",
   "chapter": "hypersensitivity-pneumonitis",
   "chapterTitle": "Hypersensitivity pneumonitis (extrinsic allergic alveolitis)",
   "title": "Every winter under the new quilt",
   "teaser": "Four 'pneumonias' in two winters. Each time she got better in hospital, each time ill again after five nights at home. The antibiotic hadn't healed her. The hospital bed had.",
   "specialty": "Chest medicine",
   "hue": 204,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What Is in Your Quilt?",
   "diagnosis": "Hypersensitivity pneumonitis from feathers",
   "patient": "Woman, 49 years, 56 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "SpO2": "88%",
    "RR": "28",
    "Temp": "38.2 °C",
    "Pulse": "108"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "As long as it's only inflammation, it heals. Every further winter turns part of the lung into scar."
   },
   "objectives": [
    {
     "t": "Ask for what she breathes in",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read a pattern instead of single episodes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove the cause, only then the drug",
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
   "intro": "<p><b>Cough, chills, breathless, in the morning worst.</b> <b>Tired and 5 kilos lighter</b>. Never smoked.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time pattern: better away from home?, hours after what?; BED: feathers?; birds, chickens, pigeons on the roof; hay, mouldy grain, wood; humidifier, damp wall; work; drugs (nitrofurantoin, amiodarone, methotrexate); joints, dry eyes; TB; smoking",
       "a": "<b>Quilt and pillows of goose feathers, a present two years ago; good at her sister's and in hospital; no other birds; no drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "Nobody asks about the quilt. It's the most common question forgotten.",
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
       "t": "Breathing, fingers (clubbing), lungs: fine crackles, squeaks; heart; joints, skin; walk 6 minutes with the probe",
       "a": "<b>Fine crackles on both sides, short squeaks when breathing in; no clubbing; on walking 81%.</b>",
       "k": "key",
       "min": 1,
       "why": "Squeak: small airways are involved. No clubbing: probably not much scar yet.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hazy on both sides, comes and goes.</b>",
       "k": "key",
       "why": "Pneumonia rarely changes sides four times.",
       "sec": "invest"
      },
      {
       "t": "High-resolution CT, breathing in AND out",
       "tier": 2,
       "tat": 30,
       "a": "<b>Hazy small dots, light and dark areas like a mosaic; no scarring.</b>",
       "k": "key",
       "why": "Typical, and still reversible.",
       "sec": "invest"
      },
      {
       "t": "Sputum: TB, culture",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It must be excluded before every steroid.",
       "sec": "invest"
      },
      {
       "t": "Lung washing",
       "tier": 2,
       "tat": 40,
       "a": "<b>58% lymphocytes, no germs.</b>",
       "k": "key",
       "why": "Over 30% fits well; healthy: under 15%.",
       "sec": "invest"
      },
      {
       "t": "Lung function",
       "tier": 2,
       "tat": 20,
       "a": "<b>FVC 61%, gas exchange 44%.</b>",
       "k": "key",
       "why": "The starting point for every later comparison.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four times pneumonia",
     "q": "What speaks against the fifth 'pneumonia'?",
     "sec": "presentation",
     "teach": "Pattern: returns at home, better elsewhere; both sides, changing; hours after exposure: chills, cough. 4 × in 2 years = wrong diagnosis until disproved. DDx: TB, sarcoid, drug, eosinophils, rheumatic, IPF.",
     "options": [
      {
       "t": "That each time she got well away from home, and fell ill again in her own bed",
       "ok": true,
       "why": "The address is the diagnosis.",
       "ref": "Hypersensitivity pneumonitis chapter, glance, presentation, ddx and invest"
      },
      {
       "t": "Nothing: cough and fever are pneumonia",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Four times the same thing, and four times returned."
      },
      {
       "t": "She has weak defences",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then she'd get ill at her sister's, too."
      },
      {
       "t": "She smokes secretly",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Smoking doesn't explain the calendar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First treatment",
     "q": "88%. What is the most important treatment?",
     "sec": "manage",
     "teach": "AWAY from the cause, COMPLETELY: quilt, pillows, down jacket out of the house; wash the room damp; not back before it's done. Oxygen now to 92–96%. No improvement despite removal: search for another cause (mould).",
     "options": [
      {
       "t": "Oxygen now, and get feather quilt, pillows and down jacket out of the house completely before she goes home",
       "ok": true,
       "why": "Without this step every drug is only a pause.",
       "ref": "Hypersensitivity pneumonitis chapter, glance, manage and pearls"
      },
      {
       "t": "Ceftriaxone, fifth course",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It doesn't kill feathers."
      },
      {
       "t": "A mask at night",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She'd be wearing it in the middle of the cloud."
      },
      {
       "t": "Beat the quilt out in the sun",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "So she'd breathe in a whole winter's worth at once."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid",
     "q": "Does she also need prednisolone?",
     "sec": "drugs",
     "teach": "Severe/hypoxic, no scarring: 0.5 mg/kg = 28 → 30 mg/day, 4–6 weeks, taper over ~3 months. First TB excluded, strongyloides/hepatitis B considered. PJP protection if ≥ 20 mg > 4 weeks. Bone, sugar. Speeds up, doesn't replace removal.",
     "options": [
      {
       "t": "Yes, about 30 mg a day, tapered over some months: it speeds up her recovery, but only together with a feather-free room",
       "ok": true,
       "why": "TB has been excluded first.",
       "ref": "Hypersensitivity pneumonitis chapter, manage, drugs and pearls; duration and prophylaxis STANDARD"
      },
      {
       "t": "Yes, then she may keep the quilt",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The scar would grow under the steroid."
      },
      {
       "t": "280 mg per day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: sugar, mind and infections would explode."
      },
      {
       "t": "Never, steroids are poison",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "At 88% it helps her to breathe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another one",
     "q": "A man of 66 has kept pigeons for 30 years: breathless, clubbed fingers, on CT scars. He says: 'Without the birds I'd die.' What do you say?",
     "sec": "scenarios",
     "teach": "Fibrotic form: damage remains, removal slows. Mask/visits don't suffice. Look for a way: someone takes them, he gets photos/dog. Mycophenolate/azathioprine; nintedanib if it progresses; oxygen, rehab, vaccines; transplant. Differs from IPF: ask birds!",
     "options": [
      {
       "t": "'With them you'll lose your breath sooner. Let us look for someone who'll look after them well.' And treat the scarring as well",
       "ok": true,
       "why": "Whoever takes away his birds must give him something.",
       "ref": "Hypersensitivity pneumonitis chapter, manage, scenarios and pearls; wording STANDARD"
      },
      {
       "t": "'A mask is enough'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For a lung as sensitive as this it isn't."
      },
      {
       "t": "'At 66 it doesn't matter'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For him each floor matters."
      },
      {
       "t": "High-dose prednisolone for life",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It doesn't dissolve scars."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Follow-up",
     "multi": true,
     "q": "How do you accompany her? Select all.",
     "sec": "invest",
     "teach": "Look at 4–6 weeks, 3, 6, 12 months: symptoms, SpO₂ walking, FVC/DLCO. Not better: visit the HOME (damp wall, attic pigeons). Hotels: ask for cotton/synthetic. Vaccines: flu, pneumococcus, COVID. Family: watch.",
     "options": [
      {
       "t": "Measure lung function and walking oxygen after three months: is it healing, or is a scar forming?",
       "ok": true,
       "why": "Feeling better isn't enough of a measure.",
       "ref": "Hypersensitivity pneumonitis chapter, invest and manage; intervals STANDARD"
      },
      {
       "t": "If it doesn't get better: visit the house: mould, damp wall, pigeons in the attic",
       "ok": true,
       "why": "The second cause often lives upstairs.",
       "ref": "Hypersensitivity pneumonitis chapter, glance, manage and scenarios (no antigen found)"
      },
      {
       "t": "Vaccinate, and ask for a bed without feathers when travelling",
       "ok": true,
       "why": "One night in the wrong bed can be enough.",
       "ref": "Hypersensitivity pneumonitis chapter, manage; travel advice STANDARD"
      },
      {
       "t": "Try the old quilt again in a year",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A sensitised lung does not forget."
      },
      {
       "t": "No more checks, she's well",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A quiet scar does not always cough."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'Pneumonia' again and again, better away from home: ask what she breathes in.</b></li><li>Feathers, birds, mould, hay. Ask about the bed!</li><li>Removing the cause is the treatment; prednisolone only speeds it up.</li><li>Check lung function after three months.</li></ul>"
  });

  add({
   "id": "the-box-with-the-little-animals-61f",
   "chapter": "delusional-infestation",
   "chapterTitle": "Delusional infestation (delusional parasitosis)",
   "title": "The matchbox",
   "teaser": "She puts it on your desk: 'Here they are.' Fluff, crumbs of skin, a thread. Seven doctors have laughed or prescribed something for scabies. She washes with kerosene now. The first one who looks into the box seriously can help her.",
   "specialty": "Psychiatry / Skin",
   "hue": 26,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look into the Box",
   "diagnosis": "Delusional infestation, with low vitamin B12",
   "patient": "Woman, 61 years, 54 kg",
   "setting": "Regional hospital skin clinic",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "84",
    "BP": "134/80"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her suffering is real, only the animal isn't. If you say so on the first day, you'll never see her again. And the next step was kerosene and a match."
   },
   "objectives": [
    {
     "t": "Look properly first: there could be real ones",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Win trust without lying",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find what lies behind",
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
   "intro": "<p>For eight months <b>she has felt crawling and biting under her skin</b>. She has <b>burned mattresses, and shaved her cat</b>. No longer lets her grandchild in.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Let her tell; since when, what began it; what does she see, feel; what has she done against it (poisons, knives, fire!); others in the house who itch or believe it too; drugs: pramipexole, levodopa, amphetamines, methylphenidate, alcohol, steroid; memory; mood, SUICIDE; feet numb; diet, stomach operation",
       "a": "<b>After scabies in the family, which healed; no drugs; vegetarian, omeprazole for years; feet tingle; 'sometimes I don't want to go on', no plan.</b>",
       "k": "key",
       "min": 1,
       "why": "It often begins with a real animal. And B12 lack makes skin tingle.",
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
       "t": "The WHOLE skin with a lens: finger webs, wrists, seams of clothes, hair; pattern of wounds; burns; feeling in the feet; memory",
       "a": "<b>Scratched only where her hands reach, middle of the back free; no burrows, no nits; kerosene burns on the shins; vibration in the feet weak.</b>",
       "k": "key",
       "min": 1,
       "why": "A free middle of the back: hands did it, not animals.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Her box under the microscope, together with her",
       "tier": 1,
       "tat": 10,
       "a": "<b>Skin, cotton, sand.</b>",
       "k": "key",
       "why": "Look together. Taking it seriously costs three minutes.",
       "sec": "invest"
      },
      {
       "t": "Skin scrape, and look for bed bugs at home",
       "tier": 1,
       "tat": 10,
       "a": "<b>Nothing.</b>",
       "k": "key",
       "why": "Real ones do occur. Don't skip it.",
       "sec": "invest"
      },
      {
       "t": "Blood count, B12, TSH, sugar, kidney, liver, iron; HIV, syphilis",
       "tier": 1,
       "tat": 15,
       "a": "<b>MCV 112; B12 104 pg/mL; ferritin normal; the rest normal.</b>",
       "k": "key",
       "why": "One more thing one can treat.",
       "sec": "invest"
      },
      {
       "t": "Urine drug test; memory test",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative; 27/30.</b>",
       "k": "key",
       "why": "Amphetamines and dementia are two frequent causes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The box",
     "q": "She holds out the box to you. What do you do?",
     "sec": "pearls",
     "teach": "Take it, look, microscope. Honest: 'In this sample I see skin and thread, no animals. I see how much you suffer.' Not agree, not mock, not argue. Same doctor, short, fixed appointments.",
     "options": [
      {
       "t": "Take it, look at it with her under the microscope, and say honestly what you see and that you see her suffering",
       "ok": true,
       "why": "It's the first time someone has looked.",
       "ref": "Delusional infestation chapter, glance, manage, scenarios and pearls; wording STANDARD"
      },
      {
       "t": "Laugh kindly and give it back",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "You would be the eighth who laughed."
      },
      {
       "t": "'Yes, I can see them too'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A lie which locks her in for good."
      },
      {
       "t": "'You're mentally ill, here's a referral'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "True perhaps, and she is gone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Really none?",
     "q": "What must be excluded before you call it a delusion?",
     "sec": "ddx",
     "teach": "Real: scabies (webs, night, family), lice, bed bugs, bird mites. Body: B12, thyroid, kidney/liver itch, iron, sugar, lymphoma, HIV. Drugs: stimulants, dopamine drugs, alcohol withdrawal. Brain: dementia, stroke. Mind: depression, schizophrenia.",
     "options": [
      {
       "t": "Real parasites, drugs such as amphetamine or Parkinson tablets, B12 lack, thyroid, and dementia",
       "ok": true,
       "why": "Whoever skips this makes the same mistake as she does.",
       "ref": "Delusional infestation chapter, glance, ddx, invest and pearls"
      },
      {
       "t": "Nothing, one can see it at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Scabies has made fools of many."
      },
      {
       "t": "Only scabies",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She would keep her B12 lack."
      },
      {
       "t": "Whole-body CT",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It doesn't answer any of the questions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablet",
     "q": "How do you get her to accept risperidone, without deceiving her?",
     "sec": "manage",
     "teach": "Honest: 'This drug calms the nerves which make the crawling. It's also used in mental illnesses, that's in the leaflet. In many the biting stops in weeks.' Risperidone 0.5 mg at night, slowly to 1–2(–3). ECG, weight, sugar. Not secretly into food!",
     "options": [
      {
       "t": "'It calms the nerves that send the crawling. It is also used for mental illness, you'll read that in the leaflet. Shall we try it for six weeks?' Begin with 0.5 mg",
       "ok": true,
       "why": "Truth with a bridge over it.",
       "ref": "Delusional infestation chapter, manage, drugs and populations; dose and wording STANDARD"
      },
      {
       "t": "Mix it secretly into her tea",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's a breach of trust, and not allowed."
      },
      {
       "t": "'This is a poison against the animals'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The lie comes out with the leaflet."
      },
      {
       "t": "Risperidone 10 mg, so that it works quickly",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She'd be stiff and would fall."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One more cream?",
     "q": "She asks for permethrin once more, 'to be on the safe side'. What do you do?",
     "sec": "pearls",
     "teach": "No: each cure 'proves' the animals. Skin: burns/wounds clean, zinc/vaseline, short nails, menthol, gloves at night. Kerosene STOP: burns, fire! B12 1 mg IM, look for the cause: diet, omeprazole.",
     "options": [
      {
       "t": "No: explain that it burns her skin and has not helped. Instead treat the wounds, itch and B12 lack, and no more kerosene",
       "ok": true,
       "why": "Each further cure would be a proof for her.",
       "ref": "Delusional infestation chapter, glance, manage and pearls; skin and B12 care STANDARD"
      },
      {
       "t": "Yes, it calms her",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "For three days. Then they're back, 'resistant'."
      },
      {
       "t": "Ivermectin every week",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Poison against something that isn't there."
      },
      {
       "t": "Kerosene is all right if she likes it",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "One spark is enough to burn her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Beyond the skin",
     "multi": true,
     "q": "What else belongs to it? Select all.",
     "sec": "scenarios",
     "teach": "Suicide: ask each time, safety plan. Someone else also believes it: take care of both, treat HER first. Grandchild: safe? (creams, poisons). Working drug: at least 1 year after the symptoms have gone, then taper slowly. Psychiatrist + skin doctor in ONE room.",
     "options": [
      {
       "t": "Ask each time whether she still wants to live, and agree what she does if it gets bad",
       "ok": true,
       "why": "'I don't want to go on' is no figure of speech.",
       "ref": "Delusional infestation chapter, complications; suicide care STANDARD"
      },
      {
       "t": "Ask whether her husband believes it too, and whether the grandchild has been treated with something",
       "ok": true,
       "why": "Such a belief can infect, although the animal can't.",
       "ref": "Delusional infestation chapter, scenarios (shared belief); child check STANDARD"
      },
      {
       "t": "Skin doctor and psychiatrist see her together, always the same ones",
       "ok": true,
       "why": "She goes to the skin clinic, not to psychiatry.",
       "ref": "Delusional infestation chapter, manage; joint clinic STANDARD"
      },
      {
       "t": "Tell her family she's crazy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then she has nobody left."
      },
      {
       "t": "Discharge her, since no animals were found",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "This is where the work begins."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Take the box, look at it properly, and say honestly what you see.</b></li><li>First exclude: real parasites, stimulants, Parkinson drugs, B12, thyroid, dementia.</li><li>No repeated cures against scabies. Small dose of risperidone, explained openly.</li><li>Ask about suicide, fire and the child.</li></ul>"
  });
})();
