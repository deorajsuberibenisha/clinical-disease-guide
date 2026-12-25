/* Clinical Quest cases, set 578 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "nine-days-in-bed-77m",
   "chapter": "sarcopenia",
   "chapterTitle": "Sarcopenia",
   "title": "Nine days in bed",
   "teaser": "The pneumonia has been defeated, the X-ray's beautiful, the discharge letter is written. He puts on his gho, plants both hands on the edge of the bed, rocks once, twice, and stays sitting. 'My legs have stayed in the hospital,' he says. He walked in here on them.",
   "specialty": "Older people",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watches Him Stand Up",
   "diagnosis": "Muscle loss after illness and bed rest (acute sarcopenia)",
   "patient": "Man, 77 years, 51 kg, 163 cm",
   "setting": "Medical ward, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "76",
    "BP": "124/72",
    "SpO2": "95%",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "An old person loses as much muscle in ten days of bed as a young one in months. Nobody notices, because everyone's looking at the lungs. The medicine against it can't be bought in any pharmacy: standing up, against resistance, and enough protein. And it works even at ninety."
   },
   "objectives": [
    {
     "t": "Measure strength in two minutes without a machine",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for other causes of weakness first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prescribe exercise and protein like a medicine, with a dose",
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
   "intro": "<p><b>Can't get up without help any more; lives up a steep path, alone with his wife.</b> <b>Nine days of pneumonia, mostly in bed.</b> Ate 'like a bird'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "BEFORE the illness: walk, carry, stairs?; since when weak: suddenly/one side (stroke), going up (nerves), painful (inflammation), tired in the evening (myasthenia)?; FALLS in a year; WEIGHT, trousers; what does he EAT, teeth, swallowing, who cooks?; mood; medicines: CORTISONE, statin, sleeping tablets; vitamin D, thyroid; toilet at night",
       "a": "<b>Fetched wood two weeks ago; since then more and more 'heavy'; 5 kg lost; three teeth; butter tea and rice; prednisolone for five days for 'the lung'.</b>",
       "k": "key",
       "min": 1,
       "why": "From wood-carrier to edge of the bed in nine days: that isn't age. That's bed.",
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
       "t": "5 × STAND UP from a chair, arms crossed: seconds; 4 m WALK by the clock; HAND: squeeze; CALF: tape measure; one-sided? reflexes, feeling, muscle pain; standing pressure; feet, shoes; teeth; swallowing; mood, memory",
       "a": "<b>Manages three instead of five, 24 seconds; walks 0.6 m a second; calf 30 cm; both sides alike, reflexes normal; standing 118/70.</b>",
       "k": "key",
       "min": 1,
       "why": "Five times in under 12 seconds, over 1 m a second, calf over 34 cm: that would be the goal for an Asian man.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Five questions: carry, walk, get up, stairs, falls (SARC-F, 0–2 each)",
       "tier": 1,
       "tat": 2,
       "a": "<b>7 of 10.</b>",
       "k": "key",
       "why": "From 4 points on: measure strength. Costs one minute.",
       "sec": "invest"
      },
      {
       "t": "Potassium, calcium, CK, TSH, vitamin D, blood count, sugar",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All normal, except vitamin D 11.</b>",
       "k": "key",
       "why": "Low potassium, thyroid and muscle inflammation look the same and have their own cure.",
       "sec": "invest"
      },
      {
       "t": "Swallowing test with water",
       "tier": 1,
       "tat": 5,
       "a": "<b>Doesn't choke.</b>",
       "k": "key",
       "why": "Food can be increased without danger.",
       "sec": "invest"
      },
      {
       "t": "What was on his plate for three days (nurses' sheet)",
       "tier": 1,
       "tat": 10,
       "a": "<b>About 25 g of protein a day, 900 kcal.</b>",
       "k": "key",
       "why": "He needs over 60 g. Two thirds were missing, day after day, and it was written there.",
       "sec": "invest"
      },
      {
       "t": "Muscle measurement by X-ray (DXA)",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Only available in the capital; not needed.</b>",
       "k": "key",
       "why": "Weak + slow is enough to begin. It's called 'possible sarcopenia'.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fit for home?",
     "q": "Lungs healed. He can't get up without his arms. What do you do with the discharge letter?",
     "sec": "glance",
     "teach": "DISCHARGE isn't only 'infection gone': CAN he: get up, 4 m, toilet at NIGHT, the path? MEASURE: 5 × chair (≥ 12 s = weak), 4 m (< 1.0 m/s), calf (< 34 men, < 33 women). WEAK = PROBABLE sarcopenia: TREAT at once. FALLS, breaks, never home again: that's what threatens. FIRST rule out: stroke, spinal cord, potassium, thyroid, muscle inflammation, cortisone.",
     "options": [
      {
       "t": "Put it aside: measure standing up and walking, look for causes, and begin a strengthening plan today",
       "ok": true,
       "why": "The lungs may go home. The legs not yet.",
       "ref": "Sarcopenia chapter, glance (chair rises, gait), overview (acute sarcopenia after illness)"
      },
      {
       "t": "Discharge, he'll recover by himself at home",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "On a steep path, with 24 seconds for three chairs?"
      },
      {
       "t": "He's 77, that's normal",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Two weeks ago he was carrying wood."
      },
      {
       "t": "MRI of the head and spine",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Both sides alike, reflexes normal. First the simple tests."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which dose?",
     "q": "'Move more!' says the letter. How do you write it so that it works?",
     "sec": "manage",
     "teach": "PRESCRIPTION: WHAT: stand up from a chair, heel raises, water bottle lift, stair step. HOW much: 2–3 × 8–12, until 'hard, but one or two more would go'. WHEN: 2–3 × a WEEK, day of rest between. INCREASE every 1–2 weeks: lower chair, more weight. + BALANCE daily, + WALK. RESULT: 8–12 weeks. ONLY walking doesn't build strength. ILL people: twice a day a little, in the ward.",
     "options": [
      {
       "t": "'Stand up from a chair ten times, three rounds, every other day; as soon as it becomes easy, a lower chair', plus balance and walking",
       "ok": true,
       "why": "An exercise with a dose is a medicine. Without a dose it's a wish.",
       "ref": "Sarcopenia chapter, glance (progressive resistance exercise: strong recommendation), manage; dose STANDARD (ICFSR)"
      },
      {
       "t": "'Take it easy for the next six weeks'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Resting is exactly what made him ill."
      },
      {
       "t": "'A walk now and then'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Good for the heart, too little for the thighs."
      },
      {
       "t": "Massage and warm oil",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Pleasant, but no muscle has ever grown from that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "On the plate",
     "q": "51 kg, butter tea and rice. How much protein, and from what?",
     "sec": "drugs",
     "teach": "HEALTHY old: 1.0–1.2 g/kg. ILL/thin: 1.2–1.5: 51 × 1.2–1.5 = 61–77 g/DAY, spread: 25 g EACH meal, also after exercise. 1 EGG 6 g, 100 g DATSHI ~20, a cup of DAL ~9 (cooked 200 ml ~ 15), glass of MILK 8, 100 g meat 25–30. KIDNEY < 30: ask. TEETH: minced, soup. VITAMIN D 800–1,000 units when low. SUPPLEMENTS only if food isn't enough. WEIGHT weekly.",
     "options": [
      {
       "t": "About 65 to 75 g a day: two eggs in the morning, a bowl of dal with datshi at noon, milk powder in the tea, meat or egg in the evening, chopped small",
       "ok": true,
       "why": "His wife counted on her fingers. She said, 'We've got all that.'",
       "ref": "Sarcopenia chapter, glance (protein), bt note (eggs, dal, milk, datshi); 1.2–1.5 g/kg in illness STANDARD (ESPEN)"
      },
      {
       "t": "Protein powder from the gym in the capital, otherwise it won't work",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Two hens and a cow do it cheaper."
      },
      {
       "t": "Testosterone injections",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Not without a proven lack; heart, prostate, thick blood."
      },
      {
       "t": "Only multivitamin tablets",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "You can't build a wall out of colours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What else pulls?",
     "multi": true,
     "q": "What else do you change so that the strength can stay? Select all that apply.",
     "sec": "populations",
     "teach": "CORTISONE out as soon as possible (5 days: can simply stop). SLEEPING tablets out. TEETH. MOOD, loneliness. HOUSE: handrail, light on the way to the toilet, higher bed/chair, shoes instead of slippers. BONES: fallen from standing? VACCINES. EYES. WARD: no bed all day: meals on a CHAIR, walk to the toilet, catheter + drip OUT.",
     "options": [
      {
       "t": "Stop the prednisolone after five days, vitamin D, get the teeth looked at",
       "ok": true,
       "why": "Three small screws on the same leg.",
       "ref": "Sarcopenia chapter, overview (secondary: disease, inactivity, nutrition); steroid course STANDARD"
      },
      {
       "t": "A handrail on the path, light at night, a higher chair",
       "ok": true,
       "why": "A fall undoes twelve weeks of training.",
       "ref": "Sarcopenia chapter, bt note (steep villages, falls); home safety STANDARD (WHO)"
      },
      {
       "t": "New rule on the ward: all meals sitting on a chair, twice a day to the end of the corridor and back",
       "ok": true,
       "why": "So that the next one goes home on his own legs.",
       "ref": "Sarcopenia chapter, patho (bed rest accelerates); STANDARD"
      },
      {
       "t": "A bladder catheter, so that he needn't get up at night",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The way to the toilet is his training."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Twelve weeks later",
     "q": "Five chairs in 11 seconds, 55 kg. He's fetched wood. 'Can I stop now?' What do you say?",
     "sec": "followup",
     "teach": "MUSCLE stays only with USE: lifelong 2 × a week. GROUP in the village (temple, health post): company keeps you going. MEASURE yourself: chair test on every birthday. BEFORE planned OPERATIONS: train + protein 4 weeks earlier. EVERY illness: start again from day 1. EARLY signs in the wife too: jar lid, chair, slower at the crossing.",
     "options": [
      {
       "t": "'Twice a week for ever, best together with your neighbours. And if you're ill again, start on the first day in bed'",
       "ok": true,
       "why": "Every Wednesday now eleven old people stand up from benches in front of the temple.",
       "ref": "Sarcopenia chapter, manage, followup; group exercise STANDARD"
      },
      {
       "t": "'Yes, the muscle is there now'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "In eight weeks half of it would be gone again."
      },
      {
       "t": "'From now on only gentle stretching'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Suppleness isn't strength."
      },
      {
       "t": "'At your age no more wood'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The wood is his gym, and his pride."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Watches him stand up.</b></li><li>Before discharge: five times up from a chair with arms crossed, and four metres by the clock.</li><li>Weak on both sides after bed rest: treat it at once, no machine needed.</li><li>Strength exercise with a dose, two or three times a week, and 1.2 to 1.5 g of protein per kilo.</li><li>Meals on a chair, catheter out. On the ward it begins on the first day.</li></ul>"
  });

  add({
   "id": "the-litre-too-much-44f",
   "chapter": "pleural-procedures",
   "chapterTitle": "Pleural procedures: pleural aspiration and chest drain insertion",
   "title": "The litre too much",
   "teaser": "The bottle is filling beautifully, amber-coloured, already the second one. She can breathe again and is laughing. 'Let it all run out,' says the houseman, 'then she'll have it behind her.' At 1.6 litres she stops laughing. She coughs. Just a tickle, she says. The old nurse puts her hand on the clamp.",
   "specialty": "Lung",
   "hue": 178,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Listens to the Cough",
   "diagnosis": "Large TB pleural effusion, drained too fast",
   "patient": "Woman, 44 years, 50 kg",
   "setting": "Medical ward, Phuentsholing General Hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "106",
    "BP": "112/70",
    "SpO2": "91%",
    "RR": "30"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "A lung that's lain squeezed for weeks is like a crumpled silk cloth. Pull it open slowly and it becomes smooth. Tear it open and it gets wet. That's why there's a limit, and a signal that comes before every machine: a cough. The second art is where the needle goes in: not where one always does it, but where the picture says so."
   },
   "objectives": [
    {
     "t": "Pick the place with ultrasound and go in above the rib",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop at the right moment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Read the fluid, and treat the illness behind it",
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
   "intro": "<p><b>Breathless for five weeks, now even at rest; evening fever, 5 kg lost.</b> <b>Right chest full of fluid up to the third rib.</b> Needle planned for today.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How long, one-sided pain; FEVER, sweat, weight, TB contact; cancer, breast; swollen legs, heart, kidney, liver; pneumonia earlier; BLOOD THINNERS, bleeding; asbestos; earlier needle; allergy to numbing medicine; pregnant; can she sit for 20 minutes?",
       "a": "<b>Sister had TB two years ago; no blood thinners; five weeks: so the lung has been squeezed for a long time.</b>",
       "k": "key",
       "min": 1,
       "why": "Longer than three days squeezed + a lot at once = danger of a wet lung.",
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
       "t": "Which side is dull (tap it YOURSELF, don't trust the X-ray's label!); windpipe pushed away?; breathing sounds; nodes, breast; neck veins, legs, liver; oxygen, pressure; can she sit bent forward?",
       "a": "<b>Right dull up to the middle of the shoulder blade, windpipe slightly to the left; small nodes above the right collarbone; breasts normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Tapping side = X-ray side = ultrasound side = signed side. Four times yes, then the needle.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound IMMEDIATELY before the needle, in the same position",
       "tier": 1,
       "tat": 10,
       "a": "<b>Fluid 8 cm deep; diaphragm and liver higher than thought; a few fine threads.</b>",
       "k": "key",
       "why": "Without the picture the needle would have gone into the liver: the usual place was too low.",
       "sec": "invest"
      },
      {
       "t": "Platelets, clotting",
       "tier": 1,
       "tat": 60,
       "a": "<b>288,000; 1.1.</b>",
       "k": "key",
       "why": "Over 50,000 and under 1.5 are enough.",
       "sec": "invest"
      },
      {
       "t": "Fluid: protein, LDH, sugar, pH, cells, germs, GeneXpert, ADA, tumour cells",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Protein 5.4 (blood 7.2); LDH 620; sugar 62; pH 7.34; 92% lymphocytes; ADA 78; no tumour cells.</b>",
       "k": "key",
       "why": "5.4 ÷ 7.2 = 0.75 (> 0.5): inflamed fluid. Lymphocytes + ADA over 40: TB.",
       "sec": "invest"
      },
      {
       "t": "HIV; sputum for GeneXpert",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Negative; negative.</b>",
       "k": "key",
       "why": "In TB of the pleura the sputum is often empty. It doesn't rule it out.",
       "sec": "invest"
      },
      {
       "t": "X-ray afterwards",
       "tier": 1,
       "tat": 30,
       "a": "<b>Lung mostly unfolded, no air, shadow of fluid below.</b>",
       "k": "key",
       "why": "Only if air came, she coughs or it hurts. Otherwise ultrasound is enough.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where?",
     "q": "Where, and how, do you put the needle in?",
     "sec": "glance",
     "teach": "ULTRASOUND at once before: mark, DON'T move her afterwards. PLACE: side/back at the marked spot, at least 1–2 cm above the diaphragm; not nearer than 10 cm to the spine. ABOVE the upper EDGE of the RIB (vessels run below). NUMB: LIDOCAINE max 3 mg/kg = 150 mg = 15 ml of 1%. DRAIN: safe TRIANGLE in the armpit. CLEAN, consent, side signed.",
     "options": [
      {
       "t": "Where the ultrasound has just shown it, right above the upper edge of a rib, numbed with up to 15 ml of lidocaine 1%",
       "ok": true,
       "why": "Above the rib there's room. Below it runs an artery.",
       "ref": "Pleural procedures chapter, glance (ultrasound always; above the rib), subtitle (lidocaine max 3 mg/kg)"
      },
      {
       "t": "In the eighth space at the back, as always",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In her chest, today, the liver is there."
      },
      {
       "t": "Below the edge of the rib, it's softer there",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "There lie vein, artery and nerve."
      },
      {
       "t": "Mark it in the ultrasound room, then back to the ward, lie down, sit up and prick",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The fluid moves along. The cross doesn't."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A tickle",
     "q": "1.6 litres, she's coughing, tightness in the chest, oxygen 93 → 89%. What do you do?",
     "sec": "complications",
     "teach": "COUGH, chest PAIN, tightness = lung unfolding too fast: STOP/CLAMP at once. LIMIT 1–1.5 LITRES per go, slowly. RE-EXPANSION oedema: minutes to 24 h: OXYGEN, sit up, breathing MASK (CPAP), no flood of fluid; furosemide little. ALSO think of: AIR (needle), bleeding (pulse, pressure), fainting (atropine). ULTRASOUND. REST in 24–48 h.",
     "options": [
      {
       "t": "Close the clamp, sit her up, oxygen, ultrasound for air, and finish for today",
       "ok": true,
       "why": "The nurse's hand was faster than the machine.",
       "ref": "Pleural procedures chapter, glance (clamp if cough or pain; ≤ 1–1.5 L), scenarios (cough after 1.2 L)"
      },
      {
       "t": "Keep going, there's only half a litre left",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This half litre floods the lung."
      },
      {
       "t": "Cough syrup with codeine",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It only silences the alarm bell."
      },
      {
       "t": "Suction on the bottle, so that it goes faster",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Faster is exactly the problem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Reading the fluid",
     "q": "Protein ratio 0.75, lymphocytes 92%, ADA 78, GeneXpert negative. What do you conclude?",
     "sec": "staging",
     "teach": "INFLAMED if: protein ÷ blood > 0.5, or LDH ÷ blood > 0.6, or LDH > ⅔ of the upper limit. OTHERWISE: heart, liver, kidney. LYMPHOCYTES + ADA > 40 + fever + young/contact = TB (GeneXpert in fluid finds only 1 in 3–5). PUS or germs in the Gram stain = DRAIN TODAY. With PNEUMONIA also: pH < 7.2 or sugar < 60 (plain TB fluid can be that low too: no drain for that alone). BLOODY, > 50, lump: TUMOUR cells × 2, pleura sample.",
     "options": [
      {
       "t": "TB of the pleura: ADA high, lymphocytes, a sister with TB; the negative GeneXpert doesn't rule it out",
       "ok": true,
       "why": "The germs sit in the skin of the lung, not in the water.",
       "ref": "Pleural procedures chapter, bt note (TB effusion: send ADA), staging (Light's criteria); ADA STANDARD"
      },
      {
       "t": "GeneXpert negative, so no TB",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It overlooks most of them in the fluid."
      },
      {
       "t": "Heart failure",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then protein would be under half of that in the blood."
      },
      {
       "t": "Empyema, big drain",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "pH 7.34, clear, no germs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "TB of the pleura, 50 kg. The remaining water? The tablets?",
     "sec": "manage",
     "teach": "HRZE 2 months + HR 4: 35–54 kg: 3 tablets/day, VITAMIN B6, reported. WATER: dries up in 6–8 weeks; again only if she's short of breath. BLOWING exercises. CORTISONE: not routinely. HOUSEHOLD checked. FEVER can last 2–4 weeks. LIVER: yellow, vomiting: stop + come. X-RAY at 2 + 6 months: thick skin: often harmless.",
     "options": [
      {
       "t": "Three combination tablets a day for two months, then four months with two medicines; breathing exercises, needle again only if she's short of breath",
       "ok": true,
       "why": "The water was the messenger. Now the sender is treated.",
       "ref": "TB regimen STANDARD (WHO, Bhutan NTP); Pleural procedures chapter, bt note, followup"
      },
      {
       "t": "A drain until not a drop comes any more",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That goes on for weeks and invites germs in."
      },
      {
       "t": "Prednisolone for six months",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It dries faster, but doesn't improve the ending."
      },
      {
       "t": "Ceftriaxone for ten days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It has no effect on TB germs at all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four other chests",
     "multi": true,
     "q": "Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "PNEUMONIA + pH 7.1/pus: DRAIN 12–14 F today + antibiotic. BUBBLING drain: NEVER clamp (tension!), bottle BELOW the chest. HEART failure both sides: water tablets, no needle. BLOOD in the bottle, Hb falls: vessel hit: surgeon. BIG BUBBLE in the lung ≠ collapsed lung: CT. BLOOD THINNER: urgent = go ahead carefully; planned = pause.",
     "options": [
      {
       "t": "Man, 60, pneumonia, fluid pH 7.08: drain today",
       "ok": true,
       "why": "Sour water becomes pus overnight.",
       "ref": "Pleural procedures chapter, scenarios (pleural pH 7.1: drain)"
      },
      {
       "t": "Woman, 78, heart failure, water on both sides, no fever: water tablets, no needle",
       "ok": true,
       "why": "Whoever drains the lake without turning off the stream comes back tomorrow.",
       "ref": "Pleural procedures chapter, ddx; BTS 2023 STANDARD"
      },
      {
       "t": "Man, 24, drain for a collapsed lung is bubbling, he's to go to X-ray: don't clamp, carry the bottle below his chest",
       "ok": true,
       "why": "The clamp could kill him in the lift.",
       "ref": "Pleural procedures chapter, pearls (clamping bubbling drain: tension pneumothorax)"
      },
      {
       "t": "Man, 55, after the needle the drain runs red, haemoglobin falls from 12 to 8: wait and see",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "That's an artery. Surgeon and blood, now."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Listens to the cough.</b></li><li>Ultrasound immediately before the needle, and always above the upper edge of the rib.</li><li>At most 1 to 1.5 litres. Cough, pain or tightness: close the clamp at once.</li><li>Lymphocytes and high ADA: TB, even with a negative GeneXpert.</li><li>Pus, or pneumonia with pH below 7.2: drain today. Never clamp a bubbling drain.</li></ul>"
  });

  add({
   "id": "bluer-when-she-stands-33f",
   "chapter": "cyanosis-approach",
   "chapterTitle": "Cyanosis: approach",
   "title": "Bluer when she stands",
   "teaser": "She has the lips of a swimmer who's stayed in the river too long. For years. Lungs clear, heart ultrasound 'normal', ten litres of oxygen change nothing. 'Lie down for a moment,' you say, because the plug's down there. The number on the finger climbs. 'Now stand up.' It falls. You do it three times, because you can't believe it.",
   "specialty": "Lung and vessels",
   "hue": 222,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lets Her Stand and Lie",
   "diagnosis": "Short circuit in the lung vessels (pulmonary arteriovenous malformation) with inherited nosebleeds",
   "patient": "Woman, 33 years, 52 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "92",
    "BP": "110/68",
    "SpO2": "85%",
    "RR": "18"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In the lungs blood should flow past the air through fine nets. If there's a hole in the net, the blood shoots past, blue as it came. No oxygen can help blood that never meets it. And there's a second danger: the net's also a sieve. Without the sieve, clots and germs travel straight into the brain."
   },
   "objectives": [
    {
     "t": "Sort blueness with tongue, oxygen test and position",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the family illness from nose, lips and fingertips",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the brain: before the closing, and for life",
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
   "intro": "<p><b>Blue lips and thick fingertips for years; breathless on climbing, better lying down.</b> <b>Nosebleeds every week since childhood.</b> Brain abscess at 27.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "TONGUE blue or only fingers?; since birth, years, days?; BETTER lying (short circuit below)!; NOSEBLEEDS: how often; stool black, tired (iron); STROKE, mini-stroke, brain ABSCESS, migraine; coughs blood; medicines: DAPSONE, nitrate, numbing gel; altitude; smoker; PREGNANCY planned/now; FAMILY: nosebleeds, stroke, anaemia",
       "a": "<b>Father 'nosebleed man', died of a stroke at 46; brain abscess 'from a tooth' six years ago; wants a child; no medicines.</b>",
       "k": "key",
       "min": 1,
       "why": "Nosebleeds + father + abscess + blue: four strangers who turn out to be one family.",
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
       "t": "TONGUE; fingers warm?, clubbed; LIPS, tongue, fingertips: small red DOTS that fade when pressed; oxygen SITTING, LYING, standing; LISTEN at the back below, breathing in: hum?; heart; liver (hum!); pale; nerves",
       "a": "<b>Tongue blue; clubbed fingers; seven red dots on lips and fingertips; sitting 85%, lying 92%; hum at the lower right, louder breathing in.</b>",
       "k": "key",
       "min": 1,
       "why": "Lying better than sitting: the leak is at the bottom, and blood falls down there when she stands up.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Oxygen test: 100% for 10 minutes, blood gas",
       "tier": 1,
       "tat": 20,
       "a": "<b>Oxygen only 96 mmHg (should be over 500).</b>",
       "k": "key",
       "why": "Doesn't climb: the blood isn't passing any air. Illnesses of the lung tissue would have improved clearly.",
       "sec": "invest"
      },
      {
       "t": "Colour of the blood, methaemoglobin",
       "tier": 1,
       "tat": 5,
       "a": "<b>Dark red, 0.8%.</b>",
       "k": "key",
       "why": "Chocolate-brown and stubborn at 85%: that would be methaemoglobin.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound with shaken salt water (bubbles)",
       "tier": 2,
       "tat": 30,
       "a": "<b>Many bubbles on the left, but only after the fifth beat.</b>",
       "k": "key",
       "why": "Within 3 beats: hole in the heart. After 4–8: hole in the LUNG. 'Normal' was true: it lacked the bubbles.",
       "sec": "invest"
      },
      {
       "t": "CT of the lungs",
       "tier": 2,
       "tat": 60,
       "a": "<b>Tangle of 4 cm at the lower right, feeding artery 7 mm; a small one on the left.</b>",
       "k": "key",
       "why": "From 2–3 mm feeding artery it's closed, whether it's bothering her or not.",
       "sec": "invest"
      },
      {
       "t": "Blood count, iron",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Hb 17.8; ferritin 6.</b>",
       "k": "key",
       "why": "High because of the lack of oxygen, and yet no iron. Lack of iron makes strokes more frequent here.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which blue?",
     "q": "Tongue blue, 85%, ten litres change nothing, lungs clear. How do you sort it?",
     "sec": "glance",
     "teach": "ONLY fingers, tongue pink: cold, Raynaud, shock, artery shut. TONGUE blue: 1. LUNG: oxygen helps. 2. SHORT CIRCUIT: heart (Eisenmenger) or lung vessels: oxygen does NOT help. 3. METHAEMOGLOBIN: ~85%, blood BROWN, blood gas good, dapsone…: METHYLENE BLUE 1–2 mg/kg (not with G6PD deficiency). LYING better: lung vessels at the base, liver illness.",
     "options": [
      {
       "t": "Oxygen doesn't help and it's better lying down: the blood is going past the lung: bubble ultrasound and CT",
       "ok": true,
       "why": "The socket on the floor has helped make the diagnosis.",
       "ref": "Cyanosis chapter, glance (no O2 response: shunt/MetHb), subtitle (pulmonary AVM; hyperoxia test), invest (bubble study)"
      },
      {
       "t": "Asthma spray",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The lungs are clear and she doesn't whistle."
      },
      {
       "t": "Twenty litres of oxygen",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Blood that doesn't meet it stays blue."
      },
      {
       "t": "Methylene blue straight away",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The blood isn't brown, methaemoglobin 0.8%."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family tree",
     "q": "Red dots, nosebleeds, father with a stroke. What's the name of this family illness, and what else belongs to it?",
     "sec": "ddx",
     "teach": "OSLER (HHT): 3 of 4: NOSEBLEEDS by themselves; red DOTS (lips, tongue, fingers); ORGAN: lung, brain, liver, gut; parent/child. EACH child 50%. SEARCH: bubbles ultrasound (ALL), MRI head once, iron yearly, stool > 40. NOSE: ointment, salt water, tranexamic acid; NO burning again and again. IRON always. ENDOSCOPE/tube through the nose: careful.",
     "options": [
      {
       "t": "Osler's disease: examine her brothers, sisters and children too, above all their lungs",
       "ok": true,
       "why": "A father, a stroke, an abscess: three warnings in twenty years.",
       "ref": "HHT criteria STANDARD (Curaçao; International HHT guideline 2020); Cyanosis chapter, ddx (shunt)"
      },
      {
       "t": "A clotting illness",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Clotting's normal. The vessels are too thin."
      },
      {
       "t": "Chance: many have nosebleeds",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "And clubbed fingers, dots, and a brain abscess?"
      },
      {
       "t": "Liver cirrhosis",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It also makes dots and blue lips lying/standing, but her liver's healthy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Close it?",
     "q": "'I've lived with it for 33 years. Is it necessary?' What do you say?",
     "sec": "manage",
     "teach": "UNTREATED: stroke ~1 in 4–10, brain ABSCESS ~1 in 10, bleeding into the lung; also when it doesn't bother. CLOSE by CATHETER (coils/plugs) from 2–3 mm feeding artery: 1 day, no cutting. PREGNANCY: grows, BURSTS: 1 in 100 mothers DIES: so BEFORE. AFTER: CT 6–12 months, then every 3–5 years. SURGERY only rarely. ABROAD: referral.",
     "options": [
      {
       "t": "'Yes, and before you get pregnant: through a thin tube from the groin, without a cut. Otherwise a second abscess, a stroke or bleeding threaten'",
       "ok": true,
       "why": "She'd come because of the lips. She's leaving with a plan for a child.",
       "ref": "PAVM embolisation STANDARD (HHT guideline 2020); Cyanosis chapter, manage (cause-directed treatment)"
      },
      {
       "t": "'No, only if it gets worse'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The first sign can be the stroke."
      },
      {
       "t": "'First the child, then the operation'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In pregnancy it can burst."
      },
      {
       "t": "'Home oxygen for life'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It flows past, day and night."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "The date abroad is in seven weeks. What applies from today, and partly for ever? Select all that apply.",
     "sec": "followup",
     "teach": "EVERY drip: NO AIR BUBBLE (filter): goes straight to the BRAIN. TEETH: AMOXICILLIN 2 g 1 h before every dental treatment, for life; teeth healthy. DIVING with bottles: NO. IRON tablets/infusion. BLEEDING-letting not for Hb 17.8. HEADACHE + fever, weakness: CT today. COUGHING blood: hospital. BLOOD thinner only after thinking it over. CARD.",
     "options": [
      {
       "t": "Every drip without a single air bubble, best with a filter; write it on a card",
       "ok": true,
       "why": "The sieve is missing. Every bubble arrives in the head.",
       "ref": "PAVM precautions STANDARD (HHT guideline 2020)"
      },
      {
       "t": "Amoxicillin 2 g one hour before every dental treatment",
       "ok": true,
       "why": "The abscess 'from a tooth' was no coincidence.",
       "ref": "PAVM precautions STANDARD (HHT guideline 2020; BTS 2017)"
      },
      {
       "t": "Iron, although the haemoglobin is high",
       "ok": true,
       "why": "Cells short of iron are stiff, and strokes more frequent.",
       "ref": "HHT iron care STANDARD; Cyanosis chapter, overview (polycythaemia)"
      },
      {
       "t": "Take 500 ml of blood every month because of the 17.8",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She needs the red cells, and she'd lose even more iron."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other blue people",
     "q": "In which of these four does blue mean a tablet has to be stopped at once?",
     "sec": "scenarios",
     "teach": "DAPSONE (leprosy, skin), nitrate, primaquine, numbing gel (babies!), well water: METHAEMOGLOBIN: chocolate blood, clip ~85%, blood gas NORMAL. STOP; > 20–30% or complaints: METHYLENE BLUE 1–2 mg/kg i.v. over 5 min = 60 kg: 60–120 mg; G6PD deficiency: NO: vitamin C, exchange. NEWBORN blue: heart: prostaglandin. FINGERS white-blue-red: Raynaud.",
     "options": [
      {
       "t": "Man, 29, dapsone for three weeks, grey-blue, 86% despite oxygen, blood like chocolate",
       "ok": true,
       "why": "Stop it, methylene blue, after asking about G6PD.",
       "ref": "Cyanosis chapter, glance (MetHb), subtitle (methylene blue 1–2 mg/kg), bt note (dapsone)"
      },
      {
       "t": "Girl, 19, fingers white and blue in the cold, tongue pink",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "That's Raynaud: warm gloves help."
      },
      {
       "t": "Man, 66, COPD, 86%, better with 1 litre of oxygen",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Lung. A little oxygen, goal 88–92%."
      },
      {
       "t": "Woman, 24, blue since childhood, hole in the heart",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Eisenmenger: heart centre, no tablet to blame."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lets her stand and lie.</b></li><li>Blue tongue and oxygen doesn't help: short circuit or methaemoglobin.</li><li>Better lying down, hum in the lung, nosebleeds, red dots: a leak in the lung vessels.</li><li>Close it before a pregnancy, even if it doesn't bother her.</li><li>No air bubble in any drip, antibiotic before the dentist, iron. And examine the family.</li></ul>"
  });

  add({
   "id": "the-navel-that-weeps-55m",
   "chapter": "ventral-hernia-adult",
   "chapterTitle": "Ventral hernias (umbilical, epigastric, incisional) in adults",
   "title": "The navel that weeps",
   "teaser": "His navel sticks out like a small balloon, and since this morning his shirt's been wet. Clear water, litre after litre. 'Actually it's a relief,' he says and pats the slack belly, 'the pressure's gone.' He's holding a towel in front of it. It's the towel with which he also dries his dog.",
   "specialty": "Surgery and liver",
   "hue": 74,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Doesn't Wait for the Burst",
   "diagnosis": "Burst navel hernia with belly water from liver cirrhosis",
   "patient": "Man, 55 years, 64 kg",
   "setting": "Emergency room, Samdrup Jongkhar Hospital",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "108",
    "BP": "92/56",
    "SpO2": "97%",
    "RR": "20"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "In a healthy person a small navel hernia may wait for years. In someone with belly water it's the thinnest spot of a dam. When the scab turned dark, the dam sent a message. Two weeks ago it would have been a planned operation. Now two things are running out: water, and time, because where water runs out, germs run in."
   },
   "objectives": [
    {
     "t": "Treat the burst as an emergency without stuffing it shut",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know why the water must be controlled before and after",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Sort who with a hernia may wait and who mustn't",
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
   "intro": "<p><b>Skin over the navel hernia burst after coughing; about four litres have run out.</b> <b>Belly water for a year from alcohol cirrhosis.</b> A dark scab there for two weeks.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHEN did it burst, how much, clear/cloudy/blood?; pain, vomiting, wind (gut stuck?); FEVER; confused, sleepless; black stool; URINE today; scab/thin skin since when; water tablets taken?, tapped when; ARA last; medicines: ibuprofen, enalapril; ate when; hepatitis; earlier belly infection",
       "a": "<b>For six hours; clear; no vomiting, passes wind; water tablets 'run out for a month'; ara until yesterday; urine little.</b>",
       "k": "key",
       "min": 1,
       "why": "Tablets run out, water increases, skin gets thin: the dam broke a month ago.",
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
       "t": "Look without pressing: hole, gut visible?, colour of the skin; belly: hard?, painful; clear in the head, trembling hands; pressure, refill, dry; yellow; legs; temperature; groins too",
       "a": "<b>Hole of 5 mm, clear water drips; hernia of 3 cm, soft, goes back; skin around thin as paper; clear in the head, hands tremble slightly; belly not painful.</b>",
       "k": "key",
       "min": 1,
       "why": "Soft, goes back, no gut: no strangling. The danger is infection and kidney.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Belly water: count cells, culture in blood bottles",
       "tier": 1,
       "tat": 60,
       "a": "<b>180 white cells, 40% neutrophils = 72.</b>",
       "k": "key",
       "why": "Under 250: not infected yet. Sterile gloves, sterile dressing: it should stay that way.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, sodium, potassium",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.7 (0.9 in the autumn); 127; 3.4.</b>",
       "k": "key",
       "why": "So much water gone, and nothing given: the kidney's screaming first.",
       "sec": "invest"
      },
      {
       "t": "Bilirubin, albumin, INR, platelets",
       "tier": 1,
       "tat": 60,
       "a": "<b>2.4; 2.5; 1.6; 78,000.</b>",
       "k": "key",
       "why": "Child B–C: the operation is dangerous. Not operating is more dangerous.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Belly water still 2 litres; no gut in the hernia; liver without a lump; portal vein open.</b>",
       "k": "key",
       "why": "If the portal vein were shut, the risk would be different.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first hour",
     "multi": true,
     "q": "Water's dripping, 92/56, creatinine 1.7. What do you do in the first hour? Select all that apply.",
     "sec": "scenarios",
     "teach": "STERILE: moist sterile gauze, collecting BAG (stoma bag) over it, measure amount; DON'T sew a stitch in paper-thin skin, don't stuff. VEIN. ALBUMIN 8 g per litre lost: 4 × 8 = 32 g ≈ 160 ml of 20%. ANTIBIOTIC: CEFTRIAXONE 1–2 g daily. WATER tablets STOP now (kidney). LYING. No NSAID, no gentamicin. NIL by mouth, surgeon + JDWNRH.",
     "options": [
      {
       "t": "Clean dressing with sterile gauze and a bag over it, measure how much is running out",
       "ok": true,
       "why": "The dog's towel goes into the bin.",
       "ref": "Ventral hernia chapter, scenarios (thinning skin: urgent repair), complications; wound care STANDARD"
      },
      {
       "t": "Albumin 32 g for the four litres lost",
       "ok": true,
       "why": "Salt water runs into the belly. Albumin stays in the blood.",
       "ref": "Large-volume ascites loss STANDARD (EASL: 8 g/L)"
      },
      {
       "t": "Ceftriaxone 1 g into the vein, after the water has been taken for culture",
       "ok": true,
       "why": "Through a hole of 5 mm the whole world comes in.",
       "ref": "Ruptured umbilical hernia in ascites STANDARD; EASL SBP guidance"
      },
      {
       "t": "Furosemide 80 mg, so that the water stops",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The kidney is already dry."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Operate?",
     "q": "The surgeon: 'With this liver I'd rather not touch him. A plaster on it, and wait.' What do you say?",
     "sec": "manage",
     "teach": "BURST + only dressing: MORE THAN HALF die (infection). OPERATION in an emergency: ~1 in 8 (1 in 5–16). WITHIN 24–72 H after preparation (kidney, clotting, infection). CLOSE edge to edge; MESH only when clean + water under control. WATER kept away AFTERWARDS: tap/drain, water tablets when kidney's OK, SHUNT (TIPS). WHERE: hospital with intensive care + liver team: referral TODAY.",
     "options": [
      {
       "t": "'Without an operation more than half die. Prepare today, send him to JDWNRH, close it within one to three days'",
       "ok": true,
       "why": "The risk is great. The other risk is greater.",
       "ref": "Ventral hernia chapter, subtitle (cirrhosis with ascites: rupture risk), glance, populations; figures STANDARD"
      },
      {
       "t": "'You're right, a plaster and a prayer'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The prayer yes. The plaster alone no."
      },
      {
       "t": "'Quickly a stitch here in the emergency room'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Paper-thin skin tears further, and the water comes beside it."
      },
      {
       "t": "'First stop drinking for six months, then operate'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He has got days, not six months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "After the operation, wound dry. He's confused, 37.9 °C, belly slightly painful. What do you check first?",
     "sec": "complications",
     "teach": "CONFUSED with cirrhosis: LOOK FOR THE CAUSE: BELLY WATER infected (≥ 250 neutrophils), BLEEDING, constipation, sodium, potassium, morphine/sleeping tablet, kidney. + ALCOHOL withdrawal day 2–4 (trembles, sweats, sees things): THIAMINE, LORAZEPAM small. TAP: ≥ 250 on day three of ceftriaxone = a germ it doesn't reach: PIPERACILLIN-TAZOBACTAM 4.5 g × 3 (or meropenem) + ALBUMIN 1.5 g/kg day 1 = 96 g, 1 g/kg day 3. LACTULOSE 20–30 ml until 2–3 soft stools.",
     "options": [
      {
       "t": "Tap the belly water and count the cells, lactulose, thiamine, look for bleeding and alcohol withdrawal",
       "ok": true,
       "why": "Four causes, one question each.",
       "ref": "Hepatic encephalopathy and SBP care STANDARD (EASL); Ventral hernia chapter, complications"
      },
      {
       "t": "Haloperidol, he's restless",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It covers up the reason and can start a fit."
      },
      {
       "t": "CT of the head and nothing else",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Possible later. First the belly and the bottle."
      },
      {
       "t": "No protein any more",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He needs 1.2–1.5 g per kilo, more than others."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So that it holds",
     "q": "Going home. What decides whether the seam still holds in three months?",
     "sec": "followup",
     "teach": "WATER away = seam holds: salt < 5 g; SPIRONOLACTONE 100 mg + FUROSEMIDE 40 mg when kidney + sodium allow; weigh daily; TAP before it gets tight; TABLETS never run out. ARA zero: best medicine for the liver: group, family; BACLOFEN only with a clear head and a good kidney. COUGH, constipation treated. PROTEIN, late snack. BELT. VARICES: camera; ultrasound every 6 months. TRANSPLANT talk.",
     "options": [
      {
       "t": "Control the water: tablets for three months, weigh every day, tap early, no salt, not a drop of ara",
       "ok": true,
       "why": "The seam isn't held by the thread, but by the scales.",
       "ref": "Ventral hernia chapter, glance (cirrhotic hernias need ascites control), drugs (spironolactone, furosemide)"
      },
      {
       "t": "A bigger mesh",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "If the dam is full, it'll tear beside it."
      },
      {
       "t": "Bed rest for three months",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then his muscles would go as well."
      },
      {
       "t": "A corset as tight as possible",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The skin beneath dies off."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who may wait?",
     "q": "In which of these four belly hernias do you advise an operation NOW, planned within weeks?",
     "sec": "glance",
     "teach": "WAIT: small, no complaints, navel. NOT a hernia: bulge in the MIDDLE after births, no hole: exercise. SOON: complaints; ≥ 1 cm: MESH; thin/DARK skin; cirrhosis + water under control. FIRST FIT, then: scar hernia + BMI > 35–40, smoker, HbA1c > 8%. TODAY: HARD, painful, doesn't go back, vomiting, red. PREGNANT: usually after the birth.",
     "options": [
      {
       "t": "Man, 60, cirrhosis, water now well controlled, navel hernia 2 cm with thin skin",
       "ok": true,
       "why": "Now, while the lake is low. That's how you avoid a wet shirt.",
       "ref": "Ventral hernia chapter, subtitle (control ascites and consider elective repair), glance"
      },
      {
       "t": "Woman, 31, bulge in the middle after two births, no hole felt",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Not a hernia. Physiotherapy."
      },
      {
       "t": "Man, 48, scar hernia, BMI 42, smokes, HbA1c 9.4%",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "First lose weight, stop smoking, sugar. Then mesh."
      },
      {
       "t": "Man, 70, navel hernia the size of a pea, no complaints",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "This one may simply be watched."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Doesn't wait for the burst.</b></li><li>Navel hernia with belly water: thin or dark skin is an alarm. Bring the water down and operate as planned.</li><li>Burst: sterile dressing and bag, albumin, antibiotic, operation within one to three days.</li><li>No stitch in thin skin, no water tablets with a failing kidney.</li><li>Afterwards the water decides: tablets, salt, scales, no alcohol.</li></ul>"
  });

  add({
   "id": "asthma-only-on-the-left-28f",
   "chapter": "wheeze-adult",
   "chapterTitle": "Wheeze in adults: approach",
   "title": "Asthma only on the left",
   "teaser": "Six years of 'asthma', two inhalers, never smoked. You put the stethoscope on and hear a note, a single one, always the same, like someone blowing over the neck of a bottle. On the right: silence. You move the stethoscope back and forth. Asthma can't play on one side only.",
   "specialty": "Lung",
   "hue": 164,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hears One Note",
   "diagnosis": "Carcinoid tumour in the left main airway",
   "patient": "Woman, 28 years, 54 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "82",
    "BP": "114/72",
    "SpO2": "96%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Asthma is an orchestra: many notes, both sides, today loud, tomorrow quiet. A single note that always comes from the same place is a solo: there something is sitting in the pipe. A coin, a scar, a tumour. In young people who've never smoked it's often one that grows slowly and can be cut out entirely. If anyone looks in time."
   },
   "objectives": [
    {
     "t": "Tell a solo from an orchestra",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Put together the three clues of a blocked airway",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take the sample safely, and save as much lung as possible",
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
   "intro": "<p><b>Whistles and coughs for six years; three times pneumonia, always lower left.</b> <b>A little blood when coughing last week.</b> Inhalers don't help.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ONE side?, always the same?; changes from day to day, night, cold, cats (asthma)?; PNEUMONIAS: how many, WHERE; coughs BLOOD; swallowed something once: nut, bead, tooth; weight; smoke, stove; TB contact; FLUSHING, diarrhoea (carcinoid in the blood); inhaler benefit measured?; family; pregnant?",
       "a": "<b>Always the same; never at night; pneumonia in 2022, 2024 and in June, each time lower left; never choked; no flushing; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "Three times the same address. Germs don't choose the same house three times for no reason.",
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
       "t": "Listen both sides, breathing out slowly, then FAST; one note or many?; goes when coughing (phlegm)?; dull below?; fingers clubbed; nodes; neck (noise when breathing in: windpipe!); face, belly, liver; weight",
       "a": "<b>One note on the left, stays after coughing; breath sounds weaker lower left; fingers normal; no nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "It stays after coughing: so it isn't phlegm. Something's fixed there.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lay the old X-rays side by side",
       "tier": 1,
       "tat": 10,
       "a": "<b>Three times the same shadow lower left; in between never quite clear.</b>",
       "k": "key",
       "why": "Each report alone said: 'pneumonia'. Together they say: 'Why always there?'",
       "sec": "invest"
      },
      {
       "t": "Blow test before and after salbutamol",
       "tier": 1,
       "tat": 30,
       "a": "<b>FEV1 71%, plus 3%; exhaling curve flattened.</b>",
       "k": "key",
       "why": "No improvement: no proof of asthma in six years.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest with contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>Round lump of 18 mm in the left main airway, glows brightly; lower lobe partly collapsed.</b>",
       "k": "key",
       "why": "Glows brightly: full of vessels. Careful with the forceps!",
       "sec": "invest"
      },
      {
       "t": "Look into the airway with a camera",
       "tier": 3,
       "tat": 2880,
       "a": "<b>Smooth, cherry-red, like a raspberry on a stalk.</b>",
       "k": "key",
       "why": "It bleeds easily: sample only with a rigid tube, cold salt water and a surgeon nearby.",
       "sec": "invest"
      },
      {
       "t": "Sample; scan for carcinoid (DOTATATE), abroad",
       "tier": 3,
       "tat": 14400,
       "a": "<b>Typical carcinoid, dividing slowly; no spread.</b>",
       "k": "key",
       "why": "The good-natured kind: after removal over 90 of 100 are alive after ten years.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Orchestra or solo?",
     "q": "One note, always left, stays after coughing. What do you think of?",
     "sec": "glance",
     "teach": "MANY notes, both sides, CHANGING: asthma, COPD, heart. ONE note, ONE place, ALWAYS: BLOCKED: tumour (carcinoid young, cancer smoker), FOREIGN body, scar after TB, lymph node from outside. NOISE breathing IN: throat/windpipe. SILENT chest in an attack = worst. 'ASTHMA' never proven by ≥ 12% + 200 ml: doubt it. CT + camera, even if the X-ray is normal.",
     "options": [
      {
       "t": "Something is sitting in the left airway: CT and camera",
       "ok": true,
       "why": "Asthma has never played a solo.",
       "ref": "Wheeze chapter, glance (fixed monophonic wheeze: tumour or foreign body), subtitle, scenarios"
      },
      {
       "t": "Severe asthma, a third inhaler",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The third won't help either."
      },
      {
       "t": "Prednisolone 40 mg for five days",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It helps neither, and hides things."
      },
      {
       "t": "Bronchitis, antibiotic",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "For the fourth time, in the same house."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The same place",
     "q": "Three pneumonias lower left in four years. What rule would have helped earlier?",
     "sec": "pearls",
     "teach": "PNEUMONIA in the SAME place ≥ 2 × or shadow not gone after 6–8 WEEKS: CT (tumour, foreign body, bronchiectasis, TB, malformation). DIFFERENT places: defence (HIV, antibody lack), swallowing wrong, heart. BLOOD coughed: always X-ray + TB test, > 40/smoker CT. CONTROL X-ray after pneumonia: > 50, smoker, complaints stay.",
     "options": [
      {
       "t": "Twice pneumonia in the same place, or a shadow after six to eight weeks: CT",
       "ok": true,
       "why": "The rule fits on a sticky note above the X-ray viewer.",
       "ref": "Wheeze chapter, scenarios (persistent focal wheeze, haemoptysis: CT, bronchoscopy); follow-up STANDARD (BTS)"
      },
      {
       "t": "Pneumococcal vaccine, that's enough",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Good, but it doesn't clear a pipe."
      },
      {
       "t": "A stronger antibiotic each time",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The germ was never the problem."
      },
      {
       "t": "Antibiotics every winter as prevention",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The raspberry goes on growing meanwhile."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The raspberry",
     "q": "The houseman with the thin camera wants to 'quickly pinch off a piece'. What do you say?",
     "sec": "complications",
     "teach": "CHERRY-RED, smooth, glows = VESSELS: sample can bleed badly: 50–100 ml of blood DROWN. SO: RIGID tube in theatre, anaesthetist, cold salt water, ADRENALINE 1:10,000 locally, balloon, SURGEON ready; or go straight to operation if the picture is typical. BLEEDS now: bleeding side DOWN (left!), oxygen, TRANEXAMIC ACID 1 g, block the airway. FLUSHING during it: OCTREOTIDE.",
     "options": [
      {
       "t": "'No. That's full of vessels. In theatre with a rigid tube, balloon and a surgeon, or in the centre'",
       "ok": true,
       "why": "The most beautiful things in the lung bleed most.",
       "ref": "Carcinoid biopsy STANDARD (ENETS, bronchoscopy guidance); Wheeze chapter, manage (treat cause)"
      },
      {
       "t": "'Yes, but only a tiny bit'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Even a small hole in a full vessel is an open tap."
      },
      {
       "t": "'Stick a needle through the ribs instead'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It sits in the middle by the big vessels."
      },
      {
       "t": "'No sample, start chemo'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It hardly helps in this kind, and nobody knows yet what it is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much lung?",
     "q": "Typical carcinoid, 18 mm, no spread. What should the surgeon do?",
     "sec": "manage",
     "teach": "OPERATION heals. SPARING: cut out the piece of airway + sew the ends together (SLEEVE), lung stays; lymph nodes too. NOT a whole lung if avoidable. LASER only for those who can't be operated or to open up beforehand. LOBE behind it ruined: take it out with it. ATYPICAL/nodes: longer follow-up. NO chemo/radiation as a rule. BEFORE: blow test, physiotherapy.",
     "options": [
      {
       "t": "Cut out the piece of airway with the tumour and sew the ends together, so that the lung stays",
       "ok": true,
       "why": "Two centimetres of pipe instead of half the breath.",
       "ref": "Lung-sparing resection STANDARD (ENETS/ESMO carcinoid guideline); Wheeze chapter, manage"
      },
      {
       "t": "Take out the whole left lung to be safe",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's 28 and wants to climb to Taktsang."
      },
      {
       "t": "Only burn it away with the laser",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The root often lies below the surface."
      },
      {
       "t": "Watch it, it grows slowly",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Slowly it closes the lung, and it can spread."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And the others who whistle",
     "multi": true,
     "q": "Four adults whistling tonight. Which decisions are right? Select all that apply.",
     "sec": "ddx",
     "teach": "OLD + can't lie + crackles + legs: HEART 'asthma': sit up, FUROSEMIDE 40–80 mg i.v., nitrate, mask. HIVES + pressure low after food/injection: ADRENALINE 0.5 mg in the THIGH. NEW beta-blocker (eye drops too!)/aspirin. YOUNG, noise when breathing IN, throat tight, oxygen good: vocal cords. PEAK flow < 33%, silent, tired: LIFE-threatening: magnesium 2 g, intensive care.",
     "options": [
      {
       "t": "Man, 74, whistles, sits upright, crackles below, legs swollen: furosemide and oxygen, heart",
       "ok": true,
       "why": "Whistling with wet lungs.",
       "ref": "Wheeze chapter, scenarios (wheeze, crackles, orthopnoea: cardiac asthma)"
      },
      {
       "t": "Woman, 35, whistles and has hives ten minutes after peanuts, 84/50: adrenaline 0.5 mg into the thigh",
       "ok": true,
       "why": "Not the spray first. The syringe.",
       "ref": "Wheeze chapter, scenarios (wheeze + urticaria: IM adrenaline); dose STANDARD"
      },
      {
       "t": "Man, 58, whistles since new eye drops with timolol: stop them",
       "ok": true,
       "why": "A drop in the eye, an attack in the lung.",
       "ref": "Wheeze chapter, subtitle (drug-induced: beta-blockers)"
      },
      {
       "t": "Woman, 22, asthma, whistled loudly, now silent and sleepy: 'It's getting better'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Silent and sleepy is the last stage before the end."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hears one note.</b></li><li>Asthma plays many notes on both sides and changes. One note in one place: something's in the pipe.</li><li>Pneumonia twice in the same place: CT.</li><li>Smooth, cherry-red, glowing: carcinoid. It bleeds, so no quick sample.</li><li>The operation heals and can spare the lung. And: silent in an attack is worse than loud.</li></ul>"
  });
})();
