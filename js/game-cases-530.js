/* Clinical Quest cases, set 530 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "heavier-on-day-two-2d",
   "chapter": "neonatal-fluids",
   "chapterTitle": "Neonatal fluid and electrolyte management",
   "title": "Heavier on day two",
   "teaser": "A newborn should LOSE weight on the second day. This one has gained 130 grams, and the nurse is pleased. Then his arm begins to twitch. Nobody has added up all the syringes.",
   "specialty": "Newborn care",
   "hue": 196,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Add Up the Syringes",
   "diagnosis": "Low sodium from too much water in a newborn after birth asphyxia",
   "patient": "Boy, 2 days old, 3.1 kg (birth weight 2.97 kg)",
   "setting": "Regional hospital newborn unit",
   "vitals": {
    "Pulse": "132",
    "RR": "44",
    "Temp": "36.6 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His brain is already swollen from the lack of oxygen. Every millilitre of water too many swells it further."
   },
   "objectives": [
    {
     "t": "Read the scales before the blood",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Count EVERYTHING that runs in",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Correct a fit quickly, the rest slowly",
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
   "intro": "<p>Difficult birth with <b>lack of oxygen, on a drip since then</b>. He is <b>sleepy, puffy around the eyes, and has just twitched for a minute</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth: cry, how long revived; drip: what, mL/h; ALL additions: antibiotics, flushes, feeds; urine in 24 h; weight daily; mother: much sugar water in labour?; convulsions, sugar; fever",
       "a": "<b>Glucose 10% at 80 mL/kg/day, plus antibiotics and flushes 25 mL/kg, plus milk 15 mL/kg: 120 mL/kg on day 2; urine 0.6 mL/kg/h.</b>",
       "k": "key",
       "min": 1,
       "why": "The order said 80. He got 120. After asphyxia he should have 40–60.",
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
       "t": "Weigh naked, same scales; swelling eyelids, back; fontanelle; tone, suck; refill; liver; lungs; still twitching?",
       "a": "<b>+130 g = 4% ABOVE birth weight; eyelids thick; fontanelle full; tone low; refill 2 seconds.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal: minus 5–8% by day 3. PLUS 4% can only be water.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "GLUCOSE and calcium at once",
       "tier": 1,
       "tat": 2,
       "a": "<b>74 mg/dL; calcium 2.1.</b>",
       "k": "key",
       "why": "A fit in a newborn: first sugar, always.",
       "sec": "invest"
      },
      {
       "t": "Sodium",
       "tier": 1,
       "tat": 5,
       "a": "<b>118 mmol/L (normal 135–145).</b>",
       "k": "key",
       "why": "With PLUS weight: too much water. With MINUS weight: lack of salt. The scales tell which.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium; urine sodium and density",
       "tier": 1,
       "tat": 15,
       "a": "<b>1.3; 4.4; concentrated.</b>",
       "k": "key",
       "why": "The kidney holds water back: the body's reaction to brain damage.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the brain",
       "tier": 1,
       "tat": 15,
       "a": "<b>No bleeding, swollen.</b>",
       "k": "key",
       "why": "A bleeding could look just the same.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The scales",
     "q": "Sodium 118, weight 4% over birth weight. What does he have?",
     "sec": "scenarios",
     "teach": "Sodium low + weight UP = too much WATER → less water. Sodium low + weight DOWN much = salt lost → give salt. Sodium high + weight down = dry → water slowly.",
     "options": [
      {
       "t": "Too much water, not too little salt: the scales show it",
       "ok": true,
       "why": "One number alone never tells the whole story.",
       "ref": "Neonatal fluids chapter, presentation, invest and scenarios"
      },
      {
       "t": "Too little salt: salt into every bottle",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The water would stay, and he would swell more."
      },
      {
       "t": "He is growing well",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "No child grows 130 g of flesh in two days."
      },
      {
       "t": "He is dry",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A dry child doesn't get heavier."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "He is twitching",
     "q": "Sugar is normal, sodium 118, he is having a fit. 3.1 kg. What do you give?",
     "sec": "manage",
     "teach": "FIT from low sodium: 3% saline 2 mL/kg (1–3) = 6 mL over 10–15 min by vein, may repeat; lifts by ~2; goal: fit stops/≥ 120–125. Fit continues: phenobarbital 20 mg/kg = 62 mg slowly. NOT 30%, not pure salt.",
     "options": [
      {
       "t": "3% salt water, 6 mL slowly over 10–15 minutes, and phenobarbital 62 mg if the fit goes on",
       "ok": true,
       "why": "Two or three points of sodium are enough to stop it.",
       "ref": "Neonatal fluids chapter, manage; hypertonic saline and phenobarbital doses STANDARD"
      },
      {
       "t": "60 mL of 3% salt water",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: brain and vessels could burst."
      },
      {
       "t": "Bring the sodium to 140 within an hour",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "So fast a rise damages the brain."
      },
      {
       "t": "Wait, it is only a twitch",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The next twitch may take his breath."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And then",
     "q": "The fit has stopped, sodium 121. How do you go on?",
     "sec": "manage",
     "teach": "Water down to 40 (–50) mL/kg/day = 124 mL/day ALL included; keep sugar: glucose 12.5% if needed; sodium up at most 8–10(–12)/24 h; measure every 4–6 h; weight 2 ×/day; urine. No furosemide by routine.",
     "options": [
      {
       "t": "Reduce all fluid together to about 40 mL/kg a day, keep an eye on sugar, sodium every 4–6 hours, and not more than 10 up per day",
       "ok": true,
       "why": "Patience is now the drug.",
       "ref": "Neonatal fluids chapter, glance, manage, scenarios and pearls; intervals STANDARD"
      },
      {
       "t": "Carry on with 120 mL/kg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "This amount is what made him ill."
      },
      {
       "t": "Stop all fluid, sugar too",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His sugar would fall within the hour."
      },
      {
       "t": "Glucose 5% instead of 10%",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is still more water with less sugar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next order",
     "q": "How much fluid does a healthy term baby on a drip need on day 1, and how does it go on?",
     "sec": "glance",
     "teach": "Day 1: 60 mL/kg glucose 10% (4 mg/kg/min). + ~20 per day: 80, 100, 120, → 150 by day 5–7. Sodium 2–3 + potassium 1–2 mmol/kg from day 2–3, once URINE flows. Tiny preterm: more (skin). Asphyxia, meningitis: less.",
     "options": [
      {
       "t": "Day 1 about 60 mL/kg of glucose 10%, then 20 more per day. Salt only from day two or three, once he passes urine",
       "ok": true,
       "why": "At first the body wants to give water AWAY.",
       "ref": "Neonatal fluids chapter, glance and pearls; electrolyte amounts STANDARD"
      },
      {
       "t": "150 from the first hour",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would drown him, and hold the heart duct open."
      },
      {
       "t": "Salt water alone, without sugar",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He has hardly any sugar stores."
      },
      {
       "t": "The same amount for everyone",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A child after asphyxia needs half."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "What do you hang on the wall of the ward? Select all.",
     "sec": "pearls",
     "teach": "One sheet per child: ALL mL (drip, drugs, flush, blood, milk) = total. Weight daily, naked. Sodium daily on a drip. Every order by today's weight in mL/kg/day AND mL/h; second person calculates: 60 × 3 ÷ 24 = 7.5 mL/h. Feeds up = drip down.",
     "options": [
      {
       "t": "One sheet per child on which EVERY millilitre is written, flushes and antibiotics too",
       "ok": true,
       "why": "25 mL/kg had been hiding in syringes.",
       "ref": "Neonatal fluids chapter, pearls; sheet STANDARD"
      },
      {
       "t": "Weigh daily, and measure sodium daily as long as a drip is running",
       "ok": true,
       "why": "Two numbers, and it would not have happened.",
       "ref": "Neonatal fluids chapter, glance and invest"
      },
      {
       "t": "When milk goes up, the drip goes down",
       "ok": true,
       "why": "Otherwise it adds up unseen.",
       "ref": "Neonatal fluids chapter, glance"
      },
      {
       "t": "Weigh only once a week, so as not to disturb them",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "So one misses every mistake."
      },
      {
       "t": "Fixed 10 mL per hour for all",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "For a 1 kg child it would be 240 mL/kg."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Newborn on a drip gets heavier on day 2: too much water.</b></li><li>Low sodium: weight up = less water, weight down = salt.</li><li>Fit: 3% saline 2 mL/kg slowly. Otherwise at most 10 up a day.</li><li>Count drip, drugs, flushes and milk together.</li></ul>"
  });

  add({
   "id": "the-soft-spot-that-bulged-3d",
   "chapter": "ivh-preterm",
   "chapterTitle": "Intraventricular haemorrhage in preterm infants",
   "title": "The third night of a small girl",
   "teaser": "1,050 grams, 28 weeks. She had managed two days well. In the third night she stops breathing, turns grey, and her fontanelle bulges. There was one hour, four days ago and far from here, in which much could have been prevented.",
   "specialty": "Newborn care",
   "hue": 252,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Hour Before Birth",
   "diagnosis": "Severe brain haemorrhage of prematurity",
   "patient": "Girl, 3 days old, 28 weeks, 1.05 kg",
   "setting": "National referral hospital newborn unit",
   "vitals": {
    "Pulse": "84",
    "SpO2": "78%",
    "Temp": "36.2 °C",
    "RR": "pauses"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The vessels in the middle of such a small brain are as thin as a breath. Every jolt of pressure can tear them."
   },
   "objectives": [
    {
     "t": "Recognise the collapse and exclude the treatable",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Handle her so that it does not grow",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Follow the head for weeks, and prevent the next one",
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
   "intro": "<p>Born <b>at a health post, brought here over five hours of bad road</b>. Tonight <b>suddenly pale, limp, one fit</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth where, steroid before birth given?, magnesium?, cord; transport: cold, jolts, ventilated by bag; infection signs; sugar; vitamin K given?; blood pressure swings; fluid pushed fast; carbon dioxide values; platelets",
       "a": "<b>No steroid ('no time'), no magnesium, vitamin K not noted down; arrived at 34.6 °C; yesterday 20 mL/kg pushed in five minutes.</b>",
       "k": "key",
       "min": 1,
       "why": "Mother was in the health post for six hours. There would have been time.",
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
       "t": "Airway, breath, colour, refill; fontanelle, seams, head size; tone, eyes; belly (tight?); warm; bleeding places",
       "a": "<b>Fontanelle full and tense; head +1 cm; eyes turned down; belly soft; oozes from the puncture site.</b>",
       "k": "key",
       "min": 1,
       "why": "Oozes: vitamin K or platelets may be missing: treatable!",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, blood gas, Hb",
       "tier": 1,
       "tat": 5,
       "a": "<b>68; pH 7.09, CO₂ 74; Hb 9.8 (yesterday 14.6).</b>",
       "k": "key",
       "why": "Hb falls by a third, and no blood to be seen: brain, belly, or lungs.",
       "sec": "invest"
      },
      {
       "t": "Blood culture, CRP",
       "tier": 1,
       "tat": 5,
       "a": "<b>Taken; antibiotic started.</b>",
       "k": "key",
       "why": "Sepsis looks just the same. Never wait for the difference.",
       "sec": "invest"
      },
      {
       "t": "Platelets, clotting",
       "tier": 1,
       "tat": 10,
       "a": "<b>62,000; INR 2.4.</b>",
       "k": "key",
       "why": "Both can be corrected tonight.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound through the fontanelle, at the bedside",
       "tier": 1,
       "tat": 15,
       "a": "<b>Both chambers full of blood and wide; on the left the brain beside it is affected too: grade IV.</b>",
       "k": "key",
       "why": "Grade I–II mostly good; III–IV: danger for walking and learning, but no certainty.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minutes",
     "q": "Pulse 84, 78%, breathing pauses, grey. What do you do first, and what do you think of?",
     "sec": "ddx",
     "teach": "Breathe for her, GENTLY (chest just rises), warm, sugar. Think of 4: bleeding in the head, SEPSIS, sugar/salts, air in the chest/belly disaster. Treat sepsis at once. Then ultrasound.",
     "options": [
      {
       "t": "Breathe for her gently, warmth, sugar, culture and antibiotic, and look into her head with ultrasound",
       "ok": true,
       "why": "Two causes can be healed, so treat them first.",
       "ref": "IVH chapter, presentation, ddx, invest; order STANDARD"
      },
      {
       "t": "Head ultrasound first, breathing later",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She'd be dead with a good picture."
      },
      {
       "t": "Nothing, she is too small",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At 28 weeks most survive."
      },
      {
       "t": "Shake and stimulate her strongly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Each jolt can tear further vessels."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Gentle",
     "q": "She is pale and pressure is low. The registrar pulls up 20 mL/kg of saline 'as a quick push' and bicarbonate. What do you say?",
     "sec": "pearls",
     "teach": "Pressure jolts + quick bicarbonate + CO₂ swings = more bleeding. Blood 10–15 mL/kg = 10–15 mL over 2–3 h (shock: 10 mL/kg over 30 min). CO₂ slowly to 45–55. Vitamin K 0.3–1 mg, plasma 10–15 mL/kg. Head in the middle, 15–30° up, few hands.",
     "options": [
      {
       "t": "Slowly: small amounts of blood over a longer time, no bicarbonate push, CO₂ neither high nor low, vitamin K, head in the middle",
       "ok": true,
       "why": "For her, quick is the enemy.",
       "ref": "IVH chapter, glance, drugs and pearls; volumes STANDARD"
      },
      {
       "t": "Yes, quickly, she is in shock",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The push hits torn vessels."
      },
      {
       "t": "Breathe fast, to get rid of CO₂",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Low CO₂ takes the blood from the brain."
      },
      {
       "t": "Heparin against clots in the chambers",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She would bleed to death."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The parents",
     "q": "Her father asks: 'Will she be able to walk?' What do you say?",
     "sec": "glance",
     "teach": "Honest, together, seated: severe; survival uncertain; many grade III–IV: walking/learning affected, but NOT all, no picture shows it exactly. Next steps: days. They may touch her, milk. Decisions together, never in passing.",
     "options": [
      {
       "t": "'It is a severe bleeding. Many children with it have trouble moving or learning, some do not. We do not know it today. Would you like to put your hand on her?'",
       "ok": true,
       "why": "Truth, uncertainty and closeness in four sentences.",
       "ref": "IVH chapter, glance and complications; wording STANDARD"
      },
      {
       "t": "'Everything will be fine'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He will never believe you again."
      },
      {
       "t": "'She will be a vegetable'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is cruel, and nobody knows it."
      },
      {
       "t": "'Ask the professor'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They are asking you, and now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tape measure",
     "q": "She survives. Which cheap daily check finds the next danger, and what is it?",
     "sec": "manage",
     "teach": "Water dams up 1–4 weeks after grade III–IV: head size 2 ×/week (over ~1.5–2 cm per week = alarm), fontanelle, seams, pauses, vomiting; ultrasound 1–2 ×/week. Then: puncture, reservoir, later shunt: neurosurgeon.",
     "options": [
      {
       "t": "Measure the head: if it grows too fast, water is damming up. With ultrasound every week",
       "ok": true,
       "why": "A tape measure for a few cents.",
       "ref": "IVH chapter, glance, manage, scenarios and pearls; growth limit STANDARD"
      },
      {
       "t": "Measure her height",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not show the brain chambers."
      },
      {
       "t": "CT every week",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The radiation harms, ultrasound is enough."
      },
      {
       "t": "Nothing, the bleeding is over",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The water comes only afterwards."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four days ago",
     "multi": true,
     "q": "A woman at 28 weeks in labour comes to a health post tonight. What do you do for the BRAIN of her child? Select all.",
     "sec": "scenarios",
     "teach": "DEXAMETHASONE 6 mg IM at once (then 12-hourly, 4 ×) even if only hours; MAGNESIUM 4 g IV; nifedipine for the journey; transfer IN THE BELLY if there is time: the womb is the best incubator. Birth: cord 30–60 s+, plastic bag, warm, vitamin K, gentle bag.",
     "options": [
      {
       "t": "Dexamethasone 6 mg into the muscle at once, even if there are only a few hours",
       "ok": true,
       "why": "It strengthens lungs AND brain vessels.",
       "ref": "IVH chapter, glance, drugs and scenarios; dose STANDARD (WHO)"
      },
      {
       "t": "Magnesium, and transfer while the child is still inside her, if there is time",
       "ok": true,
       "why": "No car is as soft as a womb.",
       "ref": "IVH chapter, glance, manage and scenarios"
      },
      {
       "t": "At birth: wait at least 30–60 seconds before clamping the cord, keep warm, vitamin K",
       "ok": true,
       "why": "Her own blood is the best.",
       "ref": "IVH chapter, glance and drugs; seconds STANDARD"
      },
      {
       "t": "Wait whether the labour is real, tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It was exactly so four days ago."
      },
      {
       "t": "Hold the child's head back with the hand",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It harms both, and stops nothing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Very small baby collapses in the first days: bleeding in the head or sepsis. Treat both.</b></li><li>Gentle: no quick pushes, CO₂ steady, vitamin K, head in the middle.</li><li>Afterwards measure the head twice a week.</li><li>The best treatment is before birth: dexamethasone, magnesium, transfer in the womb.</li></ul>"
  });

  add({
   "id": "the-clot-came-first-60m",
   "chapter": "cancer-associated-thrombosis",
   "chapterTitle": "Cancer-Associated Thrombosis",
   "title": "The clot came first",
   "teaser": "Third clot in ten weeks: calf, arm, now the other leg. On warfarin, with an INR of 2.4. 'He surely forgets his tablets.' He opens his box: not one is missing. But his belt has three new holes.",
   "specialty": "Medicine / Oncology",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three New Holes",
   "diagnosis": "Recurrent clots from a hidden pancreatic cancer (Trousseau)",
   "patient": "Man, 60 years, 57 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "98",
    "BP": "122/76",
    "SpO2": "96%",
    "Temp": "36.9 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Warfarin is often too weak against these clots. And whoever only treats the clot overlooks its author."
   },
   "objectives": [
    {
     "t": "Not blame the patient too early",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the author of the clots, in a targeted way",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose thinner, dose and duration for a man with cancer",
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
   "intro": "<p><b>Left leg swollen and tight since yesterday.</b> He has <b>lost eleven kilos, his back aches at night, food disgusts him</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Clots: where, when, reason?; tablets taken? INR over time; weight, appetite, back pain, stool, colour of urine, cough, blood, NEW DIABETES; smoking; family; which vein (wandering?); bleeding",
       "a": "<b>No reason for any of the clots; INR 2.1–2.8 throughout; new diabetes for four months; pain eases when he leans forward.</b>",
       "k": "key",
       "min": 1,
       "why": "New diabetes + weight loss at 60: think of the pancreas.",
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
       "t": "Both legs, arm veins (cords), belly: lump, gall bladder, liver; nodes above the left collar bone; rectum; lungs; skin, eyes yellow?",
       "a": "<b>Left leg +5 cm; two old cords on the arm; soft resistance above the navel; eyes slightly yellow.</b>",
       "k": "key",
       "min": 1,
       "why": "Cords in healthy arm veins that come and go: the old sign of Trousseau.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the leg",
       "tier": 1,
       "tat": 15,
       "a": "<b>Fresh clot up to the groin.</b>",
       "k": "key",
       "why": "On good warfarin: that is a failure of the drug, not of him.",
       "sec": "invest"
      },
      {
       "t": "Blood count, kidney, liver, calcium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Platelets 420,000; clearance 78; ALP and GGT high; bilirubin 2.6.</b>",
       "k": "key",
       "why": "Liver values point the way for the search.",
       "sec": "invest"
      },
      {
       "t": "CT of the belly with contrast",
       "tier": 2,
       "tat": 30,
       "a": "<b>Lump of 3.5 cm in the pancreas, liver spots.</b>",
       "k": "key",
       "why": "Because of his symptoms, not because of the clot alone.",
       "sec": "invest"
      },
      {
       "t": "Sample by endoscopic ultrasound",
       "tier": 2,
       "tat": 40,
       "a": "<b>Adenocarcinoma.</b>",
       "k": "key",
       "why": "Before it, pause the thinner briefly, by plan.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Forgotten?",
     "q": "New clot with INR 2.4. What do you think of?",
     "sec": "presentation",
     "teach": "Clot in spite of a good INR: 1 cancer; 2 antiphospholipid (INR unreliable!); 3 vein squeezed; 4 really forgotten: ask kindly, count. Warfarin: 17% new clots in cancer against 9% with LMWH.",
     "options": [
      {
       "t": "That something is driving the clots: first of all cancer, then antiphospholipid syndrome",
       "ok": true,
       "why": "The box was full of proof.",
       "ref": "Cancer thrombosis chapter, glance, presentation; antiphospholipid STANDARD"
      },
      {
       "t": "He forgets his tablets",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then INR would not be 2.4."
      },
      {
       "t": "Bad luck",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Three times in ten weeks is a message."
      },
      {
       "t": "He walks too little",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not explain an arm vein."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Search",
     "q": "A first clot without a reason in a man of 50 without complaints. How much do you search for cancer?",
     "sec": "scenarios",
     "teach": "NO symptoms: history, examination, blood count, calcium, liver, urine, chest X-ray, overdue screening. No CT for everyone: finds little more, saves no lives. SYMPTOMS (weight, pain, new sugar, return on thinner): targeted CT.",
     "options": [
      {
       "t": "Good questions, examination, simple blood tests and the usual screening. CT only with signs",
       "ok": true,
       "why": "For our man the signs are there: weight, sugar, back.",
       "ref": "Cancer thrombosis chapter, scenarios; basic list STANDARD"
      },
      {
       "t": "CT from head to foot for everyone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It finds chance findings, and hardly extends a life."
      },
      {
       "t": "No question about it at all",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "About one in twenty later shows a cancer."
      },
      {
       "t": "All tumour markers",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They are often wrong in both directions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which thinner",
     "q": "57 kg, clearance 78, platelets good, eats little, often sick, liver spots, no bleeding. What do you change to?",
     "sec": "drugs",
     "teach": "Off warfarin. LMWH: enoxaparin 1 mg/kg × 2 = 57 → 60 mg × 2: when vomiting, tumour in stomach/bowel/bladder, interactions. APIXABAN 10 mg × 2 for 7 days, then 5 × 2: if he keeps it down. Warfarin: stop; INR under 2 first.",
     "options": [
      {
       "t": "Enoxaparin 60 mg twice daily as long as he vomits, later apixaban if he keeps tablets down",
       "ok": true,
       "why": "The way into the body decides here.",
       "ref": "Cancer thrombosis chapter, glance, manage, drugs and scenarios"
      },
      {
       "t": "More warfarin, INR 4",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He would bleed, and clot all the same."
      },
      {
       "t": "Aspirin in addition",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It adds bleeding, hardly any protection."
      },
      {
       "t": "Enoxaparin 60 mg once daily",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "For 57 kg this is only half of it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Platelets",
     "q": "After chemotherapy his platelets are at 38,000. What do you do with the thinner?",
     "sec": "manage",
     "teach": "≥ 50: full. 25–50: half dose LMWH (or full + platelets in the first month with a large clot). < 25: pause. Look again every 2–3 days. Fresh clot in the first weeks + no thinner possible: filter in the vena cava.",
     "options": [
      {
       "t": "Halve enoxaparin for now, count again in two to three days, and go back to full from 50,000",
       "ok": true,
       "why": "Neither closed eyes nor a full stop.",
       "ref": "Cancer thrombosis chapter, manage and populations; 25–50 rule STANDARD"
      },
      {
       "t": "Full dose, clots are worse",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "At 38,000 a bleeding can be worse."
      },
      {
       "t": "Stop it for good",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The next clot is only waiting."
      },
      {
       "t": "Change to apixaban full dose",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "At full dose it bleeds just as much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long and for whom",
     "multi": true,
     "q": "What do you plan and explain? Select all.",
     "sec": "manage",
     "teach": "At least 3–6 months, as long as the cancer is active/treated; review every 3 months. Before chemo with Khorana ≥ 2 (pancreas, stomach alone = 2): preventive apixaban 2.5 × 2. Family learns the injection. Last weeks of life: stop talking about needles: comfort.",
     "options": [
      {
       "t": "Thinner as long as the cancer is active, and look at benefit and bleeding every three months",
       "ok": true,
       "why": "It is no lifelong oath, but a decision renewed.",
       "ref": "Cancer thrombosis chapter, glance and manage; review interval STANDARD"
      },
      {
       "t": "Teach his son the injection, and write down when to call: breath, blood, fall on the head",
       "ok": true,
       "why": "He lives eight hours from here.",
       "ref": "Cancer thrombosis chapter, scenarios; warning list STANDARD"
      },
      {
       "t": "When only weeks remain, talk about stopping: comfort comes first",
       "ok": true,
       "why": "A needle must have a purpose.",
       "ref": "Cancer thrombosis chapter, populations"
      },
      {
       "t": "Three months, then stop in any case",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The author of the clots would still be there."
      },
      {
       "t": "Don't tell him about the cancer, only about the clot",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He has asked three times."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A new clot in spite of a good INR: look for the author, often cancer.</b></li><li>No complaints: simple search. Weight loss, new sugar, pain: CT.</li><li>Enoxaparin or apixaban, not warfarin. Vomiting: injection.</li><li>Platelets under 50,000: halve. Thinner as long as the cancer is active.</li></ul>"
  });

  add({
   "id": "the-itch-of-the-healed-bowel-32m",
   "chapter": "primary-sclerosing-cholangitis",
   "chapterTitle": "Primary sclerosing cholangitis",
   "title": "The bowel is calm, the liver is not",
   "teaser": "His colitis has been quiet for years, nobody checks him any more. Now he itches at night, and once a month he has a shivering fit which 'passes with ciprofloxacin'. His bile ducts look like a rosary.",
   "specialty": "Gastroenterology / Liver",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Beads on a String",
   "diagnosis": "Primary sclerosing cholangitis with ulcerative colitis",
   "patient": "Man, 32 years, 63 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "104",
    "BP": "112/68",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Behind the narrow ducts wait two cancers: one in the bile ducts, one in the quiet bowel."
   },
   "objectives": [
    {
     "t": "Recognise a bile problem in a colitis patient",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the test that shows without harming",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan the watch over two organs",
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
   "intro": "<p><b>Itching without a rash for half a year, tired, urine sometimes dark.</b> Today <b>shivers again</b>. Diarrhoea: <b>none for five years</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Itch, urine, stool; shivers how often; pain; weight; colitis since when, last colonoscopy; drugs, herbs; operations on the gall bladder; family; alcohol; other organs (pancreas, glands: IgG4)",
       "a": "<b>Colitis for eleven years, last colonoscopy NINE years ago; shivers five times in half a year; no gall operation; no weight loss.</b>",
       "k": "key",
       "min": 1,
       "why": "Quiet colitis with this disease is treacherous: the bowel cancer risk is high all the same.",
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
       "t": "Eyes, scratch marks, spleen, liver, belly under the right ribs; signs of cirrhosis; nodes",
       "a": "<b>Eyes slightly yellow; scratch marks, no rash; liver 2 cm, spleen just felt; tender on the right.</b>",
       "k": "key",
       "min": 1,
       "why": "Spleen: the scarring is already under way.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Liver values",
       "tier": 1,
       "tat": 10,
       "a": "<b>ALP 5 × normal, GGT 9 ×; ALT 2 ×; bilirubin 3.1.</b>",
       "k": "key",
       "why": "ALP before ALT: the ducts, not the cells.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>No stones, ducts not wide.</b>",
       "k": "key",
       "why": "Normal ultrasound does not exclude it.",
       "sec": "invest"
      },
      {
       "t": "MRCP (MRI of the bile ducts)",
       "tier": 2,
       "tat": 30,
       "a": "<b>Narrow and wide places in turn, inside and outside: like beads.</b>",
       "k": "key",
       "why": "Test of choice: no needle, no infection. ERCP only to TREAT.",
       "sec": "invest"
      },
      {
       "t": "AMA, IgG4",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative; normal.</b>",
       "k": "key",
       "why": "AMA positive: another disease (PBC). IgG4 high: heals with steroid!",
       "sec": "invest"
      },
      {
       "t": "Blood cultures",
       "tier": 1,
       "tat": 10,
       "a": "<b>E. coli.</b>",
       "k": "key",
       "why": "The shivers were blood poisoning, each time.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "38.4 °C, shivers, yellow, tender on the right. What do you treat tonight?",
     "sec": "manage",
     "teach": "Bile duct infection = sepsis: cultures, ceftriaxone 2 g + metronidazole (or pip-tazo) by vein, fluid; no improvement in 24–48 h/shock/tight place: open the duct (ERCP) urgently.",
     "options": [
      {
       "t": "Bile duct infection: cultures, antibiotic by vein and fluid, and open the duct if he is not better soon",
       "ok": true,
       "why": "Fever, yellow, pain: three signs, one emergency.",
       "ref": "PSC chapter, manage and complications; drugs STANDARD"
      },
      {
       "t": "Ciprofloxacin tablets and home, as always",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The sixth time could be the last."
      },
      {
       "t": "Prednisolone against the inflammation",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Prednisolone feeds the infection."
      },
      {
       "t": "Only an antihistamine for the itch",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not cool a sepsis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which picture",
     "q": "ALP is high, ultrasound normal, he has colitis. Which test comes next?",
     "sec": "glance",
     "teach": "MRCP. ERCP as a diagnostic test: pancreatitis and infection of narrow ducts. Biopsy only if MRCP is normal (small ducts) or hepatitis overlap.",
     "options": [
      {
       "t": "MRCP: it shows the ducts without touching them",
       "ok": true,
       "why": "Look first, only then touch.",
       "ref": "PSC chapter, glance, invest and scenarios"
      },
      {
       "t": "ERCP at once, to look",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It can bring on pancreatitis and pus."
      },
      {
       "t": "Remove the gall bladder",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There are no stones in it."
      },
      {
       "t": "Liver values again in a year",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In a year he could be on the transplant list."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A tablet?",
     "q": "He asks: 'Which tablet heals it?' What do you say?",
     "sec": "manage",
     "teach": "None proven. Ursodeoxycholic: high dose (28–30 mg/kg) HARMS; medium not routine. Treat: tight main place (balloon + brush + antibiotic), itch: cholestyramine 4 g (4 h apart from other drugs), then rifampicin; vitamins A D E K, bones. Finally: transplant, works well.",
     "options": [
      {
       "t": "'None heals it. We widen narrow places, treat itch and infections, and if needed there is a new liver, which works well'",
       "ok": true,
       "why": "Honest, and yet with a way ahead.",
       "ref": "PSC chapter, glance, manage and drugs"
      },
      {
       "t": "'Ursodeoxycholic acid, as much as possible'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "In a high dose it brought more harm."
      },
      {
       "t": "'Prednisolone for years'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It doesn't help here, unlike with IgG4."
      },
      {
       "t": "'Liver-cleansing herbs'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Some have destroyed livers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The quiet bowel",
     "q": "His colitis has been quiet for five years. When does he need a colonoscopy?",
     "sec": "glance",
     "teach": "NOW (at diagnosis) and EVERY year, however calm: with samples: bowel cancer risk ~4–5 × higher than with colitis alone. PSC without colitis: once with samples, then ~5-yearly.",
     "options": [
      {
       "t": "Now, and from now on every year, even without any complaint",
       "ok": true,
       "why": "Quiet is no all-clear in this pair.",
       "ref": "PSC chapter, glance, manage and pearls; risk factor STANDARD"
      },
      {
       "t": "When he has diarrhoea again",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then it could be cancer."
      },
      {
       "t": "In ten years, like everyone",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "His risk is not everyone's risk."
      },
      {
       "t": "Never, the liver is the problem",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Both organs belong to one disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other cancer",
     "multi": true,
     "q": "What do you watch over for the bile ducts? Select all.",
     "sec": "manage",
     "teach": "Yearly MRCP/ultrasound ± CA 19-9. ALARM: quickly more yellow, weight loss, new tight place → ERCP with brush/sample. Gall bladder polyp ≥ 8 mm: gall bladder out. Infections often/itch unbearable/cirrhosis: transplant centre early.",
     "options": [
      {
       "t": "MRI or ultrasound of ducts and gall bladder every year",
       "ok": true,
       "why": "Early is the only time at which it can be healed.",
       "ref": "PSC chapter, glance and manage"
      },
      {
       "t": "Quickly more yellow or losing weight: look at once for bile duct cancer",
       "ok": true,
       "why": "A new narrow place is guilty until proven innocent.",
       "ref": "PSC chapter, scenarios"
      },
      {
       "t": "A polyp of 9 mm in the gall bladder: take the gall bladder out",
       "ok": true,
       "why": "In others one would wait, not here.",
       "ref": "PSC chapter, manage and scenarios"
      },
      {
       "t": "A biopsy through the skin of every narrow place",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can spread cells, and spoil a transplant."
      },
      {
       "t": "No checks, there is no cure",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "There is one if it is found early."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Colitis + high ALP or itching: MRCP.</b></li><li>Shivers and yellow: bile duct infection, treat as sepsis.</li><li>No tablet heals it, high-dose ursodeoxycholic acid harms.</li><li>Every year: colonoscopy AND a picture of the bile ducts.</li></ul>"
  });

  add({
   "id": "five-days-of-another-world-26f",
   "chapter": "acute-transient-psychotic-disorder",
   "chapterTitle": "Acute and transient psychotic disorder (brief psychotic disorder)",
   "title": "Five days in another world",
   "teaser": "On Friday she was teaching. On Saturday her brother died. On Tuesday she hears him on the roof, laughs, weeps, sees signs in the rice. 'Possessed,' says the village. 'Schizophrenia,' says the ward. Both are too quick.",
   "specialty": "Psychiatry",
   "hue": 292,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Too Quick a Name",
   "diagnosis": "Acute and transient psychotic disorder",
   "patient": "Woman, 26 years, 54 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "96",
    "BP": "118/74",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Behind the same picture there may be a brain inflammation that kills. And a wrong label can follow her for life."
   },
   "objectives": [
    {
     "t": "Exclude body and poison first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Keep her safe with as little as possible",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give time before a name",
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
   "intro": "<p>For five days <b>she has heard voices, been afraid, hardly slept; ideas change within the hour</b>. Before that <b>completely healthy</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From family AND from her: since which day, what before; sleep; fever, headache, fits, new forgetfulness, jerks; drugs, alcohol, cannabis, steroid, tramadol, herbs; birth in the last year?; thyroid; earlier episodes, mood, family; suicide, voices that command, weapons; what do they believe, what have they already done (ritual)?",
       "a": "<b>Suddenly on day two after the death; no fever, no fit; no drugs; no birth; one aunt had 'something like it once'; voices say: 'Come up to me.'</b>",
       "k": "key",
       "min": 1,
       "why": "'Come up to me': a command that can mean death. Never alone.",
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
       "t": "ORIENTED? day, place; attention: months backwards; temperature, neck, pupils, skin, mouth; movements (face!), stiffness; pulse, pressure; signs of violence, tied wrists",
       "a": "<b>Fully oriented, attention good; no fever, neck soft; no odd movements; red marks on her wrists.</b>",
       "k": "key",
       "min": 1,
       "why": "CLEAR mind speaks against delirium. Confused = body until disproved.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, blood count, sodium, calcium, TSH, kidney, liver",
       "tier": 1,
       "tat": 15,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Each of them can make madness, and each can be treated.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test, urine drug test, HIV and syphilis with consent",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It belongs to EVERY first psychosis.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture, EEG, MRI: with fever, fits, confusion, stiffness, jerks, or if atypical",
       "tier": 2,
       "tat": 40,
       "a": "<b>Not needed today; noted when it will be.</b>",
       "k": "key",
       "why": "If on day 7 she gets stiff, jerks, or forgets: at once.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First the body",
     "q": "First psychosis of her life. What must you exclude before you say 'psychiatric'?",
     "sec": "ddx",
     "teach": "RED: fever, confused, fits, headache, odd face movements, stiff, swinging pulse/pressure, over 40, after birth → brain inflammation (herpes, NMDA), delirium, poison, thyroid, sugar, sodium. Then lumbar puncture + aciclovir.",
     "options": [
      {
       "t": "Brain inflammation, delirium, poison, drugs, sugar, sodium and thyroid",
       "ok": true,
       "why": "Whoever overlooks these loses her to a treatable illness.",
       "ref": "ATPD chapter, glance, ddx, invest and pearls"
      },
      {
       "t": "Nothing: her brother has died, that explains it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Grief and encephalitis can come in the same week."
      },
      {
       "t": "Only whether someone in the family is crazy",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It doesn't exclude any poison."
      },
      {
       "t": "A brain scan for everyone, and nothing else",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It does not see sugar, sodium or thyroid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "She is afraid, wants to go up to the roof. How do you help her tonight?",
     "sec": "manage",
     "teach": "Ground floor, someone beside her ALWAYS, quiet, light, one voice, no ropes. By mouth: lorazepam 1–2 mg or olanzapine 5 mg at night (or risperidone 1–2 mg). Refuses + danger: IM lorazepam OR olanzapine (risperidone IM is only a slow depot). NOT IM olanzapine together with a benzodiazepine. Sleep heals.",
     "options": [
      {
       "t": "A quiet room on the ground floor with a familiar person all the time, and by mouth a small dose of olanzapine or lorazepam for sleep",
       "ok": true,
       "why": "The first good night is half the way.",
       "ref": "ATPD chapter, glance, manage and drugs; doses and safety STANDARD"
      },
      {
       "t": "Haloperidol 20 mg at once",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Cramps, stiffness and heart rhythm trouble could follow."
      },
      {
       "t": "Tie her to the bed",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She has already been tied: fear grows."
      },
      {
       "t": "Send her home, she needs her family",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With voices that call from the roof?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which name",
     "q": "The young doctor writes 'schizophrenia, lifelong treatment'. It is day five. What do you say?",
     "sec": "glance",
     "teach": "Beginning within 2 weeks, changing picture, often after a blow; mostly gone within 1–3 months. Schizophrenia: symptoms > 1 (ICD) – 6 months. Write 'acute transient psychosis, review'. Over 3 months: new diagnosis. Mood swings: bipolar?",
     "options": [
      {
       "t": "Too early. We write 'acute transient psychosis' and look again. Many are entirely healthy within weeks",
       "ok": true,
       "why": "A name is easily written, and hard to take away.",
       "ref": "ATPD chapter, glance and scenarios; schizophrenia limits STANDARD"
      },
      {
       "t": "Right, better safe",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For her job and marriage it would be a wrong sentence."
      },
      {
       "t": "'Hysteria'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her suffering is real, not played."
      },
      {
       "t": "No illness at all: possession",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The family may pray, but she needs treatment as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The lama",
     "q": "The family wants to hold a ritual. The ward sister shakes her head. What do you do?",
     "sec": "manage",
     "teach": "Yes to a ritual if: no beating, tying, fasting, smoke inhalation, no stopping drugs. Together: trust, they come back. Explain: 'The brain has had a shock, like a bone that is broken: it needs rest and medicine.'",
     "options": [
      {
       "t": "Welcome it, on condition: no tying, no fasting, and she takes her tablets",
       "ok": true,
       "why": "Two helpers who respect each other help her best.",
       "ref": "ATPD chapter, Bhutan note and manage; ritual safety STANDARD"
      },
      {
       "t": "Forbid it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They would take her with them tonight."
      },
      {
       "t": "Then she should stop our tablets meanwhile",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The voices would come back."
      },
      {
       "t": "Laugh about it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "They would never come back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "After sixteen days she is herself again, and ashamed. What do you plan? Select all.",
     "sec": "pearls",
     "teach": "Olanzapine small dose for some months (often 3–6, up to 12), then taper slowly; look at 1, 2, 4 weeks, 3, 6, 12 months: about 1 in 3 gets another diagnosis later. GRIEF: talk about her brother. Early signs sheet: no sleep, ideas. Suicide after recovery: ask. School: back in steps.",
     "options": [
      {
       "t": "Continue a small dose for some months, then taper slowly, with fixed appointments for a year",
       "ok": true,
       "why": "About a third later turn out to have something else, so keep looking.",
       "ref": "ATPD chapter, glance, scenarios and pearls; duration STANDARD"
      },
      {
       "t": "Talk about her brother: the grief has not yet had any room",
       "ok": true,
       "why": "It was waiting behind the voices.",
       "ref": "ATPD chapter, glance (stress onset); grief work STANDARD"
      },
      {
       "t": "Work out early signs with her and her family: two nights without sleep = come",
       "ok": true,
       "why": "Next time on day one, not on day five.",
       "ref": "ATPD chapter, pearls (relapse plan); rule STANDARD"
      },
      {
       "t": "She must never teach again",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She can go back in a few weeks."
      },
      {
       "t": "Stop the drug today, since she is healthy",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The brain is still in plaster."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Suddenly psychotic within days: first exclude brain inflammation, poison and metabolism.</b></li><li>Oriented speaks for psychosis, confused for the body.</li><li>Safety, sleep, small doses. No ropes.</li><li>No lifelong label on day five. Look again for a year.</li></ul>"
  });
})();
