/* Clinical Quest cases, set 573 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "too-old-for-a-telescoped-gut-8m",
   "chapter": "burkitt-lymphoma",
   "chapterTitle": "Burkitt lymphoma",
   "title": "Too old for a telescoped gut",
   "teaser": "The surgeon is pleased: gut pushed back, pink, saved. Only one thing bothers the scrub nurse. She's seen thirty of these operations, always babies. This boy is eight and has lost his milk teeth. 'Doctor,' she says over her mask, 'what pulled it in there?'",
   "specialty": "Children and blood",
   "hue": 14,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks What Pulled It",
   "diagnosis": "Burkitt lymphoma of the bowel",
   "patient": "Boy, 8 years, 24 kg, 126 cm",
   "setting": "Children's surgery, JDWNRH",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "112",
    "BP": "104/66",
    "SpO2": "98%",
    "RR": "24"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In a baby the gut slips into itself just like that. In a schoolchild something pulls it: a lump. And among the lumps there's one that doubles in one to two days. It's the fastest human cancer. That's why it kills so quickly, and that's also why it can be healed so well."
   },
   "objectives": [
    {
     "t": "Look for a cause behind a telescoped gut over five years",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect the kidneys before the first chemotherapy",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Set the pace: days, not weeks",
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
   "intro": "<p><b>Cramping belly pain for ten days, bloody stool yesterday.</b> <b>Ultrasound: gut telescoped into itself; in front of it a firm lump.</b> Belly has got bigger in two weeks.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How long, how fast does the belly GROW?; cramps, vomiting green, blood; fever, sweat, weight; jaw, loose teeth, eye pushed forward; headache, double vision, legs weak, urine (nerves); how much URINE today?; HIV of the mother, transfusions; earlier illness; blue spots; TB contact",
       "a": "<b>Trousers no longer close since last week; two teeth are loose 'although they're the new ones'; urine little and dark; no headache; no TB.</b>",
       "k": "key",
       "min": 1,
       "why": "Belly in one week, loose permanent teeth: there's something growing in the jaw, too.",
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
       "t": "Belly: lump, tight (hole!), water; jaw, gums; nodes, spleen, TESTICLES; eyes, face, legs (nerves); pale, blue spots; lungs (water); pressure; weigh; urine amount",
       "a": "<b>Fist-sized firm lump lower right; jaw swollen on the left; testicles normal; nerves normal; not pale.</b>",
       "k": "key",
       "min": 1,
       "why": "No nerve is affected yet. Each day counts so that it stays that way.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Kidney, potassium, phosphate, calcium, URIC ACID, LDH",
       "tier": 1,
       "tat": 60,
       "a": "<b>Creatinine 0.9 (normal about 0.4); 5.1; 6.4; 8.3; uric acid 11.8; LDH 3,900.</b>",
       "k": "key",
       "why": "The tumour is already falling apart by itself, before any chemotherapy. The kidney is choking on it.",
       "sec": "invest"
      },
      {
       "t": "Tissue from the operation, fresh, at once",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Medium-sized cells like a starry sky; almost 100% dividing; MYC gene moved.</b>",
       "k": "key",
       "why": "Burkitt. Ring the pathologist, don't wait for the post.",
       "sec": "invest"
      },
      {
       "t": "Blood count, film",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 11.4; platelets 280,000; no blasts.</b>",
       "k": "key",
       "why": "The marrow is probably still free.",
       "sec": "invest"
      },
      {
       "t": "Marrow and spinal fluid (with the first medicine into the spine)",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Both free.</b>",
       "k": "key",
       "why": "Decides on the strength of treatment. One prick for two purposes.",
       "sec": "invest"
      },
      {
       "t": "HIV test",
       "tier": 1,
       "tat": 60,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It belongs to every Burkitt. Positive would mean: treat both together.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What pulled it?",
     "q": "Eight years old, gut telescoped, a lump in front of it. What must happen in the operation?",
     "sec": "presentation",
     "teach": "TELESCOPED gut: 3 months–3 YEARS: usually no cause, push back with air. > 5 YEARS: look for a LEAD POINT: LYMPHOMA, Meckel's, polyp, purpura (Henoch-Schönlein), worms. NO air pressure if lymphoma suspected. OPERATION small: SAMPLE, only cut out if small and easy: NO huge cutting: chemo melts it. FRESH sample to the lab.",
     "options": [
      {
       "t": "Take a sample of the lump, send it fresh to the laboratory at once, and don't cut out more than necessary",
       "ok": true,
       "why": "The knife brings the name. The medicine does the healing.",
       "ref": "Burkitt chapter, scenarios (intussusception in older child: look for lymphoma), subtitle"
      },
      {
       "t": "Close up, the gut is pink again",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In a week the belly is full."
      },
      {
       "t": "Take out everything that looks suspicious, as widely as possible",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It delays the chemotherapy by weeks and doesn't heal."
      },
      {
       "t": "Start TB tablets, lumps in the belly are TB",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "TB doesn't double in days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "Uric acid 11.8, creatinine doubled, potassium 5.1. Chemotherapy begins the day after tomorrow. What do you start tonight? Select all that apply.",
     "sec": "manage",
     "teach": "WATER: 3 LITRES per m²: √(126 × 24 ÷ 3,600) = 0.92 m² → about 2.7 litres in 24 h, WITHOUT POTASSIUM. URINE ≥ 4 ml/kg/h ≈ 100 ml/h. RASBURICASE 0.2 mg/kg = 4.8 mg once a day (G6PD deficiency: NO!); not obtainable: ALLOPURINOL 10 mg/kg a day = 240 mg, HALF when the kidney's weak: 40 mg × 3. BLOOD every 6 h. NO calcium without cramps. DIALYSIS team told.",
     "options": [
      {
       "t": "Fluid without potassium, about 2.7 litres in 24 hours, urine measured every hour",
       "ok": true,
       "why": "It washes the kidney free before the big wave comes.",
       "ref": "Burkitt chapter, glance (aggressive hydration), pearls (no TLS prevention); numbers STANDARD (TLS consensus)"
      },
      {
       "t": "Rasburicase 4.8 mg after a G6PD test, or, only if it can't be had, allopurinol 40 mg three times a day (half, because of the kidney)",
       "ok": true,
       "why": "Rasburicase dissolves the uric acid within hours. Allopurinol only stops new acid.",
       "ref": "Burkitt chapter, subtitle (rasburicase), drugs, bt note; doses STANDARD"
      },
      {
       "t": "Potassium, phosphate, calcium and uric acid every six hours, and warn the dialysis team",
       "ok": true,
       "why": "The lab warns before the heart.",
       "ref": "Burkitt chapter, scenarios (TLS: renal team), bt note"
      },
      {
       "t": "Potassium 20 mmol into every bag, as usual",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "This tumour spills enough potassium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How fast?",
     "q": "The parents ask for two weeks, 'to do the rituals and to think about it'. What do you say?",
     "sec": "glance",
     "teach": "DOUBLES in 24–48 HOURS: two weeks = too late. HEALED: about 9 of 10 children with full treatment; also in simpler programmes many. BEGIN: gentle PRE-PHASE (cyclophosphamide, vincristine, prednisolone), then hard blocks; RITUXIMAB; medicine into the SPINAL fluid. 4–6 MONTHS, not years. RITUAL: yes, at the bed, TODAY.",
     "options": [
      {
       "t": "'In two weeks we could lose him. If we begin now, about nine out of ten children are healed. Please bring the lama here, today'",
       "ok": true,
       "why": "No one had to choose between faith and medicine.",
       "ref": "Burkitt chapter, glance (curable; emergency), pearls (delay for workup)"
      },
      {
       "t": "'Of course, take your time'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It doubles seven times in two weeks."
      },
      {
       "t": "'Rituals are nonsense'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then they'd leave, and he with them."
      },
      {
       "t": "'It's hopeless, take him home'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's one of the most curable cancers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first wave",
     "q": "Twelve hours after the first chemotherapy: potassium 6.9, phosphate 9.5, calcium 6.8, urine 15 ml an hour. On the monitor the T waves are tall. What now?",
     "sec": "complications",
     "teach": "TUMOUR falls apart: POTASSIUM ↑ phosphate ↑ uric acid ↑ CALCIUM ↓. T tall: CALCIUM gluconate 10% 0.5 ml/kg = 12 ml slowly over 5–10 min (protects the heart). INSULIN 0.1/kg + GLUCOSE; SALBUTAMOL mist. DIALYSIS NOW: potassium > 6 and little urine. CALCIUM only for heart/cramps: otherwise lime in the kidney.",
     "options": [
      {
       "t": "Calcium gluconate 10%, 12 ml slowly, insulin with glucose, salbutamol, and dialysis tonight",
       "ok": true,
       "why": "The heart first, then the kidney. Three days later he's passing urine again.",
       "ref": "Burkitt chapter, scenarios (TLS), complications; doses STANDARD"
      },
      {
       "t": "Furosemide and look again in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then the heart has stopped."
      },
      {
       "t": "Stop the chemotherapy for ever",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The storm shows that it works."
      },
      {
       "t": "Potassium-binding powder, nothing else",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It takes many hours. He has minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The year after",
     "q": "All blocks finished, no tumour. What do you tell the family about the future?",
     "sec": "followup",
     "teach": "RELAPSE nearly always in the FIRST year, after 2 years practically healed. VISITS: monthly at first; belly, jaw, blood. FEVER while cells are low (neutrophils < 500): hospital in 1 HOUR. VACCINES again 6 months later. LATER: heart (doxorubicin), fertility, school. HE decides: football from when platelets are good.",
     "options": [
      {
       "t": "'If nothing comes within the first two years, he's healed. Check him monthly now, and with fever come at once'",
       "ok": true,
       "why": "A date at which fear may end.",
       "ref": "Burkitt chapter, followup (relapses usually within 1 year); fever and late effects STANDARD"
      },
      {
       "t": "'It can always come back, for the rest of his life'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This cancer comes early or not at all."
      },
      {
       "t": "'He may never do sport'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He should. As soon as his blood allows."
      },
      {
       "t": "'No more check-ups needed'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In the first year of all times?"
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks what pulled it.</b></li><li>Telescoped gut after the age of five: look for a lump, above all lymphoma.</li><li>Burkitt doubles in a day or two. Begin within days: nine out of ten children are healed.</li><li>Before the first chemotherapy: a lot of fluid without potassium, and medicine against uric acid.</li><li>Potassium, phosphate and uric acid every six hours. Dialysis early.</li></ul>"
  });

  add({
   "id": "the-drummer-whose-hand-fell-39m",
   "chapter": "multifocal-motor-neuropathy",
   "chapterTitle": "Multifocal motor neuropathy (MMN)",
   "title": "The drummer whose hand fell",
   "teaser": "A letter from abroad: 'Motor neurone disease. Life expectancy two to four years.' He's given away his drum and taught his brother how the bills are paid. That was eight years ago. He's still here, his hand is weaker, his speech is clear as a bell. Someone ought to read the letter once more.",
   "specialty": "Nerves",
   "hue": 248,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reopens the Verdict",
   "diagnosis": "Multifocal motor neuropathy (treatable, mistaken for motor neurone disease)",
   "patient": "Man, 39 years, 64 kg",
   "setting": "Neurology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "70",
    "BP": "122/78",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 99,
   "decay": {
    "grace": 99,
    "every": 5,
    "drop": 3,
    "why": "A sentence once pronounced is rarely checked. But illnesses keep to their timetable. Motor neurone disease doesn't wait for eight years, and it doesn't choose single nerves. Something here isn't destroying the cable. It's only blocking the current, in a few places. Blocks can be lifted."
   },
   "objectives": [
    {
     "t": "Doubt an old diagnosis when the timetable doesn't fit",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the block in the nerve",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the medicine that helps, and avoid the one that harms",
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
   "intro": "<p><b>Right wrist hangs, left fingers don't stretch, for eight years, slowly worse.</b> <b>Feeling is quite normal. Muscles twitch, cramps in the cold.</b> Speech and swallowing good.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE did it begin, which FINGERS, step by step?; feeling?; COLD: worse?; cramps, twitching; speech, swallowing, breathing, crying/laughing without reason; legs, stairs; pain in the neck; diabetes, lead, alcohol; ulcers from birth pressure; FAMILY; what was tried: CORTISONE: better or worse?",
       "a": "<b>Right hand first, then left, then right foot; worse in winter; never numb; prednisolone years ago: 'within three weeks I couldn't hold a cup'.</b>",
       "k": "key",
       "min": 1,
       "why": "Worse with cortisone: a precious clue that nobody wrote down.",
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
       "t": "Muscle by muscle: which NERVE?; wasting LESS than the weakness (block!); twitching; REFLEXES: lively in a weak limb = motor neurone; toes up?; tongue: thin, twitches?; feeling, all kinds; feel the nerves; neck",
       "a": "<b>Right radial nerve, left radial nerve, right ankle nerve; muscles thinner than normal, but much weaker than they look; reflexes weak; toes down; tongue calm; feeling perfect.</b>",
       "k": "key",
       "min": 1,
       "why": "Muscle there, strength not: the current isn't arriving. That's the sentence of the day.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Measure nerves (whole length, both sides)",
       "tier": 2,
       "tat": 90,
       "a": "<b>Two places in the forearms at which the current drops by over half, not at the usual tight spots; feeling normal there.</b>",
       "k": "key",
       "why": "The BLOCK. It must be looked for, segment by segment. It was missing from the letter.",
       "sec": "invest"
      },
      {
       "t": "Antibody against GM1 (IgM)",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "In about half. Negative doesn't rule it out.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the nerves",
       "tier": 2,
       "tat": 30,
       "a": "<b>Single thick places in both upper arms.</b>",
       "k": "key",
       "why": "Motor neurone disease doesn't thicken nerves.",
       "sec": "invest"
      },
      {
       "t": "MRI of the neck",
       "tier": 2,
       "tat": 60,
       "a": "<b>No pressure on the spinal cord or roots.</b>",
       "k": "key",
       "why": "The most common mix-up is ruled out.",
       "sec": "invest"
      },
      {
       "t": "Sugar, thyroid, CK, protein electrophoresis",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal; CK 290; no peak.</b>",
       "k": "key",
       "why": "Slightly raised CK fits both. It doesn't help.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The letter",
     "q": "'Motor neurone disease' for eight years. What doesn't fit?",
     "sec": "ddx",
     "teach": "MOTOR NEURONE: months to 3–4 YEARS, spreads to neighbours, LIVELY reflexes in thin muscles, TONGUE, speech, breathing. AGAINST: > 5 years slowly; single NERVES; only limp signs; no tongue; muscle fuller than strong. THEN always: NERVE measurement for BLOCK, GM1, neck MRI. OTHERS: pressure on nerves, CIDP, lead, Kennedy, old polio.",
     "options": [
      {
       "t": "Eight years, single nerves, no lively reflexes, tongue and speech healthy: look for a nerve block",
       "ok": true,
       "why": "The time has contradicted the verdict.",
       "ref": "MMN chapter, scenarios ('MND' with LMN signs only, 10 years slow), ddx, bt note, pearls (labelling as MND)"
      },
      {
       "t": "Everything fits, he's just been lucky",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Luck isn't a diagnosis. Measure."
      },
      {
       "t": "He's putting it on",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Muscles don't waste away out of spite."
      },
      {
       "t": "A stroke, twice",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Strokes come in a second and don't choose a single nerve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which medicine?",
     "q": "The colleague suggests, 'It's an inflammation of the nerves, so prednisolone 60 mg.' What do you say?",
     "sec": "drugs",
     "teach": "IVIG 2 g/kg over 2–5 DAYS: 64 × 2 = 128 g → about 25 g a day for 5 days. BETTER within 1–2 weeks. CORTISONE: WORSE. PLASMA exchange: no good. (CIDP: there cortisone DOES help: feeling affected, both sides alike.) BEFORE: kidney, IgA, clots, drink a lot. DURING: headache, pressure, rash. CLOTS: calf, chest.",
     "options": [
      {
       "t": "'Not cortisone, it's already made him worse once. Immunoglobulin, 128 g in total over five days'",
       "ok": true,
       "why": "The history had already done the experiment.",
       "ref": "MMN chapter, glance (IVIG, never steroids), scenarios (worsened on prednisolone), drugs"
      },
      {
       "t": "Prednisolone 60 mg, and if necessary more",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Last time he couldn't hold a cup after three weeks."
      },
      {
       "t": "Riluzole for life",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That's for the illness he hasn't got."
      },
      {
       "t": "Immunoglobulin 1,280 g",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times too much: thick blood, stroke, kidney failure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day ten",
     "q": "He lifts his right hand. For the first time in eight years. 'Am I healed?' What do you say?",
     "sec": "manage",
     "teach": "IVIG lifts the BLOCK, doesn't stop the cause: EFFECT fades after 2–6 WEEKS: repeat: 0.4–1 g/kg every 2–6 weeks, or under the SKIN at home. STEER by strength: GRIP meter weekly. WHAT has died (thin muscle) comes back only partly: hence EARLY. COST: referral committee, LOWEST dose that holds. SPLINT, hand exercises.",
     "options": [
      {
       "t": "'You're much better, but the effect fades after some weeks. We'll measure your grip and find the smallest dose that lasts'",
       "ok": true,
       "why": "Truth and hope with a number that he can measure himself.",
       "ref": "MMN chapter, manage (maintenance), followup (grip dynamometry), scenarios (IVIG dependence)"
      },
      {
       "t": "'Yes, healed, goodbye'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In six weeks the hand hangs again, and the heart with it."
      },
      {
       "t": "'It was only chance'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A nerve that's been silent for eight years doesn't speak by chance."
      },
      {
       "t": "'Now cortisone to hold it'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That would take away his hand again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four weak hands",
     "multi": true,
     "q": "Four others with a weak hand. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "WRIST drop after a drunken sleep: radial nerve PRESSED: splint, weeks. THIN hand + LIVELY reflexes + slurred speech: MOTOR NEURONE: tell, breathing, team. FINGERS 4+5 numb: ELBOW. BOTH sides, legs + FEELING, > 2 months: CIDP: here cortisone OK. SKIN pale patch without feeling + thick nerve: LEPROSY. SUDDEN + face/speech: STROKE.",
     "options": [
      {
       "t": "Man, 30, slept with his arm over a chair, wrist hangs: splint, exercises, comes back in weeks",
       "ok": true,
       "why": "The most common wrist drop of all.",
       "ref": "MMN chapter, ddx (entrapment neuropathy); STANDARD"
      },
      {
       "t": "Woman, 62, thin hand, lively reflexes, slurred speech for five months: motor neurone disease: breathing, swallowing, honest talk, team",
       "ok": true,
       "why": "Here the verdict fits. And then, too, there's a lot to do.",
       "ref": "MMN chapter, ddx (MND: UMN, bulbar signs exclude MMN)"
      },
      {
       "t": "Man, 44, weak hand, thick nerve at the elbow, pale patch without feeling: skin sample for leprosy",
       "ok": true,
       "why": "Healable, and still among us.",
       "ref": "Leprosy STANDARD (WHO); MMN chapter, ddx (enlarged nerve)"
      },
      {
       "t": "Man, 70, hand suddenly weak an hour ago: nerve measurement next month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Sudden means stroke: hospital in minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drum",
     "q": "He's fetched the drum back. He asks, 'Eight years. What have I lost because of that letter?' What do you answer?",
     "sec": "pearls",
     "teach": "HONEST: what has died doesn't return completely; what's only blocked does. DON'T defend, don't accuse: explain how it happened (block not looked for). LEARN: every 'incurable' diagnosis is re-checked once a YEAR: does the COURSE fit? SECOND opinion for all severe verdicts. ASK for permission to tell the case. FAMILY informed again.",
     "options": [
      {
       "t": "'Part of your strength, and eight years of peace of mind. I'm sorry. Let's get back everything that can be got back'",
       "ok": true,
       "why": "He nodded and began to beat softly on the table.",
       "ref": "MMN chapter, complications (permanent axonal weakness), pearls (delay); open disclosure STANDARD"
      },
      {
       "t": "'Nothing, be glad that it isn't worse'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He'd given his drum away."
      },
      {
       "t": "'The colleagues abroad are incompetent'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It doesn't help him, and the block is easily overlooked."
      },
      {
       "t": "'You should have asked for a second opinion'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The patient isn't to blame."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reopens the verdict.</b></li><li>Weak single nerves for years, feeling normal, tongue and speech healthy: look for a nerve block.</li><li>Muscle still there but no strength: the current is blocked.</li><li>Immunoglobulin 2 g per kilo helps. Cortisone makes this illness worse.</li><li>Check every 'incurable' diagnosis again: does the course fit?</li></ul>"
  });

  add({
   "id": "she-never-learned-to-whistle-22f",
   "chapter": "facioscapulohumeral-dystrophy",
   "chapterTitle": "Facioscapulohumeral muscular dystrophy (FSHD)",
   "title": "She never learned to whistle",
   "teaser": "In the school photo everyone's laughing except her. 'I was laughing!' she says. She sleeps with her eyes slightly open; her roommate finds it spooky. She's come because of her shoulder: when she reaches for the shelf, a wing grows out of her back.",
   "specialty": "Muscles",
   "hue": 204,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks Her to Whistle",
   "diagnosis": "Facioscapulohumeral muscular dystrophy (FSHD)",
   "patient": "Woman, 22 years, 52 kg",
   "setting": "Medical outpatient, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "112/72",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Muscles have a map. Each muscle illness chooses its own countries. This one chooses face, shoulder blade, upper arm, belly, shin, and always one side more than the other. Whoever only looks at the shoulder sees a nerve. Whoever looks at the face sees the map."
   },
   "objectives": [
    {
     "t": "Recognise the pattern with three small requests",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know what else to look at: eyes, ears, breathing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give a plan that keeps her moving, and an honest talk about children",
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
   "intro": "<p><b>Can't lift her right arm above the shoulder; shoulder blade sticks out.</b> <b>Three months of physiotherapy for 'a nerve injury from the rucksack'.</b> Stumbles over the threshold now and then.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when really: SPORT at school, hanging by the arms, WHISTLE, drink through a STRAW, blow up a balloon, sleep with eyes open; stairs, stumbling; pain (often!); one side more; swallowing, breath at night; HEARING, seeing; heart; muscle pain with dark urine; cortisone, statins; FAMILY: 'the stern face', wings, wheelchair",
       "a": "<b>Never whistled, never climbed the rope; father 'always looks stern' and has 'weak shoulders'; shoulder pain every day; hears well.</b>",
       "k": "key",
       "min": 1,
       "why": "The father has it too. He's never been told.",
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
       "t": "CLOSE eyes tightly (lashes stay visible?), whistle, puff out cheeks; both arms up from behind: WINGS, shoulder blades high; upper arm thin, forearm strong; lying: lift the head: NAVEL moves up (belly weak); walk on HEELS; hip; feeling, reflexes; back",
       "a": "<b>Lashes remain visible; can't whistle; BOTH shoulder blades stand out, right more; navel moves up 2 cm; right heel walk weak; feeling normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Both sides, face, belly, shin: no rucksack does that.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK",
       "tier": 1,
       "tat": 60,
       "a": "<b>460.</b>",
       "k": "key",
       "why": "A little high fits. In the thousands: rather another muscle illness or inflammation.",
       "sec": "invest"
      },
      {
       "t": "Muscle current (EMG)",
       "tier": 2,
       "tat": 60,
       "a": "<b>Muscle illness, nerves healthy.</b>",
       "k": "key",
       "why": "The long thoracic nerve is innocent.",
       "sec": "invest"
      },
      {
       "t": "Gene test (D4Z4 on chromosome 4), abroad",
       "tier": 3,
       "tat": 43200,
       "a": "<b>5 repeats (healthy: over 10).</b>",
       "k": "key",
       "why": "It proves it. A muscle sample isn't needed.",
       "sec": "invest"
      },
      {
       "t": "Hearing test, back of the eye",
       "tier": 1,
       "tat": 60,
       "a": "<b>Both normal.</b>",
       "k": "key",
       "why": "In early or severe forms the vessels at the back of the eye and the hearing suffer. Look once.",
       "sec": "invest"
      },
      {
       "t": "Breathing volume sitting and lying; ECG",
       "tier": 1,
       "tat": 30,
       "a": "<b>Normal; sinus rhythm.</b>",
       "k": "key",
       "why": "Heart and breathing are rarely ill here, unlike in other muscle illnesses.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Only the rucksack?",
     "q": "Wing on the shoulder blade. How do you find out in one minute whether it's a nerve or more?",
     "sec": "pearls",
     "teach": "ONE wing after rucksack/virus/operation, painful start: long thoracic NERVE: comes back in 6–24 months. MORE: BOTH sides, FACE, belly, FOOT, since childhood, family: MUSCLE. THREE requests: 'WHISTLE.' 'Squeeze your EYES shut.' 'Walk on your HEELS.' OTHERS: limb-girdle, myositis (rash, CK high), Pompe (breathing!), myasthenia (tires).",
     "options": [
      {
       "t": "'Please whistle, squeeze your eyes shut and walk on your heels'",
       "ok": true,
       "why": "Three requests that cost less than an MRI.",
       "ref": "FSHD chapter, pearls (missing facial weakness: ask to whistle/bury eyelashes; nerve palsy label), glance"
      },
      {
       "t": "MRI of the shoulder",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would be normal and she'd go home with a rucksack ban."
      },
      {
       "t": "Another three months of the same physiotherapy",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "For a nerve that isn't ill."
      },
      {
       "t": "Cortisone injection into the shoulder",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It isn't an inflammation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The talk",
     "q": "'Will I end up in a wheelchair? Is there a tablet?' What do you say?",
     "sec": "overview",
     "teach": "HONEST: SLOW over decades, comes in steps, one side more. ABOUT 1 in 5 needs a wheelchair at some time, usually later; LIFE expectancy nearly normal. NO tablet stops it yet; studies are running. CORTISONE doesn't help. WHAT helps: movement, splints, pain treatment, work place. NOT everything on day one: a second date in 2 weeks.",
     "options": [
      {
       "t": "'It runs slowly, usually over decades. About one in five needs a wheelchair one day. There's no tablet yet, but a lot that keeps you strong and safe'",
       "ok": true,
       "why": "A figure is easier to bear than a silence.",
       "ref": "FSHD chapter, overview (~20% wheelchair), subtitle (no disease-modifying therapy), drugs"
      },
      {
       "t": "'Surely not, don't worry'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Nobody knows that. And she'll read it up tonight."
      },
      {
       "t": "'Yes, in a few years'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Wrong for four out of five."
      },
      {
       "t": "'Prednisolone will stop it'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does nothing here, except harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Keeping strong",
     "multi": true,
     "q": "What do you recommend? Select all that apply.",
     "sec": "manage",
     "teach": "MOVE: gentle ENDURANCE 3 × a week 30 min (cycling, walking, swimming) + light strength: is SAFE and helps. NOT to exhaustion. FOOT: splint against stumbling. EYES open at night: OINTMENT/tape. PAIN: warmth, paracetamol, ibuprofen short, amitriptyline. SHOULDER BLADE screwed to ribs: only for selected people. DESK, shelves lower. WEIGHT.",
     "options": [
      {
       "t": "Regular gentle endurance exercise with the physiotherapist",
       "ok": true,
       "why": "Protecting oneself makes one weaker. Movement doesn't.",
       "ref": "FSHD chapter, subtitle (physiotherapy-guided aerobic exercise), manage"
      },
      {
       "t": "A light splint for the right foot",
       "ok": true,
       "why": "It catches the stumble before the stairs.",
       "ref": "FSHD chapter, scenarios (foot drop falls: AFO), subtitle"
      },
      {
       "t": "Eye ointment at night, because the eyes don't close completely",
       "ok": true,
       "why": "So that the cornea doesn't dry out.",
       "ref": "FSHD chapter, subtitle (eye lubrication or taping)"
      },
      {
       "t": "Heavy weights until nothing moves any more",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Overloading harms weak muscles."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The little cousin",
     "q": "In the family there's a girl of four: hardly any facial expression, speaks late, falls often. What do you do?",
     "sec": "populations",
     "teach": "EARLY form (< 5–10 years): more severe: HEARING loss (high notes) → speaks late: HEARING TEST NOW, hearing aids. EYE: vessels at the back leak: retina loosens: BLIND, silent: look at once and yearly; laser. BREATHING, back, fits, learning. NOT 'retarded', not 'unfriendly'. GENE.",
     "options": [
      {
       "t": "Hearing test and a look at the back of the eye now, then the gene test",
       "ok": true,
       "why": "She perhaps doesn't speak because she can't hear.",
       "ref": "FSHD chapter, scenarios (child with early severe FSHD), populations, pearls (no hearing screen in children)"
      },
      {
       "t": "Wait until she goes to school",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Two lost years of speech, and perhaps an eye."
      },
      {
       "t": "'She's just shy'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A face without muscles isn't a character."
      },
      {
       "t": "Prednisolone as in Duchenne",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A different illness. No benefit, growth disturbed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Children of her own?",
     "q": "She's getting engaged. 'Must I tell him? May I have children?' What do you say?",
     "sec": "followup",
     "teach": "EACH child 50%, severity can't be predicted. OPTIONS: counselling, test in the pregnancy or before implantation (abroad), or decide without a test. PREGNANCY: usually goes well; strength may drop a little; anaesthetist told. TELLING: her decision; offer a talk together. FATHER: tell him, too: test is voluntary. NO pressure.",
     "options": [
      {
       "t": "'You may. Each child has a one in two chance. How much you want to know beforehand, you decide. If you like, bring him along'",
       "ok": true,
       "why": "She came with him. He asked first of all whether she's in pain.",
       "ref": "FSHD chapter, populations (pregnancy generally well tolerated), subtitle (genetic counselling; autosomal dominant)"
      },
      {
       "t": "'It's better not to have children'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's not a medical sentence."
      },
      {
       "t": "'It's only passed on to sons'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Sons and daughters are affected alike."
      },
      {
       "t": "Ring up the fiancé",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's her secret to tell, not yours."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks her to whistle.</b></li><li>A winging shoulder blade: check the face, the other side, the belly and the heels.</li><li>Can't whistle, lashes visible with tightly closed eyes, wings: FSHD.</li><li>Gentle endurance, foot splint, eye ointment. Cortisone doesn't help.</li><li>Early in childhood: test the hearing and look at the back of the eye at once.</li></ul>"
  });

  add({
   "id": "twelve-pilgrims-and-one-toilet-44m",
   "chapter": "travellers-diarrhoea",
   "chapterTitle": "Travellers' diarrhoea",
   "title": "Twelve pilgrims and one toilet",
   "teaser": "The bus from Bodh Gaya stops at the border at 4:00. Twelve pilgrims, one toilet, one paper bag of ciprofloxacin from the chemist's: 'Everybody gets two!' calls the tour leader. You climb in with a torch. They all have the same illness. Or so it seems.",
   "specialty": "Infection",
   "hue": 38,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Doesn't Treat a Bus",
   "diagnosis": "Travellers' diarrhoea with blood and fever (Campylobacter)",
   "patient": "Man, 44 years, 66 kg",
   "setting": "Emergency room, Phuentsholing General Hospital",
   "vitals": {
    "Temp": "39.1 °C",
    "Pulse": "108",
    "BP": "112/70",
    "SpO2": "98%",
    "RR": "18"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "A bus full of diarrhoea tempts you to one answer for all. But some only need water, one needs one tablet, and one has something quite different, which isn't even in the gut. The art lies in going from row to row."
   },
   "objectives": [
    {
     "t": "Grade diarrhoea after a journey in three steps",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use the right antibiotic for our region, rarely and briefly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Never overlook malaria behind fever",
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
   "intro": "<p><b>For two days watery, since tonight bloody diarrhoea, 12 times, strong cramps.</b> <b>Fever, shivering.</b> Back from two weeks in Bihar.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHEN did it begin, how often, BLOOD, FEVER, cramps, vomiting; drinks, urine; can he still do anything?; WHERE, how long, mosquito nets, malaria tablets; food, water; ANTIBIOTICS already (C. difficile!); pregnant, child, old, diabetes, weak defence, kidney; > 14 days?; medicines: loperamide taken?",
       "a": "<b>Too weak to stand up; no net; no malaria tablets; two loperamide 'to get through the border'; no antibiotic yet; drinks little.</b>",
       "k": "key",
       "min": 1,
       "why": "Blood + fever + loperamide: he must stop that at once.",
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
       "t": "Dry: pulse, tongue, skin, URINE; clear; belly: hard, blown up?; temperature; yellow, SPLEEN, pale (malaria); neck stiff; rash; calf cramps; stool: look yourself",
       "a": "<b>Dry mouth, passes a little urine; belly soft, tender lower left; spleen not felt; not yellow; stool: mucus and blood.</b>",
       "k": "key",
       "min": 1,
       "why": "Soft belly: no swollen gut from the loperamide yet.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MALARIA: quick test and film",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative; repeat after 12–24 hours.</b>",
       "k": "key",
       "why": "Fever after Bihar: malaria test BEFORE every other thought. Once negative isn't enough.",
       "sec": "invest"
      },
      {
       "t": "Kidney, potassium, blood count, sugar",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.3; 3.4; white cells 13,800; 104.</b>",
       "k": "key",
       "why": "A little dry. Nothing dramatic.",
       "sec": "invest"
      },
      {
       "t": "Stool: microscope, culture",
       "tier": 1,
       "tat": 4320,
       "a": "<b>White cells, red cells, no amoebae; culture: Campylobacter, resistant to ciprofloxacin, sensitive to azithromycin.</b>",
       "k": "key",
       "why": "That's what the whole paper bag looked like: useless.",
       "sec": "invest"
      },
      {
       "t": "Blood culture",
       "tier": 1,
       "tat": 2880,
       "a": "<b>No growth.</b>",
       "k": "key",
       "why": "Typhoid also begins like this. With fever over 38.5 always take one.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Row by row",
     "q": "Twelve people, two tablets of ciprofloxacin for each. What do you do?",
     "sec": "glance",
     "teach": "MILD (3 × , can do things): DRINK/ORS. MIDDLING (disturbs): ORS + LOPERAMIDE 4 mg, then 2 mg, max 8–16 mg; or 1 dose of antibiotic. SEVERE (bed) or BLOOD/FEVER: AZITHROMYCIN. CIPROFLOXACIN in South Asia: Campylobacter mostly RESISTANT; tendons, sugar. ANTIBIOTICS for all: resistant germs move into the gut and into the family.",
     "options": [
      {
       "t": "Put the bag away; look at each one: who drinks, who has blood, who has fever, who's pregnant, who's a child?",
       "ok": true,
       "why": "Nine need water, one tablets, one a bed. And one something else.",
       "ref": "Travellers' diarrhoea chapter, glance (by severity), pearls (ciprofloxacin in South Asia)"
      },
      {
       "t": "Everyone gets two, it can't hurt",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It can, and it hardly works here any more."
      },
      {
       "t": "Metronidazole for all",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Only against amoebae and Giardia."
      },
      {
       "t": "Loperamide for all",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Dangerous for those with blood and fever, and for the children."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The man with blood",
     "q": "39.1 °C, blood, too weak to stand. What does he get?",
     "sec": "manage",
     "teach": "BLOOD/FEVER or in BED: AZITHROMYCIN 1 g ONCE (or 500 mg × 3 days). STOP loperamide with blood + fever (toxic gut). ORS 200–400 ml after each stool; can't drink/pulse fast: Ringer 1–2 litres. ZINC only children. EAT early. CHILD 10 mg/kg × 3 days. PREGNANT: azithromycin too. NOT better in 48 h: culture, amoebae, typhoid.",
     "options": [
      {
       "t": "Azithromycin 1 g once, no more loperamide, ORS, a litre of Ringer's, repeat the malaria test",
       "ok": true,
       "why": "Tomorrow evening he's eating rice.",
       "ref": "Travellers' diarrhoea chapter, glance (azithro 1 g once; bloody or febrile), scenarios (bloody diarrhoea)"
      },
      {
       "t": "Ciprofloxacin 500 mg twice daily for a week",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The culture will laugh at it."
      },
      {
       "t": "Loperamide 4 mg every hour until it stops",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The poison stays inside, the gut swells up."
      },
      {
       "t": "Azithromycin 10 g",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much: heart rhythm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Row nine",
     "q": "Woman, 51: diarrhoea only twice, but 39.8 °C, shivering, headache, a little yellow. 'It's only the same thing everyone has.' What do you do?",
     "sec": "scenarios",
     "teach": "FEVER after a journey = MALARIA until 3 tests are negative. DIARRHOEA is common in malaria! YELLOW, sleepy, fast breathing, urine dark = SEVERE: ARTESUNATE 2.4 mg/kg i.v. at 0, 12, 24 h AT ONCE. ALSO: typhoid, dengue, hepatitis A/E, leptospirosis. NOT: 'the bus has diarrhoea, so she has too'.",
     "options": [
      {
       "t": "Malaria test now, not in the morning: fever with shivering and yellow eyes after Bihar",
       "ok": true,
       "why": "Falciparum 4%. The most important find of the night.",
       "ref": "Travellers' diarrhoea chapter, scenarios (fever after return: malaria test first), pearls (missing malaria: death)"
      },
      {
       "t": "Azithromycin like the man in front",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It only treats what she hasn't got."
      },
      {
       "t": "Paracetamol and home to sleep it off",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "From falciparum malaria one doesn't always wake up."
      },
      {
       "t": "ORS, two stools aren't much",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Exactly. So where does 39.8 °C come from?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three weeks later",
     "q": "Another pilgrim comes: still bloated, burps like rotten eggs, soft greasy stool, 3 kg lost. No fever. What do you think of?",
     "sec": "followup",
     "teach": "> 14 DAYS: PARASITES: GIARDIA (burps, bloated, greasy): stool × 3/antigen; TINIDAZOLE 2 g ONCE or METRONIDAZOLE 400 mg × 3 for 5 days (no ALCOHOL). ALSO amoebae, Cyclospora, C. difficile after antibiotics, coeliac, sprue, HIV. ALL negative: IRRITABLE gut after infection: 1 in 10, months, harmless. BLOOD/weight: camera.",
     "options": [
      {
       "t": "Giardia: three stool samples or an antigen test, then tinidazole 2 g once",
       "ok": true,
       "why": "One dose, and the bus trip is finally over.",
       "ref": "Travellers' diarrhoea chapter, scenarios (diarrhoea 3 weeks after trip: Giardia); treatment STANDARD (IDSA/CDC)"
      },
      {
       "t": "Ciprofloxacin for two weeks",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It doesn't touch parasites."
      },
      {
       "t": "Irritable bowel, live with it",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Possible, but only when the samples are negative."
      },
      {
       "t": "Cancer camera tomorrow",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "At first the stool sample for a few ngultrum."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next bus",
     "multi": true,
     "q": "The tour leader is going again in February. What do you advise him? Select all that apply.",
     "sec": "populations",
     "teach": "HANDS with soap, cooked + HOT, water boiled/filtered/sealed, peel fruit, no ice. BUS BOX: ORS 30 packets, loperamide (not with blood/fever, not < 12), thermometer, AZITHROMYCIN 1 g per person for EMERGENCY, malaria quick tests. MALARIA tablets + net by region. VACCINES: typhoid, hepatitis A. PREVENTIVE antibiotic: only high risk.",
     "options": [
      {
       "t": "ORS for everyone, and azithromycin 1 g per person only for blood, fever or 'can't get up'",
       "ok": true,
       "why": "One bag with instructions instead of a bag without.",
       "ref": "Travellers' diarrhoea chapter, bt note (ORS and standby azithromycin)"
      },
      {
       "t": "Mosquito nets, malaria tablets after advice, and: fever after the journey = malaria test the same day",
       "ok": true,
       "why": "This sentence belongs on the ticket.",
       "ref": "Travellers' diarrhoea chapter, pearls (missing malaria); malaria prevention STANDARD (WHO)"
      },
      {
       "t": "Soap by the bus door, boiled water, hot food",
       "ok": true,
       "why": "The oldest medicines of travel.",
       "ref": "Travellers' diarrhoea chapter, subtitle (food and water hygiene)"
      },
      {
       "t": "Ciprofloxacin for everyone every day as prevention",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Resistance, torn tendons, and little protection."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Doesn't treat a bus.</b></li><li>Mild: drink. Middling: loperamide. Blood, fever or bed: azithromycin 1 g once.</li><li>No loperamide with blood and fever. No ciprofloxacin in South Asia.</li><li>Fever after a journey: malaria test at once, even with diarrhoea.</li><li>Over two weeks: look for Giardia.</li></ul>"
  });

  add({
   "id": "cola-in-the-toilet-15m",
   "chapter": "nutcracker-syndrome",
   "chapterTitle": "Nutcracker syndrome (left renal vein compression)",
   "title": "Cola in the toilet",
   "teaser": "He grew eleven centimetres in one year and is thin as an archer's arrow. After each school race his urine is the colour of cola, without pain. Two cameras into the bladder, three courses of antibiotics, a CT. 'Next a kidney biopsy,' says the plan. He's bringing you his urine: one glass from the morning, one from the evening.",
   "specialty": "Kidney and vessels",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Compares Two Glasses",
   "diagnosis": "Nutcracker syndrome (left kidney vein squeezed between two arteries)",
   "patient": "Boy, 15 years, 46 kg, 174 cm",
   "setting": "Children's clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "112/68",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The left kidney's vein has to go through a narrow gate: between the big artery at the back and another that hangs in front. If someone shoots up quickly and has no fat, the gate gets narrow. The blood backs up, and small vessels leak. The cure isn't a knife, but often: rice, butter, and a year."
   },
   "objectives": [
    {
     "t": "Sort blood in the urine: filter or pipe?",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise protein that only appears when standing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when patience is the right treatment",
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
   "intro": "<p><b>Dark red urine after sport, for eight months, with a dull pull on the left flank.</b> <b>In between, quite healthy.</b> Kidney values normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "COLOUR (cola/red, clots?), beginning or end; PAIN; after SPORT, standing, a COLD (IgA: 1–2 days later); fever, burning; swelling, pressure; stone, injury; beetroot, rifampicin; GROWTH, weight lost; testicle: 'bag of worms' on the left; dizzy when standing; FAMILY: kidney, DEAF (Alport), stones, bleeding; TB",
       "a": "<b>Only after running and standing long; 11 cm in a year; left testicle 'heavier'; nobody deaf; no cold beforehand.</b>",
       "k": "key",
       "min": 1,
       "why": "Standing, running, thin, left: four words that point to one place.",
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
       "t": "PRESSURE, swelling, rash; belly, flanks; standing: LEFT SCROTUM (varicocele), does it empty when he lies down?; BMI; hearing; back; heart; genital opening",
       "a": "<b>112/68; no swelling; BMI 15.2; varicocele on the left, empties when lying; belly soft.</b>",
       "k": "key",
       "min": 1,
       "why": "It empties when he lies down: harmless kind. If it stays full: look for a tumour of the kidney.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine under the microscope",
       "tier": 1,
       "tat": 20,
       "a": "<b>Many red cells, round and equal; no casts.</b>",
       "k": "key",
       "why": "Round: from the PIPE. Crumpled and with casts: from the FILTER.",
       "sec": "invest"
      },
      {
       "t": "Protein: morning urine (from lying) and evening urine",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Morning 0.08; evening 0.9.</b>",
       "k": "key",
       "why": "Only when standing: harmless in the young. Two glasses save a biopsy.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, C3, clotting, calcium in the urine",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "No kidney inflammation, no stones on the way.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound with Doppler of the left kidney vein",
       "tier": 2,
       "tat": 30,
       "a": "<b>Before the gate 11 mm wide, inside 2 mm; speed 6 times higher in the gate.</b>",
       "k": "key",
       "why": "Over 4 to 5 times: narrow. But narrow alone isn't yet an illness: many healthy people have it.",
       "sec": "invest"
      },
      {
       "t": "Look at the CT from last month again",
       "tier": 1,
       "tat": 10,
       "a": "<b>The vein looks like a bird's beak between two arteries; no lump, no stone.</b>",
       "k": "key",
       "why": "It was there. The report only said: 'Kidneys normal.'",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Filter or pipe?",
     "q": "Blood in the urine, painless, 15 years. What do you ask first of all, before the biopsy?",
     "sec": "invest",
     "teach": "FILTER (kidney inflammation): CRUMPLED cells, CASTS, protein > 0.5–1 ALSO in the morning, pressure, swelling, low C3. PIPE: round cells, clots: stone, infection, injury, tumour, TB, NUTCRACKER. YOUNG: also calcium in the urine, IgA after a cold, Alport (deaf). ADULT > 35–40: TUMOUR first: bladder camera + CT. BIOPSY only for filter signs.",
     "options": [
      {
       "t": "Does the blood come from the filter or the pipe: microscope, and protein morning against evening",
       "ok": true,
       "why": "Two glasses and a microscope for free.",
       "ref": "Nutcracker chapter, invest (urine protein supine vs upright; exclude glomerular disease), ddx (IgA, stones)"
      },
      {
       "t": "Biopsy straight away",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A needle into a jammed kidney bleeds more, and finds nothing."
      },
      {
       "t": "A fourth course of antibiotics",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Three cultures were negative."
      },
      {
       "t": "A third camera into the bladder",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The bladder was clean both times."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The gate",
     "q": "Vein narrow, varicocele, thin, complaints when standing. What is it, and what mustn't you forget?",
     "sec": "presentation",
     "teach": "NUTCRACKER: LEFT kidney vein between AORTA and the gut artery (SMA). THIN, fast-growing. BLOOD, flank left, PROTEIN only standing, VARICOCELE left; women: pelvic pain, varicose veins. DIAGNOSIS of EXCLUSION: narrow vein is common in healthy people. VARICOCELE: right side only/doesn't empty/new > 40: KIDNEY TUMOUR. SAME gate: gut squeezed (vomits after eating).",
     "options": [
      {
       "t": "Nutcracker syndrome, but only because infection, stone, inflammation and tumour have been ruled out",
       "ok": true,
       "why": "The picture alone would never be enough.",
       "ref": "Nutcracker chapter, glance (diagnosis of exclusion), overview (phenomenon vs syndrome), pearls"
      },
      {
       "t": "A kidney tumour",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "CT and ultrasound show no lump."
      },
      {
       "t": "IgA kidney illness",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Then crumpled cells, and after colds."
      },
      {
       "t": "Bilharzia, he must have bathed somewhere",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It isn't found in Bhutan. Ask about a journey, but it doesn't fit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stent?",
     "q": "A surgeon abroad suggests by e-mail a stent into the vein, 'then it's sorted'. What do you say?",
     "sec": "manage",
     "teach": "< 18 YEARS: WAIT 2 YEARS: most outgrow it: height ends, fat comes. WEIGHT: +3–5 kg; more calories. SPORT yes, with pauses, drink. PROTEIN standing: harmless; if a lot/long: ENALAPRIL small dose. STENT in the young: WANDERS into the HEART, for life. OPERATION only: severe pain, bleeds until pale, kidney gets worse.",
     "options": [
      {
       "t": "'No. He's 15: up to two years of patience, gain weight, sport with pauses. Most outgrow it'",
       "ok": true,
       "why": "The best operation of the year is the one that isn't done.",
       "ref": "Nutcracker chapter, manage (observation 2 years, weight gain), glance (children often outgrow), complications (stent migration)"
      },
      {
       "t": "Agree, the sooner the better",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A foreign body for 70 years, which can wander into the heart."
      },
      {
       "t": "Take out the left kidney",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The kidney is quite healthy. Only its gate is narrow."
      },
      {
       "t": "Strict bed rest until he's 18",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He'd lose muscles, friends and joy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More on the bones",
     "multi": true,
     "q": "What exactly do you agree with him and his parents? Select all that apply.",
     "sec": "followup",
     "teach": "FOOD: 3 meals + 2–3 snacks: +500 kcal: rice, butter, eggs, cheese, nuts, milk; weigh monthly. ASK: does he eat ON PURPOSE too little? (eating disorder!). SPORT: allowed. IRON/Hb every 3–6 months. URINE morning/evening, pressure half-yearly. DOPPLER yearly. TESTICLE: size yearly: smaller by > 20%: urologist. COME: clots, can't pass urine, pale.",
     "options": [
      {
       "t": "Two extra snacks a day with butter, eggs, cheese and nuts; weigh once a month",
       "ok": true,
       "why": "The fat pad pushes the gate open.",
       "ref": "Nutcracker chapter, manage (weight gain), patho (low BMI, narrow angle)"
      },
      {
       "t": "He may go on running, with pauses and enough to drink",
       "ok": true,
       "why": "A little red urine doesn't harm the kidney.",
       "ref": "Nutcracker chapter, manage (conservative), followup"
      },
      {
       "t": "Blood count, morning urine and pressure every six months, testicle size once a year",
       "ok": true,
       "why": "So that patience doesn't turn into forgetting.",
       "ref": "Nutcracker chapter, followup, complications (anaemia, varicocele infertility)"
      },
      {
       "t": "Iron tablets and antibiotics as a precaution",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Against nothing, and with side effects."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Red urine in others",
     "q": "In which of these four do you act this WEEK, even though it doesn't hurt?",
     "sec": "scenarios",
     "teach": "PAINLESS red urine > 40 YEARS + SMOKER = BLADDER CANCER until proven otherwise: camera + CT within 2 weeks, even if it was only ONCE, even with a blood thinner. DAYS: kidney inflammation: swelling, pressure, creatinine. WEEKS: child after sore throat, well. HARMLESS: beetroot, rifampicin (strip negative), period, long run (gone after 72 h).",
     "options": [
      {
       "t": "Man, 63, smoker, red urine just once, no pain, 'it's all right again now'",
       "ok": true,
       "why": "That's how bladder cancer introduces itself.",
       "ref": "Haematuria STANDARD (AUA/NICE); Nutcracker chapter, ddx (tumour), scenarios (adult varicocele)"
      },
      {
       "t": "Girl, 17, red urine during rifampicin, strip negative",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The medicine colours it. Explain it."
      },
      {
       "t": "Man, 25, red urine after a marathon, clear after two days",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Test once more, then finished."
      },
      {
       "t": "Woman, 30, burning, frequent, a little blood",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Bladder infection: treat it, check the urine afterwards."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Compares two glasses.</b></li><li>Blood in the urine: is it from the filter or the pipe? The microscope tells you.</li><li>Protein only in the evening, not in the morning: harmless in the young.</li><li>Thin, shot up, left side, worse standing: nutcracker. But first rule out the common things.</li><li>Under 18: gain weight and be patient. Painless red urine over 40: look for cancer.</li></ul>"
  });
})();
