/* Clinical Quest cases, set 563 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "six-tablets-and-three-days-of-diarrhoea-66m",
   "chapter": "sick-day-rules",
   "chapterTitle": "Sick day rules: medicines during acute illness",
   "title": "Six tablets and three days of diarrhoea",
   "teaser": "He's a model patient. For three days he has had watery stools, eaten nothing and vomited twice, and still swallowed every single tablet, on time. 'The doctor said: never leave one out.' His sugar is only 168. So why is he breathing like that?",
   "specialty": "Hormones and kidneys",
   "hue": 22,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Pause Button",
   "diagnosis": "Ketoacidosis with nearly normal sugar and acute kidney failure, from tablets that should have been paused",
   "patient": "Man, 66 years, 60 kg",
   "setting": "District hospital Wangdue",
   "vitals": {
    "Temp": "37.6 °C",
    "Pulse": "112",
    "BP": "88/52",
    "SpO2": "97%",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every one of these six tablets is sensible on a healthy day. On a day without water and food each becomes dangerous. Nobody told him that. The normal-looking sugar hides the worst."
   },
   "objectives": [
    {
     "t": "See acid blood behind a harmless sugar",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat ketoacidosis with little sugar correctly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Pause the right tablets, and restart them",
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
   "intro": "<p><b>Watery diarrhoea for three days, hardly drinks, vomited twice.</b> <b>Breathes fast and deep. Sugar 168.</b> Metformin, empagliflozin, glimepiride, enalapril, hydrochlorothiazide, and diclofenac for the knee.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stools: number, blood, fever; vomiting, belly pain; DRINKS and urine since when; EACH tablet: did he take it today?; painkillers bought himself; sugar at home, low ones (sweat, tremor)?; heart failure (then empagliflozin has two purposes); alcohol; kidneys before; others ill at home",
       "a": "<b>Eight watery stools a day without blood; hardly any urine since yesterday; all six taken this morning; three diclofenac a day; kidneys fine in spring.</b>",
       "k": "key",
       "min": 1,
       "why": "Enalapril, water tablet and diclofenac together on a dry kidney: three hands on one throat.",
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
       "t": "Breathing: deep, fast; breath smells of fruit?; tongue, skin fold, pulse, capillary refill; awake?; belly soft or hard; lungs; knee; sugar at once, again hourly",
       "a": "<b>Deep breaths; dry; refill 4 seconds; awake, slow; belly tender without guarding; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear lungs and deep fast breathing: acid, not pneumonia.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sugar and KETONES from the finger (or urine)",
       "tier": 1,
       "tat": 3,
       "a": "<b>Sugar 168 mg/dL; ketones 5.4 mmol/L (normal under 0.6).</b>",
       "k": "key",
       "why": "Empagliflozin washes sugar out in the urine. So the sugar stays low while acid builds up.",
       "sec": "invest"
      },
      {
       "t": "Blood gas and lactate",
       "tier": 1,
       "tat": 10,
       "a": "<b>pH 7.18; bicarbonate 9; lactate 3.6.</b>",
       "k": "key",
       "why": "Mainly ketones, plus some lactate from dryness and metformin.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, urea, potassium, sodium",
       "tier": 1,
       "tat": 40,
       "a": "<b>2.9 mg/dL (0.9 in spring); 118; 5.6; 131.</b>",
       "k": "key",
       "why": "Acute kidney failure. Everything that leaves through the kidney now piles up.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 112, T waves normal.</b>",
       "k": "key",
       "why": "At 5.6 always look, before the laboratory has the last word.",
       "sec": "invest"
      },
      {
       "t": "Urine and stool",
       "tier": 1,
       "tat": 30,
       "a": "<b>Ketones +++, sugar ++++, no germs; no blood in the stool.</b>",
       "k": "key",
       "why": "No reason for antibiotics.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "168 is fine, isn't it?",
     "q": "Sugar 168, pH 7.18, ketones 5.4. The nurse says, 'It can't be ketoacidosis with that sugar.' What do you say?",
     "sec": "presentation",
     "teach": "KETOACIDOSIS = KETONES ≥ 3 + ACID (pH < 7.3 or bicarbonate < 18). SUGAR may be NORMAL: on EMPAGLIFLOZIN/dapagliflozin, in pregnancy, after fasting or alcohol. RULE: whoever takes a '-gliflozin' and is sick, vomits or breathes deeply: measure KETONES, whatever the sugar says.",
     "options": [
      {
       "t": "'It can. Empagliflozin throws the sugar out in the urine, and the acid stays'",
       "ok": true,
       "why": "Ketones 5.4 and pH 7.18 make the diagnosis, not the sugar.",
       "ref": "Sick-day chapter, subtitle (SGLT2 inhibitors: euglycaemic DKA), scenarios"
      },
      {
       "t": "'Right, it's just the diarrhoea'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Diarrhoea alone doesn't make ketones of 5.4."
      },
      {
       "t": "'He breathes fast out of fear: a bag to breathe into'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He's breathing the acid out. The bag could kill him."
      },
      {
       "t": "'Pneumonia: ceftriaxone'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "His lungs are clear and oxygen is 97%, so it isn't pneumonia."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first hour",
     "q": "60 kg, 88/52, potassium 5.6, sugar 168. How do you begin?",
     "sec": "manage",
     "teach": "1 SALINE 0.9% 1 litre in the first hour (less in heart failure). 2 INSULIN 0.1 units/kg/h = 6 units/h, WITH GLUCOSE 5–10% FROM THE START, as sugar < 250. No glucose: sugar crashes and ketones stay. 3 POTASSIUM: 5.6 = none yet; from < 5.0–5.5 add 20–40 mmol per litre, less and with closer checks while he hardly passes urine. 4 every HOUR: sugar, ketones; potassium every 2–4 h. STANDARD.",
     "options": [
      {
       "t": "1 litre of saline in the first hour, insulin 6 units an hour together with glucose, potassium as soon as it falls below 5",
       "ok": true,
       "why": "The insulin stops the acid. The glucose allows you to give enough of it.",
       "ref": "Sick-day chapter, subtitle (insulin, ketones), manage; rates STANDARD (DKA)"
      },
      {
       "t": "Saline only: 168 needs no insulin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Without insulin his body goes on making acid."
      },
      {
       "t": "Insulin 6 units an hour without glucose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "In an hour his sugar will be at 50."
      },
      {
       "t": "Bicarbonate 100 mmol and wait",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "At pH 7.18 it doesn't help and lowers potassium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The box of tablets",
     "multi": true,
     "q": "His box is lying on the table. Which ones do you pause today? Select all that apply.",
     "sec": "glance",
     "teach": "SADMANS, pause if you can't eat or drink: S ulfonylureas (glimepiride: low sugar), A CE inhibitors (enalapril), D iuretics (thiazide), M etformin (lactate), A RBs (losartan), N SAIDs (diclofenac), S GLT2 (empagliflozin: ketones). DON'T pause: INSULIN, CORTISONE, epilepsy, aspirin after a stent, heart-rhythm tablets.",
     "options": [
      {
       "t": "Empagliflozin, metformin and glimepiride",
       "ok": true,
       "why": "Acid, lactate and low sugar.",
       "ref": "Sick-day chapter, glance (SADMANS), subtitle"
      },
      {
       "t": "Enalapril and hydrochlorothiazide",
       "ok": true,
       "why": "They hold the pressure in the dry kidney down.",
       "ref": "Sick-day chapter, subtitle (ACE inhibitors, diuretics)"
      },
      {
       "t": "Diclofenac, and this one for good",
       "ok": true,
       "why": "With these tablets and his kidney he shouldn't take it any more.",
       "ref": "Sick-day chapter, subtitle (NSAIDs: AKI)"
      },
      {
       "t": "Whoever takes insulin should pause that too on sick days",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "NEVER. Without insulin ketoacidosis begins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "He's eating, creatinine 1.2, ketones gone. What do you do with the tablets?",
     "sec": "followup",
     "teach": "RESTART 24–48 h after normal eating and drinking: metformin, enalapril, thiazide STEP BY STEP, kidney checked. DON'T double. FORGETTING to restart is as common as not pausing: heart failure decompensates! EMPAGLIFLOZIN after ketoacidosis: usually NEVER again. WRITE a date on paper.",
     "options": [
      {
       "t": "Metformin and enalapril again after 24 to 48 hours of normal eating, kidney values in a week, empagliflozin not again",
       "ok": true,
       "why": "And write the date down for him.",
       "ref": "Sick-day chapter, glance (restart 24–48 h), pearls (not restarting); SGLT2i after DKA STANDARD"
      },
      {
       "t": "Leave all of them out for ever",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Pressure and sugar then do their quiet damage."
      },
      {
       "t": "All six again today, double dose to catch up",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The same six at once are what brought him here."
      },
      {
       "t": "Ask him to decide for himself",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That's exactly what overwhelmed him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The card",
     "q": "His wife takes prednisolone 10 mg daily for years. 'And what about me when I'm ill?' she asks. What do you write on her card?",
     "sec": "conflicts",
     "teach": "CORTISONE for ≥ 4 weeks (≥ 5 mg): the adrenal glands SLEEP. FEVER or in bed: DOUBLE (10 → 20 mg) until well. VOMITING: HYDROCORTISONE 100 mg into the MUSCLE, then hospital. OPERATION: extra. NEVER stop suddenly. INSULIN: never stop, measure every 2–4 h, ketones if > 250 mg/dL.",
     "options": [
      {
       "t": "'Fever: take double, 20 mg. If you vomit the tablets: an injection of hydrocortisone 100 mg and come at once'",
       "ok": true,
       "why": "Her rule is the exact opposite of his: more, not less.",
       "ref": "Sick-day chapter, scenarios (prednisolone 10 mg, fever 39), subtitle (steroid sick day rules)"
      },
      {
       "t": "'Leave out prednisolone while you're ill'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Within a day she could be in shock."
      },
      {
       "t": "'Same rule as your husband: pause everything'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "For him pausing saves, for her it kills."
      },
      {
       "t": "'Take ten times the dose, 100 mg, in every fever'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Double the dose is enough. More brings sugar and infection."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>The pause button.</b></li><li>Not eating or drinking: pause sulfonylureas, ACE inhibitors, water tablets, metformin, sartans, anti-inflammatories and gliflozins.</li><li>Gliflozin and ill: measure ketones, even at a normal sugar. Insulin with glucose.</li><li>Never pause insulin or cortisone. Cortisone is doubled in a fever.</li><li>Restart after 24 to 48 hours. Write the date down.</li></ul>"
  });

  add({
   "id": "headache-every-morning-15m",
   "chapter": "duchenne-muscular-dystrophy",
   "chapterTitle": "Duchenne muscular dystrophy",
   "title": "Headache every morning",
   "teaser": "His mind is as fast as anyone's. He beats the ward doctor at chess from his wheelchair. But for three weeks he has woken with a headache, falls asleep at the board, and his mother has to turn him nine times a night. The note on his chart: 'Oxygen 4 litres, for headache.'",
   "specialty": "Children and muscles",
   "hue": 240,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Air, Not Oxygen",
   "diagnosis": "Weak breathing at night in Duchenne muscular dystrophy",
   "patient": "Boy, 15 years, 44 kg",
   "setting": "Children's ward, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "108",
    "BP": "104/66",
    "SpO2": "91%",
    "RR": "26"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "His lungs are healthy. The bellows are weak. So the problem isn't too little oxygen going in but too much carbon dioxide staying behind. Oxygen alone makes the number prettier and the boy sleepier."
   },
   "objectives": [
    {
     "t": "Recognise weak breathing at night",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give pressure support instead of oxygen alone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect heart, cortisone and anaesthesia",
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
   "intro": "<p><b>Duchenne, in a wheelchair since he was 11.</b> <b>Headache every morning, sleepy by day, restless nights.</b> Shallow breaths. On oxygen since last night he has been harder to wake.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Morning headache, sleepy, nightmares, turning often, wakes gasping; lying flat possible?; cough strong or weak, chest infections; choking, weight; HEART: palpitations, ankles; CORTISONE: dose, ever missed?; back crooked; anaesthesia planned?; and ask HIM: what does he want, what is he afraid of",
       "a": "<b>Lies only propped up; cough like a whisper; two infections this winter; prednisolone 20 mg daily for eight years; wish: to sit his class 10 exam.</b>",
       "k": "key",
       "min": 1,
       "why": "A whispering cough means phlegm stays in. The next cold can be the dangerous one.",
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
       "t": "Count breaths; does the belly draw IN on breathing in (weak diaphragm)?; count aloud in one breath (normal over 25); lungs; cough; heart; liver, ankles; spine; how awake?",
       "a": "<b>Belly draws in; counts to 9; lungs clear, quiet; cough weak; heart fast, soft third sound; spine curved; sleepy, answers correctly.</b>",
       "k": "key",
       "min": 1,
       "why": "Lungs clear but he can only count to nine: the pump is failing, not the lung.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas now, on oxygen, and early in the morning",
       "tier": 1,
       "tat": 10,
       "a": "<b>CO₂ 68 mmHg (35–45), pH 7.31, bicarbonate 33.</b>",
       "k": "key",
       "why": "High for weeks, for the kidney has already been collecting bicarbonate. And worse under oxygen.",
       "sec": "invest"
      },
      {
       "t": "Breathing test (vital capacity), sitting and lying",
       "tier": 2,
       "tat": 30,
       "a": "<b>28% of normal; lying down another quarter less.</b>",
       "k": "key",
       "why": "Under 50%: look for weak breathing at night. Under 30%: high risk.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Small lungs, clear, spine curved.</b>",
       "k": "key",
       "why": "No pneumonia. So antibiotics aren't the answer today.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart",
       "tier": 2,
       "tat": 45,
       "a": "<b>EF 41% (normal over 55).</b>",
       "k": "key",
       "why": "The heart is a muscle too. That happens in almost every one of them.",
       "sec": "invest"
      },
      {
       "t": "Sugar, potassium, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal; creatinine 0.2 mg/dL.</b>",
       "k": "key",
       "why": "Creatinine is always low with little muscle. It says nothing about the kidney. Use cystatin C.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The note",
     "q": "On 4 litres he's at 98% but hard to wake. What do you do with the oxygen?",
     "sec": "scenarios",
     "teach": "MORNING HEADACHE + sleepy + weak muscles = CO₂ TOO HIGH at night. OXYGEN ALONE takes away the drive and hides it: the number looks good, CO₂ climbs. SO: AIR WITH PRESSURE (mask, two pressure levels); oxygen only added, aim 92–95%, not more. NO sedatives, NO morphine without support.",
     "options": [
      {
       "t": "Reduce it, and start mask ventilation with two pressures today. Oxygen only on top if it's needed",
       "ok": true,
       "why": "He needs a bellows, not a gas.",
       "ref": "Duchenne chapter, scenarios (orthopnoea, morning headaches: NIV), manage"
      },
      {
       "t": "Raise it to 8 litres",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "More oxygen takes away his last drive. He could stop breathing."
      },
      {
       "t": "Leave it: 98% is excellent",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The probe doesn't see carbon dioxide."
      },
      {
       "t": "Diazepam so he finally sleeps",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His breathing would be the first to fall asleep."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first night",
     "q": "How do you set the mask, and how do you know in the morning that it worked?",
     "sec": "manage",
     "teach": "START: in 10–12, out 4–5 cmH₂O, backup rate 14–16; IN up by 2 until the chest rises and CO₂ falls (often 14–18). OUT stays low. MASK must fit: nose guarded. GOOD: CO₂ < 50 in the morning, headache gone, awake. COUGH: assist device or bag + hand on the belly, twice daily. STANDARD.",
     "options": [
      {
       "t": "In 12, out 4, raise the upper one until the chest lifts, and measure CO₂ in the morning. Plus help with coughing",
       "ok": true,
       "why": "The gap between the two pressures washes out the CO₂.",
       "ref": "Duchenne chapter, manage (nocturnal NIV, cough assist); settings STANDARD"
      },
      {
       "t": "In 12, out 12",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Without a gap there's no help with breathing."
      },
      {
       "t": "In 40 from the start",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It blows air into the stomach and he tears the mask off."
      },
      {
       "t": "No need to measure if the oxygen is all right",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Oxygen was all right yesterday too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The heart",
     "q": "EF 41%, 104/66, no complaints from the heart. What do you begin?",
     "sec": "drugs",
     "teach": "HEART in Duchenne: ultrasound YEARLY; ACE inhibitor by about 10 YEARS even with a normal heart; with EF < 55% for sure. ENALAPRIL 2.5 mg, slowly up; potassium, pressure. Then BETA-BLOCKER for fast pulse. LOW pressure: small doses in the evening. He may not say 'breathless on stairs': he doesn't climb any.",
     "options": [
      {
       "t": "Enalapril in a small dose, slowly upwards, later a beta-blocker",
       "ok": true,
       "why": "It slows the scarring of the heart muscle.",
       "ref": "Duchenne chapter, manage (ACEi/ARB by ~10 years or earlier with dysfunction), drugs"
      },
      {
       "t": "Nothing: he feels nothing",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In a wheelchair nobody notices a weak heart."
      },
      {
       "t": "Digoxin and furosemide straight away",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He has no water in the lungs or legs."
      },
      {
       "t": "No heart medicine: it isn't worth it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With breathing support and heart treatment many live into their thirties."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tooth",
     "q": "A rotten molar must come out under general anaesthesia. What do you tell the anaesthetist?",
     "sec": "populations",
     "teach": "DUCHENNE + anaesthesia: SUXAMETHONIUM and anaesthetic GASES forbidden: muscle breaks up, potassium shoots up, HEART STOPS. Instead: drip anaesthesia, local if possible. MASK ready for waking up. CORTISONE extra: hydrocortisone 100 mg (or 2 mg/kg) at the start, then 6-hourly. Heart ultrasound before. ALERT CARD.",
     "options": [
      {
       "t": "'No suxamethonium, no gases. Drip anaesthesia or local, extra hydrocortisone, mask ventilation ready for waking'",
       "ok": true,
       "why": "One sentence that saves his life.",
       "ref": "Duchenne chapter, populations (avoid suxamethonium and volatile agents), pearls, manage (stress-dose cover)"
      },
      {
       "t": "'He is healthy apart from his legs'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Heart 41%, breathing 28%, adrenals asleep."
      },
      {
       "t": "'Suxamethonium in half the dose'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "No dose of it is safe with Duchenne muscles."
      },
      {
       "t": "'Leave out prednisolone on that day, because of the wound'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "After eight years that means shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The exam",
     "multi": true,
     "q": "Two weeks later: awake, headache gone, he's beating you again. What belongs to the plan for home? Select all that apply.",
     "sec": "followup",
     "teach": "MASK every NIGHT, power cut: battery, and a hand bag. CARD: 'no suxamethonium, no gas, on cortisone, NO oxygen alone'. VACCINES: flu, pneumococcus. COUGH training daily; cold: come EARLY. MOTHER and sisters: carriers? their HEARTS too. HIM: ask what he wants, now and later. EXAM: scribe, extra time.",
     "options": [
      {
       "t": "Mask every night, with a battery and a hand bag for power cuts",
       "ok": true,
       "why": "Without it the headache is back within days.",
       "ref": "Duchenne chapter, manage (respiratory), followup"
      },
      {
       "t": "Heart ultrasound for his mother, and a talk about carriers",
       "ok": true,
       "why": "Carriers can get a weak heart themselves.",
       "ref": "Duchenne chapter, populations (female carriers)"
      },
      {
       "t": "Exam with a scribe and extra time",
       "ok": true,
       "why": "His head is healthy. That's what he lives for.",
       "ref": "Duchenne chapter, manage (psychological/educational support)"
      },
      {
       "t": "Stop cortisone now, he's in a wheelchair anyway",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It still protects breathing, back and heart, and never suddenly."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Air, not oxygen.</b></li><li>Weak muscles and a headache every morning: carbon dioxide. The finger probe doesn't see it.</li><li>Mask with two pressures, help with coughing, oxygen only on top.</li><li>The heart yearly, ACE inhibitor early.</li><li>No suxamethonium, no anaesthetic gas, always extra cortisone. Put it on his card.</li></ul>"
  });

  add({
   "id": "blue-lips-above-the-tree-line-57f",
   "chapter": "chronic-mountain-sickness",
   "chapterTitle": "Chronic mountain sickness (Monge's disease, excessive erythrocytosis)",
   "title": "Blue lips above the tree line",
   "teaser": "She was born up here and has never stayed in the valley for longer than a week. 'We highlanders have thick blood,' she laughs. But her lips are the colour of plums, her ears buzz, and for months she's been sleeping sitting up. The blood drop on the test strip is almost black.",
   "specialty": "Mountain medicine",
   "hue": 226,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Thick Blood",
   "diagnosis": "Chronic mountain sickness",
   "patient": "Woman, 57 years, 72 kg",
   "setting": "Health post in Laya, about 3,800 metres",
   "vitals": {
    "Temp": "36.4 °C",
    "Pulse": "92",
    "BP": "148/94",
    "SpO2": "77%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Living high makes the blood a little thicker. In a few the body overdoes it: the blood becomes syrup. And the clue she gives you herself: down in the valley she's healthy."
   },
   "objectives": [
    {
     "t": "Tell thick blood from normal highland blood",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the causes hidden behind it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Weigh up valley, tablet and bloodletting",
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
   "intro": "<p><b>Headache, buzzing ears, tingling hands, bad sleep for a year.</b> <b>Blue lips, thick veins.</b> Keeps the village shop, 11 kg heavier since her periods stopped seven years ago. Feels well every time she fetches goods in Punakha.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breathless, palpitations, sleep, headache, buzzing, tingling, blue, veins (each 0–3 points); BETTER IN THE VALLEY?; snores, stops breathing; smoking; wood stove; PERIODS: since when gone?; cough for years; legs, face swollen; gout; stroke, clots; itching after a hot bath, spleen (blood illness); testosterone; how long up here",
       "a": "<b>Better after three days in Punakha; snores loudly with pauses; sits all day beside a smoking stove without a pipe; never smoked; left big toe swollen twice; no itching.</b>",
       "k": "key",
       "min": 1,
       "why": "Snoring, smoke, weight: three brakes on breathing that can be removed. Until menopause her hormones drove her breathing.",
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
       "t": "Lips, nails; veins of eyes and hands; oxygen at rest for 5 min and lying; lungs: wheeze; heart: loud second sound; neck veins, liver, ankles; SPLEEN; throat, neck size; feet: gout; nerves",
       "a": "<b>Plum-blue; eyes red with thick veins; 77%, lying 73%; second sound loud; ankles slightly swollen; spleen not felt; neck 41 cm.</b>",
       "k": "key",
       "min": 1,
       "why": "At this height a healthy highlander has about 86 to 90%. 77% is too low even for up here.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Haemoglobin and blood count",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 21.4 g/dL (limit for women up here 19, for men 21); white cells and platelets normal.</b>",
       "k": "key",
       "why": "Only the red ones are raised: against a blood illness, in which often all are high.",
       "sec": "invest"
      },
      {
       "t": "Points: breathless 2, sleep 2, blue 2, veins 1, tingling 1, headache 2, buzzing 1, haemoglobin 3",
       "tier": 1,
       "tat": 5,
       "a": "<b>14 points: moderate (11–14).</b>",
       "k": "key",
       "why": "From 6 points it counts as chronic mountain sickness, from 15 as severe.",
       "sec": "invest"
      },
      {
       "t": "Breathing test",
       "tier": 2,
       "tat": 20,
       "a": "<b>Slightly narrowed airways.</b>",
       "k": "key",
       "why": "Smoke from the stove. One of the causes, not the only one.",
       "sec": "invest"
      },
      {
       "t": "Uric acid, creatinine, urine",
       "tier": 1,
       "tat": 60,
       "a": "<b>9.4 mg/dL; 1.1; no blood.</b>",
       "k": "key",
       "why": "Explains the toe. Blood in the urine would point to a kidney tumour.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart (in Punakha)",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Right heart slightly wide, pressure in the lung arteries raised.</b>",
       "k": "key",
       "why": "The right heart is already pumping against syrup and narrow vessels.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Highland blood",
     "q": "'All of us have thick blood.' Hb 21.4, 77%, 14 points. What do you say to her?",
     "sec": "pearls",
     "teach": "NORMAL up here: Hb a bit higher (often 15–18). ILLNESS: MEN ≥ 21, WOMEN ≥ 19 + complaints, BETTER in the valley. EXCLUDE: lungs, SLEEP APNOEA, heart defect, kidney tumour, POLYCYTHAEMIA VERA (itching, spleen, all cells up: JAK2, EPO low). COMPARE with her sisters: they have 15.",
     "options": [
      {
       "t": "'A little thicker is normal, 21.4 isn't. Your blood has become syrup, and it's straining your heart and head'",
       "ok": true,
       "why": "For women the line is 19, and she's far above it.",
       "ref": "Chronic mountain sickness chapter, pearls ('normal for altitude'), glance"
      },
      {
       "t": "'Yes, that's normal in the mountains'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She would have her stroke with this sentence in her ear."
      },
      {
       "t": "'That's leukaemia'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "White cells and platelets are normal, and in the valley she's well."
      },
      {
       "t": "'You drink too little'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Dryness doesn't make 21.4 for a whole year."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What helps?",
     "q": "What is the one thing that heals this illness, and what do you say if she can't do it?",
     "sec": "manage",
     "teach": "HEALS: LIVING LOWER (Hb falls within weeks). IF NOT: WINTER in the valley (December–March: Punakha, as many families do anyway); no tobacco; weight; SLEEP APNOEA mask; stove with a pipe; vaccines. EVERY extra percent of oxygen lowers the blood. NO water tablets like furosemide: thicker still.",
     "options": [
      {
       "t": "'The valley heals you. If you can't stay there, then at least the winters. And a pipe for the stove, less weight, and your sleep looked into'",
       "ok": true,
       "why": "Half the way is far better than none.",
       "ref": "Chronic mountain sickness chapter, subtitle (descent curative; smoking, weight, apnoea), manage"
      },
      {
       "t": "'You have to sell your shop tomorrow'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She won't, and she won't come back either."
      },
      {
       "t": "'There's nothing to be done up here'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At least five things can be done."
      },
      {
       "t": "'Furosemide 40 mg against the swollen ankles'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It takes water and leaves thicker blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablet and needle",
     "q": "She's staying until autumn. Headache severe, tingling. What do you begin?",
     "sec": "drugs",
     "teach": "ACETAZOLAMIDE 250 mg DAILY: more breathing, oxygen up, Hb down (small studies). Tingling fingers, a lot of urine; not with sulfa allergy with anaphylaxis, severe kidney or liver disease. BLOODLETTING for severe complaints: 400–500 ml, REPLACE with the same amount of saline, lying down. Works for weeks. TOO OFTEN: iron deficiency.",
     "options": [
      {
       "t": "Acetazolamide 250 mg daily. And once, lying down, take 450 ml of blood and replace it with the same amount of saline",
       "ok": true,
       "why": "The headache eases the same day, the tablet carries on.",
       "ref": "Chronic mountain sickness chapter, subtitle (acetazolamide, isovolaemic venesection), bt note (district hospitals)"
      },
      {
       "t": "Bloodletting every week until Hb is 14",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Then she'll be low in iron and without strength at 3,800 metres."
      },
      {
       "t": "Take 1.5 litres at once without replacement",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With 77% oxygen that can bring a stroke or a collapse."
      },
      {
       "t": "Dexamethasone 8 mg daily for months",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It's for the acute illness of travellers, not for years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The toe",
     "q": "Uric acid 9.4, twice an inflamed big toe. The assistant wants to give hydrochlorothiazide for the pressure 148/94. What do you suggest?",
     "sec": "complications",
     "teach": "MANY red cells = much URIC ACID = GOUT. PRESSURE: NOT thiazide (uric acid up, blood thicker). LOSARTAN 50 mg: lowers pressure AND uric acid (possibly also Hb a little). GOUT ≥ 2 a year: ALLOPURINOL 100 mg, slowly up, with colchicine at first. CLOTS: move, drink, leg swollen or weakness: come at once.",
     "options": [
      {
       "t": "Losartan 50 mg, and allopurinol 100 mg because of the second attack",
       "ok": true,
       "why": "One tablet for two problems.",
       "ref": "Chronic mountain sickness chapter, complications (gout), drugs (allopurinol); losartan and urate STANDARD"
      },
      {
       "t": "Hydrochlorothiazide 25 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It brings the third attack and thickens the blood."
      },
      {
       "t": "Aspirin 1 g for the toe",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It holds uric acid back and makes the stomach bleed."
      },
      {
       "t": "Nothing: 148 is normal for her age",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "With thick blood every point counts towards a stroke."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The village",
     "multi": true,
     "q": "In Laya you see more people with blue lips. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "COUNT: Hb + oxygen in everyone with headache, blue lips, bad sleep; from menopause women too. SWOLLEN LEGS, full neck veins: heart ultrasound. ITCHING + big spleen + Hb 22: JAK2. CHILD born below, now blue, swollen, liver large: DOWN AT ONCE. TRAVELLER with headache on day 2: that's ACUTE sickness.",
     "options": [
      {
       "t": "Man, 58, smoker, Hb 22.6, headache, blue: the same illness",
       "ok": true,
       "why": "For men the limit is 21, and tobacco makes it more likely.",
       "ref": "Chronic mountain sickness chapter, glance (≥ 21 M), subtitle (smoking)"
      },
      {
       "t": "Man, 48, Hb 22, itching after hot baths, large spleen: look for a blood illness",
       "ok": true,
       "why": "That doesn't get better in the valley.",
       "ref": "Chronic mountain sickness chapter, scenarios (JAK2: polycythaemia vera)"
      },
      {
       "t": "Teacher's baby, 5 months, born in Phuentsholing, blue, swollen, liver large: down today",
       "ok": true,
       "why": "The right heart is failing. It heals in the valley.",
       "ref": "Chronic mountain sickness chapter, populations (subacute infantile mountain sickness)"
      },
      {
       "t": "Traveller on day two, headache, vomiting, unsteady: chronic mountain sickness, start acetazolamide and come again in a month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "That's acute sickness with a swelling brain: dexamethasone, oxygen, DOWN NOW."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Thick blood.</b></li><li>Men from 21, women from 19 g/dL with complaints: that's no longer normal for the mountains.</li><li>She's well in the valley: that's the diagnosis and the cure.</li><li>Smoke, weight, snoring. Acetazolamide 250 mg, bloodletting rarely and with replacement.</li><li>No thiazide, no furosemide. Itching and a large spleen: another illness.</li></ul>"
  });

  add({
   "id": "the-fever-that-feels-fine-41f",
   "chapter": "fever-unknown-origin",
   "chapterTitle": "Fever of unknown origin (FUO / PUO)",
   "title": "The fever that feels fine",
   "teaser": "Four weeks of 39 °C. Three antibiotics, two hospitals, a folder as thick as a brick. And the woman with the fever sits cross-legged on the bed, eating chilli cheese and asking whether she can go home. Something doesn't fit. Perhaps nobody has read the last page of the folder.",
   "specialty": "Infection and fever",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Takes Things Away",
   "diagnosis": "Drug fever from phenytoin",
   "patient": "Woman, 41 years, 54 kg",
   "setting": "Medical ward, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "39.1 °C",
    "Pulse": "84",
    "BP": "118/74",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 99,
   "decay": {
    "grace": 99,
    "every": 5,
    "drop": 3,
    "why": "In a long fever everyone adds something: one more test, one more antibiotic. Sometimes the solution is to take something away. The pulse and the appetite have been saying so for weeks."
   },
   "objectives": [
    {
     "t": "Go through a long fever in the right order",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the signs of a fever caused by medicines",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop, wait and know when TB must still be sought",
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
   "intro": "<p><b>39 °C almost every day for four weeks.</b> <b>She looks and feels amazingly well.</b> Ceftriaxone, doxycycline and levofloxacin without any effect. Six weeks ago a head injury when a branch fell on her.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever measured by whom, when; chills, sweat, WEIGHT; cough, TB in the house; animals, raw milk, forest, ticks (eschar!), travel; teeth, back, urine, belly; joints, rash, hair, mouth; headache, jaw (over 50); sex, needles; ALL MEDICINES with the DATE OF THE FIRST TABLET; allergies",
       "a": "<b>Weight unchanged; no night sweats; no cough; no eschar; phenytoin 300 mg since the head injury 'to prevent fits', never had one; fever began on day 13 of it.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever that begins 1 to 3 weeks after a new drug: the drug is a suspect until cleared.",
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
       "t": "The whole body AGAIN, without folder: scalp and temples, eyes, mouth, teeth; nodes in all places; heart: new murmur; lungs; liver, spleen; back: tap; skin, armpits, groin: eschar; nails; joints; breast; rash",
       "a": "<b>Nothing. No nodes, no murmur, no spleen, no rash, no eschar. Pulse 84 at 39.1 °C.</b>",
       "k": "key",
       "min": 1,
       "why": "39.1 usually makes the pulse 110. Too slow for the fever: drug, typhoid, scrub typhus, among others.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count with film",
       "tier": 1,
       "tat": 60,
       "a": "<b>White cells 7,800, eosinophils 12% (936); no malaria.</b>",
       "k": "key",
       "why": "Eosinophils up: medicine or worms. Bacteria usually push them down.",
       "sec": "invest"
      },
      {
       "t": "CRP and procalcitonin",
       "tier": 1,
       "tat": 60,
       "a": "<b>38; 0.1 (normal).</b>",
       "k": "key",
       "why": "A little inflammation, nothing for four weeks of a dangerous germ.",
       "sec": "invest"
      },
      {
       "t": "Liver values, creatinine, urine",
       "tier": 1,
       "tat": 60,
       "a": "<b>ALT 84; creatinine 0.8; urine clean.</b>",
       "k": "key",
       "why": "Slightly irritated liver: phenytoin does that too. Watch for the severe form.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures three times WITHOUT antibiotics, HIV, typhus and brucella tests, sputum Xpert",
       "tier": 2,
       "tat": 4320,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "Three cultures after two days without antibiotics: valve infection becomes unlikely.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, ultrasound of the belly and heart",
       "tier": 2,
       "tat": 90,
       "a": "<b>Normal; no nodes, no abscess, valves clean.</b>",
       "k": "key",
       "why": "The common large causes have been looked for.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The folder",
     "q": "Four weeks of fever, basic tests clean, she feels well. What is your next step?",
     "sec": "manage",
     "teach": "LONG FEVER > 38.3 °C, > 3 weeks. ORDER: 1 MEASURE it yourself. 2 STOP every medicine that isn't vital. 3 ASK and EXAMINE again, every day. 4 cultures ×3, HIV, TB, exposure tests, pictures. 5 CT, heart, BIOPSY. NO blind antibiotics, NO cortisone: they hide TB, lymphoma, valves. EXCEPT: unstable, no white cells, temple arteritis.",
     "options": [
      {
       "t": "Stop all medicines that aren't vital, and examine her again from head to toe",
       "ok": true,
       "why": "That costs nothing, and it's what's still missing.",
       "ref": "Fever chapter, subtitle (approach), pearls (forgetting drug fever, single examination)"
      },
      {
       "t": "A fourth antibiotic: meropenem",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Three have shown that it isn't that."
      },
      {
       "t": "Prednisolone 40 mg to see what happens",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would cover up TB and lymphoma."
      },
      {
       "t": "Send her home: she's well",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "39 for four weeks deserves an answer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The suspect",
     "q": "What speaks for phenytoin as the culprit? Pick the best line of reasoning.",
     "sec": "ddx",
     "teach": "DRUG FEVER: begins day 5–21 (can be later); patient surprisingly WELL; PULSE too slow; EOSINOPHILS; ALT; rash only in 1 of 5. CULPRITS: PHENYTOIN, carbamazepine, allopurinol, SULFA, penicillins, cephalosporins, isoniazid/rifampicin, minocycline. PROOF: gone within 48–72 h (rarely a week) after STOPPING.",
     "options": [
      {
       "t": "Began on day 13, feels well, pulse 84 at 39.1, eosinophils 12%, nothing else found",
       "ok": true,
       "why": "Four signs in one direction. The proof is stopping it.",
       "ref": "Fever chapter, subtitle (miscellaneous: drug fever), ddx; timing STANDARD"
      },
      {
       "t": "None: without a rash it can't be a drug",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Only about one in five has a rash."
      },
      {
       "t": "The head injury has broken her thermostat",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That happens only with severe brain damage, not when eating cheese."
      },
      {
       "t": "Fever is always infection",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A quarter to a half of long fevers aren't."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Can one stop it?",
     "q": "The colleague warns, 'Without phenytoin she'll get fits!' She never had one, CT was clean, six weeks have passed. What do you say?",
     "sec": "drugs",
     "teach": "PHENYTOIN after head injury: prevents fits only in the FIRST 7 DAYS and only makes sense in SEVERE injury. Never a fit + 6 weeks: STOP. If someone HAS epilepsy: change at once to LEVETIRACETAM 500 mg twice daily; NOT carbamazepine or phenobarbital (react alike in up to half). No driving, no ladder for a while.",
     "options": [
      {
       "t": "'It should have been stopped after seven days. She never had a fit. We're stopping it today'",
       "ok": true,
       "why": "The benefit ended five weeks ago.",
       "ref": "Fever chapter, subtitle (stop non-essential drugs); seizure prevention for 7 days STANDARD"
      },
      {
       "t": "'Then change to carbamazepine'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It resembles phenytoin: often the same reaction."
      },
      {
       "t": "'Halve it'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A drug fever doesn't go by the dose."
      },
      {
       "t": "'Diazepam daily instead'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Tired, dependent and unnecessary."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "60 hours later",
     "q": "36.7 °C since this morning, for the first time in four weeks. The student asks, 'Shall we give one tablet again as proof?' What do you say?",
     "sec": "pearls",
     "teach": "NEVER TEST AGAIN with phenytoin, carbamazepine, allopurinol, sulfa: next time it may be DRESS (rash, face swollen, liver, nodes) or skin peeling (SJS/TEN). WRITE: in the folder, on a CARD: phenytoin + relatives. FEVER stays > 1 WEEK after stopping: start again, look for TB, lymphoma.",
     "options": [
      {
       "t": "'No. The fall is proof enough. She gets an allergy card: phenytoin, carbamazepine, phenobarbital'",
       "ok": true,
       "why": "The next contact could cost her skin or liver.",
       "ref": "Fever chapter, subtitle (drug fever); cross-reaction and rechallenge STANDARD"
      },
      {
       "t": "'Yes, a small one, under observation'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could be a severe reaction with liver failure."
      },
      {
       "t": "'Nothing needs writing down, she'll remember'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In the next emergency she may be unconscious."
      },
      {
       "t": "'It was the levofloxacin after all'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "That was stopped 12 days ago, without any effect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next folders",
     "multi": true,
     "q": "Three more long fevers on your ward. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "IN BHUTAN: TB outside the lungs, scrub typhus, typhoid, brucella (raw milk), lymphoma. > 50 + HEADACHE + jaw pain + high ESR: TEMPLE ARTERITIS: prednisolone TODAY, or she goes blind. FERRITIN huge + salmon-coloured rash + joints + sore throat: STILL. New MURMUR: valve. WEIGHT + sweat + nodes: BIOPSY.",
     "options": [
      {
       "t": "Woman, 72, headache, jaw pain on chewing, ESR 110: prednisolone today, sample within days",
       "ok": true,
       "why": "Here waiting costs her eyesight.",
       "ref": "Fever chapter, scenarios (GCA), subtitle (exceptions)"
      },
      {
       "t": "Man, 35, thinner, night sweats, node over the collarbone: take out the whole node for the microscope AND for TB",
       "ok": true,
       "why": "The two commonest causes in one sample.",
       "ref": "Fever chapter, bt note (extrapulmonary TB, lymphoma), subtitle (targeted biopsy)"
      },
      {
       "t": "Herder, 50, raw milk, back pain, fever in waves: brucella test, and doxycycline with a partner drug if positive",
       "ok": true,
       "why": "Never doxycycline alone, or it comes back.",
       "ref": "Fever chapter, bt note (brucellosis), drugs (doxycycline)"
      },
      {
       "t": "Everyone with fever over three weeks gets prednisolone as a trial",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It hides what you're looking for."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Takes things away.</b></li><li>Long fever: stop everything that isn't vital, and examine again every day.</li><li>Feels well, pulse too slow, eosinophils, new drug 1 to 3 weeks before: drug fever. Gone in two to three days.</li><li>Never give it again as a test. Allergy card with the relatives of the drug.</li><li>No blind antibiotics or cortisone, except temple arteritis: at once.</li></ul>"
  });

  add({
   "id": "father-aunt-grandfather-37f",
   "chapter": "lynch-syndrome",
   "chapterTitle": "Lynch syndrome",
   "title": "Father, aunt, grandfather",
   "teaser": "She has come only for iron tablets. While talking she counts on her fingers: 'Father bowel, at 44. His sister womb, at 51. Grandfather bowel too.' Three fingers. Then she adds, 'And I've been spotting between my periods since spring, but that's probably stress.'",
   "specialty": "Cancer and genes",
   "hue": 304,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three-Two-One",
   "diagnosis": "Lynch syndrome (inherited MSH2 change) with a precancerous womb lining",
   "patient": "Woman, 37 years, 58 kg",
   "setting": "Women's clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "82",
    "BP": "112/72",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Three fingers are a diagnosis. In this family a repair tool of the cells is missing, and cancers arise early, in bowel and womb. Whoever hears it can prevent the next three. But first the bleeding must be explained."
   },
   "objectives": [
    {
     "t": "Recognise the family pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look into womb and bowel now, not at 50",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan prevention for her and the relatives",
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
   "intro": "<p><b>Spotting between periods for eight months.</b> <b>Father bowel cancer at 44, his sister womb cancer at 51, their father bowel cancer.</b> Two children, 14 and 11, family complete. Tired.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "FAMILY as a drawing: who, which cancer, at what AGE, three generations, both sides; womb, ovary, stomach, small bowel, ureter, brain, skin; tested tumour?; HERSELF: spotting, after sex, stool blood, habit, weight, urine blood; pregnancy wish; aspirin: ulcer, bleeding; what does she fear?",
       "a": "<b>Father's tumour is kept in pathology; no stool blood seen; no more children wanted; no ulcer; fear: 'that my daughter gets it'.</b>",
       "k": "key",
       "min": 1,
       "why": "3 relatives, 2 generations, 1 under 50: 3-2-1. That's the old rule for this illness.",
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
       "t": "Pale; belly: lump, water; speculum: cervix, blood; bimanual: womb, ovaries; finger in the rectum; skin: lumps on the face; nodes; weight, height",
       "a": "<b>Pale lids; cervix healthy; womb normal size, ovaries free; rectum empty, no blood.</b>",
       "k": "key",
       "min": 1,
       "why": "A healthy cervix makes the womb lining the suspect.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test, blood count, ferritin",
       "tier": 1,
       "tat": 60,
       "a": "<b>Negative; Hb 9.4; ferritin 7.</b>",
       "k": "key",
       "why": "37, spotting only: that isn't enough for 9.4. Think of a bleeding bowel too.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound through the vagina",
       "tier": 2,
       "tat": 20,
       "a": "<b>Lining 16 mm, uneven; ovaries normal.</b>",
       "k": "key",
       "why": "Before menopause thickness proves nothing. The sample decides.",
       "sec": "invest"
      },
      {
       "t": "Sample of the womb lining",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Crowded glands with changed cells (atypical hyperplasia), no cancer.</b>",
       "k": "key",
       "why": "A step before cancer. In up to a third there's already cancer beside it.",
       "sec": "invest"
      },
      {
       "t": "Colonoscopy",
       "tier": 3,
       "tat": 1440,
       "a": "<b>14 mm flat polyp on the right, removed completely: precursor. Rest clean.</b>",
       "k": "key",
       "why": "A cancer that will never happen.",
       "sec": "invest"
      },
      {
       "t": "Father's tumour: four repair proteins; then her blood",
       "tier": 3,
       "tat": 43200,
       "a": "<b>MSH2 and MSH6 missing in the tumour; the same MSH2 change found in her blood.</b>",
       "k": "key",
       "why": "First test the TUMOUR of an ill person, then the healthy one is a simple yes or no.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three fingers",
     "q": "Father at 44, aunt at 51, grandfather. She's 37, spotting. What do you do with this information?",
     "sec": "presentation",
     "teach": "3-2-1: THREE relatives with bowel/womb cancer (or ovary, stomach, small bowel, ureter), TWO generations, ONE under 50 = LYNCH until disproved: 1 in 300 people carry it. BETTER still: test EVERY bowel and womb cancer. SPOTTING in such a family: SAMPLE now, at any age. IRON deficiency: BOWEL too.",
     "options": [
      {
       "t": "Suspect Lynch: sample of the womb lining, colonoscopy, and have father's tumour tested",
       "ok": true,
       "why": "At 37 with this family nobody waits.",
       "ref": "Lynch chapter, subtitle (Amsterdam 3-2-1, universal testing), presentation"
      },
      {
       "t": "Iron tablets and check in six months",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "They'd cover up two illnesses."
      },
      {
       "t": "Hormone tablets against the spotting",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They'd stop the bleeding, but not the cause."
      },
      {
       "t": "Bad luck: cancer is common",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Not three times and at 44."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The womb",
     "q": "MSH2 change, changed lining, family complete. She asks, 'What would you do?'",
     "sec": "manage",
     "teach": "MSH2/MLH1: womb cancer up to 50%, ovary up to about 1 in 6. FAMILY COMPLETE: remove WOMB + tubes + OVARIES from about 35–40 (PMS2 later). WITH changed cells: NOW. THEN: HORMONES until ~51 against hot flushes, heart and bones (without womb: oestrogen alone). WISH for a child: progestogen + samples every 3–6 months.",
     "options": [
      {
       "t": "Recommend removing womb, tubes and ovaries soon, then oestrogen until about 51",
       "ok": true,
       "why": "It treats the precursor and prevents two cancers.",
       "ref": "Lynch chapter, subtitle (risk-reducing surgery after childbearing), scenarios (MSH2 carrier, 38); atypical hyperplasia STANDARD"
      },
      {
       "t": "Remove the womb only, keep the ovaries for ever",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The ovary is at risk too, and hard to watch."
      },
      {
       "t": "Wait until she's 50",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "In up to a third there's already cancer beside it."
      },
      {
       "t": "Radiation as prevention",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It harms and doesn't prevent."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bowel",
     "q": "The polyp is out. When does she come again, and what else protects her?",
     "sec": "followup",
     "teach": "COLONOSCOPY every 2 YEARS: from 25 with MLH1/MSH2, from 35 with MSH6/PMS2. Here a polyp turns to cancer in 1–3 years instead of 10. ASPIRIN 75 mg daily (150 from BMI 30) for at least 2 years: about HALF as many bowel cancers later. NOT with ulcer, before testing for HELICOBACTER. No smoking, weight.",
     "options": [
      {
       "t": "Every two years, and aspirin 75 mg daily after looking for Helicobacter",
       "ok": true,
       "why": "One takes out the precursors, the other slows their growth.",
       "ref": "Lynch chapter, glance (2-yearly colonoscopy), subtitle (aspirin, H. pylori); dose STANDARD (CaPP3; UK Lynch advice 2025: 75 mg)"
      },
      {
       "t": "In ten years, like everyone else",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In this family a polyp needs only one to three."
      },
      {
       "t": "Stool test every year is enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For her it isn't sensitive enough."
      },
      {
       "t": "Remove the whole bowel as prevention",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Colonoscopies protect her nearly as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The daughter",
     "q": "'Test my children tomorrow, please!' They're 14 and 11. What do you say?",
     "sec": "populations",
     "teach": "50% per child, same for BROTHERS and SISTERS. CHILDREN: NOT now: no consequence before 25, and it's THEIR decision as adults (18+). ADULT relatives: offer NOW, with counselling: siblings, cousins from father's side. NEGATIVE = normal risk, no more colonoscopies. RARE: both parents carriers: ill as a child.",
     "options": [
      {
       "t": "'They'll decide themselves when they're grown up. Nothing would change before 25. But your brothers and sisters should be tested now'",
       "ok": true,
       "why": "It protects the children from a burden without any benefit.",
       "ref": "Lynch chapter, subtitle (cascade testing), pearls (no cascade testing); testing of minors STANDARD"
      },
      {
       "t": "'Yes, tomorrow'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It takes the choice away from them and changes nothing for ten years."
      },
      {
       "t": "'Tell the family nothing, it only frightens them'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her brother might have a polyp today."
      },
      {
       "t": "'Only daughters can inherit it'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Sons inherit it just as often, and so do brothers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The laboratory calls",
     "multi": true,
     "q": "Three results from other patients with bowel cancer. What do you conclude? Select all that apply.",
     "sec": "invest",
     "teach": "REPAIR PROTEINS in EVERY bowel and womb cancer. MLH1 (+PMS2) MISSING: test BRAF or methylation: BRAF V600E = usually NOT inherited (older, chance). BRAF normal: BLOOD. MSH2/MSH6 MISSING: almost always inherited: BLOOD. ALL present: rarely Lynch. MISSING + advanced: IMMUNE therapy works very well.",
     "options": [
      {
       "t": "Man, 42, MLH1 and PMS2 missing, BRAF normal: genetic test in the blood",
       "ok": true,
       "why": "Young, and no other explanation.",
       "ref": "Lynch chapter, scenarios (CRC at 42, BRAF wild-type)"
      },
      {
       "t": "Woman, 78, MLH1 missing, BRAF V600E changed: probably not inherited",
       "ok": true,
       "why": "It arose by chance with age.",
       "ref": "Lynch chapter, scenarios (MLH1 loss, BRAF V600E: likely sporadic)"
      },
      {
       "t": "Repair proteins missing and spread to the liver: ask for immune therapy",
       "ok": true,
       "why": "Those tumours respond especially well.",
       "ref": "Lynch chapter, glance (dMMR cancers respond to immunotherapy)"
      },
      {
       "t": "Man, 60, no family history: no testing needed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then half of the carriers are missed. Every tumour is tested."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Three, two, one.</b></li><li>Three relatives with bowel or womb cancer, two generations, one under 50: think of Lynch. Better: test every such tumour.</li><li>Spotting in such a family: a sample now, at any age.</li><li>Colonoscopy every two years from 25, aspirin, and after the last child womb and ovaries out.</li><li>Offer testing to adult relatives now, and to children when they can decide for themselves.</li></ul>"
  });
})();
