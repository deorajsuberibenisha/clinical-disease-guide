/* Clinical Quest cases, set 524 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: common Bhutan diseases: one disease, many organs.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-friendly-baby-who-vomits-9mo",
   "chapter": "williams-syndrome",
   "chapterTitle": "Williams syndrome",
   "title": "The friendly baby who does not thrive",
   "teaser": "He smiles at everyone, and vomits every day. For his weight and his bones he has been given extra vitamin D. The drops which help other babies are poisoning this one.",
   "specialty": "Paediatrics / Cardiology",
   "hue": 38,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stop the Drops",
   "diagnosis": "Williams syndrome with high calcium",
   "patient": "Boy, 9 months, 6.2 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "138",
    "BP": "108/64 right arm",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Calcium dries him out and hardens his kidneys. And above his heart valve sits a narrowing that makes any anaesthetic dangerous."
   },
   "objectives": [
    {
     "t": "Find the poison in a well-meant drug",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the child behind the vomiting",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect heart and vessels before any operation",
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
   "intro": "<p>For two months he has been <b>vomiting, hard-bowelled and whining at night</b>. He <b>drinks and wets a great deal, and gains nothing</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Vitamin D, calcium: which, how many drops, since when; formula mixed how; vomiting, stool, urine; birth weight; milestones, noises, sleep; murmur; family; hernia, eyes",
       "a": "<b>Vitamin D 2,000 units a day for three months 'for weak bones', and calcium syrup; small at birth; frightened by the mixer; operated on for a hernia.</b>",
       "k": "key",
       "min": 1,
       "why": "Usual is 400 units a day. And even the usual can be too much for him.",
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
       "t": "Face: broad forehead, puffy around the eyes, long groove above a wide mouth, full lips; heart; pressure in ALL FOUR limbs; dryness; belly; tone",
       "a": "<b>All of this fits; harsh murmur on the upper right to the neck; right arm 108, left arm 92, leg 90; dry.</b>",
       "k": "key",
       "min": 1,
       "why": "Pressure right over left: the jet above the valve shoots to the right.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium, phosphate, PTH, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Calcium 3.4 mmol/L (normal 2.2–2.7); PTH suppressed; creatinine raised.</b>",
       "k": "key",
       "why": "PTH low: calcium comes from outside, or from oversensitivity.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Aorta narrowed above the valve; lung arteries narrow too; gradient moderate.</b>",
       "k": "key",
       "why": "The elastin is missing: all large vessels may be tight.",
       "sec": "invest"
      },
      {
       "t": "Kidney ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>White pyramids: calcium in the kidneys.</b>",
       "k": "key",
       "why": "Sign that it has been going on for weeks.",
       "sec": "invest"
      },
      {
       "t": "Gene test (microarray or FISH 7q11.23)",
       "tier": 2,
       "tat": 20,
       "a": "<b>A small piece is missing.</b>",
       "k": "key",
       "why": "By chance; brothers and sisters rarely have it.",
       "sec": "invest"
      },
      {
       "t": "TSH",
       "tier": 1,
       "tat": 10,
       "a": "<b>Slightly raised.</b>",
       "k": "key",
       "why": "The thyroid is often a little weak.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why does he vomit",
     "q": "Vomiting, hard stool, much urine, whining, not thriving. Which blood test do you ask for?",
     "sec": "scenarios",
     "teach": "CALCIUM. 'Vomits, constipated, thirsty, irritable' in a baby. Other: pyloric stenosis (gush, 3–6 weeks), kidney, infection, high brain pressure.",
     "options": [
      {
       "t": "Calcium: vomiting + constipation + much urine is its signature",
       "ok": true,
       "why": "It costs little, and ends two months of guessing.",
       "ref": "Williams syndrome chapter, scenarios"
      },
      {
       "t": "Allergy test for milk",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not make a baby pass so much urine."
      },
      {
       "t": "None: babies vomit",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "But they gain weight in spite of it."
      },
      {
       "t": "Food blood test for 100 foods",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It gives 100 wrong answers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calcium 3.4",
     "q": "Calcium 3.4 mmol/L, dry, 6.2 kg. What do you do today?",
     "sec": "manage",
     "teach": "STOP vitamin D + calcium. 0.9% saline: 10–20 mL/kg = 62–124 mL if very dry (with this heart: slowly, 10 mL/kg, watch!), then maintenance × 1.5. Low-calcium milk. Stays high: prednisolone or pamidronate (specialist). No thiazide.",
     "options": [
      {
       "t": "Stop vitamin D and calcium, careful salt water by vein, low-calcium milk, and check calcium daily",
       "ok": true,
       "why": "Usually it falls within days.",
       "ref": "Williams syndrome chapter, Bhutan note, manage and pearls; fluid volumes STANDARD"
      },
      {
       "t": "Double vitamin D, as he is not growing",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Double vitamin D could kill him."
      },
      {
       "t": "A thiazide for the pressure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It keeps calcium in the body."
      },
      {
       "t": "600 mL of salt water in ten minutes",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "100 mL per kilo: his heart cannot bear it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The child behind it",
     "q": "Broad mouth, puffy eyes, murmur, friendly with strangers, frightened by noise. What unites it all?",
     "sec": "glance",
     "teach": "Williams: piece of chromosome 7 missing incl. elastin. Heart ~80% (narrowing above the aortic valve), calcium mostly under 2 years, learning, music, sociable. Not the parents' fault.",
     "options": [
      {
       "t": "Williams syndrome: a missing piece of chromosome 7, with narrow vessels and sensitivity to calcium",
       "ok": true,
       "why": "Now vomiting, heart and smile have one name.",
       "ref": "Williams syndrome chapter, glance and presentation"
      },
      {
       "t": "Too much spoiling",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "No one gets a heart murmur from cuddling."
      },
      {
       "t": "Down syndrome",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Other face, other heart fault, other chromosome."
      },
      {
       "t": "Rickets",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then calcium would be low or normal, not 3.4."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The second hernia",
     "q": "The other side has a hernia as well. 'We'll do it quickly this afternoon.' What do you say?",
     "sec": "pearls",
     "teach": "Anaesthesia can stop this heart (tight aorta + coronaries). Calcium normal first, heart team, experienced anaesthetist, centre with ICU. Trapped hernia = emergency: yes, but there and with warning. Dentist too!",
     "options": [
      {
       "t": "Not today and not here: first calcium, heart ultrasound, and an experienced anaesthetic team",
       "ok": true,
       "why": "Some children with it have died of 'small' operations.",
       "ref": "Williams syndrome chapter, manage, scenarios and pearls"
      },
      {
       "t": "Yes, it only takes twenty minutes",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The danger lies in the first two."
      },
      {
       "t": "Yes, without telling the anaesthetist",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "They must know it before all others."
      },
      {
       "t": "Never operate on him in his life",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "With planning it is possible."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His life",
     "multi": true,
     "q": "What do you plan for the next years, with his parents? Select all.",
     "sec": "manage",
     "teach": "Heart yearly, pressure in arms and leg; high: kidney artery! Calcium until 2 years every few months; no vitamin D without checking. Early support, hearing (loud noise hurts), eyes, thyroid, music. Safe: he goes with anyone.",
     "options": [
      {
       "t": "Heart checks for life, and if his pressure is high look for a narrow kidney artery",
       "ok": true,
       "why": "The vessels may tighten with the years.",
       "ref": "Williams syndrome chapter, glance, manage and pearls"
      },
      {
       "t": "Early support: speech, movement, school. Music is often his strength",
       "ok": true,
       "why": "What he learns early he keeps.",
       "ref": "Williams syndrome chapter, manage; music STANDARD"
      },
      {
       "t": "Practise with him early: do not go along with strangers",
       "ok": true,
       "why": "His kindness knows no danger.",
       "ref": "Williams syndrome chapter, glance (sociable); safety STANDARD"
      },
      {
       "t": "Vitamin D from any pharmacy, as other children have it",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "For him only after a blood test."
      },
      {
       "t": "Tell nobody at school",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They could misunderstand and overtax him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Baby vomits, is constipated, passes much urine: measure calcium.</b></li><li>Stop vitamin D and calcium, careful fluid, low-calcium milk.</li><li>Friendly, broad mouth, murmur: Williams. Pressure in four limbs.</li><li>No anaesthetic without a heart check and an experienced team.</li></ul>"
  });

  add({
   "id": "he-never-vomits-16m",
   "chapter": "prader-willi-syndrome",
   "chapterTitle": "Prader–Willi syndrome",
   "title": "He never vomits, he never complains",
   "teaser": "After the festival a 16-year-old has a big belly. He does not complain, does not vomit, and asks for more rice. The young doctor is reassured. His mother is not: 'He isn't looking at the rice.'",
   "specialty": "Emergency / Genetics",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "His Mother Knows",
   "diagnosis": "Acute gastric dilatation in Prader–Willi syndrome",
   "patient": "Boy, 16 years, 84 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Pulse": "128",
    "BP": "98/60",
    "Temp": "37.3 °C",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His stomach is stretched until its wall dies. Whoever waits for pain and vomiting waits until it bursts."
   },
   "objectives": [
    {
     "t": "Know what his body does not say",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act before it bursts",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make home safe, without blame",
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
   "intro": "<p>He is <b>short, with small hands, and always hungry</b>. Last night he <b>found the store-room open. Since midday his belly has been growing.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Mother is the best witness: what is different?; how much eaten, when, spoiled things?; vomited EVER?; stool, wind; pain sense: earlier broken bones unnoticed; drugs, growth hormone, steroid; sleep pauses; earlier belly operations",
       "a": "<b>Perhaps 4 kg of rice and sweets; has vomited twice in his life; broke his foot without saying so; quieter than ever, refuses food for the first time.</b>",
       "k": "key",
       "min": 1,
       "why": "'Refuses food': in him that is an alarm siren.",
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
       "t": "Awake?, belly: shape, tapping, tender, hard; bowel sounds; skin colour, hands; temperature; testicles, hernia; legs",
       "a": "<b>Hugely bloated up on the left, hollow like a drum; only 'a little' tender; no sounds; hands cold, refill 4 seconds.</b>",
       "k": "key",
       "min": 1,
       "why": "Little pain with such a belly proves nothing in him.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of belly and chest, sitting",
       "tier": 1,
       "tat": 10,
       "a": "<b>Giant stomach as far as the pelvis; no free air yet.</b>",
       "k": "key",
       "why": "Free air: already burst, straight to the theatre.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, lactate, potassium, glucose",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.27; lactate 5.8; potassium 3.2; glucose 212.</b>",
       "k": "key",
       "why": "Lactate: the stomach wall is short of blood.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast by vein, once the tube is in",
       "tier": 2,
       "tat": 30,
       "a": "<b>Wall thin, small gas bubbles IN it at one place.</b>",
       "k": "key",
       "why": "Gas in the wall: tissue is dying. Surgeon to the bedside.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Reassuring?",
     "q": "'He has no pain and does not vomit. So it's not bad.' What do you answer?",
     "sec": "populations",
     "teach": "Prader–Willi: high pain threshold, hardly ever vomits, temperature unreliable. New swelling, tired, REFUSES FOOD, vomits at all = emergency until disproved. Believe the mother.",
     "options": [
      {
       "t": "In him this means nothing: he hardly feels pain and hardly ever vomits. A big belly and no hunger are an emergency",
       "ok": true,
       "why": "His body does not ring the bell.",
       "ref": "Prader–Willi chapter, populations and scenarios"
      },
      {
       "t": "Agreed, a laxative and home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would burst inside tonight."
      },
      {
       "t": "He is only full",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A full boy does not have a lactate of 5.8."
      },
      {
       "t": "The mother is over-anxious",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She has known him for sixteen years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "Giant stomach, lactate 5.8, cold hands. What is the first move?",
     "sec": "scenarios",
     "teach": "Thick stomach tube at once, head up/left side, suction. Two veins, saline 10–20 mL/kg steps (ideal weight), surgeon NOW, antibiotic (ceftriaxone + metronidazole), nothing by mouth. Stress steroid: glands may be weak: hydrocortisone 100 mg.",
     "options": [
      {
       "t": "Thick stomach tube at once to empty it, fluid by vein, antibiotics, and call the surgeon",
       "ok": true,
       "why": "Each litre out gives the wall its blood back.",
       "ref": "Prader–Willi chapter, scenarios; steps STANDARD"
      },
      {
       "t": "Morphine and wait until morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It would be the last night."
      },
      {
       "t": "Metoclopramide, to move it on",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It pulls on a wall that is dying."
      },
      {
       "t": "Make him vomit",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He cannot, and he could breathe it in."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hidden weakness",
     "q": "He is going to theatre. Which hidden weakness could make his pressure collapse, and what do you give?",
     "sec": "manage",
     "teach": "Possible weak pituitary → too little cortisol under stress: hydrocortisone 100 mg IV (50–100 mg/m²), then 6-hourly. Also: airway (short neck, thick spit), sleep apnoea → monitored bed, few opioids.",
     "options": [
      {
       "t": "His cortisol may not rise under stress: hydrocortisone 100 mg by vein before the operation",
       "ok": true,
       "why": "It hardly harms, and its lack can kill.",
       "ref": "Prader–Willi chapter, manage (possible adrenal insufficiency); dose STANDARD"
      },
      {
       "t": "Lack of vitamin A",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not make the pressure collapse."
      },
      {
       "t": "None: he is young and strong",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His strength is deceptive."
      },
      {
       "t": "Growth hormone before the operation",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In acute illness it can harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "q": "Father: 'He has no will. We will beat it out of him.' What do you say?",
     "sec": "pearls",
     "teach": "Hunger centre in the brain never says 'enough'. Food SAFETY: locked kitchen, fixed times, everyone informed, clear plan 'what, when, how much' → calm. No reward/punishment with food. ~60% of the usual calories.",
     "options": [
      {
       "t": "'His brain never tells him that he is full. It is not a lack of will. Lock the food, and give fixed meals: it will calm him'",
       "ok": true,
       "why": "When he knows food is safe, he stops thinking of it.",
       "ref": "Prader–Willi chapter, glance, manage and pearls; explanation STANDARD"
      },
      {
       "t": "'Yes, he needs strictness'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It hurts him, and he goes on being hungry."
      },
      {
       "t": "'Let him eat, it is his only joy'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It kills him slowly, or in one night."
      },
      {
       "t": "'Appetite suppressant from the internet'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They act hardly at all, and some are dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Early next time",
     "multi": true,
     "q": "Which newborn would you test for it, and what does early diagnosis give? Select all.",
     "sec": "presentation",
     "teach": "Floppy newborn, weak cry, cannot suck, undescended testicles → DNA METHYLATION test. Early: tube/special teat, physio, growth hormone (sleep study BEFORE and after), diet from 2 years: many stay slim.",
     "options": [
      {
       "t": "A floppy newborn with a weak suck and undescended testicles: methylation test",
       "ok": true,
       "why": "The floppiness goes, and the hunger comes only at two to eight years.",
       "ref": "Prader–Willi chapter, glance, presentation, invest and pearls"
      },
      {
       "t": "Growth hormone after a sleep study: better muscles and height",
       "ok": true,
       "why": "And the sleep study again after the start.",
       "ref": "Prader–Willi chapter, glance, manage and pearls"
      },
      {
       "t": "Food rules before the hunger comes: whoever starts at two spares him much",
       "ok": true,
       "why": "Prevention is easier than taking away.",
       "ref": "Prader–Willi chapter, manage; timing STANDARD"
      },
      {
       "t": "Every fat child has it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Most fat children are TALL for their age, not short."
      },
      {
       "t": "No use, nothing can be done anyway",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Children found early live longer and slimmer."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Prader–Willi with a big belly: emergency, even without pain and vomiting.</b></li><li>When he refuses food, the alarm is on. Believe the mother.</li><li>Thick tube at once, surgeon, fluid, stress steroid.</li><li>Lock the food, fixed meals, no punishment.</li></ul>"
  });

  add({
   "id": "the-white-tongue-again-8f",
   "chapter": "autoimmune-polyendocrine-syndromes",
   "chapterTitle": "Autoimmune polyendocrine syndromes (APS-1 and APS-2)",
   "title": "The white tongue that always returns",
   "teaser": "Since she was three the thrush in her mouth has always come back. At six she had a fit: 'calcium, take tablets.' Now she is eight, brown as after a summer in the sun, and collapses with diarrhoea. Three small stories, one large one.",
   "specialty": "Paediatrics / Hormones",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Which Gland Is Next?",
   "diagnosis": "Autoimmune polyendocrine syndrome type 1 with adrenal crisis",
   "patient": "Girl, 8 years, 20 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "BP": "62/38",
    "Pulse": "152",
    "Temp": "37.9 °C",
    "RR": "32"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her adrenal glands are used up. Without one ampoule she does not live through the hour."
   },
   "objectives": [
    {
     "t": "Recognise the crisis behind the diarrhoea",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Join three small stories",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look for the next gland, for life",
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
   "intro": "<p>Since yesterday <b>vomiting and diarrhoea like her brother, who is playing again</b>. She <b>cannot sit up</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Thrush how often, nails; fits, cramps, tablets for calcium; weight, tired, SALT hunger, dizzy; skin browner?; hair, eyes, stool, periods later; brothers and sisters, parents related; steroid; TB",
       "a": "<b>Thrush since three; low calcium since six; licks salt from her hand; browner for half a year though it is winter; parents are cousins.</b>",
       "k": "key",
       "min": 1,
       "why": "Salt hunger: the body knows what it is losing.",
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
       "t": "Skin folds, gums, scars, palms; mouth, nails; dryness, refill; tapping before the ear; hair, white patches; teeth",
       "a": "<b>Palm lines and gums dark; white coating that can be wiped off; nails crumbling; refill 6 seconds; tooth enamel pitted.</b>",
       "k": "key",
       "min": 1,
       "why": "Dark gums: the pituitary is shouting for the adrenal.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose NOW, sodium, potassium",
       "tier": 1,
       "tat": 5,
       "a": "<b>Glucose 38 mg/dL; sodium 118; potassium 6.6.</b>",
       "k": "key",
       "why": "Low sugar + low sodium + high potassium: cortisol and aldosterone are missing.",
       "sec": "invest"
      },
      {
       "t": "Tube for cortisol and ACTH BEFORE the injection, if it costs no minute",
       "tier": 1,
       "tat": 5,
       "a": "<b>Later: cortisol 1.2 µg/dL; ACTH extremely high.</b>",
       "k": "key",
       "why": "In such a crisis cortisol should be over 20.",
       "sec": "invest"
      },
      {
       "t": "Calcium, magnesium",
       "tier": 1,
       "tat": 5,
       "a": "<b>1.74 mmol/L; normal.</b>",
       "k": "key",
       "why": "Fluid and steroid can lower calcium further: watch it.",
       "sec": "invest"
      },
      {
       "t": "Antibodies (21-hydroxylase, interferon-ω), gene AIRE",
       "tier": 2,
       "tat": 20,
       "a": "<b>Positive; two changes found.</b>",
       "k": "key",
       "why": "Together they prove type 1.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hour",
     "q": "62/38, glucose 38, sodium 118, potassium 6.6. What do you give in the first ten minutes? 20 kg.",
     "sec": "drugs",
     "teach": "HYDROCORTISONE 50 mg IV/IM (2–3 mg/kg; many age charts give 100 mg from 6 years: more does no harm here) at once. Saline 20 mL/kg = 400 mL quickly, repeat. Glucose 10% 2–5 mL/kg = 40–100 mL. Potassium falls by itself; ECG. Then hydrocortisone 12.5 mg/6 h.",
     "options": [
      {
       "t": "Hydrocortisone 50 mg by vein, 400 mL of salt water, and glucose 10% 40–100 mL",
       "ok": true,
       "why": "The ampoule comes before every laboratory value.",
       "ref": "Autoimmune polyendocrine chapter, manage, drugs and scenarios; doses STANDARD"
      },
      {
       "t": "Oral rehydration and wait",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She has no pressure and no sugar."
      },
      {
       "t": "Adrenaline alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without cortisol it hardly works."
      },
      {
       "t": "Hydrocortisone 5 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too little in a crisis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One story",
     "q": "Thrush since three, low calcium at six, now the adrenal. What is it?",
     "sec": "glance",
     "teach": "APS-1 (gene AIRE, recessive): 1 CANDIDA, 2 PARATHYROID, 3 ADDISON, mostly in this order. Two of three = diagnosis. APS-2: adults: Addison + thyroid/type 1 diabetes.",
     "options": [
      {
       "t": "An inherited immune disease that takes one gland after another",
       "ok": true,
       "why": "It was there at the first thrush that did not go away.",
       "ref": "Autoimmune polyendocrine chapter, glance and scenarios"
      },
      {
       "t": "Three separate illnesses",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Together these three practically prove it."
      },
      {
       "t": "HIV only",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Exclude it, yes, but it does not take away the parathyroid."
      },
      {
       "t": "Too many sweets",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They do not turn the gums brown."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The trap",
     "q": "Two weeks later: TSH is high, too. 'Start thyroxine at once!' What must be certain beforehand?",
     "sec": "manage",
     "teach": "HYDROCORTISONE FIRST (some days), then thyroxine: it speeds up cortisol use → crisis. Under cortisol lack TSH may be raised a little: repeat after weeks. Type 1 diabetes needing less insulin: think of Addison.",
     "options": [
      {
       "t": "That she is taking hydrocortisone reliably: thyroxine without cortisol can trigger the next crisis",
       "ok": true,
       "why": "The order decides over life.",
       "ref": "Autoimmune polyendocrine chapter, manage, scenarios and pearls; TSH repeat STANDARD"
      },
      {
       "t": "Nothing, thyroxine is harmless",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "For her it would not be harmless."
      },
      {
       "t": "That she is full",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not decide the danger."
      },
      {
       "t": "Stop hydrocortisone, both do not go together",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Without hydrocortisone she would die."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sick days",
     "q": "Her mother asks: 'The next diarrhoea will come. What do I do then?' What do you teach her?",
     "sec": "pearls",
     "teach": "Fever/diarrhoea: tablets × 2–3 until 24–48 h after. VOMITS a dose: repeat once; vomits again/drowsy: INJECTION into the thigh, then hospital: under 1 year 25 mg, 1–5 years 50 mg, from 6 years 100 mg. Card, bracelet, ampoule + needle at home, school too.",
     "options": [
      {
       "t": "Double or treble the tablets when she has a fever; if she vomits them: 100 mg into the thigh, and come at once",
       "ok": true,
       "why": "We practise the injection today, on an orange.",
       "ref": "Autoimmune polyendocrine chapter, Bhutan note, manage and pearls; doses STANDARD"
      },
      {
       "t": "Leave out the tablets until the vomiting is over",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "This is how most of them die."
      },
      {
       "t": "Give her salt water and wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Salt does not replace cortisol."
      },
      {
       "t": "Ring the specialist on Monday",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She does not have so many hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next gland",
     "multi": true,
     "q": "What do you check from now on, and in whom? Select all.",
     "sec": "manage",
     "teach": "Every 6 (–12) months: calcium, urine calcium, potassium/renin, TSH, sugar/HbA1c, liver, B12, puberty. Mouth: treat thrush, cancer risk → dentist. Calcium goal low-normal (no kidney stones). Brothers/sisters: 25%.",
     "options": [
      {
       "t": "Twice a year: calcium, thyroid, sugar, liver and B12, for life",
       "ok": true,
       "why": "The next gland gives no notice.",
       "ref": "Autoimmune polyendocrine chapter, glance, invest; interval STANDARD"
      },
      {
       "t": "Treat the thrush properly, and look into her mouth every year",
       "ok": true,
       "why": "After decades it can turn into cancer.",
       "ref": "Autoimmune polyendocrine chapter, manage"
      },
      {
       "t": "Check her brother: calcium, cortisol, gene",
       "ok": true,
       "why": "He has the same parents, so one in four.",
       "ref": "Autoimmune polyendocrine chapter, manage"
      },
      {
       "t": "Vitamin D as much as possible, calcium high",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It turns to stones in her kidneys."
      },
      {
       "t": "Once treated, she is healed",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She needs three hormones for life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Child with stubborn thrush + low calcium: test the adrenal BEFORE the crisis.</b></li><li>Crisis: hydrocortisone 50 mg, salt water, glucose, before any result.</li><li>Never thyroxine before hydrocortisone.</li><li>Card, injection at home, look for the next gland.</li></ul>"
  });

  add({
   "id": "dizzy-under-the-ceiling-67m",
   "chapter": "subclavian-steal-syndrome",
   "chapterTitle": "Subclavian steal syndrome",
   "title": "Dizzy under the ceiling",
   "teaser": "He gets dizzy only when he paints ceilings. His blood pressure is 'always excellent': 112. It is measured on the left arm. For six years nobody has tried the right one.",
   "specialty": "Cardiology / General practice",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Other Arm",
   "diagnosis": "Subclavian steal, with hidden high blood pressure",
   "patient": "Man, 67 years, 76 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "BP": "112/70 left arm",
    "Pulse": "74",
    "SpO2": "97%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His brain is being robbed by his arm. But the greater danger is a number that nobody has seen."
   },
   "objectives": [
    {
     "t": "Measure both arms, once at least",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Understand the theft",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the whole vessel man, and stent only if needed",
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
   "intro": "<p>A painter. <b>As soon as he works overhead with his left arm, it gets heavy and he gets dizzy and sees double.</b> With the arm down it passes.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exactly when: which arm, which work, how long; turning in bed (ear stone!), standing up; vision, speech, falls; arm heavy, cold; chest pain with arm work, BYPASS operation; smoking, fats, sugar; calves; fever, weight, joints (young!)",
       "a": "<b>Only when working with the left arm; 40 years of smoking; calves ache after 300 m; no bypass.</b>",
       "k": "key",
       "min": 1,
       "why": "Ear-stone dizziness comes when turning over in bed, not when painting.",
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
       "t": "Pressure BOTH arms, twice; both wrists at the same time; listen above both collar bones, neck, belly; feet; arm work for one minute",
       "a": "<b>LEFT 112, RIGHT 168; left pulse weaker and LATER; hum above the left collar bone; after a minute of screwing in bulbs: dizzy.</b>",
       "k": "key",
       "min": 1,
       "why": "Difference of 56! From 10–15 on it already means vessel risk.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the neck vessels, at rest and with a cuff on the arm",
       "tier": 1,
       "tat": 20,
       "a": "<b>In the left vertebral artery the blood flows BACKWARDS.</b>",
       "k": "key",
       "why": "From the brain down to the arm: seen live.",
       "sec": "invest"
      },
      {
       "t": "CT angiography",
       "tier": 2,
       "tat": 30,
       "a": "<b>Left collar-bone artery narrowed by 85% before the vertebral artery branches off.</b>",
       "k": "key",
       "why": "Only if treatment is considered.",
       "sec": "invest"
      },
      {
       "t": "Fats, sugar, creatinine, ECG",
       "tier": 1,
       "tat": 15,
       "a": "<b>LDL 162; HbA1c 6.3%; normal; thick left heart.</b>",
       "k": "key",
       "why": "Thick heart: the trace of the hidden pressure.",
       "sec": "invest"
      },
      {
       "t": "ESR",
       "tier": 1,
       "tat": 10,
       "a": "<b>12.</b>",
       "k": "key",
       "why": "In a young woman it would be the first test: Takayasu.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two arms",
     "q": "112 on the left, 168 on the right. What is his true blood pressure?",
     "sec": "pearls",
     "teach": "ALWAYS the higher arm. First visit: both arms. Note in the file and on his card: 'RIGHT arm only.' Difference ≥ 15–20: look for narrowing. Tearing chest pain + difference = aortic tear!",
     "options": [
      {
       "t": "168: always the HIGHER arm counts. So he has had high pressure for years without treatment",
       "ok": true,
       "why": "Behind the narrowing one measures only the rest.",
       "ref": "Subclavian steal chapter, glance, Bhutan note, manage and pearls"
      },
      {
       "t": "112, it is the better value",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A comfortable number, and a wrong one."
      },
      {
       "t": "The average: 140",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Pressure cannot be averaged between arms."
      },
      {
       "t": "None, the device is broken",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It has just told you the most important thing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The theft",
     "q": "Why does he get dizzy when his ARM works?",
     "sec": "glance",
     "teach": "Narrowing BEFORE the branch to the brain. Working arm needs blood → takes it from the vertebral artery, backwards → back of brain lacks: dizzy, double vision, fall. Rest: passes.",
     "options": [
      {
       "t": "The arm fetches its blood backwards from the artery to the back of the brain",
       "ok": true,
       "why": "The arm steals, the brain pays.",
       "ref": "Subclavian steal chapter, glance, presentation and invest"
      },
      {
       "t": "The ceiling makes everyone dizzy",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Not with double vision, and only with the left arm."
      },
      {
       "t": "A stone in the ear",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It comes when turning the head, not when using the arm."
      },
      {
       "t": "Paint fumes",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "They would affect him on the wall too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The basis",
     "q": "What does he need in any case, whatever becomes of the narrowing?",
     "sec": "manage",
     "teach": "Vessel disease everywhere: heart attack is his greatest risk. Aspirin 75–100 or clopidogrel 75; atorvastatin 40–80; pressure RIGHT arm under 130–140/80, LOWER SLOWLY; smoking stop; walking for the calves.",
     "options": [
      {
       "t": "One platelet drug, a strong statin, lower the pressure slowly by the RIGHT arm, and stop smoking",
       "ok": true,
       "why": "He will hardly die of the arm, but of his heart.",
       "ref": "Subclavian steal chapter, manage and drugs; doses and goals STANDARD"
      },
      {
       "t": "Nothing, only the arm is affected",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Arm, calves and heart share the same pipes."
      },
      {
       "t": "Three pressure drugs at once today",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A sudden fall could starve the brain."
      },
      {
       "t": "Warfarin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "There is no clot to dissolve or prevent."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stent?",
     "q": "Must the narrowing be opened?",
     "sec": "scenarios",
     "teach": "No complaints: NO stent. Yes if: disabling dizziness/arm; heart bypass from the breast artery (LIMA) that is robbed = angina with arm work; before LIMA/dialysis fistula. Balloon + stent; bypass if it fails.",
     "options": [
      {
       "t": "Only because it disturbs his work and life: then offer it, after the basic treatment. Without symptoms one leaves it",
       "ok": true,
       "why": "One treats the man, not the picture.",
       "ref": "Subclavian steal chapter, glance, manage, scenarios and pearls"
      },
      {
       "t": "Always and at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A stent can also set off a stroke."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "If he falls from the ladder, it is time."
      },
      {
       "t": "Amputate the arm",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Nobody loses an arm because of this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others",
     "multi": true,
     "q": "In whom does the other arm save a life as well? Select all.",
     "sec": "scenarios",
     "teach": "Bypass patient with angina when lifting; young woman without wrist pulse, tired, ESR up = Takayasu; chest-back tearing pain = aortic dissection: CT now, no thinner; baby/child: arm vs LEG = aortic narrowing.",
     "options": [
      {
       "t": "A man with a heart bypass who gets chest pain when carrying with his left arm",
       "ok": true,
       "why": "The arm robs the bypass itself.",
       "ref": "Subclavian steal chapter, presentation, populations and scenarios"
      },
      {
       "t": "A young woman without a pulse at the wrist",
       "ok": true,
       "why": "Her vessel is inflamed: ESR, and steroid.",
       "ref": "Subclavian steal chapter, Bhutan note, invest and pearls; steroid STANDARD"
      },
      {
       "t": "Sudden tearing pain between the shoulder blades, and a difference between the arms",
       "ok": true,
       "why": "It is the main artery that is tearing.",
       "ref": "STANDARD (aortic dissection rule)"
      },
      {
       "t": "Everyone, every day, on both arms",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Once at the start is enough, then the higher one."
      },
      {
       "t": "Only people over 80",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Takayasu mostly strikes under 40."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Measure blood pressure in both arms once: the higher arm counts.</b></li><li>Dizzy when working with one arm: the arm robs the brain.</li><li>Platelet drug, statin, no smoking, pressure by the right arm.</li><li>Stent only for symptoms or a robbed bypass.</li></ul>"
  });

  add({
   "id": "three-doctors-three-organs-29f",
   "chapter": "von-hippel-lindau",
   "chapterTitle": "Von Hippel–Lindau disease (VHL)",
   "title": "Three organs, three surgeons, one gene",
   "teaser": "The brain surgeon wants to remove a lump tomorrow. In the evening you read the old papers: a spot on the retina at 19, a cyst in the kidney, a father dead of 'the kidney'. And her pressure jumps. Tomorrow's anaesthetic could kill her.",
   "specialty": "Neurosurgery / Genetics",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Night Before Surgery",
   "diagnosis": "Von Hippel–Lindau disease with a silent phaeochromocytoma",
   "patient": "Woman, 29 years, 57 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "178/104",
    "Pulse": "104",
    "Temp": "36.8 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "When a hidden adrenal tumour is squeezed under anaesthesia, pressure can shoot to 300."
   },
   "objectives": [
    {
     "t": "Read the whole file before the operation",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the tumour that comes first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give a family a plan",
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
   "intro": "<p>For six weeks <b>headache in the morning, and she staggers to the left</b>. The scan: <b>a cyst with a glowing knot in the cerebellum</b>. She is <b>pale and sweats 'from fear'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Attacks: headache, sweat, racing heart, pale; eyes: spot, laser; hearing, ear noise; kidney, blood in the urine; family three generations: brain, eye, kidney, adrenal, sudden death under anaesthesia; children, pregnant?",
       "a": "<b>Attacks for two years, 'panic'; retina lasered at 19; father died at 44 of kidney cancer, aunt 'on the operating table'; one son of 3.</b>",
       "k": "key",
       "min": 1,
       "why": "'On the operating table': this sentence is your warning.",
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
       "t": "Back of the eye: pressure and lasered spot; walking, finger–nose; pressure lying, standing; belly (gently!); hearing",
       "a": "<b>Discs slightly swollen; an orange-red knot with thick vessels; falls to the left; 178/104 lying, 138 standing.</b>",
       "k": "key",
       "min": 1,
       "why": "Do not press deep on the belly: it could set off an attack.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Metanephrines in blood or urine, tonight",
       "tier": 1,
       "tat": 20,
       "a": "<b>Nine times the upper limit.</b>",
       "k": "key",
       "why": "ALWAYS before any operation with this suspicion.",
       "sec": "invest"
      },
      {
       "t": "MRI/CT of the belly",
       "tier": 2,
       "tat": 30,
       "a": "<b>Left adrenal 3.5 cm; right kidney 2 cm solid; cysts in the pancreas.</b>",
       "k": "key",
       "why": "Three organs in one picture.",
       "sec": "invest"
      },
      {
       "t": "MRI of brain and spinal cord",
       "tier": 1,
       "tat": 30,
       "a": "<b>Cerebellum: cyst with a knot, presses, but water still flows off; a small second one in the cord.</b>",
       "k": "key",
       "why": "If the water dams up: emergency, tonight.",
       "sec": "invest"
      },
      {
       "t": "Gene test VHL, after counselling",
       "tier": 2,
       "tat": 20,
       "a": "<b>Changed.</b>",
       "k": "key",
       "why": "The key to father, aunt and son.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The evening before",
     "q": "Cerebellar knot with a cyst at 29, lasered retina, father with kidney cancer. What do you do with tomorrow's operation?",
     "sec": "scenarios",
     "teach": "Think VHL: haemangioblastoma (brain, eye, cord), clear-cell kidney cancer, phaeo, pancreas, inner ear. ALWAYS metanephrines first. Only a brain in acute danger goes ahead, with an anaesthetist who knows.",
     "options": [
      {
       "t": "Postpone it by a phone call tonight, and measure metanephrines: she may have an adrenaline tumour",
       "ok": true,
       "why": "The aunt had no one who read the file.",
       "ref": "VHL chapter, glance, scenarios and pearls"
      },
      {
       "t": "Go ahead, it is planned",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With the first squeeze pressure could explode."
      },
      {
       "t": "Go ahead, but with atenolol against the pulse",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Alone it drives the pressure even higher."
      },
      {
       "t": "Cancel everything for ever",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The knot goes on growing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In which order",
     "q": "Metanephrines nine times too high. In which order do you prepare her?",
     "sec": "drugs",
     "teach": "1 ALPHA blocker (phenoxybenzamine 10 mg × 2 up, or doxazosin) 10–14 days + salt + water; 2 only THEN beta-blocker if pulse is fast; 3 adrenal out (spare the cortex: both sides may come); 4 brain. Brain urgent: quick preparation.",
     "options": [
      {
       "t": "First an alpha-blocker for one to two weeks with salt and fluid, then if needed a beta-blocker, then remove the adrenal tumour, then the brain",
       "ok": true,
       "why": "First open the vessels, only then slow the heart.",
       "ref": "VHL chapter, manage and drugs; days and doses STANDARD"
      },
      {
       "t": "First the beta-blocker",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It leaves the vessels clenched: pressure crisis."
      },
      {
       "t": "Biopsy of the adrenal tumour",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The needle can release all its adrenaline."
      },
      {
       "t": "Fluid tablets, to lower the pressure",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Her vessels are already too empty."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The kidney",
     "q": "A solid 2 cm tumour in the kidney. The urologist wants to remove the whole kidney. What do you say?",
     "sec": "manage",
     "teach": "In VHL: more will come, on both sides. Watch until about 3 cm, then remove ONLY the tumour/ablate. MRI every 6–12 months. Goal: no dialysis. Belzutifan: shrinks several; anaemia, low oxygen, harms unborn.",
     "options": [
      {
       "t": "Watch until about 3 cm, then take out only the tumour: she will need her kidneys for a long time",
       "ok": true,
       "why": "New ones will come, and she only has two.",
       "ref": "VHL chapter, glance, manage, scenarios and pearls; interval STANDARD"
      },
      {
       "t": "Remove both kidneys as a precaution",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It means dialysis from the age of 29."
      },
      {
       "t": "Remove the whole kidney",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The next tumour comes in the other one."
      },
      {
       "t": "Forget about it",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Her father died of just such a tumour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A new drug",
     "q": "She reads about belzutifan: 'One tablet for everything!' What must she know?",
     "sec": "drugs",
     "teach": "Useful for tumours that need no immediate operation. Side effects: anaemia (often), lack of oxygen (measure SpO₂! altitude!), severe harm to an unborn child: test + reliable contraception, WITHOUT relying on the pill (weakened).",
     "options": [
      {
       "t": "It can shrink several tumours, but it makes anaemia and lack of oxygen, and harms an unborn child",
       "ok": true,
       "why": "At our altitude measure SpO₂ before and during it.",
       "ref": "VHL chapter, glance, manage and drugs; contraception and altitude STANDARD"
      },
      {
       "t": "It heals the gene",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The gene stays exactly as it is."
      },
      {
       "t": "It replaces the preparation for surgery",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It does not block adrenaline."
      },
      {
       "t": "It is harmless in pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It severely harms an unborn child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The son",
     "multi": true,
     "q": "Her son is three, her brother 33. What do you plan? Select all.",
     "sec": "invest",
     "teach": "Each child 50%. Here testing children IS right, as checks start early: from 1 year: eyes + pressure yearly; childhood: metanephrines yearly; from adolescence: MRI brain/cord + belly every 2 years, hearing. Before pregnancy: phaeo!",
     "options": [
      {
       "t": "Test the son: with this gene checks begin already in infancy, and save sight",
       "ok": true,
       "why": "Here it helps the child NOW, that is the difference.",
       "ref": "VHL chapter, glance, invest and populations; testing rationale STANDARD"
      },
      {
       "t": "Test her brother too: MRI and metanephrines if positive",
       "ok": true,
       "why": "He goes to the dentist tomorrow, under anaesthetic perhaps.",
       "ref": "VHL chapter, invest and pearls"
      },
      {
       "t": "One calendar for all organs, and one doctor who holds the threads",
       "ok": true,
       "why": "Five specialists without a list forget the sixth organ.",
       "ref": "VHL chapter, invest and Bhutan note; coordination STANDARD"
      },
      {
       "t": "Wait until he complains",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A lost retina does not come back."
      },
      {
       "t": "A CT of the whole body every three months",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "So much radiation in this gene is a mistake: use MRI."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cerebellar knot, retina, kidney, adrenal: one gene, VHL.</b></li><li>Metanephrines before EVERY operation. Alpha- before beta-blocker.</li><li>Kidney: watch until about 3 cm, then remove only the tumour.</li><li>Test relatives, children too: checks begin in infancy.</li></ul>"
  });
})();
