/* Clinical Quest cases, set 500 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: two fires at once.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "skin-that-hurts-under-the-shirt-32m",
   "chapter": "angiostrongyliasis",
   "chapterTitle": "Angiostrongyliasis — Eosinophilic Meningitis (Rat Lungworm)",
   "title": "Even his shirt hurts",
   "teaser": "A 32-year-old man has had the worst headache of his life for a week, and hardly any fever. His skin burns under his shirt. Two weeks ago, on a bet, he ate something raw.",
   "specialty": "Infectious disease / Neurology",
   "hue": 120,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Count the Eosinophils",
   "diagnosis": "Worm meningitis from raw snails (Angiostrongylus)",
   "patient": "Man, 32 years, 64 kg",
   "setting": "Regional hospital in the south",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "84",
    "BP": "128/78",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "High pressure in the head torments him, and can cost him his sight."
   },
   "objectives": [
    {
     "t": "Exclude the deadly germs first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Order the right cell count",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Calm the inflammation, not only the worm",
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
   "intro": "<p>He has <b>severe headache, a stiff neck and vomits</b>. The skin of his back and arms <b>burns at the lightest touch</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Food in the last weeks: snails, prawns, crabs, salad; when; others ill; fever, skin, double vision, passing urine, TB contact, HIV, pork, travel, antibiotics",
       "a": "<b>Two raw river snails 13 days ago; his friend ate one, and has headache as well; double vision since yesterday; urine fine; no TB contact; HIV test negative; no antibiotics.</b>",
       "k": "key",
       "min": 1,
       "why": "The friend is the second clue, and the second patient.",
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
       "t": "Awareness, neck, skin spots, skin feeling, eye movements, back of the eye, strength, walk",
       "a": "<b>Clear; stiff neck; no spots; touch on the back burns; left eye does not go outwards; discs slightly blurred; strength normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The eye that does not go outwards: the pressure in the head is high.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the head",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal, no cysts.</b>",
       "k": "key",
       "why": "Blurred discs: first the picture, then the needle. Cysts would mean pork tapeworm.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture: PRESSURE, cells WITH eosinophil count, protein, glucose, Gram, TB test, cryptococcus",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pressure 34 cm; 680 cells, 42% EOSINOPHILS; protein high; glucose normal; no germs, TB and fungus negative.</b>",
       "k": "key",
       "why": "If one does not ask for it, the report says only 'white cells'.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>Eosinophils 14%.</b>",
       "k": "key",
       "why": "A hint, but blood alone does not prove it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "q": "Stiff neck and headache, cause unknown. What do you do until the result is there?",
     "sec": "manage",
     "teach": "Treat as bacterial until excluded: ceftriaxone 2 g every 12 h + dexamethasone (STANDARD). Result clear: stop.",
     "options": [
      {
       "t": "Begin antibiotics as for bacterial meningitis, until it is excluded",
       "ok": true,
       "why": "The deadliest possibility comes first.",
       "ref": "Angiostrongylus chapter, manage; drugs STANDARD"
      },
      {
       "t": "Painkillers, and wait for the laboratory",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "If it were bacterial, he could be dead by morning."
      },
      {
       "t": "A worm tablet at once",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Without excluding others, and without steroid, it is risky."
      },
      {
       "t": "Send him home with migraine tablets",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Migraine does not stiffen the neck for a week."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "42 percent",
     "q": "42% eosinophils in the spinal fluid. What does it mean?",
     "sec": "glance",
     "teach": "10% or more = eosinophilic meningitis: raw snails/prawns/crab/salad: Angiostrongylus. Raw fish + wandering swelling: Gnathostoma. Cysts: pork tapeworm.",
     "options": [
      {
       "t": "Worm larvae in the membranes of the brain, most likely from the snails",
       "ok": true,
       "why": "Bacteria and viruses do not do this.",
       "ref": "Angiostrongylus chapter, glance and ddx"
      },
      {
       "t": "An allergy to soap",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not get into the spinal fluid."
      },
      {
       "t": "Bacterial meningitis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then neutrophils dominate, and glucose is low."
      },
      {
       "t": "A laboratory error",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The blood shows raised eosinophils as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What is the main treatment?",
     "sec": "manage",
     "teach": "Prednisolone 60 mg daily for 2 weeks. Paracetamol. Lumbar puncture again for pressure. Albendazole only WITH steroid, specialist decides. Most recover in 4–6 weeks (STANDARD).",
     "options": [
      {
       "t": "Prednisolone 60 mg daily for two weeks, and pain relief",
       "ok": true,
       "why": "The dying larvae inflame the brain, and the worm dies by itself.",
       "ref": "Angiostrongylus chapter, glance, manage and drugs"
      },
      {
       "t": "Albendazole alone, in high dose",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Many larvae dying at once make it worse."
      },
      {
       "t": "Ceftriaxone for three weeks",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "No bacterium has been found."
      },
      {
       "t": "Morphine for four weeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It hides the pressure, and heals nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressure",
     "q": "On day three the headache is unbearable again. Pressure was 34. What helps fastest?",
     "sec": "glance",
     "teach": "Second lumbar puncture: let out 20–30 mL until under 20 cm (STANDARD). Relief within minutes. Look at the eyes.",
     "options": [
      {
       "t": "Another lumbar puncture, letting fluid out until the pressure is normal",
       "ok": true,
       "why": "Relief comes while the needle is still in.",
       "ref": "Angiostrongylus chapter, glance and manage; amounts STANDARD"
      },
      {
       "t": "Stronger light in the room",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Bright light torments him and lowers no pressure."
      },
      {
       "t": "Furosemide only",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It works badly here, and dries him out."
      },
      {
       "t": "Wait until the two weeks are over",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "His optic nerves are under pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The friend, and others",
     "multi": true,
     "q": "What do you do beyond this bed? Select all.",
     "sec": "pearls",
     "teach": "Friend: examine, lumbar puncture if headache. Cook snails, prawns, crabs through. Wash salad leaf by leaf. Children: do not let them play with slugs. Report.",
     "options": [
      {
       "t": "Call the friend with the headache today",
       "ok": true,
       "why": "One case is seldom alone.",
       "ref": "Angiostrongylus chapter, pearls; contact STANDARD"
      },
      {
       "t": "'Cook snails, prawns and crabs through, and wash salad leaf by leaf'",
       "ok": true,
       "why": "Larvae also sit in the slime on salad.",
       "ref": "Angiostrongylus chapter, glance and Bhutan note"
      },
      {
       "t": "Report it: it is hardly known in Bhutan",
       "ok": true,
       "why": "The next doctor will then think of it.",
       "ref": "Angiostrongylus chapter, Bhutan note"
      },
      {
       "t": "Isolate the patient",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not pass from person to person."
      },
      {
       "t": "Lemon juice makes snails safe",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not kill the larvae."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Severe headache, little fever, burning skin, raw snails: worm meningitis.</b></li><li>Ask the laboratory for eosinophils in the spinal fluid.</li><li>First cover bacteria. Then prednisolone for two weeks.</li><li>High pressure: lumbar puncture again.</li></ul>"
  });

  add({
   "id": "three-years-of-eczema-cream-17f",
   "chapter": "cutaneous-tb",
   "chapterTitle": "Cutaneous Tuberculosis",
   "title": "Three years of cream",
   "teaser": "A 17-year-old student has a reddish-brown patch on her cheek. It grows at the edge and scars in the middle. Five creams, three years. No one has ever taken a sample.",
   "specialty": "Dermatology / TB",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Tissue, Not Swab",
   "diagnosis": "Tuberculosis of the skin",
   "patient": "Girl, 17 years, 45 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "78",
    "BP": "106/68",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It eats away nose and ear, and in the scar cancer can grow years later."
   },
   "objectives": [
    {
     "t": "Doubt an 'eczema' that never itches",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get proof from tissue",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Search the rest of the body, and heal it",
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
   "intro": "<p>She hides a <b>patch on her left cheek</b> behind her hair. It <b>does not hurt or itch</b>, and has been <b>growing slowly for three years</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, itching, pain, feeling in the patch, creams with steroid, fever, cough, weight, neck glands, TB in the family, HIV, travel, sun, how she lives with it",
       "a": "<b>Never itched; feels touch in it; betamethasone cream for a year: it grew; grandfather with TB in the same room four years ago; tired; 'I do not go to school dances any more'.</b>",
       "k": "key",
       "min": 1,
       "why": "Steroid cream feeds it. The grandfather is the source.",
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
       "t": "Patch: edge, middle, press with a glass slide; feeling; nerves thick?; neck, armpit, joints, lungs",
       "a": "<b>4 cm, raised edge, scar in the middle; under the glass brown like apple jelly; feeling normal; nerves thin; small firm node at the jaw; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Feeling normal and nerves thin: against leprosy.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Skin sample from the edge: under the microscope, culture and Xpert",
       "tier": 1,
       "tat": 20,
       "a": "<b>Granulomas; Xpert positive, sensitive to rifampicin.</b>",
       "k": "key",
       "why": "A swab from the surface finds almost nothing.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray; sputum if she coughs",
       "tier": 1,
       "tat": 20,
       "a": "<b>Small old scar at the top.</b>",
       "k": "key",
       "why": "Look for TB elsewhere in everyone.",
       "sec": "invest"
      },
      {
       "t": "HIV test",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It belongs to every TB patient.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Eczema?",
     "q": "What speaks against eczema?",
     "sec": "presentation",
     "teach": "No itch, ONE place, years, raised edge, scar in the middle, worse with steroid. Rule: a patch over 6 months that does not heal = sample.",
     "options": [
      {
       "t": "It has never itched, scars in the middle, and grew under steroid cream",
       "ok": true,
       "why": "Eczema itches, comes on both sides, and leaves no scar.",
       "ref": "Skin TB chapter, glance and scenarios"
      },
      {
       "t": "Nothing: a stronger cream",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The fifth has already failed."
      },
      {
       "t": "Her age",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Eczema and skin TB both occur at her age."
      },
      {
       "t": "That she hides it",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It shows suffering, not a cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Proof",
     "q": "How do you prove it?",
     "sec": "pearls",
     "teach": "Sample from the active edge, deep enough: half in formalin (microscope), half in saline (culture, Xpert). NOT all in formalin: it kills the germs.",
     "options": [
      {
       "t": "A tissue sample, one part in formalin and one part in saline for culture and Xpert",
       "ok": true,
       "why": "Only so do you get both picture and germ.",
       "ref": "Skin TB chapter, glance and invest; saline STANDARD"
      },
      {
       "t": "A swab",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There are too few germs on the surface."
      },
      {
       "t": "Mantoux alone",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It shows contact, not the cause of the patch."
      },
      {
       "t": "The whole sample into formalin",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "No culture will ever grow from it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Skin TB is proven. What is the treatment, at 45 kg?",
     "sec": "manage",
     "teach": "2 months HRZE + 4 months HR, daily, by weight (3 tablets of the fixed combination at 35–54 kg: Bhutan TB guideline 2024). Pyridoxine. No steroid. Improves after 4–6 weeks.",
     "options": [
      {
       "t": "The full TB treatment for six months, and stop the steroid cream",
       "ok": true,
       "why": "It is the same germ as in the lung, only in another place.",
       "ref": "Skin TB chapter, glance, manage and pearls; tablets STANDARD"
      },
      {
       "t": "Isoniazid cream",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not reach the germs in the depth."
      },
      {
       "t": "Cut out the patch",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The germ is in her body, not only in her face."
      },
      {
       "t": "Rifampicin alone for a month",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A single drug quickly breeds resistance."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After two months",
     "q": "After ten weeks the patch is pale, and she wants to stop the tablets. What do you say?",
     "sec": "pearls",
     "teach": "'The skin heals faster than the germ dies.' To the end: 6 months. No improvement after 6–8 weeks: resistance? Wrong diagnosis? Culture.",
     "options": [
      {
       "t": "'It looks lovely. Four months are still missing, or it will come back'",
       "ok": true,
       "why": "Praise, and a reason she can understand.",
       "ref": "Skin TB chapter, pearls; wording STANDARD"
      },
      {
       "t": "'Good, stop'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would return, perhaps resistant."
      },
      {
       "t": "'Take them when you think of it'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This is how resistance begins."
      },
      {
       "t": "'Then steroid cream to finish'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would wake the germ again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More than skin",
     "multi": true,
     "q": "What else belongs to her care? Select all.",
     "sec": "manage",
     "teach": "Register. Family examined, children under 5 protected. School: she is not infectious through the skin. Scar treatment after the cure. A sore in the old scar, years later: sample for cancer.",
     "options": [
      {
       "t": "Examine the family, and register her in the TB programme",
       "ok": true,
       "why": "The grandfather may have infected others as well.",
       "ref": "Skin TB chapter, Bhutan note and manage"
      },
      {
       "t": "Tell her and the school that her skin infects nobody",
       "ok": true,
       "why": "She should be able to dance again.",
       "ref": "Skin TB chapter; STANDARD"
      },
      {
       "t": "'If a sore appears in the scar later, come at once'",
       "ok": true,
       "why": "Cancer can grow in old scars.",
       "ref": "Skin TB chapter, ddx and scenarios"
      },
      {
       "t": "Keep her away from school for six months",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is not needed, and hurts her."
      },
      {
       "t": "Laser on the scar during treatment",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "First the cure, then the beauty."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A patch for over six months that does not itch, and scars: take tissue.</b></li><li>Edge of the patch; one half for culture, not in formalin.</li><li>Six months of TB treatment. No steroid cream.</li><li>Examine the family. Later sores in the scar: cancer?</li></ul>"
  });

  add({
   "id": "the-camera-saw-nothing-58m",
   "chapter": "dieulafoy-lesion",
   "chapterTitle": "Dieulafoy lesion",
   "title": "The camera saw nothing",
   "teaser": "A 58-year-old man vomited two basins of blood. When the camera reached his stomach, there was nothing. 'It has stopped, to the ward.' Four hours later he is on the floor.",
   "specialty": "Gastroenterology / Surgery",
   "hue": 358,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Twice",
   "diagnosis": "Bleeding from a single large artery in the stomach (Dieulafoy)",
   "patient": "Man, 58 years, 63 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "74/40",
    "Pulse": "138",
    "SpO2": "95%",
    "Temp": "36.1 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A vessel as thick as a straw lies open on the wall, and closes and opens as it likes."
   },
   "objectives": [
    {
     "t": "Do not trust the empty stomach",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Replace blood with sense",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Close the vessel by two methods",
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
   "intro": "<p>He has <b>vomited fresh blood again, a great deal, without any pain</b>. Before today he was <b>completely well</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, ulcer, painkillers, blood thinner, alcohol, liver, vomiting before the blood, weight loss, stool, surgery on the great artery, nosebleed",
       "a": "<b>No pain, no ulcer; aspirin after a heart attack; hardly any alcohol; no vomiting before; stool black since noon; never operated.</b>",
       "k": "key",
       "min": 1,
       "why": "Vomiting BEFORE the blood would mean a tear. An operated aorta: a hole into the bowel.",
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
       "t": "Skin, belly, liver signs, nose and throat, stool, awareness, refill",
       "a": "<b>Grey, cold, refill 5 s; belly soft; no spider veins, no yellow; nose clean; stool black.</b>",
       "k": "key",
       "min": 1,
       "why": "No liver signs: burst veins in the gullet are less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, clotting, cross-match 6 units, blood gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 9.1 (at first misleadingly high); INR 1.1; lactate 6.2.</b>",
       "k": "key",
       "why": "Hb falls only later. Pulse and pressure tell the truth.",
       "sec": "invest"
      },
      {
       "t": "Second camera, after blood and erythromycin",
       "tier": 1,
       "tat": 30,
       "a": "<b>High up in the stomach, below the gullet: a small spurting artery in HEALTHY lining.</b>",
       "k": "key",
       "why": "The first camera had not turned round to look up there.",
       "sec": "invest"
      },
      {
       "t": "CT of the arteries, if the camera shows nothing",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "It finds the bleeding as long as it flows.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Empty stomach",
     "q": "Massive bleeding, first camera 'normal'. How do you think?",
     "sec": "pearls",
     "teach": "Normal camera + massive blood = NOT finished. Look again within 24 h, in shock at once after blood. Top of the stomach, behind folds, further down.",
     "options": [
      {
       "t": "Something bleeds in bursts: he needs a second look soon, and stays in intensive care",
       "ok": true,
       "why": "Two basins of blood come from somewhere.",
       "ref": "Dieulafoy chapter, glance, scenarios and pearls"
      },
      {
       "t": "It has stopped, so the ward",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The bleeding has only paused, and nobody knows why."
      },
      {
       "t": "It came from the nose",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The nose was clean, and the stool is black."
      },
      {
       "t": "Camera in six weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He is bleeding today, not in six weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "BP 74/40, pulse 138. What happens in the first minutes?",
     "sec": "manage",
     "teach": "Two large needles, 1:1:1 red cells, plasma, platelets (STANDARD), warm, calcium. Goal pressure about 90 until closed. Protect the airway before the camera. Omeprazole 80 mg IV.",
     "options": [
      {
       "t": "Blood at once, red cells with plasma and platelets, warm, and secure the airway",
       "ok": true,
       "why": "Blood is missing, so blood must be given.",
       "ref": "Dieulafoy chapter, manage and drugs; ratios STANDARD"
      },
      {
       "t": "Four litres of saline",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It thins what still clots."
      },
      {
       "t": "Camera first, then blood",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He would die on the table."
      },
      {
       "t": "Wait for the laboratory",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Hb still shows 9.1, and lies."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Close",
     "q": "The second camera shows a spurting vessel. How is it closed?",
     "sec": "glance",
     "teach": "Adrenaline 1:10,000 around it PLUS clip, band or heat. Adrenaline alone: bleeds again. Mark the place (ink or clip) for the surgeon.",
     "options": [
      {
       "t": "Adrenaline around it AND a clip or a band",
       "ok": true,
       "why": "The one narrows for minutes, the other holds.",
       "ref": "Dieulafoy chapter, glance, manage and pearls"
      },
      {
       "t": "Adrenaline alone",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "When it wears off, it bleeds again."
      },
      {
       "t": "Only omeprazole",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It does not close an artery."
      },
      {
       "t": "Wash with cold water",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It has not been a treatment for a long time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Again",
     "q": "At night he bleeds once more, in spite of the clip. What next?",
     "sec": "scenarios",
     "teach": "Second camera treatment or closing through the artery (embolisation). Fails again: surgeon cuts out the wedge with the vessel. Surgeon should know him from the start.",
     "options": [
      {
       "t": "Treat again by camera or through the artery, with the surgeon already beside the bed",
       "ok": true,
       "why": "The next step must be ready before it is needed.",
       "ref": "Dieulafoy chapter, scenarios, Bhutan note and pearls"
      },
      {
       "t": "Give up",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It can be cured, by surgery at the latest."
      },
      {
       "t": "Remove the whole stomach at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A small wedge around the vessel is enough."
      },
      {
       "t": "Tranexamic acid, and wait",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "In this bleeding it did not lower deaths, and it brings clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Aspirin",
     "multi": true,
     "q": "He is stable. What do you decide for the days after? Select all.",
     "sec": "presentation",
     "teach": "Aspirin after a heart attack: again within 1–3 (7) days, with omeprazole (STANDARD). Watch 72 h. Helicobacter test. Iron. Once healed it seldom returns.",
     "options": [
      {
       "t": "Begin aspirin again after a few days, together with omeprazole",
       "ok": true,
       "why": "Without it his heart is in more danger than his stomach.",
       "ref": "Dieulafoy chapter; STANDARD"
      },
      {
       "t": "Watch him closely for 72 hours",
       "ok": true,
       "why": "This is when most second bleeds come.",
       "ref": "Dieulafoy chapter; STANDARD"
      },
      {
       "t": "Iron by mouth or vein",
       "ok": true,
       "why": "His stores are empty after such a loss.",
       "ref": "Dieulafoy chapter; STANDARD"
      },
      {
       "t": "Aspirin never again",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "He has had a heart attack."
      },
      {
       "t": "Home tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The dangerous days lie ahead of him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Massive painless bleeding, first camera normal: look again.</b></li><li>Hb is late. Pulse, pressure and lactate count.</li><li>Close by two methods, not adrenaline alone.</li><li>It bleeds again: camera, artery, surgeon. Plan it early.</li></ul>"
  });

  add({
   "id": "hornet-then-the-chest-49m",
   "chapter": "kounis-syndrome",
   "chapterTitle": "Kounis syndrome (allergic acute coronary syndrome)",
   "title": "First the hornet, then the chest",
   "teaser": "Ten minutes after a hornet sting a 49-year-old man has wheals and a crushing chest pain. The ECG shows an infarct. One doctor wants adrenaline, the other forbids it.",
   "specialty": "Emergency / Cardiology",
   "hue": 38,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Fires, One Man",
   "diagnosis": "Heart artery cramp from an allergic reaction (Kounis)",
   "patient": "Man, 49 years, 70 kg",
   "setting": "District hospital",
   "vitals": {
    "BP": "82/50",
    "Pulse": "124",
    "SpO2": "91%",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Both illnesses can kill him, and each one's drug seems to harm the other."
   },
   "objectives": [
    {
     "t": "See one cause behind both",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give adrenaline in the right way",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect his heart, and his next summer",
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
   "intro": "<p>He has <b>wheals all over, wheezes</b>, and holds <b>his fist on his chest</b>. The sting was <b>ten minutes ago</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Sting, minutes, earlier stings, wheals, throat, chest pain: when, spreading, heart disease, stent, beta-blocker, viagra-like tablets, asthma",
       "a": "<b>Wheals first, chest pain five minutes later; two years ago swelling of the arm after a sting; no heart disease, no stent; smokes; no tablets.</b>",
       "k": "key",
       "min": 1,
       "why": "First the allergy, then the heart: the order tells the story.",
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
       "t": "Throat, voice, lungs, skin, heart, neck veins, legs, sting",
       "a": "<b>Voice clear; wheeze on both sides; wheals; heart fast, no murmur; neck veins flat; the sting is still swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "Flat neck veins: vessels are empty, not the heart overfull.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, every 10–15 minutes",
       "tier": 1,
       "tat": 3,
       "a": "<b>ST up in II, III, aVF. After 25 minutes normal.</b>",
       "k": "key",
       "why": "It disappears when the cramp loosens. If it stays, there is a clot.",
       "sec": "invest"
      },
      {
       "t": "Troponin now and after 3 hours",
       "tier": 1,
       "tat": 20,
       "a": "<b>0.01, then 0.4 ng/mL.</b>",
       "k": "key",
       "why": "Slightly raised: the heart has suffered.",
       "sec": "invest"
      },
      {
       "t": "Tryptase after 1–2 hours",
       "tier": 2,
       "tat": 5,
       "a": "<b>Taken, sent away.</b>",
       "k": "key",
       "why": "It later proves that the allergy was the beginning.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One cause",
     "q": "Wheals, wheeze, low pressure AND infarct ECG. What happened?",
     "sec": "glance",
     "teach": "Substances from the allergy cramp the heart artery (type 1), break a plaque (type 2) or block a stent (type 3).",
     "options": [
      {
       "t": "The allergic reaction made his heart artery cramp",
       "ok": true,
       "why": "One fire set the other alight.",
       "ref": "Kounis chapter, glance and presentation"
      },
      {
       "t": "Two illnesses by chance",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Within five minutes that is hardly chance."
      },
      {
       "t": "Only an infarct",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Wheals and wheeze do not belong to it."
      },
      {
       "t": "Only fear of hornets",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Fear does not lift the ST line."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Adrenaline?",
     "q": "One says 'adrenaline', the other 'never with an infarct'. What do you do?",
     "sec": "glance",
     "teach": "Low pressure + allergy: 0.5 mg (1:1,000, 0.5 mL) into the THIGH. It saves. NOT as a push into the vein: worsens cramp and rhythm.",
     "options": [
      {
       "t": "0.5 mg into the thigh muscle, now",
       "ok": true,
       "why": "The allergy is killing him first. Into the muscle it is safe enough.",
       "ref": "Kounis chapter, glance, manage and pearls; dose STANDARD"
      },
      {
       "t": "None, because of the heart",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "With 82/50 he could die of the allergy."
      },
      {
       "t": "1 mg quickly into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could set off a deadly rhythm."
      },
      {
       "t": "Antihistamine only",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It does not raise pressure or open the lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the same time",
     "multi": true,
     "q": "What else in the first minutes? Select all.",
     "sec": "manage",
     "teach": "Flat, legs up, oxygen, 1 L fluid fast, salbutamol, aspirin 300 mg if he has no aspirin allergy. Nitrate only when pressure is over 100. Morphine: can release histamine: fentanyl (STANDARD).",
     "options": [
      {
       "t": "Lie him flat, oxygen and a litre of fluid fast",
       "ok": true,
       "why": "His vessels are wide and leaky.",
       "ref": "Kounis chapter, scenarios and manage; amounts STANDARD"
      },
      {
       "t": "Aspirin 300 mg, after asking about aspirin allergy",
       "ok": true,
       "why": "A clot cannot be excluded yet.",
       "ref": "Kounis chapter, drugs and manage; dose STANDARD"
      },
      {
       "t": "Nitrate under the tongue, once pressure is above 100",
       "ok": true,
       "why": "It loosens the cramp, but lowers the pressure.",
       "ref": "Kounis chapter, glance and scenarios; limit STANDARD"
      },
      {
       "t": "Metoprolol for the fast pulse",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It worsens the cramp, and blocks adrenaline."
      },
      {
       "t": "Let him stand up, to breathe better",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His heart could stop from emptiness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "ECG stays",
     "q": "In another man ST stays high after 30 minutes. He has a stent. What now?",
     "sec": "scenarios",
     "teach": "Stent/plaque blocked: as with an infarct: heart catheter as fast as possible; far away: talk about clot-dissolving drug with the cardiologist. Allergy treated on.",
     "options": [
      {
       "t": "A blocked stent: treat it as an infarct, and get him to the heart catheter as fast as possible",
       "ok": true,
       "why": "Now it is a clot, no longer a cramp.",
       "ref": "Kounis chapter, scenarios and manage"
      },
      {
       "t": "Wait for the allergy to pass",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The heart muscle dies meanwhile."
      },
      {
       "t": "More antihistamine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Antihistamine opens no blocked artery."
      },
      {
       "t": "Remove the stent at home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It grows into the wall, and nobody can remove it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next summer",
     "q": "He goes home on day three. What protects him next summer?",
     "sec": "pearls",
     "teach": "Adrenaline at hand (ampoule + syringe taught), allergy test, desensitisation against venom (abroad), no beta-blocker if avoidable, stop smoking, heart arteries checked. Medical card.",
     "options": [
      {
       "t": "Adrenaline with him, he and his wife trained to use it, a card, an allergy test, and a check of his heart arteries",
       "ok": true,
       "why": "The next sting could be stronger.",
       "ref": "Kounis chapter, pearls; details STANDARD"
      },
      {
       "t": "Stay at home from June to September",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He is a farmer: it is not possible, nor needed."
      },
      {
       "t": "An antihistamine every day is enough",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not prevent a severe reaction."
      },
      {
       "t": "A beta-blocker for ever",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It makes the next reaction more dangerous."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Allergy + chest pain: do an ECG, think of a cramped heart artery.</b></li><li>Adrenaline 0.5 mg into the thigh, not pushed into the vein.</li><li>Fluid, aspirin, nitrate only when pressure allows. No beta-blocker.</li><li>ST stays up: clot, go to the catheter.</li></ul>"
  });

  add({
   "id": "bread-then-football-20m",
   "chapter": "exercise-induced-anaphylaxis",
   "chapterTitle": "Exercise-induced and food-dependent exercise-induced anaphylaxis",
   "title": "Bread is fine. Football is fine.",
   "teaser": "A 20-year-old goalkeeper has collapsed three times while running. He eats bread every day, and plays every day. Only when both come together does it happen. Sports asthma, they say.",
   "specialty": "Allergy / Sports medicine",
   "hue": 102,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Third Ingredient",
   "diagnosis": "Severe allergy from wheat plus exercise",
   "patient": "Man, 20 years, 68 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "BP": "76/42",
    "Pulse": "134",
    "SpO2": "93%",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Next time there may be no hospital beside the pitch."
   },
   "objectives": [
    {
     "t": "Treat now, name it later",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the pair, and the helper",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Let him play on, safely",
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
   "intro": "<p>Fifteen minutes after kick-off <b>his palms itched, then came wheals, then he fell</b>. He had <b>noodles two hours before</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Every attack: food in the four hours before, painkillers, alcohol, minutes, itching, wheals, chest, blackout without warning, family with sudden death, cold, asthma",
       "a": "<b>Each time noodles or bread 1–3 h before; ibuprofen for his knee before two of the attacks; always itching palms first; no attack without food; nobody died suddenly.</b>",
       "k": "key",
       "min": 1,
       "why": "Itching first is an allergy. A blackout WITHOUT warning would be the heart.",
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
       "t": "Skin, lips, throat, lungs, heart sounds, awareness",
       "a": "<b>Wheals, swollen lips, voice normal; light wheeze; no murmur; awake again.</b>",
       "k": "key",
       "min": 1,
       "why": "A murmur in a collapsing athlete would mean: heart first.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 3,
       "a": "<b>Fast, otherwise normal.</b>",
       "k": "key",
       "why": "In everyone who falls during sport.",
       "sec": "invest"
      },
      {
       "t": "Tryptase 1–4 hours after the start",
       "tier": 1,
       "tat": 5,
       "a": "<b>31 µg/L (normal under 11).</b>",
       "k": "key",
       "why": "It proves the allergy, even if nobody saw wheals.",
       "sec": "invest"
      },
      {
       "t": "IgE against omega-5 gliadin (sent away)",
       "tier": 2,
       "tat": 20,
       "a": "<b>Strongly positive.</b>",
       "k": "key",
       "why": "Ordinary wheat tests are often negative here.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "Wheals, wheeze, 76/42. What first?",
     "sec": "manage",
     "teach": "Adrenaline 0.5 mg into the thigh, flat, legs up, oxygen, 1 L fluid; again after 5 minutes. Watch 6–12 h or more (STANDARD).",
     "options": [
      {
       "t": "Adrenaline 0.5 mg into the thigh, lie him flat, and fluid",
       "ok": true,
       "why": "It is the only drug that raises his pressure and opens his lungs.",
       "ref": "Exercise anaphylaxis chapter, glance and manage; dose STANDARD"
      },
      {
       "t": "Salbutamol spray, as for asthma",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It does not raise pressure."
      },
      {
       "t": "Cetirizine, and wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It is too slow and too weak."
      },
      {
       "t": "Let him run on slowly",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Running on during an attack could kill him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Asthma?",
     "q": "How do you tell it from sports asthma?",
     "sec": "ddx",
     "teach": "Asthma: only cough/wheeze, worst 5–10 min AFTER stopping, no wheals. Here: itching, wheals, pressure falls.",
     "options": [
      {
       "t": "Asthma brings no wheals, no itching palms, and no low pressure",
       "ok": true,
       "why": "Two years with the wrong spray show how important it is.",
       "ref": "Exercise anaphylaxis chapter, ddx, scenarios and pearls"
      },
      {
       "t": "Not at all",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "One look at the skin is enough."
      },
      {
       "t": "By his age",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Both illnesses occur at the age of 20."
      },
      {
       "t": "Asthma comes only in winter",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It comes at any time of the year."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pair",
     "q": "He eats wheat daily without trouble. How can it be wheat?",
     "sec": "glance",
     "teach": "Only wheat + exercise (within 1–4 h). Helpers: ibuprofen/aspirin, alcohol, cold, infection. That is why it is overlooked.",
     "options": [
      {
       "t": "Exercise lets more wheat protein into the blood, and ibuprofen makes it worse",
       "ok": true,
       "why": "Neither alone does anything.",
       "ref": "Exercise anaphylaxis chapter, glance and scenarios"
      },
      {
       "t": "Then it cannot be wheat",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "This is the thought that hid it for two years."
      },
      {
       "t": "He is allergic to grass",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He also plays in the hall."
      },
      {
       "t": "From sweating too little",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not make tryptase rise."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Play on",
     "multi": true,
     "q": "He wants to go on playing. Which rules make it possible? Select all.",
     "sec": "manage",
     "teach": "No wheat 4–6 h before sport (many also 1 h after; STANDARD) or no wheat at all, no ibuprofen/alcohol on the day, never alone, stop at the FIRST itching, adrenaline in the bag, coach trained.",
     "options": [
      {
       "t": "No wheat for at least four hours before sport",
       "ok": true,
       "why": "Rice before the match, noodles in the evening.",
       "ref": "Exercise anaphylaxis chapter, glance and manage; hours STANDARD"
      },
      {
       "t": "No ibuprofen before sport",
       "ok": true,
       "why": "It was there in two of three attacks.",
       "ref": "Exercise anaphylaxis chapter, glance and pearls"
      },
      {
       "t": "Stop at the first itching, and have adrenaline and a trained friend at the pitch",
       "ok": true,
       "why": "Running on turns itching into collapse.",
       "ref": "Exercise anaphylaxis chapter, Bhutan note and populations"
      },
      {
       "t": "Cetirizine before each match, and then no limits",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It hides the first warning."
      },
      {
       "t": "Never do sport again",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "With rules he can play safely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ampoule",
     "q": "There is no auto-injector in Bhutan. How does he carry adrenaline?",
     "sec": "drugs",
     "teach": "Ampoule 1 mg/mL + 1 mL syringe + needle, marked at 0.5 mL, in a box; practised with water, with friends; replace when expired; no heat. Then: go to hospital.",
     "options": [
      {
       "t": "An ampoule, a syringe marked at 0.5 mL and a needle in a small box, and practice with him and his friends",
       "ok": true,
       "why": "A practised hand needs under a minute.",
       "ref": "Exercise anaphylaxis chapter, Bhutan note; marking STANDARD"
      },
      {
       "t": "Not at all: too dangerous for laymen",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Without it he is in much greater danger."
      },
      {
       "t": "The whole ampoule into a vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Pushed into a vein it could stop his heart."
      },
      {
       "t": "Locked in the clinic",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It must be where he plays."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Itching, wheals and collapse during sport: not asthma, an allergy.</b></li><li>Ask about the four hours before: wheat, ibuprofen, alcohol.</li><li>Adrenaline into the thigh at once.</li><li>No wheat for four hours before sport, adrenaline in the bag, never alone.</li></ul>"
  });
})();
