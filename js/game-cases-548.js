/* Clinical Quest cases, set 548 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "an-eye-that-moves-forward-6m",
   "chapter": "rhabdomyosarcoma",
   "chapterTitle": "Rhabdomyosarcoma",
   "title": "The eye that's moving forward",
   "teaser": "Ten days ago the lid was a little thick. Now the eye stands out, pushed down and outwards. 'Inflamed,' and the second antibiotic's running. But he has no fever, he's playing with a car, and it isn't red. An infection at this stage would've knocked him over. What grows so fast without being hot?",
   "specialty": "Child cancer / Eye medicine",
   "hue": 8,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Growing Without Fever",
   "diagnosis": "Rhabdomyosarcoma behind the eye",
   "patient": "Boy, 6 years, 19 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "94",
    "BP": "98/60"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "It's one of the fastest-growing tumours of childhood, and one of the most curable, if it's found here. A third week of antibiotics can cost his eyesight, or his life."
   },
   "objectives": [
    {
     "t": "Doubt the word 'infection' in time",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Picture and tissue within days, in the right place",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know what cures",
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
   "intro": "<p><b>Right eye pushed forward, more each day for ten days.</b> <b>No fever, little pain.</b> <b>Ceftriaxone for five days: no change.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Speed (day by day, photos); fever, cold, tooth, injury, sting; vision, double; nosebleeds, blocked, one-sided discharge, ear; headache, vomiting; lumps, belly, bone pain, bruises (neuroblastoma, leukaemia); weight; family cancers early (Li-Fraumeni)",
       "a": "<b>In the photos visible for sixteen days; no cold; sees double; no nosebleed; an uncle died of bone cancer at 19.</b>",
       "k": "key",
       "min": 1,
       "why": "Photos in the phone are the best growth curve.",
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
       "t": "VISION each eye, pupils (light, afferent), movement, lid; pushed in which direction; red/hot?; nose, palate, ears; other cranial nerves; NODES in front of the ear + neck; belly, testicles, skin bruises",
       "a": "<b>R 6/18, pupil slightly slower; eye down and out, movement limited; lid bluish, not hot; no nodes; belly soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Slower pupil: the optic nerve's being pressed. The clock's running.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, CRP",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal; 3.</b>",
       "k": "key",
       "why": "In orbital cellulitis CRP and white cells are high. Here nothing.",
       "sec": "invest"
      },
      {
       "t": "MRI of the orbit and head (quickly: CT)",
       "tier": 1,
       "tat": 40,
       "a": "<b>3 cm mass up and inside, muscle-like, bone slightly thinned; brain free.</b>",
       "k": "key",
       "why": "Within 24–48 hours in any child with a protruding eye.",
       "sec": "invest"
      },
      {
       "t": "TISSUE in the centre that'll treat him; FOXO1",
       "tier": 1,
       "tat": 60,
       "a": "<b>Rhabdomyosarcoma, embryonal, FOXO1 negative.</b>",
       "k": "key",
       "why": "The gene decides on the risk. Negative is the better one.",
       "sec": "invest"
      },
      {
       "t": "CT chest, bone marrow, PET/bone; spinal fluid if near the brain's lining",
       "tier": 2,
       "tat": 60,
       "a": "<b>All free.</b>",
       "k": "key",
       "why": "Orbit without spread: more than 9 in 10 are cured.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Doubt it",
     "q": "Five days of ceftriaxone, no change, no fever, CRP 3. What do you do?",
     "sec": "scenarios",
     "teach": "PROPTOSIS in a child: infection = fever, red, hot, painful, sinusitis, CRP ↑: better in 48 h. Not better/no fever = TUMOUR until disproved: rhabdomyosarcoma, neuroblastoma (black eyes), leukaemia, lymphoma. MRI TODAY.",
     "options": [
      {
       "t": "Stop believing in infection: MRI of the orbit today",
       "ok": true,
       "why": "Two days without improvement was already one too many.",
       "ref": "Rhabdomyosarcoma chapter, ddx, scenarios and pearls; cellulitis contrast STANDARD"
      },
      {
       "t": "Add vancomycin, five more days",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The third drug against the wrong enemy."
      },
      {
       "t": "Prednisolone, perhaps it's an inflammation",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can shrink it briefly, and hide the diagnosis (leukaemia!)."
      },
      {
       "t": "Allergy drops and wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The eye would keep moving forward while you wait."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sample",
     "q": "The mass is visible. Who takes the sample, and where?",
     "sec": "pearls",
     "teach": "In the CENTRE that'll treat it: way of the biopsy = part of the operation plan; enough tissue for FOXO1. Orbit: don't remove the eye. Wrongly placed cut: spreads, more radiation. Transfer ≤ 1 week, pictures along. Li-Fraumeni: gene advice (TP53).",
     "options": [
      {
       "t": "The centre that'll treat him, within days, with enough tissue for the gene test",
       "ok": true,
       "why": "The first cut decides on the last.",
       "ref": "Rhabdomyosarcoma chapter, invest and pearls (biopsy at a centre); urgency STANDARD"
      },
      {
       "t": "The surgeon on duty, tonight, through the brow",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It'd be quick, and in the wrong place."
      },
      {
       "t": "Nobody, the picture's enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Leukaemia and neuroblastoma look alike, and are treated quite differently."
      },
      {
       "t": "Take out the eye at the same time",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It mostly can stay, and it sees."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What cures",
     "q": "Embryonal, FOXO1 negative, no spread. What's the treatment?",
     "sec": "manage",
     "teach": "CHEMO: VAC (vincristine, actinomycin D, cyclophosphamide) or IVA (ifosfamide) ~22–24+ weeks, + RADIATION of the orbit; no mutilating operation. Cure > 90%. Support: ondansetron 0.15 mg/kg = 2.9 mg, mesna, fluid, port, cotrimoxazole. FEVER = emergency within 1 h. Vincristine ONLY IV: into spinal fluid = death!",
     "options": [
      {
       "t": "Chemotherapy for several months plus radiation. The eye stays",
       "ok": true,
       "why": "'And then he'll be well?' More than nine in ten.",
       "ref": "Rhabdomyosarcoma chapter, glance, manage and drugs; schedule STANDARD"
      },
      {
       "t": "Only radiation",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Invisible cells elsewhere would stay alive."
      },
      {
       "t": "Only operation with removal of the eye",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That's a bigger loss with less cure."
      },
      {
       "t": "Palliative care",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "For one of the most curable cancers of childhood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other places",
     "q": "Which other child has possibly the same disease and needs a picture THIS week?",
     "sec": "presentation",
     "teach": "PLACES: ORBIT; NOSE/EAR one-sided bloody discharge, 'polyp', face crooked; BLADDER: can't pass water, blood; VAGINA: grapes; TESTICLE: painless hard lump NEXT TO it: ultrasound, operate via the GROIN, never via the scrotum; LIMB: lump > 5 cm, growing.",
     "options": [
      {
       "t": "The four-year-old with a bloody discharge from one ear for weeks and now a crooked face",
       "ok": true,
       "why": "'Ear infection' doesn't make a face crooked, not without a reason.",
       "ref": "Rhabdomyosarcoma chapter, presentation (parameningeal: ear discharge, nerve palsies)"
      },
      {
       "t": "The child with a cold in both nostrils",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Both sides, one week: a cold."
      },
      {
       "t": "The baby with water around both testicles that shines through",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A light shines through water, not through tumour."
      },
      {
       "t": "The boy with a bruise on his shin from football",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It goes from blue to yellow and away."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "During the months",
     "multi": true,
     "q": "What must the parents be able to do during the treatment? Select all.",
     "sec": "glance",
     "teach": "FEVER ≥ 38.0: no paracetamol first: hospital within 1 h, antibiotic. No LIVE vaccines; chickenpox contact: ring. Hands, cooked food. Eat what tastes. School from home. Eye: dry, cataract, bone growth, hormones: yearly for life. Fertility: advice before cyclophosphamide. Siblings. Costs/housing: not breaking off is what decides about cure!",
     "options": [
      {
       "t": "With fever go to the hospital within an hour, day or night, with the card in hand",
       "ok": true,
       "why": "It isn't the tumour that kills now, but the empty defence.",
       "ref": "Rhabdomyosarcoma chapter, manage (chemotherapy); fever rule STANDARD"
      },
      {
       "t": "Not break off, even when the eye looks normal after six weeks. We'll help with lodging and travel",
       "ok": true,
       "why": "What one no longer sees isn't gone yet.",
       "ref": "Rhabdomyosarcoma chapter, glance, manage; adherence support STANDARD"
      },
      {
       "t": "Have his eyes, growth and hormones checked for years",
       "ok": true,
       "why": "Cured children become seventy.",
       "ref": "Rhabdomyosarcoma chapter, manage (radiotherapy); late effects STANDARD"
      },
      {
       "t": "Special diet without sugar",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He needs calories, and joy."
      },
      {
       "t": "Give him herbs in secret, just in case",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Tell us! Some rob the drugs of their strength."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Child's eye pushed forward without fever and CRP: a tumour until disproved. MRI within a day or two.</b></li><li>Biopsy where he'll be treated. The eye stays.</li><li>Chemotherapy plus radiation: more than 9 in 10 cured in the orbit.</li><li>Fever during treatment: within an hour.</li></ul>"
  });

  add({
   "id": "sit-up-straight-14m",
   "chapter": "scheuermann-kyphosis",
   "chapterTitle": "Scheuermann kyphosis and postural round back in adolescents",
   "title": "'Sit up straight!'",
   "teaser": "He hears it at breakfast, at school, at prayer. And he does try: he pulls his shoulders back, and the hump stays. 'He's lazy.' Let him lie on his belly and lift his head. A lazy back becomes straight now. His doesn't.",
   "specialty": "Orthopaedics / Adolescents",
   "hue": 122,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Three Backs",
   "diagnosis": "Scheuermann's kyphosis",
   "patient": "Boy, 14 years, 52 kg",
   "setting": "Regional hospital orthopaedic clinic",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "74",
    "BP": "112/70"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In him it's an illness of growth that can be held as long as he's growing. In another boy with the same hump TB is sitting in the spine, and he can be paralysed by spring. Two tests separate the three backs."
   },
   "objectives": [
    {
     "t": "Lazy, ill or infected: tell three humps apart",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure and use the time of growing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "See the boy, not just the back",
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
   "intro": "<p><b>Round back for two years, getting more.</b> <b>Aches in the evening between the shoulder blades.</b> Classmates <b>call him 'the camel'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, quickly?; pain: where, evening or NIGHT; FEVER, weight, sweats, TB contact; legs weak, stumbles, bladder; injury; morning stiffness > 30 min (Bechterew); growth spurt, voice; sport, load; breath; family; what do the others say, sleep, mood",
       "a": "<b>Slowly over two years; only in the evening; no fever, weight up; legs strong; father has a round back too; eats alone at break.</b>",
       "k": "key",
       "min": 1,
       "why": "'Eats alone': write that down as well.",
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
       "t": "From the SIDE: bend forward: smooth curve or sharp ANGLE (gibbus)?; lie on the belly and lift the head/ hang over a cushion: straightens?; press the vertebrae; legs: strength, reflexes, Babinski; hamstrings; shoulders; hair/puberty; from behind: crooked?",
       "a": "<b>Curve like an even arch, stays when he lifts; not tender; legs normal; hamstrings very short; slightly crooked 8°.</b>",
       "k": "key",
       "min": 1,
       "why": "Sharp angle of one or two vertebrae: TB, birth defect, fracture.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray standing, from the side (whole spine)",
       "tier": 1,
       "tat": 10,
       "a": "<b>Kyphosis 68°; four vertebrae wedge-shaped by 6–9°; uneven end plates.</b>",
       "k": "key",
       "why": "45° is the upper limit. Three wedges of 5° or more in a row: the diagnosis.",
       "sec": "invest"
      },
      {
       "t": "How much growth left: pelvis (Risser)",
       "tier": 1,
       "tat": 5,
       "a": "<b>Risser 1: about two years more.</b>",
       "k": "key",
       "why": "The bone's still soft: a brace can shape it.",
       "sec": "invest"
      },
      {
       "t": "ESR, CRP",
       "tier": 1,
       "tat": 10,
       "a": "<b>6; 2.</b>",
       "k": "key",
       "why": "High: MRI at once, TB/tumour.",
       "sec": "invest"
      },
      {
       "t": "MRI",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "With weak legs, sharp angle, night pain or fever: today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three humps",
     "q": "How do you tell a lazy back from an ill one?",
     "sec": "glance",
     "teach": "POSTURAL: straightens when lifting/lying: exercise. SCHEUERMANN: stays, smooth, > 45°, ≥ 3 wedges ≥ 5°. TB/other: SHARP, tender, fever, legs: MRI. Bechterew: morning, better by moving. Congenital: small child: surgeon.",
     "options": [
      {
       "t": "He lies on his belly and lifts his head: the lazy one becomes straight, his stays. Then an X-ray from the side",
       "ok": true,
       "why": "The father tries it himself. His stays as well.",
       "ref": "Scheuermann chapter, glance and pearls; prone test STANDARD"
      },
      {
       "t": "Lazy ones are bad at school",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "His marks are good. That's no test."
      },
      {
       "t": "By how loudly his mother calls 'sit straight'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She's been calling for two years."
      },
      {
       "t": "It can't be told until he's grown",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Then the time for a brace has gone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "68 degrees",
     "q": "68°, Risser 1. What do you advise?",
     "sec": "scenarios",
     "teach": "< 60°: physio + X-ray every 6 months. 60–75° + GROWING: BRACE 16–23 h/day, ~18+ months (until growth ends), new one every ~6–12 months, + exercise. > 75°, getting worse, unbearable, nerves/lungs: operation. After growth: brace useless.",
     "options": [
      {
       "t": "A brace for most of the day until he's grown, together with exercise. An X-ray every six months",
       "ok": true,
       "why": "It holds, and in part even improves.",
       "ref": "Scheuermann chapter, glance, scenarios (68°, Risser 1); hours STANDARD"
      },
      {
       "t": "Operation next month",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He's under 75, and has two good years."
      },
      {
       "t": "Nothing, come at eighteen",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "At eighteen no brace shapes anything any more."
      },
      {
       "t": "Carry a heavy rucksack to pull him backwards",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It'd press the wedges further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The exercises",
     "q": "What does he do every day himself?",
     "sec": "manage",
     "teach": "20 min: strengthen back stretchers (swimmer on the floor), belly; STRETCH hamstrings + chest; roll under the back; sport YES (swimming, basketball), not heavy lifting overhead/heavy load carrying in growth; school bag < 10% = 5 kg on both straps; ibuprofen 400 mg only on bad days.",
     "options": [
      {
       "t": "Twenty minutes: strengthen the back, stretch hamstrings and chest. And sport, preferably swimming",
       "ok": true,
       "why": "Exercise doesn't bend the bones back, but it carries them.",
       "ref": "Scheuermann chapter, manage, drugs; programme STANDARD"
      },
      {
       "t": "No sport, his back's ill",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then his back would be ill and weak."
      },
      {
       "t": "Ibuprofen every day for two years",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "For the evening ache there's stretching."
      },
      {
       "t": "Hang a stick through his elbows all day long",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Torture isn't a treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other boy",
     "q": "His classmate, 13: a hump for only two months, SHARP like a corner, tender, evening fever, −4 kg, stumbles since last week. What do you do?",
     "sec": "scenarios",
     "teach": "POTT until disproved: MRI TODAY, lie flat/brace, sample + Xpert, HIV, chest X-ray; TB drugs 9–12 months (2HRZE/7–10HR); stumbling = cord: spinal surgeon the same day. No plaster and going home. Dexamethasone: by specialist.",
     "options": [
      {
       "t": "Lay him flat, MRI today, look for TB, and call the spinal surgeon because of the stumbling",
       "ok": true,
       "why": "He's walking again by summer, because it was today.",
       "ref": "Scheuermann chapter, glance, scenarios and pearls (TB spine); treatment details STANDARD"
      },
      {
       "t": "The same brace",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would hold him upright until he's paralysed."
      },
      {
       "t": "Exercises, look again in six months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In six months he'd come in a wheelchair."
      },
      {
       "t": "Massage and warmth",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "On a rotten vertebra that's dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The camel",
     "multi": true,
     "q": "He won't wear the brace: 'Then they'll laugh even more.' What do you do? Select all.",
     "sec": "presentation",
     "teach": "ASK him, not his parents: what's worst? BRACE under a loose shirt; build up over 2 weeks; hours where it counts, off for sport/festival; app/diary. TALK with class teacher: bullying stops here. Meet an older one who's done it. Mood: PHQ-A. Tell parents: 'he CAN'T sit straight': apology. Future: work, love, children: normal.",
     "options": [
      {
       "t": "Decide with him when he takes it off: for sport, for the festival. A brace in the cupboard helps nobody",
       "ok": true,
       "why": "Twenty honest hours beat twenty-three invented ones.",
       "ref": "Scheuermann chapter, manage (brace); adherence approach STANDARD"
      },
      {
       "t": "Tell his parents in front of him: 'He couldn't sit up straight. He's never been lazy'",
       "ok": true,
       "why": "His father lays a hand on his back.",
       "ref": "Scheuermann chapter, presentation (rigid), pearls; explanation STANDARD"
      },
      {
       "t": "Speak with the teacher about the nickname",
       "ok": true,
       "why": "That hurts more than the evening ache.",
       "ref": "Scheuermann chapter, presentation; bullying support STANDARD"
      },
      {
       "t": "Threaten him with a wheelchair",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It isn't true, and fear carries no brace."
      },
      {
       "t": "Tell him it's all just his looks",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "At fourteen looks are everything."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Round back: belly down, lift the head. Straightens: posture. Stays: X-ray from the side.</b></li><li>Smooth curve: Scheuermann. Sharp, tender, fever, stumbles: TB, MRI today.</li><li>Under 60° exercise, 60–75° brace while growing, over 75° surgeon.</li><li>He was never lazy. Say it aloud.</li></ul>"
  });

  add({
   "id": "the-fourth-increase-36m",
   "chapter": "spasticity-management",
   "chapterTitle": "Spasticity management in adults",
   "title": "The fourth increase",
   "teaser": "Since his fall two years ago his legs have been stiff but tame. For ten days they've been kicking as if angry. Baclofen up, and up, and up again. Now he sleeps all day, and they still kick. His legs are trying to tell him something, because he can't feel it any more: look at his feet.",
   "specialty": "Rehabilitation medicine / Neurology",
   "hue": 164,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What the Legs Can't Say",
   "diagnosis": "Spasticity made worse by a hidden trigger (ingrown infected toenail and constipation)",
   "patient": "Man, 36 years, 57 kg",
   "setting": "National referral hospital rehabilitation unit",
   "vitals": {
    "Temp": "37.7 °C",
    "BP": "108/64",
    "Pulse": "88",
    "RR": "14",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A spasm is a fire alarm. Whoever only turns down the alarm lets it burn. And the opposite is dangerous too: if the baclofen runs out one day, fits and a fever of 41 °C may follow."
   },
   "objectives": [
    {
     "t": "Look for the trigger before raising the dose",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat only what bothers",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Never let baclofen stop suddenly",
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
   "intro": "<p><b>Paralysed from the chest down (T8) for two years.</b> For ten days <b>violent leg spasms, falls out of the wheelchair</b>. Baclofen from <b>30 to 75 mg a day</b>: now drowsy.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, more on which side; TRIGGERS: urine cloudy/catheter blocked, stool: last when, pressure sore, toenails, tight clothes/belt, fracture without pain, clot; new drugs (fluoxetine), baclofen missed?; what do the spasms do: hurt, sleep, falling, transfer; do they also HELP (standing)?; headache + sweat; mood",
       "a": "<b>Last stool eight days ago; urine clear; new shoes for two weeks; stiffness actually helps him to stand up.</b>",
       "k": "key",
       "min": 1,
       "why": "'Helps him to stand': too much baclofen takes his legs away.",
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
       "t": "Undress completely, turn: buttocks, heels, TOES between and nails; belly, rectum; bladder; thigh girth; tone fast/slow, catch, clonus; bones: swelling; awake, breath; reflexes above",
       "a": "<b>Right big toe: nail grown in, red, pus. Belly full, hard stool. No sore. Catch in both calves; very sleepy.</b>",
       "k": "key",
       "min": 1,
       "why": "Two triggers, four minutes, no apparatus.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine test + culture (only with signs)",
       "tier": 1,
       "tat": 10,
       "a": "<b>Clean.</b>",
       "k": "key",
       "why": "The commonest trigger. This time it isn't.",
       "sec": "invest"
      },
      {
       "t": "Creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.0.</b>",
       "k": "key",
       "why": "Baclofen goes out through the kidney: with a weak kidney even small doses poison.",
       "sec": "invest"
      },
      {
       "t": "X-ray of legs/hip if swollen",
       "tier": 2,
       "tat": 15,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "He wouldn't feel a fracture. A swollen thigh would need it, and an ultrasound.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, sugar",
       "tier": 2,
       "tat": 10,
       "a": "<b>10.4; 28; 96.</b>",
       "k": "key",
       "why": "Fits a small collection of pus somewhere.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First the feet",
     "q": "Spasms suddenly worse. What do you do before changing the dose?",
     "sec": "pearls",
     "teach": "TRIGGER ROUND from head to toe: BLADDER (infection, stone, blocked), BOWEL, SKIN (sore, nail, burn), bone, clot, clothes, drugs. Everything that would hurt makes spasms. Above T6 also: BP crisis. THEN think about the dose.",
     "options": [
      {
       "t": "Undress him and search from head to toe: bladder, bowel, skin, nails. Something would be hurting if he could feel it",
       "ok": true,
       "why": "The shoe comes off, and there it is.",
       "ref": "Spasticity chapter, glance, invest, scenarios and pearls (trigger check)"
      },
      {
       "t": "Baclofen up to 100 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He's already asleep, and the toe's festering on."
      },
      {
       "t": "MRI of the spine at once",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Only when no trigger's found, or strength falls."
      },
      {
       "t": "Add diazepam",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Two drugs put him to sleep, neither cuts a nail."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Toe and bowel",
     "q": "Nail grown in with pus, eight days without a stool. What do you do?",
     "sec": "scenarios",
     "teach": "TOE: remove nail edge (numb it although he doesn't feel it: otherwise spasm), drain; cloxacillin/cephalexin 500 mg × 4 for 5–7 days only if redness spreads; wide shoes. BOWEL: empty from below (enema, finger with lidocaine gel), then macrogol + bisacodyl supp. at a fixed time; fibre, water.",
     "options": [
      {
       "t": "Free the nail edge under local anaesthetic, let the pus out, and empty the bowel. New shoes away",
       "ok": true,
       "why": "Two days later the legs lie still, as before.",
       "ref": "Spasticity chapter, glance, scenarios (constipation, triggers); procedures STANDARD"
      },
      {
       "t": "Only an antibiotic",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The nail keeps drilling, and the bowel's still full."
      },
      {
       "t": "Without anaesthetic, he feels nothing",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "His legs do. They'd kick you."
      },
      {
       "t": "Loperamide against the smearing",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Smearing past a stone isn't diarrhoea."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back down",
     "q": "The spasms are gone. Baclofen 75 mg, he sleeps. How do you go down?",
     "sec": "pearls",
     "teach": "Stepwise: −5 to 10 mg every few days–week back to 30 mg (3 × 10). NEVER abruptly: after 1–3 days: rebound spasms, itch, confusion, hallucinations, FITS, fever 41, CK, death. Too drowsy/RR low: hold ONE dose, watch, then lower. Kidney.",
     "options": [
      {
       "t": "Down in steps of 5 to 10 mg every few days to his old 30 mg, not from one day to the next",
       "ok": true,
       "why": "On the fourth day he's reading the newspaper again.",
       "ref": "Spasticity chapter, glance and pearls (abrupt stop); step size STANDARD"
      },
      {
       "t": "To zero today, as he's drowsy",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "In two days he'd be having a fit."
      },
      {
       "t": "Stay at 75 mg, to be safe",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He'd sleep through his life."
      },
      {
       "t": "Swap for dantrolene 400 mg from tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Two leaps at once, and one onto the liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pump",
     "q": "A woman with a baclofen pump in her belly: itching since yesterday, then stiff as a board, 39.8 °C, confused. The pump's been beeping. What is it?",
     "sec": "scenarios",
     "teach": "BACLOFEN WITHDRAWAL: life in danger. Looks like sepsis/NMS/serotonin. NOW: baclofen by mouth/tube 20 mg × 4–6 (often insufficient) + LORAZEPAM/diazepam IV; cool; ICU; pump doctor: refill/repair, or via lumbar puncture. CK, K. (OVERDOSE is opposite: floppy, coma, no breath.)",
     "options": [
      {
       "t": "Baclofen withdrawal: diazepam by vein, baclofen by tube, cool her, intensive care, and somebody who can fill the pump today",
       "ok": true,
       "why": "The beep was a cry for help, for three days.",
       "ref": "Spasticity chapter, scenarios (ITB pump alarm); doses STANDARD"
      },
      {
       "t": "Blood poisoning: antibiotic and wait",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Also possible, but the beeping speaks another language."
      },
      {
       "t": "An allergy: cetirizine",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Itch is the first sign of withdrawal."
      },
      {
       "t": "Too much baclofen: switch off the pump",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It's empty already. That's the trouble."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Everyday",
     "multi": true,
     "q": "What do you put up so that things stay calm? Select all.",
     "sec": "manage",
     "teach": "GOAL: 'sleep, transfer', not 'zero'. EVERY DAY: stretch 20–30 min, stand in the frame, splints, SKIN CHECK with a mirror incl. feet, bowel routine, nails straight cut. DRUG: baclofen; tizanidine (liver), gabapentin. SINGLE muscle (fist, equinus): BOTULINUM + splint + stretch. Reserve 2 weeks of tablets. Card: triggers.",
     "options": [
      {
       "t": "Look at skin and feet with a mirror every evening",
       "ok": true,
       "why": "His eyes have to do what his nerves can't any more.",
       "ref": "Spasticity chapter, glance, scenarios (pressure sore); mirror routine STANDARD"
      },
      {
       "t": "Stretch and stand every day, and keep the useful bit of stiffness",
       "ok": true,
       "why": "It helps him from the chair into the bed.",
       "ref": "Spasticity chapter, glance, manage (goal-based, stretching)"
      },
      {
       "t": "Always have baclofen for two weeks in reserve",
       "ok": true,
       "why": "An empty packet is an emergency here.",
       "ref": "Spasticity chapter, pearls (never stop abruptly); reserve STANDARD"
      },
      {
       "t": "Aim for completely limp legs",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Then he couldn't stand up any more."
      },
      {
       "t": "Botulinum toxin into both legs entirely",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For whole legs the amount would be poison. It's for single muscles."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Spasms suddenly worse: first search from head to toe. Bladder, bowel, skin, nails.</b></li><li>Then the dose. A little stiffness may be useful.</li><li>Never stop baclofen suddenly: fits, 41 °C. Itch and a beeping pump: emergency.</li><li>Stretch daily, look at the skin with a mirror.</li></ul>"
  });

  add({
   "id": "the-wet-collar-69m",
   "chapter": "sialorrhoea",
   "chapterTitle": "Sialorrhoea (drooling) in neurological disease",
   "title": "The wet collar",
   "teaser": "He was the village headman. Now he has a towel around his neck and no longer goes to the assembly. 'Too much saliva.' A plaster behind the ear dried it, and since then he's been seeing his dead brother. It isn't too much saliva at all. It's just that nobody's swallowing it.",
   "specialty": "Neurology / Elderly care",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Nobody Is Swallowing",
   "diagnosis": "Drooling in Parkinson's disease, with confusion from hyoscine",
   "patient": "Man, 69 years, 56 kg",
   "setting": "Regional hospital outpatient clinic",
   "vitals": {
    "BP": "126/74",
    "Pulse": "96",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Dry at the cost of his mind is a bad bargain. And what's running out in front may also be running down behind, into the lungs, silently."
   },
   "objectives": [
    {
     "t": "Understand that it's swallowing, not saliva",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take away what confuses him",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Dry in steps, and look behind",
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
   "intro": "<p><b>Parkinson's for seven years.</b> <b>Drools for a year, soaks four towels a day.</b> For five days a <b>hyoscine patch</b>: dry, but <b>confused, sees people at night</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When: always, evening, eating; towels per day; coughs while drinking, wet voice, pneumonias; ON/OFF of levodopa; new tablets: clozapine, donepezil, risperidone; since the patch: confused, urine, stool, blurry; teeth, sore mouth; memory before; glaucoma, prostate; what has he given up",
       "a": "<b>Worst when the levodopa wears off; coughs on water; two pneumonias this year; hasn't passed much urine for two days; forgetful for a year.</b>",
       "k": "key",
       "min": 1,
       "why": "Two pneumonias: it's running down behind as well.",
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
       "t": "Posture: head down?; mouth, lips, teeth, fungus; swallows how often in 3 min; water test 3 teaspoons, then 50 mL; voice; lungs; tone, speed; awake, attention; bladder felt?; pupils",
       "a": "<b>Chin on chest; mouth full of saliva, yet he doesn't swallow once in three minutes; coughs at 50 mL; crackles right below; bladder full up to the navel; pupils wide.</b>",
       "k": "key",
       "min": 1,
       "why": "Wide pupils + full bladder + confused + fast pulse: hyoscine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bladder ultrasound",
       "tier": 1,
       "tat": 5,
       "a": "<b>700 mL.</b>",
       "k": "key",
       "why": "The plaster behind his ear is holding his bladder shut.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, CRP",
       "tier": 1,
       "tat": 15,
       "a": "<b>Small shadow right below; 22.</b>",
       "k": "key",
       "why": "The silent running-down has left traces.",
       "sec": "invest"
      },
      {
       "t": "Swallowing assessment by a therapist",
       "tier": 1,
       "tat": 30,
       "a": "<b>Water goes wrong, thickened goes well with chin down.</b>",
       "k": "key",
       "why": "Whoever drools gets one. Always.",
       "sec": "invest"
      },
      {
       "t": "Glucose, sodium, urine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Other reasons for sudden confusion.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dry and confused",
     "q": "Dry, confused, pulse 96, bladder full. What do you do first?",
     "sec": "pearls",
     "teach": "HYOSCINE crosses into the brain: confusion, retention, constipation, glaucoma: never with Parkinson + weak memory. PATCH OFF (look for a second one!), wash skin, catheter; clear in 1–3 days. Also remove other anticholinergics (trihexyphenidyl, amitriptyline). NO haloperidol.",
     "options": [
      {
       "t": "Take the plaster off, wash the skin, empty the bladder. The confusion comes from it",
       "ok": true,
       "why": "On the third morning his brother's gone again.",
       "ref": "Sialorrhoea chapter, glance, scenarios and pearls (hyoscine in PD); retention care STANDARD"
      },
      {
       "t": "Haloperidol against the figures",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It'd turn his Parkinson's to stone."
      },
      {
       "t": "A second patch, he's still a bit wet",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The second one could bring him into intensive care."
      },
      {
       "t": "'That's dementia now', nursing home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's a plaster, four centimetres square."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too much?",
     "q": "Why is he really drooling?",
     "sec": "glance",
     "teach": "NOT more saliva: swallows RARELY, head forward, mouth open, slow tongue. So: 1 LEVODOPA well set (even), 2 HEAD up, collar/chair, 3 CUES: swallow every minute (vibrating watch), sweet/chewing gum when safe, 4 teeth, fungus, 5 tablets that make saliva: clozapine, donepezil.",
     "options": [
      {
       "t": "He swallows too rarely and holds his head down. So: head up, reminder to swallow, levodopa well spread over the day",
       "ok": true,
       "why": "The watch on his wrist buzzes each minute. He grins, and swallows.",
       "ref": "Sialorrhoea chapter, glance (posture, cues), manage; levodopa timing STANDARD"
      },
      {
       "t": "His glands are ill",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They're making as much as yours."
      },
      {
       "t": "He drinks too much",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Rather too little, because he coughs."
      },
      {
       "t": "He lets himself go",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He was a headman. He's ashamed of it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next step",
     "q": "With head and watch it's half as much, still two towels. What comes next?",
     "sec": "drugs",
     "teach": "GLYCOPYRRONIUM: hardly into the brain: 1 mg × 2 → × 3 (max ~ 2 mg × 3); but NOT after urinary retention (as here), big prostate, narrow-angle glaucoma, kidney < 30; the same goes for ATROPINE drops under the tongue (and they may confuse). BOTULINUM into the glands (parotid, submandibular), every 3–4 months: spares head AND bladder; experienced hand, because swallowing can get worse for a while. Radiation: last.",
     "options": [
      {
       "t": "Botulinum toxin into the salivary glands, by an experienced hand because he already chokes. Glycopyrronium would spare his brain, but could shut his bladder again",
       "ok": true,
       "why": "One towel, and none at the assembly.",
       "ref": "Sialorrhoea chapter, glance, drugs and scenarios; urinary retention as a contraindication STANDARD (glycopyrronium SmPC, section 4.3)"
      },
      {
       "t": "Trihexyphenidyl, it dries and helps Parkinson's",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It confuses just like the plaster."
      },
      {
       "t": "Amitriptyline 75 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "At his age and with his head: too much for both."
      },
      {
       "t": "Have the glands removed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A big operation for a small reminder."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What runs down behind",
     "q": "Two pneumonias, coughs on water. What do you do about it?",
     "sec": "pearls",
     "teach": "POSTERIOR drooling: cough, wet voice, fever: ASPIRATION. Thickened by test, chin DOWN when swallowing, upright, small sips, eat in ON time, no distraction, mouth care 2×/day (oral germs!). Antibiotic now: amoxicillin-clavulanate 625 mg × 3, 5 days. Dose of dryness: too THICK = also bad.",
     "options": [
      {
       "t": "Treat the pneumonia, thicken drinks as tested, eat upright at the hour when the tablet's working, and clean his teeth twice daily",
       "ok": true,
       "why": "Half of the germs in his lungs come from his teeth.",
       "ref": "Sialorrhoea chapter, presentation, invest and pearls (posterior drooling); measures STANDARD"
      },
      {
       "t": "Forbid him to eat",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He'd rather cough than starve, and he's right."
      },
      {
       "t": "Stomach tube for everyone who coughs",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The saliva runs down in spite of it."
      },
      {
       "t": "Dry him as much as possible",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Thick slime sticks, and can't be coughed up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three others",
     "multi": true,
     "q": "Which of these statements are right? Select all.",
     "sec": "scenarios",
     "teach": "CLOZAPINE: at night, pillow wet: raise head, glycopyrronium/hyoscine (constipation!!). MND: thick slime on hyoscine: LESS drying, carbocisteine, water, humidify, suction. CHILD with CP: sitting, mouth training, GLYCOPYRRONIUM (licensed, by weight), bibs with dignity. NEW sudden drooling + fever + sits forward: EPIGLOTTIS: emergency!",
     "options": [
      {
       "t": "Child with cerebral palsy: good seat, mouth training, then glycopyrronium by weight",
       "ok": true,
       "why": "And a nice scarf in place of a bib.",
       "ref": "Sialorrhoea chapter, populations and scenarios; scarf STANDARD"
      },
      {
       "t": "Motor neurone disease with thick slime on hyoscine: less drying, thin the slime",
       "ok": true,
       "why": "There it's no longer too wet but too sticky.",
       "ref": "Sialorrhoea chapter, scenarios and pearls (over-drying)"
      },
      {
       "t": "Drooling new since today, with fever, sitting bent forward: an emergency, not a case for drops",
       "ok": true,
       "why": "The throat may be closing within hours.",
       "ref": "Sialorrhoea chapter, ddx; epiglottitis warning STANDARD"
      },
      {
       "t": "Everyone who drools gets a hyoscine patch",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That's how it began here."
      },
      {
       "t": "Toddlers of ten months who drool need treatment",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They need a tooth, and time."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Drooling: usually too little swallowing, not too much saliva. Head up, reminders, levodopa well set.</b></li><li>Parkinson and forgetful: no hyoscine. Confused, dry, no urine: patch off.</li><li>Glycopyrronium, then botulinum toxin. After urinary retention: botulinum toxin straight away.</li><li>Coughs, pneumonias: it's running down behind too. Test the swallow, clean the teeth.</li></ul>"
  });

  add({
   "id": "the-cream-that-helped-for-a-week-57f",
   "chapter": "intertrigo",
   "chapterTitle": "Intertrigo",
   "title": "The cream that helped for a week",
   "teaser": "'It's wonderful, this cream! It helps for a week, then I need it again.' She's needed it again for eight months. Under her breasts and in the groin the skin's red, thin as paper, with stripes. Around the edge small red dots like islands. The cream's feeding what it hides.",
   "specialty": "Skin medicine / Primary care",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Islands at the Edge",
   "diagnosis": "Candida intertrigo with undiscovered diabetes, thinned by a strong steroid cream",
   "patient": "Woman, 57 years, 84 kg, 153 cm",
   "setting": "Basic health unit",
   "vitals": {
    "Temp": "36.8 °C",
    "BP": "148/88",
    "Pulse": "82"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Two silent illnesses are lying in this fold: skin that's becoming ever thinner, and sugar that's never been measured. A cream alone treats neither."
   },
   "objectives": [
    {
     "t": "Read the fold: edge, colour, dots",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop the strong steroid, dry, treat the yeast",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Ask why it always returns",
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
   "intro": "<p><b>Sore, itching, smelly folds for eight months.</b> A three-in-one cream from the shop with <b>clobetasol</b> <b>helps each time for a week</b>. <b>Gets up at night four times to pass water.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, which folds; itch, burn, pain, smell; CREAMS: name, bring along; THIRST, urine, weight; incontinence; sweat, clothes, work; psoriasis elsewhere (elbows, scalp, nails), family; partner, vaginal thrush; fever, spreading quickly; antibiotics; HIV; one-sided, never healed?",
       "a": "<b>Both sides; clobetasol + clotrimazole + gentamicin; thirsty; vaginal thrush three times this year; no psoriasis.</b>",
       "k": "key",
       "min": 1,
       "why": "Thrush three times + thirst + night urine: her sugar's knocking.",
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
       "t": "All folds, breasts, belly, groin, between the toes; edge: small pustules (Candida), scaly ring (tinea), sharp shiny red (psoriasis), brown (erythrasma); striae, vessels; pain, hot, hard (infection); elbows, scalp, nails; nodes; feet: feeling, pulses",
       "a": "<b>Shiny wet red with small pustules outside the edge; stripes, thin skin; not hot; toes white and soft between; feeling in the feet reduced.</b>",
       "k": "key",
       "min": 1,
       "why": "Islands beyond the shore = Candida.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sugar from the finger, HbA1c",
       "tier": 1,
       "tat": 3,
       "a": "<b>294; 10.2%.</b>",
       "k": "key",
       "why": "Yeast feeds on it. It's the cause behind the cause.",
       "sec": "invest"
      },
      {
       "t": "Scrape with KOH under the microscope",
       "tier": 1,
       "tat": 10,
       "a": "<b>Yeast cells and threads.</b>",
       "k": "key",
       "why": "Five minutes, and one no longer guesses.",
       "sec": "invest"
      },
      {
       "t": "Wood's lamp",
       "tier": 2,
       "tat": 3,
       "a": "<b>Doesn't glow coral red.</b>",
       "k": "key",
       "why": "Coral red = erythrasma: another drug.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, urine protein, lipids, eyes",
       "tier": 2,
       "tat": 10,
       "a": "<b>0.9; +; high; booked.</b>",
       "k": "key",
       "why": "Newly found, but surely there for years.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The islands",
     "q": "Wet red fold, small pustules beyond the edge. What is it?",
     "sec": "glance",
     "teach": "CANDIDA: wet, satellites. TINEA: ring, scaly edge, spares the scrotum. INVERSE PSORIASIS: sharp, shiny, dry, no scale, elsewhere too. ERYTHRASMA: brown, coral red. STREP: fiery, pain, children's neck. ONE-sided, never heals: PAGET: biopsy.",
     "options": [
      {
       "t": "Candida in a rubbed-raw fold. The islands at the edge give it away",
       "ok": true,
       "why": "Whoever looks at the edge spares three creams.",
       "ref": "Intertrigo chapter, glance, ddx; pattern details STANDARD"
      },
      {
       "t": "Psoriasis: more steroid",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "No psoriasis elsewhere, and yeast under the microscope."
      },
      {
       "t": "Poor hygiene",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She washes three times a day. That's part of the trouble."
      },
      {
       "t": "Shingles",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It doesn't cross the middle, and doesn't last eight months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The wonderful cream",
     "q": "What do you say about the clobetasol cream?",
     "sec": "pearls",
     "teach": "CLOBETASOL in folds: thin skin, stripes (stay!), feeds fungus, blood pressure/sugar at large amounts. STOP; for itch HYDROCORTISONE 1% × 1–2, max 5–7 days WITH azole. May flare a few days: warn. Large amounts for months: think of adrenal tiredness (weak, dizzy).",
     "options": [
      {
       "t": "Away with it: it takes the redness and feeds the yeast, and the stripes will stay. If need be hydrocortisone 1% for a few days",
       "ok": true,
       "why": "Dimming the light doesn't put out the fire.",
       "ref": "Intertrigo chapter, glance and pearls (potent steroids in folds); duration STANDARD"
      },
      {
       "t": "Carry on, it does help after all",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "For a week at a time, for eight months."
      },
      {
       "t": "Twice as often",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The skin's already as thin as paper."
      },
      {
       "t": "Change to betamethasone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The next strong one, with the same end."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "What does she get for the fold?",
     "sec": "scenarios",
     "teach": "CLOTRIMAZOLE 1% × 2, thin, beyond the edge, 2–4 weeks (1 week longer than visible). DRY: wash 1× mild, PAT dry, cool hairdryer, cotton strip in the fold, changed; bra supportive; zinc paste as protection. Wide/stubborn: fluconazole 150 mg weekly × 2–4 (check: sulfonylurea, warfarin). Toes too.",
     "options": [
      {
       "t": "Clotrimazole cream thinly twice daily for two to four weeks, pat dry, and lay a strip of cotton into the fold",
       "ok": true,
       "why": "The strip costs nothing and does half the work.",
       "ref": "Intertrigo chapter, glance, manage, scenarios; regimen STANDARD"
      },
      {
       "t": "Thick greasy ointment under a plastic film",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It'd be a greenhouse for yeast."
      },
      {
       "t": "Amoxicillin for ten days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It clears away the yeast's competitors."
      },
      {
       "t": "Rub with vinegar and salt",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "On raw skin that's torture."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sugar",
     "q": "294 mg/dL, HbA1c 10.2%, thirsty, no ketones, weight steady. What do you begin?",
     "sec": "populations",
     "teach": "DIABETES found through skin. METFORMIN 500 mg with food → 1 g × 2 over 4 weeks; HbA1c > 9–10 + symptoms: second drug (sulfonylurea: gliclazide) or basal insulin early. SGLT2 inhibitor: NOT now (genital yeast!). BP 148/88: repeat; statin; feet, eyes, kidney. Weight −5–10% = 4–8 kg.",
     "options": [
      {
       "t": "Metformin with food, raised step by step, plus a second drug or insulin at an early check, and have eyes, feet and kidneys looked at",
       "ok": true,
       "why": "The skin's given her sugar away, before the heart did.",
       "ref": "Intertrigo chapter, glance (diabetes), invest and pearls; diabetes regimen STANDARD"
      },
      {
       "t": "Dapagliflozin as the first",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It'd put sugar just where the yeast lives."
      },
      {
       "t": "Treat the fold first, sugar next year",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The fold won't heal as long as it's being sweetened."
      },
      {
       "t": "Only advice: 'no sweets'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 10.2% that isn't enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So it stays away",
     "multi": true,
     "q": "What helps so that it doesn't come back? Select all.",
     "sec": "manage",
     "teach": "Dry + airy daily; cotton; change after sweating; weight; sugar < 7% goal; incontinence care; toes: antifungal. RED FLAGS: hot, hard, quickly spreading, PAIN out of proportion, fever, black: FOURNIER: surgery NOW (diabetic!). Not healed after 4 weeks/one-sided: scrape, biopsy. Shop: no strong steroid over the counter.",
     "options": [
      {
       "t": "Every evening pat the folds dry and lay in a fresh cotton strip",
       "ok": true,
       "why": "A minute, like brushing one's teeth.",
       "ref": "Intertrigo chapter, glance, manage (moisture control); routine STANDARD"
      },
      {
       "t": "Come at once with great pain, heat, dark skin or fever",
       "ok": true,
       "why": "In people with diabetes a fold can become life-threatening overnight.",
       "ref": "Intertrigo chapter, populations; Fournier warning STANDARD"
      },
      {
       "t": "Come back if it isn't healed after four weeks, or stays on one side only",
       "ok": true,
       "why": "Then a sample's taken: cancer can look like that too.",
       "ref": "Intertrigo chapter, scenarios and pearls (Paget's: biopsy); review time STANDARD"
      },
      {
       "t": "Powder with corn starch",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "In a wet fold it clumps and rubs the skin raw."
      },
      {
       "t": "Keep a strong cream in reserve",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The next eight months would begin with it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Wet red fold with small islands at the edge: Candida. Look at the edge first.</b></li><li>No strong steroid in folds. Clotrimazole, dry, cotton strip.</li><li>Keeps coming back: measure the sugar.</li><li>One-sided and never healing: biopsy. Great pain, dark, fever: surgeon now.</li></ul>"
  });
})();
