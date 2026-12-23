/* Clinical Quest cases, set 443 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: malnutrition, kidneys and childhood infections.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "sam-15m-oedema-ors-bolus-iron-f100",
   "chapter": "sam-child",
   "chapterTitle": "Severe Acute Malnutrition — Children",
   "title": "Too much food, too fast",
   "teaser": "A 15-month-old girl from Dagana (6.0 kg) has thin arms and swollen feet. She has diarrhoea and is cold. The ward wants to 'build her up': a fast saline bolus, ordinary ORS, iron and high-energy milk, all today.",
   "specialty": "Paediatrics / Nutrition",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Slowly, Slowly",
   "diagnosis": "Complicated severe acute malnutrition with oedema and dehydration",
   "patient": "Girl, 15 months (6.0 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "34.8 °C",
    "Glucose": "46 mg/dL",
    "MUAC": "108 mm",
    "Oedema": "both feet ++"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her weak heart and empty stores cannot survive rapid treatment."
   },
   "objectives": [
    {
     "t": "See the hidden killers",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Correct slowly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Rebuild in the right order",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>MUAC 108 mm</b>, oedema of both feet, <b>cold</b>, glucose <b>46</b>, diarrhoea.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Feeding, diarrhoea, urine, cough, TB contact, HIV, measles, mother's situation",
       "a": "<b>Weaned at 8 months onto thin rice porridge; watery stools for 5 days; passing urine; no cough or TB contact; mother works away; parents HIV negative.</b>",
       "k": "key",
       "min": 1,
       "why": "Low-protein weaning explains it; TB and HIV are causes that must be asked about.",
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
       "t": "Consciousness, hands, pulse, refill, eyes, skin, mouth, appetite, liver",
       "a": "<b>Irritable but alert; hands warm; refill 2 s; dry mouth; peeling skin; no eye signs; refuses food; liver 3 cm.</b>",
       "k": "key",
       "min": 1,
       "why": "Warm hands and normal refill mean that she is not in shock; refusing food makes it complicated.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, Hb, urine dipstick, chest X-ray, electrolytes",
       "tier": 1,
       "tat": 30,
       "a": "<b>Glucose 46; Hb 7.4; urine leucocytes positive; X-ray clear; K 2.6.</b>",
       "k": "key",
       "why": "Low glucose and potassium are silent killers; Hb 7.4 needs no transfusion.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What are the first two things that you correct?",
     "sec": "manage",
     "teach": "Steps 1 and 2: hypoglycaemia (50 mL of 10% dextrose or sucrose by mouth or NG; IV 5 mL/kg if unconscious) and hypothermia (skin to skin, warm room). Then feed 2-hourly day and night.",
     "options": [
      {
       "t": "Glucose and warmth: 50 mL of 10% sugar solution by mouth or NG, skin to skin, and feeds every 2 hours",
       "ok": true,
       "why": "These two kill in the first night.",
       "ref": "Severe acute malnutrition chapter, steps 1 and 2"
      },
      {
       "t": "Iron and a blood transfusion",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Hb 7.4 is above the limit, and early iron feeds bacteria."
      },
      {
       "t": "A high-calorie feed as much as she can take",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Her heart and salts cannot cope yet."
      },
      {
       "t": "Weight and height, then review tomorrow",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She could die tonight at glucose 46."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid",
     "q": "She is dehydrated but not in shock. How do you rehydrate her? She weighs 6 kg.",
     "sec": "manage",
     "teach": "ReSoMal 5 mL/kg every 30 min for 2 hours (30 mL), then 5–10 mL/kg/h (30–60 mL/h) up to 10 hours. IV only for shock. Ordinary ORS has too much sodium. Stop if pulse and breathing rise.",
     "options": [
      {
       "t": "ReSoMal 30 mL every 30 minutes for 2 hours, then 30–60 mL an hour, checking pulse and breathing",
       "ok": true,
       "why": "It has less sodium and more potassium.",
       "ref": "Severe acute malnutrition chapter, step 3"
      },
      {
       "t": "Saline 20 mL/kg fast",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "She is not in shock, and a bolus can cause fatal heart failure."
      },
      {
       "t": "Ordinary ORS freely",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Its sodium can overload her heart."
      },
      {
       "t": "No fluid, as she has oedema",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "She is dry inside despite swollen feet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotics",
     "q": "She has no fever. Does she need antibiotics?",
     "sec": "manage",
     "teach": "All SAM: antibiotics, as signs of infection are hidden. Complicated: ampicillin 50 mg/kg (300 mg) 6-hourly for 2 days, then amoxicillin 15 mg/kg (90 mg) 8-hourly for 5 days; plus gentamicin 7.5 mg/kg (45 mg) daily for 7 days.",
     "options": [
      {
       "t": "Yes: ampicillin 300 mg 6-hourly and gentamicin 45 mg daily",
       "ok": true,
       "why": "Malnourished children do not mount a fever.",
       "ref": "Severe acute malnutrition chapter, key doses"
      },
      {
       "t": "No: no fever, no infection",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Low temperature is her sign of infection."
      },
      {
       "t": "Gentamicin 450 mg daily",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Antibiotic only if the blood culture grows",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Two days of waiting can be fatal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feeding",
     "multi": true,
     "q": "How do you feed her in the first week? Select all.",
     "sec": "manage",
     "teach": "F-75: 130 mL/kg/day (100 if severe oedema), 8–12 feeds a day. 130 × 6 = 780 mL/day ÷ 12 = 65 mL every 2 hours. Folic acid, zinc, potassium, magnesium. No iron until gaining weight.",
     "options": [
      {
       "t": "F-75, 65 mL every 2 hours, by NG tube if she refuses",
       "ok": true,
       "why": "130 mL/kg/day; small feeds by day and night.",
       "ref": "Severe acute malnutrition chapter, step 7"
      },
      {
       "t": "Folic acid 5 mg on day 1 then 1 mg, with zinc, potassium and magnesium",
       "ok": true,
       "why": "Her body stores of these are empty.",
       "ref": "Severe acute malnutrition chapter, steps 4 and 6"
      },
      {
       "t": "F-100 at once to gain weight",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Early high energy causes refeeding syndrome."
      },
      {
       "t": "Iron syrup from today",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Iron in the first week increases deaths from infection."
      },
      {
       "t": "Furosemide for the swollen feet",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The oedema goes with feeding, and furosemide loses potassium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 6",
     "q": "Her oedema is going down, and she smiles and finishes every feed. What now?",
     "sec": "manage",
     "teach": "Appetite returned and oedema falling: change gradually to F-100 or RUTF, target over 10 g/kg/day; add iron; play; mother's support; follow-up. Discharge MUAC ≥ 125 mm and no oedema for 2 weeks.",
     "options": [
      {
       "t": "Move gradually to RUTF or F-100, add iron, play with her, and plan follow-up with the family",
       "ok": true,
       "why": "Appetite is the sign that she is ready.",
       "ref": "Severe acute malnutrition chapter, rehabilitation"
      },
      {
       "t": "Send her home with rice",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "She would be back within weeks."
      },
      {
       "t": "Continue F-75 for a month",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "F-75 does not support growth."
      },
      {
       "t": "Double the feeds in one day",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "A sudden change can cause heart failure."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Low glucose, cold and infection kill first</b>, not hunger.</li><li>ReSoMal slowly; IV fluids only for shock; no diuretic for oedema.</li><li>Antibiotics for all; <b>F-75 first, no iron in week one</b>.</li><li>Appetite back: F-100 or RUTF, iron, play, follow-up.</li></ul>"
  });

  add({
   "id": "nephrotic-5y-belly-pain-cold-hands-frusemide",
   "chapter": "nephrotic-child",
   "chapterTitle": "Nephrotic Syndrome — Children",
   "title": "Swollen outside, empty inside",
   "teaser": "A 5-year-old boy with nephrotic syndrome (18 kg) is very swollen. For a day he has had belly pain and vomiting, and his hands are cold. The plan is 'more furosemide for the oedema'. His haematocrit is 52%.",
   "specialty": "Paediatrics / Nephrology",
   "hue": 225,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Swollen and Dry",
   "diagnosis": "Nephrotic syndrome with hypovolaemia and spontaneous peritonitis",
   "patient": "Boy, 5 (18 kg, BSA 0.74 m²)",
   "setting": "Referral hospital",
   "vitals": {
    "BP": "74/40",
    "Pulse": "158",
    "Temp": "38.6 °C",
    "CRT": "4 s"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His blood is thick and thin on volume: he may clot or arrest."
   },
   "objectives": [
    {
     "t": "See the empty circulation",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat shock and infection",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Manage the disease",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Generalised oedema, but <b>cold hands</b>, <b>BP 74/40</b> and haematocrit <b>52%</b>; fever and belly pain.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Course, urine, fever, pain, leg pain, breathlessness, drugs, vaccines, TB contact",
       "a": "<b>Relapse for 10 days; frothy urine, now little; furosemide 40 mg twice daily at home; no leg pain; no chest pain; not vaccinated against pneumococcus.</b>",
       "k": "key",
       "min": 1,
       "why": "Diuretics emptied his circulation; no leg or chest pain makes a clot less likely; no vaccine raises the risk of peritonitis.",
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
       "t": "Perfusion, belly, scrotum, chest, legs, blood pressure",
       "a": "<b>Cold to the elbows; tense belly, tender everywhere with guarding; scrotum swollen; chest clear; calves equal and soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Oedema with cold hands means low blood volume; a tender belly with fever is peritonitis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Albumin, haematocrit, sodium, creatinine, urine protein, blood culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Albumin 12 g/L; haematocrit 52%; Na 126; creatinine 0.9; protein 4+; culture sent.</b>",
       "k": "key",
       "why": "A high haematocrit with low albumin proves concentrated blood.",
       "sec": "invest"
      },
      {
       "t": "Ascitic tap",
       "tier": 1,
       "tat": 30,
       "a": "<b>1,400 white cells/µL, mostly neutrophils; Gram-positive diplococci.</b>",
       "k": "key",
       "why": "This confirms spontaneous bacterial peritonitis from pneumococcus.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Furosemide?",
     "q": "The team wants to give more furosemide. What do you say?",
     "sec": "presentation",
     "teach": "Cold hands, abdominal pain, low BP, high haematocrit = hypovolaemia. Diuretics then cause shock, AKI and clots.",
     "options": [
      {
       "t": "No: his circulation is empty despite the swelling",
       "ok": true,
       "why": "Fluid has leaked into the tissues, and the blood is concentrated.",
       "ref": "Nephrotic chapter, complications"
      },
      {
       "t": "Yes, double the dose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This could stop his circulation and clot his veins."
      },
      {
       "t": "Yes, with fluid restriction",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This would dry him further."
      },
      {
       "t": "Take off fluid from the belly quickly",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It would drop his pressure further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Resuscitate",
     "q": "What fluid do you give him? He weighs 18 kg.",
     "sec": "manage",
     "teach": "Hypovolaemic shock: isotonic saline 10–20 mL/kg (180–360 mL) and reassess (STANDARD), then albumin 20% 0.5–1 g/kg (9–18 g = 45–90 mL) over 4 hours. Furosemide only after circulation is full.",
     "options": [
      {
       "t": "Saline 180–360 mL now, reassess, then 20% albumin 45–90 mL slowly",
       "ok": true,
       "why": "This refills the blood vessels and holds the fluid there.",
       "ref": "Nephrotic chapter, management; saline STANDARD"
      },
      {
       "t": "Albumin 900 mL in 30 minutes",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the volume and causes pulmonary oedema."
      },
      {
       "t": "Dextrose 5%",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It lowers sodium, which is already 126."
      },
      {
       "t": "No fluid, as he is swollen",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He is in shock, and could arrest."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Belly",
     "q": "His belly is tender with fever. Which treatment?",
     "sec": "drugs",
     "teach": "Spontaneous peritonitis (pneumococcus, gram-negatives): ceftriaxone 50–100 mg/kg/day = 0.9–1.8 g. No laparotomy unless there is another cause.",
     "options": [
      {
       "t": "Ceftriaxone 1.8 g IV daily, and careful watching",
       "ok": true,
       "why": "100 mg/kg × 18 kg; the fluid shows pneumococcus.",
       "ref": "Nephrotic chapter, complications and drugs"
      },
      {
       "t": "Laparotomy now",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The tap gives the diagnosis, and surgery in this state is dangerous."
      },
      {
       "t": "Antacids for steroid gastritis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "1,400 white cells in the fluid is infection."
      },
      {
       "t": "Oral amoxicillin",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It is too weak for a child in shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Disease",
     "multi": true,
     "q": "He recovers after a week. How do you treat the relapse and protect him? Select all.",
     "sec": "manage",
     "teach": "Relapse: prednisolone 60 mg/m²/day = 0.74 × 60 = 44 mg until protein-free for 3 days, then 40 mg/m² (30 mg) alternate days × 4 weeks. TB screen first. No added salt. Pneumococcal vaccine in remission.",
     "options": [
      {
       "t": "Prednisolone 45 mg daily until urine is clear for 3 days, then 30 mg on alternate days for 4 weeks",
       "ok": true,
       "why": "60 and 40 mg/m² × 0.74 m².",
       "ref": "Nephrotic chapter, management"
      },
      {
       "t": "No added salt, and daily urine test and weight at home",
       "ok": true,
       "why": "Families can see a relapse early.",
       "ref": "Nephrotic chapter, management; home test STANDARD"
      },
      {
       "t": "Pneumococcal vaccine when he is in remission",
       "ok": true,
       "why": "This was the infection that nearly killed him.",
       "ref": "Nephrotic chapter, management"
      },
      {
       "t": "High-protein diet to replace the loss",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It does not raise albumin and strains the kidneys."
      },
      {
       "t": "Furosemide every day at home",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is what emptied his circulation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One leg",
     "scene": "<p>During another relapse his <b>left leg becomes swollen, blue and painful</b>.</p>",
     "q": "What is it?",
     "sec": "complications",
     "teach": "Nephrotic syndrome: loss of anticlotting proteins and thick blood → venous thrombosis. Doppler, anticoagulate, avoid dehydration and femoral punctures.",
     "options": [
      {
       "t": "Deep vein thrombosis: Doppler today and anticoagulation",
       "ok": true,
       "why": "He loses antithrombin in the urine.",
       "ref": "Nephrotic chapter, complications; treatment STANDARD"
      },
      {
       "t": "Oedema of the relapse",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Oedema is on both sides, and is not painful or blue."
      },
      {
       "t": "Cellulitis; oral cloxacillin",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The colour and pain without redness suggest a clot."
      },
      {
       "t": "Massage the leg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It could send the clot to the lungs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Swollen + cold hands + high haematocrit = empty circulation.</b> No furosemide.</li><li>Fever + belly pain = peritonitis → ceftriaxone.</li><li>Prednisolone 60 mg/m² then 40 on alternate days. Vaccinate in remission.</li><li>A single blue swollen leg = clot.</li></ul>"
  });

  add({
   "id": "agn-8y-seizure-bp-170-scabies-fast-drop",
   "chapter": "agn-child",
   "chapterTitle": "Acute Post-Streptococcal Glomerulonephritis",
   "title": "The fit that came from a rash",
   "teaser": "An 8-year-old girl from Sarpang (24 kg) has a fit in class. She has been 'puffy in the morning', and her urine looks like tea. She has itchy sores between her fingers. Her blood pressure is 172/116. The team is preparing sublingual nifedipine and wants a scan first.",
   "specialty": "Paediatrics / Nephrology",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Tea-Coloured Clue",
   "diagnosis": "Post-streptococcal glomerulonephritis with hypertensive encephalopathy",
   "patient": "Girl, 8 (24 kg)",
   "setting": "Hospital, Sarpang",
   "vitals": {
    "BP": "172/116",
    "Pulse": "76",
    "SpO2": "93%",
    "Urine": "0.3 mL/kg/h"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her brain is swelling from pressure; dropping it too fast can blind her."
   },
   "objectives": [
    {
     "t": "Measure the pressure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Lower it safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat kidneys and family",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>First <b>fit</b>, tea-coloured urine, puffy face, infected scabies, BP <b>172/116</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Headache, vision, urine, throat or skin infection, joint pain, fever, epilepsy, family with rash",
       "a": "<b>Headache for 2 days, blurred vision; tea urine for 4 days; skin sores for 3 weeks; no epilepsy; brothers itch at night.</b>",
       "k": "key",
       "min": 1,
       "why": "Skin infection 3 weeks before is the trigger; no epilepsy and new hypertension explain the fit.",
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
       "t": "Consciousness, limbs, fundi, lungs, liver, skin, face, joints",
       "a": "<b>Drowsy, no weakness; discs blurred; fine crackles; liver 3 cm; crusted sores in the finger webs; puffy lids; no rash on legs.</b>",
       "k": "key",
       "min": 1,
       "why": "Blurred discs confirm encephalopathy; crackles show overload; no purpura argues against Henoch–Schönlein purpura.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine microscopy, creatinine, potassium, C3, ASO",
       "tier": 1,
       "tat": 40,
       "a": "<b>Red cell casts, protein 2+; creatinine 1.8; K 5.6; C3 low; ASO raised.</b>",
       "k": "key",
       "why": "Red cell casts with low C3 confirm the diagnosis; potassium needs watching.",
       "sec": "invest"
      },
      {
       "t": "Glucose, calcium, ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Glucose 98; calcium normal; ECG normal.</b>",
       "k": "key",
       "why": "These exclude other causes of the fit and show no potassium effect.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why the fit",
     "q": "Why did she have a fit?",
     "sec": "presentation",
     "teach": "Hypertensive encephalopathy: headache, vomiting, seizures, visual loss. Measure BP in every child with a first fit.",
     "options": [
      {
       "t": "Hypertensive encephalopathy from glomerulonephritis",
       "ok": true,
       "why": "BP 172/116, blurred discs, tea-coloured urine.",
       "ref": "AGN chapter, emergencies"
      },
      {
       "t": "Epilepsy; start valproate",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A first fit with BP 172/116 is not epilepsy."
      },
      {
       "t": "Brain tapeworm; scan first",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "BP explains it, and the scan delays treatment."
      },
      {
       "t": "Febrile convulsion",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "She is 8, and has no fever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lower it",
     "q": "How do you lower her pressure? Weight 24 kg.",
     "sec": "manage",
     "teach": "Hydralazine 0.15 mg/kg IV = 3.6 mg (STG) or labetalol. Lower by no more than 25% in the first 8 hours. Sublingual nifedipine drops it unpredictably.",
     "options": [
      {
       "t": "Hydralazine 3.6 mg IV slowly, or labetalol; aim to lower by no more than a quarter in 8 hours",
       "ok": true,
       "why": "The dose is 0.15 mg/kg × 24 kg = 3.6 mg.",
       "ref": "AGN chapter, management (STG)"
      },
      {
       "t": "Normal pressure within 30 minutes",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "A sudden fall can cause blindness or stroke."
      },
      {
       "t": "Capsule of nifedipine under the tongue",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "The fall is sudden and unpredictable."
      },
      {
       "t": "Hydralazine 36 mg IV",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid and potassium",
     "multi": true,
     "q": "She is overloaded, and potassium is 5.6. What else? Select all.",
     "sec": "manage",
     "teach": "Furosemide 1–2 mg/kg = 24–48 mg. Fluid: insensible loss (about 400 mL/m²/day) + urine. No added salt, no potassium. Watch ECG.",
     "options": [
      {
       "t": "Furosemide 24–48 mg IV",
       "ok": true,
       "why": "It treats overload, pressure and potassium together.",
       "ref": "AGN chapter, management"
      },
      {
       "t": "Restrict fluid to insensible losses plus urine output; no salt, no potassium",
       "ok": true,
       "why": "Her kidneys cannot excrete them now.",
       "ref": "AGN chapter, management"
      },
      {
       "t": "Saline 500 mL as urine is low",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The kidneys are inflamed, and it would flood her lungs."
      },
      {
       "t": "Enalapril",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It can raise potassium and worsen kidney function now."
      },
      {
       "t": "High-dose prednisolone",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Steroids do not help typical post-streptococcal disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The skin",
     "q": "What do you do about her sores and her brothers' itching?",
     "sec": "manage",
     "teach": "Eradicate the streptococcus: penicillin V or amoxicillin. Treat scabies in the patient and whole household with permethrin 5%.",
     "options": [
      {
       "t": "Penicillin or amoxicillin for her, and permethrin 5% for the whole family on the same day",
       "ok": true,
       "why": "This stops the spread that could affect another child's kidneys.",
       "ref": "AGN chapter, management and drugs"
      },
      {
       "t": "Penicillin for her alone, to reverse the kidney damage",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "They stop spread, but do not reverse the nephritis."
      },
      {
       "t": "Treat her skin only",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Her brothers would reinfect her."
      },
      {
       "t": "Steroid cream for the itch",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Steroid cream lets scabies spread."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Follow-up",
     "q": "She recovers. When would you worry that it is not post-streptococcal?",
     "sec": "manage",
     "teach": "C3 returns to normal by 6–8 weeks. Persistently low C3, nephrotic protein, severe or rising creatinine: biopsy. Microscopic blood may persist up to a year or more.",
     "options": [
      {
       "t": "If C3 is still low after 8 weeks, or creatinine rises, or protein is heavy: refer for biopsy",
       "ok": true,
       "why": "These suggest lupus or another nephritis.",
       "ref": "AGN chapter, refer; C3 timing STANDARD"
      },
      {
       "t": "If a few red cells remain at 3 months",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "This is common and harmless."
      },
      {
       "t": "Never; no follow-up",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A few develop persistent disease."
      },
      {
       "t": "If ASO stays raised at 2 weeks",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "ASO stays raised for months."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>First fit in a child: measure the blood pressure.</b></li><li>Tea urine + puffy face 2–4 weeks after sores = post-streptococcal nephritis.</li><li>Lower by no more than 25% in 8 h. No sublingual nifedipine.</li><li>Furosemide, restrict fluid and salt. C3 must be normal by 8 weeks.</li></ul>"
  });

  add({
   "id": "pertussis-5w-apnoea-cotrim-erythro-family",
   "chapter": "pertussis",
   "chapterTitle": "Pertussis (Whooping Cough)",
   "title": "Blue after every cough",
   "teaser": "A 5-week-old girl (3.8 kg) coughs in long bursts, turns blue and then vomits. Between bursts she looks well. Her chest is clear, so she was sent home twice with cough syrup. Her grandmother has coughed for a month.",
   "specialty": "Paediatrics / Infectious disease",
   "hue": 160,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watch One Cough",
   "diagnosis": "Severe pertussis in a young infant",
   "patient": "Girl, 5 weeks (3.8 kg)",
   "setting": "District hospital",
   "vitals": {
    "SpO2": "97% (72% in a burst)",
    "Pulse": "156",
    "Temp": "37.0 °C",
    "WBC": "58,000"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Young infants die from apnoea, often without any whoop."
   },
   "objectives": [
    {
     "t": "Recognise it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat baby and family safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when it turns severe",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Bursts of cough, <b>blue spells</b>, vomiting, <b>clear chest</b> and WBC <b>58,000</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cough pattern, pauses, feeding, vaccines, contacts, mother's vaccine, siblings",
       "a": "<b>10–15 bursts a day, worse at night; three pauses in breathing; vomits feeds; too young for vaccine; grandmother's cough 4 weeks; brother, 3, missed boosters.</b>",
       "k": "key",
       "min": 1,
       "why": "Under 6 weeks she has no vaccine protection; the adult cough is the source; pauses mean danger.",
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
       "t": "Watch a burst; chest, eyes, hydration, weight, fontanelle",
       "a": "<b>12 coughs in one breath, blue, limp for 10 seconds, no whoop; chest clear between; small red spot in the white of the eye.</b>",
       "k": "key",
       "min": 1,
       "why": "Small babies often do not whoop; a clear chest is typical and falsely reassuring.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CBC",
       "tier": 1,
       "tat": 20,
       "a": "<b>WBC 58,000, lymphocytes 80%.</b>",
       "k": "key",
       "why": "A very high count in an infant warns of severe disease.",
       "sec": "invest"
      },
      {
       "t": "Blood for RCDC surveillance; chest X-ray",
       "tier": 1,
       "tat": 40,
       "a": "<b>Sample sent; X-ray clear.</b>",
       "k": "key",
       "why": "Reporting protects other babies; do not wait for the result.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "The chest is clear and there is no whoop. What is it?",
     "sec": "presentation",
     "teach": "Paroxysms, blue spells, vomiting, normal between. Under 6 months: apnoea may be the only sign and there may be no whoop.",
     "options": [
      {
       "t": "Pertussis",
       "ok": true,
       "why": "Bursts, vomiting, a coughing grandmother, and lymphocytosis.",
       "ref": "Pertussis chapter, presentation"
      },
      {
       "t": "Bronchiolitis",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "That gives crackles and steady fast breathing."
      },
      {
       "t": "Reflux",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Reflux does not cause a white count of 58,000."
      },
      {
       "t": "A cold; more syrup",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Twice this has been missed already."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "She is 5 weeks old. Which antibiotic?",
     "sec": "manage",
     "teach": "1–5 months: azithromycin 10 mg/kg once daily for 5 days = 38 mg. Under 1 month erythromycin risks pyloric stenosis. Co-trimoxazole contraindicated under 2 months.",
     "options": [
      {
       "t": "Azithromycin 38 mg once daily for 5 days",
       "ok": true,
       "why": "10 × 3.8 kg, the first choice at every age.",
       "ref": "Pertussis chapter, antibiotics"
      },
      {
       "t": "Co-trimoxazole",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is contraindicated under 2 months."
      },
      {
       "t": "Azithromycin 380 mg daily",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Amoxicillin",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It does not clear pertussis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ward",
     "multi": true,
     "q": "How do you look after her on the ward? Select all.",
     "sec": "manage",
     "teach": "Admit with apnoea monitoring, oxygen, gentle suction, small NG feeds, quiet room, minimal handling. Droplet isolation until 5 days of antibiotics. No cough medicine, steroid or salbutamol.",
     "options": [
      {
       "t": "Apnoea monitoring, oxygen ready, quiet room, small NG feeds",
       "ok": true,
       "why": "Handling and big feeds trigger bursts.",
       "ref": "Pertussis chapter, supportive care"
      },
      {
       "t": "Droplet isolation until 5 days of antibiotics",
       "ok": true,
       "why": "Other babies on the ward are at risk.",
       "ref": "Pertussis chapter, supportive care"
      },
      {
       "t": "Cough suppressant",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It does not work and slows breathing."
      },
      {
       "t": "Salbutamol and prednisolone",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Neither is effective in whooping cough."
      },
      {
       "t": "Home with return advice",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She has already stopped breathing three times."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Family",
     "q": "What about the grandmother, mother and brother?",
     "sec": "manage",
     "teach": "Household contacts: same antibiotics (prophylaxis) within 21 days, especially with an infant or pregnant woman. Catch-up vaccine for the brother; report.",
     "options": [
      {
       "t": "Azithromycin for all in the house now, catch-up vaccine for the brother, notify",
       "ok": true,
       "why": "They would reinfect her and spread it further.",
       "ref": "Pertussis chapter, prophylaxis; 21-day window STANDARD (CDC)"
      },
      {
       "t": "Only the grandmother needs it",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Everyone in the house may be carrying it."
      },
      {
       "t": "Vaccine alone is enough for them",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Vaccine protection comes too late."
      },
      {
       "t": "Nothing, as adults get only a cold",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "That cold can kill a baby."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "On day 3 her pulse is 210 at rest, SpO₂ 82% on oxygen, and WBC 96,000. What does it mean?",
     "sec": "complications",
     "teach": "Severe pertussis: hyperleucocytosis, pulmonary hypertension, shock. PICU at once; leucodepletion or exchange transfusion considered (STANDARD).",
     "options": [
      {
       "t": "Malignant pertussis with pulmonary hypertension: PICU now, discuss exchange transfusion",
       "ok": true,
       "why": "White cells block her lung vessels, and she could die within hours.",
       "ref": "Pertussis chapter, complications; exchange STANDARD"
      },
      {
       "t": "Leukaemia",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The white cells are mature lymphocytes, in a baby with pertussis."
      },
      {
       "t": "A stronger antibiotic",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "The toxin does the harm, not resistant bacteria."
      },
      {
       "t": "Fluid bolus 20 mL/kg three times",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It overloads a failing right heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Blue bursts with vomiting, normal in between = pertussis</b>, even without a whoop.</li><li>Under 1 month: azithromycin only. Under 2 months: no co-trimoxazole.</li><li>Treat everyone in the house. Isolate for 5 days of treatment.</li><li>Fast pulse + rising WBC + hypoxia: PICU, exchange.</li></ul>"
  });

  add({
   "id": "hfmd-2y-startle-jerks-steroid-saline-lungs",
   "chapter": "hfmd-child",
   "chapterTitle": "Hand, Foot & Mouth Disease",
   "title": "Just a crèche rash",
   "teaser": "A 2-year-old boy (11 kg) from a Thimphu crèche has spots on his hands and feet. On day 3 of fever he starts to jerk as he falls asleep, vomits and walks unsteadily. His pulse is 176. The clinic says, 'It is just hand, foot and mouth.'",
   "specialty": "Paediatrics / Infectious disease",
   "hue": 335,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Startle",
   "diagnosis": "Severe hand, foot and mouth disease with brainstem encephalitis",
   "patient": "Boy, 2 (11 kg)",
   "setting": "Children's ward, JDWNRH",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "176",
    "BP": "118/78",
    "RR": "44"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Fluid can flood his lungs within hours."
   },
   "objectives": [
    {
     "t": "Pick the severe child",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Support without harm",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect others",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>HFMD on day 3 with <b>jerks</b>, vomiting, <b>unsteady walk</b> and a very fast pulse.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day of illness, jerks, sleep, vomiting, urine, crèche contacts, vaccines, breathing",
       "a": "<b>Day 3; startles 6 times in the last hour as he falls asleep; vomited 4 times; passing urine; three crèche friends have spots.</b>",
       "k": "key",
       "min": 1,
       "why": "Startle jerks in sleep are an early sign of brainstem involvement; most severe cases begin on days 2–5.",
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
       "t": "Mouth, palms, soles, tone, gait, eyes, limbs, perfusion, chest",
       "a": "<b>Ulcers at the back of the mouth; grey oval blisters on palms and soles; wide unsteady walk; rolling eyes; mottled, sweating; chest clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Ataxia with sweating and mottling means that the brainstem control of the heart is affected.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, CBC, lactate, chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Glucose 214; WBC 19,500; lactate 3.4; X-ray clear.</b>",
       "k": "key",
       "why": "High glucose and white cells mark severe enterovirus disease.",
       "sec": "invest"
      },
      {
       "t": "Throat and stool swab for enterovirus",
       "tier": 1,
       "tat": 20,
       "a": "<b>Sent.</b>",
       "k": "key",
       "why": "It confirms the type and helps to control an outbreak.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How severe",
     "q": "How severe is it?",
     "sec": "presentation",
     "teach": "Stage 2: CNS involvement: myoclonic jerks (startles), ataxia, vomiting, lethargy. Stage 3: tachycardia > 150, high BP, sweating, high glucose, then pulmonary oedema. (WHO/Western Pacific staging, STANDARD.)",
     "options": [
      {
       "t": "Severe: brainstem involvement with autonomic storm; PICU now",
       "ok": true,
       "why": "Jerks, ataxia, pulse 176, high BP, glucose 214.",
       "ref": "HFMD chapter, stages; staging details STANDARD (WHO)"
      },
      {
       "t": "Mild; home with paracetamol",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He may be in pulmonary oedema by tonight."
      },
      {
       "t": "Febrile convulsion",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He is awake between jerks and unsteady."
      },
      {
       "t": "Rigors from the fever",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Rigors do not cause ataxia."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid",
     "q": "The team wants to give 20 mL/kg saline because he is mottled. What do you say?",
     "sec": "manage",
     "teach": "Autonomic storm with brainstem encephalitis: cautious fluids; excess causes sudden pulmonary oedema. Milrinone or dobutamine if poor perfusion (STANDARD).",
     "options": [
      {
       "t": "Restrict: small amounts with constant review; heart support drugs if perfusion stays poor",
       "ok": true,
       "why": "The problem is nerve control, not lost volume.",
       "ref": "HFMD chapter, complications; milrinone STANDARD"
      },
      {
       "t": "20 mL/kg three times",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can flood his lungs suddenly."
      },
      {
       "t": "Maintenance at 1.5 times",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This still overloads him."
      },
      {
       "t": "Furosemide daily to all HFMD",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Furosemide is only for established overload."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What else belongs in his treatment? Select all.",
     "sec": "drugs",
     "teach": "IVIG 1 g/kg (11 g), specialist, for stages 2–3. Early intubation for falling consciousness or lung signs. Fever control with paracetamol 15 mg/kg = 165 mg. No steroid.",
     "options": [
      {
       "t": "Discuss IVIG 11 g with a specialist",
       "ok": true,
       "why": "1 g/kg is used in stages 2–3.",
       "ref": "HFMD chapter, drugs"
      },
      {
       "t": "Continuous monitoring and early intubation if breathing or consciousness worsens",
       "ok": true,
       "why": "Pulmonary oedema can come within an hour.",
       "ref": "HFMD chapter, stage 2+; timing STANDARD"
      },
      {
       "t": "Dexamethasone",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It is linked with more severe disease and no benefit."
      },
      {
       "t": "Aciclovir as an antiviral for enterovirus",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It works on herpes, not enterovirus."
      },
      {
       "t": "Aspirin for the fever",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It risks Reye's syndrome in a child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "He recovers, but two weeks later his nails fall off. His mother is worried. What do you say?",
     "sec": "complications",
     "teach": "Nail shedding (onychomadesis) 3–8 weeks after HFMD: harmless, nails grow back.",
     "options": [
      {
       "t": "Nail shedding after HFMD is harmless, and new nails grow back",
       "ok": true,
       "why": "It is a well-known late sign.",
       "ref": "HFMD chapter, complications"
      },
      {
       "t": "Fungal infection; terbinafine",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It does not need antifungals."
      },
      {
       "t": "Vitamin deficiency",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "This is from the illness."
      },
      {
       "t": "He needs a new blood test for leukaemia",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "This frightens the family without reason."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Crèche",
     "q": "Three more children at the crèche have spots, and all are playing. What do you advise?",
     "sec": "manage",
     "teach": "Mild: paracetamol, cold fluids, stay home until well; handwashing, cleaning toys (chlorine; alcohol gel works less well on enterovirus). Return for jerks, vomiting, drowsiness, unsteady walk.",
     "options": [
      {
       "t": "Home until well, soap handwashing, clean toys with bleach solution, and return at once for jerks, vomiting or drowsiness",
       "ok": true,
       "why": "This is mild care with the danger signs named.",
       "ref": "HFMD chapter, management; bleach STANDARD"
      },
      {
       "t": "Antibiotics for all",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Antibiotics do nothing for this virus."
      },
      {
       "t": "Close the crèche for a month",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "Good hygiene and keeping sick children home is usually enough."
      },
      {
       "t": "Alcohol gel is enough",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "It kills this virus poorly, so soap and water are used."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>HFMD + startle jerks, unsteady walk, persistent vomiting or pulse > 150 = severe.</b></li><li>Careful with fluid: the lungs flood suddenly.</li><li>IVIG with a specialist; no steroid, no aspirin.</li><li>Mild cases: home, soap, bleach. Teach the danger signs.</li></ul>"
  });
})();
