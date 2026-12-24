/* Clinical Quest cases, set 506 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the usual drug is wrong.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "blue-fingers-at-the-prayer-wheel-70f",
   "chapter": "cold-agglutinin-disease",
   "chapterTitle": "Cold agglutinin disease (CAD)",
   "title": "The blood that hates winter",
   "teaser": "Every winter a 70-year-old woman's fingers and ears turn blue. Every winter she is pale and tired. The machine reports impossible numbers, and the steroid has not helped for a year.",
   "specialty": "Haematology",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Warm the Tube",
   "diagnosis": "Cold agglutinin disease",
   "patient": "Woman, 70 years, 49 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "100",
    "BP": "128/70",
    "Temp": "36.4 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Cold blood through a drip could destroy her red cells in one hour."
   },
   "objectives": [
    {
     "t": "Understand the impossible numbers",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop what does not help",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep her blood warm, everywhere",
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
   "intro": "<p>When turning prayer wheels at dawn <b>her fingertips and ears turn violet</b>. After cold nights <b>her urine is dark</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cold: fingers, ears, nose, pain, sores; urine; tiredness, breath; fever or cough lately; weight, night sweats, nodes; steroid since when; blood given before; kitchen, water, heating",
       "a": "<b>For four winters; blue, hardly painful, good again when warm; no recent infection; no weight loss; prednisolone 20 mg for a year without effect; washes in the cold stream.</b>",
       "k": "key",
       "min": 1,
       "why": "After a lung infection (Mycoplasma) it would pass in weeks. After four winters: chronic.",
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
       "t": "Skin when cold and warm, fingers, eyes, nodes, spleen, joints, heart",
       "a": "<b>Pale, slightly yellow eyes; violet ears, pink after warming; no nodes; spleen not felt.</b>",
       "k": "key",
       "min": 1,
       "why": "In Raynaud's the fingers go WHITE first, and the ears stay out of it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, taken cold and then again warmed to 37 °C",
       "tier": 1,
       "tat": 15,
       "a": "<b>Cold: MCV 138, Hb does not fit; warm: Hb 7.9, MCV 96.</b>",
       "k": "key",
       "why": "In the cold the cells stick together. The machine takes a clump for a giant cell.",
       "sec": "invest"
      },
      {
       "t": "Coombs test, with parts",
       "tier": 1,
       "tat": 20,
       "a": "<b>C3d strongly positive, IgG negative.</b>",
       "k": "key",
       "why": "IgG would mean the warm kind: there steroid helps.",
       "sec": "invest"
      },
      {
       "t": "Cold agglutinin titre, tube at 37 °C",
       "tier": 1,
       "tat": 20,
       "a": "<b>1:2,048 (sure from 64).</b>",
       "k": "key",
       "why": "Such a high titre proves the diagnosis.",
       "sec": "invest"
      },
      {
       "t": "LDH, bilirubin, reticulocytes; protein in the blood, marrow",
       "tier": 2,
       "tat": 30,
       "a": "<b>Cells are being destroyed; small IgM protein; few lymphoma cells in the marrow.</b>",
       "k": "key",
       "why": "A small blood disease makes the antibody.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Impossible",
     "q": "The machine says MCV 138, and Hb does not match the cells. What do you ask of the laboratory?",
     "sec": "glance",
     "teach": "Warm the tube to 37 °C for 15–30 minutes, measure at once. Transport in warm water/at the body, not in the ice box.",
     "options": [
      {
       "t": "'Please warm the sample to 37 °C, and measure it again'",
       "ok": true,
       "why": "The strange numbers are the first clue.",
       "ref": "Cold agglutinin chapter, glance, invest and pearls"
      },
      {
       "t": "'Send vitamin B12, it is a lack'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "MCV of 138 that vanishes in warmth is no lack."
      },
      {
       "t": "'The machine is broken'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "With the next patient it measures correctly."
      },
      {
       "t": "'Put the tube on ice'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would clump completely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A year of steroid",
     "q": "What about the prednisolone?",
     "sec": "scenarios",
     "teach": "Does not work in the cold kind (less than 1 in 5; STANDARD). Lower slowly. Taking out the spleen does not help either: destroyed in the liver.",
     "options": [
      {
       "t": "Lower it slowly and stop it: in this kind it does not work",
       "ok": true,
       "why": "For a year she has had only its harm.",
       "ref": "Cold agglutinin chapter, glance, scenarios and pearls; tapering STANDARD"
      },
      {
       "t": "Raise it to 60 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "More of what does not help."
      },
      {
       "t": "Take out the spleen",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Here the cells die in the liver."
      },
      {
       "t": "Stop it today",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "After a year her adrenals are asleep."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood",
     "q": "With a lung infection Hb falls to 4.9, she has chest pain. She needs blood. What is most important?",
     "sec": "scenarios",
     "teach": "Yes, give it: WARMED through a blood warmer (max 41–42 °C, never microwave), slowly, one unit, room + hands warm, drips warm. Cross-matching at 37 °C.",
     "options": [
      {
       "t": "Give it through a blood warmer, slowly, in a warm room",
       "ok": true,
       "why": "Warm blood is safe, cold blood would burst.",
       "ref": "Cold agglutinin chapter, glance, scenarios and pearls; details STANDARD"
      },
      {
       "t": "Straight from the fridge, as it is urgent",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The new cells would burst at once."
      },
      {
       "t": "Warm it in the microwave",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It destroys the cells, and can kill."
      },
      {
       "t": "No blood, because of the antibody",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "At 4.9 with chest pain she could die."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "In summer she still has 7.8 and is tired. What treatment can be offered?",
     "sec": "glance",
     "teach": "Rituximab 375 mg/m² × 4 (alone about half respond, with bendamustine more). Before: hepatitis B test! Folic acid 5 mg. Only a little anaemia and well: warmth, folic acid, wait.",
     "options": [
      {
       "t": "Rituximab through the haematologist, after a hepatitis B test, and folic acid",
       "ok": true,
       "why": "It goes to the cells that make the antibody.",
       "ref": "Cold agglutinin chapter, glance, Bhutan note, manage and drugs; details STANDARD"
      },
      {
       "t": "Iron for life",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "She lacks no iron: her cells are destroyed."
      },
      {
       "t": "Erythromycin for a year",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Without infection it does nothing."
      },
      {
       "t": "Rituximab without any test",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Hidden hepatitis B could wake and destroy her liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Winter plan",
     "multi": true,
     "q": "What do you plan with her for the winter? Select all.",
     "sec": "manage",
     "teach": "Gloves, hat over ears, warm water, bukhari with chimney, warm drinks, hot-water bottle wrapped. Fever: come early (complement). Operation: tell the anaesthetist.",
     "options": [
      {
       "t": "Gloves, a hat over the ears, and warm water for washing",
       "ok": true,
       "why": "Warmth is her cheapest medicine.",
       "ref": "Cold agglutinin chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Go to the prayer wheel at noon, not at dawn",
       "ok": true,
       "why": "She keeps what matters to her.",
       "ref": "Cold agglutinin chapter, manage; STANDARD"
      },
      {
       "t": "A card: 'Warm all drips and blood. No cooling in surgery'",
       "ok": true,
       "why": "In the emergency nobody will know it.",
       "ref": "Cold agglutinin chapter, populations and pearls"
      },
      {
       "t": "Cold baths to harden her",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would destroy her blood."
      },
      {
       "t": "Stay in bed from November to March",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Months in bed would make her weak."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Blue ears and fingers in the cold + anaemia + strange MCV: warm the tube.</b></li><li>C3d positive: the cold kind. Steroid does not help.</li><li>Blood and drips WARM.</li><li>Rituximab after a hepatitis B test. Hat and gloves.</li></ul>"
  });

  add({
   "id": "too-young-for-a-pacemaker-39f",
   "chapter": "cardiac-sarcoidosis",
   "chapterTitle": "Cardiac sarcoidosis",
   "title": "Too young for this heartbeat",
   "teaser": "A 39-year-old teacher fell over at the blackboard. Pulse 34. 'Complete block, pacemaker in, home tomorrow.' No one asks why a healthy young heart loses its wiring.",
   "specialty": "Cardiology",
   "hue": 276,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Why at Thirty-Nine?",
   "diagnosis": "Sarcoidosis of the heart with complete block",
   "patient": "Woman, 39 years, 54 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "34",
    "BP": "98/50",
    "SpO2": "97%",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In this illness the block is only the first sign. The second can be sudden death."
   },
   "objectives": [
    {
     "t": "Keep her heart beating tonight",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask why",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the device that also saves from fast rhythms",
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
   "intro": "<p>She was <b>unconscious for half a minute without warning</b>. Twice before she <b>had turned dizzy</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Warning, injury, chest pain, breath, racing; cough, skin bumps on the shins, red eyes, joints; TB; tick bite, fever; tablets; family: sudden death; rheumatic fever; delivery lately",
       "a": "<b>No warning; racing heart for ten seconds at times; dry cough for a year; painful bumps on the shins in spring, red eye last year; TB test negative; no slowing drugs; nobody died young.</b>",
       "k": "key",
       "min": 1,
       "why": "Cough, shins, eye, heart: four departments, one illness.",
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
       "t": "Neck veins, heart sounds, lungs, skin, eyes, nodes, liver, head after the fall",
       "a": "<b>Neck veins jump from time to time; first tone changing in loudness; lungs clear; two small nodes in the neck; a scar-like bump on an old scar.</b>",
       "k": "key",
       "min": 1,
       "why": "The jumping neck wave: atria and chambers beat past each other.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, monitor",
       "tier": 1,
       "tat": 3,
       "a": "<b>Complete block, broad beats 34; at night a run of 14 fast broad beats.</b>",
       "k": "key",
       "why": "Slow AND dangerously fast in the same heart.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart",
       "tier": 1,
       "tat": 20,
       "a": "<b>Ejection fraction 42%, upper septum thin.</b>",
       "k": "key",
       "why": "A thin upper septum in a young person is typical.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray or CT",
       "tier": 1,
       "tat": 20,
       "a": "<b>Large nodes on both sides of the lung root.</b>",
       "k": "key",
       "why": "TB and lymphoma must be excluded.",
       "sec": "invest"
      },
      {
       "t": "Sample from a node in the neck",
       "tier": 1,
       "tat": 30,
       "a": "<b>Granulomas WITHOUT decay, TB tests negative.</b>",
       "k": "key",
       "why": "An easy place for proof, far away from the heart.",
       "sec": "invest"
      },
      {
       "t": "Heart MRI and FDG-PET (abroad)",
       "tier": 2,
       "tat": 40,
       "a": "<b>Inflamed spots in the septum.</b>",
       "k": "key",
       "why": "MRI BEFORE the device, if she is stable enough.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "Pulse 34, unconscious twice, block with broad beats. What do you do now?",
     "sec": "manage",
     "teach": "Pads on the chest, atropine rarely helps in the broad kind; adrenaline 2–10 µg/min or pacing from outside, then temporary lead (STANDARD). Potassium, troponin, Lyme if travelled.",
     "options": [
      {
       "t": "Monitor with pads on, pacing from outside ready, and a temporary lead",
       "ok": true,
       "why": "Broad beats at 34 can stop at any moment.",
       "ref": "Cardiac sarcoidosis chapter, manage; acute steps STANDARD"
      },
      {
       "t": "Atropine, and then to the ward",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In this kind of block it seldom works."
      },
      {
       "t": "Bisoprolol against the fast run",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Without a pacemaker it could stop her heart."
      },
      {
       "t": "Home, with a date next week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The next fall could be the last."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why",
     "q": "'Pacemaker in, home tomorrow.' What do you ask?",
     "sec": "pearls",
     "teach": "Under 60 + block without a cause = search: sarcoid, inflamed heart muscle, Lyme, rheumatic, inherited (lamin), tablets. MRI/PET first, as devices disturb the picture.",
     "options": [
      {
       "t": "'Why does she have it at 39?' Under 60 a cause must be sought before one says 'worn out'",
       "ok": true,
       "why": "In up to a quarter sarcoidosis is behind it.",
       "ref": "Cardiac sarcoidosis chapter, glance, scenarios and pearls; share STANDARD"
      },
      {
       "t": "Nothing: a block is a block",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The dangerous fast rhythms would be missed."
      },
      {
       "t": "'Has she studied too much?'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Studying does not cut the wiring."
      },
      {
       "t": "'Is she pregnant?' and nothing else",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It must be known, but it does not explain it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which device",
     "q": "Block, EF 42%, fast run at night. Which device?",
     "sec": "glance",
     "teach": "ICD: paces AND shocks, best with two chambers paced. A simple pacemaker does not stop fast rhythms.",
     "options": [
      {
       "t": "One that paces and can also give a shock (ICD)",
       "ok": true,
       "why": "She has both dangers in one heart.",
       "ref": "Cardiac sarcoidosis chapter, glance, scenarios and pearls"
      },
      {
       "t": "A simple pacemaker",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "From the fast rhythm it would not save her."
      },
      {
       "t": "None, only steroid",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The block could stop her heart first."
      },
      {
       "t": "Wait for ten years",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She has no ten years without it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calm the inflammation",
     "q": "TB is excluded, granulomas proved, PET active. What does she get?",
     "sec": "manage",
     "teach": "Prednisolone 30–40 mg, down over 6–12 months + methotrexate 10–20 mg ONCE A WEEK with folic acid (STANDARD). Contraception! PET after 3–6 months. Heart failure tablets.",
     "options": [
      {
       "t": "Prednisolone in falling doses and early methotrexate once a week, with contraception",
       "ok": true,
       "why": "So steroid can be kept small.",
       "ref": "Cardiac sarcoidosis chapter, glance, manage and pearls; doses STANDARD"
      },
      {
       "t": "Methotrexate every day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It destroys marrow and gut: deadly."
      },
      {
       "t": "Prednisolone 60 mg for five years",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It ruins bones, sugar and eyes."
      },
      {
       "t": "TB drugs for a year, to be safe",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "TB is excluded, and her heart stays inflamed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four departments",
     "multi": true,
     "q": "What do you learn from it for others? Select all.",
     "sec": "presentation",
     "teach": "Known sarcoid: at each visit 'fainted, racing, breathless?' + ECG. Eye doctor yearly. Calcium. Family: not directly inherited.",
     "options": [
      {
       "t": "Everyone with sarcoidosis: ask about fainting and racing, and do an ECG",
       "ok": true,
       "why": "The heart can be ill before one feels it.",
       "ref": "Cardiac sarcoidosis chapter, glance and scenarios; ECG STANDARD"
      },
      {
       "t": "Cough, eye, skin and heart in one person: look for one cause",
       "ok": true,
       "why": "The four files never met.",
       "ref": "Cardiac sarcoidosis chapter, glance; STANDARD"
      },
      {
       "t": "Fainting without warning is the heart until proved otherwise",
       "ok": true,
       "why": "Ordinary fainting announces itself.",
       "ref": "Cardiac sarcoidosis chapter, presentation; STANDARD"
      },
      {
       "t": "An ICD for everyone with a cough",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is only for those at risk of fast rhythms."
      },
      {
       "t": "Vitamin D in high dose for all with sarcoidosis",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It can push calcium dangerously high."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Heart block under 60: ask WHY. Think of sarcoidosis.</b></li><li>Fainting without warning: the heart.</li><li>ICD, not a simple pacemaker, when fast rhythms or a weak heart are present.</li><li>Steroid short, methotrexate once a WEEK.</li></ul>"
  });

  add({
   "id": "the-paw-print-in-her-kidney-54f",
   "chapter": "xanthogranulomatous-pyelonephritis",
   "chapterTitle": "Xanthogranulomatous pyelonephritis",
   "title": "The paw in the picture",
   "teaser": "Eight courses of antibiotics in two years. A 54-year-old woman loses weight, and her side aches. The CT shows a large kidney with a mark like a bear's paw. 'Cancer,' someone whispers.",
   "specialty": "Urology",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Eighth Course",
   "diagnosis": "Kidney destroyed by a stone and long infection (xanthogranulomatous)",
   "patient": "Woman, 54 years, 47 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "106",
    "BP": "112/68",
    "Glucose": "286 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The kidney no longer works, but it poisons her. It can break through to bowel or skin."
   },
   "objectives": [
    {
     "t": "Stop counting courses, look for the cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Make her fit before the operation",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take out what is dead, spare what lives",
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
   "intro": "<p>She has <b>fever that returns after every course</b>, <b>pain in the right side</b>, and has <b>lost 9 kg</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Courses: which, how long; cultures; stones: known, passed; diabetes: treated; weight, sweats, TB; blood in the urine; smoking; other kidney; opening in the skin",
       "a": "<b>Eight courses, two cultures (Proteus); 'large stone' seen five years ago, surgery put off; diabetes since eight years, takes tablets at times; no TB contact; does not smoke.</b>",
       "k": "key",
       "min": 1,
       "why": "Proteus makes the urine alkaline, and stones grow. The stone feeds the germs.",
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
       "t": "Side, belly, skin of the back, legs, nodes, lungs",
       "a": "<b>Large, firm, sore lump on the right; skin in the side red and soft; pale.</b>",
       "k": "key",
       "min": 1,
       "why": "Red, soft skin: pus is looking for a way out.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast",
       "tier": 1,
       "tat": 30,
       "a": "<b>Right kidney large, full of dark round hollows around a branching stone, pus behind it; left normal.</b>",
       "k": "key",
       "why": "The hollows are pus and fat, like the pads of a paw.",
       "sec": "invest"
      },
      {
       "t": "Urine culture, blood culture",
       "tier": 1,
       "tat": 10,
       "a": "<b>Proteus mirabilis, sensitive to ceftriaxone.</b>",
       "k": "key",
       "why": "It decides the antibiotic, not habit.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, Hb, albumin, HbA1c",
       "tier": 1,
       "tat": 15,
       "a": "<b>1.1; 8.6; 2.4; 11.8%.</b>",
       "k": "key",
       "why": "Weak, anaemic and sugary: first build her up.",
       "sec": "invest"
      },
      {
       "t": "How much does each kidney do?",
       "tier": 1,
       "tat": 30,
       "a": "<b>Right 4%, left 96%.</b>",
       "k": "key",
       "why": "The right one cannot be saved, and is not needed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The ninth?",
     "q": "Fever again. 'Then the ninth course.' What do you say?",
     "sec": "pearls",
     "teach": "Infection returns with the same germ = stone, block, pus: picture! Branching stone: always treat.",
     "options": [
      {
       "t": "'Now a picture: the same germ returns because it lives in the stone'",
       "ok": true,
       "why": "Germs in the stone are out of reach of any drug.",
       "ref": "Xanthogranulomatous chapter, glance and pearls"
      },
      {
       "t": "'Yes, a stronger one'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The stone would remain, and so would the germ."
      },
      {
       "t": "'Yes, for a year'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It breeds resistance, and she grows weaker."
      },
      {
       "t": "'Drink more, then it will go'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A stone like a coral cannot be washed out."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cancer?",
     "q": "'Cancer,' whispers the family. How sure can one be?",
     "sec": "ddx",
     "teach": "Stone + dead kidney + pus + Proteus: this. But the two can look alike, seldom both. TB too: test urine. Only part of the kidney affected: sample before removing.",
     "options": [
      {
       "t": "'It is most probably a long infection. The tissue will be examined, as cancer can look alike'",
       "ok": true,
       "why": "Honest, and without a false promise.",
       "ref": "Xanthogranulomatous chapter, glance, ddx and scenarios"
      },
      {
       "t": "'Yes, it is cancer'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is not proved, and probably wrong."
      },
      {
       "t": "'No, for sure not'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Only the tissue can say that."
      },
      {
       "t": "'I may not tell you anything'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Silence frightens more than the truth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the knife",
     "multi": true,
     "q": "38.4 °C, pus behind the kidney, HbA1c 11.8, albumin 2.4. What before the operation? Select all.",
     "sec": "scenarios",
     "teach": "Ceftriaxone 2 g daily; drain the pus by a tube; insulin to 110–180 mg/dL; food rich in protein, Hb; 1–3 weeks, then operate (STANDARD). Shock: at once.",
     "options": [
      {
       "t": "Ceftriaxone by the culture, and drain the pus with a tube",
       "ok": true,
       "why": "A calmer field makes surgery safer.",
       "ref": "Xanthogranulomatous chapter, scenarios, manage and drugs; dose STANDARD"
      },
      {
       "t": "Insulin until the sugar is under control",
       "ok": true,
       "why": "Sugar feeds germs, and opens wounds.",
       "ref": "Xanthogranulomatous chapter, populations"
      },
      {
       "t": "Two weeks of good food, eggs, cheese, dal, and treat the anaemia",
       "ok": true,
       "why": "With albumin 2.4 no wound heals.",
       "ref": "Xanthogranulomatous chapter; STANDARD"
      },
      {
       "t": "Operate tonight, although she is stable",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The risk would be many times higher."
      },
      {
       "t": "Gentamicin for three weeks",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would harm the one kidney she has."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "All of it?",
     "q": "The right kidney does 4%. What is the operation?",
     "sec": "glance",
     "teach": "Remove the whole kidney with stone and pus, usually OPEN (all grown together: bowel, great vein). Experienced surgeon, blood ready. Only part ill: spare the rest.",
     "options": [
      {
       "t": "Remove the whole right kidney with the stone, by an experienced surgeon, with blood ready",
       "ok": true,
       "why": "4 percent help her nothing, and the infection is killing her.",
       "ref": "Xanthogranulomatous chapter, glance and manage; technique STANDARD"
      },
      {
       "t": "Only the stone",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The dead kidney would go on making pus."
      },
      {
       "t": "Break up the stone by shock waves",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With pus behind it this can cause blood poisoning."
      },
      {
       "t": "No operation: tablets for life",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The kidney would break through skin or bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Five years ago",
     "q": "What would have saved this kidney five years ago?",
     "sec": "pearls",
     "teach": "Branching stone (staghorn): remove completely, even without pain. Now: the LEFT kidney: ultrasound yearly, drink 2.5 L, culture when ill, sugar, pressure, no NSAID.",
     "options": [
      {
       "t": "Removing the large stone at that time, and now watching the left kidney",
       "ok": true,
       "why": "'It does not hurt' was no reason to wait.",
       "ref": "Xanthogranulomatous chapter, Bhutan note and pearls; follow-up STANDARD"
      },
      {
       "t": "Nothing: it was fate",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The stone was known, and could be removed."
      },
      {
       "t": "Antibiotics every day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They do not dissolve a stone."
      },
      {
       "t": "No more cheese and milk",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Too little calcium even brings stones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>The same infection again and again: make a picture. The germ lives in the stone.</b></li><li>Large, dead kidney + stone + hollows like a paw: this disease, not at once cancer.</li><li>First pus, sugar and food, then remove the kidney.</li><li>Treat branching stones early, even without pain.</li></ul>"
  });

  add({
   "id": "after-the-festival-lunch-6w",
   "chapter": "nontyphoidal-salmonella",
   "chapterTitle": "Non-typhoidal Salmonella (gastroenteritis and invasive disease)",
   "title": "Forty ill, one in danger",
   "teaser": "After a festival lunch forty people have diarrhoea. Thirty-nine need only water, salt and patience. The fortieth is six weeks old, and is hardly crying. He did not eat anything there.",
   "specialty": "Paediatrics / Public health",
   "hue": 128,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Fortieth",
   "diagnosis": "Salmonella infection in the blood of a young baby",
   "patient": "Boy, 6 weeks, 4.2 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "38.9 °C",
    "Pulse": "186",
    "RR": "58",
    "Glucose": "62 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In young babies this germ goes from the gut into blood, bones and brain."
   },
   "objectives": [
    {
     "t": "Pick out the one from forty",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat him, and not all the others",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the pot",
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
   "intro": "<p>His mother <b>had diarrhoea first</b>. Since last night he has had <b>loose stool, drinks little and sleeps too much</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Festival: food, time, how many ill, after how many hours; baby: feeds, who prepares, hands; stool blood; fits, vomiting; born early; mother's milk; HIV",
       "a": "<b>Egg salad and chicken, stood for five hours in the sun; first ill after 14 hours; he gets breast milk and a bottle that his ill mother prepares; two streaks of blood; born on time; mother HIV negative.</b>",
       "k": "key",
       "min": 1,
       "why": "The germ came to him by hands and bottle.",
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
       "t": "Awareness, crying, soft spot, refill, skin, belly, joints and bones, lungs, neck",
       "a": "<b>Sleepy, whimpers; soft spot level, not bulging; refill 4 s; mouth dry; moves all limbs.</b>",
       "k": "key",
       "min": 1,
       "why": "At six weeks a stiff neck is often missing in meningitis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood culture, stool culture",
       "tier": 1,
       "tat": 10,
       "a": "<b>Salmonella (not typhoid) in BOTH.</b>",
       "k": "key",
       "why": "In the blood: treatment is a must.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture",
       "tier": 1,
       "tat": 20,
       "a": "<b>4 white cells, normal.</b>",
       "k": "key",
       "why": "Under three months with fever and ill: it belongs to it. It decides dose and duration.",
       "sec": "invest"
      },
      {
       "t": "Sodium, creatinine, blood gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sodium 148; slightly acid.</b>",
       "k": "key",
       "why": "Too much water lost: replace slowly.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who needs a drug",
     "multi": true,
     "q": "Forty people. Who needs an antibiotic? Select all.",
     "sec": "glance",
     "teach": "YES: under 3 months, sickle cell, HIV, weak defence, vessel graft, very ill, germ in blood. Also over 65 with vessel disease (STANDARD). NO: healthy with diarrhoea.",
     "options": [
      {
       "t": "The baby of six weeks",
       "ok": true,
       "why": "At his age the gut does not hold the germ back.",
       "ref": "Salmonella chapter, glance and scenarios"
      },
      {
       "t": "A woman with HIV and few CD4 cells, with fever",
       "ok": true,
       "why": "The germ easily goes into the blood.",
       "ref": "Salmonella chapter, glance"
      },
      {
       "t": "A man of 70 with an artificial piece of aorta and fever",
       "ok": true,
       "why": "It loves to settle on grafts: blood culture first.",
       "ref": "Salmonella chapter, glance and scenarios"
      },
      {
       "t": "The healthy cook with diarrhoea",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It does not shorten it, and he carries the germ longer."
      },
      {
       "t": "All forty, to be safe",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Resistance and longer shedding are the price."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "q": "Refill 4 seconds, sleepy, 4.2 kg. What in the first hour?",
     "sec": "manage",
     "teach": "Ringer's 10 mL/kg = 42 mL over 15–30 min, look again, up to 3–4 times (STANDARD). Glucose under 54: 2 mL/kg G10 = 8 mL. Oxygen. Then slow, sodium 148: over 48 h.",
     "options": [
      {
       "t": "Fluid 10 mL/kg, so 42 mL, look again, and antibiotic after blood culture",
       "ok": true,
       "why": "Small steps: too much is dangerous as well.",
       "ref": "Salmonella chapter, manage; amounts STANDARD"
      },
      {
       "t": "420 mL quickly",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times the step: lungs and brain would swell."
      },
      {
       "t": "ORS by spoon at home",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He is in shock and hardly drinks."
      },
      {
       "t": "Loperamide",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It paralyses the gut, and can kill babies."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "What does he get, and how much?",
     "sec": "drugs",
     "teach": "Ceftriaxone 80–100 mg/kg/day = 336–420 mg once daily (or cefotaxime 50 mg/kg × 4 under 1 month; NOT with calcium drip). Blood: 10–14 days, brain: 4 weeks (STANDARD). No ciprofloxacin first.",
     "options": [
      {
       "t": "Ceftriaxone about 400 mg once a day into the vein, 10–14 days",
       "ok": true,
       "why": "It reaches blood, bones and brain.",
       "ref": "Salmonella chapter, glance and drugs; dose STANDARD"
      },
      {
       "t": "Amoxicillin syrup",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Many of these germs are resistant to it."
      },
      {
       "t": "Ceftriaxone 4 g",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times his dose."
      },
      {
       "t": "Gentamicin alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not reach the germ inside the cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Breast milk",
     "q": "The mother has diarrhoea. May she go on breastfeeding?",
     "sec": "populations",
     "teach": "YES. Wash hands with soap before each feed and after the toilet. Bottle away: or boil everything. Others with diarrhoea do not touch his food.",
     "options": [
      {
       "t": "Yes, more often, with clean hands. The bottle goes",
       "ok": true,
       "why": "The milk protects him. Hands and bottle brought the germ.",
       "ref": "Salmonella chapter; STANDARD"
      },
      {
       "t": "No, not for two weeks",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would lose his best protection."
      },
      {
       "t": "Only formula milk",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The next bottle could bring the next germ."
      },
      {
       "t": "Water with sugar in place of milk",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He is losing salt, and needs food."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pot",
     "q": "Forty ill after one meal. What do you do as district medical officer?",
     "sec": "pearls",
     "teach": "Report the same day. List: who ate what, who ill, when. Keep leftovers cold, stool of 5–10 people. Kitchen: eggs/chicken cooked through, under 5 °C or over 60 °C, 2-hour rule. Cook away until 48 h well.",
     "options": [
      {
       "t": "Report today, make a list of who ate what, keep leftovers, and teach the kitchen",
       "ok": true,
       "why": "So one finds the egg salad, and prevents the next festival outbreak.",
       "ref": "Salmonella chapter, Bhutan note; steps STANDARD"
      },
      {
       "t": "Punish the cook in public",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Next time nobody would report."
      },
      {
       "t": "Nothing: it will pass",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Tomorrow the same bowl may be served elsewhere."
      },
      {
       "t": "Ban all festivals",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It was the sun on the salad, not the festival."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Salmonella diarrhoea in healthy people: fluid, no antibiotic.</b></li><li>Under three months, HIV, sickle cell, graft, or in the blood: ceftriaxone.</li><li>Go on breastfeeding, with clean hands.</li><li>Many ill after one meal: report, list, leftovers.</li></ul>"
  });

  add({
   "id": "the-drug-that-made-her-weaker-9f",
   "chapter": "congenital-myasthenic-syndromes",
   "chapterTitle": "Congenital myasthenic syndromes (CMS)",
   "title": "The right drug for the wrong girl",
   "teaser": "A nine-year-old girl's eyelids droop, and by evening she cannot climb stairs. 'Myasthenia,' they said, and gave the usual tablet. Since then she has been getting weaker.",
   "specialty": "Neurology / Paediatrics",
   "hue": 242,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Negative, Since Birth",
   "diagnosis": "Inherited weakness between nerve and muscle (congenital myasthenic syndrome, DOK7)",
   "patient": "Girl, 9 years, 22 kg",
   "setting": "National referral hospital",
   "vitals": {
    "RR": "24",
    "SpO2": "96%",
    "Pulse": "92",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With the next cold her breath could fail at night."
   },
   "objectives": [
    {
     "t": "Ask when it really began",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop what makes her worse",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the gene, and have a plan for breathing",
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
   "intro": "<p>She has <b>been taking pyridostigmine for five weeks</b>. Now she <b>needs help from the chair</b> and <b>tires while chewing</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Beginning: as a baby? weak cry, feeding, walking late; blue spells with fever; evening worse; eyes, chewing, breath; parents related, sisters and brothers; antibodies; what since the tablet",
       "a": "<b>Drooping lids since birth; walked at 20 months, falls often; twice blue with fever as a toddler; parents are cousins; an older brother 'the same, but never treated'; worse since week two of the tablet.</b>",
       "k": "key",
       "min": 1,
       "why": "Since birth, and a brother: she was born with it, not attacked by her own body.",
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
       "t": "Lids after looking up for a minute, eye movements, face, neck, arms, legs, walk, back, reflexes, breath: count in one breath; sweating, spit, pupils",
       "a": "<b>Lids fall; eyes move freely; hips and shoulders weaker than hands; waddling gait; counts to 14; no heavy sweating or spit.</b>",
       "k": "key",
       "min": 1,
       "why": "Free eye movements with weak hips: typical of one kind (DOK7).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Antibodies (AChR, MuSK)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Negative + since birth + brother: think of inherited forms.",
       "sec": "invest"
      },
      {
       "t": "Nerve test with repeated stimulation",
       "tier": 1,
       "tat": 30,
       "a": "<b>Falls by 28%.</b>",
       "k": "key",
       "why": "It proves the place: between nerve and muscle, but not the cause.",
       "sec": "invest"
      },
      {
       "t": "Breathing capacity lying and sitting",
       "tier": 1,
       "tat": 10,
       "a": "<b>58% and 46%.</b>",
       "k": "key",
       "why": "Worse on lying: the diaphragm is weak.",
       "sec": "invest"
      },
      {
       "t": "Gene test (sent abroad)",
       "tier": 1,
       "tat": 20,
       "a": "<b>DOK7, both copies.</b>",
       "k": "key",
       "why": "The gene decides which drug helps.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Negative",
     "q": "Antibodies negative, since birth, brother affected. What does it mean?",
     "sec": "glance",
     "teach": "Inherited: no immune illness. Steroid, azathioprine, immunoglobulin and thymus surgery do nothing but harm.",
     "options": [
      {
       "t": "She was born with a faulty link between nerve and muscle: no treatment against the immune system",
       "ok": true,
       "why": "There is no attack that one could calm.",
       "ref": "Congenital myasthenia chapter, glance and pearls"
      },
      {
       "t": "More steroid, as the test can be wrong",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For years she would have only the harm."
      },
      {
       "t": "Take out the thymus",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It has nothing to do with it."
      },
      {
       "t": "She does not want to walk",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The nerve test proves the opposite."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Weaker",
     "q": "She has been weaker since taking pyridostigmine. What do you do?",
     "sec": "scenarios",
     "teach": "In DOK7, slow-channel, AChE lack: it makes worse. Stop. Others need it: therefore the gene first. Differentiate: overdose = spit, sweat, cramps, small pupils.",
     "options": [
      {
       "t": "Stop it: in some inherited kinds it makes weakness worse",
       "ok": true,
       "why": "The usual drug is the wrong one for her gene.",
       "ref": "Congenital myasthenia chapter, glance, scenarios and pearls"
      },
      {
       "t": "Double it",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She might need a machine to breathe."
      },
      {
       "t": "Go on: it takes time",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Five weeks of getting worse are an answer."
      },
      {
       "t": "Change to neostigmine injections",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is the same mistake through a needle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "The gene test shows DOK7. Which cheap, well-known drug helps?",
     "sec": "drugs",
     "teach": "SALBUTAMOL TABLETS/syrup about 0.1 mg/kg × 2–3 = 2 mg × 2–3 (STANDARD), or ephedrine. Works over weeks to months. Watch pulse, potassium, tremor, ECG.",
     "options": [
      {
       "t": "Salbutamol by mouth, slowly raised",
       "ok": true,
       "why": "Known from asthma, here it strengthens the link over months.",
       "ref": "Congenital myasthenia chapter, glance and drugs; dose STANDARD"
      },
      {
       "t": "Salbutamol 20 mg three times a day",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is ten times the dose: racing heart, low potassium."
      },
      {
       "t": "Fluoxetine",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is for another kind (slow-channel), and can harm here."
      },
      {
       "t": "Calcium tablets",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They do not mend the link."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A cold",
     "q": "She has a cold and fever. At night she sweats, sleeps restlessly, headache in the morning. What does it mean?",
     "sec": "populations",
     "teach": "Breath too weak at night: CO₂. Measure capacity, blood gas, night oxygen. Mask machine (NIV), cough help, antibiotic early. Family learns bag-mask. Flu vaccine.",
     "options": [
      {
       "t": "Her breathing is failing at night: hospital, measure CO₂, and mask ventilation if needed",
       "ok": true,
       "why": "Oxygen saturation falls only when it is already late.",
       "ref": "Congenital myasthenia chapter, presentation, scenarios and pearls; signs STANDARD"
      },
      {
       "t": "Cough syrup with codeine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would brake her breathing further."
      },
      {
       "t": "Only oxygen by a tube in the nose",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It hides that CO₂ is rising."
      },
      {
       "t": "A sleeping tablet",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With weak breathing she might not wake up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Forbidden list",
     "multi": true,
     "q": "What stands on her card, and who else is to be seen? Select all.",
     "sec": "pearls",
     "teach": "Avoid: gentamicin, erythromycin/azithromycin, ciprofloxacin, magnesium IV, beta-blocker, muscle relaxants (STANDARD). Brother: test + treat. Parents: genetic advice.",
     "options": [
      {
       "t": "'Caution: gentamicin, ciprofloxacin, erythromycin, magnesium, muscle relaxants'",
       "ok": true,
       "why": "They all weaken the same link.",
       "ref": "Congenital myasthenia chapter; list STANDARD"
      },
      {
       "t": "Examine the brother: he has waited 14 years for it",
       "ok": true,
       "why": "The cheap tablet could change his life.",
       "ref": "Congenital myasthenia chapter, pearls; STANDARD"
      },
      {
       "t": "Offer the parents advice on inheritance",
       "ok": true,
       "why": "In each pregnancy the chance is one in four.",
       "ref": "Congenital myasthenia chapter, glance; figure STANDARD"
      },
      {
       "t": "'No school, she must rest'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "With lift, breaks and a friend she belongs there."
      },
      {
       "t": "'No vaccines'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Every infection is dangerous for her."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Drooping lids since birth, negative antibodies, a brother affected: inherited, not immune.</b></li><li>No steroid. Gene first, then the drug.</li><li>Worse on pyridostigmine: stop. In DOK7 salbutamol helps.</li><li>Fever: watch her breathing at night.</li></ul>"
  });
})();
