/* Clinical Quest cases, set 535 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "small-people-on-the-window-sill-80f",
   "chapter": "charles-bonnet-syndrome",
   "chapterTitle": "Charles Bonnet syndrome (visual hallucinations with sight loss)",
   "title": "Small people on the window sill",
   "teaser": "She only tells you because her daughter has gone to fetch the car: 'Every evening little people in hats walk along the window sill. They're quite polite.' She has kept it secret for a year. She knows what happens to old women who see things.",
   "specialty": "Eye medicine / Older people",
   "hue": 268,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Polite Little People",
   "diagnosis": "Charles Bonnet syndrome from macular degeneration",
   "patient": "Woman, 80 years, 49 kg",
   "setting": "Regional hospital eye clinic",
   "vitals": {
    "BP": "136/76",
    "Pulse": "72",
    "Temp": "36.6 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A wrong word makes her a 'mad' person with tablets on which she'll fall. A right word sets her free in five minutes."
   },
   "objectives": [
    {
     "t": "Ask a question that nobody dares to answer unasked",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Separate a brain that fills gaps from an ill one",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Heal with an explanation, not with a drug",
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
   "intro": "<p><b>Macular degeneration in both eyes, no longer reads.</b> Sees <b>figures, patterns, once a whole garden</b>. They <b>say nothing, and she knows they aren't there</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ask openly: 'Many people who see badly see things that aren't there. You too?' WHAT, when, light, how long; SOUND?; does she know it's unreal?; afraid?; new tablets, fever, alcohol; memory, good and bad days; stiff, shuffling, acting out dreams; headache, zigzag; jerks, always on one side; mood, alone?",
       "a": "<b>Silent, evenings in half-light, minutes; knows it isn't real; no new drugs; memory good; walks normally.</b>",
       "k": "key",
       "min": 1,
       "why": "Silent + knows it's unreal + sees badly: these three together.",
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
       "t": "Vision each eye, glasses, cataract; field with the finger; day, place, months backwards; walk, stiffness, tremor; temperature",
       "a": "<b>Both 3/60; cataract on the left too; months backwards without a mistake; nothing stiff.</b>",
       "k": "key",
       "min": 1,
       "why": "A cataract can be operated: more light, fewer figures.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Short memory test, with large print",
       "tier": 1,
       "tat": 10,
       "a": "<b>27 of 30.</b>",
       "k": "key",
       "why": "If the print is too small, the eye fails, not the mind.",
       "sec": "invest"
      },
      {
       "t": "Urine, blood: only with confusion or fever",
       "tier": 2,
       "tat": 10,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "She's clear in her mind and well.",
       "sec": "invest"
      },
      {
       "t": "Brain scan: only with one-sided picture, field loss, jerks, headache or a new weakness",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Always on the same side: think of the back of the brain.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Silent pictures, bad eyes, clear mind, and she knows they aren't real. What is it?",
     "sec": "glance",
     "teach": "Brain gets too little from the eye → makes its own pictures (like phantom pain). 11–15% of people with severe sight loss. All: sight loss + formed pictures + insight + no other cause.",
     "options": [
      {
       "t": "Her brain is filling the gaps that her eyes leave. It isn't madness",
       "ok": true,
       "why": "Like the itch in a leg that's no longer there.",
       "ref": "Charles Bonnet chapter, glance and presentation; comparison STANDARD"
      },
      {
       "t": "The beginning of dementia",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "27 of 30, and she knows they aren't real."
      },
      {
       "t": "Schizophrenia at eighty",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It'd speak, order about, and seem real."
      },
      {
       "t": "Ghosts",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She doesn't think so herself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who else sees",
     "q": "Three others also see figures. Which one is a different illness?",
     "sec": "ddx",
     "teach": "LEWY BODY: varying, stiff, falls, dream-fighting; haloperidol dangerous. DELIRIUM: since yesterday, muddled, fever. OCCIPITAL FIT: seconds, coloured balls, one side. MIGRAINE: zigzag 20 min. DRUGS: levodopa, anticholinergics. Psychosis: voices.",
     "options": [
      {
       "t": "The man who also shuffles, has good and bad days, and hits out in his dreams: Lewy body dementia",
       "ok": true,
       "why": "His figures are real for him, and haloperidol could kill him.",
       "ref": "Charles Bonnet chapter, ddx and scenarios; signs STANDARD"
      },
      {
       "t": "The woman with glaucoma who sees brick patterns and laughs about it",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "She has the same as ours."
      },
      {
       "t": "The man who's been seeing flowers since losing his sight",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "That's common early after a loss of sight."
      },
      {
       "t": "All three are the same",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then you'd overlook the one in danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you say",
     "q": "Her eyes are asking: 'Am I going mad?' What do you say?",
     "sec": "manage",
     "teach": "'No. It's called Charles Bonnet syndrome. Your eyes send too little, so your brain paints. Many have it, hardly anyone says so.' Often less after 12–18 months, not in all. Give it in writing. Tell the daughter too, if she agrees.",
     "options": [
      {
       "t": "'No. Your eyes send too few pictures, so your brain paints its own. Many people have it. It isn't mental illness'",
       "ok": true,
       "why": "She weeps, and then asks whether they like tea.",
       "ref": "Charles Bonnet chapter, glance and manage; wording STANDARD"
      },
      {
       "t": "'Don't tell anyone'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The secret was the worst of it."
      },
      {
       "t": "'Perhaps, we'll see'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She wouldn't sleep a night more."
      },
      {
       "t": "'Just imagination'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She sees them. Explain, don't brush it aside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A tablet",
     "q": "The colleague writes up haloperidol 'against the hallucinations'. What do you say?",
     "sec": "pearls",
     "teach": "NO antipsychotic: hardly helps, falls, stiffness, stroke. First: light, look directly and blink, move the eyes left–right, get up, touch it. Cataract surgery, magnifier, lamp. Only with great suffering: specialist.",
     "options": [
      {
       "t": "No: it'd make her fall, and hardly helps. Better: more light in the evening, look straight at them, blink, move the eyes, and operate on the cataract",
       "ok": true,
       "why": "A lamp for the evening replaces the tablet.",
       "ref": "Charles Bonnet chapter, manage, drugs and pearls; techniques STANDARD"
      },
      {
       "t": "Yes, 5 mg three times",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "An old woman turned to stone."
      },
      {
       "t": "Diazepam in the evening",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Then she'd also fall over the little people."
      },
      {
       "t": "Vitamin A in high dose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It doesn't bring the retina back, and harms."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And further",
     "multi": true,
     "q": "What else belongs to it? Select all.",
     "sec": "populations",
     "teach": "Low vision help: magnifier, large print, contrast, audiobook; falls at home. Suddenly worse sight/lines bent: SAME WEEK (wet form: injection). Come: voices, fear, belief it's real, confused, one-sided. Lonely: visits. Ask EVERY patient with bad sight.",
     "options": [
      {
       "t": "Magnifier, good light, large print, and make her home safe against falls",
       "ok": true,
       "why": "Whoever sees more needs to invent less.",
       "ref": "Charles Bonnet chapter, manage (optimise vision); aids STANDARD"
      },
      {
       "t": "Come if lines suddenly look bent, or the figures start to speak, or frighten her",
       "ok": true,
       "why": "The one is the retina, the other the brain.",
       "ref": "Charles Bonnet chapter, ddx and manage; warning signs STANDARD"
      },
      {
       "t": "From now on ask everyone with bad sight about it",
       "ok": true,
       "why": "They don't tell you by themselves.",
       "ref": "Charles Bonnet chapter, glance and pearls"
      },
      {
       "t": "Take away her house key",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's clear in her mind, and at home here."
      },
      {
       "t": "See her in psychiatry every week",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The fear of it was her illness."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sees badly, sees silent figures, knows they're unreal: Charles Bonnet, not madness.</b></li><li>Ask everyone with sight loss. They keep it secret.</li><li>Explain, light, better sight. No haloperidol.</li><li>Stiff, varying, confused, voices or one-sided: something else.</li></ul>"
  });

  add({
   "id": "yesterdays-rice-on-the-pillow-77m",
   "chapter": "zenker-diverticulum",
   "chapterTitle": "Zenker diverticulum (pharyngeal pouch)",
   "title": "Yesterday's rice on the pillow",
   "teaser": "In the morning there's rice on the pillow. Not digested, not sour. As on the plate. His third pneumonia this year is healed, the fourth is on its way. The endoscope is ordered for tomorrow, first in line. And that's just what could be dangerous.",
   "specialty": "Gastroenterology / Ear, nose and throat",
   "hue": 36,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "X-ray Before the Tube",
   "diagnosis": "Pharyngeal pouch (Zenker's diverticulum)",
   "patient": "Man, 77 years, 51 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.6 °C",
    "SpO2": "93%",
    "RR": "20",
    "BP": "128/72"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The tube slides into the pouch just as the rice does. Its wall is as thin as paper."
   },
   "objectives": [
    {
     "t": "Read undigested food correctly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the right first test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect his lungs until it's repaired",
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
   "intro": "<p><b>Coughs at night, gurgles when drinking, has breath that keeps his grandchildren away.</b> Lost <b>nine kilos</b>. Takes omeprazole <b>'for reflux'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Where does it stick: high or behind the breastbone?; what comes back, when, sour or fresh?; gurgling; lying down; cough at night, pneumonias; weight; voice, pain, blood; smoking, doma, alcohol; tablets that stay stuck; stroke, Parkinson; anaesthesia, blood thinner",
       "a": "<b>High in the throat; hours-old food, not sour; tablets came back the next day; no pain, no hoarseness.</b>",
       "k": "key",
       "min": 1,
       "why": "Not sour = has never been in the stomach.",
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
       "t": "Mouth, neck: swelling on the left that gurgles on pressing; nodes; voice; let him swallow a sip of water and listen at the neck; nerves, tremor; lungs",
       "a": "<b>Soft swelling on the left; splashes under the stethoscope; no nodes; crackles at the right base.</b>",
       "k": "key",
       "min": 1,
       "why": "The neck that talks when pressed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray while swallowing contrast",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pouch of 5 cm behind the gullet, still full after five minutes.</b>",
       "k": "key",
       "why": "Shows form and size, and warns whoever has to pass a tube.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>Old and new spots at the right base.</b>",
       "k": "key",
       "why": "The pouch empties at night: into the lungs.",
       "sec": "invest"
      },
      {
       "t": "Endoscopy, careful, by an experienced hand, AFTER the X-ray",
       "tier": 2,
       "tat": 30,
       "a": "<b>No cancer in the pouch.</b>",
       "k": "key",
       "why": "Rarely a cancer grows in it: pain, blood, quicker weight loss.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fresh rice",
     "q": "Undigested rice, hours old, not sour, and gurgling in the neck. What does it tell you?",
     "sec": "presentation",
     "teach": "Pouch above the gullet's upper gate. Fresh, not sour + bad breath + gurgling + night cough = Zenker. ACHALASIA: sticks deeper, also liquids, pouches wide. REFLUX: sour, burning. CANCER: quickly worse, solid first: exclude.",
     "options": [
      {
       "t": "The food has never reached the stomach: it's been lying in a pouch in his throat",
       "ok": true,
       "why": "The nose knows it too, says his grandson.",
       "ref": "Zenker chapter, glance, presentation and ddx; contrasts STANDARD"
      },
      {
       "t": "Reflux: more omeprazole",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Reflux is sour, and doesn't gurgle in the neck."
      },
      {
       "t": "A weak stomach",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "From it food comes half digested."
      },
      {
       "t": "Dementia, he forgets to swallow",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He forgets nothing, least of all the smell."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tomorrow, first in line",
     "q": "The gastroscopy is booked for tomorrow. What do you do?",
     "sec": "pearls",
     "teach": "FIRST contrast X-ray. Blind scope/stomach tube/TOE: slides into the pouch → hole → infection of the chest. If scope: the examiner knows, under sight, over a wire. Emergency intubation: pouch full: head up, no pressure on the neck.",
     "options": [
      {
       "t": "Cancel it, first an X-ray with contrast, and write 'suspected throat pouch' in large letters on the form",
       "ok": true,
       "why": "The colleague must know before pushing.",
       "ref": "Zenker chapter, glance, invest and pearls; airway note STANDARD"
      },
      {
       "t": "Leave it, one sees more with a camera",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Perhaps the inside of his chest."
      },
      {
       "t": "Put in a stomach tube today to feed him",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It takes the same wrong turning."
      },
      {
       "t": "No test, he's 77",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It can be repaired, even at 77."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His chest",
     "q": "37.6 °C, crackles, 93%. What do you do for his lungs now?",
     "sec": "scenarios",
     "teach": "Aspiration pneumonia: amoxicillin-clavulanate (or ampicillin-sulbactam) 5–7 days, no routine metronidazole. EMPTY the pouch: press gently on the neck, drink after eating; soft food, small bites; no eating 4 h before bed; head up 30–45°. Mouth care. TB excluded.",
     "options": [
      {
       "t": "Treat the pneumonia, soft food in small amounts, nothing for four hours before bed, sleep with his chest raised, and brush his teeth",
       "ok": true,
       "why": "Otherwise the fifth follows the fourth.",
       "ref": "Zenker chapter, drugs and scenarios (treat aspiration); measures STANDARD"
      },
      {
       "t": "Only antibiotics, as with the other three",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "And in spring the next one."
      },
      {
       "t": "Nothing by mouth until the operation in six weeks",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He's already lost nine kilos."
      },
      {
       "t": "Codeine for the night",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It takes away the cough which saves him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The repair",
     "q": "He asks: 'Must my throat be cut open?' What do you say?",
     "sec": "manage",
     "teach": "Problem = tight muscle (cricopharyngeus) below. Endoscopic: cut the bridge between pouch and gullet (flexible/stapler/Z-POEM): 20–60 min, 1–3 days. Returns in ~10–20%: repeatable. Open: very large/failed. Small without complaints: observe. No drug.",
     "options": [
      {
       "t": "'Mostly not. Through the mouth the wall between pouch and gullet is cut, so that it can empty. It may return, and can then be repeated'",
       "ok": true,
       "why": "In the evening of the next day he drinks soup.",
       "ref": "Zenker chapter, glance, manage, populations and scenarios; durations and rates STANDARD"
      },
      {
       "t": "'You're too old for it'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is made precisely for older people."
      },
      {
       "t": "'There are drops for it'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No drug opens or closes a pouch."
      },
      {
       "t": "'Yes, a large operation, otherwise you'll choke'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It's neither the only way nor the first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then, and after",
     "multi": true,
     "q": "What do you watch over? Select all.",
     "sec": "pearls",
     "teach": "Weight, energy-rich soft food, dietitian. TABLETS: they stay in the pouch: liquid/crushed if allowed; alendronate, doxycycline, potassium NO. After the cut: pain, fever, crackling under the skin of the neck/chest = hole: surgeon AT ONCE. Later again sticks: X-ray.",
     "options": [
      {
       "t": "Look through his tablets: some burn a hole when they lie in the pouch",
       "ok": true,
       "why": "One of his tablets came out again next day.",
       "ref": "Zenker chapter, presentation; tablet advice STANDARD"
      },
      {
       "t": "Energy-rich soft food, and weigh him every week",
       "ok": true,
       "why": "Whoever weighs 51 kg heals slowly.",
       "ref": "Zenker chapter, pearls (malnutrition, dietitian)"
      },
      {
       "t": "After the procedure: fever, chest pain or crackling skin on the neck = at once",
       "ok": true,
       "why": "Air under the skin means a hole.",
       "ref": "Zenker chapter, complications; warning signs STANDARD"
      },
      {
       "t": "Stretch the throat with a large piece of bread every day",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It'd stay stuck, or in his windpipe."
      },
      {
       "t": "Continue omeprazole for life because of the pouch",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It has nothing to do with acid."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Undigested food hours later, not sour, gurgling, bad breath: throat pouch.</b></li><li>X-ray with contrast BEFORE any endoscope or stomach tube.</li><li>Protects the lungs: small soft meals, nothing before bed, head up.</li><li>The cut through the mouth also suits older people.</li></ul>"
  });

  add({
   "id": "always-the-left-leg-26f",
   "chapter": "may-thurner-syndrome",
   "chapterTitle": "May-Thurner syndrome (iliac vein compression)",
   "title": "Always the left leg",
   "teaser": "Thick up to the groin, and blue. The left one again. Two years ago as well. 'The pill,' they said, and six months of tablets. Correct, and only half the truth. In her pelvis an artery lies on a vein, and has been pressing for 26 years.",
   "specialty": "Vessels / Medicine",
   "hue": 222,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Why the Left Again?",
   "diagnosis": "Left iliac vein compression (May–Thurner) with recurrent deep clot",
   "patient": "Woman, 26 years, 60 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "118/72",
    "Pulse": "98",
    "SpO2": "98%",
    "Temp": "37.2 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A leg that only gets tablets now may hurt for life at 26. A leg that's too blue may be lost tonight."
   },
   "objectives": [
    {
     "t": "Ask why it's always the left",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the leg in danger",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove two causes, not one",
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
   "intro": "<p><b>Whole left leg swollen since yesterday, tight and bluish.</b> She <b>has been on the combined pill again for four months</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when; whole leg or only calf; breath, chest; earlier clots: which SIDE; pill, pregnancy, birth, journey, plaster; family; cancer, bowel; did the leg swell earlier, heavy, varicose veins on one side; bleeding risk; wish for children",
       "a": "<b>Left calf two years ago; for years the left shoe has been tighter in the evening; aunt had a clot after a birth; no chest pain.</b>",
       "k": "key",
       "min": 1,
       "why": "'The left shoe was always tighter': the vein was already narrow.",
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
       "t": "Girth of both legs, colour, warmth, PULSES, feeling, strength, pain when moving the toes; belly, pelvis; veins above the pubic bone; heart, lungs",
       "a": "<b>+7 cm at the thigh; bluish; pulses good, feeling good; fine veins above the pubic bone.</b>",
       "k": "key",
       "min": 1,
       "why": "Pulse gone, white or blue-black: the leg is dying (phlegmasia): tonight.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test",
       "tier": 1,
       "tat": 3,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It decides on every drug, and on radiation.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the leg up to the groin",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clot up to the groin and higher, the upper end can't be seen.</b>",
       "k": "key",
       "why": "What can't be seen isn't free.",
       "sec": "invest"
      },
      {
       "t": "CT or MRI of the pelvic veins",
       "tier": 2,
       "tat": 30,
       "a": "<b>Left pelvic vein flat between artery and spine, clot below it.</b>",
       "k": "key",
       "why": "The only picture that shows the reason. Order it with every left pelvic clot.",
       "sec": "invest"
      },
      {
       "t": "Blood count, kidney; clotting tests only later and targeted",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Now they'd be falsified by clot and heparin.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why the left",
     "q": "Second time on the left. What should come to mind?",
     "sec": "glance",
     "teach": "The right pelvic artery crosses the LEFT vein and presses it on the spine. In up to a quarter of people, mostly harmless. Together with pill/birth/journey: clot from the pelvis down to the leg. Young woman, left, whole leg.",
     "options": [
      {
       "t": "Something is pressing on the left pelvic vein, often the artery lying across it",
       "ok": true,
       "why": "Twice the same side is no longer chance.",
       "ref": "May–Thurner chapter, glance and presentation; frequency STANDARD"
      },
      {
       "t": "Chance: fifty to fifty",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She could've been spared the third time."
      },
      {
       "t": "She sleeps on the left",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No vein closes because of that."
      },
      {
       "t": "The pill alone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It'd do that on the right just as gladly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "60 kg, pulses good, no bleeding risk. What do you start this evening?",
     "sec": "manage",
     "teach": "Thinner at once: enoxaparin 1 mg/kg × 2 = 60 mg × 2 (or UFH if a procedure is coming). Leg up, walk when possible. Blue + pain severe/pulse weak: catheter to dissolve or surgery within hours. Clot < 14 days, young, large: discuss catheter with the centre.",
     "options": [
      {
       "t": "Enoxaparin 60 mg twice daily, and ring the vessel centre: fresh large clot, young woman, tight leg: is a catheter possible?",
       "ok": true,
       "why": "The window is about two weeks, not two months.",
       "ref": "May–Thurner chapter, glance, manage and scenarios; dose and time window STANDARD"
      },
      {
       "t": "Aspirin and raise the leg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would like to climb into her lung."
      },
      {
       "t": "Enoxaparin 600 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: she'd bleed to death."
      },
      {
       "t": "Ultrasound again in a week, then decide",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "A clot doesn't wait politely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stent?",
     "q": "The centre has dissolved the clot, the narrow place remains. What comes next?",
     "sec": "manage",
     "teach": "After dissolving + narrow + complaints: STENT into the vein, so it stays open; then thinner ≥ 3–6 months, longer after a second clot. NOT: stent for a chance finding on a CT without complaints.",
     "options": [
      {
       "t": "A stent holds the vein open, and the thinner goes on. After two clots rather for longer",
       "ok": true,
       "why": "Otherwise the artery presses the next one tomorrow.",
       "ref": "May–Thurner chapter, glance, manage and scenarios; duration STANDARD"
      },
      {
       "t": "Nothing, the clot has gone",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The reason is still lying across it."
      },
      {
       "t": "Cut through the artery",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The right leg lives on this artery."
      },
      {
       "t": "A stent for each healthy person with a narrow vein on CT",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without complaints it brings only harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pill",
     "q": "What do you say about contraception?",
     "sec": "populations",
     "teach": "Combined pill/patch/ring: NEVER again. During thinner: reliable: hormone IUD (also makes bleeding lighter!), implant, copper IUD. DOAC + pregnancy: no. Child wish: plan: enoxaparin throughout + 6 weeks after.",
     "options": [
      {
       "t": "No more oestrogen, ever. A hormone coil or implant instead, and it even makes the period lighter under the thinner",
       "ok": true,
       "why": "Without a replacement the next danger would be a pregnancy on the tablet.",
       "ref": "May–Thurner chapter, manage, populations and pearls; bleeding benefit STANDARD"
      },
      {
       "t": "Go on with the pill, she has a thinner now",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It'd be braking and accelerating at once."
      },
      {
       "t": "Simply stop the pill, and say nothing more",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Pregnant on this drug: a danger for the child."
      },
      {
       "t": "Have her tubes tied at 26",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A coil suffices, and she's thinking of children."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next years",
     "multi": true,
     "q": "What do you give her for the way? Select all.",
     "sec": "complications",
     "teach": "Leg after clot: heavy, swollen, brown skin, ulcer (post-thrombotic): stocking if it helps, walking, weight. Breath/chest pain, coughing blood: at once. Before each operation, journey, pregnancy: tell. Third time/family: clotting tests + antiphospholipid.",
     "options": [
      {
       "t": "Breathless, chest pain, or the leg thick again: come at once, day or night",
       "ok": true,
       "why": "She now knows both signs.",
       "ref": "May–Thurner chapter, complications; safety net STANDARD"
      },
      {
       "t": "If she wants a child: tell us beforehand, then injections instead of tablets, from the beginning until six weeks after",
       "ok": true,
       "why": "It's possible, only planned.",
       "ref": "May–Thurner chapter, populations; duration STANDARD"
      },
      {
       "t": "Walk a lot, a stocking if it feels good, and look at the skin",
       "ok": true,
       "why": "The leg must learn to find new ways.",
       "ref": "May–Thurner chapter, complications; leg care STANDARD"
      },
      {
       "t": "Six weeks of bed rest",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Lying still would make the next clot."
      },
      {
       "t": "Never have children",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With injections most do well."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Left leg thick up to the groin in a young woman, or left again: picture of the pelvic veins.</b></li><li>Thinner at once. Fresh and large: ring the vessel centre within days.</li><li>Blue, very painful, without a pulse: tonight.</li><li>Never oestrogen again, but a safe contraceptive.</li></ul>"
  });

  add({
   "id": "since-the-second-pressure-tablet-54m",
   "chapter": "drug-induced-lupus",
   "chapterTitle": "Drug-induced lupus erythematosus",
   "title": "A disease from the tablet box",
   "teaser": "Joints, fever, a stabbing in the chest, and ANA 1:640. 'Lupus,' says the letter, 'lifelong treatment.' He's 54, a man, and has been taking 200 mg of a pressure drug daily for eleven months. Cross out one line, and the disease goes with it.",
   "specialty": "Rheumatology",
   "hue": 8,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Cross Out One Line",
   "diagnosis": "Drug-induced lupus from hydralazine",
   "patient": "Man, 54 years, 63 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "38.0 °C",
    "BP": "148/90",
    "Pulse": "96",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If one doesn't ask about the tablets he'll swallow three more against the first. But the same drug can also attack the kidney, and that doesn't heal by itself."
   },
   "objectives": [
    {
     "t": "Put the drug list before the diagnosis",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Separate the harmless from the dangerous form",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the right drug, and not the wrong one",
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
   "intro": "<p><b>For two months fingers and knees painful, tired, for a week a stab in the chest on lying down, better leaning forward.</b> Takes <b>hydralazine, amlodipine, enalapril</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Joints, rash, sun, mouth ulcers, hair; chest: position?; breath; urine colour, froth; cough with blood; ALL drugs with date and dose: hydralazine, isoniazid, minocycline, procainamide, carbamazepine, anti-TNF; TB; family; before it?",
       "a": "<b>Hydralazine 200 mg for eleven months; never a rash, no mouth ulcers; urine normal in colour.</b>",
       "k": "key",
       "min": 1,
       "why": "Over 200 mg a day or over months: the danger rises.",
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
       "t": "Joints, skin, mouth, nodes; heart: rubbing sound; neck veins; lungs; legs; pressure; urine himself",
       "a": "<b>Fingers tender, hardly swollen; rubbing sound at the heart; neck veins flat.</b>",
       "k": "key",
       "min": 1,
       "why": "Neck veins full + low pressure would mean: heart under water pressure.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, heart ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>ST raised everywhere; 6 mm of water, heart fills well.</b>",
       "k": "key",
       "why": "Pericarditis, no tamponade.",
       "sec": "invest"
      },
      {
       "t": "ANA; anti-histone; dsDNA; C3, C4",
       "tier": 2,
       "tat": 20,
       "a": "<b>1:640; strongly positive; negative; normal.</b>",
       "k": "key",
       "why": "dsDNA negative and complement normal: for the drug form. With anti-TNF it can be positive.",
       "sec": "invest"
      },
      {
       "t": "Urine under the microscope, protein, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>No blood, no protein; 1.0.</b>",
       "k": "key",
       "why": "THE safety question: kidney free?",
       "sec": "invest"
      },
      {
       "t": "ANCA",
       "tier": 2,
       "tat": 15,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Hydralazine can also set off ANCA vasculitis: lung and kidney bleed.",
       "sec": "invest"
      },
      {
       "t": "Blood count; TB, hepatitis B before a steroid",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 11.8, the rest good; negative.</b>",
       "k": "key",
       "why": "Real lupus often lowers white cells and platelets.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What speaks for it",
     "q": "What speaks for the tablet, and against 'lupus for life'?",
     "sec": "glance",
     "teach": "Drug for months; man/over 50; joints + heart/lung lining; hardly any skin, NO kidney, NO brain; anti-histone +, dsDNA −, complement normal. Goes away in weeks to months after stopping (ANA stays longer).",
     "options": [
      {
       "t": "Eleven months of hydralazine, no kidney or skin involvement, anti-histone positive, dsDNA negative",
       "ok": true,
       "why": "The date on the prescription is older than the disease.",
       "ref": "Drug-induced lupus chapter, glance, presentation, invest and pearls; pattern details STANDARD"
      },
      {
       "t": "ANA of 1:640 proves true lupus",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It only proves antibodies, not their cause."
      },
      {
       "t": "He has a fever",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Fever is found in both forms."
      },
      {
       "t": "That his mother had rheumatism",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It doesn't explain eleven months of tablets."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you do now?",
     "sec": "manage",
     "teach": "Hydralazine STOP for ever; replace: amlodipine up to 10 mg/chlorthalidone/spironolactone. Pericarditis: ibuprofen 600 mg × 3 (kidney 1.0; + enalapril: watch!) 1–2 weeks + omeprazole + colchicine 0.5 mg × 2 (< 70 kg: × 1). Severe: prednisolone 20–30 mg briefly.",
     "options": [
      {
       "t": "Hydralazine away for ever, increase another pressure drug, ibuprofen for a short time with a kidney check",
       "ok": true,
       "why": "In three weeks he can climb the stairs again.",
       "ref": "Drug-induced lupus chapter, glance, manage, drugs and scenarios; doses STANDARD"
      },
      {
       "t": "Hydroxychloroquine and azathioprine for life",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Two drugs against one that could simply go."
      },
      {
       "t": "Go on with hydralazine, add prednisolone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "So one feeds the fire and holds an umbrella over it."
      },
      {
       "t": "Stop all three pressure drugs today",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Two of them are innocent."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other one",
     "q": "A woman of 60 on hydralazine: joints too, but blood in the urine, creatinine from 0.9 to 2.6, coughs up blood. What do you think of?",
     "sec": "scenarios",
     "teach": "ANCA VASCULITIS from hydralazine: lung + kidney: emergency. Stop drug; ANCA (MPO), anti-GBM; methylprednisolone 500–1,000 mg × 3 + rituximab/cyclophosphamide; biopsy; dialysis ready. It doesn't heal by stopping alone.",
     "options": [
      {
       "t": "Hydralazine has set off a vessel inflammation: admit today, ANCA, high-dose steroid, kidney specialist",
       "ok": true,
       "why": "In her case crossing out one line isn't enough.",
       "ref": "Drug-induced lupus chapter, populations and scenarios; treatment STANDARD"
      },
      {
       "t": "The same harmless form: stop and wait",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In a week she'd be on dialysis."
      },
      {
       "t": "A bladder infection",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It doesn't bleed from the lungs."
      },
      {
       "t": "TB, start treatment",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Exclude it, yes, but the kidney can't wait."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The TB patient",
     "q": "A man in his fourth month of TB treatment has joint pain and ANA. 'Then stop isoniazid at once!' What do you say?",
     "sec": "populations",
     "teach": "ANA from isoniazid: ~1 in 5, WITHOUT illness: no reason to stop. Joints in the first 2 months: more often pyrazinamide (uric acid); in month 4 it's normally already stopped. True drug lupus: TB specialist CHANGES the plan (never one drug simply out: resistance).",
     "options": [
      {
       "t": "Not without the TB team: antibodies alone are common and harmless. If it really is lupus, the plan will be changed, not simply shortened",
       "ok": true,
       "why": "Half a TB treatment breeds resistance.",
       "ref": "Drug-induced lupus chapter, drugs, populations and pearls; ANA frequency STANDARD"
      },
      {
       "t": "Stop everything until his joints are better",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "His TB would come back, and harder."
      },
      {
       "t": "Go on and say nothing",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then he'd stop the tablets by himself."
      },
      {
       "t": "Double isoniazid",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would make nerves and liver ill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cross it out",
     "multi": true,
     "q": "What do you put in order, so that it stays healed? Select all.",
     "sec": "pearls",
     "teach": "Red entry 'hydralazine: lupus', letter to BHU/shop. DELETE 'SLE' from the list. Joints, urine, creatinine after 4, 12 weeks, then 6 months. Gone after 6 months? if NOT: true lupus? Pressure goal 130/80. Pericardium: breathless/faint: at once.",
     "options": [
      {
       "t": "Enter 'hydralazine caused lupus' in red, and cross out 'lupus for life'",
       "ok": true,
       "why": "A wrong name is harder to get rid of than a tablet.",
       "ref": "Drug-induced lupus chapter, pearls (labelled SLE lifelong); documentation STANDARD"
      },
      {
       "t": "Check joints, urine and creatinine again after four and twelve weeks",
       "ok": true,
       "why": "If it doesn't go, it wasn't the tablet alone.",
       "ref": "Drug-induced lupus chapter, glance and invest; schedule STANDARD"
      },
      {
       "t": "Set his pressure well again, 148/90 is waiting",
       "ok": true,
       "why": "The first reason for the tablet still exists.",
       "ref": "Drug-induced lupus chapter, manage; blood pressure goal STANDARD"
      },
      {
       "t": "Repeat ANA every month until negative",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It can stay positive for years, in good health."
      },
      {
       "t": "Try hydralazine again in a year",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The body remembers it, and answers faster."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Joints, fever, stabbing chest and ANA: first read the tablet box.</b></li><li>Hydralazine, isoniazid, minocycline, anti-TNF. Stop: it goes within weeks to months.</li><li>ALWAYS check urine and creatinine: blood and rising values mean vasculitis.</li><li>Never stop a TB drug alone without the TB team.</li></ul>"
  });

  add({
   "id": "faster-lighter-broken-19f",
   "chapter": "relative-energy-deficiency-sport",
   "chapterTitle": "Relative energy deficiency in sport (REDs)",
   "title": "Faster, lighter, broken",
   "teaser": "She's won the mountain run, twice. 'Four kilos less, and I'm flying!' Now her shin hurts, for the second time. No period for eight months: 'Practical.' The coach wants her fit in three weeks. Her body has long since begun to save on everything that isn't running.",
   "specialty": "Sports medicine",
   "hue": 148,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "An Empty Tank",
   "diagnosis": "Relative energy deficiency in sport (REDs) with stress fracture",
   "patient": "Woman, 19 years, 46 kg",
   "setting": "National referral hospital sports clinic",
   "vitals": {
    "Pulse": "42",
    "BP": "92/58",
    "Temp": "35.9 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The bone she doesn't build now will be missing at sixty. And a heart that beats 42 times can be that of a champion, or that of a starving woman."
   },
   "objectives": [
    {
     "t": "Recognise a lack of energy behind three complaints",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know who must stop today",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Heal with food, not with the pill",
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
   "intro": "<p>National runner. <b>Pain in the left shin for three weeks, now at night too.</b> Always cold, <b>three infections this winter</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone, without the coach: pain: course, night; training: hours, increase; EATING: a normal day, what's forbidden, vomiting, laxatives; weight course; period: first, last, PILL?; fractures; infections, sleep, mood; dizzy, fainted, heart; pressure from whom; self-harm",
       "a": "<b>90 km per week; breakfast tea, no lunch 'because of training'; −4 kg in five months; fracture of a foot bone last year; afraid of gaining weight; no vomiting; no pill.</b>",
       "k": "key",
       "min": 1,
       "why": "Rough sum: she eats about 1,700 kcal and burns 1,000 of it by running. 700 stay for everything else.",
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
       "t": "Height, weight; pulse, pressure lying AND after 2 minutes standing; temperature; shin: ONE point?; skin, fine hair, teeth, back of the hand; thyroid; mood",
       "a": "<b>BMI 17.3; pulse 42 → 58, pressure 92/58 → 86/54; ONE very painful point in the middle of the front shin edge; cold hands.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain at one point = bone. Front edge of the shin: heals badly, breaks through easily.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test",
       "tier": 1,
       "tat": 3,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "No period: this test always comes first.",
       "sec": "invest"
      },
      {
       "t": "ECG; potassium, phosphate, magnesium, sugar",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus 42, QTc 430; all normal.</b>",
       "k": "key",
       "why": "Rhythm, QT and salts decide: home or ward?",
       "sec": "invest"
      },
      {
       "t": "LH, FSH, oestradiol, prolactin, TSH",
       "tier": 1,
       "tat": 15,
       "a": "<b>LH, FSH, oestradiol low; the rest normal.</b>",
       "k": "key",
       "why": "The brain has switched off fertility: no energy to spare.",
       "sec": "invest"
      },
      {
       "t": "MRI of the shin (X-ray often silent)",
       "tier": 2,
       "tat": 30,
       "a": "<b>Stress fracture of the front edge, with a line.</b>",
       "k": "key",
       "why": "A normal X-ray would've sent her running.",
       "sec": "invest"
      },
      {
       "t": "Bone density, ferritin, vitamin D, coeliac test",
       "tier": 2,
       "tat": 20,
       "a": "<b>Z-score −1.9; ferritin 9; vitamin D 11; negative.</b>",
       "k": "key",
       "why": "At 19 the bones are being built. Hers are being torn down.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One cause",
     "q": "No period, second stress fracture, infections, cold, pulse 42. What connects them?",
     "sec": "glance",
     "teach": "Too little energy left for the body (< ~30 kcal/kg lean mass/day): brain saves: hormones, bone, defence, warmth, mood, growth. Women AND men (libido, testosterone). Not 'thin = fast': performance falls later.",
     "options": [
      {
       "t": "Too little energy: she burns more than she eats, and the body is saving on hormones, bones and defence",
       "ok": true,
       "why": "A house where one room after another goes dark.",
       "ref": "REDs chapter, glance, presentation; threshold STANDARD"
      },
      {
       "t": "Bad running shoes",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They don't stop a period."
      },
      {
       "t": "Normal with top athletes",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Common doesn't mean healthy."
      },
      {
       "t": "An iron deficiency alone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It's one of the consequences."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In three weeks",
     "q": "The coach: 'In three weeks it's the championship.' What do you say?",
     "sec": "scenarios",
     "teach": "Front shin edge: HIGH risk: no running, crutches, surgeon, often > 3 months. REDs: RED (pulse < 40 awake adult, faint, ECG, salts, severe eating disorder): stop, ward. YELLOW: training limited, plan. Health info: only with her consent!",
     "options": [
      {
       "t": "No running: this fracture can break right through. She returns when bone, weight and period say yes, not the calendar",
       "ok": true,
       "why": "A championship lasts an hour, a shin for life.",
       "ref": "REDs chapter, glance, manage and scenarios; fracture risk and traffic-light detail STANDARD"
      },
      {
       "t": "With a bandage and ibuprofen it'll do",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could break on the last hill."
      },
      {
       "t": "Only half the distance",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The bone doesn't count kilometres any more."
      },
      {
       "t": "An injection of cortisone at the painful place",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It hides, and weakens the bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pill?",
     "q": "'Give her the pill, then the period will come back and her bones will be protected.' What do you say?",
     "sec": "pearls",
     "teach": "Pill: bleeding is artificial, bone NOT protected, hides the course. Right: ENERGY. If no period after 6–12 months in spite of good food: estradiol PATCH 100 µg + cyclic progesterone (specialist). NO alendronate at 19.",
     "options": [
      {
       "t": "No: it would only imitate a period, and doesn't protect her bones. Food will bring the real one back",
       "ok": true,
       "why": "The period is the instrument that shows the tank is full.",
       "ref": "REDs chapter, glance, drugs, scenarios and pearls; patch regimen STANDARD"
      },
      {
       "t": "Good idea",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The warning light would be off, the tank empty."
      },
      {
       "t": "Alendronate for her bones",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "At her age and with a wish for children one avoids it."
      },
      {
       "t": "Testosterone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would be doping, and harmful."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What she eats",
     "q": "What's the actual treatment?",
     "sec": "manage",
     "teach": "+300–600 kcal/day: breakfast ALWAYS, something before/during/within 30 min after training, no forbidden food; goal +0.25–0.5 kg/week. Dietitian + psychologist + doctor. Iron 65 mg every other day, vitamin D, calcium 1,000–1,300 mg. Very little eaten for long: beware refeeding.",
     "options": [
      {
       "t": "300 to 600 kcal more a day, a real breakfast, food around training, less training, with dietitian and psychologist. Iron and vitamin D as well",
       "ok": true,
       "why": "Suja and butter tea are also sports nutrition.",
       "ref": "REDs chapter, glance, manage and drugs; amounts STANDARD"
      },
      {
       "t": "'Just eat more!'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "If it were so easy, she would."
      },
      {
       "t": "Protein powder instead of meals",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She lacks everything, not only protein."
      },
      {
       "t": "Even less until her bone is healed, since she isn't running",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Bone needs energy to heal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More than food",
     "multi": true,
     "q": "What else must happen? Select all.",
     "sec": "pearls",
     "teach": "Eating disorder: ask kindly (SCOFF ≥ 2 → specialist); suicide. Coach: no weighing before the team, no comments on bodies; energy lessons. Look at the others: also MEN. Follow-up: weight, period, mood monthly; DXA after 12 months.",
     "options": [
      {
       "t": "Ask kindly about eating, fear and mood, with help if it's an eating disorder",
       "ok": true,
       "why": "She's afraid of the scales, more than of the fracture.",
       "ref": "REDs chapter, ddx, pearls; screening tool STANDARD"
      },
      {
       "t": "Talk to the coach, if she agrees: no public weighing, no 'lighter is faster'",
       "ok": true,
       "why": "Two more on the team haven't had a period either.",
       "ref": "REDs chapter, manage (MDT); coach advice STANDARD"
      },
      {
       "t": "Look at the boys on the team as well: tired, no desire, broken bones",
       "ok": true,
       "why": "With them nobody misses a period.",
       "ref": "REDs chapter, glance, populations and pearls"
      },
      {
       "t": "Throw her out of the team until she's healthy",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Loses her friends, her sense, and comes no more."
      },
      {
       "t": "Tell her parents and coach everything without asking her",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's 19, and it's her body."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Runner without a period and with a stress fracture: too little energy.</b></li><li>Pregnancy test, ECG, salts, hormones, MRI, bone density.</li><li>Food and less training heal, the pill only hides it.</li><li>Front edge of the shin: stop running. It also strikes men.</li></ul>"
  });
})();
