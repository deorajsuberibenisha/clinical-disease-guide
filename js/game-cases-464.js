/* Clinical Quest cases, set 464 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: everyday emergencies 1.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "sitting-up-all-night-63f",
   "chapter": "acute-heart-failure",
   "chapterTitle": "Acute heart failure: emergency management",
   "title": "She cannot lie down",
   "teaser": "A 63-year-old woman sat by the window all night, fighting for air. Pink froth is on her scarf. She was given an inhaler, with no benefit.",
   "specialty": "Cardiology / Emergency",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measure the Urine",
   "diagnosis": "Acute heart failure with pulmonary oedema from very high blood pressure",
   "patient": "Woman, 63 years, 58 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "BP": "196/112",
    "Pulse": "118",
    "SpO2": "82%",
    "RR": "36"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her lungs are filling with fluid."
   },
   "objectives": [
    {
     "t": "Tell a wet lung from a tight one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Unload the heart quickly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Check that treatment is working",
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
   "intro": "<p>She <b>sits bolt upright, gasping</b>, with pink froth at her lips.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, lying flat, cough, chest pain, tablets, salt, fever, urine, past illness",
       "a": "<b>Worse for three nights; sleeps on four pillows; no chest pain or fever; ran out of blood pressure tablets two weeks ago; takes furosemide 40 mg by mouth daily; salty butter tea all day.</b>",
       "k": "key",
       "min": 1,
       "why": "Missed tablets and salt are common triggers. Her usual furosemide dose sets the emergency dose.",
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
       "t": "Neck veins, lungs, heart, ankles, skin, calves",
       "a": "<b>High neck veins; crackles to the mid-chest on both sides; extra heart sound; ankles swollen; hands warm; calves equal.</b>",
       "k": "key",
       "min": 1,
       "why": "Wet lungs with warm hands: she is overloaded, but the blood still reaches her organs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG and troponin",
       "tier": 1,
       "tat": 15,
       "a": "<b>Fast sinus rhythm, thick left ventricle, no ST rise; troponin slightly raised and stable.</b>",
       "k": "key",
       "why": "Always look for a heart attack or a rhythm that started it.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Large heart; both lungs white around the centre; small effusions.</b>",
       "k": "key",
       "why": "It confirms fluid. Treatment has already begun.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, sodium and potassium",
       "tier": 1,
       "tat": 30,
       "a": "<b>Creatinine 1.2 mg/dL; sodium 138; potassium 3.7.</b>",
       "k": "key",
       "why": "Furosemide lowers potassium, so you need a starting value.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "The letter says asthma. Why is she breathless?",
     "sec": "ddx",
     "teach": "Fluid: high neck veins, crackles, swollen ankles, extra heart sound. Asthma: wheeze and a past history, and no swollen neck veins.",
     "options": [
      {
       "t": "Her heart is failing and her lungs are flooded",
       "ok": true,
       "why": "Neck veins, crackles, ankles and X-ray all say fluid.",
       "ref": "Acute heart failure chapter, presentation"
      },
      {
       "t": "Asthma that needs more inhaler",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The inhaler failed, and asthma does not swell the neck veins."
      },
      {
       "t": "Pneumonia",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "There is no fever, and both sides are wet at once."
      },
      {
       "t": "Panic",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Panic does not cause pink froth or an oxygen level of 82%."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First ten minutes",
     "multi": true,
     "q": "What do you start in the first ten minutes? Select all.",
     "sec": "glance",
     "teach": "Sit up; oxygen if below 90%; CPAP for pulmonary oedema; GTN if systolic above 110; IV furosemide 1–2 times the daily tablet dose.",
     "options": [
      {
       "t": "Sit her up with oxygen, and use CPAP if you have it",
       "ok": true,
       "why": "It opens the wet air sacs and rests her tired muscles.",
       "ref": "Acute heart failure chapter, glance"
      },
      {
       "t": "GTN, because the systolic is 196",
       "ok": true,
       "why": "It opens the vessels, so the heart pushes against less pressure. It is safe above 110.",
       "ref": "Acute heart failure chapter, glance"
      },
      {
       "t": "Furosemide 40–80 mg IV",
       "ok": true,
       "why": "Her tablet is 40 mg: 1 × 40 = 40 mg, 2 × 40 = 80 mg.",
       "ref": "Acute heart failure chapter, glance"
      },
      {
       "t": "One litre of saline for the fast pulse",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Her pulse is fast because she is drowning. This would finish it."
      },
      {
       "t": "Lay her flat for a full examination",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Lying flat sends more fluid into the lungs, and she may arrest."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Response",
     "q": "Six hours after 40 mg she has passed 240 mL of urine in total. She is still wet. What now?",
     "sec": "scenarios",
     "teach": "240 mL ÷ 6 h = 40 mL/h. The target is above 100–150 mL/h. Double the dose, and then add a second type of diuretic if needed.",
     "options": [
      {
       "t": "Double the IV furosemide dose, and check again",
       "ok": true,
       "why": "40 mL/h is far below 100–150. The dose was too small.",
       "ref": "Acute heart failure chapter, glance and scenarios"
      },
      {
       "t": "Wait until tomorrow",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "She would stay flooded all night."
      },
      {
       "t": "Stop it, because it has failed",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It has not failed. It was under-dosed."
      },
      {
       "t": "Give 400 mg in one fast push",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Ten times the dose, pushed quickly, can damage hearing and salts. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Going home",
     "q": "Four days later she walks without breathlessness. What most lowers the risk of return?",
     "sec": "followup",
     "teach": "Start the medicines that lengthen life before discharge, raise them quickly, and see her within 1–2 weeks. STRONG-HF: fewer deaths and returns.",
     "options": [
      {
       "t": "Start heart failure medicines now, and see her within 1–2 weeks",
       "ok": true,
       "why": "Fast dose increases with close visits reduced deaths and readmissions.",
       "ref": "Acute heart failure chapter, followup"
      },
      {
       "t": "Furosemide alone, with a visit in six months",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Furosemide relieves symptoms, but does not protect the heart."
      },
      {
       "t": "Stop every tablet if creatinine rises a little",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "A small rise is acceptable while the fluid is leaving."
      },
      {
       "t": "Bed rest for a month",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It weakens her and invites clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man of 55 is just as breathless, but BP is 78/50 and his hands are cold. The nurse brings GTN. What do you say?",
     "sec": "scenarios",
     "teach": "Cold and low pressure = cardiogenic shock. No GTN. ICU, inotrope and urgent search for a heart attack.",
     "options": [
      {
       "t": "No GTN: this is shock. ICU, a drug to strengthen the heart, and an ECG now",
       "ok": true,
       "why": "His pressure is too low for GTN, and his organs are starved.",
       "ref": "Acute heart failure chapter, scenarios"
      },
      {
       "t": "Give GTN, as for the first patient",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is meant for systolic above 110. Here it could stop his heart."
      },
      {
       "t": "Give bisoprolol",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It weakens a heart that is already failing."
      },
      {
       "t": "Give two litres of saline",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His lungs are already full of fluid."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sit up, oxygen or CPAP, GTN if systolic is above 110, IV furosemide.</b></li><li>First IV dose = 1–2 times the daily tablet dose.</li><li>Measure urine: above 100–150 mL/h means that it works.</li><li>Cold hands and low pressure = shock, a different treatment.</li></ul>"
  });

  add({
   "id": "third-day-in-ward-47m",
   "chapter": "alcohol-withdrawal",
   "chapterTitle": "Alcohol withdrawal syndrome",
   "title": "Spiders on the bed sheet",
   "teaser": "A 47-year-old man had his broken wrist fixed three days ago. Tonight he sweats, shakes and picks spiders off his sheet. The ward wants to tie him down.",
   "specialty": "Medicine / Psychiatry",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "When Was Your Last Drink?",
   "diagnosis": "Severe alcohol withdrawal with delirium tremens",
   "patient": "Man, 47 years, 60 kg",
   "setting": "Regional hospital surgical ward",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "132",
    "BP": "172/104",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His nervous system is racing out of control."
   },
   "objectives": [
    {
     "t": "Ask the question nobody asked",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Calm the brain safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect it from a second injury",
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
   "intro": "<p>On day 3 in hospital he is <b>shaking, sweating and seeing spiders</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last drink, daily amount, past fits, shakes, head injury, diet, fever source, liver, other drugs",
       "a": "<b>Last ara the night before admission; about a bottle a day for 15 years; one fit two years ago when he stopped; eats little; hit his head in the fall; no other drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "Nobody asked about alcohol on admission. The last drink was 72 hours ago.",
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
       "t": "Mind, eyes, walk, hands, head, neck, chest, belly, liver signs",
       "a": "<b>Does not know where he is; eyes move fully; coarse tremor; small scalp bruise; neck soft; lungs clear; liver edge felt; no jaundice; no flapping tremor.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal eye movements are reassuring, but thiamine is still urgent.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Capillary glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>68 mg/dL (3.8 mmol/L).</b>",
       "k": "key",
       "why": "It is low-normal, and it can fall. Thiamine goes in before glucose.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, phosphate, liver tests, INR",
       "tier": 1,
       "tat": 30,
       "a": "<b>Potassium 3.0; magnesium 1.3 mg/dL; phosphate 2.1 mg/dL; bilirubin 1.4; INR 1.1.</b>",
       "k": "key",
       "why": "Low salts feed tremor, fits and dangerous rhythms.",
       "sec": "invest"
      },
      {
       "t": "CT head",
       "tier": 2,
       "tat": 40,
       "a": "<b>No bleeding.</b>",
       "k": "key",
       "why": "He fell and is confused, so a bleed must be ruled out.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "Why is he confused on day 3?",
     "sec": "glance",
     "teach": "Hours after the last drink: shakes 6–24, fits 12–48, delirium tremens 48–96. He is at 72 hours. Still look for infection, low sugar and bleeding.",
     "options": [
      {
       "t": "Delirium tremens from stopping alcohol",
       "ok": true,
       "why": "72 hours, tremor, sweating, visions and confusion fit exactly.",
       "ref": "Alcohol withdrawal chapter, glance and presentation"
      },
      {
       "t": "Schizophrenia",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It does not begin overnight at 47 with fever and tremor."
      },
      {
       "t": "A normal reaction to the hospital",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A pulse of 132 with confusion is a medical emergency."
      },
      {
       "t": "Too much painkiller",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Opioids slow the breathing and make the pupils small."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calm",
     "q": "Which medicine treats the cause of the shaking and visions?",
     "sec": "manage",
     "teach": "Benzodiazepine guided by the CIWA-Ar score. High score (19 or more) or delirium: high doses in HDU/ICU. Phenobarbital if they fail.",
     "options": [
      {
       "t": "Diazepam in repeated doses, guided by a score, in a high-dependency bed",
       "ok": true,
       "why": "It replaces alcohol's calming effect and prevents fits.",
       "ref": "Alcohol withdrawal chapter, manage"
      },
      {
       "t": "Haloperidol alone",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It does not treat withdrawal and can make fits more likely. STANDARD."
      },
      {
       "t": "Give him ara",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is unsafe and uncontrolled, and prolongs the illness."
      },
      {
       "t": "Tie him down, with no medicine",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Fighting the straps raises his temperature and damages muscle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order",
     "q": "His glucose is 68 mg/dL and he has eaten little for weeks. A glucose drip is ready. What goes in first?",
     "sec": "pearls",
     "teach": "Thiamine before glucose. Glucose uses up the last thiamine and can bring on Wernicke's brain injury. If glucose is dangerously low, give both together (STANDARD).",
     "options": [
      {
       "t": "High-dose thiamine IV, and then the glucose",
       "ok": true,
       "why": "It protects the parts of the brain that hold memory and balance.",
       "ref": "Alcohol withdrawal chapter, manage and pearls"
      },
      {
       "t": "Glucose now, thiamine tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "That order can cause permanent memory loss."
      },
      {
       "t": "One vitamin B tablet by mouth",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "He absorbs it poorly, and the dose is far too small."
      },
      {
       "t": "Neither: 68 is almost normal",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He has had no food, and thiamine is needed whatever the glucose is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Safety",
     "multi": true,
     "q": "What else keeps him alive tonight? Select all.",
     "sec": "manage",
     "teach": "Replace potassium, magnesium and phosphate; quiet lit room; fluids; look for infection; repeat the score every 1–4 hours; watch the breathing.",
     "options": [
      {
       "t": "Replace potassium and magnesium",
       "ok": true,
       "why": "Low levels cause fits and dangerous rhythms.",
       "ref": "Alcohol withdrawal chapter, manage"
      },
      {
       "t": "Look for an infection too",
       "ok": true,
       "why": "A fever of 38.4 °C may be withdrawal, but pneumonia must not be missed.",
       "ref": "Alcohol withdrawal chapter, differential and scenarios"
      },
      {
       "t": "Repeat the score and check breathing every hour at first",
       "ok": true,
       "why": "Both too little and too much sedation are dangerous.",
       "ref": "Alcohol withdrawal chapter, investigations"
      },
      {
       "t": "Stop fluids, to reduce sweating",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He is losing water, and needs more."
      },
      {
       "t": "Discharge him to keep the ward quiet",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Untreated delirium tremens can kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A thin man with cirrhosis and jaundice is withdrawing. Which benzodiazepine is safest?",
     "sec": "populations",
     "teach": "Liver failure or old age: lorazepam (or oxazepam). It does not depend on the damaged liver steps, so it builds up less.",
     "options": [
      {
       "t": "Lorazepam in small doses",
       "ok": true,
       "why": "It clears more reliably when the liver is weak.",
       "ref": "Alcohol withdrawal chapter, populations"
      },
      {
       "t": "Diazepam in large fixed doses",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It builds up for days, and could stop his breathing."
      },
      {
       "t": "None, because of his liver",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Untreated withdrawal can also kill him."
      },
      {
       "t": "Morphine",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not treat withdrawal, and deepens liver coma."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Ask every patient on admission: when was your last drink?</b></li><li>Fits at 12–48 hours, and delirium tremens at 48–96 hours.</li><li>Thiamine before glucose.</li><li>Benzodiazepine by score, and lorazepam if the liver is failing.</li></ul>"
  });

  add({
   "id": "cord-but-no-placenta-31f",
   "chapter": "retained-placenta",
   "chapterTitle": "Third stage of labour and retained placenta",
   "title": "The baby is out, but the birth is not over",
   "teaser": "A 31-year-old mother gave birth to a healthy boy 45 minutes ago at a small health centre. The placenta has not come. An aunt says, 'Pull harder.'",
   "specialty": "Obstetrics",
   "hue": 330,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Do Not Pull",
   "diagnosis": "Retained placenta",
   "patient": "Woman, 31 years, 55 kg",
   "setting": "Primary health centre, two hours by road from hospital",
   "vitals": {
    "Pulse": "92",
    "BP": "112/70",
    "Temp": "36.8 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Heavy bleeding can begin at any minute."
   },
   "objectives": [
    {
     "t": "Know when waiting ends",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prepare before she bleeds",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove it safely",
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
   "intro": "<p><b>45 minutes after birth</b>, the placenta is still inside. She is not bleeding.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time of birth, injection given, bleeding, past births, caesarean, placenta position on scan, blood group, bladder",
       "a": "<b>Oxytocin 10 IU given at birth; about 200 mL lost; third birth; one caesarean four years ago; no scan report; has not passed urine for five hours.</b>",
       "k": "key",
       "min": 1,
       "why": "A past caesarean raises the chance that the placenta has grown into the scar. A full bladder can trap it.",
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
       "t": "Womb, bladder, cord, bleeding, pulse, colour",
       "a": "<b>Womb firm, at the navel; bladder full; cord does not lengthen; slow trickle only; not pale.</b>",
       "k": "key",
       "min": 1,
       "why": "No lengthening of the cord means that the placenta has not separated.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Haemoglobin and blood group",
       "tier": 1,
       "tat": 20,
       "a": "<b>Haemoglobin 10.8 g/dL; group B positive.</b>",
       "k": "key",
       "why": "Send blood for matching now, because blood takes time.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Decide",
     "q": "She received oxytocin at birth. When is the placenta called retained?",
     "sec": "glance",
     "teach": "After oxytocin (active management): over 30 minutes. Without it (natural): over 60 minutes. She is at 45 minutes, after oxytocin.",
     "options": [
      {
       "t": "After 30 minutes, so it is retained now",
       "ok": true,
       "why": "She had active management, and 45 minutes have passed.",
       "ref": "Retained placenta chapter, glance"
      },
      {
       "t": "After 24 hours",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then she could have bled to death or become infected."
      },
      {
       "t": "Only when she starts to bleed",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Act before the bleeding, and not after it."
      },
      {
       "t": "After 60 minutes in every birth",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "That limit is for births without oxytocin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "You are two hours from an operating theatre. What do you do now? Select all.",
     "sec": "glance",
     "teach": "Call for help, IV line and fluids, empty the bladder, oxytocin again if not bleeding, blood for matching, refer early, keep her warm.",
     "options": [
      {
       "t": "Empty her bladder with a catheter",
       "ok": true,
       "why": "This alone sometimes lets the placenta come.",
       "ref": "Retained placenta chapter, glance"
      },
      {
       "t": "Put in an IV line and repeat oxytocin",
       "ok": true,
       "why": "You will need the line at once if she bleeds.",
       "ref": "Retained placenta chapter, glance"
      },
      {
       "t": "Call the hospital and arrange transfer now",
       "ok": true,
       "why": "The road is long, and it is safer to go before she bleeds.",
       "ref": "Retained placenta chapter, Bhutan note"
      },
      {
       "t": "Ergometrine to push it out",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It can close the cervix and trap the placenta. It also raises blood pressure."
      },
      {
       "t": "Inject oxytocin into the cord vein",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "WHO no longer recommends it, because it does not help."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pulling",
     "q": "The aunt says, 'Pull harder.' What is the worst danger of pulling on a womb that is not contracted?",
     "sec": "pearls",
     "teach": "Hard pulling can turn the womb inside out: sudden shock, and no womb felt in the belly. Only a skilled person uses gentle traction, with a hand holding the womb up.",
     "options": [
      {
       "t": "The womb can turn inside out",
       "ok": true,
       "why": "This brings deep shock, sometimes with less blood than expected.",
       "ref": "Retained placenta chapter, pearls"
      },
      {
       "t": "The baby may be hurt",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The baby is already born and separate."
      },
      {
       "t": "The cord may bruise the leg",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "This is not the danger here."
      },
      {
       "t": "There is none if she can bear the pain",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Pain is not the measure of safety."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Theatre",
     "q": "In theatre, the doctor removes the placenta by hand under anaesthesia. What must be given with it?",
     "sec": "manage",
     "teach": "One dose of antibiotic before manual removal (ampicillin or cefazolin), and oxytocin afterwards. Check that the placenta is complete.",
     "options": [
      {
       "t": "One dose of antibiotic, with oxytocin after removal",
       "ok": true,
       "why": "A hand inside the womb carries germs, and the empty womb must contract.",
       "ref": "Retained placenta chapter, manage and drugs"
      },
      {
       "t": "Antibiotic tablets for one month",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "A single dose is enough if there is no infection."
      },
      {
       "t": "Nothing, if gloves are clean",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The risk of womb infection is real."
      },
      {
       "t": "Magnesium to relax the womb afterwards",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A relaxed womb bleeds heavily after birth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stuck",
     "q": "The surgeon finds no gap between the placenta and the womb, at the old caesarean scar. What now?",
     "sec": "scenarios",
     "teach": "No plane = the placenta has grown into the wall (accreta). Stop. Call a senior, prepare blood, and leave it in place until a plan is made.",
     "options": [
      {
       "t": "Stop pulling, call senior help and prepare blood",
       "ok": true,
       "why": "Tearing it off can cause bleeding that cannot be stopped.",
       "ref": "Retained placenta chapter, scenarios"
      },
      {
       "t": "Scrape it out piece by piece",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Each piece opens more large vessels."
      },
      {
       "t": "Close up and tell her that all is well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She is at high risk of severe bleeding and infection."
      },
      {
       "t": "Pull harder with both hands",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could tear the womb and cause fatal bleeding."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After oxytocin, 30 minutes is the limit.</b></li><li>Empty bladder, IV line, oxytocin, blood, and an early referral.</li><li>No ergometrine, and no hard pulling on the cord.</li><li>No plane at removal = stop, and think of a placenta grown into the scar.</li></ul>"
  });

  add({
   "id": "big-baby-trembling-3h",
   "chapter": "neonatal-hypoglycaemia",
   "chapterTitle": "Neonatal hypoglycaemia (term and late preterm, birth to 72 hours)",
   "title": "The biggest baby in the ward",
   "teaser": "A plump 4 kg boy was born three hours ago. Everybody admires him. His hands tremble when he is unwrapped, and he has not fed.",
   "specialty": "Neonatology",
   "hue": 45,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Half a Millilitre per Kilo",
   "diagnosis": "Low blood sugar in the newborn of a mother with diabetes",
   "patient": "Boy, 3 hours, 4 kg",
   "setting": "Regional hospital maternity ward",
   "vitals": {
    "Temp": "35.9 °C",
    "Pulse": "148",
    "RR": "52",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Glucose is the main fuel of his brain."
   },
   "objectives": [
    {
     "t": "Know which babies to check",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act by the number and the signs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next fall",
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
   "intro": "<p>A <b>big newborn</b> with cold feet and trembling hands. He has <b>not fed yet</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weeks, birth weight, mother's sugar, medicines, waters, birth, first feed, warmth",
       "a": "<b>39 weeks; 4 kg; mother had diabetes in pregnancy, poorly controlled; no beta-blocker; waters broke two hours before birth; cried at once; no feed yet; lay in a wet towel.</b>",
       "k": "key",
       "min": 1,
       "why": "A baby used to high sugar still makes much insulin after birth. Cold burns up the rest.",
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
       "t": "Tone, colour, breathing, tremor that stops when held, soft spot, heart, limbs",
       "a": "<b>Pink; good tone; the tremor stops when his hand is held; soft spot flat; no murmur; moves all limbs; temperature 35.9 °C.</b>",
       "k": "key",
       "min": 1,
       "why": "A tremor that stops when held is jitteriness, not a fit. He is still at risk.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood glucose before the feed",
       "tier": 1,
       "tat": 2,
       "a": "<b>1.6 mmol/L (29 mg/dL).</b>",
       "k": "key",
       "why": "It is below 2.0, so he needs action now. Confirm it on an accurate machine without waiting.",
       "sec": "invest"
      },
      {
       "t": "Infection check: blood count and CRP",
       "tier": 1,
       "tat": 40,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Sepsis can cause low sugar and low temperature.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Risk",
     "q": "Which babies need glucose checks before feeds, even if they look well?",
     "sec": "glance",
     "teach": "Mother with diabetes, small for dates, preterm, mother on beta-blockers, cold or infected babies. Healthy term babies do not need routine checks.",
     "options": [
      {
       "t": "Babies of mothers with diabetes, small or early babies, and cold or sick ones",
       "ok": true,
       "why": "They have too much insulin, too little stored sugar, or too much demand.",
       "ref": "Neonatal hypoglycaemia chapter, glance"
      },
      {
       "t": "Only babies who have fits",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A fit means that the brain is already in danger."
      },
      {
       "t": "Only small babies: big ones are safe",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Big babies of mothers with diabetes are among those at the highest risk."
      },
      {
       "t": "Every healthy baby, every hour",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "It hurts well babies and delays breastfeeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Suppose he were completely well, with glucose 1.6 mmol/L. What would you give, for 4 kg?",
     "sec": "glance",
     "teach": "1.0–1.9 and well: 40% gel 0.5 mL/kg × 4 kg = 2 mL (200 mg/kg = 800 mg) inside the cheek, then a feed. Recheck in 30–60 minutes.",
     "options": [
      {
       "t": "2 mL of 40% dextrose gel inside the cheek, then a breastfeed, with a recheck in 30–60 minutes",
       "ok": true,
       "why": "0.5 mL × 4 kg = 2 mL. The gel buys time, and milk keeps the sugar up.",
       "ref": "Neonatal hypoglycaemia chapter, glance and scenarios"
      },
      {
       "t": "20 mL of 40% dextrose gel",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Ten times the dose, and it could choke him."
      },
      {
       "t": "Plain water by spoon",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It has no sugar, and can lower his sodium."
      },
      {
       "t": "Nothing until 24 hours",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "His brain needs fuel now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Signs",
     "q": "But he is trembling and will not feed. Does that change the plan?",
     "sec": "glance",
     "teach": "Signs with glucose below 2.5 = IV glucose. 10% dextrose 2 mL/kg × 4 kg = 8 mL slowly, then an infusion. Never 50% in a newborn (STANDARD).",
     "options": [
      {
       "t": "Yes: 8 mL of 10% dextrose IV, then an infusion",
       "ok": true,
       "why": "Signs with a value below 2.5 need the vein. 2 mL × 4 kg = 8 mL.",
       "ref": "Neonatal hypoglycaemia chapter, glance"
      },
      {
       "t": "No: gel is enough for every baby",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Gel is for well babies between 1.0 and 1.9."
      },
      {
       "t": "Yes: 8 mL of 50% dextrose IV",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "This strong solution can damage veins and brain. STANDARD."
      },
      {
       "t": "Yes: 80 mL of 10% dextrose at once",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Ten times the volume would overload him, and the sugar would rebound."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Around the drip",
     "multi": true,
     "q": "What else helps his sugar stay up? Select all.",
     "sec": "glance",
     "teach": "Warmth (skin to skin), early and frequent milk, checks before each feed, and a slow reduction of the drip.",
     "options": [
      {
       "t": "Dry him and put him skin to skin with his mother",
       "ok": true,
       "why": "Cold burns his sugar. His temperature is 35.9 °C.",
       "ref": "Neonatal hypoglycaemia chapter, Bhutan note"
      },
      {
       "t": "Start milk as soon as he can, and often",
       "ok": true,
       "why": "Milk is what lets the drip come down.",
       "ref": "Neonatal hypoglycaemia chapter, glance"
      },
      {
       "t": "Check before feeds until it stays normal",
       "ok": true,
       "why": "A single good value is not proof.",
       "ref": "Neonatal hypoglycaemia chapter, glance"
      },
      {
       "t": "Stop the drip the moment one value is normal",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "His insulin is still high, and the sugar will crash."
      },
      {
       "t": "Bath him, so that he looks clean",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A bath now would cool him further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Persisting",
     "q": "On day 3 he still needs glucose at more than 8 mg/kg each minute. What does that suggest?",
     "sec": "glance",
     "teach": "A need above 8 mg/kg/min suggests too much insulin. Take insulin, ketones and cortisol during a low, and talk to a specialist.",
     "options": [
      {
       "t": "Too much insulin: take blood during a low, and call a specialist",
       "ok": true,
       "why": "The proof is only found while the sugar is low.",
       "ref": "Neonatal hypoglycaemia chapter, glance"
      },
      {
       "t": "He is just a hungry big baby",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Hunger does not use sugar at that rate."
      },
      {
       "t": "The mother's milk is weak",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Breast milk is not the cause."
      },
      {
       "t": "He has diabetes, so give insulin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His insulin is already too high, and more could kill him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Baby at risk: warm, feed early, and check before the feed.</b></li><li>Well and 1.0–1.9: gel 0.5 mL/kg with a feed.</li><li>Signs, or below 1.0: 10% dextrose 2 mL/kg IV.</li><li>Needing more than 8 mg/kg/min: think of too much insulin.</li></ul>"
  });

  add({
   "id": "painkillers-board-belly-59m",
   "chapter": "perforated-peptic-ulcer",
   "chapterTitle": "Perforated peptic ulcer",
   "title": "He will not let you touch his belly",
   "teaser": "A 59-year-old carpenter felt a stab in his belly at 6 am while lifting nothing at all. He now lies very still, and even the car journey hurt.",
   "specialty": "Surgery / Emergency",
   "hue": 15,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Air Where It Should Not Be",
   "diagnosis": "Perforated peptic ulcer",
   "patient": "Man, 59 years, 61 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "BP": "98/60",
    "Pulse": "122",
    "Temp": "37.9 °C",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Stomach acid, and then bacteria, are spreading in his belly."
   },
   "objectives": [
    {
     "t": "Recognise the silent, still belly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prepare him for the surgeon",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Close the hole, and the cause",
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
   "intro": "<p>A <b>sudden stab of pain</b> four hours ago. He <b>lies very still</b> and breathes with small breaths.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact moment, where it moved, vomiting, black stool, painkillers, steroids, alcohol, smoking, past ulcer, heart",
       "a": "<b>He can name the minute; now all over the belly; vomited once; burning pain at night for months; diclofenac daily for his back; smokes; no heart disease.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain that begins in one second means that something burst, twisted or blocked. The daily painkiller is the clue.",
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
       "t": "Belly, movement with breathing, bowel sounds, liver dullness, groins, pulses, chest",
       "a": "<b>Hard as a board; does not move with breathing; no bowel sounds; liver dullness lost; no hernia; pulses equal; chest clear.</b>",
       "k": "key",
       "min": 1,
       "why": "A rigid belly is an emergency. The liver sounds hollow because gas lies in front of it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray, standing",
       "tier": 1,
       "tat": 15,
       "a": "<b>A thin black crescent under the right diaphragm.</b>",
       "k": "key",
       "why": "Free gas is seen in about 75%. If it is absent and you still suspect it, do a CT.",
       "sec": "invest"
      },
      {
       "t": "Lactate, blood count, creatinine, amylase, blood group",
       "tier": 1,
       "tat": 25,
       "a": "<b>Lactate 3.4; white cells 17,000; creatinine 1.4 mg/dL; amylase slightly raised; blood group sent.</b>",
       "k": "key",
       "why": "A slightly raised amylase is common in perforation, and does not prove pancreatitis.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Fast sinus rhythm, no ST change.</b>",
       "k": "key",
       "why": "A heart attack can also hurt in the upper belly.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "Board-hard belly, a crescent of air under the diaphragm and daily diclofenac. What happened?",
     "sec": "presentation",
     "teach": "Sudden pain + rigid belly + free air = perforation. The commonest cause here is an ulcer, from painkillers and H. pylori.",
     "options": [
      {
       "t": "An ulcer has burst through the wall",
       "ok": true,
       "why": "The second it began, the rigid belly and the free air all agree.",
       "ref": "Perforated ulcer chapter, presentation"
      },
      {
       "t": "Pancreatitis, because amylase is raised",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Pancreatitis does not put free air under the diaphragm."
      },
      {
       "t": "Gastritis: give antacid and send him home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would die of peritonitis."
      },
      {
       "t": "A kidney stone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Stone patients roll about. He lies still."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prepare",
     "multi": true,
     "q": "The surgeon is coming. What do you do in the next 30 minutes? Select all.",
     "sec": "glance",
     "teach": "IV fluid, nasogastric tube, IV omeprazole, broad antibiotics, pain relief, nothing by mouth, urinary catheter, blood group.",
     "options": [
      {
       "t": "IV fluids, with broad antibiotics",
       "ok": true,
       "why": "He is in early shock with a dirty belly.",
       "ref": "Perforated ulcer chapter, glance"
      },
      {
       "t": "A stomach tube, and nothing by mouth",
       "ok": true,
       "why": "It stops more acid from leaking out.",
       "ref": "Perforated ulcer chapter, glance"
      },
      {
       "t": "Morphine IV in small doses",
       "ok": true,
       "why": "Pain relief does not hide the diagnosis, and it is humane. Small-dose method STANDARD.",
       "ref": "Perforated ulcer chapter, drugs"
      },
      {
       "t": "Diclofenac injection for pain",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "This drug family made the hole."
      },
      {
       "t": "Barium drink to see the hole",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Barium in the belly causes severe inflammation. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Operate",
     "q": "The CT scanner is broken. X-ray shows free air. Should you send him three hours away for a CT first?",
     "sec": "glance",
     "teach": "Free air with peritonitis is enough. Delay costs lives. The usual operation is a patch of fatty apron (omentum) over the hole, with a full wash.",
     "options": [
      {
       "t": "No: operate here, and patch the hole with omentum",
       "ok": true,
       "why": "The X-ray and the belly have made the diagnosis.",
       "ref": "Perforated ulcer chapter, glance and Bhutan note"
      },
      {
       "t": "Yes: never operate without a CT",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "CT is for doubt. Here there is none."
      },
      {
       "t": "Treat with antibiotics for a week",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He has shock and a rigid belly. That is only for selected, sealed leaks."
      },
      {
       "t": "Endoscopy to look at it",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Air blown into the stomach would push more out of the hole."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "He recovers. How do you stop it from happening again?",
     "sec": "glance",
     "teach": "Treat H. pylori and prove it is gone, stop NSAIDs, stop smoking. A stomach (gastric) ulcer needs endoscopy later, to exclude cancer.",
     "options": [
      {
       "t": "Test and treat H. pylori, stop diclofenac, and plan endoscopy if the ulcer was in the stomach",
       "ok": true,
       "why": "These remove the causes, and a cancer will not be missed.",
       "ref": "Perforated ulcer chapter, glance and followup"
      },
      {
       "t": "Bland diet for life",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Food did not cause the hole."
      },
      {
       "t": "Diclofenac again, but after meals",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Taking it with food does not make it safe."
      },
      {
       "t": "Omeprazole for one week only",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "H. pylori would remain, and the ulcer would return."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman of 82 on steroid tablets is newly confused, with mild belly tenderness. Her chest X-ray is normal. What do you do?",
     "sec": "scenarios",
     "teach": "Old age and steroids hide peritonitis. A normal X-ray misses about 1 in 4. Get a CT and an early surgical opinion.",
     "options": [
      {
       "t": "CT of the belly and a surgeon now",
       "ok": true,
       "why": "She may have the same hole, without the hard belly.",
       "ref": "Perforated ulcer chapter, populations and scenarios"
      },
      {
       "t": "Treat a urine infection and wait",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A hidden perforation would kill her while you wait."
      },
      {
       "t": "Nothing, as the X-ray is normal",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Free air is missing in about a quarter."
      },
      {
       "t": "Stop her steroids suddenly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Sudden stopping can cause collapse. STANDARD."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sudden pain, a still patient and a board-hard belly: call the surgeon at once.</b></li><li>Free air on a standing chest X-ray is enough to operate.</li><li>A normal X-ray misses about a quarter.</li><li>Afterwards: no NSAIDs, and treat H. pylori.</li></ul>"
  });
})();
