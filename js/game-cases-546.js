/* Clinical Quest cases, set 546 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the cause behind the repeated attack.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-stones-above-52f",
   "chapter": "recurrent-pyogenic-cholangitis",
   "chapterTitle": "Recurrent pyogenic cholangitis (oriental cholangiohepatitis, hepatolithiasis)",
   "title": "The stones above",
   "teaser": "'But my gall bladder's been out for five years!' For the fourth time yellow, shivering, pain under the right ribs. Each time antibiotics, each time better, each time home. The surgeon took away the bag. The gravel lies further up, in the branches of the liver itself.",
   "specialty": "Surgery / Gastroenterology",
   "hue": 56,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Further Up",
   "diagnosis": "Stones inside the liver with repeated bile infections (recurrent pyogenic cholangitis)",
   "patient": "Woman, 52 years, 45 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "39.6 °C",
    "BP": "86/50",
    "Pulse": "126",
    "RR": "26",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pus under pressure pushes germs into the blood with each heartbeat. Without a drain no antibiotic's strong enough. And if the gravel stays, in the end cancer grows on it."
   },
   "objectives": [
    {
     "t": "Treat blood poisoning: fluid, antibiotic, drain",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look into the liver, not just the duct",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Clear everything, and keep looking",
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
   "intro": "<p><b>Fever with shivers, yellow, pain upper right since yesterday.</b> <b>Fourth attack in three years.</b> <b>Gallbladder out five years ago.</b> Today she's <b>confused</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How many attacks, how long apart; operation: what was found; stool pale, urine dark; weight; raw freshwater fish (liver fluke), worms, where from; pain between attacks; antibiotic in the last months; allergy; confusion since when; urine amount; family",
       "a": "<b>Four attacks; grew up in Assam, ate half-raw river fish; −6 kg in a year; last urine at midnight.</b>",
       "k": "key",
       "min": 1,
       "why": "Weight loss between attacks: think of cancer in the bile duct too.",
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
       "t": "Awake; skin warm/cold, refill; yellow; belly: tender, hard?; liver, lump; scars; lungs; urine",
       "a": "<b>Confused; refill 4 s; yellow; tender upper right, soft; left liver lobe can't be felt.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever + yellow + pain + low pressure + confused: five signs, highest danger.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures × 2, lactate, count, clotting",
       "tier": 1,
       "tat": 10,
       "a": "<b>Taken; 4.8; 21; platelets 88; INR 1.7.</b>",
       "k": "key",
       "why": "Before the antibiotic, without delaying it.",
       "sec": "invest"
      },
      {
       "t": "Bilirubin, ALP, ALT, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>7.9; 620; 140; 1.9.</b>",
       "k": "key",
       "why": "The kidney's already suffering along.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound at the bedside",
       "tier": 1,
       "tat": 15,
       "a": "<b>Ducts wide, stones in the left branches, duct 14 mm.</b>",
       "k": "key",
       "why": "Wide = pressure = has to be drained, today.",
       "sec": "invest"
      },
      {
       "t": "CT/MRI of the bile ducts (MRCP) when stable",
       "tier": 2,
       "tat": 40,
       "a": "<b>Left lobe shrunken and full of stones, one narrowing, no mass.</b>",
       "k": "key",
       "why": "The map for everything that comes after.",
       "sec": "invest"
      },
      {
       "t": "CA 19-9 after the attack, stool for fluke eggs",
       "tier": 2,
       "tat": 20,
       "a": "<b>28; eggs seen.</b>",
       "k": "key",
       "why": "During the attack CA 19-9 is always high and says nothing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "This hour",
     "q": "86/50, confused, 39.6 °C. What runs within the first hour?",
     "sec": "manage",
     "teach": "SEPSIS: 30 mL/kg = 1,350 mL crystalloid within 3 h (first 500 quickly), cultures, CEFTRIAXONE 2 g + METRONIDAZOLE 500 mg (shock/hospital germs: piperacillin-tazobactam 4.5 g ± amikacin once); noradrenaline if MAP < 65 (peripheral ok); vitamin K 10 mg; urine hourly; surgeon/endoscopist called NOW.",
     "options": [
      {
       "t": "Blood cultures, broad antibiotic, 500 mL quickly and then more up to about 1,350 mL, noradrenaline if pressure stays low, and call the endoscopist",
       "ok": true,
       "why": "The four things run at the same time, not one after another.",
       "ref": "Recurrent pyogenic cholangitis chapter, manage, drugs, scenarios; amounts STANDARD"
      },
      {
       "t": "First CT, then we'll see",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The scanner's the wrong place to die."
      },
      {
       "t": "Paracetamol and wait for the cultures",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The cultures come in two days."
      },
      {
       "t": "Furosemide, because she passes no urine",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "She has too little, not too much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drain",
     "q": "After an hour of fluids and noradrenaline she's hardly better. What's missing?",
     "sec": "scenarios",
     "teach": "DRAIN URGENTLY (shock/confused: at once, within hours; moderate: < 24 h): ERCP: just a stent, no big clearing; left branches not reached/no ERCP: needle through the skin (PTBD) into the wide left duct; else operation with T-tube. INR: vitamin K, plasma. No ERCP here: transfer WITH antibiotics running.",
     "options": [
      {
       "t": "The drain. Bile must get out now, by endoscope or by needle through the skin",
       "ok": true,
       "why": "Dark pus runs, and by evening noradrenaline's halved.",
       "ref": "Recurrent pyogenic cholangitis chapter, glance, manage and scenarios (urgent drainage); timing STANDARD"
      },
      {
       "t": "Another antibiotic",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "No drug gets into a duct under pressure."
      },
      {
       "t": "Wait until the fever's gone",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It only goes when the pus does."
      },
      {
       "t": "Remove the liver lobe tonight",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In septic shock she'd not survive it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why always again",
     "q": "Why has she fallen ill four times although the gallbladder's gone?",
     "sec": "pearls",
     "teach": "Stones form IN the liver ducts (bacteria, flukes/worms, narrowings), brown, soft; left lobe more often. Gallbladder out = not the source. After each attack: MRCP map. Others: stone left in the duct, PSC, narrowing after the operation, cancer.",
     "options": [
      {
       "t": "The stones grow inside the liver itself. The gallbladder was never the source",
       "ok": true,
       "why": "Nobody had drawn the map.",
       "ref": "Recurrent pyogenic cholangitis chapter, glance and pearls (cholecystectomy only); stone type STANDARD"
      },
      {
       "t": "A piece of the gallbladder's grown again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A removed gallbladder doesn't grow again."
      },
      {
       "t": "She eats too much fat",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It isn't what she eats now that lies in her liver."
      },
      {
       "t": "Bad luck",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Four times isn't bad luck, it's a cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clearing",
     "q": "Three weeks later she's well. Left lobe: shrunken, full of stones, one narrowing. What do you advise?",
     "sec": "scenarios",
     "teach": "LEFT LATERAL RESECTION: shrunken lobe + stones + narrowing: removes stones, narrowing AND the place of cancer. Others: scope through the skin (PTCS), widen, repeat until EVERYTHING's clear. Tissue from narrowings. Both sides + liver failing: transplant. Nutrition first, 45 kg.",
     "options": [
      {
       "t": "Remove the shrunken left piece of the liver, once she's eaten herself strong again",
       "ok": true,
       "why": "It's no longer working, only making pus, and one day cancer.",
       "ref": "Recurrent pyogenic cholangitis chapter, glance, scenarios and pearls (complete clearance); preparation STANDARD"
      },
      {
       "t": "Antibiotic for each new attack",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The fifth could be the last."
      },
      {
       "t": "Ursodeoxycholic acid, it'll dissolve them",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It doesn't dissolve these brown stones."
      },
      {
       "t": "Nothing, she's well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "So she was the last three times."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "What belongs to the years after? Select all.",
     "sec": "glance",
     "teach": "PRAZIQUANTEL: Clonorchis/Opisthorchis 25 mg/kg × 3 a day for 2 days (WHO 2–3) = 1,125 → 1,200 mg × 3; family too. Fish COOKED. CANCER: ultrasound/MRI + CA 19-9 every 6–12 months for life; weight loss, itch, yellow without pain: at once. CARD: 'fever + yellow = drain'. Remaining stones: next session.",
     "options": [
      {
       "t": "Praziquantel against the liver fluke, for all who ate along, and only cook fish through",
       "ok": true,
       "why": "The eggs in her stool tell where it all began.",
       "ref": "Recurrent pyogenic cholangitis chapter, drugs; dose and family treatment STANDARD"
      },
      {
       "t": "Ultrasound every six to twelve months, for life: bile duct cancer",
       "ok": true,
       "why": "A cleaned duct still remembers.",
       "ref": "Recurrent pyogenic cholangitis chapter, glance and pearls (surveillance); interval STANDARD"
      },
      {
       "t": "A card: 'Fever and yellow: at once, needs a drain'",
       "ok": true,
       "why": "At the fifth attack nobody's to begin from zero.",
       "ref": "Recurrent pyogenic cholangitis chapter, scenarios; card STANDARD"
      },
      {
       "t": "Ciprofloxacin for life for everyone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It breeds germs that nothing kills any more."
      },
      {
       "t": "Never travel again",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "With her card she can go anywhere."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Yellow, fever, pain + low pressure + confused: antibiotic AND drain, tonight.</b></li><li>Attacks after the gallbladder's gone: look for stones in the liver, often on the left.</li><li>Clear completely. A shrunken lobe full of stones: remove it.</li><li>Praziquantel for flukes, watch for bile duct cancer for life.</li></ul>"
  });

  add({
   "id": "white-fingers-in-the-forest-38m",
   "chapter": "hand-arm-vibration-syndrome",
   "chapterTitle": "Hand-arm vibration syndrome (vibration white finger)",
   "title": "White fingers in the forest",
   "teaser": "On cold mornings three of his fingers turn white like candles, then blue, then they burn. 'Raynaud's,' it said, 'harmless, wear gloves.' Nobody asked what he holds in his hands all day: a chainsaw, old, without rubber, six hours long.",
   "specialty": "Occupational medicine",
   "hue": 108,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What Do Your Hands Hold?",
   "diagnosis": "Hand–arm vibration syndrome from a chainsaw",
   "patient": "Man, 38 years, 61 kg",
   "setting": "District hospital",
   "vitals": {
    "BP": "124/78",
    "Pulse": "72",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "White passes when the saw is silent. Numb stays, for ever. He's just crossing the border between the two, and he has three children and only this one job."
   },
   "objectives": [
    {
     "t": "Ask about work",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure how far it's gone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Change the saw, not just the glove",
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
   "intro": "<p><b>White fingers in the cold for two winters, now numb between attacks too.</b> <b>He drops nails and can't do up buttons.</b> <b>Forestry worker for eleven years.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which fingers, how far, white–blue–red, how long; both hands?; numb: during/also between; night (carpal tunnel); buttons, coins; TOOL: which, how many hours, how old, serviced, rubber handles; since when; other workers?; smoking; propranolol, migraine drugs; joints, skin, mouth, swallowing (scleroderma); neck; diabetes; hearing!; fingertips sore",
       "a": "<b>Three left, two right fingers, middle joints; numb also at noon; 6 h a day, saw 14 years old; two colleagues likewise; 15 cigarettes.</b>",
       "k": "key",
       "min": 1,
       "why": "'Two colleagues likewise': the diagnosis stands in the forest.",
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
       "t": "Fingers: colour, warm, sores, thick skin; nail fold (magnifying glass); pulses, Allen; touch/two points; thumb strength; Tinel/Phalen; pick up coins with eyes shut; neck; joints; hearing",
       "a": "<b>Skin soft, nail fold normal, pulses good; can't tell a coin from a button; grip weak; Phalen negative; hears badly.</b>",
       "k": "key",
       "min": 1,
       "why": "The coin test costs a coin.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ANA, ESR, glucose, TSH, blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative; 8; 92; normal; normal.</b>",
       "k": "key",
       "why": "First exclude scleroderma, diabetes and thyroid.",
       "sec": "invest"
      },
      {
       "t": "Nerve conduction",
       "tier": 2,
       "tat": 30,
       "a": "<b>Slowed in the fingers, tunnel free.</b>",
       "k": "key",
       "why": "Carpal tunnel goes along with it often, and can be operated on.",
       "sec": "invest"
      },
      {
       "t": "Vibration of the saw (table/meter)",
       "tier": 1,
       "tat": 10,
       "a": "<b>About 8 m/s², 6 hours: day value 6.9.</b>",
       "k": "key",
       "why": "8 × √(6/8) = 6.9. Limit 5, act from 2.5.",
       "sec": "invest"
      },
      {
       "t": "Hearing test",
       "tier": 2,
       "tat": 20,
       "a": "<b>Loss at 4,000 Hz.</b>",
       "k": "key",
       "why": "Whatever shakes the hands shouts into the ear.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Harmless or not",
     "q": "What speaks against 'harmless Raynaud's'?",
     "sec": "ddx",
     "teach": "PRIMARY: young woman, all fingers alike, since teens, no numbness between. HAVS: tool, years, asymmetric, NUMB, clumsy. SCLERODERMA: thick skin, sores, ANA, nail fold. One finger/one side: artery. Drugs: beta-blocker, ergot.",
     "options": [
      {
       "t": "He began at 36, a few fingers only, numb in between too, and he saws for six hours a day",
       "ok": true,
       "why": "Four hints, and all lead into the forest.",
       "ref": "Hand–arm vibration chapter, glance, ddx and pearls; features of primary Raynaud STANDARD"
      },
      {
       "t": "That it's cold in winter",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It's cold for all, but few go white."
      },
      {
       "t": "That he's a man",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Men may have the harmless one as well."
      },
      {
       "t": "That both hands are affected",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "That occurs in each form."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How far",
     "q": "White up to the middle joints of several fingers, numb between attacks, can't tell coin from button. What does that mean?",
     "sec": "glance",
     "teach": "STOCKHOLM: VASCULAR 1 tips, 2 up to middle, 3 whole/most fingers, 4 sores. NERVE SN1 numb at times, SN2 reduced feeling, SN3 can't tell shapes/clumsy. V can improve in 1–2+ years without vibration (non-smoker). SN2–3: hardly: so STOP before that.",
     "options": [
      {
       "t": "The nerves are damaged too, and that hardly comes back. Every further month of sawing costs more",
       "ok": true,
       "why": "White is a warning. Numb is the bill.",
       "ref": "Hand–arm vibration chapter, glance, pearls (sensory staging); stage meanings STANDARD"
      },
      {
       "t": "First stage, come when there are sores",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "With sores the finger's at stake."
      },
      {
       "t": "It'll go by itself in summer",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "White, perhaps. Numb, no."
      },
      {
       "t": "Fingers must be amputated soon",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "No, but the saw must be amputated."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The saw",
     "q": "Day value 6.9, limit 5. What changes?",
     "sec": "scenarios",
     "teach": "ORDER: 1 other work/machine; 2 new saw with rubber handles (2–4 m/s²), serviced, sharp chain; 3 TIME: at 8: max ~3 h to limit, ~45 min to action value; swap every 20–30 min; 4 warm, dry, breaks. Gloves protect from cold, hardly from vibration. SN3: away from vibration entirely. Employer + labour office; colleagues.",
     "options": [
      {
       "t": "For him: no more vibrating tool, other work in the same firm. For all: new saws with damped handles and short turns",
       "ok": true,
       "why": "The foreman gets a letter with the sum in it.",
       "ref": "Hand–arm vibration chapter, glance, scenarios (redeploy) and pearls (engineering); hours and saw values STANDARD"
      },
      {
       "t": "Thicker gloves",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "They warm. The shaking goes straight through."
      },
      {
       "t": "Hold it more firmly",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The firmer, the more goes into the fingers."
      },
      {
       "t": "Dismiss him",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He's ill from his work, not unfit for work."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "What helps his fingers now, besides that?",
     "sec": "manage",
     "teach": "STOP SMOKING; warm whole body, gloves before going out; NIFEDIPINE slow-release 30 mg (from 10–20 mg × 2) in winter if bad; (amlodipine 5 mg). Headache, ankles. No propranolol, no ergot. Sores: urgent. Carpal tunnel: operate. Pain: physiotherapy.",
     "options": [
      {
       "t": "Stop smoking, keep his whole body warm, and nifedipine slow-release in the cold months",
       "ok": true,
       "why": "Each cigarette makes one finger white from the inside.",
       "ref": "Hand–arm vibration chapter, glance, manage and drugs; dose STANDARD"
      },
      {
       "t": "Propranolol",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It closes the finger arteries still further."
      },
      {
       "t": "Put his fingers in hot water at each attack",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Numb fingers don't feel when they scald."
      },
      {
       "t": "Prednisolone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "There's no inflammation here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More than one hand",
     "multi": true,
     "q": "What do you do beyond him? Select all.",
     "sec": "populations",
     "teach": "NOTIFY as occupational disease: compensation/insurance. The two colleagues: examine. YEARLY check for all with tools: questionnaire; new ones: at start + 6–12 months. Hearing protection. Others: drill, grinder, road breaker, stone polisher, motorbike. File: tool + hours. Training for a new job.",
     "options": [
      {
       "t": "Have the two colleagues come, and everyone who saws once a year",
       "ok": true,
       "why": "Whoever's only white today can still turn back.",
       "ref": "Hand–arm vibration chapter, populations (surveillance from the start); interval STANDARD"
      },
      {
       "t": "Report it as an occupational disease, so he's compensated",
       "ok": true,
       "why": "He's earned it with his fingers.",
       "ref": "Hand–arm vibration chapter, pearls (occupational history); reporting STANDARD"
      },
      {
       "t": "Hearing protection for all",
       "ok": true,
       "why": "The fourth victim of the old saw is the ear.",
       "ref": "Hand–arm vibration chapter, manage (exposure control); hearing STANDARD"
      },
      {
       "t": "Say nothing, so that nobody loses their job",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then everybody loses their fingers."
      },
      {
       "t": "Close the forest",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "New saws are cheaper, and people need work."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>White fingers: always ask 'What do your hands hold all day?'</b></li><li>White can go back. Numb hardly: stop the vibration before that.</li><li>Day value = vibration × √(hours/8). Act from 2.5, limit 5 m/s².</li><li>New saw, short turns, no smoking, warmth. Gloves alone don't protect.</li></ul>"
  });

  add({
   "id": "the-boy-in-the-dark-corner-9m",
   "chapter": "allergic-conjunctivitis",
   "chapterTitle": "Allergic conjunctivitis (seasonal, perennial, vernal and atopic keratoconjunctivitis)",
   "title": "The boy in the dark corner",
   "teaser": "Every spring the same red eyes, every spring the same drops from the shop: 'They always help.' This year he sits in the darkest corner of the classroom with a cap pulled down. Lift his upper lid: it's paved like an old street. And the drops that always help have been at work for three years.",
   "specialty": "Eye medicine / Child health",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Turn the Lid",
   "diagnosis": "Vernal keratoconjunctivitis with a corneal ulcer and steroid drops from the shop",
   "patient": "Boy, 9 years, 25 kg",
   "setting": "Regional hospital eye clinic",
   "vitals": {
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Two thieves at once are at his eyesight: the paving stones that scrape the cornea open, and the blue bottle, that quietly raises the pressure in his eye. Neither hurts loudly."
   },
   "objectives": [
    {
     "t": "Tell this allergy from the harmless one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read what's on the bottle",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the cornea and measure the pressure",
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
   "intro": "<p><b>Itching, red eyes each spring for four years.</b> For two weeks <b>light hurts, stringy slime, sees worse</b>. Drops from the shop <b>on and off for three years</b>: 'the blue bottle'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Itch (chief sign!) or pain?; light, vision since when; slime: strings/pus; seasons; one/both; asthma, eczema, hay fever, dust, animals; RUBS?; BRING THE BOTTLE: name, how often, since when; contact lens; herpes on lip/eye; school: sees the board?; family; injury",
       "a": "<b>Itch for years, pain for two weeks; strings; rubs all day long; asthma; the bottle: dexamethasone 0.1%.</b>",
       "k": "key",
       "min": 1,
       "why": "The bottle's the most important guest at this visit.",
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
       "t": "VISION each eye; lids: TURN the upper one; cornea with fluorescein + blue light; edge of the cornea: jelly, white dots; pupils, red reflex (cataract); pressure; nerve; lungs, skin",
       "a": "<b>R 6/24, L 6/9; under the lid cobblestones; oval ulcer above on the right cornea; white dots on the edge; red reflex clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Oval, at the top, clean: where the stones rub. A shield ulcer.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Eye pressure",
       "tier": 1,
       "tat": 10,
       "a": "<b>R 32, L 29 mmHg (normal up to 21).</b>",
       "k": "key",
       "why": "Three years of the blue bottle. He feels nothing of it.",
       "sec": "invest"
      },
      {
       "t": "Scrape of the ulcer when there's pus/white infiltrate",
       "tier": 2,
       "tat": 20,
       "a": "<b>Clean, no infiltrate.</b>",
       "k": "key",
       "why": "White and soft would mean germs: other treatment.",
       "sec": "invest"
      },
      {
       "t": "Optic nerve, cup",
       "tier": 1,
       "tat": 10,
       "a": "<b>0.5 right, 0.4 left, still healthy edge.</b>",
       "k": "key",
       "why": "He's come just in time to save it.",
       "sec": "invest"
      },
      {
       "t": "Allergy tests",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed now.</b>",
       "k": "key",
       "why": "They'd change nothing today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not the harmless one",
     "q": "What shows you that this isn't ordinary hay fever of the eyes?",
     "sec": "glance",
     "teach": "VKC: boy 5–15, warm season, ROPY slime, COBBLESTONES under the upper lid, white dots at the edge, light hurts. RED FLAGS: vision ↓, pain, light, cornea: eye doctor the same/next day. Ordinary: itch + watering, sees well.",
     "options": [
      {
       "t": "Light hurts, he sees worse, and there are cobblestones under the lid. The cornea's in danger",
       "ok": true,
       "why": "Whoever doesn't turn the lid sees only 'red eyes'.",
       "ref": "Allergic conjunctivitis chapter, glance, presentation, scenarios; features STANDARD"
      },
      {
       "t": "That both eyes itch",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They do that in hay fever too."
      },
      {
       "t": "That it's spring",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Both kinds of allergy come in spring."
      },
      {
       "t": "His age alone",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Nine-year-olds mostly have the harmless one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The blue bottle",
     "q": "Dexamethasone 0.1% from the shop, on and off for three years. Pressure 32. What now?",
     "sec": "pearls",
     "teach": "STEROID DROPS unsupervised: glaucoma (silent!), cataract, herpes/fungus. Don't just stop with a severe flare: EYE DOCTOR takes over: weaker/surface steroid (loteprednol/fluorometholone) short, pressure drops (timolol: NOT with asthma! → dorzolamide/ brinzolamide). Calcineurin drops replace steroid.",
     "options": [
      {
       "t": "Take the bottle away, lower the pressure (no timolol, he has asthma), and the eye doctor decides today whether and which steroid",
       "ok": true,
       "why": "The help of three years had its price.",
       "ref": "Allergic conjunctivitis chapter, glance, scenarios (IOP, cataract) and pearls; drops with asthma STANDARD"
      },
      {
       "t": "Carry on, it helps after all",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Until one day he sees through a tube."
      },
      {
       "t": "Timolol drops at once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "They could close his bronchi."
      },
      {
       "t": "A stronger one: prednisolone every hour, at home",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The pressure would keep climbing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The ulcer",
     "q": "Oval, clean ulcer at the top of the cornea. How's it treated?",
     "sec": "scenarios",
     "teach": "TODAY eye doctor: antibiotic drops (chloramphenicol/moxifloxacin) as protection, lubricants without preservative, treat the STONES: supervised steroid, ciclosporin 0.05–0.1%/tacrolimus 0.03% ointment; plaque: scrape off; contact lens as a plaster. Recheck 1–3 days. White, soft, pus: germ. Never anaesthetic drops home.",
     "options": [
      {
       "t": "The eye doctor sees him today: protective antibiotic, tears without preservative, calm the paving, check in a few days",
       "ok": true,
       "why": "If the stones are smoothed, the wound closes.",
       "ref": "Allergic conjunctivitis chapter, glance, scenarios (urgent), populations (shield ulcer); regimen STANDARD"
      },
      {
       "t": "Bandage and come back in a month",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Under the bandage it might go through."
      },
      {
       "t": "Numbing drops for home",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "They stop healing, and the cornea melts."
      },
      {
       "t": "Antibiotic drops alone for weeks",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "No germ is making the paving."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The daily drops",
     "q": "What's the basis for him for every spring?",
     "sec": "manage",
     "teach": "BASIS from FEBRUARY (before the season): OLOPATADINE 0.1% × 2 or KETOTIFEN 0.025% × 2; or cromoglicate 2% × 4 (needs weeks). Cold compresses, tears from the fridge, cap, sunglasses, wash hands/hair in the evening. Itch at night: cetirizine 5 mg × 2 (6–11 y: 5–10 mg/day). Nose: spray. Asthma treated.",
     "options": [
      {
       "t": "Olopatadine or ketotifen drops twice daily, begun before the season, plus cold compresses, sunglasses and a cap",
       "ok": true,
       "why": "These drops may stay for years.",
       "ref": "Allergic conjunctivitis chapter, glance, manage and drugs; timing and strengths STANDARD"
      },
      {
       "t": "Redness removers from the shop",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "They make white for an hour, and redder afterwards."
      },
      {
       "t": "Rinse the eyes with tea or urine",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In a wound on the cornea that's an infection."
      },
      {
       "t": "Stay indoors every spring",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He's nine. Sunglasses are enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not rubbing",
     "multi": true,
     "q": "What else is important for his eyes and his life? Select all.",
     "sec": "pearls",
     "teach": "RUBBING → KERATOCONUS (cornea bulges): cold instead of fist; vision/refraction yearly, corneal map. SCHOOL: front, cap allowed, notes; not contagious! PRESSURE 1, 4 weeks, then 3-monthly. Mostly over by puberty–20. Tell the SHOP + health office: steroid drops without a doctor. Mother: every drop bottle to be shown.",
     "options": [
      {
       "t": "No rubbing: a cold cloth instead. Rubbing bends the cornea for good",
       "ok": true,
       "why": "The fist does more harm than the pollen.",
       "ref": "Allergic conjunctivitis chapter, pearls (keratoconus); cold cloth STANDARD"
      },
      {
       "t": "Check pressure and vision again and again, even when he feels well",
       "ok": true,
       "why": "High pressure doesn't itch.",
       "ref": "Allergic conjunctivitis chapter, scenarios, populations; schedule STANDARD"
      },
      {
       "t": "Tell the school: not contagious, seat in front, cap allowed",
       "ok": true,
       "why": "He comes out of his dark corner.",
       "ref": "Allergic conjunctivitis chapter, presentation; school note STANDARD"
      },
      {
       "t": "Keep a steroid bottle at home for emergencies",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The next three years would begin that way."
      },
      {
       "t": "Operate on the stones at every flare",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They mostly go with drops, and with the years."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Boy, spring, itch, strings, light hurts: turn the upper lid. Cobblestones and an ulcer: eye doctor today.</b></li><li>Read every bottle. Steroid drops from the shop: measure the pressure.</li><li>No timolol with asthma.</li><li>Olopatadine or ketotifen before the season. No rubbing.</li></ul>"
  });

  add({
   "id": "one-drop-on-the-shirt-53m",
   "chapter": "nipple-discharge",
   "chapterTitle": "Nipple discharge: approach",
   "title": "One drop on the shirt",
   "teaser": "He's been embarrassed for two months. A brown spot, always on the left, always in the same place on his undershirt. 'Men don't have that,' he says, and laughs. You don't laugh. In a man there's no harmless drop.",
   "specialty": "Surgery / Breast clinic",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Harmless Drop",
   "diagnosis": "Breast cancer in a man, found by bloody nipple discharge",
   "patient": "Man, 53 years, 66 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "130/80",
    "Pulse": "76",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Men come a year too late on average, out of shame, and because doctors don't think of it. It's the same disease as in women. And what's in his family may also concern his daughters."
   },
   "objectives": [
    {
     "t": "Separate the drops that are harmless from the others",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Examine and take tissue without detours",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Think of the daughters",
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
   "intro": "<p><b>Bloody spot from the left nipple for two months, by itself.</b> No pain. <b>He says it only because his wife's sitting beside him.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "By itself or only when squeezed; one/both; one opening/several; colour: blood, clear, milk, green; since when; lump, nipple drawn in, crust (Paget); weight, bones, breath; FAMILY: breast, ovary, prostate, pancreas; drugs: spironolactone, risperidone, cimetidine, finasteride; alcohol, liver, testicles, Klinefelter, radiation",
       "a": "<b>By itself, one side, bloody; mother and an aunt had breast cancer, aunt at 41; no drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "Aunt at 41 and now a man: that calls for a gene test.",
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
       "t": "Both breasts sitting + lying: lump under the nipple, skin, crust; WHERE on pressing does the drop come (clock); armpits, collarbone; liver, spine; testicles",
       "a": "<b>Hard 1.8 cm lump off-centre behind the left nipple; drop at 3 o'clock; one hard node in the left armpit.</b>",
       "k": "key",
       "min": 1,
       "why": "Fatty/glandular male breast: centred, rubbery, tender. This one's hard and off-centre.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Mammography BOTH + ultrasound with armpit",
       "tier": 1,
       "tat": 30,
       "a": "<b>1.8 cm, spiky edge; node thickened.</b>",
       "k": "key",
       "why": "Works in men too. Ultrasound shows the way for the needle.",
       "sec": "invest"
      },
      {
       "t": "CORE needle from lump and node",
       "tier": 1,
       "tat": 20,
       "a": "<b>Invasive ductal cancer, ER/PR positive, HER2 negative; node positive.</b>",
       "k": "key",
       "why": "Core, not only thin needle: the hormones decide on the treatment.",
       "sec": "invest"
      },
      {
       "t": "Smear of the drop",
       "tier": 3,
       "tat": 10,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Negative doesn't exclude anything. It only gives false calm.",
       "sec": "invest"
      },
      {
       "t": "CT chest/abdomen + bone scan",
       "tier": 2,
       "tat": 40,
       "a": "<b>No spread.</b>",
       "k": "key",
       "why": "Because the node's positive.",
       "sec": "invest"
      },
      {
       "t": "Gene test BRCA1/2",
       "tier": 2,
       "tat": 20,
       "a": "<b>BRCA2 changed.</b>",
       "k": "key",
       "why": "Every man with breast cancer gets offered it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drop",
     "q": "Which discharge must be looked into, which not?",
     "sec": "glance",
     "teach": "DANGER: by ITSELF, ONE side, ONE opening, BLOODY/clear, lump, > 40–50 years, ANY in a man. HARMLESS: only when squeezed, both sides, several openings, green/milky. MILK both sides: pregnancy, prolactin, TSH, drugs (risperidone, metoclopramide).",
     "options": [
      {
       "t": "By itself, one side, one opening, bloody or clear: always look into it. And every drop in a man",
       "ok": true,
       "why": "He fulfils all of them at once.",
       "ref": "Nipple discharge chapter, glance, populations and pearls"
      },
      {
       "t": "Only if it hurts",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Cancer mostly doesn't hurt."
      },
      {
       "t": "Only in women",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's how the year of delay comes about."
      },
      {
       "t": "Green drops from both sides on squeezing",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Those are the harmless ones. Stop squeezing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next step",
     "q": "Lump, bloody drop, node. What's the next step?",
     "sec": "manage",
     "teach": "TRIPLE: feel + picture + CORE. Within 2 weeks. No 'antibiotic first', no 'cut it out first'. All three must match. If woman, all normal, still bloody: remove the duct (microdochectomy): mostly PAPILLOMA (benign).",
     "options": [
      {
       "t": "Mammography and ultrasound, and a core needle at the same visit",
       "ok": true,
       "why": "Three legs for a diagnosis that stands.",
       "ref": "Nipple discharge chapter, manage (triple assessment), scenarios; timing STANDARD"
      },
      {
       "t": "Antibiotic for two weeks",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Nothing's red, nothing's hot."
      },
      {
       "t": "Smear of the drop, and if clean, calm him",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A clean smear has reassured many wrongly."
      },
      {
       "t": "Cut the lump out this afternoon",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Without a plan it's mostly cut twice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "1.8 cm, one node positive, hormone positive, HER2 negative. What's the plan in outline?",
     "sec": "ddx",
     "teach": "Like in women: MASTECTOMY (little breast) + armpit; radiation if nodes +; chemo by risk; then TAMOXIFEN 20 mg × 5–10 years: the drug of choice in MEN (aromatase inhibitor alone doesn't work: testis). Clots, hot flushes, libido: ask! BRCA2: PARP inhibitor by risk. Tumour board. 5 years: as good as in women at the same stage.",
     "options": [
      {
       "t": "Operation of breast and armpit, radiation and chemotherapy as the board decides, then tamoxifen 20 mg for at least five years",
       "ok": true,
       "why": "The same cancer deserves the same treatment.",
       "ref": "Nipple discharge chapter, ddx (cancer); male breast cancer treatment STANDARD"
      },
      {
       "t": "Anastrozole alone, it's more modern",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In men the testicles run right past it."
      },
      {
       "t": "Testosterone, for his manliness",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It turns into oestrogen, and feeds the tumour."
      },
      {
       "t": "Operation only, and done",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without tamoxifen it comes back more often."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The daughters",
     "q": "BRCA2 altered. He has two daughters, 24 and 27, and a son. What do you say?",
     "sec": "populations",
     "teach": "Each child 50%, daughters AND sons. Offer genetic counselling + test (adult, voluntary). BRCA2: breast ~70% lifetime, ovary ~17%. Carrier ♀: MRI yearly from 25–30, mammography from 30; ovaries/tubes out ~40–45. ♂: prostate PSA from 40, breast check. He: other breast, prostate, pancreas. Not his guilt.",
     "options": [
      {
       "t": "'Each of your children has a fifty per cent chance, the son too. A blood test can tell, if they want it, and then one can protect them'",
       "ok": true,
       "why": "'So my drop was good for something,' he says.",
       "ref": "Nipple discharge chapter, populations; BRCA2 inheritance and surveillance STANDARD"
      },
      {
       "t": "'Only the daughters are concerned'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He himself's the proof that it isn't so."
      },
      {
       "t": "'Better not tell them'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It'd take away their head start."
      },
      {
       "t": "'They must have both breasts removed next week'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "First advise, then test, then decide, in peace."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other drops",
     "multi": true,
     "q": "Three others at the clinic today. Which statements are right? Select all.",
     "sec": "scenarios",
     "teach": "A 29, RISPERIDONE, milk both sides, no periods: pregnancy test, prolactin; talk to psychiatry: lower/aripiprazole; don't stop herself. B 34, pregnant, slightly bloody both: often harmless (rusty pipe), still examine + ultrasound. C 58, crust on ONE nipple, 'eczema' for months, cream useless: PAGET: biopsy.",
     "options": [
      {
       "t": "Milk from both sides on risperidone: pregnancy test, prolactin, and speak to the psychiatrist",
       "ok": true,
       "why": "A picture of the head comes later, if at all.",
       "ref": "Nipple discharge chapter, scenarios and pearls (drug history)"
      },
      {
       "t": "'Eczema' on just one nipple that won't heal for months: take a sample",
       "ok": true,
       "why": "It can be Paget's: cancer dressed as eczema.",
       "ref": "Nipple discharge chapter, ddx (Paget); biopsy rule STANDARD"
      },
      {
       "t": "Bloody drops in pregnancy: mostly harmless, but examine and do an ultrasound",
       "ok": true,
       "why": "'Mostly' isn't a diagnosis.",
       "ref": "Nipple discharge chapter, populations (pregnancy)"
      },
      {
       "t": "Squeeze every day to see if it's still coming",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The squeezing itself keeps it going."
      },
      {
       "t": "Stop risperidone yourself at once",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Then the voices come back, not only the milk that goes."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>By itself, one side, one opening, bloody or clear: picture and core needle. In a man: always.</b></li><li>Milk on both sides: pregnancy, prolactin, drugs.</li><li>Man with breast cancer: treat as in women, tamoxifen, and a gene test.</li><li>Half of the children inherit it, sons too.</li></ul>"
  });

  add({
   "id": "the-path-to-the-bed-71f",
   "chapter": "hoarding-disorder",
   "chapterTitle": "Hoarding disorder",
   "title": "The path to the bed",
   "teaser": "The health assistant wanted to change a bandage and couldn't get the door open. Behind it: newspapers up to the shoulder, a path as wide as a foot, a gas stove under plastic bags. The son has ordered a lorry for Saturday: 'Everything out!' He means well. Saturday could kill her, and so could Friday.",
   "specialty": "Mental health / Community medicine",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before the Lorry Comes",
   "diagnosis": "Hoarding disorder with danger of fire and falls",
   "patient": "Woman, 71 years, 47 kg",
   "setting": "Home visit from a basic health unit",
   "vitals": {
    "BP": "142/80",
    "Pulse": "82",
    "Temp": "36.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Whoever clears everything out takes away what's been holding her. Whoever does nothing leaves a woman sleeping beside a fire. Between them lies a small, clever step for today."
   },
   "objectives": [
    {
     "t": "Recognise an illness, not laziness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Remove the fire, not the life",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Win her over instead of overrunning her",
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
   "intro": "<p><b>Lives alone, collects since youth, much worse since her husband died six years ago.</b> <b>Fell twice in the path.</b> She <b>cooks and sleeps between the piles</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "With respect, ask permission to come in; since when, worse after what; what happens when she throws something away (fear, grief)?; does she think it's too much?; voices, fear of poison; memory, new behaviour, sweet tooth (dementia); mood, wish to die; eats, washes, warmth, electricity; falls; animals, children in the house; earlier clear-outs; who visits",
       "a": "<b>Began at 20; each thing 'could still be needed' or 'was his'; ashamed; memory good; sad, not tired of life; nobody's been in for four years.</b>",
       "k": "key",
       "min": 1,
       "why": "'Was his.' Half of the pile is a grave.",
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
       "t": "Look WITH her: exits, stove, heater, cables, path, water, toilet, mould, food, rats; she: weight, wound, feet, teeth, eyes; gait; memory test; mood; CAPACITY for this decision; picture scale 1–9",
       "a": "<b>Kitchen 7, bedroom 6 of 9; second exit blocked; wound clean; memory 27/30; understands the danger when it's shown to her.</b>",
       "k": "key",
       "min": 1,
       "why": "Collector: ordered, proud, shows it. She's ashamed and hides.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Memory (MoCA), mood (GDS), activities",
       "tier": 1,
       "tat": 20,
       "a": "<b>27; 7 of 15; washes, shops.</b>",
       "k": "key",
       "why": "New hoarding in old age with changed character would be frontal dementia.",
       "sec": "invest"
      },
      {
       "t": "Blood count, B12, TSH, glucose, vitamin D",
       "tier": 2,
       "tat": 10,
       "a": "<b>11.2; 180; normal; 96; 11.</b>",
       "k": "key",
       "why": "She lives on biscuits and tea.",
       "sec": "invest"
      },
      {
       "t": "Photos, with her permission",
       "tier": 2,
       "tat": 10,
       "a": "<b>Kitchen, bed, door.</b>",
       "k": "key",
       "why": "For comparing in three months. Hers, not for the family chat.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lazy or ill",
     "q": "The son: 'She's simply messy and stubborn.' What do you tell him?",
     "sec": "glance",
     "teach": "HOARDING: can't throw away because it HURTS + rooms unusable + suffering/danger, for years. DD: OCD (thoughts, doesn't want the things), DEMENTIA (new, aimless), psychosis, depression (no strength), Diogenes. Begins in youth, worse with loss.",
     "options": [
      {
       "t": "'It's an illness: throwing away hurts her as much as a loss. She isn't doing it to annoy you'",
       "ok": true,
       "why": "He's never looked at it like that.",
       "ref": "Hoarding chapter, glance, ddx; explanation wording STANDARD"
      },
      {
       "t": "'Yes, that's how old people are'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Most of them can get to their beds."
      },
      {
       "t": "'She has dementia'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "27 of 30, and it began at 20."
      },
      {
       "t": "'She's psychotic'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "No voices, no delusion. She knows it's too much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Saturday",
     "q": "The lorry's coming on Saturday. What do you do?",
     "sec": "pearls",
     "teach": "FORCED clearing: trauma, sometimes suicide, full again within months, trust gone. CANCEL it. Exception: immediate danger to life/children/no capacity: with authorities, she's there, room for favourite things. Instead: her goal: 'What would you like to be able to do here again?'",
     "options": [
      {
       "t": "Ask the son to cancel it, and offer him a role: carrying what SHE has chosen",
       "ok": true,
       "why": "He came with a lorry and stays with a box.",
       "ref": "Hoarding chapter, scenarios (forced clean-out) and pearls; family role STANDARD"
      },
      {
       "t": "Let it happen, while she's in hospital for the day",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She'd come home to a second death."
      },
      {
       "t": "Threaten her with the lorry so she tidies up",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Fear only makes her pile the walls higher."
      },
      {
       "t": "Keep out of it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "You've seen the stove. You can't unsee it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "There's one hour today. What will be done in it?",
     "sec": "manage",
     "teach": "HARM first: STOVE + heater free 1 m, nothing above; BOTH exits free, path ≥ 90 cm to bed/toilet; smoke alarm, extinguisher; cables; nothing on the stairs; lamp by the bed. Things are MOVED, not thrown away: easier. She holds the decision. Agree on next visit.",
     "options": [
      {
       "t": "The stove free, the second door free, a wide path to the bed and toilet, a smoke alarm. Things are only moved, not thrown away",
       "ok": true,
       "why": "After an hour she could get out. Before that she couldn't.",
       "ref": "Hoarding chapter, manage (harm reduction), scenarios and pearls (fire); distances STANDARD"
      },
      {
       "t": "Sort newspapers by year",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "In a year, perhaps. Today it's burning, almost."
      },
      {
       "t": "Nothing, first a diagnosis from the psychiatrist",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Fire doesn't wait for appointments."
      },
      {
       "t": "Take her along to an old people's home",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She has her wits and a home."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "And what treats the illness itself?",
     "sec": "manage",
     "teach": "CBT for hoarding, ~20–26 sessions, best AT HOME: small zone, sort in 3 boxes (keep, give, away), 'throw-away exercise' and bear the fear, stop new things coming in; old: CREST (practice + thinking aids). DRUG: none proven; sertraline/fluoxetine only for depression/anxiety. Months, not days.",
     "options": [
      {
       "t": "Regular practice at home: a small area each week, decide by herself, bear the unease, bring nothing new in",
       "ok": true,
       "why": "The table first. She wants to drink tea with her neighbour there.",
       "ref": "Hoarding chapter, glance, manage; session details STANDARD"
      },
      {
       "t": "Haloperidol",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It treats voices. She has none."
      },
      {
       "t": "Diazepam at each clearing",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She'd fall for the third time."
      },
      {
       "t": "One good talking-to",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She's been hearing that for fifty years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who else",
     "multi": true,
     "q": "Whom and what do you bring in? Select all.",
     "sec": "invest",
     "teach": "TEAM, one named contact: BHU, son, neighbour, village head, fire service (advice), temple/recycling (giving helps more than throwing). GRIEF: his things: one memory chest. B12 1 mg IM/oral 1 mg, vitamin D, meals. Fall check. CHILDREN/animals in such a home: protection duty. RELAPSE plan, visits monthly. Photos every 3 months.",
     "options": [
      {
       "t": "The same person every week, whom she trusts",
       "ok": true,
       "why": "Trust opens doors that no lorry opens.",
       "ref": "Hoarding chapter, manage (engage, multi-agency); named contact STANDARD"
      },
      {
       "t": "Talk about her husband, and choose a chest for his things together",
       "ok": true,
       "why": "The rest becomes just newspaper by it.",
       "ref": "Hoarding chapter, presentation (depression), manage; grief work STANDARD"
      },
      {
       "t": "Treat B12, vitamin D and low mood, and look at the falls",
       "ok": true,
       "why": "With a clear head and steady legs she can sort better.",
       "ref": "Hoarding chapter, invest, drugs (treat comorbidity); replacement STANDARD"
      },
      {
       "t": "Show the photos in the village, so everyone helps",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She'd never open the door again."
      },
      {
       "t": "Forbid her to buy anything",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She'd do it secretly, and be more ashamed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Can't throw away because it hurts, and rooms unusable: an illness, not laziness.</b></li><li>No forced clear-out: trauma, and full again in months.</li><li>Today: stove, exits, path, smoke alarm. Only move things.</li><li>Then practise in small steps, with one person she trusts. New in old age: think of dementia.</li></ul>"
  });
})();
