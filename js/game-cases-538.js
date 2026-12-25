/* Clinical Quest cases, set 538 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "unfit-because-of-yellow-22m",
   "chapter": "gilbert-syndrome",
   "chapterTitle": "Gilbert syndrome",
   "title": "Unfit because of yellow",
   "teaser": "The job in Kuwait was certain, the ticket almost bought. Then the medical: 'Bilirubin 2.9. Liver disease. Unfit.' He's never been ill. Only when he fasts or has a cold do his eyes turn yellowish. Three numbers on the back of the form could give him back his job.",
   "specialty": "Liver medicine",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three Numbers",
   "diagnosis": "Gilbert syndrome",
   "patient": "Man, 22 years, 63 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "118/72",
    "Pulse": "66",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A wrong word costs a healthy man his job. But whoever says 'harmless' too soon overlooks red cells that are bursting."
   },
   "objectives": [
    {
     "t": "Split the yellow into two kinds",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude haemolysis and liver disease in a few steps",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Write a sentence that opens doors",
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
   "intro": "<p><b>Yellowish eyes, for the third time in his life, after two days of hardly eating.</b> <b>Feels perfectly well.</b> The agency calls it <b>'hepatitis'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When yellow: hungry, cold, exam, little sleep, sport?; urine dark, stool pale, itch (= the other kind!); fever, pain; alcohol, herbs, drugs; transfusion, needles, sex; family yellow, anaemia, gallstones, spleen out; beans, malaria tablets (G6PD); as a newborn",
       "a": "<b>Always when hungry or ill; urine always light; father 'sometimes yellow' too; no drugs, no alcohol.</b>",
       "k": "key",
       "min": 1,
       "why": "Light urine: this yellow can't get through the kidney. That's the first hint.",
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
       "t": "Eyes in daylight; urine himself; scratch marks, spider veins, palms; liver, SPLEEN; pallor; fluid",
       "a": "<b>Eyes slightly yellow, urine light; liver and spleen not to be felt; not pale.</b>",
       "k": "key",
       "min": 1,
       "why": "Large spleen or pallor would point to blood.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bilirubin SPLIT",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.9 mg/dL, direct 0.3.</b>",
       "k": "key",
       "why": "90% indirect: before the liver, or at its door.",
       "sec": "invest"
      },
      {
       "t": "ALT, ALP, GGT, albumin, INR",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "The liver itself is healthy.",
       "sec": "invest"
      },
      {
       "t": "Blood count, reticulocytes, LDH, haptoglobin, film",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 15.2, 1.1%, normal, normal, normal.</b>",
       "k": "key",
       "why": "No red cells are bursting.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis B and C (for his papers)",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Ends the word 'hepatitis' in black and white.",
       "sec": "invest"
      },
      {
       "t": "Again after 3–6 months, eating normally",
       "tier": 2,
       "tat": 5,
       "a": "<b>1.6.</b>",
       "k": "key",
       "why": "Goes up and down, never above 5. Gene test: not needed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which yellow",
     "q": "Bilirubin 2.9, direct only 0.3, urine light, ALT normal. What do you conclude?",
     "sec": "glance",
     "teach": "INDIRECT: too much breakdown (haemolysis) or slow packing (Gilbert: enzyme 10–30%; 5–10% of people). DIRECT + dark urine: liver/bile. Gilbert: < 5 mg/dL, everything else normal.",
     "options": [
      {
       "t": "The indirect kind, with a healthy liver: either red cells are bursting, or the liver packs slowly. Now the blood count decides",
       "ok": true,
       "why": "Two possible doors, and one test closes one of them.",
       "ref": "Gilbert chapter, glance, ddx and invest"
      },
      {
       "t": "Hepatitis",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "With hepatitis the ALT would be high."
      },
      {
       "t": "A gallstone in the duct",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would make dark urine and direct bilirubin."
      },
      {
       "t": "Laboratory error",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "His father has it too, and three times it's been the same."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Exclude",
     "q": "What must be normal before you say 'harmless'?",
     "sec": "pearls",
     "teach": "Hb, reticulocytes, LDH, haptoglobin, film = no haemolysis (G6PD, spherocytosis, malaria). ALT, ALP, albumin = liver. Over 5 mg/dL, direct high, spleen, anaemia: NOT Gilbert. No ultrasound marathon, no biopsy.",
     "options": [
      {
       "t": "Blood count with reticulocytes and LDH, and the liver values. If all normal: Gilbert, and the search is over",
       "ok": true,
       "why": "Two tubes of blood, no scan, no biopsy.",
       "ref": "Gilbert chapter, glance, invest and pearls"
      },
      {
       "t": "Liver biopsy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A needle into a healthy organ."
      },
      {
       "t": "Nothing, it's always harmless",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "One in the queue is anaemic, and it isn't."
      },
      {
       "t": "CT every year",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For a peculiarity that isn't an illness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sentence",
     "q": "The agency needs a certificate. What do you write?",
     "sec": "manage",
     "teach": "'Gilbert syndrome: harmless inherited variant, no liver disease, NOT infectious, hepatitis B/C negative, no restriction on work, no treatment, no check-ups.' Give values. In English. He keeps a copy for life.",
     "options": [
      {
       "t": "'Gilbert syndrome, an inherited variant without illness. Liver healthy, not infectious, fully fit for work.' With the values",
       "ok": true,
       "why": "He reads it three times, then rings his mother.",
       "ref": "Gilbert chapter, glance, manage and pearls; certificate wording STANDARD"
      },
      {
       "t": "'Raised bilirubin, further observation'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "With this sentence he'd stay at home."
      },
      {
       "t": "'Hepatitis, healed'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Untrue, and closes every door."
      },
      {
       "t": "Nothing, that isn't medicine",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "For him it's the most important medicine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next one",
     "q": "Next: 19, bilirubin 3.4 indirect, Hb 9.1, reticulocytes 9%, spleen two fingers. 'Gilbert as well?'",
     "sec": "scenarios",
     "teach": "HAEMOLYSIS: film (spherocytes, sickle, fragments), Coombs, G6PD (not in the attack: falsely normal), malaria, thalassaemia. Folic acid 5 mg. Gallstones. Falling quickly/dark red urine/platelets low: today, ward.",
     "options": [
      {
       "t": "No: red cells are bursting. Blood film, Coombs, G6PD, malaria, and don't send him home without a plan",
       "ok": true,
       "why": "Same yellow, different disease.",
       "ref": "Gilbert chapter, ddx and scenarios; haemolysis work-up STANDARD"
      },
      {
       "t": "Yes, indirect is indirect",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "9.1 and 9% shout the opposite."
      },
      {
       "t": "Iron tablets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He's no lack of iron, his cells are dying."
      },
      {
       "t": "Look again in a year",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Till then he could've had several crises."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For his life",
     "multi": true,
     "q": "What should he know, though he's healthy? Select all.",
     "sec": "populations",
     "teach": "Yellow with hunger, cold, exam, op: harmless; eat, drink. Normal paracetamol ok. IRINOTECAN (cancer), ATAZANAVIR: tell doctor. Partner/baby: newborn + G6PD: stronger jaundice: check early. COME: dark urine, pale stool, fever, pain, itch, pallor = not Gilbert.",
     "options": [
      {
       "t": "Yellow eyes after fasting or with a cold are harmless. Eat and drink normally",
       "ok": true,
       "why": "It's his weather gauge, not his illness.",
       "ref": "Gilbert chapter, glance, presentation and manage"
      },
      {
       "t": "But come with dark urine, pale stool, fever or pain",
       "ok": true,
       "why": "Even someone with Gilbert can get hepatitis.",
       "ref": "Gilbert chapter, ddx; warning signs STANDARD"
      },
      {
       "t": "Tell every doctor if cancer or HIV drugs are planned",
       "ok": true,
       "why": "With irinotecan his bowel and blood would suffer badly.",
       "ref": "Gilbert chapter, glance, manage, populations and pearls"
      },
      {
       "t": "Never eat fat again",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Fat has nothing to do with it."
      },
      {
       "t": "Liver protection tablets for life",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "A healthy liver needs no protection by tablet."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Yellow, well, light urine, indirect bilirubin under 5, everything else normal: Gilbert.</b></li><li>First exclude haemolysis: Hb, reticulocytes, LDH.</li><li>Write 'healthy, not infectious, fit for work'.</li><li>Dark urine, anaemia or spleen: not Gilbert. Note for irinotecan.</li></ul>"
  });

  add({
   "id": "always-after-lunch-79f",
   "chapter": "postprandial-hypotension",
   "chapterTitle": "Postprandial hypotension",
   "title": "Always after lunch",
   "teaser": "Four falls in two months. Each time the pressure was 'good' when the ambulance came. The daughter-in-law has written it all down: Tuesday quarter past one, Friday one o'clock, Sunday half past one. The diagnosis is in the clock, not in the heart.",
   "specialty": "Older people",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quarter-Past-One Clue",
   "diagnosis": "Blood pressure fall after meals",
   "patient": "Woman, 79 years, 48 kg",
   "setting": "Regional hospital outpatient clinic",
   "vitals": {
    "BP": "146/78 (fasting, 11 o'clock)",
    "Pulse": "70",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next fall may break the hip. And nobody will find it as long as pressure is only measured before the meal."
   },
   "objectives": [
    {
     "t": "Read a pattern from a clock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure at the right moment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Heal with plate, glass and time of day",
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
   "intro": "<p><b>Grey, sleepy and unsteady half an hour to an hour after eating, four falls.</b> Diabetes, <b>amlodipine and enalapril together with breakfast</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Falls: WHAT TIME, after what; how long after eating; how much rice; standing up, toilet, cough, neck turning; warning: grey, sweat, heart; unconscious?; witness; sugar at that moment; all tablets WITH TIME; Parkinson, stiff; stomach operation; alcohol; injuries, head, blood thinner",
       "a": "<b>30–60 minutes after a large plate of rice, twice still sitting; never before breakfast; no palpitations; all tablets at eight; no stomach operation.</b>",
       "k": "key",
       "min": 1,
       "why": "While sitting: so it's not only standing up.",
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
       "t": "Pressure lying, standing 1 and 3 min; then EAT her usual meal and measure every 15 min for 2 hours; heart sounds; tremor, stiffness; feet: feeling; walk; head, hip",
       "a": "<b>Before the meal 146/78, standing 138/74; after 45 minutes 98/56 with yawning and grey lips; after two hours 140/76.</b>",
       "k": "key",
       "min": 1,
       "why": "A fall of 48. From 20 on it counts.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG; heart ultrasound with murmur",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal; no murmur.</b>",
       "k": "key",
       "why": "Block, tight aortic valve, attack: these must be excluded.",
       "sec": "invest"
      },
      {
       "t": "Sugar at the moment of dizziness",
       "tier": 1,
       "tat": 3,
       "a": "<b>164.</b>",
       "k": "key",
       "why": "Not low. Low 2–3 hours after eating would be late dumping or gliclazide.",
       "sec": "invest"
      },
      {
       "t": "24-hour pressure with a meal diary",
       "tier": 2,
       "tat": 20,
       "a": "<b>Two holes: 9.15 and 13.15.</b>",
       "k": "key",
       "why": "Breakfast has one too: with the tablets on top.",
       "sec": "invest"
      },
      {
       "t": "Hb, sodium, creatinine, TSH, B12",
       "tier": 1,
       "tat": 10,
       "a": "<b>11.9; 138; 1.0; normal.</b>",
       "k": "key",
       "why": "Dehydration and anaemia deepen each hole.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Read the clock",
     "q": "Always 30 to 60 minutes after eating, also while sitting. What does it make you think of?",
     "sec": "glance",
     "teach": "≥ 20 mmHg down (or < 90) within 2 h of a meal: blood pools in the bowel, old/diabetic nerves don't counter it. As common as standing hypotension, seldom looked for. Falls, fainting, stroke.",
     "options": [
      {
       "t": "After eating the blood goes to the bowel, and her vessels don't keep up: the pressure falls after meals",
       "ok": true,
       "why": "The daughter-in-law's diary is worth more than a CT.",
       "ref": "Postprandial hypotension chapter, glance, presentation; mechanism STANDARD"
      },
      {
       "t": "Small strokes",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They don't look at the clock."
      },
      {
       "t": "Normal tiredness after lunch",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One doesn't turn grey and fall down with it."
      },
      {
       "t": "Low sugar",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It was 164 at the very moment of dizziness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prove it",
     "q": "How do you prove it this very day?",
     "sec": "pearls",
     "teach": "Usual meal here: before, then every 15 min for 2 h, sitting. Also lying/standing: both often together. ABPM + diary. Not: only fasting in the morning in the clinic.",
     "options": [
      {
       "t": "Let her eat her usual lunch here and measure every 15 minutes for two hours",
       "ok": true,
       "why": "The cheapest function test in medicine: a plate of rice.",
       "ref": "Postprandial hypotension chapter, glance, invest and pearls; interval STANDARD"
      },
      {
       "t": "Measure once more now, before eating",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It'd be 'good' once again."
      },
      {
       "t": "CT of the head",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It finds no pressure that falls at one."
      },
      {
       "t": "Heart catheter",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nothing speaks for it, and much against it at 79."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablets",
     "q": "Amlodipine and enalapril are taken with breakfast. What do you do?",
     "sec": "pearls",
     "teach": "Not swallow WITH the meal: move to between/late evening, 24-h values decide; reduce one (goal at 79 with falls: ~130–149 is fine). Gliclazide? Water tablets, alpha-blockers, nitrates, benzodiazepine: out if possible. Don't stop everything: stroke.",
     "options": [
      {
       "t": "Move them away from the meal, take one away on trial, and check the 24-hour pressure again",
       "ok": true,
       "why": "At breakfast two pressure reducers met a third: the rice.",
       "ref": "Postprandial hypotension chapter, glance, drugs and pearls; targets STANDARD"
      },
      {
       "t": "Double them, 146 is too high",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The next fall would break her hip."
      },
      {
       "t": "Stop all at once and for ever",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Then the pressure in the night would be too high."
      },
      {
       "t": "Leave them, tablets have nothing to do with it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They deepen the hole by half."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plate",
     "q": "What do you advise for the meal itself?",
     "sec": "manage",
     "teach": "6 SMALL meals instead of 3, half the white rice, more dal/egg/vegetables/cheese; 300–400 mL WATER 10–15 min before (heart ok); no alcohol; food not very hot; 1 h sitting with legs up, then a slow walk. Tea/coffee with it if she sleeps well. Refractory: acarbose 50 mg with the first bite.",
     "options": [
      {
       "t": "Six small meals, less white rice, a large glass of water beforehand, and an hour in the armchair afterwards",
       "ok": true,
       "why": "No tablet more, and two fewer holes in her day.",
       "ref": "Postprandial hypotension chapter, glance, manage and pearls; amounts STANDARD"
      },
      {
       "t": "Skip lunch",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She weighs 48 kg and needs every meal."
      },
      {
       "t": "A large sweet tea when dizzy",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Sugar pulls still more blood into the bowel."
      },
      {
       "t": "Run directly after eating",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She'd fall outside instead of inside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So that no hip breaks",
     "multi": true,
     "q": "What else belongs to it? Select all.",
     "sec": "scenarios",
     "teach": "Fall check: carpet, light, toilet rail, shoes, eyes, strength + balance; vitamin D, bone density/alendronate. If dizzy: sit/lie down, legs up AT ONCE. Family measures 45 min after eating × 1 week. Dizzy 2–3 h after eating + sweat: SUGAR. Fainting without warning, palpitations, injury: at once.",
     "options": [
      {
       "t": "As soon as she turns grey: sit or lie down, legs up",
       "ok": true,
       "why": "Ten seconds of warning are enough, if one uses them.",
       "ref": "Postprandial hypotension chapter, presentation; first aid STANDARD"
      },
      {
       "t": "Make the home safe, exercise balance, and think of her bones",
       "ok": true,
       "why": "The best treated fall is the one without a fracture.",
       "ref": "Postprandial hypotension chapter, complications; falls care STANDARD"
      },
      {
       "t": "The family measures 45 minutes after the meal for a week and writes it down",
       "ok": true,
       "why": "The one who found the diagnosis will also check the treatment.",
       "ref": "Postprandial hypotension chapter, invest; home monitoring STANDARD"
      },
      {
       "t": "Tie her into the chair after meals",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It breaks her dignity, and her bones as well."
      },
      {
       "t": "Fludrocortisone for everyone at once",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It raises lying pressure, and brings water in the legs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Falls or fainting within two hours after eating: measure pressure before and every 15 minutes after a meal.</b></li><li>A fall of 20 or more counts.</li><li>Small meals, little white rice, water before, rest after. Tablets away from the meal.</li><li>Dizzy 2–3 hours later with sweat: check sugar.</li></ul>"
  });

  add({
   "id": "too-many-guests-in-the-bowel-54f",
   "chapter": "sibo",
   "chapterTitle": "Small intestinal bacterial overgrowth (SIBO)",
   "title": "Too many guests in the bowel",
   "teaser": "Her skin is firm, her fingers turn white in the cold, that's been known for ten years. New is the belly: like a drum after every meal, fat stools, eleven kilos gone. B12 is low, folate high. That's an odd pair. Someone's eating with her.",
   "specialty": "Gastroenterology / Rheumatology",
   "hue": 84,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Someone Eats with Her",
   "diagnosis": "Small bowel bacterial overgrowth in systemic sclerosis",
   "patient": "Woman, 54 years, 41 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "112/68",
    "Pulse": "84",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The bowel no longer sweeps. In standing water something grows. Whoever only stops the diarrhoea makes the water stand still."
   },
   "objectives": [
    {
     "t": "See the odd pair: B12 low, folate high",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the guests, and also why they stay",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Feed her safely",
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
   "intro": "<p><b>Systemic sclerosis for ten years.</b> For eight months <b>bloated, five pale greasy stools a day, minus eleven kilos</b>. Takes <b>omeprazole twice daily and codeine syrup</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stool: how often, night, greasy, floating; bloated when after eating; weight course; what she eats; earlier antibiotics: did it get BETTER?; operations; drugs: PPI, opioids, anticholinergics; diabetes; blood; night-blind, bruises, tingling, cramps; vomiting: old food?; TB, HIV",
       "a": "<b>Worse an hour after eating; after an antibiotic for bronchitis three good weeks; sees badly at dusk; feet tingle.</b>",
       "k": "key",
       "min": 1,
       "why": "'Three good weeks' was the test, only nobody asked.",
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
       "t": "BMI, temples; belly: drum, splashing, lump; skin, fingertips; feet: vibration; eyes; swelling; pressure",
       "a": "<b>BMI 17.1; belly like a drum, not tender; vibration at the toes reduced; ankles slightly swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "A splashing belly with vomiting would be a bowel standing still.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "B12, folate, blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>B12 118 (low); folate over 20 (high); Hb 9.9, MCV 106.</b>",
       "k": "key",
       "why": "Bacteria eat B12 and make folate: hardly anything else does both.",
       "sec": "invest"
      },
      {
       "t": "Albumin, phosphate, magnesium, INR, ferritin, vitamins A, D",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.6; 2.3; 1.4; 1.5; 12; A and D low.</b>",
       "k": "key",
       "why": "Fat-soluble vitamins are missing. K: bleeding. A: night blindness.",
       "sec": "invest"
      },
      {
       "t": "Coeliac test, stool for Giardia, elastase, HIV, TSH",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative, normal.</b>",
       "k": "key",
       "why": "Similar bellies, other treatment. Giardia especially here.",
       "sec": "invest"
      },
      {
       "t": "Glucose breath test (75 g)",
       "tier": 2,
       "tat": 60,
       "a": "<b>Hydrogen +38 ppm after 45 minutes.</b>",
       "k": "key",
       "why": "From 20 up it counts. Without a device: treat on trial.",
       "sec": "invest"
      },
      {
       "t": "CT/MR of the small bowel",
       "tier": 2,
       "tat": 30,
       "a": "<b>Wide, sluggish loops, no narrow place, no tumour.</b>",
       "k": "key",
       "why": "A narrow place would be cured by a surgeon, not by an antibiotic.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The odd pair",
     "q": "B12 low, folate high, bloated, fat stools, a sluggish bowel. What's happening?",
     "sec": "presentation",
     "teach": "SIBO: bacteria in the small bowel: eat B12, produce folate, break bile acids (fat stool), gas. Why: scleroderma, diabetes, blind loop, narrow place, opioids, PPI, old age. 13% of healthy: test positive: only with fitting picture.",
     "options": [
      {
       "t": "Too many bacteria are living in her small bowel, because it no longer empties itself. They eat her food before she does",
       "ok": true,
       "why": "Eleven kilos went to uninvited guests.",
       "ref": "SIBO chapter, glance, presentation, ddx; mechanism STANDARD"
      },
      {
       "t": "Irritable bowel",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It doesn't take eleven kilos."
      },
      {
       "t": "She eats too little",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She eats, and it doesn't reach her."
      },
      {
       "t": "Pernicious anaemia alone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Folate would be normal, and the stool not greasy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you give, and for how long?",
     "sec": "manage",
     "teach": "Rifaximin 550 mg × 3 for 14 days. Not here: ciprofloxacin 500 mg × 2 or amoxicillin-clavulanate 625 mg × 3 or metronidazole 400 mg × 3 (feet tingle: nerve damage: not her), 7–14 days. Success = stool, weight, not the test. Scleroderma: often returns: ROTATE, e.g. 1 week a month.",
     "options": [
      {
       "t": "Rifaximin 550 mg three times daily for two weeks. If unobtainable, ciprofloxacin or amoxicillin-clavulanate",
       "ok": true,
       "why": "Already on day five the drum is quieter.",
       "ref": "SIBO chapter, glance, manage and drugs; alternative doses STANDARD"
      },
      {
       "t": "Loperamide and codeine until the stool is firm",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The standing water would stand even more still."
      },
      {
       "t": "Metronidazole for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Her tingling feet would become numb."
      },
      {
       "t": "Probiotics, still more bacteria",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The house is already full."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why they stay",
     "q": "What on her list feeds the guests?",
     "sec": "manage",
     "teach": "CODEINE: stop slowly. PPI × 2: she needs it for the gullet: lowest dose. Anticholinergics away. Prokinetic: octreotide 50 µg s.c. in the evening (scleroderma), prucalopride 1–2 mg, erythromycin 125–250 mg short (QT!). Recurs: look for a narrow place/pouches.",
     "options": [
      {
       "t": "Codeine away, the acid blocker as low as her gullet allows, and a drug that lets the bowel sweep again",
       "ok": true,
       "why": "Whoever only clears out, clears out every month.",
       "ref": "SIBO chapter, manage, scenarios and pearls; prokinetic examples STANDARD"
      },
      {
       "t": "Nothing, the antibiotic suffices",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In four weeks everyone would be back."
      },
      {
       "t": "Omeprazole three times daily",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Acid is the doorman who keeps the germs out."
      },
      {
       "t": "Remove the small bowel",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She'd starve without her small bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feed her",
     "q": "BMI 17.1, phosphate 2.3, magnesium 1.4, hardly eaten for weeks. 'As many calories as possible, from today!'",
     "sec": "pearls",
     "teach": "REFEEDING: thiamine 200–300 mg/day BEFORE; start 10–15 kcal/kg = 410–615 kcal, up over 5–7 days; phosphate, potassium, magnesium daily. B12 1 mg IM every other day until the nerves improve no further, then every 2 months – NEVER folate alone. Vitamin A, D, E, K; MCT fat; small meals.",
     "options": [
      {
       "t": "Slowly: thiamine first, about 10 to 15 kcal per kilo, up over a week, measure salts daily. B12 by injection",
       "ok": true,
       "why": "A starving body mustn't be flooded.",
       "ref": "SIBO chapter, manage and pearls (B12, nutrition); refeeding plan STANDARD"
      },
      {
       "t": "2,500 kcal by tube today",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Phosphate would plunge, and her heart stop."
      },
      {
       "t": "Folic acid 5 mg because of the large cells",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She has too much of it. The nerves would go on dying."
      },
      {
       "t": "B12 tablets, low dose",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The guests would eat them first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next year",
     "multi": true,
     "q": "What do you agree on with her? Select all.",
     "sec": "scenarios",
     "teach": "Weight weekly; −2 kg/bloating: next course, other antibiotic. B12 every 2–3 months for life; vitamins yearly. Vomiting + drum belly + no wind = pseudo-obstruction: ward. Scleroderma: pressure (kidney), lung, heart yearly; no high steroid. C. difficile: diarrhoea after the course.",
     "options": [
      {
       "t": "Weigh every week. If it falls and the drum returns, the next course with a different antibiotic",
       "ok": true,
       "why": "She'll recognise it earlier than any test.",
       "ref": "SIBO chapter, manage and scenarios (rotate); trigger STANDARD"
      },
      {
       "t": "B12 regularly by injection, and vitamins A, D and K checked",
       "ok": true,
       "why": "The feet tingle less only after months.",
       "ref": "SIBO chapter, manage and pearls; interval STANDARD"
      },
      {
       "t": "Come at once with vomiting, a hard round belly and no wind",
       "ok": true,
       "why": "Then the bowel is standing still.",
       "ref": "SIBO chapter, complications; warning signs STANDARD"
      },
      {
       "t": "A breath test for each family member",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "In healthy people it only makes false alarms."
      },
      {
       "t": "Prednisolone 60 mg for the bowel",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "In scleroderma it can bring down the kidneys."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>B12 low AND folate high, bloating, fat stools, sluggish bowel: too many bacteria in the small bowel.</b></li><li>Rifaximin 550 mg × 3 for 14 days, rotate if it returns.</li><li>Remove the cause: opioids, too much acid blocker, a narrow place.</li><li>B12 by injection. Feed slowly, thiamine first.</li></ul>"
  });

  add({
   "id": "the-bump-below-the-knee-13m",
   "chapter": "osgood-schlatter",
   "chapterTitle": "Osgood-Schlatter disease",
   "title": "The bump below the knee",
   "teaser": "He's grown nine centimetres since last summer, and plays football every day. Below both kneecaps a bump that hurts. The coach says six months' break, the uncle says injection, the internet says tumour. All three are wrong. Though the third question was a good one.",
   "specialty": "Orthopaedics / Child and adolescent",
   "hue": 72,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Bones Grow Faster",
   "diagnosis": "Osgood–Schlatter disease",
   "patient": "Boy, 13 years, 46 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Forbid everything, and you take away his friends for a harmless thing. Wave everything through, and one day you overlook a bone tumour, a torn-off bone, or a slipped hip."
   },
   "objectives": [
    {
     "t": "Make the diagnosis with one finger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know four pains that are something else",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep him in the game",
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
   "intro": "<p><b>Pain in front below both knees when jumping, kneeling and on stairs for three months.</b> <b>At rest and at night no pain.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE with one finger; when: running, jumping, kneeling, stairs; NIGHT, rest?; one side/both; swelling, fever, weight; sudden with a crack?; giving way, locking; hip, groin, limping; growth; sport hours, new shoes, new pitch; what does he fear",
       "a": "<b>Points to the bump; only with sport and at prayer; both sides; +9 cm in a year; training doubled for the tournament; googled 'bone cancer'.</b>",
       "k": "key",
       "min": 1,
       "why": "Whoever asks about the fear treats half of it.",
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
       "t": "Bump: press; knee: fluid, bend, stretch, ligaments; raise the leg stretched; heel to buttock (tight thigh?); HIP: turn inwards!; walk, squat; skin, warmth",
       "a": "<b>Both bumps tender and thick; knee dry and free; raises the leg well; thigh muscles tight; hips free.</b>",
       "k": "key",
       "min": 1,
       "why": "Knee pain and a hip that won't turn inwards: slipped hip head.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray? Only with: night pain, one side + swelling, fever, accident, no improvement",
       "tier": 2,
       "tat": 15,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "The diagnosis is under your finger. No radiation for reassurance.",
       "sec": "invest"
      },
      {
       "t": "Blood tests",
       "tier": 3,
       "tat": 10,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Well, no fever, both sides, only with sport.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One finger",
     "q": "Pain exactly at the bump below the kneecap, only with sport, growth spurt. What is it?",
     "sec": "glance",
     "teach": "Pull of the thigh muscle on the growth zone of the shin: bones grow faster than muscles. Boys 12–15, girls 8–12. Up to 1/3 both sides. Self-limiting; ~90% well with simple measures. No X-ray.",
     "options": [
      {
       "t": "Osgood–Schlatter: the thigh muscle pulls on the bone that's just growing. It's harmless, and ends with growth",
       "ok": true,
       "why": "The bone grew, the muscle hasn't yet caught up.",
       "ref": "Osgood–Schlatter chapter, glance, presentation; mechanism STANDARD"
      },
      {
       "t": "Rheumatism",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No swollen joint, no morning stiffness."
      },
      {
       "t": "A bone tumour",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Not on both sides, and not only with sport."
      },
      {
       "t": "Torn cruciate ligament",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The knee is dry and firm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The good question",
     "q": "Four other children. Which one needs an X-ray TODAY?",
     "sec": "ddx",
     "teach": "1 Night/rest pain, one side, swelling, weight: TUMOUR/infection. 2 Crack on jumping, can't raise the leg: bone TORN OFF: surgeon. 3 Limp, knee/thigh pain, hip won't turn in: SLIPPED HIP: no more steps! 4 Fever, hot, won't move: PUS.",
     "options": [
      {
       "t": "The girl of 11 with pain in one knee, who wakes at night from it and has a swelling above it",
       "ok": true,
       "why": "Pain at night on one side is another language.",
       "ref": "Osgood–Schlatter chapter, ddx, scenarios and pearls; four alarms summarised STANDARD"
      },
      {
       "t": "The boy with pain at the kneecap after climbing stairs, both sides",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It's the kneecap. Exercises, no X-ray."
      },
      {
       "t": "The boy whose heels hurt after football",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The same principle at the heel."
      },
      {
       "t": "None, children always have growing pains",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "So a slipped hip comes too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tournament",
     "q": "In three weeks there's a tournament. The coach: 'Six months' break.' What do you say?",
     "sec": "manage",
     "teach": "PAIN guides: up to 2–3 of 10 during and after ok, gone by next morning. Halve jumping/sprints for 2–4 weeks, swim, cycle. No complete ban: weaker, sad, comes back worse. More pain: one step back.",
     "options": [
      {
       "t": "'He may play, as long as the pain stays at 2 to 3 of 10 and has gone by next morning. Halve training for some weeks'",
       "ok": true,
       "why": "He grins for the first time today.",
       "ref": "Osgood–Schlatter chapter, glance, manage, scenarios and pearls; step-down STANDARD"
      },
      {
       "t": "Six months without any sport",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He'd lose strength, friends and joy."
      },
      {
       "t": "Grit his teeth, 9 of 10 is fine",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At 9 of 10 the bone could tear off."
      },
      {
       "t": "Plaster cast for both legs",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It'd make thin legs, not healthy ones."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The injection",
     "q": "The uncle knows someone who injects cortisone into the bump. What do you say, and what helps instead?",
     "sec": "drugs",
     "teach": "NO cortisone (tendon weak, skin thin, no benefit), no surgery while growing. DO: ice 10–15 min after sport (cloth between), stretch thigh front + back 3 × 30 s daily, strengthen thigh/hip, pad for kneeling, ibuprofen 5–10 mg/kg = 200–400 mg with food for a few days.",
     "options": [
      {
       "t": "No injection. Ice after sport, stretch and strengthen the thigh daily, a pad for kneeling. Ibuprofen 400 mg for a few bad days",
       "ok": true,
       "why": "For prayer a thick cushion is enough.",
       "ref": "Osgood–Schlatter chapter, glance, manage, drugs and pearls; amounts STANDARD"
      },
      {
       "t": "One injection before the tournament is all right",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It could cost him the tendon."
      },
      {
       "t": "Ibuprofen three times daily until he's fully grown",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Three years of stomach and kidney for a bump."
      },
      {
       "t": "Operate on the bump now",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The growth zone would be injured."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What remains",
     "multi": true,
     "q": "What do you tell him and his mother for the road? Select all.",
     "sec": "scenarios",
     "teach": "Lasts months, comes and goes, up to 1–2 years; the BUMP stays, painlessly. Not cancer, knee isn't damaged. COME: night pain, swelling, fever, crack/can't raise the leg, limp or hip. After growth still painful: X-ray (small loose bone). Say to the coach.",
     "options": [
      {
       "t": "'It isn't cancer, and your knee won't be damaged. The bump may stay, the pain goes'",
       "ok": true,
       "why": "Now he admits he's been awake for three nights with it.",
       "ref": "Osgood–Schlatter chapter, glance and manage; course details STANDARD"
      },
      {
       "t": "Come with night pain, swelling, limping, or after a crack when the leg can't be raised",
       "ok": true,
       "why": "This one card catches the four dangerous ones.",
       "ref": "Osgood–Schlatter chapter, ddx and scenarios; card STANDARD"
      },
      {
       "t": "Pain long after the end of growth: then an X-ray",
       "ok": true,
       "why": "Sometimes a little bone has stayed loose.",
       "ref": "Osgood–Schlatter chapter, manage and populations"
      },
      {
       "t": "X-ray every three months",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Radiation on a growth zone, and no answer."
      },
      {
       "t": "Give up football for ever",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For a harmless bump, for a whole life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Growth spurt, sport, pain exactly at the bump below the kneecap: Osgood–Schlatter. No X-ray.</b></li><li>Night pain, one-sided swelling, crack, fever or stiff hip: X-ray today.</li><li>Pain up to 2–3 of 10 is allowed. No complete ban on sport.</li><li>Never cortisone into it. Stretch, strengthen, ice, pad.</li></ul>"
  });

  add({
   "id": "the-swelling-that-wanders-34m",
   "chapter": "gnathostomiasis",
   "chapterTitle": "Gnathostomiasis",
   "title": "The swelling that wanders",
   "teaser": "In March it was at the ribs. In May at the shoulder. Now it's on the forearm, warm and itching, and in five days it'll be gone. 'Allergy,' said four doctors. He cooked in Bangkok for three years, and tasted the raw fish salad every day.",
   "specialty": "Infectious diseases",
   "hue": 124,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "It Moves House",
   "diagnosis": "Gnathostomiasis (a wandering fish worm)",
   "patient": "Man, 34 years, 66 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "BP": "122/76",
    "Pulse": "74"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Under the skin it's a nuisance. But the same worm can creep along a nerve into the spinal cord. The first sign is a pain like lightning."
   },
   "objectives": [
    {
     "t": "Not call a wandering swelling an allergy",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask the one question about food",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the emergency when it reaches a nerve",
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
   "intro": "<p><b>For six months a hand-sized itching swelling that disappears after a week and comes back somewhere else.</b> <b>Came home from Thailand eight months ago.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Where, how long, always ONE place at a time?; itch, pain, a line under the skin; raw/fermented fish, eel, frog, chicken; Thailand, Laos, Vietnam, Japan, Mexico; walking barefoot (strongyloides); PAIN shooting along a nerve; legs, bladder, vision, headache; antihistamine helped?; drugs; others at the table",
       "a": "<b>Raw fish salad daily until eight months ago; always one place; cetirizine did nothing; no nerve pain; a colleague had it too.</b>",
       "k": "key",
       "min": 1,
       "why": "Hives come in dozens and go within a day. This is one, and stays a week.",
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
       "t": "Swelling: size, warm, line, point in the middle; the rest of the skin, buttocks; nodes; nerves: strength, reflexes, feeling on the trunk; eyes",
       "a": "<b>8 cm, warm, firm, itches; from its edge a red line of 3 cm; nerves and eyes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The red line is the path it crawled.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count with eosinophils",
       "tier": 1,
       "tat": 10,
       "a": "<b>Eosinophils 31% (3,700).</b>",
       "k": "key",
       "why": "So many: worm until the opposite is proven.",
       "sec": "invest"
      },
      {
       "t": "Stool × 3, strongyloides test",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It lives in the tissue, not in the bowel: never eggs in the stool.",
       "sec": "invest"
      },
      {
       "t": "Antibody test for gnathostoma (24 kDa band, abroad)",
       "tier": 2,
       "tat": 20,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "May take weeks. With this history one starts before it.",
       "sec": "invest"
      },
      {
       "t": "MRI of spine/brain, eye doctor: ONLY with nerve pain, weakness, headache, visual trouble",
       "tier": 2,
       "tat": 40,
       "a": "<b>Not needed today.</b>",
       "k": "key",
       "why": "But know the numbers of both.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why not allergy",
     "q": "What speaks against allergy, for a worm?",
     "sec": "glance",
     "teach": "ONE wandering swelling, days to weeks, itch, a line + eosinophils > 5–30% + raw fish/frog/eel = gnathostoma. Others: sparganum (slow lump), larva migrans (feet, line only), strongyloides (buttocks, fast line), Loa loa (Africa). Angio-oedema: hours, lips.",
     "options": [
      {
       "t": "It wanders, stays a week, leaves a line, and he ate raw freshwater fish. With 31% eosinophils",
       "ok": true,
       "why": "Four doctors looked at the arm, none asked about the plate.",
       "ref": "Gnathostomiasis chapter, glance, presentation, ddx and pearls; contrasts STANDARD"
      },
      {
       "t": "Nothing, more cetirizine",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "For six months it hasn't impressed the worm."
      },
      {
       "t": "Bacterial skin infection: flucloxacillin",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It doesn't move from rib to arm."
      },
      {
       "t": "Blood clots in the veins",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They don't itch or wander so."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "66 kg, nerves and eyes well. What do you give?",
     "sec": "manage",
     "teach": "Albendazole 400 mg × 2 with FAT food, 21 days; or ivermectin 200 µg/kg = 13 mg, so 12 mg on day 1 + 2. Liver values, blood count week 2. The worm may come to the skin: catch it. Swelling flares briefly. Eosinophils after 3, 6 months; relapse: repeat/both.",
     "options": [
      {
       "t": "Albendazole 400 mg twice daily with fatty food for 21 days, with a check of liver and blood",
       "ok": true,
       "why": "With butter tea more of it gets into the body.",
       "ref": "Gnathostomiasis chapter, glance, manage and drugs; ivermectin dose and monitoring STANDARD"
      },
      {
       "t": "Albendazole 400 mg once, as at school",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It chases bowel worms, not this one."
      },
      {
       "t": "Cut into the swelling and search",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The worm has long moved on."
      },
      {
       "t": "Prednisolone alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The swelling goes, the worm wanders on unseen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Like lightning",
     "q": "His former colleague rings: for three days lightning pains around the chest, since this morning weak legs and no urine. What do you do?",
     "sec": "scenarios",
     "teach": "Worm in the nerve root/spinal cord: EMERGENCY: MRI spine + brain today, lumbar puncture (bloody/yellow, eosinophils), catheter; prednisolone 60 mg/dexamethasone FIRST, then albendazole with a specialist (dying worm swells). Brain: bleeding possible: CT. Look for other causes: abscess, compression.",
     "options": [
      {
       "t": "Hospital at once: MRI of the spine today, catheter, steroid, and a specialist before the worm drug",
       "ok": true,
       "why": "The worm has found the nerve and is following it.",
       "ref": "Gnathostomiasis chapter, glance, presentation, manage, scenarios and pearls; order STANDARD"
      },
      {
       "t": "Shingles: he should wait for the blisters",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It doesn't take away his legs and bladder."
      },
      {
       "t": "Albendazole by post",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A worm dying in the spinal cord swells."
      },
      {
       "t": "Back pain: diclofenac",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Tomorrow he'd perhaps be paralysed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His wife",
     "q": "His wife is eight weeks pregnant and has the same swelling, no nerve signs. What do you do?",
     "sec": "populations",
     "teach": "ALBENDAZOLE: defer in pregnancy where possible, above all 1st trimester. Skin only: explain, watch, cool, cetirizine; accessible worm out; ivermectin after the 1st trimester only by a specialist. Nerve/eye signs: treat at once: weigh up. Did she eat it or breastfeeding: ask.",
     "options": [
      {
       "t": "Wait with albendazole in early pregnancy, watch her closely, and act at once with nerve or eye signs",
       "ok": true,
       "why": "Now the danger of the tablet is greater than that of the itch.",
       "ref": "Gnathostomiasis chapter, populations; interim plan STANDARD"
      },
      {
       "t": "The same 21 days of albendazole",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "In the first weeks one avoids it."
      },
      {
       "t": "End the pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The worm in the skin doesn't demand that."
      },
      {
       "t": "Send her away, it's only an itch",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She must know which signs are dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So that nobody eats it",
     "multi": true,
     "q": "What do you pass on? Select all.",
     "sec": "manage",
     "teach": "COOK through (≥ 63–70 °C) or freeze −20 °C for 7 days. Lemon, vinegar, chilli, alcohol, fermenting do NOT kill it. Gloves with raw freshwater fish; clean water. Colleagues, family: ask. Back: liver, blood count, swelling diary. Raw fish also: liver fluke → bile duct cancer.",
     "options": [
      {
       "t": "Lemon, chilli and vinegar don't kill the worm. Only cooking through, or deep freezing for days",
       "ok": true,
       "why": "The salad looks 'cooked' in lemon. The worm isn't.",
       "ref": "Gnathostomiasis chapter, manage (prevention); temperatures STANDARD"
      },
      {
       "t": "Lightning pain, weak legs, severe headache or bad vision: emergency, at any time",
       "ok": true,
       "why": "He'll tell it to everyone who ate with him.",
       "ref": "Gnathostomiasis chapter, glance, presentation and pearls"
      },
      {
       "t": "Blood count again after three and six months, since it can return",
       "ok": true,
       "why": "One treatment isn't enough for everyone.",
       "ref": "Gnathostomiasis chapter, scenarios (relapse); schedule STANDARD"
      },
      {
       "t": "The family should keep its distance: contagious",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It doesn't go from person to person."
      },
      {
       "t": "Never again eat fish",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Cooked it's good and healthy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>ONE itching swelling that wanders, with high eosinophils: ask about raw freshwater fish.</b></li><li>Albendazole 400 mg × 2 for 21 days. Never found in the stool.</li><li>Lightning nerve pain or weak legs: MRI today, steroid first.</li><li>Lemon and chilli don't kill the worm, heat does.</li></ul>"
  });
})();
