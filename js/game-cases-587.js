/* Clinical Quest cases, set 587 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-river-behind-her-ear-56f",
   "chapter": "dural-arteriovenous-fistula",
   "chapterTitle": "Dural arteriovenous fistula (dAVF)",
   "title": "The river behind her ear",
   "teaser": "'I can hear a river,' she says, 'and it flows in time with my heart.' The hearing test's normal. 'Tinnitus, you'll get used to it.' Then her granddaughter lies down on her pillow, puts her ear against Grandma's head and says: 'I can hear it too.'",
   "specialty": "Nerves and vessels",
   "hue": 218,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Listens Behind the Ear",
   "diagnosis": "Dural arteriovenous fistula of the skull with dangerous drainage",
   "patient": "Woman, 56 years, 60 kg",
   "setting": "ENT clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "128/78",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "An ordinary ringing in the ears belongs to the patient alone; nobody else can hear it. A rushing in time with the heart is something else: there's blood flowing there, and one may listen in. Sometimes it's flowing where it doesn't belong: out of an artery straight into a vein of the brain's covering. As long as the vein carries it away, it's a noise. Once it backs up into the brain, it's a time bomb."
   },
   "objectives": [
    {
     "t": "Tell a rushing in time with the pulse from ordinary ringing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read from the drainage whether it's harmless or dangerous",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Order the right pictures and send her in time",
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
   "intro": "<p><b>Rushing noise behind the right ear for five months, in time with the pulse.</b> <b>For six weeks daily headache, and she's become forgetful.</b> Hearing test normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "IN TIME with the pulse (let her tap it!)? one side?; quieter when pressing on the neck/turning the head?; since when, INJURY, ear/mastoid infection, CLOT in the brain's vein, operation, pill?; HEADACHE worse lying down/morning, short losses of sight (pressure!); eye red, bulging, double; FORGETFUL, slow, fits, weakness; hearing, dizzy; sweating, thyroid, anaemia, pregnant; pressure; weight",
       "a": "<b>She taps it exactly in time; quieter when pressing below the ear; bad ear infection a year ago; forgets the pot on the stove; no fits; eyes fine.</b>",
       "k": "key",
       "min": 1,
       "why": "Rushing + forgetful: the vein's already backing up into the brain. Now it's urgent.",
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
       "t": "LISTEN with the stethoscope: behind the ear, over the eye, temple, neck: bruit?; press lightly on the neck vein: gone?; EYE: red like corkscrews, bulging, pulsing, movements; BACK of the eye: disc swollen?; eardrum: red lump behind it (don't prick!); memory test; walk, strength; heart murmur",
       "a": "<b>Clear rushing behind the right ear; discs slightly swollen; memory test 21 of 30; eyes white; eardrum normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Audible with the stethoscope: it's real. And 21 of 30 at 56 isn't age.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI with pictures of arteries and veins",
       "tier": 2,
       "tat": 60,
       "a": "<b>Thick, winding veins on the right side of the brain, swelling beneath them; an old clot in the side vein.</b>",
       "k": "key",
       "why": "Winding veins on the brain = backing up. An ordinary MRI without vessels can look normal.",
       "sec": "invest"
      },
      {
       "t": "Catheter X-ray of all the brain's vessels (abroad)",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Link from an artery of the scalp into the side vein, flowing back into the brain's veins (Borden II).</b>",
       "k": "key",
       "why": "The gold standard: shows where from, where to, and whether it can be closed.",
       "sec": "invest"
      },
      {
       "t": "Blood count, thyroid",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Anaemia and thyroid make blood rush faster, on both sides.",
       "sec": "invest"
      },
      {
       "t": "Hearing test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Normal hearing was no reason for reassurance. It was the wrong question.",
       "sec": "invest"
      },
      {
       "t": "Clotting disorder tests",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Because of the old clot in the vein.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whose noise?",
     "q": "'I hear my heartbeat in my ear.' What do you do differently from ordinary ringing?",
     "sec": "glance",
     "teach": "RINGING both sides, constant: hearing, loud noise. PULSE-SYNCHRONOUS: always LOOK: STETHOSCOPE + EYE background + ear + PICTURES of vessels. CAUSES: fistula, high brain PRESSURE (young, overweight), narrow/torn neck artery, glomus tumour (red behind the eardrum), vein variant, ANAEMIA, thyroid, pregnancy. DANGER: headache, eye, forgetful, fit, bruit audible.",
     "options": [
      {
       "t": "Listen behind the ear with the stethoscope, look at the back of the eye, and order pictures of the vessels",
       "ok": true,
       "why": "The granddaughter had been the first to examine her.",
       "ref": "Dural AV fistula chapter, glance (pulsatile tinnitus; MRI/MRA or CTA)"
      },
      {
       "t": "Noise generator and patience",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It's drowning out a warning."
      },
      {
       "t": "Ginkgo",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It does nothing against flowing blood."
      },
      {
       "t": "Rinse out the ear wax",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The noise sits behind the bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Harmless or not?",
     "q": "The report says 'with backflow into the brain's veins'. Why's that the most important line?",
     "sec": "overview",
     "teach": "DRAINAGE decides, not size or noise. ONLY into the big vein, right way (Borden I): bleeding rare: may WATCH (noise). BACK into the BRAIN's veins (Borden II–III): ~8% bleed per YEAR + ~6–15% new losses: TREAT, soon; already bled/symptoms: within days–weeks. NOISE suddenly GONE isn't always good: vein closed, backflow! → new pictures.",
     "options": [
      {
       "t": "Because blood's backing up into the brain: about 8% a year bleed, so she has to be treated soon",
       "ok": true,
       "why": "The noise is only the bell. The water's rising somewhere else.",
       "ref": "Dural AV fistula chapter, glance (cortical venous drainage about 8% annual haemorrhage risk; treat), subtitle"
      },
      {
       "t": "It isn't important, all fistulas are the same",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "One hums, the other bleeds."
      },
      {
       "t": "Because the noise gets louder that way",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Loudness says nothing about danger."
      },
      {
       "t": "So it'll close by itself",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Not one with backflow. Don't bet on it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until she goes abroad",
     "multi": true,
     "q": "The treatment's only available abroad, in nine days. What do you do until then? Select all that apply.",
     "sec": "manage",
     "teach": "REFERRAL urgent + PICTURES on disc, phone with the vessel specialist. HEADACHE: paracetamol; NO aspirin/ibuprofen/blood thinner without agreement. PRESSURE < 140. NOT straining. FIT: levetiracetam. SIGHT weekly (swollen discs). NOT alone, no driving, stove! ALARM card: sudden headache, fit, weakness, sight. Treatment: glue/coils through the groin, else operation/radiation.",
     "options": [
      {
       "t": "Ring the vessel specialist and send the pictures ahead",
       "ok": true,
       "why": "Nine days turned into five.",
       "ref": "Dural AV fistula chapter, bt note (prioritise referral for cortical drainage), glance (endovascular treatment)"
      },
      {
       "t": "Write down for the family: sudden headache, fit, weakness, poor sight = come at once",
       "ok": true,
       "why": "The granddaughter hung it on the fridge.",
       "ref": "Dural AV fistula chapter, presentation, complications; safety-netting STANDARD"
      },
      {
       "t": "Pressure under control, paracetamol, no aspirin and no ibuprofen",
       "ok": true,
       "why": "No thinned blood behind a thin wall.",
       "ref": "Dural AV fistula chapter, manage; bleeding-risk precautions STANDARD"
      },
      {
       "t": "A blood thinner on her own account because of the old clot",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Only with the people who'll close the fistula."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Red eye that bulges",
     "q": "Man, 34, motorcycle accident three weeks ago. Since then right eye red with corkscrew vessels, bulging, pulsing, sees double. Antibiotic drops for ten days. What's that?",
     "sec": "scenarios",
     "teach": "CAROTID–CAVERNOUS fistula: INJURY + red (corkscrew vessels to the edge of the cornea), BULGING, PULSING, rushing over the eye, double, SIGHT falls, eye pressure up. NOW: sight, pressure of the eye, CT/MR angiography, eye doctor + vessel specialist: DAYS (sight!). SLOW version: older women, 'chronic conjunctivitis'. DON'T: bacteria drops, cortisone 'for thyroid'. Lubricate, timolol.",
     "options": [
      {
       "t": "An artery torn into the vein behind the eye: listen over the eye, measure sight and pressure, CT angiography today",
       "ok": true,
       "why": "You put the stethoscope on his closed lid. A steam engine.",
       "ref": "Dural AV fistula chapter, subtitle (carotid-cavernous fistula: red eye, chemosis, proptosis, diplopia), presentation"
      },
      {
       "t": "Conjunctivitis: other drops",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That doesn't push an eye out."
      },
      {
       "t": "Thyroid eye: cortisone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "After a motorcycle accident, on one side, pulsing?"
      },
      {
       "t": "A bruise, it'll go away",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In three weeks a bruise turns yellow, not red."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The forgetful man",
     "q": "Man, 67: within three months from bookkeeper to somebody who can't find his bed. 'Alzheimer.' Why do you order pictures of the vessels?",
     "sec": "pearls",
     "teach": "DEMENTIA in WEEKS–MONTHS isn't Alzheimer until everything TREATABLE is excluded: FISTULA (veins backed up: REVERSIBLE!), bleed under the skull, water on the brain, tumour, antibodies, B12, TSH, syphilis/HIV, medicines, fits, prion. ASK: rushing in the ear?, swinging course, headache. MRI + VESSELS (winding veins, swelling of both middle parts). AFTER closing: often much better.",
     "options": [
      {
       "t": "Because three months are too fast for Alzheimer, and a fistula that backs up the brain can be healed",
       "ok": true,
       "why": "After the glue he did the accounts of the whole ward.",
       "ref": "Dural AV fistula chapter, subtitle (dementia-like cognitive decline), presentation; rapidly progressive dementia STANDARD"
      },
      {
       "t": "Because one always does",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "One doesn't. That's exactly why it gets missed."
      },
      {
       "t": "Not needed: donepezil",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For blood that's backed up?"
      },
      {
       "t": "Not needed: he's 67",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "At 67 he'd still been doing his accounts at New Year."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Listens behind the ear.</b></li><li>Rushing in time with the pulse isn't ordinary tinnitus: stethoscope, back of the eye, pictures of the vessels.</li><li>The drainage decides: backflow into the brain's veins bleeds in about 8% a year and must be closed.</li><li>Red bulging pulsing eye after an injury: vessels, today.</li><li>Dementia within months: look for a fistula and other treatable causes.</li></ul>"
  });

  add({
   "id": "paler-than-the-pillow-3m",
   "chapter": "diamond-blackfan-anaemia",
   "chapterTitle": "Diamond-Blackfan anaemia (DBA) syndrome",
   "title": "Paler than the pillow",
   "teaser": "He's three months old and he's tired from drinking. Three sucks, a pause, sweat on his forehead. 'All babies are pale in winter,' says the neighbour. You hold his hand against his mother's hand. Then you look at the thumb. It has three little bones instead of two.",
   "specialty": "Children and blood",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counts the Thumb Bones",
   "diagnosis": "Diamond–Blackfan anaemia",
   "patient": "Boy, 3 months, 5 kg",
   "setting": "Children's ward, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "172",
    "BP": "74/40",
    "SpO2": "98%",
    "RR": "52"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "A factory with three production lines: red, white, platelets. If all three stand still, the whole factory's broken. If only the red one stands still, in a baby, from the beginning, then a single machine is missing, and it was already missing in the womb. That's why there's a sign on the thumb, sometimes on the heart or palate. It's rare. But anybody who only writes 'anaemia, iron' costs him the first year."
   },
   "objectives": [
    {
     "t": "Read a blood count: which line has failed, and what size are the cells",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Transfuse a baby with a tired heart without drowning him",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the plan for the first year and the long years afterwards",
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
   "intro": "<p><b>Pale for weeks, drinks badly, sweats while doing so.</b> <b>Haemoglobin 3.9; white cells and platelets normal.</b> Born at term, no bleeding, no jaundice.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "DRINKING: how long, sweat, breathless; pale SINCE WHEN; birth, weight, jaundice (breaking down?), blood in stool, cord; twins; MOTHER: diet (B12, no meat), anaemia, medicines, parvovirus rash in the pregnancy; FAMILY: transfusions, anaemia, cancer young, thumb, parents related, stillbirths; infections before (TEC: > 1 year); medicines, herbs; fever; growth",
       "a": "<b>Always been paler than his sister; no jaundice, no blood; mother eats eggs and cheese; aunt 'always anaemic' and with a crooked thumb.</b>",
       "k": "key",
       "min": 1,
       "why": "The aunt's thumb. Families hide the key in a subordinate clause.",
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
       "t": "Awake?, breathing, LIVER (heart failure!), pulse, murmur; THUMBS, forearms; face: wide-set eyes, palate, ears; neck; skin spots; spleen, nodes (leukaemia); jaundice; bruises; length, weight, head; genitals, kidneys",
       "a": "<b>Liver 3 cm, gallop, tired; right thumb with three segments; high palate; no spleen, no nodes, no bruises; length on the 3rd line.</b>",
       "k": "key",
       "min": 1,
       "why": "Liver + gallop: the heart's exhausted. That determines how slowly the blood may run.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count with cell size and young red cells",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 3.9; MCV 112; reticulocytes 0.1%; white cells 8.4, platelets 310.</b>",
       "k": "key",
       "why": "Too few, too big, no offspring; other lines well. That's almost the whole diagnosis.",
       "sec": "invest"
      },
      {
       "t": "Before the transfusion: tubes for eADA, genes, HbF, parvovirus, B12, blood group in detail",
       "tier": 2,
       "tat": 30240,
       "a": "<b>eADA raised; HbF raised; parvovirus and B12 normal; gene RPS19 changed.</b>",
       "k": "key",
       "why": "After the transfusion you'd be measuring the donor. Tubes first!",
       "sec": "invest"
      },
      {
       "t": "Bone marrow",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Rich, but red precursors almost missing; no leukaemia.</b>",
       "k": "key",
       "why": "Proves the one failed line and rules out leukaemia.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound, kidney ultrasound",
       "tier": 1,
       "tat": 60,
       "a": "<b>Small hole between the ventricles; kidneys normal.</b>",
       "k": "key",
       "why": "The same fault may also be sitting in the heart and kidneys.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which line?",
     "q": "Hb 3.9, large cells, no young ones, whites and platelets normal, a thumb with three segments. What are you thinking of?",
     "sec": "glance",
     "teach": "RETICULOCYTES decide: HIGH = loss/breaking down (bleeding, spleen, G6PD). LOW = not made: only RED: DIAMOND–BLACKFAN (< 1 year, BIG cells, thumb), TEC (> 1 year, normal size, after infection, heals), PARVOVIRUS. ALL three: FANCONI, leukaemia. SMALL cells: iron, thalassaemia. B12 (mother vegan): big, also whites. NORMAL low point at 2 months: ~9–11, never 3.9.",
     "options": [
      {
       "t": "Diamond–Blackfan anaemia: only the red line's missing, and the thumb gives the hint",
       "ok": true,
       "why": "One machine out of three.",
       "ref": "Diamond-Blackfan chapter, glance (macrocytic, low reticulocytes, normal white cells and platelets, thumb anomalies)"
      },
      {
       "t": "Iron deficiency: drops",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Then the cells would be small, not 112."
      },
      {
       "t": "Normal at three months",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Normal's 9 to 11. Not 3.9."
      },
      {
       "t": "Leukaemia: chemotherapy",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "White cells and platelets are normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How slowly?",
     "q": "5 kg, Hb 3.9, gallop, large liver. How do you transfuse?",
     "sec": "manage",
     "teach": "FIRST the TUBES. HEART FAILURE + chronic: SMALL and SLOW: 5 ml/kg = 25 ml over 4 h (≈ 6 ml/h), watch, repeat 2–3 ×, ± FUROSEMIDE 1 mg/kg = 5 mg between. FAST 20 ml/kg = drowns. BLOOD: leucocytes filtered, irradiated, CMV-safe, group in detail; NOT from relatives (later donors!). GOAL then: before each one Hb 9–10, every 3–5 weeks. OXYGEN, warm, tube feeding.",
     "options": [
      {
       "t": "Take the tubes off first, then 25 ml over four hours, look at him, and then the next small portion",
       "ok": true,
       "why": "In the evening he had pink ears.",
       "ref": "Diamond-Blackfan chapter, manage (transfusion), subtitle (Hb 9–10 threshold); slow transfusion in severe anaemia with failure STANDARD (WHO)"
      },
      {
       "t": "100 ml in an hour, he's so pale",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "This heart would drown in it."
      },
      {
       "t": "His father donates straight from the arm",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He may need relatives' stem cells later. And untested blood kills."
      },
      {
       "t": "Wait for the gene result",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Six more weeks with a value of 3.9?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cortisone now?",
     "q": "The books say: prednisolone helps. The ward wants to begin tomorrow. What do you say?",
     "sec": "drugs",
     "teach": "NOT in the FIRST YEAR: growth, brain, infections, vaccinations: TRANSFUSE until ~12 months. THEN test: PREDNISOLONE 2 mg/kg/day (e.g. 8.5 kg = 17 mg) max 4 weeks; answers (reticulocytes!): DOWN slowly to ≤ 0.3 mg/kg/day (= 2.5 mg). NEEDS more: STOP, go back to blood. ~80% answer at first, ~40% stay on it. ~20% need nothing any more at some time. PNEUMOCYSTIS cover, stomach, bones.",
     "options": [
      {
       "t": "'Not yet: blood in the first year so that he grows. After his first birthday we'll test it for four weeks'",
       "ok": true,
       "why": "He grew. That was the first goal.",
       "ref": "Diamond-Blackfan chapter, subtitle (delay steroids until about 12 months; maintenance ≤ 0.3 mg/kg/day), glance"
      },
      {
       "t": "'Yes, 10 mg daily until he goes to school'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Then he'd still be the size of a two-year-old at school."
      },
      {
       "t": "'Never cortisone'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "For many it'll replace the drip later on."
      },
      {
       "t": "'Epoetin injections'",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The message is there already. The machine that reads it is missing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Iron out",
     "multi": true,
     "q": "He's 18 months old and has had 20 transfusions. What becomes dangerous now? Select all that apply.",
     "sec": "followup",
     "teach": "EACH bag brings IRON: heart, liver, glands: here EARLIER and WORSE than in thalassaemia: CHELATE from ~10–15 transfusions or ferritin > 1,000 (or liver iron): DEFERASIROX (> 2 years) or DESFERRIOXAMINE pump under the skin; NOT deferiprone (white cells!). MEASURE: ferritin 3-monthly, MRI heart/liver from ~5 years, hearing, eyes. GROWTH, hormones. VACCINATE. FEVER on desferrioxamine: yersinia: stop.",
     "options": [
      {
       "t": "Start taking iron out early, with desferrioxamine or later deferasirox",
       "ok": true,
       "why": "Iron doesn't hurt. Until the heart stumbles.",
       "ref": "Diamond-Blackfan chapter, glance (chelate iron early), bt note (desferrioxamine available)"
      },
      {
       "t": "Measure ferritin, growth, hearing and eyes regularly",
       "ok": true,
       "why": "The illness and the medicine: both have to be watched.",
       "ref": "Diamond-Blackfan chapter, followup; chelation monitoring STANDARD (TIF)"
      },
      {
       "t": "Test his sister for the gene: would she be a stem cell donor?",
       "ok": true,
       "why": "A sister with the same hidden fault would be a wrong donor.",
       "ref": "Diamond-Blackfan chapter, subtitle (genetic testing for donor selection; HSCT)"
      },
      {
       "t": "Iron syrup, he's anaemic after all",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He's got too much of it, not too little."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When he's thirty",
     "q": "What must be in the letter he'll take with him into adulthood?",
     "sec": "populations",
     "teach": "CANCER earlier: BOWEL (camera from ~20 years!), bones, blood (MDS/AML): blood count 3–6-monthly; tell alarms. AUNT: gene, blood count, bowel. CHILD wish: 50%; pregnancy: dangerous (blood, clots): specialist. HE himself: school normal, sport. GROUP in detail + antibodies card. NO radiation if avoidable. REMISSION can end (infection, pregnancy). STEM CELLS best < 10 years with a healthy sibling.",
     "options": [
      {
       "t": "'Bowel cameras early, blood count for life, family tested, 50% for children, and what helped you back then'",
       "ok": true,
       "why": "You also wrote to the aunt. She was pleased somebody finally believed her.",
       "ref": "Diamond-Blackfan chapter, subtitle (surveillance including early colorectal cancer screening), glance (lifelong cancer surveillance)"
      },
      {
       "t": "'Healed, no more check-ups'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The blood may be. The gene stays."
      },
      {
       "t": "'Don't have children'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's his decision, with good advice."
      },
      {
       "t": "Nothing, it's in the file",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The file's in the cellar, he's in Paro."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Counts the thumb bones.</b></li><li>Pale baby: reticulocytes and cell size. Only red missing, big cells, no young ones: Diamond–Blackfan. Look at the thumbs.</li><li>Tubes first, then transfuse: with heart failure 5 ml/kg over four hours, in small portions.</li><li>Blood in the first year, cortisone only after the first birthday and never more than 0.3 mg/kg long-term.</li><li>Take out iron early. And cancer checks for life.</li></ul>"
  });

  add({
   "id": "the-baby-who-tasted-of-salt-3w",
   "chapter": "pseudohypoaldosteronism",
   "chapterTitle": "Pseudohypoaldosteronism type 1 (neonatal salt wasting)",
   "title": "The baby who lost his salt",
   "teaser": "At birth 3.2 kilos. Today, three weeks later, 2.8. 'He drinks and brings it up again.' Skin like paper, eyes sunken, yet the nappies are wet. Dry baby, wet nappies: that doesn't go together. The laboratory rings while you're still thinking: 'Potassium 8.1. Shall we repeat it?'",
   "specialty": "Newborns",
   "hue": 182,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks Why the Nappy Is Wet",
   "diagnosis": "Salt-losing crisis from aldosterone resistance (pseudohypoaldosteronism)",
   "patient": "Boy, 3 weeks, 2.8 kg",
   "setting": "Newborn intensive care, JDWNRH",
   "vitals": {
    "Temp": "36.1 °C",
    "Pulse": "178",
    "BP": "58/32",
    "SpO2": "96%",
    "RR": "56"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The kidney gets a message all day long: 'Keep the salt, give away the potassium.' If the messenger's missing, it's an illness that everyone learns: the adrenal gland. But what if he's shouting himself hoarse and the kidney's deaf? Then the numbers are the same, and cortisone does nothing. Only: at two in the morning nobody knows which it is. So first the heart, then salt, then the messenger as a precaution, and before that four tubes."
   },
   "objectives": [
    {
     "t": "Treat a deadly potassium level in a baby at once",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give salt and as a precaution cortisone, after taking the tubes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Work out who isn't listening: gland, kidney or a blocked bladder",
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
   "intro": "<p><b>Vomiting, weak, 400 g below birth weight; nappies wet nevertheless.</b> <b>Sodium 118, potassium 8.1.</b> Genitals normally male.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weight curve; drinks how much, vomit GREEN?; nappies how many, URINE STREAM weak/dribbling (valve!); fever, smell; pregnancy: much waters?, ultrasound: kidneys wide?; siblings DIED as babies, parents related; medicines (trimethoprim, spironolactone), mother's; skin rash; breathing infections; genitals: dark?; milk: diluted?",
       "a": "<b>Ten wet nappies; strong stream; no green; water in the pregnancy 'a lot'; father had 'to eat salt as a baby', says the grandmother.</b>",
       "k": "key",
       "min": 1,
       "why": "The father's salt. An inherited illness that heals by itself, told by a grandmother.",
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
       "t": "Awake?, skin fold, fontanelle, FINGERNAIL refill time, pressure; temperature; GENITALS: testicles both felt? (a girl with severe CAH can look like a boy!), dark; belly: bladder/kidneys felt; skin: small pustules; lungs; heart; sugar",
       "a": "<b>Weak, refill time 5 s, fontanelle sunken; both testicles felt, not dark; bladder empty; skin and lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Testicles felt: it's a boy. That still doesn't rule out CAH in a boy, there they look normal!",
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
       "a": "<b>Tall pointed T waves, wide.</b>",
       "k": "key",
       "why": "So 8.1 is no laboratory mistake. Don't repeat it first, treat.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, salts, sugar, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>pH 7.18, sodium 118, potassium 8.1, sugar 3.2, creatinine 0.9.</b>",
       "k": "key",
       "why": "Salt gone, potassium up, acid up: the message 'keep salt' isn't arriving.",
       "sec": "invest"
      },
      {
       "t": "BEFORE cortisone: 17-OHP, cortisol, renin, aldosterone, ACTH",
       "tier": 1,
       "tat": 2880,
       "a": "<b>17-OHP and cortisol normal/high; renin and ALDOSTERONE sky-high.</b>",
       "k": "key",
       "why": "The messenger's screaming. The kidney's deaf. Results in days, tubes now.",
       "sec": "invest"
      },
      {
       "t": "Urine: sodium, strip, culture; ultrasound of kidneys",
       "tier": 1,
       "tat": 60,
       "a": "<b>Much salt in the urine; no infection; kidneys and bladder normal.</b>",
       "k": "key",
       "why": "Infection or blockage can make the kidney deaf for a time: heals with its cause.",
       "sec": "invest"
      },
      {
       "t": "Gene test (abroad)",
       "tier": 3,
       "tat": 30240,
       "a": "<b>Change in the kidney's receptor, the father has it too.</b>",
       "k": "key",
       "why": "The mild form: needs salt for 1–3 years, then usually nothing more.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "8.1",
     "q": "Pointed wide waves on the monitor, 2.8 kg. What goes in, in which order?",
     "sec": "manage",
     "teach": "1. CALCIUM GLUCONATE 10% 0.5 ml/kg = 1.4 ml SLOWLY over 5–10 min (monitor, good vein): protects the heart. 2. SALINE 0.9% 20 ml/kg = 56 ml (shock), again. 3. INSULIN 0.1 U/kg = 0.28 U + GLUCOSE 10% 5 ml/kg = 14 ml; SUGAR every 30 min. 4. SALBUTAMOL neb 2.5 mg. 5. BICARBONATE 1 mmol/kg if pH < 7.2. NO potassium in the drip. NICU, dialysis ready.",
     "options": [
      {
       "t": "Calcium gluconate 10% 1.4 ml slowly, then 56 ml of normal saline, then insulin with glucose and salbutamol",
       "ok": true,
       "why": "First the heart, then the water, then the potassium.",
       "ref": "Pseudohypoaldosteronism chapter, glance (IV saline and treat hyperkalaemia), manage; doses STANDARD (APLS/UK Kidney Association)"
      },
      {
       "t": "Repeat the blood first",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The ECG had already repeated it."
      },
      {
       "t": "Glucose 5% as a drip, he's dry",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Sodium 118 falls further: fits."
      },
      {
       "t": "Furosemide to drive out the potassium",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "From a baby without water?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cortisone or not?",
     "q": "You suspect that the kidney's deaf. It could also be the adrenal gland (CAH). What do you do tonight?",
     "sec": "ddx",
     "teach": "CAH is 5 × more frequent + kills in hours: AFTER the tubes HYDROCORTISONE 25 mg i.v. at once, then ~50–100 mg/m²/day in 4; don't wait for the result. CORTISOL normal + 17-OHP normal + ALDOSTERONE high: stop it. DOESN'T improve with hydrocortisone + fludrocortisone, ONLY with salt = PHA. SUGAR low speaks for CAH. INFECTION/blockage < 3 months: urine + ultrasound ALWAYS.",
     "options": [
      {
       "t": "First the tubes, then hydrocortisone 25 mg into the vein as if it was CAH, until the results show otherwise",
       "ok": true,
       "why": "Four days later you stopped it. Four days that did no harm.",
       "ref": "Pseudohypoaldosteronism chapter, bt note (send 17-OHP, renin, aldosterone, urine culture before steroids), ddx (salt-wasting CAH); hydrocortisone STANDARD (Endocrine Society)"
      },
      {
       "t": "No cortisone, I'm sure of it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At two in the morning nobody's that sure."
      },
      {
       "t": "Cortisone first, tubes some time later",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then nobody would ever know what it was."
      },
      {
       "t": "Wait for the 17-OHP",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It takes two days. He hasn't got them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Up, but slowly",
     "q": "Sodium 118. How fast may it rise, and with what?",
     "sec": "complications",
     "teach": "SHOCK: normal saline is right, regardless of sodium. AFTERWARDS: + 8–10 mmol/L per 24 H at most (chronic): sodium every 4–6 h. FITS: 3% saline 3–5 ml/kg (8–14 ml) over 15–30 min until they stop. GOAL: weight up, potassium 4–5.5. THEN by mouth: SALT 5–10 mmol/kg/day (= 14–28 mmol) in the milk split up over all feeds; systemic form up to 20–50. POTASSIUM binder/low-potassium milk.",
     "options": [
      {
       "t": "Saline for the shock, then at most 8 to 10 a day, measured every few hours, later salt in every bottle",
       "ok": true,
       "why": "Salt was his medicine. The cheapest on the ward.",
       "ref": "Pseudohypoaldosteronism chapter, glance (oral sodium supplements), subtitle; correction rate STANDARD (ESPE/APLS)"
      },
      {
       "t": "To 140 by this evening",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Too quickly harms the brain for ever."
      },
      {
       "t": "Salt tablets dissolved in water at once, 10 g",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That's 170 mmol: it kills."
      },
      {
       "t": "Leave the salt alone, only potassium counts",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without salt he'll be dry again tomorrow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Kidney or everything?",
     "multi": true,
     "q": "What tells the mild kidney form from the serious whole-body form? Select all that apply.",
     "sec": "overview",
     "teach": "KIDNEY form (dominant, receptor): only kidney; one PARENT often had it; salt until 1–3 years; then healthy. WHOLE-BODY form (recessive, ENaC): sweat + spit + lungs too: SWEAT test high (false 'cystic fibrosis'!), LUNGS often infected, skin PUSTULES before a crisis, parents related; crises for LIFE, salt high-dose + potassium binder. SECOND-HAND: urine infection/blockage: goes away.",
     "options": [
      {
       "t": "Father or mother had to eat salt as a baby: speaks for the kidney form",
       "ok": true,
       "why": "The grandmother had made the diagnosis.",
       "ref": "Pseudohypoaldosteronism chapter, subtitle (renal PHA1: autosomal dominant, needs often end by age 1–3)"
      },
      {
       "t": "Frequent lung infections and salty sweat: speaks for the whole-body form",
       "ok": true,
       "why": "Not every salty child has cystic fibrosis.",
       "ref": "Pseudohypoaldosteronism chapter, subtitle, presentation (systemic: lung infections, rash)"
      },
      {
       "t": "Skin pustules appearing before a crisis: speaks for the whole-body form",
       "ok": true,
       "why": "The skin rings the bell a day before the blood does.",
       "ref": "Pseudohypoaldosteronism chapter, subtitle (rashes may precede crises)"
      },
      {
       "t": "High potassium: only in the whole-body form",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Both have that. It distinguishes nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At home",
     "q": "He's going home with 3.6 kg and a bottle of salt solution. What do the parents need to know?",
     "sec": "followup",
     "teach": "SALT in EVERY feed, measured with a SYRINGE; bottle labelled, not for siblings. VOMITS/DIARRHOEA/doesn't drink > 2 feeds = HOSPITAL SAME DAY (crisis in hours), LETTER + drip plan in the bag. WEIGH weekly. BLOOD: weekly, then monthly. NO trimethoprim, ibuprofen, potassium. OUTGROWS: salt slowly reduced from ~1 year under control. VACCINATE. NEXT baby: 50%, salts on day 3–5.",
     "options": [
      {
       "t": "Salt in every bottle with the syringe; vomiting or diarrhoea: hospital the same day with the letter; the next baby gets its blood taken in the first week",
       "ok": true,
       "why": "The father signed. 'I was that baby,' he said.",
       "ref": "Pseudohypoaldosteronism chapter, glance (renal form settles by 1–3 years), followup; sick-day plan STANDARD"
      },
      {
       "t": "A pinch of salt when he looks weak",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A pinch isn't a dose. And too much is dangerous."
      },
      {
       "t": "He's healed, no salt needed",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In three days he'd be back."
      },
      {
       "t": "Hydrocortisone for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The messenger was there all the time."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks why the nappy is wet.</b></li><li>A baby that's drying out and still passes a lot of urine is losing salt: sodium low, potassium high.</li><li>Pointed waves: calcium at once, then saline, then insulin with glucose.</li><li>Tubes first, then hydrocortisone as if it was CAH. Always check urine and kidneys.</li><li>Renin and aldosterone sky-high: the kidney's deaf. Salt is the medicine; the kidney form is outgrown.</li></ul>"
  });

  add({
   "id": "nineteen-and-still-waiting-19f",
   "chapter": "mullerian-anomalies",
   "chapterTitle": "Müllerian (congenital uterine and vaginal) anomalies",
   "title": "Nineteen and still waiting",
   "teaser": "All her friends have them, she's never had them. She's told everyone she has. She carries pads in her bag so that nobody notices. The first doctor said: 'Late developer.' The second prescribed tablets 'to bring it on', and nothing came. She's sitting there with her bag on her lap and holding it tight.",
   "specialty": "Women's health",
   "hue": 326,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Speaks Before the Scan Does",
   "diagnosis": "Uterus and upper vagina not formed (MRKH syndrome)",
   "patient": "Woman, 19 years, 54 kg",
   "setting": "Gynaecology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "80",
    "BP": "112/70",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "There are four stations on the way to a period: brain, ovary, womb, way out. If breasts and hair are there, the upper two are working. So it's further down: there's something missing, or something's closed. That can be found out in a quarter of an hour. What takes longer is the sentence afterwards. She'll never forget it, neither the content nor the face you made with it."
   },
   "objectives": [
    {
     "t": "Use breasts, hair and pain to find the right station",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Order few tests, and don't forget the kidneys",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Tell the diagnosis so that a whole life still has room beside it",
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
   "intro": "<p><b>Never had a period.</b> <b>Breasts and body hair developed normally from 12.</b> No monthly pains. Hormone tablets for three months without any bleeding.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE, unhurried, 'many ask that'; breasts, hair since when; monthly PAIN (closed!); growth, weight, sport, eating, stress; headache, milk, sight; smell (Kallmann); hairs on face; FAMILY: aunts without children, late; hernia operation as a child (testicles: AIS); kidney, urine; back, hearing; medicines; relationship, pain or impossible: only if she'd like to talk; pregnant? (no period doesn't rule it out!); what's she afraid of?",
       "a": "<b>Breasts from 12, hair from 13; no pain; growth normal; back 'crooked' since childhood; no hernia. Afraid: 'That I'm not a woman.'</b>",
       "k": "key",
       "min": 1,
       "why": "Don't answer this sentence later. Answer it today.",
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
       "t": "Explain everything, she decides, companion; height (short: Turner), BREASTS, pubic + armpit HAIR (missing: AIS); neck, groins (lumps?); back; belly: lump above the bladder; looking at the outside only: opening blue and bulging (closed hymen)?; NO finger/instruments without need",
       "a": "<b>164 cm; breasts and hair mature; no lump, no groin swelling; outside normal, short closed pouch; back slightly crooked.</b>",
       "k": "key",
       "min": 1,
       "why": "Mature breasts AND hair, nothing bulging: not a blockage, but not formed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the belly INCLUDING the kidneys",
       "tier": 1,
       "tat": 20,
       "a": "<b>No womb seen; both ovaries normal; left kidney missing.</b>",
       "k": "key",
       "why": "One in three has a kidney or back anomaly. The scan that stops at the pelvis misses it.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "First one, always, whatever the story. Explained kindly.",
       "sec": "invest"
      },
      {
       "t": "FSH, oestradiol, testosterone, TSH, prolactin",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All normal female.</b>",
       "k": "key",
       "why": "Ovaries work. Testosterone at a male level would speak for AIS.",
       "sec": "invest"
      },
      {
       "t": "Chromosomes",
       "tier": 2,
       "tat": 20160,
       "a": "<b>46,XX.</b>",
       "k": "key",
       "why": "Tells it from AIS (46,XY). The meaning explained beforehand, not on the telephone.",
       "sec": "invest"
      },
      {
       "t": "MRI of the pelvis",
       "tier": 3,
       "tat": 60,
       "a": "<b>Two tiny womb buds without lining, ovaries normal.</b>",
       "k": "key",
       "why": "Buds with lining could hurt later on. Here: none.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which station?",
     "q": "19, never had a period, breasts and hair normal, no monthly pain. Which thought leads you?",
     "sec": "glance",
     "teach": "NO period at 15 (or 13 without breasts) = EXAMINE, don't wait. BREASTS no: brain/ovary: FSH high = Turner; low = brain, weight. BREASTS yes + HAIR yes: MRKH; + monthly PAIN + lump: CLOSED (hymen/wall): soon. BREASTS yes + HAIR no: AIS (XY). Also: pregnancy, PCOS, prolactin, thyroid. ALWAYS kidneys. 'Bring it on' tablets don't replace an ultrasound.",
     "options": [
      {
       "t": "The upper stations work, so further down: an ultrasound of the pelvis and the kidneys",
       "ok": true,
       "why": "A quarter of an hour, after four years of 'late developer'.",
       "ref": "Müllerian anomalies chapter, glance (primary amenorrhoea with normal puberty; ultrasound or MRI; always image the kidneys)"
      },
      {
       "t": "Late developer, come back at 21",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The limit's 15. She's 19."
      },
      {
       "t": "Another three months of hormone tablets",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "They ring at a door that isn't there."
      },
      {
       "t": "Eat more and less stress",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "At 54 kg with normal hormones?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sentence",
     "q": "You know it now. She's looking at you. How do you begin?",
     "sec": "presentation",
     "teach": "SIT, door shut, time, who's with her? 'I've found the reason, and it isn't anything you've done.' SHORT, plain: 'Your womb hasn't formed. Your ovaries are healthy. You ARE a woman, in every cell.' PAUSE. LET her ask. NOT: 'You haven't got a…' first. CHILDREN: 'There are ways, not easy ones. We'll talk about it when you want.' SEX: 'is possible.' LEAFLET, 2nd appointment in 1 WEEK, number, psychologist, others with it.",
     "options": [
      {
       "t": "'I know now why. It isn't your fault. Your ovaries are healthy, you're a woman through and through, and your womb hasn't formed. I've got time'",
       "ok": true,
       "why": "For the first time she let go of the bag.",
       "ref": "Müllerian anomalies chapter, bt note (sensitive counselling for MRKH), subtitle (psychological support); breaking bad news STANDARD (SPIKES)"
      },
      {
       "t": "'You haven't got a womb. You can't have children. Any questions?'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "True, and it does lifelong damage."
      },
      {
       "t": "Tell her mother outside",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She's 19. It's her body and her news."
      },
      {
       "t": "'It's complicated, read it on the internet'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "At two in the morning, alone, the worst pages."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not today, but some time",
     "q": "Weeks later she asks: 'Will I ever be able to have a normal relationship?' What do you tell her?",
     "sec": "manage",
     "teach": "YES. WHEN: only when SHE wants, no hurry, not for a wedding date someone else has set. FIRST choice: gentle DILATION, step by step at home, guided by a nurse/physio, over months: works for > 90%. OPERATION only if that fails, and then also dilation. FEELING, desire, orgasm: normal. INFECTIONS possible: protection. NO cervix, so no PAP smear; HPV vaccine yes; bleeding or a sore place: have it looked at. KNOW: 1 in 4,500.",
     "options": [
      {
       "t": "'Yes. When and whether you want it. It works for more than nine in ten without an operation, step by step, with a specially trained nurse'",
       "ok": true,
       "why": "'And nobody will notice?' 'Nobody, unless you tell them.'",
       "ref": "Müllerian anomalies chapter, glance (vaginal dilators first for MRKH with psychological support), subtitle (dilation first-line before surgery); no smear without a cervix STANDARD (ACOG)"
      },
      {
       "t": "'Operation next week, before the wedding'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Whose wedding, whose wish?"
      },
      {
       "t": "'No, unfortunately not'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's untrue, and it stays with her for ever."
      },
      {
       "t": "'Ask your husband later'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It's her body. She can ask now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Children",
     "multi": true,
     "q": "'And children?' What's true? Select all that apply.",
     "sec": "populations",
     "teach": "OVARIES healthy: OWN eggs, own genetic child possible with a SURROGATE mother (law differs from country to country: check!), WOMB transplant (few centres, research-like, abroad). ADOPTION. A FULL life without. Hormones normal: NO hormone tablets needed, bones ok, menopause normal. INHERITED? mostly single cases. TIME: no decision at 19. PARTNER talk when she's ready. CONTACT with others helps most.",
     "options": [
      {
       "t": "'Your ovaries have healthy eggs. In some countries another woman can carry your child; what's allowed we'd look up together'",
       "ok": true,
       "why": "Not 'never'. 'Not in the usual way.'",
       "ref": "Müllerian anomalies chapter, subtitle (uterus transplantation and surrogacy are options)"
      },
      {
       "t": "'Adoption is a real way of becoming a mother'",
       "ok": true,
       "why": "Her own grandmother had been adopted. She'd forgotten.",
       "ref": "Family-building counselling STANDARD (ACOG); Müllerian anomalies chapter, populations"
      },
      {
       "t": "'You don't need any hormones, and you needn't decide anything today'",
       "ok": true,
       "why": "At 19 one may simply be 19.",
       "ref": "Müllerian anomalies chapter, patho (normal ovaries); ACOG MRKH guidance STANDARD"
      },
      {
       "t": "'The tablets will still make it grow'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "There's no tablet that builds a womb."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another way",
     "q": "Next patient: 14, no period, but every four weeks pain, worse each time, today can't pass urine, a lump above the bladder. What's that?",
     "sec": "scenarios",
     "teach": "CLOSED: hymen (blue bulge) or wall: blood collects for months: presses on the BLADDER. TODAY: ultrasound, catheter, gynaecologist: open under ANAESTHETIC, cleanly, completely. NEVER prick with a needle on the ward: infection. HALF closed (one of two): has periods + pain + missing KIDNEY (OHVIRA): easily missed. ENDOMETRIOSIS later. SCHOOL girl: gentle, explain, a woman she trusts beside her.",
     "options": [
      {
       "t": "The way out is closed: ultrasound, catheter for the bladder, and have it opened today in theatre by the gynaecologist",
       "ok": true,
       "why": "No illness, a door. Half an hour later she was asleep without pain.",
       "ref": "Müllerian anomalies chapter, glance (cyclic pelvic pain without menses; relieve obstruction promptly)"
      },
      {
       "t": "Period pain: ibuprofen",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Period pain without ever a period?"
      },
      {
       "t": "Needle into it to have a look",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It lets the germs into a closed room."
      },
      {
       "t": "Appendix",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "An appendix every four weeks?"
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Speaks before the scan does.</b></li><li>No period at 15: examine. Breasts and hair normal means: look further down.</li><li>Ultrasound of pelvis AND kidneys. Monthly pain without a period: closed, open it soon in theatre.</li><li>First sentence: 'It isn't your fault, and you're a woman through and through.' With time and a second appointment.</li><li>Dilation first, an operation rarely. Ovaries healthy: there are ways to a child, and no hurry.</li></ul>"
  });

  add({
   "id": "the-morning-the-birds-stopped-27m",
   "chapter": "cogan-syndrome",
   "chapterTitle": "Cogan syndrome",
   "title": "The morning the birds stopped",
   "teaser": "On Monday his eyes were red. 'Conjunctivitis.' On Thursday the room was spinning. 'Ménière.' On Sunday he woke up and it was quiet. The birds in front of the window opened their beaks, and nothing came out. He's 27 and plays the dranyen. Two prescriptions from two departments are in his pocket. Nobody's put them next to each other.",
   "specialty": "Ear and eye",
   "hue": 166,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Puts the Two Slips Together",
   "diagnosis": "Cogan syndrome",
   "patient": "Man, 27 years, 60 kg",
   "setting": "Emergency room, JDWNRH",
   "vitals": {
    "Temp": "37.6 °C",
    "Pulse": "96",
    "BP": "128/52",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "The eye and the inner ear are two small rooms with their own guard: they're closed off from the body's defences. If both catch fire at the same time, it isn't two bad-luck stories, but one arsonist: the defences themselves. The eye forgives; it usually gets well. The ear doesn't forgive. There every day counts, and half remain deaf. And there's a third room that nobody looks into because it doesn't hurt: the main artery."
   },
   "objectives": [
    {
     "t": "Take red eyes and a hearing loss together as an emergency",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Rule out syphilis and TB without losing time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give cortisone the same day, and look at the aorta",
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
   "intro": "<p><b>Eyes red and light-shy for two weeks; attacks of spinning for ten days.</b> <b>Hearing on both sides dropped within three days.</b> Fever in the evening, five kilos lost.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "EYE: light, pain, sight, both?; EAR: one/both, how many DAYS, spinning, rushing, swings?; COLD/vaccination before; FEVER, weight, night sweat, joints, skin, mouth/genital ulcers (Behçet), nose crusts/blood (GPA); CHEST pain, breathless, arm tired, faint; headache, confused (Susac); SEXUAL contacts, sore, rash (syphilis!); TB; drugs: gentamicin, water tablets; noise; bitten by a tick",
       "a": "<b>Both ears within three days; a cold four weeks ago; breathless on the stairs; no ulcers, no nose bleeding; one partner, no sore; no gentamicin.</b>",
       "k": "key",
       "min": 1,
       "why": "Breathless at 27 with 128/52. The second number's quieter than the birds, and more important.",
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
       "t": "Eye doctor: slit lamp, sight; whisper, tuning fork; eyes flicker?; walk; pressure in BOTH arms + leg; HEART: listen leaning forward, breath out; carotid, belly bruit; pulses; skin, mouth, nose; joints; nerves; ear canal",
       "a": "<b>Fine clouds in the cornea on both sides, sight 0.5; hears only shouting; flickering; soft blowing after the second beat; pressure equal on both arms, 128/52.</b>",
       "k": "key",
       "min": 1,
       "why": "Blowing after the second beat + 52: the valve of the main artery leaks. The third room's burning.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Hearing test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Inner ear loss on both sides, 75 and 80 dB.</b>",
       "k": "key",
       "why": "The ruler. Repeated weekly, it shows whether the cortisone's enough.",
       "sec": "invest"
      },
      {
       "t": "Syphilis (both tests), HIV, TB test, chest X-ray",
       "tier": 1,
       "tat": 120,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "Syphilis does exactly the same to eye and ear and needs penicillin. Blood off, result this evening.",
       "sec": "invest"
      },
      {
       "t": "CRP, ESR, blood count, kidney, urine, ANCA",
       "tier": 1,
       "tat": 120,
       "a": "<b>CRP 96, ESR 88; the rest normal; ANCA negative.</b>",
       "k": "key",
       "why": "A large fire, but not the one with ANCA.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound and CT of the aorta with contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>Wall of the ascending aorta thick, valve leaks moderately.</b>",
       "k": "key",
       "why": "About one in ten. Doesn't hurt, and kills when nobody looks.",
       "sec": "invest"
      },
      {
       "t": "MRI of the brain and inner ear",
       "tier": 2,
       "tat": 60,
       "a": "<b>Inner ear lights up on both sides, brain normal.</b>",
       "k": "key",
       "why": "Rules out tumour, Susac and MS.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two slips",
     "q": "Red light-shy eyes and deaf on both sides within days, a young man. What do you think, and how quickly?",
     "sec": "glance",
     "teach": "EYE inflamed + EAR (spinning + hearing falls in DAYS, both) + young = COGAN until disproved: SAME DAY. MIMICS: SYPHILIS (always!), GPA (nose, kidney), BEHÇET (ulcers), SUSAC (confused), VKH (skin/hair white, headache), sarcoid, TB, meningitis. MÉNIÈRE: one ear, low tones, years, eye NEVER red. DRUGS: gentamicin. SUDDEN deaf = emergency anyway.",
     "options": [
      {
       "t": "Cogan syndrome: eye doctor, hearing test, syphilis test and treatment, all today",
       "ok": true,
       "why": "He laid both slips side by side. They made one sentence.",
       "ref": "Cogan syndrome chapter, glance (interstitial keratitis with vertigo, tinnitus, hearing loss), bt note (same-day ophthalmology and ENT review)"
      },
      {
       "t": "Conjunctivitis and Ménière",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Two names, so that nobody has to think."
      },
      {
       "t": "Ear wax and lack of sleep",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That doesn't light up in the MRI."
      },
      {
       "t": "Hearing test appointment in three weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In three weeks the ear would be ash."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "60 kg. Syphilis blood's been taken, result this evening. What do you give?",
     "sec": "drugs",
     "teach": "PREDNISOLONE 1 mg/kg = 60 mg/day AT ONCE; severe (deaf both sides, aorta): METHYLPREDNISOLONE 500–1,000 mg i.v. × 3 days. EYE: prednisolone 1% drops hourly + CYCLOPENTOLATE (eye doctor). INNER ear: injection through the eardrum in addition. DON'T wait for results > hours; syphilis positive: + PENICILLIN 14 days. TB, hepatitis B, worms (ivermectin/albendazole), sugar, stomach, bones.",
     "options": [
      {
       "t": "Methylprednisolone into the vein for three days, then prednisolone 60 mg, cortisone drops for the eyes, start as soon as the blood's been taken",
       "ok": true,
       "why": "On day four he heard the door. On day nine his own name.",
       "ref": "Cogan syndrome chapter, glance (glucocorticoids urgently: topical for the eye, high-dose systemic for hearing), subtitle, bt note"
      },
      {
       "t": "Only eye drops",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The eye would get well, the ear stays deaf."
      },
      {
       "t": "Betahistine and wait",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Against spinning, not against fire."
      },
      {
       "t": "Prednisolone 10 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For a fire in three rooms a glass of water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The quiet blowing",
     "q": "The aortic wall's inflamed, the valve leaks. What does that change?",
     "sec": "complications",
     "teach": "AORTITIS ~1 in 10: valve LEAKS, coronary openings narrow, bulge, TEAR. + second medicine FROM THE START: INFLIXIMAB/cyclophosphamide/tocilizumab (heart, rheumatology). ULTRASOUND 2 weeks, then 3-monthly; whole aorta CT/MRI. PRESSURE < 130, NO heavy lifting. NO beta-blocker high-dose with severe leak. OPERATION only when the fire's out (stitches tear) unless emergency. CHEST pain: at once.",
     "options": [
      {
       "t": "Stronger treatment from the start with a second medicine, heart ultrasound every few weeks, and involve the heart surgeon early",
       "ok": true,
       "why": "He plays sitting down for the time being. With the volume at zero.",
       "ref": "Cogan syndrome chapter, glance (screen the aorta; escalate early), subtitle (aortitis about 10%, can be life-threatening)"
      },
      {
       "t": "Nothing, the murmur's certainly innocent",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Not after the second beat."
      },
      {
       "t": "New valve tomorrow",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Stitches in a burning wall tear out."
      },
      {
       "t": "Only treat the ear, he's here because of that",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He'd hear again and die of the third room."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It's falling again",
     "q": "Six weeks later, on 25 mg, the hearing drops by 20 dB within two days. He hesitated for a day because he 'didn't want to be a nuisance'. What do you do?",
     "sec": "followup",
     "teach": "RELAPSE = SAME DAY: cortisone back to 60 mg (or i.v.), second medicine STRONGER: INFLIXIMAB 5 mg/kg = 300 mg (week 0, 2, 6; TB!) seems best for the ear; or methotrexate 15 mg/WEEK. INJECTION through the eardrum. RULE for him: 'worse hearing for 24 h = ring'; test at home: phone clock at arm's length daily. TAPER slower: −5 mg every 2 weeks, then slower.",
     "options": [
      {
       "t": "Back up to 60 mg at once, change to infliximab, and make a rule: hearing worse for one day = ring us",
       "ok": true,
       "why": "He now holds his telephone to his ear every morning and listens to the clock.",
       "ref": "Cogan syndrome chapter, subtitle (methotrexate, infliximab, rituximab for recalcitrant cases), glance; taper STANDARD"
      },
      {
       "t": "Wait until the next appointment",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "That's in five weeks. The ear has days."
      },
      {
       "t": "A hearing aid straight away",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "First put it out, then help it."
      },
      {
       "t": "Stop the cortisone, it isn't working",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It was working. Too little."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it stays quiet",
     "multi": true,
     "q": "The right ear recovers to 40 dB, the left stays deaf. What do you do for him? Select all that apply.",
     "sec": "populations",
     "teach": "RIGHT: hearing AID; protect: no gentamicin, no noise. LEFT: COCHLEAR implant works very well here (nerve intact): EARLY, before the inner ear turns to bone; MRI soon; pneumococcal vaccine beforehand. BALANCE training, light at night, no swimming alone. SIGN language/lip reading, subtitles, WhatsApp. MOOD: ask! WORK: letter. MUSIC: vibration, bass. BOTH deaf: urgent.",
     "options": [
      {
       "t": "Hearing aid on the right, and have the left one checked soon for a cochlear implant",
       "ok": true,
       "why": "The bone doesn't wait. The waiting list does.",
       "ref": "Cogan syndrome chapter, subtitle (cochlear implantation for profound deafness)"
      },
      {
       "t": "Balance training, light at night, never swim alone",
       "ok": true,
       "why": "In the dark and under water the inner ear's the only compass.",
       "ref": "Vestibular rehabilitation STANDARD; Cogan syndrome chapter, manage"
      },
      {
       "t": "Ask how he's doing without music, and listen",
       "ok": true,
       "why": "He laid his hand on the wood of the dranyen. 'I can feel it,' he said.",
       "ref": "Cogan syndrome chapter, glance (about half with permanent hearing loss); psychosocial support STANDARD"
      },
      {
       "t": "Gentamicin drops against the spinning",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Into the last ear that hears."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Puts the two slips together.</b></li><li>Red light-shy eyes and hearing falling within days, with spinning: Cogan. Same day.</li><li>Take blood for syphilis, then high-dose cortisone at once; drops for the eye.</li><li>Always look at the aorta: murmur after the second beat, low lower pressure, CT.</li><li>Half remain hard of hearing: hearing worse for one day = ring. Cochlear implant early.</li></ul>"
  });
})();
