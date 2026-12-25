/* Clinical Quest cases, set 567 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-foot-that-falls-asleep-for-weeks-25m",
   "chapter": "hnpp",
   "chapterTitle": "Hereditary neuropathy with liability to pressure palsies (HNPP)",
   "title": "The foot that falls asleep for weeks",
   "teaser": "He sat cross-legged through a three-hour ceremony, like two hundred other people. The others stood up and rubbed their feet. His has been slapping on the floor for nine days. 'It'll come back,' he says calmly. 'It always does.' Always?",
   "specialty": "Nerves",
   "hue": 196,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hears the Word 'Always'",
   "diagnosis": "Hereditary neuropathy with liability to pressure palsies (HNPP)",
   "patient": "Man, 25 years, 66 kg",
   "setting": "Neurology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "70",
    "BP": "116/72",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Everyone's leg falls asleep. It wakes up within minutes. If it takes weeks, and if it keeps hitting another nerve, the pressure isn't the illness. The insulation is. And that's in the family."
   },
   "objectives": [
    {
     "t": "Recognise a pattern across years and limbs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use the nerve test on healthy nerves as well",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect: pillows, posture, and two forbidden things",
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
   "intro": "<p><b>Right foot hangs since sitting cross-legged nine days ago, no pain.</b> <b>Earlier: a dead hand for five weeks after sleeping on his arm, little finger numb for a month.</b> Healthy otherwise.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How did it begin, how long under pressure?; PAIN (none!); back pain, bladder; EARLIER: hand, elbow, foot, shoulder: how often, how long, back completely?; FAMILY: hanging feet, 'weak hands', operations for wrists; alcohol, sugar, thin suddenly; medicines; work, sitting, sleeping; operations planned?",
       "a": "<b>Fourth time since 17, always back within weeks; father wore a hand splint, twice operated on the wrist without use; brother healthy; no back pain.</b>",
       "k": "key",
       "min": 1,
       "why": "Four nerves in eight years, and a father with 'bad wrists'. The family tree is the test.",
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
       "t": "Lift the foot, lift the big toe, turn OUT and turn IN (spared = below the knee, lost = back!); feeling; reflexes all over; other nerves: hands, elbows; arches of the feet; thick nerves (LEPROSY); pale patches; walk",
       "a": "<b>Lifting 2 of 5, turning out weak, turning IN strong; numb on the back of the foot; ankle reflexes weak on both sides; high arches; no patches, no thick nerves.</b>",
       "k": "key",
       "min": 1,
       "why": "Turning in is strong: the nerve at the knee, not the back. Weak reflexes on BOTH sides: more nerves are ill than he notices.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Nerve test, all four limbs",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Block at the right knee; ALSO slow at both elbows and both wrists, where he feels nothing.</b>",
       "k": "key",
       "why": "Healthy-feeling nerves that are slow: that's the signature. So test them too.",
       "sec": "invest"
      },
      {
       "t": "Gene test PMP22",
       "tier": 3,
       "tat": 30240,
       "a": "<b>One copy is missing (laboratory abroad).</b>",
       "k": "key",
       "why": "Too little of a building block for the insulation. About 8 in 10 have exactly this gap.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, B12, thyroid",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "These also make nerves sensitive, and can be treated.",
       "sec": "invest"
      },
      {
       "t": "Skin smear for leprosy",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Negative; no patches, no loss of feeling in the skin.</b>",
       "k": "key",
       "why": "In our region that question always belongs to a hanging foot.",
       "sec": "invest"
      },
      {
       "t": "MRI of the back",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Turning in is strong and there's no pain. The place is the knee.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Knee or back?",
     "q": "The foot hangs. How do you decide in half a minute whether it's the nerve at the knee or a disc in the back?",
     "sec": "presentation",
     "teach": "NERVE at the KNEE: lifting + turning OUT weak, turning IN STRONG, no back pain, numb back of the foot. ROOT L5: turning IN ALSO weak, hip sideways weak, pain from the BACK down. BOTH feet, bladder, saddle numb: spinal cord, NOW. SUDDEN + arm/face: brain. PATCH + thick nerve: leprosy.",
     "options": [
      {
       "t": "Turning the foot inwards: it's strong, so it's the nerve at the knee",
       "ok": true,
       "why": "One movement saves an MRI.",
       "ref": "HNPP chapter, glance (peroneal nerve), presentation; L5 comparison STANDARD"
      },
      {
       "t": "By the reflex at the knee",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That reflex is spared in both, so it decides nothing."
      },
      {
       "t": "Only by MRI",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Your hands can do it faster."
      },
      {
       "t": "It makes no difference",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "At the back an operation could be urgent."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'It always comes back'",
     "q": "Fourth nerve since he was 17, father the same, the nerve test slow in places that feel healthy. What is it?",
     "sec": "glance",
     "teach": "HNPP: one copy of PMP22 MISSING: insulation thin, SAUSAGE-like. PAINLESS, after little pressure, weeks to months, usually returns WHOLE. HALF of the children inherit it. TWICE too much of the same gene = Charcot-Marie-Tooth. DIFFERENT: shoulder with terrible pain; both sides rising (Guillain-Barré); leprosy.",
     "options": [
      {
       "t": "An inherited sensitivity of the nerves to pressure",
       "ok": true,
       "why": "The key word was 'always'.",
       "ref": "HNPP chapter, glance, subtitle (PMP22 deletion), pearls (repeated decompressions)"
      },
      {
       "t": "Bad luck four times",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Bad luck doesn't run in the family."
      },
      {
       "t": "Multiple sclerosis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It hits the brain and cord, not the nerve at the knee."
      },
      {
       "t": "He isn't trying",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The nerve test can't pretend."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now the foot",
     "q": "The orthopaedic surgeon offers to free the nerve at the knee. What do you do?",
     "sec": "manage",
     "teach": "SPLINT against the hanging foot from today: he won't fall, ankle stays soft. NO pressure on the knee. EXERCISES daily. WAIT: most come back in days to 3 months. OPERATION rarely helps and the wound itself presses. CORTISONE: no effect. Only a lump/cyst at the nerve: ultrasound. No recovery after 3–6 months: test again.",
     "options": [
      {
       "t": "Splint, exercises, no pressure, wait. Not an operation",
       "ok": true,
       "why": "The father had two of those, for nothing.",
       "ref": "HNPP chapter, manage (orthoses), subtitle (decompression rarely indicated)"
      },
      {
       "t": "Operate this week",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A knife on a nerve that can't bear pressure."
      },
      {
       "t": "Prednisolone 60 mg for a month",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Nothing here is inflamed, so it only does harm."
      },
      {
       "t": "Bed rest until it's back",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then the calf shortens and new nerves are pressed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "multi": true,
     "q": "What should he do differently from now on, and what must others know? Select all that apply.",
     "sec": "populations",
     "teach": "AVOID: crossed legs, squatting for long, elbows on tables, arm under the head, heavy rucksack straps. MOVE every 15–20 minutes. CUSHIONS at elbow and knee; wrist splints at night. ANAESTHESIA: say so BEFORE, pad everything. NEVER VINCRISTINE. LOSING weight fast: less padding. CARD in the wallet. JOB: no kneeling for hours.",
     "options": [
      {
       "t": "Don't sit with crossed legs for long, change position every quarter of an hour, a stool at ceremonies",
       "ok": true,
       "why": "The monastery will understand if you write it down.",
       "ref": "HNPP chapter, subtitle (prevention), bt note (cross-legged sitting)"
      },
      {
       "t": "Tell every anaesthetist beforehand: pad knees, elbows and wrists",
       "ok": true,
       "why": "Four hours on a hard table can cost three nerves.",
       "ref": "HNPP chapter, populations (surgery/anaesthesia), pearls"
      },
      {
       "t": "Vincristine is on his list of forbidden drugs",
       "ok": true,
       "why": "In people like him it can paralyse all four limbs.",
       "ref": "HNPP chapter, subtitle, scenarios (vincristine), pearls"
      },
      {
       "t": "Never do sport again",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Moving is good. Only pressure and long stillness harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The brother",
     "q": "His brother, 21, healthy, wants to join the army and asks whether he should be tested. What do you say?",
     "sec": "followup",
     "teach": "RISK 50:50. CARRIERS often have NOTHING for years. TEST: his free decision, explain first: use (rucksack, sleeping on the ground, operations), harm (worry, job, insurance). A NERVE TEST can already show it. CHILDREN without signs: wait until they can decide. NOT dangerous to life.",
     "options": [
      {
       "t": "'Your chance is one in two. The test helps because of the rucksack and the ground, but it's your decision, and you may take time'",
       "ok": true,
       "why": "Explain, don't push. The knowledge belongs to him.",
       "ref": "HNPP chapter, subtitle (50% risk, test relatives), followup (genetic counselling)"
      },
      {
       "t": "'You're healthy, so you don't have it'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Many have it and don't notice for years."
      },
      {
       "t": "'You must be tested, otherwise I'll tell the army'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's his body and his secret."
      },
      {
       "t": "'You'll be in a wheelchair at 40'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most of them walk for life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hears the word 'always'.</b></li><li>Painless palsies after little pressure, again and again, another nerve each time: it's in the family.</li><li>Foot hangs, turning in is strong: the nerve at the knee, not the back.</li><li>Test healthy nerves too: they're slow as well.</li><li>Splint instead of knife. Pad everything during operations. Never vincristine.</li></ul>"
  });

  add({
   "id": "blood-as-thick-as-honey-55m",
   "chapter": "erythrocytosis-approach",
   "chapterTitle": "Erythrocytosis (raised haemoglobin/haematocrit): approach",
   "title": "Blood as thick as honey",
   "teaser": "'That comes from the altitude,' everyone says. He's a yak herder's son from Laya, after all. But he's been living in Phuentsholing for thirty years, at 300 metres. His haemoglobin is 19.4. Somewhere in his body something is giving an order that nobody has asked for.",
   "specialty": "Blood",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Finds Who Gave the Order",
   "diagnosis": "Too many red cells from a kidney tumour that makes erythropoietin",
   "patient": "Man, 55 years, 76 kg",
   "setting": "Medical outpatient, Phuentsholing Hospital",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "84",
    "BP": "156/94",
    "SpO2": "98%",
    "RR": "15"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The marrow makes red cells on command. The command is called erythropoietin and comes from the kidney. So two questions: does the marrow obey or act on its own? And if it obeys: is there a lack of oxygen, or is somebody lying?"
   },
   "objectives": [
    {
     "t": "Separate false from real thick blood",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask marrow, oxygen and hormone in the right order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not bleed every patient, and not overlook a tumour",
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
   "intro": "<p><b>Headache, red face, haemoglobin 19.4 for the third time.</b> <b>4 kg lighter, sweats at night.</b> Never smoked, lives at 300 m for thirty years.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HOW HIGH does he live, since when?; SMOKING, smoky kitchen, car park; snoring, tired by day; water tablets, vomiting, little water (falsely thick); TESTOSTERONE, gym injections, 'flozin' tablets; ITCH after a bath, burning feet, clots; weight, night sweats, flank pain, blood in the URINE; family",
       "a": "<b>No altitude, no smoke, no snoring, no injections; urine 'like tea' twice in the autumn, no pain; no itch after bathing.</b>",
       "k": "key",
       "min": 1,
       "why": "Red urine without pain, once is enough: look for a tumour until found or excluded.",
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
       "t": "Face, eyes, lips; oxygen awake; spleen (large = marrow), liver; FLANK: lump?; heart murmur, club fingers; pressure; nodes; varicose veins at the testicle, on the LEFT, new and not going away lying down?; legs: clot",
       "a": "<b>Dark red face; 98%; spleen not felt; a firm fullness in the left flank; new varicose veins at the left testicle that stay when he lies down.</b>",
       "k": "key",
       "min": 1,
       "why": "Something is blocking the vein of the left testicle. It flows into the kidney vein.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count repeated, well watered, without a tight band",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 19.4, haematocrit 0.58; white cells 7,800, platelets 260,000.</b>",
       "k": "key",
       "why": "Real, above 0.52. White cells and platelets normal: rather against an illness of the marrow.",
       "sec": "invest"
      },
      {
       "t": "Gene test JAK2 V617F",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Not found.</b>",
       "k": "key",
       "why": "It's found in about 95% of the marrow illness polycythaemia vera.",
       "sec": "invest"
      },
      {
       "t": "Erythropoietin in blood",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Twice the upper limit.</b>",
       "k": "key",
       "why": "Marrow acting alone: LOW. Here someone is ordering, though oxygen is 98%.",
       "sec": "invest"
      },
      {
       "t": "Urine, creatinine, calcium",
       "tier": 1,
       "tat": 60,
       "a": "<b>Red cells ++, no protein; 1.1; 10.9 mg/dL.</b>",
       "k": "key",
       "why": "Red urine and raised calcium: both fit a kidney tumour.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the belly, then CT with contrast",
       "tier": 1,
       "tat": 1440,
       "a": "<b>8 cm tumour in the left kidney, reaching the kidney vein; liver and lungs free.</b>",
       "k": "key",
       "why": "The cheapest test finds the liar. It could have been the first one.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Real or false?",
     "q": "Haematocrit 0.58 three times. What do you ask first?",
     "sec": "invest",
     "teach": "1 FALSE: dry, water tablets, tight band: drink, repeat. LIMIT > 0.52 man, > 0.48 woman. 2 OXYGEN: altitude > 2,500 m, SMOKE, lungs, snoring, heart hole: saturation < 92%. 3 MARROW: JAK2, itch, spleen, white cells/platelets up, EPO LOW. 4 LIAR: EPO high + oxygen NORMAL: KIDNEY, liver, womb fibroid, small brain. 5 TESTOSTERONE.",
     "options": [
      {
       "t": "'Is it real, is he lacking oxygen, is it the marrow, or is somebody else giving the order?'",
       "ok": true,
       "why": "In this order nothing is forgotten.",
       "ref": "Erythrocytosis chapter, subtitle, flows (raised Hct), ddx"
      },
      {
       "t": "'Whoever comes from Laya has thick blood'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "After weeks at low altitude it returns to normal. He's been down for 30 years."
      },
      {
       "t": "'Polycythaemia vera, what else?'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "JAK2 is missing, and the hormone is high, not low."
      },
      {
       "t": "'He eats too much meat'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Meat alone never makes a haemoglobin of 19.4."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hormone",
     "q": "Oxygen 98%, JAK2 negative, erythropoietin high. What does this combination say?",
     "sec": "patho",
     "teach": "EPO is normally made when OXYGEN falls. HIGH at 98% = made WITHOUT reason: TUMOUR or CYST of the KIDNEY, liver cancer, brain (cerebellum), fibroid, after kidney transplant. LOW = marrow alone. ULTRASOUND of the belly for everyone with a thick blood of unclear cause: on the first day.",
     "options": [
      {
       "t": "Somebody is making the hormone without need: look at the kidneys and liver",
       "ok": true,
       "why": "An order without a lack is a forgery.",
       "ref": "Erythrocytosis chapter, glance (EPO inappropriately high: renal/hepatic tumours), subtitle"
      },
      {
       "t": "He's secretly short of oxygen",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "98% day and night at 300 metres is enough."
      },
      {
       "t": "The laboratory was wrong",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then the flank and the red urine would be wrong too."
      },
      {
       "t": "He has polycythaemia vera without the gene",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then erythropoietin would be low."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bleed him?",
     "q": "The intern is already preparing the blood-letting, 'down to 0.45, as it says in the book'. What do you say?",
     "sec": "manage",
     "teach": "< 0.45 applies to POLYCYTHAEMIA VERA (plus aspirin 75–100 mg). OTHERS: treat the CAUSE; blood-letting only with SYMPTOMS (headache, vision, dizzy) or > 0.56, a little, with SALINE replaced. HEART hole from birth: hardly ever, never iron-poor. BEFORE a big operation: lowering slightly and clot prevention can be sensible.",
     "options": [
      {
       "t": "'The goal of 0.45 is for the marrow illness. He gets one unit at most, for his headache and before the operation. The tumour is the treatment'",
       "ok": true,
       "why": "Take away the one who gives the order.",
       "ref": "Erythrocytosis chapter, subtitle (venesection selective, > 0.56), pearls (venesecting all secondary cases)"
      },
      {
       "t": "Yes, twice a week until 0.45",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He'd arrive at a major operation drained of iron."
      },
      {
       "t": "Hydroxycarbamide 500 mg daily",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It brakes a marrow that's only obeying."
      },
      {
       "t": "Nothing at all, thick blood is strong blood",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Thick blood clots: brain, heart, lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tumour",
     "q": "8 cm, reaching the kidney vein, nothing in lung or liver. What do you arrange, and what do you tell him?",
     "sec": "complications",
     "teach": "KIDNEY CANCER: don't stick a needle first if operable. TAKE OUT the whole kidney + clot in the vein: the only cure. BEFORE: CT chest, does the OTHER kidney work, clot how high?, calcium: water. Hb falls to normal in weeks: rises again = tumour BACK. PRESSURE and calcium also from the tumour. SAY 'cancer', softly, not alone.",
     "options": [
      {
       "t": "'It's a kidney cancer. It seems not to have spread. The operation can heal you, and your blood will become normal by itself'",
       "ok": true,
       "why": "The word belongs to him, and the hope as well.",
       "ref": "Erythrocytosis chapter, subtitle (renal cell carcinoma), scenarios; surgical care STANDARD (EAU)"
      },
      {
       "t": "'A shadow, we'll look again in six months'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then it's in the lung."
      },
      {
       "t": "First ten weeks of radiation",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "This cancer hardly reacts to it."
      },
      {
       "t": "Tell only the son",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The patient is awake, clear and has the right to know."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four thick bloods",
     "multi": true,
     "q": "On the list there are four more. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "SMOKER: stop, COHb, repeat after 3 months. TESTOSTERONE: dose down/stop at > 0.54. MARROW + > 60 or clot before: blood-letting < 0.45 + aspirin + HYDROXYCARBAMIDE. SNORER, 130 kg: sleep test, breathing mask. LAYA, 3,800 m, 18.2, well: normal for there. LAYA + headache, blue: descend.",
     "options": [
      {
       "t": "Man, 65, 0.54, JAK2 found: blood-letting to under 0.45, aspirin, hydroxycarbamide",
       "ok": true,
       "why": "Age over 60 makes him a high-risk patient.",
       "ref": "Erythrocytosis chapter, scenarios (0.54, JAK2+, age 65), manage"
      },
      {
       "t": "Man, 32, 0.55, gym injections: stop them, repeat after three months",
       "ok": true,
       "why": "He's paying to have his blood thickened.",
       "ref": "Erythrocytosis chapter, scenarios (testosterone), pearls"
      },
      {
       "t": "Man, 48, 0.56, snores, falls asleep while driving, 128 kg: sleep test, no driving until then",
       "ok": true,
       "why": "Every night he climbs a mountain without noticing.",
       "ref": "Erythrocytosis chapter, subtitle (sleep apnoea), invest (sleep study)"
      },
      {
       "t": "Woman, 40, lives in Laya, 0.50, well, 90%: two blood-lettings a month",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For 3,800 metres that's healthy. She needs these cells."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Finds who gave the order.</b></li><li>First: real or only dry? Then oxygen, marrow, hormone.</li><li>Hormone low: the marrow acts alone. High with too little oxygen: altitude, smoke, snoring. High with 98%: tumour.</li><li>Under 0.45 is the goal only in polycythaemia vera.</li><li>Thick blood without a cause always gets a belly ultrasound.</li></ul>"
  });

  add({
   "id": "the-word-on-the-lab-slip-71f",
   "chapter": "troponin-interpretation",
   "chapterTitle": "Troponin interpretation (myocardial injury vs infarction)",
   "title": "The word on the lab slip",
   "teaser": "TROPONIN POSITIVE, in capital letters, underlined twice. In the corridor the infarction package is already being prepared: four medicines that make her blood run like water. In bed lies an old woman with a fever, pressing her hand not on her heart but on her flank.",
   "specialty": "Heart",
   "hue": 348,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks Why",
   "diagnosis": "Heart muscle strain from a urinary sepsis, not a coronary blockage",
   "patient": "Woman, 71 years, 52 kg",
   "setting": "Emergency department, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "39.3 °C",
    "Pulse": "118",
    "BP": "88/52",
    "SpO2": "93%",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Troponin says: heart cells are hurt. It doesn't say by whom. A clot in the vessel, or a body that's burning and has no pressure? The treatment for one can kill the other."
   },
   "objectives": [
    {
     "t": "Read troponin with change, complaints and ECG",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat sepsis in the first hour",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not make an infarction out of every number",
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
   "intro": "<p><b>Shivering, vomiting, confused since last night.</b> <b>Pain in the right flank. No chest pain.</b> Troponin 82 (limit 14).</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "CHEST, arm, jaw, breath; when, how long; fever, SHIVERING, cough, URINE, belly, wound; drinking, passing urine; medicines: thinners, pressure tablets, ibuprofen; heart, kidney, sugar before; WHY was troponin taken at all?",
       "a": "<b>No chest pain, even when asked three times; burning on passing urine for four days; took amlodipine and enalapril this morning; troponin was 'part of the package'.</b>",
       "k": "key",
       "min": 1,
       "why": "A test without a question. Now the answer needs one.",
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
       "t": "Awake?, breathing, skin mottled, refill time; pressure, pulse; FLANK knocking; lungs; heart: murmur, water; legs; belly; back of the hands; bladder",
       "a": "<b>Confused to the date; refill 4 seconds; screams when tapped on the right flank; lungs clear, neck veins flat; legs not swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "Dry, burning, right kidney. The heart is the one who suffers, not the culprit.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, twice 30 minutes apart",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus tachycardia 118, no ST change, both alike.</b>",
       "k": "key",
       "why": "No blocked vessel to be seen. Do it again with every new pain.",
       "sec": "invest"
      },
      {
       "t": "Troponin 0 and 3 hours (limit 14 ng/L)",
       "tier": 1,
       "tat": 180,
       "a": "<b>82 → 95.</b>",
       "k": "key",
       "why": "Hurt, and hardly moving (+16%). In an infarction it often jumps to many times.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine, blood count",
       "tier": 1,
       "tat": 30,
       "a": "<b>4.1; 2.0 (0.9 in spring); white cells 21,400.</b>",
       "k": "key",
       "why": "The whole body is suffering: kidney, brain, heart.",
       "sec": "invest"
      },
      {
       "t": "Urine; cultures of blood and urine BEFORE the antibiotic",
       "tier": 1,
       "tat": 10,
       "a": "<b>Full of white cells, nitrite positive; two sets taken.</b>",
       "k": "key",
       "why": "It takes three minutes. It mustn't delay the antibiotic.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound: kidney, heart, great vein",
       "tier": 1,
       "tat": 15,
       "a": "<b>Right kidney swollen, no blockage; heart beats fast and strong, all walls move; vein collapses.</b>",
       "k": "key",
       "why": "Walls move: against an infarction. Vein empty: she needs fluid.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Infarction?",
     "q": "Troponin 82 → 95, no chest pain, ECG without change, all heart walls move, 39.3 °C and 88/52. What is it?",
     "sec": "presentation",
     "teach": "INFARCTION = troponin RISES/FALLS + one of: chest pain, new ECG change, wall not moving, clot seen. OTHERWISE = heart muscle INJURY: SEPSIS, lung clot, kidney, heart failure, racing, stroke, inflammation. TYPE 1: clot in the vessel. TYPE 2: too little supply (pressure, blood, oxygen). STABLE high = chronic.",
     "options": [
      {
       "t": "The heart is suffering because of the sepsis. It isn't a blocked vessel",
       "ok": true,
       "why": "Number, ECG, ultrasound and patient all say the same.",
       "ref": "Troponin chapter, scenarios (septic, 80 → 95: treat sepsis), glance"
      },
      {
       "t": "Infarction, because troponin is positive",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The number says 'hurt', not 'by a clot'."
      },
      {
       "t": "Laboratory error",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It rises in a third to a half of all severe sepsis."
      },
      {
       "t": "Meaningless: throw the slip away",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It says she's in greater danger. Watch her more closely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The package",
     "q": "The nurse is holding aspirin 300 mg, ticagrelor 180 mg and enoxaparin. What do you say?",
     "sec": "pearls",
     "teach": "FOUR thinners help only against a CLOT in the heart vessel. IN SEPSIS: platelets fall, kidney weak: enoxaparin accumulates, BLEEDING. TYPE 2 or injury: treat the CAUSE, no routine thinners. BUT: new pain, ST rise, wall still: think again. PREVENTION dose against leg clots: yes, from tomorrow.",
     "options": [
      {
       "t": "'Stop, please. They'd only make her bleed. Bring the antibiotic and two litres of saline'",
       "ok": true,
       "why": "Same tray, other content.",
       "ref": "Troponin chapter, manage (type 2: antiplatelets not routine), pearls (every raised troponin = ACS)"
      },
      {
       "t": "'Give it, better safe than sorry'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "With falling platelets and a weak kidney that isn't safe."
      },
      {
       "t": "'Only half of each'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Half of the wrong thing is still wrong."
      },
      {
       "t": "'Streptokinase would be faster'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It's for ST elevation only. Here it can kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first hour",
     "multi": true,
     "q": "What does she get within this hour? Select all that apply.",
     "sec": "manage",
     "teach": "CULTURES, then ANTIBIOTIC: ceftriaxone 2 g once daily (+ gentamicin single dose per local plan, kidney!). FLUID 30 ml/kg: 52 × 30 = 1,560 ml in up to 3 hours, listen to the lungs after each 500. PRESSURE mean ≥ 65: otherwise NORADRENALINE. OXYGEN to 94%. STOP amlodipine, enalapril. URINE hourly. LACTATE again after 2 h.",
     "options": [
      {
       "t": "Ceftriaxone 2 g into the vein straight after the cultures",
       "ok": true,
       "why": "With shock every hour of delay costs lives.",
       "ref": "Troponin chapter, manage (treat the cause); sepsis care STANDARD (Surviving Sepsis 2021)"
      },
      {
       "t": "Balanced solution or saline, about 1,560 ml, 500 at a time, listening each time",
       "ok": true,
       "why": "Her vein is empty, her heart is strong: she can take it.",
       "ref": "Sepsis care STANDARD: 30 ml/kg × 52 kg"
      },
      {
       "t": "Stop amlodipine and enalapril, measure the urine every hour",
       "ok": true,
       "why": "They're pulling the last bit of pressure away.",
       "ref": "Sepsis care STANDARD; Troponin chapter, subtitle (supply–demand)"
      },
      {
       "t": "Furosemide, because troponin means a weak heart",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The heart is strong and empty. You'd dry her out."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next morning",
     "q": "37.8 °C, 112/64, clear in the head. Troponin 71 and falling. The son asks, 'So was it a heart attack?'",
     "sec": "followup",
     "teach": "SAY: 'No attack. The heart suffered along with her.' BUT: whoever has a raised troponin in sepsis has MORE heart trouble in the next years: PRESSURE, sugar, LDL, tobacco; heart ULTRASOUND in calm if it was abnormal or there are complaints. In the FILE: 'injury', NOT 'infarction': otherwise four medicines for life.",
     "options": [
      {
       "t": "'No. The infection strained her heart. It's recovering, and in six weeks we'll check pressure, sugar and heart in peace'",
       "ok": true,
       "why": "True, calming, and with a plan.",
       "ref": "Troponin chapter, followup (higher mortality; follow up cause and risk)"
      },
      {
       "t": "'Yes, a small one'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then she gets the wrong medicines for life."
      },
      {
       "t": "'No, everything's fine, no more checks'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She has a higher risk now than before."
      },
      {
       "t": "'I don't know, ask the laboratory'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The laboratory has seen a drop of blood, you've seen her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four slips",
     "q": "Four more lab slips. In whom do you really have to treat an infarction?",
     "sec": "scenarios",
     "teach": "KIDNEY failure, dialysis: base often 40–60: the CHANGE decides: 60 → 120 with pain = infarction. 60 → 62 = his normal. YOUNG after a cold, lying down worse: heart muscle INFLAMMATION. BREATHLESS, leg thick: LUNG clot. EARLY quick test negative after 1 hour of pain: NOTHING excluded: again after 3–6 hours.",
     "options": [
      {
       "t": "Man, 60, dialysis, pressure on the chest for two hours, 60 → 120",
       "ok": true,
       "why": "It doubled, and he has the pain. The kidney doesn't explain that.",
       "ref": "Troponin chapter, scenarios (dialysis, 60 → 120), populations (CKD: delta matters more)"
      },
      {
       "t": "Man, 66, kidney failure, no complaints, 58 → 60",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That's his everyday value."
      },
      {
       "t": "Woman, 24, after flu, pain worse lying down, 900, vessels free",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Her heart muscle is inflamed."
      },
      {
       "t": "Runner, 30, well, 25 after a marathon",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It's gone in a day or two."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks why.</b></li><li>Troponin says that heart cells are hurt, not by whom.</li><li>Infarction: the number moves AND there's pain, an ECG change or a wall that doesn't move.</li><li>Sepsis with raised troponin: antibiotic, fluid, pressure. No package of blood thinners.</li><li>In kidney patients the jump counts, not the number.</li></ul>"
  });

  add({
   "id": "the-teacher-without-a-voice-34f",
   "chapter": "vocal-fold-nodules-polyps",
   "chapterTitle": "Benign vocal fold lesions (nodules, polyps, cysts, Reinke oedema)",
   "title": "The teacher without a voice",
   "teaser": "On Monday it's still there. On Wednesday it scratches. On Friday she writes everything on the blackboard. This has been going on for five months, and she's swallowed four courses of antibiotics. Fifty-two children can hear every pencil fall, but not her.",
   "specialty": "Ear, nose and throat",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks Before Treating",
   "diagnosis": "Vocal cord nodules from overuse",
   "patient": "Woman, 34 years, 57 kg",
   "setting": "Ear, nose and throat clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "74",
    "BP": "114/70",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Vocal cords strike each other two hundred times a second. If you force them, they grow calluses, like a hand on an axe. Calluses don't need antibiotics. But before one says 'callus', somebody has to look. Because a cancer sounds exactly the same."
   },
   "objectives": [
    {
     "t": "Know the four-week rule",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell nodules, polyp, swelling and cancer apart",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Rescue a voice without a knife",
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
   "intro": "<p><b>Hoarse for five months, worse in the evening and at the end of the week, better in the holidays.</b> <b>Teaches 52 children, six hours a day.</b> No pain, no smoking.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, SUDDEN or creeping; better in the holidays?; RED FLAGS: smoking, ara, blood, swallowing, ear pain on one side, lump in the neck, weight, breathing noise; operation at neck or chest, tube; how many hours speaking, noise, shouting, SINGING; water, coffee, heartburn; inhaler; thyroid; what has been taken?",
       "a": "<b>Creeping; two weeks of holidays: almost clear; speaks over the noise of the neighbouring class; drinks two glasses of water a day; clears her throat constantly; no red flags.</b>",
       "k": "key",
       "min": 1,
       "why": "Holidays heal it: so it's the use. The clearing of the throat is another blow each time.",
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
       "t": "LISTEN: breathy, rough, breaks?; count on one breath; neck: nodes, thyroid, larynx moves; mouth, ears; breathing noise; shoulders and neck tense?",
       "a": "<b>Breathy, tires while speaking; the longest 'aaa' 8 seconds; neck muscles hard; no nodes; quiet breathing.</b>",
       "k": "key",
       "min": 1,
       "why": "8 seconds: air escapes because the cords don't close. Healthy is over 15.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the larynx (mirror or flexible camera)",
       "tier": 2,
       "tat": 15,
       "a": "<b>Two small pale bumps, exactly opposite each other, where the front third meets the middle third; both cords move.</b>",
       "k": "key",
       "why": "Two, equal, exactly there: nodules. The most important five minutes of her illness.",
       "sec": "invest"
      },
      {
       "t": "Camera with flashing light",
       "tier": 3,
       "tat": 20,
       "a": "<b>Hourglass-shaped gap when closing, waves preserved.</b>",
       "k": "key",
       "why": "Waves go across the bump: soft callus, no growth into the depth.",
       "sec": "invest"
      },
      {
       "t": "Thyroid value",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "An underactive thyroid also makes a deep, rough voice.",
       "sec": "invest"
      },
      {
       "t": "Tissue sample",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Needed for one side, white, red, ulcer, or a cord that doesn't move.",
       "sec": "invest"
      },
      {
       "t": "CT of the neck",
       "tier": 2,
       "tat": 120,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "First look, then CT: only for a lump or a paralysed cord.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four weeks",
     "q": "Five months hoarse, four antibiotics, nobody has looked. What rule was broken?",
     "sec": "glance",
     "teach": "HOARSE > 4 WEEKS = LOOK at the larynx. AT ONCE: smoker > 40, BLOOD, noisy breathing, swallowing, EAR pain one side, LUMP in the neck, after a neck/chest operation, sudden while shouting. BEFORE looking: NO antibiotics (viruses!), NO cortisone, NO acid blocker 'as a trial'. COLD: gone in 1–2 weeks.",
     "options": [
      {
       "t": "After four weeks at the latest someone must look at the larynx, before any treatment",
       "ok": true,
       "why": "Without looking every treatment is a guess, and cancer gains time.",
       "ref": "Vocal fold chapter, glance (> 4 weeks laryngoscopy), pearls (repeated antibiotics)"
      },
      {
       "t": "A fifth, stronger antibiotic would have been needed",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "There were never any bacteria."
      },
      {
       "t": "None: teachers are always hoarse",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Often, but it isn't normal, and it isn't harmless until seen."
      },
      {
       "t": "A CT should have been done first",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It doesn't see small bumps. The camera does."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you see?",
     "q": "Two small pale bumps, one on each cord, exactly opposite. What is it, and how would you recognise the others?",
     "sec": "presentation",
     "teach": "NODULES: BOTH, equal, front third/middle third: overuse. POLYP: ONE side, often bloody, after ONE scream. CYST: one side, under the skin. SMOKER'S swelling (Reinke): both, like jelly bags, deep voice. CANCER: one side, rough, WHITE or red, ulcer. PARALYSIS: one doesn't move: LUNG, thyroid, aorta. CHILD, warts, breathing noise: papilloma.",
     "options": [
      {
       "t": "Nodules: two calluses. One-sided, white, red or motionless would be something else, until proven otherwise",
       "ok": true,
       "why": "Two-sided and equal is the friend here.",
       "ref": "Vocal fold chapter, subtitle (nodules, polyps, cysts, Reinke), qbank (nodules site)"
      },
      {
       "t": "Polyps",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A polyp is usually on one side and often bloody."
      },
      {
       "t": "Early cancer on both sides",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It isn't so equal and smooth, and the waves would be gone."
      },
      {
       "t": "Tuberculosis of the larynx",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It hurts, looks gnawed, and she isn't coughing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The knife",
     "q": "'Please cut them off, I must work on Monday.' What do you answer?",
     "sec": "manage",
     "teach": "FIRST voice therapy 6–12 WEEKS: breathe with the belly, soft start, no pressing: most nodules shrink. WATER 2 litres; NO whispering (presses harder!), no clearing of the throat: swallow. WHISTLE, bell, MICROPHONE in class. KNIFE only if it fails, always with therapy before and after: otherwise they come BACK, or a SCAR stays for ever.",
     "options": [
      {
       "t": "'Not yet. If we cut without changing how you speak, they'll be back in summer. Give me twelve weeks'",
       "ok": true,
       "why": "Two in three or more manage without a knife.",
       "ref": "Vocal fold chapter, manage, pearls (surgery before voice therapy: recurrence)"
      },
      {
       "t": "'Yes, on Friday'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A scar on the cord can't be repaired."
      },
      {
       "t": "'Don't speak a word for three months'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Two or three days after a bleed. Long silence weakens the muscles."
      },
      {
       "t": "'Just whisper'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Whispering presses the cords even more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "52 children",
     "multi": true,
     "q": "What can be changed in the classroom from Monday on? Select all that apply.",
     "sec": "populations",
     "teach": "MICROPHONE + small loudspeaker: the best medicine (about the price of four antibiotics). HAND SIGN or bell for silence. STAND near, turn to them, not to the blackboard. 10 MINUTES of quiet per hour: children read aloud. WATER on the desk. CHALK wet. COLD: don't force. LETTER to the headteacher. SAME for monks, singers, sellers, coaches.",
     "options": [
      {
       "t": "A small microphone with a loudspeaker",
       "ok": true,
       "why": "It shouts so that she doesn't have to.",
       "ref": "Vocal fold chapter, scenarios (teacher: voice therapy, amplification)"
      },
      {
       "t": "A bell instead of shouting, children read aloud, quiet minutes every hour",
       "ok": true,
       "why": "The voice needs breaks, like every muscle.",
       "ref": "Vocal fold chapter, manage (vocal hygiene), bt note"
      },
      {
       "t": "Water on the desk, and swallow instead of clearing the throat",
       "ok": true,
       "why": "Dry vocal cords strike each other harder.",
       "ref": "Vocal fold chapter, subtitle (hydration, vocal hygiene)"
      },
      {
       "t": "A strong lozenge that numbs before each lesson",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Whoever feels no pain shouts even louder."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three voices",
     "q": "Three more hoarse people in the waiting room. Who must be seen today?",
     "sec": "scenarios",
     "teach": "SMOKER > 40, > 3–4 weeks: larynx within DAYS. NOISY breathing: at once, sitting. SINGER, voice gone in the middle of a scream: BLEED in the cord: absolute silence 3–7 days, look, no aspirin/ibuprofen. CHILD, hoarse for months, screams a lot: nodules, usually gone at puberty; breathing noise: papilloma. AFTER thyroid operation: nerve.",
     "options": [
      {
       "t": "Man, 58, smokes and drinks, hoarse for seven weeks, ear pain on the left, a lump in the neck",
       "ok": true,
       "why": "Early larynx cancer is healed in nine out of ten. Late it isn't.",
       "ref": "Vocal fold chapter, scenarios (smoker, 6 weeks: urgent laryngoscopy), subtitle (red flags)"
      },
      {
       "t": "Boy, 7, loud, hoarse for months, breathes quietly",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Look at him in peace. Usually nodules from screaming."
      },
      {
       "t": "Woman, 29, hoarse for four days, with a cold",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It's gone in a week or two."
      },
      {
       "t": "None, hoarseness is never urgent",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The man's cancer is growing every week."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks before treating.</b></li><li>Hoarse for more than four weeks: look at the larynx. With red flags at once.</li><li>Two equal bumps opposite each other: calluses. One side, white, red or motionless: suspicious.</li><li>No antibiotic, no cortisone, no acid blocker on suspicion.</li><li>Voice therapy, water, breaks and a microphone come before the knife.</li></ul>"
  });

  add({
   "id": "a-small-sore-that-doesnt-hurt-26m",
   "chapter": "genital-ulcer-approach",
   "chapterTitle": "Approach to genital ulcers",
   "title": "A small sore that doesn't hurt",
   "teaser": "He hesitates for ten minutes before he says why he's here. Then: 'It doesn't even hurt. The pharmacy says herpes, I've had tablets for a week.' He's almost apologising for wasting your time. The fact that it doesn't hurt is the worst thing about it.",
   "specialty": "Infection and skin",
   "hue": 326,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Mistrusts the Painless",
   "diagnosis": "First stage of syphilis (painless ulcer)",
   "patient": "Man, 26 years, 63 kg",
   "setting": "Outpatient department, Hospital Paro",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "76",
    "BP": "118/74",
    "SpO2": "96%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "What burns brings people to the doctor. What doesn't hurt closes by itself, and then he thinks he's healed. In truth the germ is just moving on: into the skin, the eyes, the brain, and into a child who isn't even born yet."
   },
   "objectives": [
    {
     "t": "Tell the painful from the painless ulcer",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat without waiting for the test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Reach the people who aren't sitting here",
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
   "intro": "<p><b>A single sore on the penis for twelve days, doesn't hurt.</b> <b>Aciclovir for a week without effect.</b> New partner five weeks ago; also has a regular girlfriend.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Speak alone, ask openly, no judgement; since when, one or several, PAIN, blisters before?; earlier; partners in the last 3 months (men, women, both), condom; PREGNANT partner?; rash, fever, SEEING, HEARING, headache; new medicines (always the same spot!); allergy to penicillin; HIV test ever; violence, consent",
       "a": "<b>One, no blisters; two partners; girlfriend three months pregnant; no rash; sees and hears normally; tolerated penicillin as a child; never tested for HIV.</b>",
       "k": "key",
       "min": 1,
       "why": "'Three months pregnant' is the sentence for which this visit counts double.",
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
       "t": "With gloves: number, edge, bottom, HARD or soft?, pressing painful?; under the foreskin, anus, mouth; NODES both groins: hard, soft, tender?; skin, PALMS and soles, hair; eyes, nerves",
       "a": "<b>One, 9 mm, clean red bottom, edge hard as a button, no pain when pressed; on both sides several firm nodes, not painful; palms clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Clean, hard, painless, rubber-like nodes: the textbook of the first stage.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Syphilis quick test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "In the first weeks it can still be empty! It must NOT delay the treatment. Repeat after 2–4 weeks.",
       "sec": "invest"
      },
      {
       "t": "RPR with titre",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Not reactive today; three weeks later 1:8.</b>",
       "k": "key",
       "why": "That's your measure: it must fall to a quarter (1:2) within 6–12 months.",
       "sec": "invest"
      },
      {
       "t": "HIV, hepatitis B",
       "tier": 1,
       "tat": 30,
       "a": "<b>HIV negative (today); hepatitis B negative.</b>",
       "k": "key",
       "why": "An open sore is an open door. Again after 6 and 12 weeks, and vaccinate.",
       "sec": "invest"
      },
      {
       "t": "Swab for herpes and syphilis (PCR)",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Not available here.</b>",
       "k": "key",
       "why": "Therefore you treat by what you see. That's what the guideline intends.",
       "sec": "invest"
      },
      {
       "t": "Tissue sample",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Not now.</b>",
       "k": "key",
       "why": "If it isn't closed after 4 weeks: then yes, because of cancer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pain or not",
     "q": "One, clean, hard, painless, nodes like rubber. Which illness, and which one is the pharmacy's?",
     "sec": "presentation",
     "teach": "PAINLESS + one + HARD + clean = SYPHILIS. PAINFUL + many small + blisters + returns = HERPES (most common). PAINFUL + soft + dirty + pus node = chancroid. TINY sore, then BIG groin nodes = LGV. BEEF-red, bleeds, grows = donovanosis. SAME spot after a tablet = drug. MOUTH too, eyes = Behçet. > 4 weeks = CANCER.",
     "options": [
      {
       "t": "Syphilis, first stage. Herpes would be painful, several, and begin with blisters",
       "ok": true,
       "why": "A painless ulcer is syphilis until proven otherwise.",
       "ref": "Genital ulcer chapter, glance, subtitle, qbank (painless indurated ulcer)"
      },
      {
       "t": "Herpes that doesn't react to aciclovir",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It isn't herpes. That's why it doesn't react."
      },
      {
       "t": "A scratch, it'll heal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It will heal. And the germ will stay."
      },
      {
       "t": "Cancer",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "At 26 and after 12 days hardly. If it doesn't close: sample."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Negative test",
     "q": "The quick test is negative. What do you do today?",
     "sec": "manage",
     "teach": "TREAT TODAY: BENZATHINE penicillin 2.4 million units ONCE into the MUSCLE: 1.2 left + 1.2 right buttock. NEVER into a VEIN: deadly. Not SURE it isn't herpes: ACICLOVIR 400 mg × 3 for 7–10 days as well. ALLERGY: doxycycline 100 mg × 2 for 14 days (not in pregnancy). Then 30 min in the clinic. FEVER within 24 h: normal, paracetamol.",
     "options": [
      {
       "t": "Benzathine penicillin 2.4 million units into the muscle, half on each side, today",
       "ok": true,
       "why": "The antibodies come later than the ulcer. He may not come later.",
       "ref": "Genital ulcer chapter, subtitle (BPG 2.4 MU IM single dose), bt note, pearls (treating herpes only)"
      },
      {
       "t": "Send him home, the test is negative",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In the first weeks it often is."
      },
      {
       "t": "The same dose into the vein, it works faster",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Benzathine in a vein stops the heart."
      },
      {
       "t": "Ciprofloxacin 500 mg for a week",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It doesn't touch this germ."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "That night",
     "q": "At 22:00 he calls: 38.9 °C, shivering, headache. 'I'm allergic to penicillin!' What do you say?",
     "sec": "followup",
     "teach": "JARISCH-HERXHEIMER: germs die, fever 2–12 h after, gone in 24 h. PARACETAMOL, drink. NO allergy. ALLERGY = within MINUTES to 1 h: hives, breath, swelling, pressure falls: ADRENALINE 0.5 mg into the thigh. PREGNANT: the same fever can start LABOUR: warn, watch. TELL everyone BEFORE, then nobody is frightened.",
     "options": [
      {
       "t": "'Do you have hives or trouble breathing? No? Then the germs are dying. Paracetamol, water, tomorrow it's gone'",
       "ok": true,
       "why": "First ask for the dangerous, then calm.",
       "ref": "Syphilis reaction STANDARD (CDC 2021); Genital ulcer chapter, followup (review)"
      },
      {
       "t": "'Allergic: never penicillin again'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A wrong label for life, and he's likely to need it."
      },
      {
       "t": "'Come for adrenaline'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Without hives, breathlessness or a falling pressure there's no reason."
      },
      {
       "t": "'I should have warned you, but don't worry' and hang up",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "First ask about breath and skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The girlfriend",
     "multi": true,
     "q": "She's three months pregnant and knows nothing. What do you do? Select all that apply.",
     "sec": "populations",
     "teach": "TREAT PARTNERS of the last 90 DAYS at once, even with a NEGATIVE test. PREGNANT: ONLY PENICILLIN saves the child (allergy: desensitise); untreated: up to half stillborn, born ill. TELLING: he himself, together with you, or the clinic WITHOUT a name. Ask about VIOLENCE before. CONDOM/no sex until 7 days after BOTH treated and the sore is closed.",
     "options": [
      {
       "t": "Bring her in this week, test, and give benzathine penicillin straight away",
       "ok": true,
       "why": "One injection in time saves the child.",
       "ref": "Genital ulcer chapter, populations (pregnancy: penicillin only), complications (congenital syphilis)"
      },
      {
       "t": "Offer him to tell her together with you, or to inform her without naming him",
       "ok": true,
       "why": "Many people can't do it alone. Help is quicker than blame.",
       "ref": "Genital ulcer chapter, manage (partners), bt note (partner notification)"
      },
      {
       "t": "The other partner from five weeks ago as well",
       "ok": true,
       "why": "That's where it came from, and it's still there.",
       "ref": "Genital ulcer chapter, subtitle (notify and treat partners)"
      },
      {
       "t": "Doxycycline for the girlfriend, it's simpler",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It doesn't protect the child and harms its teeth and bones."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other ulcers",
     "q": "Four more on the same day. Which decision is WRONG?",
     "sec": "scenarios",
     "teach": "BLISTERS, burning: aciclovir 400 mg × 3 for 7–10 days + syphilis TEST. GROIN node full of pus: NEEDLE from the side through healthy skin, NEVER cut: fistula; doxycycline 21 days (LGV) or azithromycin 1 g (chancroid). SAME spot after co-trimoxazole: drug. GIRL, never had sex, painful ulcer with fever: virus: ask gently, no accusation. > 4 WEEKS: sample.",
     "options": [
      {
       "t": "Cutting open the soft, pus-filled groin node",
       "ok": true,
       "why": "The wrong one is this: a cut leaves a fistula for months. Needle!",
       "ref": "Genital ulcer chapter, subtitle (aspirate, do not incise), pearls (incising bubo: sinus)"
      },
      {
       "t": "Aciclovir 400 mg three times a day for the woman with painful blisters",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That's right, plus tests for syphilis and HIV."
      },
      {
       "t": "A tissue sample from the 61-year-old whose ulcer has been open for three months",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That's right: cancer has to be excluded."
      },
      {
       "t": "HIV test offered to all four",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That's right: every sore is an open door."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Mistrusts the painless.</b></li><li>One, hard, clean, painless: syphilis. Many, small, burning: herpes.</li><li>A negative quick test in the first weeks proves nothing. Treat today.</li><li>Benzathine penicillin 2.4 million units into the muscle, never into a vein.</li><li>The most important patient is often outside: the pregnant partner.</li></ul>"
  });
})();
