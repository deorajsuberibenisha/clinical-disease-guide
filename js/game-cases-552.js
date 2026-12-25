/* Clinical Quest cases, set 552 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "gurgling-before-dawn-8m",
   "chapter": "selects-rolandic-epilepsy",
   "chapterTitle": "Self-limited epilepsy with centrotemporal spikes (SeLECTS, rolandic epilepsy)",
   "title": "Gurgling before dawn",
   "teaser": "Five in the morning, a gurgling from the children's bed. He's awake, looks at his mother, half his mouth's twitching, spit's running, and he can't say a word. Two minutes. Then: 'My tongue was asleep.' The family's already asked the astrologer. You ask: 'What exactly did his mouth do?'",
   "specialty": "Child neurology",
   "hue": 248,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What His Mouth Did",
   "diagnosis": "Self-limited epilepsy with centrotemporal spikes (rolandic epilepsy)",
   "patient": "Boy, 8 years, 26 kg",
   "setting": "Regional hospital children's clinic",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "88",
    "BP": "100/62"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The word epilepsy weighs heavily in a village. For this kind of it there's a sentence that hardly any other illness allows: 'It'll stop by itself.' But one must be sure that it IS this kind."
   },
   "objectives": [
    {
     "t": "Recognise the pattern from the story",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Decide who needs a picture and who a drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Turn fear into a plan",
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
   "intro": "<p><b>Third attack in eight months, always towards morning.</b> <b>Right half of the face twitches, he drools, can't speak, but hears everything.</b> Good at school. <b>Once the whole body shook.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "MINUTE by minute, best a mobile phone video: awake or asleep, first thing, side, face/arm, can he understand, speak, how long, afterwards; time of night; by day too?; SCHOOL: has reading, speech, behaviour got worse?; birth, head injury, meningitis; fever; family; pork, worms, nodules under the skin; headache in the morning, vomiting; sleep, tiredness; earlier drugs",
       "a": "<b>Always 1–2 hours before waking; tingles in the tongue first; understands everything; school steady; mother's cousin had 'the same as a child, now he's a driver'; no nodules.</b>",
       "k": "key",
       "min": 1,
       "why": "A cousin who outgrew it: half the prognosis is sitting in the family.",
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
       "t": "Nerves: face, strength, reflexes, walking on one line, writing; eye background; skin: pale/brown spots, nodules; head size; heart; reading aloud",
       "a": "<b>All normal; reads fluently.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal between attacks: that belongs to this kind.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "EEG after a short night, INCLUDING sleep",
       "tier": 1,
       "tat": 40,
       "a": "<b>High spikes over the middle and temple on the left, many times more in sleep; background normal.</b>",
       "k": "key",
       "why": "Awake it may look normal. In sleep it shows itself.",
       "sec": "invest"
      },
      {
       "t": "Sugar and calcium",
       "tier": 1,
       "tat": 5,
       "a": "<b>84; normal.</b>",
       "k": "key",
       "why": "Early in the morning, before breakfast: a low sugar's quickly excluded.",
       "sec": "invest"
      },
      {
       "t": "Picture of the brain (MRI, otherwise CT)",
       "tier": 2,
       "tat": 40,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "With a quite typical story it can be left out. Here tapeworm cysts are common, so the threshold's low.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The story",
     "q": "Face, tongue, spit, can't speak but understands, towards morning, 8 years old, otherwise healthy. What do you think of?",
     "sec": "glance",
     "teach": "ROLANDIC: 4–10 y (3–14), from sleep, half the face/tongue/throat, drool, speech blocked, aware, 1–3 min, sometimes generalises. Outgrown by ~16. DD: night terror (screams, doesn't know you, first third of the night), tapeworm cyst, tumour, low sugar.",
     "options": [
      {
       "t": "Self-limited childhood epilepsy: the spot in the brain that moves face and tongue fires briefly in sleep",
       "ok": true,
       "why": "'So nobody's put a curse on him?' 'No.'",
       "ref": "Rolandic epilepsy chapter, glance, presentation, ddx; duration and terror features STANDARD"
      },
      {
       "t": "A night terror",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then he'd scream and wouldn't recognise his mother."
      },
      {
       "t": "A stroke",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Not three times for two minutes, and then well."
      },
      {
       "t": "He was dreaming",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Dreams don't make half a face twitch."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When is it not this kind?",
     "q": "What would make you doubt it, and need a picture or neurologist soon?",
     "sec": "scenarios",
     "teach": "ATYPICAL: school/speech getting WORSE, many attacks by day, weakness lasting, abnormal exam, < 3 or > 14 y, morning headache/vomiting, always the same arm, nodules. → MRI, SLEEP EEG (ESES: spikes nearly all sleep: development slips: urgent). Endemic tapeworm: picture if at all in doubt.",
     "options": [
      {
       "t": "If he got worse at school or in speaking, had many attacks by day, or if an arm stayed weak",
       "ok": true,
       "why": "The report book's a neurological test as well.",
       "ref": "Rolandic epilepsy chapter, ddx, invest (MRI only if atypical), scenarios and pearls (school decline)"
      },
      {
       "t": "That it comes only at night",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "That's just what's typical."
      },
      {
       "t": "That a cousin had it too",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "That fits, and is comforting."
      },
      {
       "t": "That he can hear everything during it",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "That belongs to it as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablets?",
     "q": "Three attacks in eight months, all short, all at night. Does he need a drug?",
     "sec": "manage",
     "teach": "OFTEN NO: rare, short, at night: explain + safety, decide together. YES: frequent, by day, long, generalised repeatedly, great fear. LEVETIRACETAM 10 mg/kg × 2 = 250 mg × 2, up to 20–30 mg/kg × 2 (mood!); lamotrigine slowly (rash). Carbamazepine works, may worsen a few: school/EEG. Off after ~2 years free.",
     "options": [
      {
       "t": "Not necessarily. We decide together: with few, short night attacks one may wait. If there are more: levetiracetam 250 mg twice daily",
       "ok": true,
       "why": "The parents choose waiting, with a plan on the wall.",
       "ref": "Rolandic epilepsy chapter, glance, manage, drugs and pearls (treating every child); dose per kilo STANDARD"
      },
      {
       "t": "Yes, always and for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "For an illness that ends at fourteen."
      },
      {
       "t": "Levetiracetam 2,500 mg twice daily",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A nought too many: ten times as much."
      },
      {
       "t": "Phenobarbital, that's always there",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It'd take his attention from him at school."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At five in the morning",
     "q": "What do the parents do during an attack?",
     "sec": "scenarios",
     "teach": "SIDE, clock, nothing in the mouth, don't hold down, wipe the spit, stay. > 5 MINUTES or one after another: RESCUE: midazolam into the cheek 0.3 mg/kg ≈ 7.5 mg, or diazepam rectally 0.5 mg/kg (max 10 mg), and hospital. First > 5 min, injured, doesn't wake, fever: hospital.",
     "options": [
      {
       "t": "On his side, look at the clock, put nothing in his mouth, stay with him. Over five minutes: the rescue drug and off to hospital",
       "ok": true,
       "why": "It's now on the wall beside the bed, with a drawing.",
       "ref": "Rolandic epilepsy chapter, scenarios (safety advice); first-aid and rescue doses STANDARD"
      },
      {
       "t": "A spoon between his teeth",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Teeth break, and he bites whoever's helping."
      },
      {
       "t": "Hold him firmly until it stops",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It'll stop without that, and he could get hurt."
      },
      {
       "t": "Water in his face and to drink",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In that minute he can't swallow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Living with it",
     "multi": true,
     "q": "What do you tell parents and school? Select all.",
     "sec": "populations",
     "teach": "OUTGROWN by 14–16 in nearly all. SCHOOL normal, sport yes. WATER: swim/bathe only with somebody beside him; no climbing high without a rope; fire, bukhari guard. SLEEP regular. Learning: watch reading/attention, check yearly. Not infectious, no curse: teacher's words count. Bike with helmet. Return: 6 months.",
     "options": [
      {
       "t": "'He'll very probably outgrow it by the time he's sixteen'",
       "ok": true,
       "why": "The mother has it repeated. Then once more for the grandmother.",
       "ref": "Rolandic epilepsy chapter, glance (remits by adolescence)"
      },
      {
       "t": "School and sport as usual, but in the water always with a grown-up beside him",
       "ok": true,
       "why": "Two minutes are too long under water.",
       "ref": "Rolandic epilepsy chapter, scenarios (safety advice); water rule STANDARD"
      },
      {
       "t": "Tell the teacher what it is and what to do, and ask how he's learning",
       "ok": true,
       "why": "So that he isn't 'the boy with the spirit'.",
       "ref": "Rolandic epilepsy chapter, populations (learning concerns: school support)"
      },
      {
       "t": "Keep him at home until it's over",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That'd be six or more years at home."
      },
      {
       "t": "Keep it secret in the village",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "A secret grows into a curse by itself."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Child 4–10, towards morning, half the face twitches, drools, can't speak, hears everything: rolandic epilepsy.</b></li><li>EEG in SLEEP. Picture if anything doesn't fit, sooner where tapeworm's common.</li><li>Few short attacks: often no drug. It's outgrown.</li><li>Worse at school: sleep EEG and neurologist soon.</li></ul>"
  });

  add({
   "id": "spots-one-can-feel-46m",
   "chapter": "cutaneous-small-vessel-vasculitis",
   "chapterTitle": "Cutaneous small-vessel vasculitis (leukocytoclastic vasculitis, adult IgA vasculitis)",
   "title": "Spots one can feel",
   "teaser": "Close your eyes and stroke his shin: small, firm bumps, like braille. They're dark red and don't fade under the glass. 'An allergy, cetirizine.' Perhaps. But the same small vessels are in the kidney too, and that one doesn't itch and doesn't hurt. A paper strip knows.",
   "specialty": "Dermatology / Internal medicine",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read by Touch",
   "diagnosis": "Small-vessel vasculitis of the skin after an antibiotic",
   "patient": "Man, 46 years, 66 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.1 °C",
    "BP": "132/84",
    "Pulse": "80",
    "RR": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Most often it's over in three weeks. But there are two that look alike: a blood poisoning that kills in hours, and a kidney that's being destroyed in silence."
   },
   "objectives": [
    {
     "t": "Exclude the deadly look-alikes first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Always ask the kidney",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat as strongly as needed, no more",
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
   "intro": "<p><b>Red-purple spots on both lower legs for four days</b>, burning, new ones every day. <b>Cefuroxime for a cough, begun eleven days ago.</b> Feels quite well.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, new crops; FEVER, shivers, headache, unwell?; new DRUGS in the last 3 weeks (antibiotic, painkiller, allopurinol, herbal); infection before; JOINTS, BELLY pain, blood in stool; URINE: dark, foams; nose/lung blood, sinuses, numb foot; white fingers, dry eyes; injections, transfusion, hepatitis; weight, sweats; standing work",
       "a": "<b>Drug begun 7 days before the first spots; ankles ache; no belly pain; urine not looked at; cough gone.</b>",
       "k": "key",
       "min": 1,
       "why": "7–14 days after a new drug: that's how long the defence takes.",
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
       "t": "GLASS test; bumps or flat; where: lower leg (standing), above the belt?; blisters, black, ulcers, net pattern; how ill; neck; joints; belly; foot lift, feeling; nose, lungs; heart: murmur; nodes; pressure",
       "a": "<b>Raised, don't fade, only below the knees; no black; neck free; feet strong; no murmur; feels well.</b>",
       "k": "key",
       "min": 1,
       "why": "Flat and spread over everything: platelets. Raised and below: vessels.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "URINE strip and sediment, creatinine",
       "tier": 1,
       "tat": 5,
       "a": "<b>Blood +, protein trace, no casts; 0.9.</b>",
       "k": "key",
       "why": "The most important test of the day. And again every week or two.",
       "sec": "invest"
      },
      {
       "t": "Blood count with platelets, INR, CRP, ALT",
       "tier": 1,
       "tat": 10,
       "a": "<b>268; 1.0; 24; normal.</b>",
       "k": "key",
       "why": "Platelets normal: it isn't a lack of them.",
       "sec": "invest"
      },
      {
       "t": "Skin sample from a fresh spot (24–48 h), second piece for immunofluorescence",
       "tier": 2,
       "tat": 20,
       "a": "<b>Neutrophils and debris around small vessels; no IgA.</b>",
       "k": "key",
       "why": "The second piece not into formalin. IgA would mean: watch the kidney longer.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis B and C, HIV, ANA, ANCA, C3/C4; chest X-ray",
       "tier": 2,
       "tat": 20,
       "a": "<b>All negative or normal.</b>",
       "k": "key",
       "why": "Widely at the first episode in an adult, once.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Under the glass",
     "q": "The spots don't fade under the glass. What do you ask yourself first of all?",
     "sec": "pearls",
     "teach": "ILL + fever + purpura = MENINGOCOCCUS until disproved: ceftriaxone 2 g IV at once, fluids. Then PLATELETS (flat, gums, nose). Then: endocarditis (murmur), clot/embolus (black toes). WELL + raised + lower legs: vasculitis.",
     "options": [
      {
       "t": "Is he ill, has he fever or a stiff neck? Then ceftriaxone before anything else. And how many platelets does he have?",
       "ok": true,
       "why": "Thirty seconds that one always gives oneself.",
       "ref": "Small-vessel vasculitis chapter, ddx, populations (febrile purpura) and pearls (missing sepsis); drug dose STANDARD"
      },
      {
       "t": "Which cream suits him",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That's a question for later, much later."
      },
      {
       "t": "Whether he's got a cat",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Fleas itch, and fade at the edge."
      },
      {
       "t": "Nothing, it's an allergy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That word has cost lives."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The paper strip",
     "q": "Urine: blood +, protein trace, creatinine normal. What do you make of it?",
     "sec": "scenarios",
     "teach": "KIDNEY: repeat in days, then every 1–2 weeks × 4–8, monthly to 6 months (IgA longest); PRESSURE too. NEPHROLOGIST/biopsy: protein ≥ 0.5 g/day (with blood: refer now; biopsy if it stays > 4 weeks), red-cell casts, creatinine ↑, pressure ↑: SOON (ANCA!). Protein/creatinine ratio.",
     "options": [
      {
       "t": "Repeat it in a few days with a measured protein, and then regularly for months. If protein or creatinine rise: kidney doctor, soon",
       "ok": true,
       "why": "He's given a box of strips and a table.",
       "ref": "Small-vessel vasculitis chapter, glance, scenarios (haematuria + proteinuria), pearls (dip every visit); schedule STANDARD"
      },
      {
       "t": "A trace is nothing",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can be the first word of a long sentence."
      },
      {
       "t": "A bladder infection: ciprofloxacin",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He's got no complaints, and enough new drugs."
      },
      {
       "t": "Dialysis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "His creatinine's 0.9: the kidney's working."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What helps",
     "q": "He's well, only skin and ankles. What do you do?",
     "sec": "manage",
     "teach": "STOP the trigger (cefuroxime), note it. LEGS UP, compression (pulses ok), rest; cetirizine 10 mg for itch; paracetamol. Over in 3–4 weeks. STAYS/returns: COLCHICINE 0.5 mg × 2 (kidney, clarithromycin!); DAPSONE 50–100 mg after G6PD. BLISTERS/ulcers: prednisolone 0.5 mg/kg ≈ 30 mg, 3–6 weeks. Kidney/nerve/bowel: more, specialist.",
     "options": [
      {
       "t": "Stop cefuroxime, legs up, compression stockings, cetirizine 10 mg if it itches. Colchicine if it goes on",
       "ok": true,
       "why": "After two weeks only brown shadows remain.",
       "ref": "Small-vessel vasculitis chapter, glance, manage, drugs, scenarios (stop drug, supportive); doses STANDARD"
      },
      {
       "t": "Prednisolone 60 mg for three months",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A cannon for spots that go by themselves."
      },
      {
       "t": "Go on with cefuroxime to the end",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The cough's gone, the trigger should go too."
      },
      {
       "t": "Dapsone at once without a test",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With G6PD deficiency his blood would break down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The second man",
     "q": "The next one: 60, the same spots, but C4 very low, numb feet, hepatitis C positive. What has he got?",
     "sec": "scenarios",
     "teach": "CRYOGLOBULINAEMIA (hepatitis C): purpura, joints, nerves, kidney; C4 ↓↓. Blood kept WARM (37 °C) to the lab. TREAT the virus: sofosbuvir/velpatasvir 12 weeks; severe: rituximab. Also: numb/drop foot + ANCA + nose/lungs: prednisolone 1 mg/kg today, specialist.",
     "options": [
      {
       "t": "Proteins that clump in the cold, driven by hepatitis C. Cure the virus and the vessels calm down",
       "ok": true,
       "why": "Twelve weeks of tablets against twenty years of a virus.",
       "ref": "Small-vessel vasculitis chapter, scenarios (low C4, HCV); antiviral regimen STANDARD"
      },
      {
       "t": "An allergy to socks",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Socks don't lower C4 or make feet numb."
      },
      {
       "t": "Diabetes of the feet",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The numbness perhaps, but not spots and C4."
      },
      {
       "t": "The same as the first, cetirizine",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The word 'same' would cost him his kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to come",
     "multi": true,
     "q": "What does the first man come back for, the same day? Select all.",
     "sec": "presentation",
     "teach": "SAME DAY: fever/unwell; belly cramps, blood in stool; dark/little/foaming urine, legs + face swollen; coughs blood; foot drops; black or blistered spots; above the belt quickly. ALLERGY note: 'cefuroxime 2026, vasculitis': avoid; other cephalosporins by advice. No further search if a single episode + normal tests; returns: cancer, blood disease.",
     "options": [
      {
       "t": "Dark or foaming urine, or swelling round the eyes",
       "ok": true,
       "why": "The quiet one speaks only through its water.",
       "ref": "Small-vessel vasculitis chapter, glance, presentation; same-day signs STANDARD"
      },
      {
       "t": "Strong belly cramps or blood in the stool",
       "ok": true,
       "why": "The same vessels are in the bowel as well.",
       "ref": "Small-vessel vasculitis chapter, presentation (abdominal pain)"
      },
      {
       "t": "Fever, or spots turning black or blistering",
       "ok": true,
       "why": "Then it's a different, quicker story.",
       "ref": "Small-vessel vasculitis chapter, populations, presentation (ulcers); alarm signs STANDARD"
      },
      {
       "t": "Two new spots after a day of standing",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "That happens in the first weeks. Legs up."
      },
      {
       "t": "Brown shadows that remain",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Traces of old blood. They fade over months."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Raised spots on the lower legs that don't fade: small-vessel vasculitis. First exclude sepsis and lack of platelets.</b></li><li>Urine strip at every visit, for months.</li><li>Stop the new drug, legs up. Colchicine if it stays, dapsone only after G6PD.</li><li>Low C4 + hepatitis C: treat the virus.</li></ul>"
  });

  add({
   "id": "nobody-asked-the-father-31m",
   "chapter": "paternal-perinatal-depression",
   "chapterTitle": "Paternal perinatal depression",
   "title": "Nobody asked the father",
   "teaser": "At the vaccination everyone asks: 'And how are you?' They mean the mother. He stands beside her holding the bag. His stomach's been burning for weeks, he works until ten, he drinks a bit more, he's snapped at the baby and frightened himself. You turn to him: 'And you?'",
   "specialty": "Mental health / Mother and child health",
   "hue": 214,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "'And You?'",
   "diagnosis": "Depression in a new father",
   "patient": "Man, 31 years, 64 kg",
   "setting": "Mother and child clinic, four-month vaccination",
   "vitals": {
    "BP": "128/82",
    "Pulse": "78",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Men seldom say 'I'm sad'. They say 'stomach', 'work' and 'leave me alone'. When both parents are low there's nobody left in the house to pick the baby up."
   },
   "objectives": [
    {
     "t": "Recognise low mood in its male disguise",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask about death and violence, both",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the family as one",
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
   "intro": "<p><b>Four months a father.</b> <b>Stomach pains, irritable, sleeps badly even when the baby's sleeping.</b> <b>Three beers every evening.</b> His wife's <b>being treated for depression</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE: 'Many fathers go through a hard time. How about you?'; joy, sleep when the baby sleeps, appetite, guilt, anger; DEATH: thoughts, plan, means; the BABY: thoughts of harming, has he shaken?; VIOLENCE: ever hit, been hit; alcohol (AUDIT-C), drugs, gambling; money, loan, work; earlier depression, mania; birth: was he afraid?; wife; who helps; thyroid, weight; STOMACH: black stool, painkillers",
       "a": "<b>No joy since the birth; lies awake; 'sometimes I think they'd be better off without me', no plan; never hit; left the room when he got angry; about 35 units a week; a loan; saw his wife bleed heavily.</b>",
       "k": "key",
       "min": 1,
       "why": "He left the room. That was a good decision. Tell him so.",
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
       "t": "Belly, colour, thyroid, tremor, liver; how he looks at the baby; how the three stand together; mood, speed, hope",
       "a": "<b>Belly soft; no tremor; he holds the baby safely and looks past it.</b>",
       "k": "key",
       "min": 1,
       "why": "'Looks past it': that's a finding too.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "EPDS (for fathers from 10 points; some use lower)",
       "tier": 1,
       "tat": 10,
       "a": "<b>17; item 10 'sometimes'.</b>",
       "k": "key",
       "why": "The same sheet as for mothers. Look at item 10 oneself, every time.",
       "sec": "invest"
      },
      {
       "t": "AUDIT for alcohol",
       "tier": 1,
       "tat": 5,
       "a": "<b>13.</b>",
       "k": "key",
       "why": "Harmful drinking: from 8 on one talks about it.",
       "sec": "invest"
      },
      {
       "t": "TSH, blood count, ALT",
       "tier": 2,
       "tat": 10,
       "a": "<b>Normal; 14.1; 48.</b>",
       "k": "key",
       "why": "One time, then it's settled.",
       "sec": "invest"
      },
      {
       "t": "Gastroscopy",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not needed at present.</b>",
       "k": "key",
       "why": "No alarm sign. Helicobacter test and less beer first.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'And you?'",
     "q": "How do you ask him?",
     "sec": "glance",
     "teach": "~1 in 10 fathers, most 3–6 months after birth; if mother depressed: far more. DISGUISE: irritable, withdrawn, works late, drinks, stomach, back. Ask EVERY partner at pregnancy visit + vaccinations. Alone. Normalise.",
     "options": [
      {
       "t": "'One in ten fathers gets really low after a birth. Many notice it as anger or stomach ache. How is it with you?'",
       "ok": true,
       "why": "He puts the bag down. For the first time this morning.",
       "ref": "Paternal depression chapter, glance, presentation and pearls (only asking mothers); timing STANDARD"
      },
      {
       "t": "'You're helping your wife, I hope?'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "One more who only wants something from him."
      },
      {
       "t": "Nothing, he's here only as company",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's just how one overlooks one in ten."
      },
      {
       "t": "'Men have it easier, don't they?'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The bag stays in his hand."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hard question",
     "q": "'They'd be better off without me.' What now?",
     "sec": "scenarios",
     "teach": "ASK DIRECTLY: 'Do you think of killing yourself?' plan, means (rope, pesticide, medicine), when, earlier try, what holds you; harm to the baby/wife? HIGH (plan + means/intent): not alone, psychiatry TODAY. LOW: safety plan, means away, person, number (112), visit ≤ 1 week. Asking doesn't give ideas.",
     "options": [
      {
       "t": "'When you think that: do you also think of killing yourself? Have you thought about how?'",
       "ok": true,
       "why": "'Not how. Only that it'd be quiet.' And he goes on talking.",
       "ref": "Paternal depression chapter, invest (suicide risk), scenarios (suicidal thoughts: urgent assessment); questions STANDARD"
      },
      {
       "t": "'You mustn't say that, you've got a child'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Now he won't say it any more. That's all."
      },
      {
       "t": "Go over it, so as not to give him ideas",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He already has it. Asking makes it smaller."
      },
      {
       "t": "Write it in the notes and give a date in six weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Six weeks are long for this sentence."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "EPDS 17, no plan, three beers every evening. What do you offer?",
     "sec": "manage",
     "teach": "TALK therapy (CBT/interpersonal, 8–12) + SSRI if moderate–severe: FLUOXETINE 20 mg mornings (or sertraline 50 mg), 4–6 weeks, ≥ 6–9 months after well; first 2 weeks restless: ring; ask MANIA before. ALCOHOL: brief talk, no withdrawal signs: down by steps; thiamine. No benzodiazepine, no amitriptyline (overdose). Naproxen/aspirin + SSRI: stomach bleed.",
     "options": [
      {
       "t": "Regular talks, and with this severity fluoxetine 20 mg in the morning as well. And together a plan for fewer beers",
       "ok": true,
       "why": "In week five he laughs because the baby's sneezing.",
       "ref": "Paternal depression chapter, glance (CBT ± SSRI), manage, drugs, scenarios (heavy drinking); dose and duration STANDARD"
      },
      {
       "t": "Diazepam for sleep",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With beer, a loan and dark thoughts."
      },
      {
       "t": "Omeprazole and a holiday",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The stomach's the messenger, not the message."
      },
      {
       "t": "First stop drinking for six months, then treat the mood",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Both hold each other up. Both at once."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Both parents",
     "q": "His wife's being treated as well. What does that mean for the baby?",
     "sec": "populations",
     "teach": "BOTH low = baby's risk doubled: attachment, feeding, injuries. JOINT plan: one visit for three; who gets up when (4–5 h of sleep at a stretch each); grandmother; health worker at home weekly; growth, smile, eye contact. CRYING plan: put him safely in the cot, go out, 5–10 min, ring. NEVER shake.",
     "options": [
      {
       "t": "One plan for all three: who sleeps when, who comes to help, and what one does when the crying gets too much: put him down safely and go out of the room",
       "ok": true,
       "why": "'Like I did.' 'Exactly like you did.'",
       "ref": "Paternal depression chapter, populations (both depressed: joint plan), pearls (assess both); crying plan STANDARD"
      },
      {
       "t": "The baby notices nothing at four months",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At four months he's reading faces all day long."
      },
      {
       "t": "Take the baby away for safety's sake",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "There's no violence. There's exhaustion."
      },
      {
       "t": "The mother should do more so that he can rest",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's just climbing out of her own hole."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before he goes",
     "multi": true,
     "q": "What do you arrange today? Select all.",
     "sec": "scenarios",
     "teach": "DATE ≤ 7 days, name + number. MEANS: pesticide out of the house, ropes, tablets with the sister. BIRTH he saw (bleeding): nightmares? trauma. LOAN: social worker/bank. STOMACH: H. pylori, no ibuprofen. PATERNITY leave/boss. Holding/bathing the baby 10 min daily. VIOLENCE arises: protect mother + child first.",
     "options": [
      {
       "t": "An appointment within the week, and a number that's answered at night too",
       "ok": true,
       "why": "Not 'get in touch if need be'. A day and a time.",
       "ref": "Paternal depression chapter, scenarios (urgent assessment); follow-up timing STANDARD"
      },
      {
       "t": "Pesticide and tablets out of the house, together with his brother",
       "ok": true,
       "why": "Dark hours pass, if nothing's within reach.",
       "ref": "Paternal depression chapter, invest (suicide risk); means safety STANDARD"
      },
      {
       "t": "Ten minutes a day with the baby alone: bathing, carrying, singing",
       "ok": true,
       "why": "Not a duty on top, but a medicine.",
       "ref": "Paternal depression chapter, manage (family support); bonding time STANDARD"
      },
      {
       "t": "Tell his boss everything so that he looks after him",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Only if he wants that himself."
      },
      {
       "t": "Tell him to pull himself together for his wife",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He's been doing that for four months."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>About one father in ten becomes depressed after a birth. It often shows itself as anger, work, alcohol or stomach ache.</b></li><li>Ask every partner, alone. Ask directly about death.</li><li>Talks, SSRI if need be, alcohol along with it.</li><li>If both parents are ill: one plan for three.</li></ul>"
  });

  add({
   "id": "scabies-for-the-fourth-time-5f",
   "chapter": "papular-urticaria",
   "chapterTitle": "Papular urticaria (insect bite hypersensitivity)",
   "title": "Scabies for the fourth time",
   "teaser": "Permethrin three times, the whole family, all the bedding boiled. And again she's scratching herself bloody. But only she. Nobody else. Look: the bumps sit in rows of three, on the shins and round the waist, none between the fingers. And who sleeps at the foot of her bed? 'Dobu,' she says. The dog.",
   "specialty": "Dermatology / Child health",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About Dobu",
   "diagnosis": "Papular urticaria from flea bites",
   "patient": "Girl, 5 years, 17 kg",
   "setting": "Basic health unit",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "96"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "'Then everybody would have it!' say the parents, and that's just why it isn't believed. They all get bitten. Only she answers so loudly."
   },
   "objectives": [
    {
     "t": "Tell it from scabies by place and family",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the itch, and the dog",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Explain why only she",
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
   "intro": "<p><b>Itchy bumps in crops for three months.</b> <b>Treated for scabies three times without success.</b> <b>Nobody else in the house itches.</b> One spot now has a <b>honey-yellow crust</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Who else itches?; night or evening; new crops when: summer, after visiting, after the cowshed; where does she sleep: floor, mattress, with animals; dog, cat, hens; holiday; earlier treatment, creams from the shop; fever; asthma, eczema; swells up, breathless after bites?; bleeding, bruises",
       "a": "<b>Only she; worse since the dog's been sleeping on her bed; new ones each morning; a cream 'with something strong in it' for weeks.</b>",
       "k": "key",
       "min": 1,
       "why": "New ones every morning: whoever's biting lives in the bed.",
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
       "t": "WHERE: arms, legs, waist (elastic) / or finger webs, wrists, nipples, genitals, soles; groups, rows; a little dot in the middle; BURROWS with magnifying glass; crust, pus, warm; nodes; thin skin from the cream; MOTHER'S hands too",
       "a": "<b>Firm bumps in groups of three with a central dot, on shins, forearms, waist; no burrows; finger webs free; mother's hands clean; one yellow crust.</b>",
       "k": "key",
       "min": 1,
       "why": "Finger webs free + family free: that's not scabies.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the bed, the dog and the seams of the mattress",
       "tier": 1,
       "tat": 10,
       "a": "<b>Black crumbs that turn red on wet paper; fleas on the dog.</b>",
       "k": "key",
       "why": "Flea dirt is digested blood. The test costs one sheet of paper.",
       "sec": "invest"
      },
      {
       "t": "Skin scraping under the microscope",
       "tier": 2,
       "tat": 10,
       "a": "<b>No mite, no egg.</b>",
       "k": "key",
       "why": "Useful where one's still in doubt.",
       "sec": "invest"
      },
      {
       "t": "Allergy blood tests",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "They don't know any more than the dog.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not scabies",
     "q": "What tells you after three treatments that it isn't scabies?",
     "sec": "scenarios",
     "teach": "SCABIES: burrows, finger webs, wrists, genitals (babies: soles, scalp), NIGHT itch, FAMILY itches. PAPULAR URTICARIA: 2–10 y, rows/groups, central dot, legs/arms/waist, only one. Chickenpox: blisters + fever, different stages. Hives: gone within 24 h.",
     "options": [
      {
       "t": "No burrows, finger webs free, nobody else itches, and the bumps sit in rows with a dot in the middle",
       "ok": true,
       "why": "Three signs that are already there without a microscope.",
       "ref": "Papular urticaria chapter, glance, presentation, ddx, scenarios and pearls (repeated scabies treatment)"
      },
      {
       "t": "That it itches",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Scabies and bites both itch."
      },
      {
       "t": "That permethrin didn't work: so resistant mites",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Before the mite's resistant, the diagnosis is wrong."
      },
      {
       "t": "Her age",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Mites don't ask how old one is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Why only she?'",
     "q": "The father: 'If it were fleas we'd all have it!' What do you answer?",
     "sec": "glance",
     "teach": "ALL are bitten; SHE is sensitised (delayed reaction): the rest have grown used to it. One new bite can make OLD spots flare up. Mostly OUTGROWN by ~7–10. Not dirt, not infectious.",
     "options": [
      {
       "t": "'You all get bitten. Her skin has learnt to shout, yours keeps quiet by now. In a few years hers will too'",
       "ok": true,
       "why": "He looks at the dog. Then at his own legs.",
       "ref": "Papular urticaria chapter, glance, scenarios (parents doubt bites); course STANDARD"
      },
      {
       "t": "'You must have a dirty house'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Fleas come into the cleanest house, on four legs."
      },
      {
       "t": "'Her blood's sweeter'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A nice story, but it helps nobody."
      },
      {
       "t": "'It's an allergy to milk'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then you'd be taking her milk away for nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The itch",
     "q": "17 kg. What does she get for the itch and the one crust?",
     "sec": "drugs",
     "teach": "CETIRIZINE 2–5 y: 2.5 mg × 2 or 5 mg evening. HYDROCORTISONE 1% (moderate on legs) × 1–2, 5–7 days on new spots, no strong cream. CRUST = impetigo: mupirocin × 3, 5 days; many/fever: cefalexin 25 mg/kg × 2 = 425 mg × 2. Short nails, cool cloth. No antihistamine cream. Scabies cream: not again.",
     "options": [
      {
       "t": "Cetirizine 5 mg in the evening, a mild steroid cream for a week on the new spots, mupirocin on the crust",
       "ok": true,
       "why": "That night only the dog scratches.",
       "ref": "Papular urticaria chapter, glance, drugs, scenarios (impetigo) and pearls (long potent steroid); doses STANDARD"
      },
      {
       "t": "Permethrin for the fourth time",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It irritates the skin, and the fleas are laughing."
      },
      {
       "t": "Go on with the strong cream from the shop",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Thin skin, and through it the next germ."
      },
      {
       "t": "Cetirizine 50 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much: she wouldn't wake properly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dobu",
     "q": "What ends it?",
     "sec": "pearls",
     "teach": "ANIMAL: vet flea drops/tablet, monthly, ALL animals (cat: NO permethrin: deadly!). HOUSE same day: wash bedding ≥ 60 °C, dry in the sun/hot, vacuum/sweep cracks, mattress; again after 2 weeks (pupae hatch for weeks). Dog's bed elsewhere. BEDBUGS: seams, bed away from the wall. Mosquito net, long sleeves; repellent.",
     "options": [
      {
       "t": "Treat the dog against fleas, wash all bedding hot on the same day, clean the cracks, and all of it again after two weeks",
       "ok": true,
       "why": "He doesn't have to go. He only gets his own blanket.",
       "ref": "Papular urticaria chapter, manage (prevention), pearls (ignoring pets); steps STANDARD"
      },
      {
       "t": "Only creams, the dog's got nothing to do with it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then see each other again in May."
      },
      {
       "t": "Spray pesticide from the field in the bedroom",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That doesn't only poison fleas."
      },
      {
       "t": "Give the dog away and do nothing else",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The next generation's already in the cracks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Looking again",
     "multi": true,
     "q": "When does she come back, and what do you teach? Select all.",
     "sec": "ddx",
     "teach": "COME: warm/red/pus/fever; dark urine, puffy face in the weeks after impetigo, up to 6 (kidney); FAMILY starts to itch (scabies after all); blisters on mucosa; weight. SWELLS up/breathless after a sting: adrenaline 0.01 mg/kg = 0.17 mg IM. Brown marks fade over months: sun protection. School: not infectious.",
     "options": [
      {
       "t": "If a spot turns hot, weeps or she gets a fever",
       "ok": true,
       "why": "The scratched door's open to germs.",
       "ref": "Papular urticaria chapter, scenarios (impetigo); alarm signs STANDARD"
      },
      {
       "t": "If the others begin to itch too, or spots appear between the fingers: look again for scabies",
       "ok": true,
       "why": "A diagnosis may change, if the skin does.",
       "ref": "Papular urticaria chapter, ddx and scenarios (burrows, family itch: scabies)"
      },
      {
       "t": "Tell her that the brown marks fade, but only over months",
       "ok": true,
       "why": "At school they're already asking about them.",
       "ref": "Papular urticaria chapter, presentation (post-inflammatory pigmentation); time STANDARD"
      },
      {
       "t": "Keep her out of kindergarten until it's all gone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It isn't infectious. The fleas stay at home."
      },
      {
       "t": "A blood test every month",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "She's got enough bites already, and it'd show nothing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Itchy bumps in rows, central dot, only one child in the family, finger webs free: bites, not scabies.</b></li><li>All are bitten, only she reacts. It's outgrown.</li><li>Cetirizine, a mild steroid briefly, mupirocin on crusts.</li><li>Treat animal, bed and cracks on the same day, again after two weeks. Never permethrin on cats.</li></ul>"
  });

  add({
   "id": "the-nail-in-two-colours-59f",
   "chapter": "onychomycosis",
   "chapterTitle": "Onychomycosis (fungal nail infection)",
   "title": "The nail in two colours",
   "teaser": "'Please, something for my toenails.' The big toe's thick, yellow and crumbly. The prescription's quickly written, twelve weeks. She's already putting her sock back on when you see the other foot: a brown stripe in the nail that's wider at the bottom than at the top. 'That? That's been there since spring. It doesn't hurt.'",
   "specialty": "Dermatology / Primary care",
   "hue": 42,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Other Foot",
   "diagnosis": "Nail fungus on one foot, suspected melanoma under the nail on the other",
   "patient": "Woman, 59 years, 61 kg",
   "setting": "District hospital outpatient clinic",
   "vitals": {
    "BP": "136/82",
    "Pulse": "70",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every second thick nail isn't fungus at all. And one in thousands of stripes is something she could die of, and that's treated for a year as 'fungus' or 'a bruise' before anybody cuts into it."
   },
   "objectives": [
    {
     "t": "Prove the fungus before twelve weeks of tablets",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the stripe that's no fungus",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look after a diabetic foot as a whole",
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
   "intro": "<p><b>Thick yellow nails on the right foot for years</b>, shoes press. <b>Type 2 diabetes.</b> Takes <b>metformin, metoprolol and in the evening amitriptyline</b> for her feet.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which nails, since when; itching between the toes; shoes, wet field, running, injury; psoriasis: elbows, scalp, family; the STRIPE: since when, WIDER?, colour, injury, one nail or many; melanoma in the family; DIABETES: feeling, sores; liver, alcohol, hepatitis; heart; drugs; earlier treatment",
       "a": "<b>Three toes on the right; itches between the toes; no psoriasis. Left big toe: stripe since April, 'at first thin as a thread', no injury; liver healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "From a thread to 5 mm in eight months: that's growth.",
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
       "t": "ALL twenty nails; thick, crumbs beneath, lifted, dots; stripe: width in mm, at the root wider?, edges, several shades, colour on the SKIN round it (Hutchinson); web spaces, soles; pulses, monofilament, sores; elbows, scalp; groin nodes",
       "a": "<b>Right: thick, crumbs, white scaling between the toes. Left: stripe 5 mm, wider at the root, two browns, brown also on the cuticle. Monofilament: 3 of 10 not felt; pulses good.</b>",
       "k": "key",
       "min": 1,
       "why": "Colour on the skin beside the nail: the most serious sign.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Crumbs from under the RIGHT nail: KOH and culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Threads; Trichophyton rubrum.</b>",
       "k": "key",
       "why": "Cut far back, crumbs from beneath. Negative once doesn't exclude: repeat.",
       "sec": "invest"
      },
      {
       "t": "Sample from the ROOT of the left nail (matrix), whole width of the stripe",
       "tier": 1,
       "tat": 30,
       "a": "<b>Melanoma in situ.</b>",
       "k": "key",
       "why": "Clipping the nail isn't enough: the origin's at the root.",
       "sec": "invest"
      },
      {
       "t": "ALT, blood count, creatinine, HbA1c",
       "tier": 1,
       "tat": 10,
       "a": "<b>22; normal; 0.8; 8.1%.</b>",
       "k": "key",
       "why": "Terbinafine not with a sick liver.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The stripe",
     "q": "One nail, brown stripe, 5 mm, wider at the root, colour on the cuticle. What do you do?",
     "sec": "scenarios",
     "teach": "MELANOMA until disproved: ONE nail, > 3 mm, growing, irregular, wider at the root, skin coloured (Hutchinson), 50–70 y; thumb/big toe; common form in Asian people. → MATRIX biopsy within ≤ 2 weeks. Harmless: many nails, thin, even; bruise: grows OUT with the nail (~1.5 mm/month).",
     "options": [
      {
       "t": "To the dermatologist or surgeon within two weeks for a sample from the root of the nail",
       "ok": true,
       "why": "A stripe that gets broader is never waited for.",
       "ref": "Onychomycosis chapter, ddx (subungual melanoma), scenarios (pigmented band widening: biopsy); criteria and time STANDARD"
      },
      {
       "t": "Treat both feet with terbinafine, then look",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In twelve weeks it's a millimetre deeper."
      },
      {
       "t": "A bruise, it'll grow out",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A bruise moves forward. This stripe comes from the back."
      },
      {
       "t": "Send in nail clippings for fungus",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They'd say 'no fungus', and nothing about the root."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other foot",
     "q": "And the right one: thick, yellow, crumbly. Prescribe tablets at once?",
     "sec": "pearls",
     "teach": "~HALF of thick nails aren't fungus: PSORIASIS (dots, oil spots), pressure, age, lichen planus. PROVE: KOH + culture/PCR before tablets. Not everyone needs treatment: pain, DIABETES, cellulitis, wish. Diabetic: yes, because sores arise beneath.",
     "options": [
      {
       "t": "First crumbs under the microscope. Only when the fungus is proved is it worth twelve weeks",
       "ok": true,
       "why": "One in two would swallow it for nothing.",
       "ref": "Onychomycosis chapter, glance, invest and pearls (treating without confirmation); who to treat STANDARD"
      },
      {
       "t": "Yes, one can see it's fungus",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "One sees thick. The microscope sees fungus."
      },
      {
       "t": "Pull the nail",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A wound on a diabetic toe, and it comes back."
      },
      {
       "t": "Antibiotic",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Against fungus it's like water on oil."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "Fungus proved, ALT 22. She takes metoprolol and amitriptyline. What do you prescribe, and what do you watch out for?",
     "sec": "drugs",
     "teach": "TERBINAFINE 250 mg/day 12 weeks (fingers 6). ALT before, (again at 4–6 weeks). Brakes CYP2D6: METOPROLOL ↑ (pulse!), AMITRIPTYLINE ↑ (dry, heart, falls): pulse at 1–2 weeks, halve amitriptyline or gabapentin. TASTE lost, rash, yellow, dark urine: stop. Not: liver ill, lupus. Itraconazole: not with heart failure, statins.",
     "options": [
      {
       "t": "Terbinafine 250 mg once a day for twelve weeks. It raises metoprolol and amitriptyline: check her pulse and reduce the amitriptyline",
       "ok": true,
       "why": "In week two: pulse 58, not dizzy, all's well.",
       "ref": "Onychomycosis chapter, glance, drugs, scenarios (liver disease); interaction details STANDARD"
      },
      {
       "t": "Terbinafine cream on the nail",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It doesn't get through the horn."
      },
      {
       "t": "Terbinafine 250 mg four times a day",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Four times the dose, on a liver that's still healthy."
      },
      {
       "t": "Ketoconazole tablets",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "No longer for this: the liver can fail."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week twelve",
     "q": "The tablets are finished. She's disappointed: 'It still looks just the same!' What do you say?",
     "sec": "pearls",
     "teach": "Toenail grows ~1.5 mm/month: 12–18 MONTHS until new. Sign of success: clear new nail at the ROOT (scratch a mark at the border). Cure ~70–75% lab, ~1/2 looks normal; returns often. No new growth at 6 months: repeat sample.",
     "options": [
      {
       "t": "'Look at the root: three millimetres of new, clear nail. The old one has to grow out first, that takes a good year'",
       "ok": true,
       "why": "You scratch a small notch. She's to watch it wander.",
       "ref": "Onychomycosis chapter, pearls (nail still abnormal: slow growth), glance; growth speed STANDARD"
      },
      {
       "t": "Another twelve weeks straight away",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The drug stays in the nail for months yet."
      },
      {
       "t": "It hasn't worked",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The top of the nail's a year old. Ask the root."
      },
      {
       "t": "Then pull the nail after all",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Just when it's getting better."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two feet",
     "multi": true,
     "q": "What belongs to the plan for both feet? Select all.",
     "sec": "manage",
     "teach": "LEFT: in situ: removal of the whole nail apparatus with a margin (toe mostly saved), skin check of the whole body, yearly; tell children. RIGHT: web spaces: clotrimazole × 2, 4 weeks; dry; shoes/socks changed, not barefoot in showers. DIABETIC foot: look daily, no cutting by herself, wide shoes, every 3–6 months; HbA1c 8.1%.",
     "options": [
      {
       "t": "Left: have it cut out completely, with a good outlook, because it hasn't gone deep yet",
       "ok": true,
       "why": "'If you hadn't looked at the other foot...' 'That's why one looks.'",
       "ref": "Onychomycosis chapter, scenarios (melanoma); treatment of in situ disease STANDARD"
      },
      {
       "t": "Treat the fungus between the toes along with it, and keep shoes and toes dry",
       "ok": true,
       "why": "Otherwise it moves back into the new nail.",
       "ref": "Onychomycosis chapter, drugs (clotrimazole), pearls (ignoring tinea pedis)"
      },
      {
       "t": "Look at her feet every day: she no longer feels everything",
       "ok": true,
       "why": "A small stone in the shoe's enough.",
       "ref": "Onychomycosis chapter, manage (foot care); diabetic foot routine STANDARD"
      },
      {
       "t": "Cover the stripe with nail varnish until the operation",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Cover nothing that has to be watched."
      },
      {
       "t": "Cut the thick nails herself with the kitchen knife",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Numb toes and a knife don't go together."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One nail with a brown stripe that's growing or colouring the skin: sample from the root within two weeks.</b></li><li>Every second thick nail isn't fungus: prove it first.</li><li>Terbinafine 250 mg for 12 weeks; look at liver, metoprolol, amitriptyline.</li><li>A toenail needs a year to a year and a half. Look at the root.</li></ul>"
  });
})();
