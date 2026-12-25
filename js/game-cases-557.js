/* Clinical Quest cases, set 557 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "tea-rice-and-a-second-try-31f",
   "chapter": "folate-deficiency",
   "chapterTitle": "Folate deficiency",
   "title": "Before they try again",
   "teaser": "She climbs one flight of stairs and has to sit down. Her tongue burns. Two years ago she lost a baby whose skull had not closed. Next month, she and her husband want to try again. Nobody has told her that the next month matters most.",
   "specialty": "Blood and pregnancy planning",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Month Early",
   "diagnosis": "Folate deficiency anaemia in a woman planning pregnancy",
   "patient": "Woman, 31 years, 48 kg",
   "setting": "District hospital, Trashigang",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "98",
    "BP": "104/62",
    "SpO2": "97%",
    "RR": "18"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "One cheap tablet treats her blood and protects the next baby, but only if it starts before the pregnancy, and only after one other vitamin has been checked."
   },
   "objectives": [
    {
     "t": "Read large red cells",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Check B12 before giving folic acid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the right dose before conception",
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
   "intro": "<p><b>Tired and breathless on stairs for three months, sore red tongue.</b> Lives on tea, white rice and potatoes. <b>Takes phenytoin for epilepsy since she was 19.</b> Her first baby died of an open skull.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Food in the last week, greens, eggs, meat; ara; stool, weight, bloating (coeliac); periods, bleeding, pregnant now?; earlier babies; drugs: epilepsy, methotrexate, co-trimoxazole; numb feet, unsteady, memory (B12); jaundice, family anaemia; last fit",
       "a": "<b>No greens for months, eggs once a week; no ara; periods normal, last one 6 days ago; feet not numb, walks steadily; no fit for four years.</b>",
       "k": "key",
       "min": 1,
       "why": "Phenytoin and a poor diet both lower folate. Numb feet would point to B12.",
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
       "t": "Conjunctiva, tongue, corners of the mouth, eyes yellow?; heart, neck veins, ankles; spleen; vibration sense at the big toe, standing with eyes closed, reflexes; skin rash of coeliac; gums (phenytoin)",
       "a": "<b>Pale, tongue smooth and red, faint yellow tinge; vibration and balance normal; no swelling; spleen not felt; gums a little thick.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal nerves are comforting. They don't replace the B12 test.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and film",
       "tier": 1,
       "tat": 30,
       "a": "<b>Hb 7.8 g/dL; MCV 114; white cells 3,400; platelets 118,000; large cells, neutrophils with six lobes.</b>",
       "k": "key",
       "why": "Many-lobed neutrophils mean the marrow lacks folate or B12.",
       "sec": "invest"
      },
      {
       "t": "Vitamin B12 and folate, taken before the first tablet",
       "tier": 2,
       "tat": 2880,
       "a": "<b>B12 340 pg/mL (normal); serum folate 1.6 ng/mL (low).</b>",
       "k": "key",
       "why": "Folate changes with the last meal, B12 doesn't. You need both.",
       "sec": "invest"
      },
      {
       "t": "Bilirubin, LDH, reticulocytes",
       "tier": 1,
       "tat": 60,
       "a": "<b>Bilirubin 1.7; LDH 890; reticulocytes low.</b>",
       "k": "key",
       "why": "Red cells die inside the marrow before they get out.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It changes everything: drugs, dose and hurry.",
       "sec": "invest"
      },
      {
       "t": "Thyroid, liver values, coeliac antibodies",
       "tier": 2,
       "tat": 2880,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Other reasons for large cells or poor uptake.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The big cells",
     "q": "MCV 114, neutrophils with six lobes, low white cells and platelets. What does the marrow lack?",
     "sec": "ddx",
     "teach": "MCV > 100 + MANY-LOBED NEUTROPHILS = lack of FOLATE or B12. Stores: folate 3–4 MONTHS, B12 years. LARGE cells without lobes: ara, liver, thyroid, drugs, marrow disease. LOW MCV: iron, thalassaemia. Mild yellow colour comes from cells dying in the marrow.",
     "options": [
      {
       "t": "Folate or vitamin B12, and her food and phenytoin point to folate",
       "ok": true,
       "why": "Months without greens empty the stores.",
       "ref": "Folate chapter, glance, subtitle, ddx"
      },
      {
       "t": "Iron: give iron tablets for three months",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Iron deficiency makes SMALL cells. These are large."
      },
      {
       "t": "Leukaemia, as all three cell lines are low",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It's possible, but the many-lobed cells fit a lack of vitamins much better."
      },
      {
       "t": "Thalassaemia: test the family",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "There too the cells are small."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First things first",
     "q": "The folic acid is on the table. The B12 result comes in two days. What do you do?",
     "sec": "pearls",
     "teach": "NEVER give folic acid ALONE while B12 is unknown: the blood improves, but the spinal cord goes on dying (numb feet, unsteady walk). DRAW both, THEN start. Must start NOW and B12 unknown: give B12 1 mg into the muscle as well (STANDARD). Hb 7.8, stable, not pregnant: NO transfusion.",
     "options": [
      {
       "t": "Draw B12 and folate now. If the start can't wait, give B12 with the folic acid",
       "ok": true,
       "why": "The blood sample costs nothing. A damaged cord can be for life.",
       "ref": "Folate chapter, subtitle, scenarios, pearls; B12 dose STANDARD"
      },
      {
       "t": "Folic acid at once, B12 isn't interesting",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "If B12 were low, her cord would pay for it."
      },
      {
       "t": "Two units of blood today",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "She is stable. In a few weeks the tablets will do it."
      },
      {
       "t": "Wait for the results and send her home for a month",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "She lives far away and wants to conceive. Keep hold of her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The dose",
     "q": "B12 is normal, folate very low. Which prescription?",
     "sec": "drugs",
     "teach": "TREATMENT: folic acid 5 mg ONCE daily for 4 MONTHS, longer if the cause remains (phenytoin, haemolysis: lifelong). RESPONSE: reticulocytes rise in 5–7 days, Hb by about 1 g/dL a WEEK. POTASSIUM may fall in the first days in severe anaemia. FOOD: greens, lentils, eggs; short cooking. PHENYTOIN level can fall: watch for fits.",
     "options": [
      {
       "t": "Folic acid 5 mg once daily for at least four months, blood count in two to four weeks",
       "ok": true,
       "why": "As phenytoin continues, she'll probably need it longer.",
       "ref": "Folate chapter, subtitle, drugs, followup"
      },
      {
       "t": "Folic acid 400 micrograms daily",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "That prevents. It doesn't fill empty stores, and is too little for her baby."
      },
      {
       "t": "Folic acid 50 mg daily",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Ten times too much helps no more, and can disturb phenytoin."
      },
      {
       "t": "Vitamin B12 injections alone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Her B12 is normal. Folate is what's missing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the baby",
     "multi": true,
     "q": "She asks, 'What must I do so that it doesn't happen again?' Select all that apply.",
     "sec": "populations",
     "teach": "SPINE AND SKULL close by day 28, often before the test is positive. EVERY woman: 400 µg daily from at least 1 month BEFORE until 12 weeks. HIGH RISK 5 mg: earlier baby with such a defect, epilepsy drugs, diabetes, BMI ≥ 30, thalassaemia, sickle cell, coeliac. VALPROATE is the most dangerous; never stop an epilepsy drug abruptly.",
     "options": [
      {
       "t": "Folic acid 5 mg daily now, and right through to 12 weeks of pregnancy",
       "ok": true,
       "why": "Earlier affected baby and an epilepsy drug: twice at high risk.",
       "ref": "Folate chapter, subtitle, qbank (high-dose indications)"
      },
      {
       "t": "Wait with the pregnancy until the blood has recovered and the tablets have run for at least a month",
       "ok": true,
       "why": "Safer for her and for the baby.",
       "ref": "Folate chapter, subtitle (from at least 1 month before), pearls"
      },
      {
       "t": "See the epilepsy doctor before conceiving, and don't stop phenytoin on her own",
       "ok": true,
       "why": "A fit in pregnancy endangers both. A change needs a plan.",
       "ref": "Folate chapter, scenarios (review drug); epilepsy advice STANDARD"
      },
      {
       "t": "Start the tablets once the test is positive",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "By then the spine has already closed, or hasn't."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three weeks on",
     "q": "Hb 7.8 to 8.0 only, reticulocytes still low. She swears she takes the tablets. What do you think of?",
     "sec": "followup",
     "teach": "NO RISE after 3 weeks: 1 taken? (count the tablets). 2 IRON short as well: marrow uses it up, check ferritin (common!). 3 B12 after all. 4 not absorbed (coeliac, sprue). 5 blood loss, infection. 6 another marrow disease: marrow test. EXPECTED would be about 3 g/dL in 3 weeks.",
     "options": [
      {
       "t": "Count the tablets with her, check iron stores, repeat B12, and look for poor absorption",
       "ok": true,
       "why": "Iron deficiency often hides behind the large cells.",
       "ref": "Folate chapter, followup, invest, subtitle (Hb rises 1 g/dL a week); iron STANDARD"
      },
      {
       "t": "Double the dose of folic acid",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "5 mg is already far above the need."
      },
      {
       "t": "Carry on for four months, then look again",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Something is wrong. Four months would be lost."
      },
      {
       "t": "Steroids for the marrow",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "There's no reason for them, and they hide what's behind it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Large cells, small tablet, right time.</b></li><li>MCV over 100 with many-lobed neutrophils: folate or B12. Draw both before the first tablet.</li><li>Folic acid 5 mg daily for four months. Hb should rise by about 1 g/dL a week.</li><li>Before pregnancy: 400 micrograms for all, 5 mg for high risk, from at least one month before until 12 weeks.</li><li>Never stop an epilepsy drug abruptly.</li></ul>"
  });

  add({
   "id": "always-at-the-second-kilometre-21m",
   "chapter": "chronic-exertional-compartment-syndrome",
   "chapterTitle": "Chronic exertional compartment syndrome (CECS)",
   "title": "Always at the second kilometre",
   "teaser": "Every morning run ends for him at the same tree. His shins turn to stone, and his feet begin to slap the ground. Ten minutes on the wall, and he's fine. His instructor calls it laziness. His X-ray is normal.",
   "specialty": "Sports and army medicine",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Tree at Two Kilometres",
   "diagnosis": "Chronic exertional compartment syndrome of both lower legs",
   "patient": "Man, 21 years, 62 kg",
   "setting": "Army hospital, Lungtenphu",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "58",
    "BP": "118/72",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "At rest you will find nothing. The story makes the diagnosis: same distance, same pain, same relief. Two dangerous twins must be excluded first, bone and artery."
   },
   "objectives": [
    {
     "t": "Recognise the pattern by distance and rest",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude stress fracture and a trapped artery",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Tell this from the acute emergency",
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
   "intro": "<p><b>Both shins tight and burning after two kilometres, for four months.</b> <b>Gone after ten minutes of rest.</b> The top of the foot tingles. No pain at night. No injury.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When does it start (distance, minutes), always the same?; how long until it's gone; which side, front or back; tingling, foot slapping; night or morning pain, one sore spot; cold foot; training: how much more lately, shoes, ground; injury, fever, back pain; painkillers",
       "a": "<b>Always at 2 km, both sides, front; gone after 10 minutes; tingling between big and second toe; no night pain; distance doubled since entering the army.</b>",
       "k": "key",
       "min": 1,
       "why": "Tingling between the first two toes belongs to the nerve in the FRONT compartment.",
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
       "t": "At REST: press along the bone (one spot?), muscle bulges, power of the big toe, feeling; pulses with the knee straight and foot pushed down; THEN let him run until it hurts, and examine again at once",
       "a": "<b>At rest all normal, bone not tender, pulses stay when the foot is pushed down. After 2 km: both front shins hard, big toe lifts weakly, pulses good.</b>",
       "k": "key",
       "min": 1,
       "why": "Examine him at the tree, not on the couch.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of both lower legs",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It misses early stress fractures. It isn't proof.",
       "sec": "invest"
      },
      {
       "t": "MRI of the lower legs",
       "tier": 3,
       "tat": 1440,
       "a": "<b>No bone swelling, no stress fracture.</b>",
       "k": "key",
       "why": "It excludes the bone as the cause.",
       "sec": "invest"
      },
      {
       "t": "Pressure in the front compartment, before and after running",
       "tier": 3,
       "tat": 60,
       "a": "<b>Before 18; after 1 minute 44; after 5 minutes 27 mmHg.</b>",
       "k": "key",
       "why": "Limits: 15 before, 30 after one minute, 20 after five. One is enough, he exceeds all three.",
       "sec": "invest"
      },
      {
       "t": "Ankle pressure index and artery ultrasound, foot neutral and pushed down",
       "tier": 2,
       "tat": 45,
       "a": "<b>1.1; flow stays free in both positions.</b>",
       "k": "key",
       "why": "It excludes a trapped knee artery.",
       "sec": "invest"
      },
      {
       "t": "Muscle enzyme (CK) and urine colour",
       "tier": 1,
       "tat": 60,
       "a": "<b>CK 240; urine clear.</b>",
       "k": "key",
       "why": "Dark urine after a run would mean muscle breakdown.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The story",
     "q": "Same distance, both sides, gone after ten minutes, no sore spot. What fits best?",
     "sec": "presentation",
     "teach": "EXERTIONAL COMPARTMENT: same point every time, tight, gone in 10–30 MIN, often both sides (70–80%). STRESS FRACTURE: ONE sore spot, pain also at rest and at night. SHIN SPLINTS: long sore edge on the inner side, worse at the start and after. TRAPPED KNEE ARTERY: calf, cold foot, pulse goes when the foot is pushed down.",
     "options": [
      {
       "t": "Pressure rising in the muscle compartment under load",
       "ok": true,
       "why": "The muscle swells, its sheath doesn't give, and rest solves it.",
       "ref": "CECS chapter, glance, presentation, patho"
      },
      {
       "t": "Laziness: discipline and more running",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "His foot slaps because the nerve is squeezed."
      },
      {
       "t": "Shin splints: that's what everybody has",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The bone edge isn't sore, and he's free of pain between runs."
      },
      {
       "t": "Stress fracture: plaster for six weeks",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "No sore spot, no night pain, on both sides, MRI clean."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The twins",
     "multi": true,
     "q": "Which steps exclude the dangerous twins? Select all that apply.",
     "sec": "ddx",
     "teach": "BONE: press the shin finger by finger; X-ray may be normal for 2–3 weeks: MRI. FRONT of the shin bone and hip neck fractures can break right through: no running. ARTERY: pulses with foot pushed down, ankle index after running, ultrasound; young with calf pain = POPLITEAL ENTRAPMENT until disproved.",
     "options": [
      {
       "t": "Press along the bone for one sore spot, and MRI if in doubt",
       "ok": true,
       "why": "A missed stress fracture can break completely.",
       "ref": "CECS chapter, ddx, scenarios (stress fracture: MRI)"
      },
      {
       "t": "Feel the foot pulses while he pushes the foot down",
       "ok": true,
       "why": "A trapped artery scars, and then closes.",
       "ref": "CECS chapter, pearls, scenarios (popliteal entrapment)"
      },
      {
       "t": "Examine him again straight after running",
       "ok": true,
       "why": "Only then do you see hard muscle and a weak toe.",
       "ref": "CECS chapter, presentation (normal at rest); method STANDARD"
      },
      {
       "t": "A normal X-ray excludes them all",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It shows neither artery nor a fresh stress fracture."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The numbers",
     "q": "Before running 18, after one minute 44, after five minutes 27 mmHg. How do you read that?",
     "sec": "invest",
     "teach": "PEDOWITZ, ONE is enough: before ≥ 15; 1 min after ≥ 30; 5 min after ≥ 20 mmHg. HERE all three. The limits are debated: healthy people overlap. So numbers + STORY. Only measure when the result decides something, because it means needles in the leg.",
     "options": [
      {
       "t": "All three limits are exceeded, and with his story that proves it",
       "ok": true,
       "why": "One would be enough: 15, 30 or 20.",
       "ref": "CECS chapter, glance, invest, conflicts"
      },
      {
       "t": "44 is an emergency: cut open tonight",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It falls by itself within minutes. In the ACUTE form it stays high."
      },
      {
       "t": "Normal, because it falls again",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A healthy compartment doesn't stay above 20 after five minutes."
      },
      {
       "t": "Unusable: only a pressure at rest counts",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It's precisely the pressure after load that matters."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The way back",
     "q": "He wants to stay in the army. What do you suggest first?",
     "sec": "manage",
     "teach": "FIRST 6–12 WEEKS: less running, cycling or swimming, softer landing on the FRONT of the foot with shorter steps, shoes, slow build-up. OFTEN returns with full running. THEN cut the sheath (FASCIOTOMY): front 80–90% good, deep back worse. After it: running again at 6–12 weeks. RISK: nerve, bleeding, return. Painkillers: little use.",
     "options": [
      {
       "t": "Three months of changed training and running style, with a note to the instructor. Operation if it returns and he wants to go on running",
       "ok": true,
       "why": "Some manage without a knife. The rest do well with it.",
       "ref": "CECS chapter, manage, subtitle, populations (military gait retraining); duration STANDARD"
      },
      {
       "t": "Operation on both legs next week",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Too early: the simple way hasn't been tried."
      },
      {
       "t": "Diclofenac before each run",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It hides pain and does nothing for the pressure."
      },
      {
       "t": "Leave the army: running is over for ever",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Eight or nine out of ten return to sport after surgery on the front."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other recruit",
     "q": "That evening: a recruit, his leg hit by a falling log. No fracture. Pain grows in spite of morphine, and lifting his toes makes him scream. Pulse at the foot is present. What now?",
     "sec": "pearls",
     "teach": "ACUTE compartment syndrome: injury + pain OUT OF PROPORTION + pain on STRETCHING the muscle. PULSE stays until very late: it comforts wrongly. CUT OPEN every bandage and plaster, leg at HEART level (not higher), oxygen, FASCIOTOMY within 6 HOURS. Pressure within 30 mmHg of the lower blood pressure value confirms it. Doubt = operate.",
     "options": [
      {
       "t": "That's the acute form: open all bandages, leg at heart level, surgeon now, all four compartments",
       "ok": true,
       "why": "Six hours decide between a leg and a stump.",
       "ref": "CECS chapter, subtitle, pearls (acute = emergency); times STANDARD"
      },
      {
       "t": "Same as the first one: rest ten minutes",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This pressure doesn't fall. The muscle is dying."
      },
      {
       "t": "Pulse is there, so blood flow is fine",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The small vessels close long before the artery does."
      },
      {
       "t": "More morphine, leg up high, see him in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "High up even less blood gets in. By morning it's too late."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Same tree, same pain, same relief.</b></li><li>Tight shins at a fixed distance, gone within minutes: exertional compartment syndrome. Examine straight after running.</li><li>Exclude a stress fracture (sore spot, night pain) and a trapped artery (pulse with the foot pushed down).</li><li>Limits: 15 before, 30 after one minute, 20 after five. Change training first, then fasciotomy.</li><li>Injury and pain on stretching: that's the acute form. Surgeon now, even with a pulse.</li></ul>"
  });

  add({
   "id": "four-beds-one-acid-blocker-54m",
   "chapter": "stress-ulcer-prophylaxis",
   "chapterTitle": "Stress ulcer prophylaxis in critically ill adults",
   "title": "The box that is ticked for everyone",
   "teaser": "Eight o'clock round in intensive care. On all four charts someone has ticked 'omeprazole'. Bed 1 needs it badly. Bed 2 is getting harm from it. Bed 4 has been going home with it for months.",
   "specialty": "Intensive care",
   "hue": 186,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Unticked with Reason",
   "diagnosis": "Septic shock with low platelets: high risk of a bleeding stress ulcer",
   "patient": "Man, 54 years, 62 kg",
   "setting": "Intensive care unit, JDWNRH",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "116",
    "BP": "98/54",
    "SpO2": "95%",
    "RR": "22"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "In shock the stomach lining gets too little blood and can break down. Few bleed, but those who do often die. For everyone else the acid blocker mostly brings side effects."
   },
   "objectives": [
    {
     "t": "Pick out the patients who really bleed",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give one drug at the right dose, and feed early",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop it before the patient leaves",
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
   "intro": "<p><b>Pneumonia with septic shock, on the ventilator since yesterday, noradrenaline running.</b> <b>Platelets 44,000.</b> No food yet. He has never had a stomach ulcer.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From family and charts: earlier ulcers, black stools, liver disease, ara; painkillers, steroids, aspirin, clopidogrel, thinners; acid blocker at home: why?; kidney disease; antibiotics in recent weeks; diarrhoea; when was he last fed",
       "a": "<b>No ulcer, no liver disease; ibuprofen for three days for the fever; no acid blocker at home; no food for 30 hours.</b>",
       "k": "key",
       "min": 1,
       "why": "Ibuprofen, shock, few platelets, empty stomach: four strikes against the lining.",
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
       "t": "Mouth, stomach tube: colour of the content; stool with a gloved finger; belly: soft, bowel sounds; skin: bleeding spots, signs of liver disease; circulation: hands, refill, urine; drip and drug rates",
       "a": "<b>Tube content clear and green; stool brown; belly soft with bowel sounds; small bleeding spots on the shins; refill 4 s; urine 25 mL/h.</b>",
       "k": "key",
       "min": 1,
       "why": "Bowel sounds and a soft belly: he can be fed today.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Platelets, INR",
       "tier": 1,
       "tat": 30,
       "a": "<b>44,000; INR 1.7.</b>",
       "k": "key",
       "why": "Under 50,000 or INR over 1.5: one of the strongest risks.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, repeated daily",
       "tier": 1,
       "tat": 20,
       "a": "<b>10.4 g/dL.</b>",
       "k": "key",
       "why": "A fall of 2 g/dL in a day is a bleed until disproved.",
       "sec": "invest"
      },
      {
       "t": "Lactate",
       "tier": 2,
       "tat": 15,
       "a": "<b>4.6 mmol/L.</b>",
       "k": "key",
       "why": "The stomach suffers with everything else.",
       "sec": "invest"
      },
      {
       "t": "Creatinine",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.9 mg/dL; clearance about 39 mL/min.</b>",
       "k": "key",
       "why": "(140 − 54) × 62 ÷ (72 × 1.9) = 39. It matters for famotidine.",
       "sec": "invest"
      },
      {
       "t": "Gastroscopy now, as a precaution",
       "tier": 3,
       "tat": 120,
       "a": "<b>Not done: no sign of bleeding.</b>",
       "k": "key",
       "why": "It is only worth its risk if he bleeds.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bed 1",
     "q": "Shock, platelets 44,000, INR 1.7, not fed yet. Does he need protection?",
     "sec": "glance",
     "teach": "YES with: COAGULOPATHY (platelets < 50,000, INR > 1.5), SHOCK, CHRONIC LIVER DISEASE. LIKELY: severe head or spine injury, large burns. MANY units: ventilated > 48 h, above all without food. NOT: everyone else. Bleeding that matters is rare: 1–4%.",
     "options": [
      {
       "t": "Yes: shock and poor clotting are the two strongest reasons",
       "ok": true,
       "why": "He has both, and no food in the stomach.",
       "ref": "Stress ulcer chapter, glance, subtitle, flowchart"
      },
      {
       "t": "No: he has never had an ulcer",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It comes from the shock, not from the past."
      },
      {
       "t": "Only once he vomits blood",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Then it's treatment, no longer protection."
      },
      {
       "t": "Yes, like every patient in this unit",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Right answer, wrong reason. Beds 2 to 4 will show why."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drug",
     "q": "Clearance 39 mL/min, stomach tube in place, belly soft. What do you order?",
     "sec": "drugs",
     "teach": "EITHER acid blocker (omeprazole 40 mg once daily by tube or vein) OR famotidine 20 mg every 12 h; at clearance < 50 mL/min 20 mg ONCE daily (else confusion). Both are EQUAL; SUCRALFATE isn't preferred. PLUS: start FEEDING by tube within 24–48 h (10–20 mL/h) once noradrenaline is steady. Doses STANDARD.",
     "options": [
      {
       "t": "Omeprazole 40 mg once daily, and start slow tube feeding today",
       "ok": true,
       "why": "Food in the stomach protects too, and it feeds the bowel.",
       "ref": "Stress ulcer chapter, glance, manage, drugs; doses STANDARD"
      },
      {
       "t": "Omeprazole 400 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Ten times the dose, without more protection."
      },
      {
       "t": "Famotidine 20 mg every six hours",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Four times too much for these kidneys: he'd become confused."
      },
      {
       "t": "Omeprazole and famotidine and sucralfate together",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Three drugs, one job. Only the side effects add up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other beds",
     "multi": true,
     "q": "On which charts do you cross out the acid blocker? Select all that apply.",
     "sec": "pearls",
     "teach": "CROSS OUT when no risk remains: awake, eating, no shock, clotting normal. KEEP for another reason: ulcer, bleeding, aspirin/NSAID + high risk, severe reflux. ASK EVERY DAY: 'Why is he still getting it?' HARM: pneumonia, C. DIFFICILE, low magnesium, interactions (omeprazole weakens CLOPIDOGREL).",
     "options": [
      {
       "t": "Bed 2: after an appendix operation, awake, eating, now with watery diarrhoea and C. difficile",
       "ok": true,
       "why": "No reason for it, and it feeds the illness.",
       "ref": "Stress ulcer chapter, scenarios (C. difficile on PPI: stop), pearls"
      },
      {
       "t": "Bed 3: drug overdose, breathing by herself, going to the ward today",
       "ok": true,
       "why": "The risk is gone, so it ends here.",
       "ref": "Stress ulcer chapter, glance, scenarios (stop at transfer)"
      },
      {
       "t": "Bed 4: back for a pacemaker check, on omeprazole since intensive care last year, nobody knows why",
       "ok": true,
       "why": "That's how the short protection becomes a habit.",
       "ref": "Stress ulcer chapter, overview, pearls"
      },
      {
       "t": "Bed 1: shock and low platelets",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He's the one who needs it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day four",
     "q": "Bed 1: the tube content is like coffee grounds, stool black, Hb 10.2 to 7.6, pressure falls again. What do you do?",
     "sec": "presentation",
     "teach": "BLEEDS: two wide lines, crossmatch, blood if Hb < 7 (8 with heart disease), at once if the pressure falls, PLATELETS if < 50,000 and bleeding, stop heparin, omeprazole 80 mg into the vein, then 40 mg every 12 h; GASTROSCOPY within 24 h, sooner if unstable. Remember other sources: ulcer, veins of the oesophagus, tube injury. Doses STANDARD.",
     "options": [
      {
       "t": "Blood and platelets, omeprazole 80 mg into the vein, stop heparin, gastroscopy today",
       "ok": true,
       "why": "A drop of 2.6 with low pressure is a bleed that matters.",
       "ref": "Stress ulcer chapter, presentation, invest (endoscopy if bleeding); doses STANDARD"
      },
      {
       "t": "Coffee grounds are normal with a tube",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Not with black stool and falling pressure."
      },
      {
       "t": "Only raise the noradrenaline",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He lacks blood, not vessel tone."
      },
      {
       "t": "Give tranexamic acid and wait until tomorrow",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "In stomach bleeding it doesn't help and brings clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Farewell",
     "q": "Two weeks later he goes to the ward, well, eating, platelets 210,000. A small ulcer was found and has stopped bleeding. What goes in the letter?",
     "sec": "followup",
     "teach": "EVERY acid blocker in a letter needs REASON + END DATE. ULCER found: omeprazole 20–40 mg for 8 WEEKS, test for H. PYLORI, no ibuprofen or diclofenac. PURE PROTECTION without bleeding: STOP at transfer. Omeprazole not stopped = fracture, infection, low magnesium over the years. STANDARD.",
     "options": [
      {
       "t": "'Omeprazole 40 mg daily for a proven ulcer, until this date (eight weeks), H. pylori test, no ibuprofen'",
       "ok": true,
       "why": "Reason and end date: then the village health worker knows it too.",
       "ref": "Stress ulcer chapter, followup (medication reconciliation); ulcer course STANDARD"
      },
      {
       "t": "'Omeprazole, continue'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That's how bed 4 came about."
      },
      {
       "t": "Stop at once: all ICU patients stop at transfer",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He has an ulcer now. That is a new reason."
      },
      {
       "t": "'Ibuprofen for joint pain if needed'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It's one of the things that started it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Not everyone, not for ever.</b></li><li>Protection for shock, platelets under 50,000 or INR over 1.5, and chronic liver disease.</li><li>One drug: omeprazole or famotidine (less with weak kidneys). And feed early.</li><li>Ask daily whether it's still needed. Stop before the patient leaves intensive care.</li><li>If it continues: write the reason and the end date.</li></ul>"
  });

  add({
   "id": "the-ulcer-that-does-not-hurt-29m",
   "chapter": "buruli-ulcer",
   "chapterTitle": "Buruli ulcer (Mycobacterium ulcerans infection)",
   "title": "The wound that doesn't hurt",
   "teaser": "He came home from a peacekeeping mission in Africa with a small painless lump on his forearm. Now it's a crater. The surgeon offers a wide cut. You push a probe under the edge of the skin, and it slides in for two centimetres. He doesn't flinch.",
   "specialty": "Travel and skin",
   "hue": 66,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Under the Edge",
   "diagnosis": "Buruli ulcer (Mycobacterium ulcerans)",
   "patient": "Man, 29 years, 64 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "70",
    "BP": "120/76",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The germ makes a poison that kills fat and numbs nerves. So the wound looks terrible and doesn't hurt. Eight weeks of tablets usually heal what surgery alone does not."
   },
   "objectives": [
    {
     "t": "Suspect it from travel, no pain and hollow edges",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it with the right test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Eight weeks of tablets, moving the joint, and patience",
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
   "intro": "<p><b>Ulcer on the left forearm for ten weeks, painless.</b> <b>Began as a hard lump that moved with the skin.</b> Two courses of cloxacillin without effect. Home from the Central African Republic for three months.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Where exactly, when, rivers, swamps, wading, insect bites, injury; how did it begin (lump, plate, swelling); pain; fever, weight; treatments so far; other lumps; sexual risk, HIV test; TB contact, sandflies (leishmaniasis); his work, writing hand",
       "a": "<b>Camp beside a slow river, waded often; lump at first like a pea; no fever; HIV test negative on return; right-handed; elbow stiff for two weeks.</b>",
       "k": "key",
       "min": 1,
       "why": "The stiff elbow threatens his future more than the hole.",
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
       "t": "Without a dressing, in good light: size with a ruler, edge (probe underneath), base (cotton-wool-like dead fat), smell; pain on touch; lumps around it, along the lymph vessels; nodes; bone tender; elbow and wrist: measure angles; whole skin",
       "a": "<b>6 × 5 cm; edges hollow for up to 2 cm; yellow-white base; touching doesn't hurt; no nodes, no chain of lumps; elbow lacks 25 degrees of straightening.</b>",
       "k": "key",
       "min": 1,
       "why": "Large, hollow, painless, no swollen nodes: hardly anything else does that.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Swab from under the edge, and a needle sample: PCR for IS2404",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "The best test. Take it from beneath the edge, not from the middle.",
       "sec": "invest"
      },
      {
       "t": "Smear for acid-fast rods",
       "tier": 1,
       "tat": 60,
       "a": "<b>Positive, clumps of rods.</b>",
       "k": "key",
       "why": "Quick, but it misses more than half, and looks like TB.",
       "sec": "invest"
      },
      {
       "t": "Tissue sample from the edge with TB test and fungal culture",
       "tier": 2,
       "tat": 4320,
       "a": "<b>Dead fat, few inflammatory cells; TB test negative; no fungus.</b>",
       "k": "key",
       "why": "It excludes TB, leishmaniasis and cancer.",
       "sec": "invest"
      },
      {
       "t": "X-ray of forearm and elbow",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bone intact.</b>",
       "k": "key",
       "why": "The germ can reach the bone.",
       "sec": "invest"
      },
      {
       "t": "HIV test, liver values, ECG",
       "tier": 1,
       "tat": 60,
       "a": "<b>HIV negative; liver normal; sinus rhythm, QTc 410 ms.</b>",
       "k": "key",
       "why": "Rifampicin strains the liver, clarithromycin the QT interval.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The look",
     "q": "Painless, hollow edges, river in Central Africa, cloxacillin useless. What do you suspect?",
     "sec": "presentation",
     "teach": "PAINLESS + HOLLOW EDGE + stay in West/Central Africa or Australia = BURULI. DIFFERENT: TROPICAL ULCER hurts, smells, lower leg. LEISHMANIASIS: raised wall, crust. SKIN TB: slow, nodes. CHAIN of lumps: sporotrichosis. YAWS: child, raspberry-like. Not known in Bhutan: ask about travel!",
     "options": [
      {
       "t": "Buruli ulcer: the poison numbs the nerves, and dead fat hollows out the edge",
       "ok": true,
       "why": "No pain in such a wound is a finding, not luck.",
       "ref": "Buruli chapter, glance, patho, presentation"
      },
      {
       "t": "An infected insect bite: a third course of cloxacillin",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It would be red, hot and painful, and better by now."
      },
      {
       "t": "Leprosy, because he feels nothing",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "There the skin AROUND it is numb, for years, with thick nerves."
      },
      {
       "t": "Skin cancer: remove the arm",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In ten weeks and at 29 unlikely, and nobody amputates without tissue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablets",
     "q": "PCR is positive. He weighs 64 kg. What do you prescribe?",
     "sec": "drugs",
     "teach": "RIFAMPICIN 10 mg/kg ONCE daily (max 600 mg) + CLARITHROMYCIN 7.5 mg/kg TWICE daily, 8 WEEKS. HERE: 640, so 600 mg; 7.5 × 64 = 480, so 500 mg. No injections any more. RIFAMPICIN: orange urine; weakens the PILL, WARFARIN, many HIV drugs. CLARITHROMYCIN: QT. TB excluded first, or else it becomes resistant.",
     "options": [
      {
       "t": "Rifampicin 600 mg once daily and clarithromycin 500 mg twice daily, for eight weeks",
       "ok": true,
       "why": "10 mg/kg and 7.5 mg/kg, rounded. All by mouth.",
       "ref": "Buruli chapter, subtitle, glance, qbank; maximum STANDARD"
      },
      {
       "t": "Rifampicin alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A single drug breeds resistance."
      },
      {
       "t": "Clarithromycin 5 g twice daily",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times too much: the heart's rhythm is in danger."
      },
      {
       "t": "Treatment for TB, four drugs for six months",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The TB test is negative, and two of the four do nothing here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The knife",
     "q": "The surgeon wants to cut widely into healthy skin at once, 'as in the old days'. What do you say?",
     "sec": "manage",
     "teach": "TODAY: TABLETS FIRST for all forms. SURGERY helps: remove dead tissue, SKIN GRAFT for large wounds (> 15 cm), release scars. Usually after some weeks of tablets. DRESSING: moist, gentle, compression if swollen. Painkillers rarely needed.",
     "options": [
      {
       "t": "'Tablets first. We only clean, and decide about a skin graft after some weeks'",
       "ok": true,
       "why": "Most wounds close without wide surgery.",
       "ref": "Buruli chapter, manage, pearls (early wide excision), scenarios"
      },
      {
       "t": "'Yes, wide and today'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A bigger hole and a stiffer arm, without better healing."
      },
      {
       "t": "'Only surgery, tablets aren't needed'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The germ lives on beyond the edge."
      },
      {
       "t": "'Hot compresses instead, the germ hates heat'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Heat has been tried in studies. It doesn't replace tablets, and it burns numb skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week four",
     "q": "The wound is bigger than at the start, and there's a new soft lump beside it. He's taken everything. He feels well. What now?",
     "sec": "scenarios",
     "teach": "PARADOXICAL REACTION: worse AFTER first improving, weeks into treatment: immunity wakes up as the poison wanes. CONTINUE, dressing, drain a large abscess, tell him beforehand. DIFFERENT if: fever, pain, redness = ordinary germs on top; tablets not taken; wrong diagnosis (repeat tissue).",
     "options": [
      {
       "t": "Carry on: his defences are waking up. Check for ordinary infection, drain the lump if it's large",
       "ok": true,
       "why": "It looks like failure and is part of healing.",
       "ref": "Buruli chapter, scenarios (enlarges at week 4), pearls, subtitle"
      },
      {
       "t": "Stop: the drugs have failed",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Now of all times he'd lose the cure."
      },
      {
       "t": "Add two more antibiotics",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "No sign of resistance, only more side effects."
      },
      {
       "t": "Amputate before it spreads",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The arm will heal, and he keeps its use."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The arm",
     "multi": true,
     "q": "What decides whether he can write reports and draw his bow with this arm next year? Select all that apply.",
     "sec": "complications",
     "teach": "SCARS across a joint pull it STIFF: move from DAY ONE several times daily, SPLINT the joint straight at night, physiotherapy until long after closing. CHECK: monthly until closed, then 12 months. NOT passed from person to person: family and comrades are safe. OTHERS from the camp: look at painless lumps early.",
     "options": [
      {
       "t": "Move the elbow from the first day, and splint it straight at night",
       "ok": true,
       "why": "A stiff elbow is the commonest lasting harm.",
       "ref": "Buruli chapter, complications (contractures), pearls (ignoring joints), scenarios"
      },
      {
       "t": "Check-ups for a year after healing",
       "ok": true,
       "why": "It can come back elsewhere.",
       "ref": "Buruli chapter, followup (12 months for recurrence)"
      },
      {
       "t": "Write to the army: comrades from the same river camp should show any painless lump",
       "ok": true,
       "why": "Small lumps heal with tablets alone.",
       "ref": "Buruli chapter, bt note, glance; tracing STANDARD"
      },
      {
       "t": "Keep the arm still in a plaster until it has closed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then the wound is shut and the elbow is stiff."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>No pain is a finding.</b></li><li>Painless ulcer with hollow edges after a stay in Central Africa: Buruli ulcer. Prove it by PCR from under the edge.</li><li>Rifampicin 10 mg/kg once and clarithromycin 7.5 mg/kg twice daily, for eight weeks.</li><li>Getting worse around week four can be part of healing. Carry on.</li><li>Move the joint from day one. Surgery comes later, and only for large wounds.</li></ul>"
  });

  add({
   "id": "the-raspberry-on-his-shin-9m",
   "chapter": "yaws",
   "chapterTitle": "Yaws (endemic treponematosis)",
   "title": "The raspberry on his shin",
   "teaser": "The laboratory calls: 'The syphilis test is positive.' The patient is nine years old. The nurse has already reached for the child protection form. On his shin sits something that looks like a raspberry.",
   "specialty": "Child and travel medicine",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not What They Think",
   "diagnosis": "Yaws after three years in the Solomon Islands",
   "patient": "Boy, 9 years, 24 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "88",
    "BP": "98/60",
    "SpO2": "98%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Two illnesses share one blood test. One would destroy a family's trust if it were claimed wrongly. The other is healed with a single dose by mouth."
   },
   "objectives": [
    {
     "t": "Read a positive syphilis test in a child in its setting",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat with one dose by weight",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat everyone who lives with him",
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
   "intro": "<p><b>A lump like a raspberry on the shin for two months, weeping, doesn't hurt.</b> <b>Smaller ones on the arm and chin.</b> His shin aches at night. The family lived in the Solomon Islands for three years.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Where did they live, village, climate, barefoot, other children with sores; first sore: where, when; new ones; bone pain at night, swollen fingers; pain when walking; mother: tested in pregnancy?; ALONE with him, calmly: does anyone hurt you or touch you?; siblings, friends; earlier penicillin",
       "a": "<b>Many children at the village school there had such sores; mother's syphilis test in pregnancy was negative; he answers openly, nothing suggests abuse; little sister has a sore on her foot.</b>",
       "k": "key",
       "min": 1,
       "why": "Ask about abuse, always. But ask before you accuse.",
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
       "t": "Whole skin: size, surface, crust, base; palms and SOLES (thick, cracked?); shin and fingers: swelling, tender; mouth, nose; genitals and anus with the mother present; nodes; teeth, eyes, hearing (born with syphilis?)",
       "a": "<b>Shin: raspberry-like 3 cm lump, yellow crust; three small ones; soles thick and sore; shin bone tender; mouth, genitals, anus, teeth and eyes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Skin and bone on the legs, nothing on the genitals.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Treponema tests: TPHA and RPR",
       "tier": 1,
       "tat": 60,
       "a": "<b>TPHA positive; RPR 1:32.</b>",
       "k": "key",
       "why": "They can't tell yaws from syphilis. Not even the best laboratory can.",
       "sec": "invest"
      },
      {
       "t": "Swab from the lump: PCR for yaws and Haemophilus ducreyi",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Yaws positive, ducreyi negative.</b>",
       "k": "key",
       "why": "Only the PCR tells them apart. It may have to be sent abroad.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the shin",
       "tier": 1,
       "tat": 20,
       "a": "<b>Thickened bone surface.</b>",
       "k": "key",
       "why": "Early bone involvement. It heals with treatment.",
       "sec": "invest"
      },
      {
       "t": "Mother's syphilis test, again",
       "tier": 1,
       "tat": 60,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "So he wasn't born with it.",
       "sec": "invest"
      },
      {
       "t": "HIV test, with the parents' consent",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Part of every positive treponema test.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The phone call",
     "q": "The syphilis test is positive in a nine-year-old. What do you do first?",
     "sec": "pearls",
     "teach": "POSITIVE TREPONEMA TEST in a CHILD: born with it (mother positive?), ABUSE (genitals, story), or YAWS (tropics, shin, raspberry, contacts). CHILD PROTECTION: always ask and examine, but no accusation on ONE test. If there are signs of abuse: protect him at once, by the rules.",
     "options": [
      {
       "t": "Look at him calmly: where did he live, what does the skin look like, is there any sign of abuse, is the mother negative?",
       "ok": true,
       "why": "The answers fit yaws, and the family stays whole.",
       "ref": "Yaws chapter, pearls (labelling as syphilis abuse), ddx"
      },
      {
       "t": "Accuse the father and call the police",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "On a test that can't distinguish the two."
      },
      {
       "t": "Ignore it: a laboratory error",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "An RPR of 1:32 with such lumps isn't an error."
      },
      {
       "t": "Treat without a word and tell nobody",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The parents must know, and the sister needs treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The name",
     "q": "Raspberry-like lump on the shin, thick sore soles, bone pain at night, Solomon Islands. What is it?",
     "sec": "presentation",
     "teach": "YAWS: PRIMARY 'mother' lump, usually on the leg, weeping, raspberry-like. SECONDARY: many small ones, thick painful SOLES, bone and finger pain. LATE (after years): bent shin, destroyed nose. SPREADS by skin contact between children, not by sex. LOOK-ALIKES: ducreyi ulcer, impetigo, scabies, leishmaniasis, Buruli.",
     "options": [
      {
       "t": "Yaws, in its second stage: skin, soles and bone",
       "ok": true,
       "why": "The same family of germ as syphilis, another illness.",
       "ref": "Yaws chapter, glance, presentation, subtitle (stages)"
      },
      {
       "t": "Impetigo: ointment for a week",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It doesn't last two months, and doesn't hurt the bone."
      },
      {
       "t": "A wart: freeze it off",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Warts don't weep, and they don't give a positive blood test."
      },
      {
       "t": "Bone cancer of the shin",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The skin lumps, the soles and the test explain the bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One dose",
     "q": "He weighs 24 kg. How do you treat?",
     "sec": "drugs",
     "teach": "AZITHROMYCIN 30 mg/kg ONCE by mouth, maximum 2 g. HERE: 30 × 24 = 720, so 750 mg (3 tablets of 250). WATCH him swallow; if he vomits within an hour, repeat. NOT possible or no effect: BENZATHINE PENICILLIN into the muscle: under 10 years 0.6 million, from 10 years 1.2 million units. The first night may bring fever: harmless.",
     "options": [
      {
       "t": "Azithromycin 750 mg once by mouth, swallowed in front of you",
       "ok": true,
       "why": "30 mg/kg × 24 kg = 720 mg. One dose is the whole treatment.",
       "ref": "Yaws chapter, glance, qbank; penicillin dose WHO/STANDARD"
      },
      {
       "t": "Azithromycin 10 mg/kg for three days, as for a sore throat",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "For yaws the single high dose is what's proven."
      },
      {
       "t": "Benzathine penicillin into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is only ever for the muscle. In a vein it can stop the heart."
      },
      {
       "t": "Azithromycin 7,500 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A slipped zero: ten times his dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "multi": true,
     "q": "Who gets treated too, and what else has to be done? Select all that apply.",
     "sec": "manage",
     "teach": "ALL who live or play closely with him: same dose by WEIGHT, even WITHOUT sores: many carry it silently. HERE: sister 15 kg: 30 × 15 = 450 mg. In endemic villages the WHO treats the WHOLE community. COVER sores until dry. NOTIFY: yaws isn't known in Bhutan.",
     "options": [
      {
       "t": "His sister, with 450 mg of azithromycin",
       "ok": true,
       "why": "30 mg/kg × 15 kg. She already has a sore.",
       "ref": "Yaws chapter, glance, pearls (treating case only), populations"
      },
      {
       "t": "His parents, even without sores",
       "ok": true,
       "why": "People without signs keep the germ going.",
       "ref": "Yaws chapter, subtitle (cases plus contacts), manage"
      },
      {
       "t": "Notify the public health department",
       "ok": true,
       "why": "A new illness for the country, and a target for worldwide eradication.",
       "ref": "Yaws chapter, overview, bt note; notification STANDARD"
      },
      {
       "t": "Every child in Thimphu",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "No spread is known here. The contacts are enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four weeks later",
     "q": "The lumps are dry and flat, the bone no longer hurts. RPR 1:16. The school wants a certificate that he 'doesn't have syphilis'. What do you do?",
     "sec": "followup",
     "teach": "HEALING within 2–4 WEEKS. RPR falls slowly, fourfold in 6–12 MONTHS (1:32 to 1:8); TPHA stays positive for LIFE: put it in his papers, or he'll be suspected again at every test. NOT healed at 4 weeks: PCR again, resistance, benzathine penicillin. FOLLOW-UP at 3, 6 and 12 months STANDARD.",
     "options": [
      {
       "t": "Certificate: 'Healed childhood skin infection (yaws), not sexually transmitted, not infectious. Treponema tests stay positive for life'",
       "ok": true,
       "why": "This sentence protects him for decades.",
       "ref": "Yaws chapter, followup, subtitle (tests can't separate), pearls; RPR course STANDARD"
      },
      {
       "t": "Treat again: the RPR isn't negative yet",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It needs months. It's falling as it should."
      },
      {
       "t": "Tell the school that it was syphilis",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's wrong, and it will never leave him."
      },
      {
       "t": "Keep him out of school for a year",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Dry and treated, he infects nobody."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One test, two illnesses.</b></li><li>A positive syphilis test in a child: ask about birth, abuse and the tropics before you judge.</li><li>Raspberry-like lumps, sore soles, bone pain after years in the Pacific: yaws.</li><li>Azithromycin 30 mg/kg once (at most 2 g), for him and for everyone close to him.</li><li>The blood test stays positive for life. Give the family a letter.</li></ul>"
  });
})();
