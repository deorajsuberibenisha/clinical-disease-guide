/* Clinical Quest cases, set 555 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "spots-on-her-palms-7f",
   "chapter": "spotted-fever-rickettsioses",
   "chapterTitle": "Spotted fever group rickettsioses (Indian tick typhus)",
   "title": "Spots on her palms",
   "teaser": "Five days of fever, a splitting headache, and now red spots on the palms of her hands. The dengue test is negative and the typhoid tablets do nothing. Behind the house, a dog scratches itself against the fence.",
   "specialty": "Infection",
   "hue": 22,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Palms Read Right",
   "diagnosis": "Indian tick typhus (spotted fever rickettsiosis)",
   "patient": "Girl, 7 years, 22 kg",
   "setting": "District hospital, Samtse",
   "vitals": {
    "Temp": "39.6 °C",
    "Pulse": "134",
    "BP": "98/60",
    "SpO2": "97%",
    "RR": "28"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "This illness damages the lining of small vessels. The right tablet works within two days. Each day of waiting for a test risks gangrene, the brain and the lungs."
   },
   "objectives": [
    {
     "t": "Read a fever rash by where it sits",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start doxycycline before any test returns",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Dose a child by weight, and recheck at 48 hours",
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
   "intro": "<p><b>Fever for five days with a severe headache.</b> <b>Red spots since yesterday, first on the wrists.</b> On cefixime for three days. She plays with the dog every afternoon.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever days, headache, rash: where first, where now, itch; animals, ticks, forest, fleas; mosquito bites; water, rats; travel; new drugs; bleeding, belly pain, urine; neck pain, drowsy; contacts ill; vaccines",
       "a": "<b>Spots began at the wrists and ankles, now on palms and soles; no itch; the dog is full of ticks; no bleeding; passes urine; awake; nobody else ill.</b>",
       "k": "key",
       "min": 1,
       "why": "The dog and the palms belong together. Mothers rarely mention ticks unless you ask.",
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
       "t": "Whole skin with the lights on: palms, soles, scalp, groin, behind the ears (eschar, tick); press the spots; neck stiffness, alertness; nodes, liver, spleen; hands warm, refill; breathing; fingers and toes: colour",
       "a": "<b>Red flat spots with small bleeding points on palms and soles; no eschar found; neck soft; awake; refill 2 s; toes pink; spleen just felt.</b>",
       "k": "key",
       "min": 1,
       "why": "No eschar speaks for spotted fever rather than scrub typhus, but both get the same drug.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count with film, malaria test, dengue NS1 and IgM",
       "tier": 1,
       "tat": 20,
       "a": "<b>Platelets 96,000; white cells 6,200; malaria negative; dengue negative.</b>",
       "k": "key",
       "why": "Low platelets also occur here. They don't prove dengue.",
       "sec": "invest"
      },
      {
       "t": "Sodium, creatinine, ALT",
       "tier": 1,
       "tat": 30,
       "a": "<b>Sodium 129; creatinine 0.5 mg/dL; ALT 118.</b>",
       "k": "key",
       "why": "Low sodium, low platelets and raised ALT: leaking vessels.",
       "sec": "invest"
      },
      {
       "t": "Blood culture, before the first new dose",
       "tier": 1,
       "tat": 5,
       "a": "<b>Taken; result in days.</b>",
       "k": "key",
       "why": "For typhoid and meningococcus. Nobody waits for it.",
       "sec": "invest"
      },
      {
       "t": "Weil-Felix",
       "tier": 1,
       "tat": 60,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "A cheap test that misses many. It never stops treatment.",
       "sec": "invest"
      },
      {
       "t": "Rickettsia IgM or PCR, sent to the referral laboratory",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Result in a week.</b>",
       "k": "key",
       "why": "A second sample after two weeks helps to confirm it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pattern",
     "q": "Fever, headache, spots on palms and soles, a dog with ticks, no eschar. What leads your list?",
     "sec": "ddx",
     "teach": "RASH ON PALMS AND SOLES + FEVER: spotted fever, meningococcus, syphilis, hand-foot-mouth disease, drug rash. SPOTTED FEVER: tick, palms and soles, eschar often ABSENT. SCRUB TYPHUS: mite, eschar, nodes. DENGUE: rising haematocrit, falling platelets, leak around the end of the fever.",
     "options": [
      {
       "t": "Spotted fever from a tick, with meningococcus and scrub typhus kept in mind",
       "ok": true,
       "why": "Ticks, palms, headache and low sodium fit one illness.",
       "ref": "Spotted fever chapter, glance, presentation, ddx"
      },
      {
       "t": "Dengue: the platelets are low, so only fluids",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Two dengue tests are negative on day 5, and this one has a cure."
      },
      {
       "t": "Allergy to cefixime: stop it and give an antihistamine",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A drug rash itches and doesn't explain five days of fever before it."
      },
      {
       "t": "Typhoid that needs a stronger antibiotic",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Typhoid spots are few, pale and on the belly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first dose",
     "q": "She weighs 22 kg, and she is seven. The nurse says, 'Not doxycycline, her teeth!' What do you give?",
     "sec": "drugs",
     "teach": "DOXYCYCLINE at ALL AGES here: child 2.2 mg/kg twice daily, maximum 100 mg a dose; adult 100 mg twice daily. HERE: 2.2 × 22 = 48 mg, so 50 mg twice daily. Short courses don't stain teeth meaningfully. PREGNANT: azithromycin; doxycycline if life-threatening.",
     "options": [
      {
       "t": "Doxycycline 50 mg by mouth twice daily, first dose now",
       "ok": true,
       "why": "2.2 mg/kg × 22 kg = 48 mg, so 50 mg. With food and plenty of water.",
       "ref": "Spotted fever chapter, drugs, populations and pearls"
      },
      {
       "t": "Doxycycline 500 mg twice daily",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That is ten times her dose."
      },
      {
       "t": "Amoxicillin, as it is safe for the teeth",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Penicillins do nothing against rickettsiae."
      },
      {
       "t": "Azithromycin and wait for the IgM first",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The result comes in a week. She doesn't have a week."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The negative test",
     "q": "Next morning the Weil-Felix is negative, and she still has 39 °C. A colleague wants to stop the doxycycline. Your answer?",
     "sec": "pearls",
     "teach": "WEIL-FELIX: misses many, especially in the first week. IgM also rises only after days. The FEVER CURVE is the test: it should settle in 24–48 h. NOT better at 48 h: look again for another cause (malaria again, typhoid, abscess, meningitis), don't just change the antibiotic.",
     "options": [
      {
       "t": "'We carry on. A negative Weil-Felix proves nothing, and she has only had two doses.'",
       "ok": true,
       "why": "The response at 48 hours tells you more than this test.",
       "ref": "Spotted fever chapter, glance, manage, scenarios, pearls"
      },
      {
       "t": "'Stop it. The test decides.'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Children have died because of this sentence."
      },
      {
       "t": "'Double the dose.'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The dose is right. Time is missing, not milligrams."
      },
      {
       "t": "'Add a steroid so that the fever falls.'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It hides the fever curve, which is your only test."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Danger signs",
     "multi": true,
     "q": "Which findings would send her to intensive care today? Select all that apply.",
     "sec": "complications",
     "teach": "SEVERE: shock, drowsiness or fits, fast breathing or falling SpO₂, dark fingers or toes, bleeding, little urine. THEN: IV doxycycline where available, careful fluid (leaky vessels: lungs fill), ICU. If meningococcus can't be excluded, give CEFTRIAXONE as well.",
     "options": [
      {
       "t": "Blue-black toes with a slow capillary refill",
       "ok": true,
       "why": "Blocked small vessels: gangrene is beginning.",
       "ref": "Spotted fever chapter, presentation (severe) and scenarios"
      },
      {
       "t": "She becomes drowsy, or has a fit",
       "ok": true,
       "why": "The brain's vessels are inflamed too.",
       "ref": "Spotted fever chapter, presentation and complications"
      },
      {
       "t": "Fast breathing with SpO₂ falling to 88%",
       "ok": true,
       "why": "Leaking lung vessels (ARDS).",
       "ref": "Spotted fever chapter, presentation and complications"
      },
      {
       "t": "The spots have spread to her chest since yesterday",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "The rash often spreads on the first day of treatment. Alone it isn't a danger sign."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "After 40 hours the fever is gone, and she asks for momos. How long does she take the tablets, and what does the family do?",
     "sec": "followup",
     "teach": "DURATION: at least 3 days after the fever has settled, usually 5–7 days in all. TICKS: search the child after play (scalp, ears, groin); remove with fine tweezers close to the skin, pull straight, don't burn or twist; treat the DOG and clear long grass. FEVER within 2 weeks of a tick: come at once.",
     "options": [
      {
       "t": "At least three more days without fever, five to seven days in all. The dog is treated for ticks, and she is checked after play",
       "ok": true,
       "why": "Cure the child, then the source, or her brother is next.",
       "ref": "Spotted fever chapter, manage and followup; tick removal STANDARD"
      },
      {
       "t": "Stop today, as she is well",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It can flare up when stopped too early."
      },
      {
       "t": "Six weeks, to be safe",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Far longer than needed. A short course is also why it's safe for her teeth."
      },
      {
       "t": "Doxycycline for the whole village",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Healthy people don't need it. They need tick control."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Read the palms.</b></li><li>Fever, headache and spots on palms and soles after ticks: spotted fever. An eschar is often absent.</li><li>Doxycycline at once, at any age: 2.2 mg/kg twice daily in a child, at most 100 mg.</li><li>A negative Weil-Felix never stops treatment. The fever should settle within 24 to 48 hours.</li><li>Dark toes, drowsiness or falling oxygen: intensive care.</li></ul>"
  });

  add({
   "id": "a-tooth-out-and-the-bone-stays-64f",
   "chapter": "mronj",
   "chapterTitle": "Medication-related osteonecrosis of the jaw (MRONJ)",
   "title": "The socket that will not close",
   "teaser": "A tooth came out ten weeks ago. The hole never closed. When she smiles, something yellow and hard looks back. Every four weeks she gets a drip 'for the bones', and nobody has told the dentist.",
   "specialty": "Teeth and mouth",
   "hue": 36,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Bone in Plain Sight",
   "diagnosis": "Medication-related osteonecrosis of the jaw, stage 2",
   "patient": "Woman, 64 years, 55 kg",
   "setting": "Dental unit, regional referral hospital",
   "vitals": {
    "Temp": "37.7 °C",
    "Pulse": "88",
    "BP": "128/78",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Her bone drip protects her from fractures and also stops the jaw from repairing itself. Scraping it blindly makes the hole bigger. Stopping the wrong drug can break her back."
   },
   "objectives": [
    {
     "t": "Recognise dead jawbone by drug, time and look",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat by stage",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it with one dental visit before the first drip",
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
   "intro": "<p><b>Lower back tooth pulled ten weeks ago.</b> <b>Pain, bad taste, and a rough edge in the mouth.</b> Breast cancer in the bones for two years. Two courses of antibiotics helped only briefly.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Tooth: when, why, healing; pain, pus, taste, numb lip, loose teeth; ALL bone drugs: name, dose, route, how long, last dose; cancer drugs against vessels, steroids; radiotherapy to head or neck; smoking, betel, diabetes; dentures",
       "a": "<b>Zoledronic acid 4 mg by drip every four weeks for 26 months, last one 10 days ago; no radiotherapy to the head; chews doma; no diabetes; lip not numb.</b>",
       "k": "key",
       "min": 1,
       "why": "Patients say 'the bone drip', not 'zoledronic acid'. Ask for the paper.",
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
       "t": "Good light, mirror: bare bone, size, colour, pus; probe through any small hole; loose teeth, denture edges; feel the jaw for a step (fracture); lip and chin feeling; skin opening under the jaw; nodes; mouth opening",
       "a": "<b>Bare yellow bone 9 × 6 mm in the socket, pus at the edge, gum red; jaw firm; feeling normal; no skin opening; one tender node.</b>",
       "k": "key",
       "min": 1,
       "why": "A numb lip would make you think of cancer in the jaw.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Panoramic X-ray of the jaw",
       "tier": 2,
       "tat": 30,
       "a": "<b>Socket still open; a patchy pale and dark area around it; no fracture.</b>",
       "k": "key",
       "why": "An unfilled socket after ten weeks says a lot.",
       "sec": "invest"
      },
      {
       "t": "CT of the jaw",
       "tier": 3,
       "tat": 1440,
       "a": "<b>A small dead piece of bone, not yet loose; lower edge of the jaw intact.</b>",
       "k": "key",
       "why": "It shows how far the trouble goes before anyone operates.",
       "sec": "invest"
      },
      {
       "t": "Blood count, creatinine, calcium",
       "tier": 1,
       "tat": 60,
       "a": "<b>White cells 11,200; creatinine 0.9 mg/dL; calcium normal.</b>",
       "k": "key",
       "why": "Needed for the antibiotic, and before the next bone drug.",
       "sec": "invest"
      },
      {
       "t": "Culture of the pus",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Mixed mouth germs.</b>",
       "k": "key",
       "why": "Expected. It rarely changes the first choice.",
       "sec": "invest"
      },
      {
       "t": "Biopsy of the bone edge, for everybody",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Not done: nothing here looks like cancer.</b>",
       "k": "key",
       "why": "Only if a tumour is suspected. Another wound in this bone heals badly too.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The name",
     "q": "Bare jawbone for ten weeks, bone drip for two years, never irradiated. What is it?",
     "sec": "glance",
     "teach": "MRONJ: bare or probeable jawbone > 8 WEEKS + bisphosphonate, denosumab or a drug against vessels + NO radiotherapy or tumour in the jaw. After radiotherapy it is OSTEORADIONECROSIS. Unhealed sore with no bone, numb lip, hard edge: think CANCER.",
     "options": [
      {
       "t": "Jawbone that has died because of the bone drug",
       "ok": true,
       "why": "More than eight weeks, the drug, no radiotherapy: all three parts are there.",
       "ref": "MRONJ chapter, glance, subtitle and ddx"
      },
      {
       "t": "A dry socket: rinse and wait",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A dry socket hurts in the first week and has healed long before ten."
      },
      {
       "t": "Radiation damage of the jaw",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Her head was never irradiated."
      },
      {
       "t": "The cancer has reached the jaw: palliative care only",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It must be considered, but nothing here looks like tumour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stage",
     "q": "Bare bone, pus and pain, but no fracture and no skin opening. What do you do now?",
     "sec": "manage",
     "teach": "STAGES: 0 symptoms, no bare bone. 1 BARE BONE, no pain or pus: rinse, review. 2 BARE BONE + INFECTION: rinse, antibiotic, pain relief, remove loose dead bone. 3 fracture, skin opening, large area: larger surgery. Smooth sharp edges. JDWNRH has the jaw surgeon.",
     "options": [
      {
       "t": "Stage 2: chlorhexidine rinse, amoxicillin with metronidazole, pain relief, and the jaw surgeon for the dead bone",
       "ok": true,
       "why": "Infection first, then only the dead bone goes, down to healthy bone.",
       "ref": "MRONJ chapter, scenarios, drugs, manage; stages as given there"
      },
      {
       "t": "Scrape the socket hard today until it bleeds",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Blind scraping bares more bone in a jaw that can't repair itself."
      },
      {
       "t": "Pull the two neighbouring teeth as well",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Two more wounds that will not close."
      },
      {
       "t": "Only a rinse, as in stage 1",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "Pus and a tender node need an antibiotic."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablets",
     "q": "She weighs 55 kg, kidneys normal, no allergy, no warfarin. Which prescription is right?",
     "sec": "drugs",
     "teach": "AMOXICILLIN 500 mg three times daily + METRONIDAZOLE 400 mg three times daily; doses STANDARD. PENICILLIN ALLERGY: doxycycline 100 mg twice daily or as advised. CHLORHEXIDINE 0.12–0.2% rinse, 10 mL, twice daily, 1 minute. METRONIDAZOLE: no ara during and for 2 days after; raises the effect of WARFARIN.",
     "options": [
      {
       "t": "Amoxicillin 500 mg and metronidazole 400 mg, each three times daily, with chlorhexidine 0.2% rinse twice daily",
       "ok": true,
       "why": "It covers the mouth's germs with and without air.",
       "ref": "MRONJ chapter, drugs; doses STANDARD"
      },
      {
       "t": "Metronidazole 4 g three times daily",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much: nerves and brain suffer."
      },
      {
       "t": "Ciprofloxacin alone",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It is weak against the mouth's germs."
      },
      {
       "t": "Gentamicin by injection for two weeks",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It harms kidneys and hearing, and misses the main germs here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bone drug",
     "multi": true,
     "q": "Oncology asks what happens with the bone drug. Which statements are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "ZOLEDRONIC ACID stays in bone for years: a pause is decided WITH oncology, and its value is debated. DENOSUMAB: never just stop it. The effect ends after about 6 months and vertebrae can break (REBOUND): plan the change. Osteoporosis doses: risk about 1 in 1,000–10,000; cancer doses 1–5%.",
     "options": [
      {
       "t": "Pausing zoledronic acid is decided together with oncology: the benefit for the jaw is not certain",
       "ok": true,
       "why": "It remains in the bone for years, so stopping changes little at first.",
       "ref": "MRONJ chapter, conflicts, subtitle"
      },
      {
       "t": "Had it been denosumab, stopping it suddenly could break vertebrae",
       "ok": true,
       "why": "The protection vanishes within months.",
       "ref": "MRONJ chapter, glance and pearls (rebound fractures)"
      },
      {
       "t": "Osteoporosis patients on weekly tablets have a far smaller risk",
       "ok": true,
       "why": "About 1 in 1,000 to 10,000. They should not stop out of fear.",
       "ref": "MRONJ chapter, subtitle and populations"
      },
      {
       "t": "Double the next drip so that the jaw heals",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The drug is the cause. More makes it worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next woman",
     "q": "Next in line: 58 years, new bone metastases, first zoledronic acid drip planned for tomorrow, two rotten molars. What do you say?",
     "sec": "pearls",
     "teach": "BEFORE the first cancer-dose drip: DENTIST. Pull what can't be saved, wait until the gum has closed (about 2–4 weeks, STANDARD), then start. DURING: check every 6 months, no smoking or doma, well-fitting dentures, root filling rather than pulling. EXCEPTION: high CALCIUM can't wait.",
     "options": [
      {
       "t": "Teeth first: pull the two molars, let the gum close, then start the drip",
       "ok": true,
       "why": "One visit now saves her jaw later.",
       "ref": "MRONJ chapter, glance, pearls, bt note; healing time STANDARD"
      },
      {
       "t": "Start tomorrow; teeth can come out later if they hurt",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That is exactly how the first patient got here."
      },
      {
       "t": "No bone drug at all, because of the jaw",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She would lose protection from fractures and pain. 95 of 100 have no jaw trouble."
      },
      {
       "t": "Pull all her teeth, also the healthy ones",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Healthy teeth stay. More wounds mean more risk."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One dental visit too few.</b></li><li>Bare jawbone for more than eight weeks on a bone drug, without radiotherapy: MRONJ.</li><li>Stage 2 means infection: rinse, antibiotic, remove only dead bone. No blind scraping.</li><li>Never stop denosumab without a plan. Zoledronic acid is discussed with oncology.</li><li>Before the first cancer-dose drip: dentist, extractions, healed gum.</li></ul>"
  });

  add({
   "id": "the-crooked-smile-and-the-old-lump-61m",
   "chapter": "salivary-gland-tumours",
   "chapterTitle": "Salivary gland tumours (parotid and submandibular)",
   "title": "The crooked smile",
   "teaser": "For eight years a small lump sat in front of his ear and bothered nobody. Three months ago it started to grow. Last week half his face stopped moving, and he was sent home with steroid tablets.",
   "specialty": "Ear, nose, throat",
   "hue": 348,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Behind the Droop",
   "diagnosis": "Parotid cancer grown out of an old benign tumour",
   "patient": "Man, 61 years, 66 kg",
   "setting": "Ear, nose and throat clinic, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "78",
    "BP": "136/84",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A drooping face with a lump beside it is not Bell's palsy. Months lost here decide whether the nerve, and sometimes the life, can be saved."
   },
   "objectives": [
    {
     "t": "Never call it Bell's palsy without feeling the parotid",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the right sample, and know its limits",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan surgery that is neither too small nor too hasty",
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
   "intro": "<p><b>Lump in front of the left ear for eight years.</b> <b>Growing for three months, painful at night.</b> <b>Left side of the face weaker and weaker over three weeks, hardly moving for eight days.</b> Given prednisolone for 'Bell's palsy'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Lump: since when, speed, pain, meals; face: sudden or slow, twitching before; ear, hearing, dry eye; mouth dry; other lumps, weight, sweats, cough (TB); smoking; skin cancer of scalp or face, radiation; earlier surgery",
       "a": "<b>Weakness came over three weeks, first a twitch of the lid; pain at night; no change with meals; no TB contact; never smoked; scalp clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Bell's palsy comes within hours to three days. Three weeks is something else.",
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
       "t": "Both sides: size, hardness, does it move over muscle and under skin?; face branch by branch (forehead, eye, mouth); eye: does it close, is it red?; look into the MOUTH and throat (deep lobe); neck nodes, one by one; ear canal, scalp skin",
       "a": "<b>Hard lump 4 cm, fixed below; forehead, eye and mouth all weak; a 3 mm gap when closing the eye; one hard node 2 cm in the neck.</b>",
       "k": "key",
       "min": 1,
       "why": "The forehead is weak too: the nerve itself is hit, not the brain.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the parotid and neck",
       "tier": 2,
       "tat": 30,
       "a": "<b>Irregular dark lump 41 mm, blurred edge; suspicious node 21 mm.</b>",
       "k": "key",
       "why": "First test, no radiation, and it guides the needle.",
       "sec": "invest"
      },
      {
       "t": "Fine needle sample, guided by ultrasound",
       "tier": 2,
       "tat": 2880,
       "a": "<b>'Pleomorphic adenoma. Benign.'</b>",
       "k": "key",
       "why": "It doesn't fit the face. A needle can hit the old benign part and miss the cancer.",
       "sec": "invest"
      },
      {
       "t": "Core biopsy from the growing edge and the node",
       "tier": 2,
       "tat": 4320,
       "a": "<b>Carcinoma in both.</b>",
       "k": "key",
       "why": "The picture and the sample must agree. If not, sample again.",
       "sec": "invest"
      },
      {
       "t": "MRI of the parotid with the skull base",
       "tier": 3,
       "tat": 2880,
       "a": "<b>Tumour around the facial nerve, up to the bony canal; brain clear.</b>",
       "k": "key",
       "why": "Some of these cancers creep along nerves.",
       "sec": "invest"
      },
      {
       "t": "CT of neck and chest",
       "tier": 2,
       "tat": 1440,
       "a": "<b>One neck node, lungs clear.</b>",
       "k": "key",
       "why": "It decides whether the neck is operated on too.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The face",
     "q": "Facial weakness that crept in over three weeks, and a hard lump in front of the ear. What do you think?",
     "sec": "scenarios",
     "teach": "PAROTID LUMP + FACIAL WEAKNESS = CANCER until disproved. A benign tumour pushes the nerve aside; it doesn't paralyse it. BELL'S PALSY: within 72 hours, no lump, better within 3 weeks to 3 months. ALWAYS feel both parotids, look into ear and mouth before writing 'Bell's palsy'.",
     "options": [
      {
       "t": "Cancer of the parotid until proven otherwise, so the steroid tablets only cost time",
       "ok": true,
       "why": "Slow onset, a lump, pain, a node: four signs at once.",
       "ref": "Salivary gland tumours chapter, scenarios, pearls; Bell's timing STANDARD"
      },
      {
       "t": "Bell's palsy: continue prednisolone and review in three months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Then the tumour has grown for three more months."
      },
      {
       "t": "A stroke: CT of the head today",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "In a stroke the forehead still moves."
      },
      {
       "t": "Infected gland: amoxicillin for ten days",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "No fever, no pus, and nobody's face droops for that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The report",
     "q": "The needle report says 'benign'. The registrar is relieved. What do you say?",
     "sec": "invest",
     "teach": "FINE NEEDLE of the parotid: finds 83–92% of cancers, and benign mix-ups are rare (specificity 93–100%). So about 1 cancer in 8 is called 'benign'. CARCINOMA in an old pleomorphic adenoma is EASILY MISSED. Clinical picture ≠ report: core biopsy. NO open biopsy: it spreads cells and cuts nerves.",
     "options": [
      {
       "t": "'The report doesn't fit the patient. We take a core biopsy from the growing edge and from the node.'",
       "ok": true,
       "why": "The droop weighs more than the slide.",
       "ref": "Salivary gland tumours chapter, subtitle, invest, pearls"
      },
      {
       "t": "'Good. We'll check again in a year.'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "About one cancer in eight is missed by the needle. This man has every warning sign."
      },
      {
       "t": "'Then we cut into it here and take a piece.'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Open biopsy spreads the tumour and endangers the nerve."
      },
      {
       "t": "'Then it's Bell's palsy beside a benign lump.'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Two rare coincidences instead of one clear reason."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The eye",
     "q": "The operation is in ten days. His eye doesn't close and is already red. What can't wait?",
     "sec": "complications",
     "teach": "EYE THAT DOESN'T CLOSE: artificial tears by day every 1–2 hours, ointment at night, tape or moisture shield, glasses against wind; red, painful or cloudy: eye doctor TODAY. The cornea can ulcerate within days. Doses STANDARD.",
     "options": [
      {
       "t": "Artificial tears by day, ointment and a taped lid at night, and an eye doctor today because it is red",
       "ok": true,
       "why": "A lost cornea can't be operated back on with the tumour.",
       "ref": "Facial palsy eye care STANDARD; complications of nerve injury in the chapter"
      },
      {
       "t": "Nothing: the nerve will recover after surgery",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The nerve may have to be removed. The eye dries out tonight."
      },
      {
       "t": "An eye patch with gauze straight on the open eye",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Gauze rubs on the open cornea."
      },
      {
       "t": "Steroid eye drops from the cupboard",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In an open, dry eye they invite ulcers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "multi": true,
     "q": "The cancer board meets. What belongs in the plan? Select all that apply.",
     "sec": "manage",
     "teach": "CANCER: whole tumour out with a clear edge; the nerve is KEPT if it works and is free, but sacrificed and rebuilt if the tumour grows in it; NECK surgery if nodes are involved; RADIOTHERAPY for high grade, nerve growth, close edge or nodes. BENIGN pleomorphic adenoma: parotidectomy around the capsule, never shell it out.",
     "options": [
      {
       "t": "Parotid surgery with a clear edge, and a frank talk about the nerve beforehand",
       "ok": true,
       "why": "He must know before the operation that the face may stay weak.",
       "ref": "Salivary gland tumours chapter, manage, subtitle"
      },
      {
       "t": "Clearing the neck nodes on that side",
       "ok": true,
       "why": "One node is already proven by core biopsy.",
       "ref": "Salivary gland tumours chapter, subtitle and flowchart"
      },
      {
       "t": "Radiotherapy afterwards",
       "ok": true,
       "why": "High risk: nerve, node and size.",
       "ref": "Salivary gland tumours chapter, drugs and flowchart"
      },
      {
       "t": "Shell out the lump through a small cut under local anaesthetic",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It leaves tumour behind even when it's benign, and tumour cells in the wound."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "q": "The same morning: an 85-year-old smoker, frail, with soft lumps on both sides for years, needle result Warthin tumour. What do you advise?",
     "sec": "populations",
     "teach": "WARTHIN: older SMOKERS, soft, may be on BOTH sides, almost never malignant: OBSERVE in the frail. PLEOMORPHIC ADENOMA in a healthy person: remove it, because it can turn malignant after years, as in the first patient. CHILD with a firm parotid lump: cancer more often than in adults (haemangioma is common in babies).",
     "options": [
      {
       "t": "Leave them alone, check from time to time, and help him to stop smoking",
       "ok": true,
       "why": "The operation is the bigger danger for him.",
       "ref": "Salivary gland tumours chapter, populations and scenarios"
      },
      {
       "t": "Remove both parotids soon",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Two nerves at risk for a harmless finding."
      },
      {
       "t": "Radiotherapy on both sides",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For a benign tumour, a lifetime dry mouth."
      },
      {
       "t": "Steroid tablets until the lumps are gone",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "They don't shrink it, and they harm an 85-year-old."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Feel the parotid before you say Bell's.</b></li><li>A parotid lump with facial weakness is cancer until disproved.</li><li>Ultrasound and needle first, but a benign report that doesn't fit needs a core biopsy. No open biopsy.</li><li>Protect the eye that doesn't close from the first day.</li><li>Benign tumours come out with their capsule, never shelled out. A Warthin tumour in a frail person can stay.</li></ul>"
  });

  add({
   "id": "twice-the-size-since-losar-43f",
   "chapter": "phyllodes-tumour",
   "chapterTitle": "Phyllodes tumour of the breast",
   "title": "Twice the size since Losar",
   "teaser": "At Losar the lump was a walnut. Now it is an orange. The needle test says 'fibroadenoma, harmless'. She is 43, it doesn't hurt, and the skin over it has begun to shine.",
   "specialty": "Breast surgery",
   "hue": 318,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Too Fast for Harmless",
   "diagnosis": "Borderline phyllodes tumour of the breast",
   "patient": "Woman, 43 years, 58 kg",
   "setting": "Breast clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "122/78",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "This tumour looks harmless in the hand and under a thin needle. Shelled out like a fibroadenoma, it often returns. Removed once with a healthy margin, it is mostly cured."
   },
   "objectives": [
    {
     "t": "Let the speed of growth overrule a harmless report",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask for a core, not a fine needle",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Cut wide in the breast and leave the armpit alone",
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
   "intro": "<p><b>Lump in the right breast, doubled in three months.</b> Painless, no discharge. <b>Needle sample last month: fibroadenoma.</b> Her sister had breast cancer at 60.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, speed, size then and now; pain, discharge, skin, injury, fever; pregnant, breastfeeding, periods; earlier lumps, operations; family: breast, ovary, sarcoma, cancers when young; cough, breathlessness, weight",
       "a": "<b>From 3 to 7 cm in three months; no fever; not pregnant; sister breast cancer at 60; no sarcoma or early cancer in the family; no cough.</b>",
       "k": "key",
       "min": 1,
       "why": "Fibroadenomas at 43 don't usually double in one season.",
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
       "t": "Sitting and lying, both breasts, armpits, collarbones: size with a ruler, edge, movable?, skin (shine, veins, ulcer, dimple), nipple; nodes; chest",
       "a": "<b>Smooth, bumpy, movable lump of 7 cm; skin tight and shining with large veins, not dimpled; nipple normal; armpits free.</b>",
       "k": "key",
       "min": 1,
       "why": "Movable and painless comforts wrongly. The tape measure tells the truth.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of both breasts and armpits",
       "tier": 2,
       "tat": 30,
       "a": "<b>Lobed solid lump 71 mm with narrow fluid clefts; nodes normal.</b>",
       "k": "key",
       "why": "Clefts filled with fluid are a hint, not a proof.",
       "sec": "invest"
      },
      {
       "t": "Mammogram of both sides",
       "tier": 2,
       "tat": 60,
       "a": "<b>Large dense lobed mass, no chalk specks; left side normal.</b>",
       "k": "key",
       "why": "At 43 the other breast must be checked too.",
       "sec": "invest"
      },
      {
       "t": "Core biopsy, several pieces",
       "tier": 2,
       "tat": 4320,
       "a": "<b>Fibrous and gland tissue with leaf-like fronds, crowded cells, 7 mitoses per 10 fields: phyllodes, borderline.</b>",
       "k": "key",
       "why": "A core finds it in 63%, a fine needle in 40%.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Not needed at present.</b>",
       "k": "key",
       "why": "For malignant ones: they spread by blood to the lungs.",
       "sec": "invest"
      },
      {
       "t": "Repeat the fine needle",
       "tier": 1,
       "tat": 2880,
       "a": "<b>'Fibroadenoma' again.</b>",
       "k": "key",
       "why": "The same test, the same mistake.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The speed",
     "q": "The report says fibroadenoma. The lump has doubled in three months. What counts?",
     "sec": "glance",
     "teach": "LUMP > 3 cm or GROWING FAST, even with a harmless report: CORE BIOPSY. TRIPLE TEST: hand + picture + tissue must AGREE; if one is out of line, go on. FIBROADENOMA: 15–35 years, up to 2–3 cm, slow. PHYLLODES: mostly 40–50, fast, large.",
     "options": [
      {
       "t": "The speed: she needs a core biopsy before anyone plans an operation",
       "ok": true,
       "why": "A fine needle misses more than half of these.",
       "ref": "Phyllodes chapter, glance, subtitle, pearls"
      },
      {
       "t": "The report: check again in six months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "At this speed that would be a grapefruit."
      },
      {
       "t": "Remove it tomorrow like a fibroadenoma, close to the capsule",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then tumour stays behind, and a second operation follows."
      },
      {
       "t": "Remove the whole breast tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without tissue nobody may decide this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The operation",
     "q": "Borderline phyllodes, 7 cm, breast large enough. What do you plan?",
     "sec": "manage",
     "teach": "WIDE EXCISION with a HEALTHY MARGIN, ideally ≥ 1 cm (how wide is debated). If that isn't possible: mastectomy. ARMPIT: leave it, nodes are rarely involved. Mark the specimen's sides for the pathologist. BENIGN type with a positive edge: cut again or watch closely.",
     "options": [
      {
       "t": "Wide removal with about 1 cm of healthy tissue all round, breast kept, armpit left alone",
       "ok": true,
       "why": "A clear margin is the best protection against its return.",
       "ref": "Phyllodes chapter, glance, manage, pearls"
      },
      {
       "t": "Shell it out along the capsule through a small cut",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The capsule is made of tumour. It comes back."
      },
      {
       "t": "The same, with removal of all armpit nodes",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A swollen arm for life, without any benefit."
      },
      {
       "t": "Chemotherapy first, to shrink it",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "There is no routine chemotherapy for this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The edge",
     "q": "Pathology: borderline, all removed, but at one place the margin is only 1 mm. What now?",
     "sec": "conflicts",
     "teach": "RETURN after wide excision: benign ~8%, borderline or malignant 21–36%. RADIOTHERAPY: for borderline or malignant with a CLOSE margin; NOT for benign. Margin positive or very close: first ask whether cutting again is possible. Decide in the tumour board.",
     "options": [
      {
       "t": "Discuss cutting again at that side, and radiotherapy, in the tumour board",
       "ok": true,
       "why": "Borderline and close: every third to fifth comes back.",
       "ref": "Phyllodes chapter, subtitle, conflicts, glance (recurrence 21–36%)"
      },
      {
       "t": "Nothing: 'all removed' is all removed",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "One millimetre is not much with this kind."
      },
      {
       "t": "Tamoxifen for five years",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "These tumours don't depend on hormones in a way that helps."
      },
      {
       "t": "Six cycles of breast cancer chemotherapy",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It's not a gland cancer. It does nothing here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True or false",
     "multi": true,
     "q": "The students ask how it differs from ordinary breast cancer. What is right? Select all that apply.",
     "sec": "patho",
     "teach": "PHYLLODES comes from the SUPPORTING TISSUE: it spreads by BLOOD to the LUNGS, not through nodes. Hence CT of the chest if malignant, no armpit surgery, no hormones, no HER2 drugs. If it has spread: treated like a SARCOMA.",
     "options": [
      {
       "t": "If it spreads, it goes by blood, mostly to the lungs",
       "ok": true,
       "why": "So the chest is scanned in the malignant type.",
       "ref": "Phyllodes chapter, subtitle, qbank"
      },
      {
       "t": "The armpit nodes are rarely involved",
       "ok": true,
       "why": "So they stay, and her arm stays free of swelling.",
       "ref": "Phyllodes chapter, subtitle, pearls"
      },
      {
       "t": "Malignant ones that have spread are treated like a sarcoma",
       "ok": true,
       "why": "They come from supporting tissue.",
       "ref": "Phyllodes chapter, drugs"
      },
      {
       "t": "Every one of them is malignant",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Benign, borderline and malignant exist. Many are benign."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "She heals well. How do you follow her, and what do you tell her?",
     "sec": "followup",
     "teach": "FOLLOW-UP: examination + ultrasound or mammogram every 6 MONTHS for 2 YEARS, then yearly. Most returns come within the first 2 years, in the SAME breast. NEW lump: core biopsy, not a needle. Usual breast cancer screening continues on both sides.",
     "options": [
      {
       "t": "Every six months for two years with hand and picture, and at once if she feels something new",
       "ok": true,
       "why": "If it comes back, it's usually in the same place and early.",
       "ref": "Phyllodes chapter, followup; yearly afterwards STANDARD"
      },
      {
       "t": "No more checks: it wasn't cancer",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Up to one in three comes back."
      },
      {
       "t": "CT of the whole body every three months",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Much radiation, little benefit in the borderline type."
      },
      {
       "t": "Remove the other breast as a precaution",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It isn't at risk from this."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Too fast for harmless.</b></li><li>A breast lump over 3 cm, or one that grows fast, needs a core biopsy, whatever the fine needle says.</li><li>Wide removal with about 1 cm of healthy tissue. Leave the armpit.</li><li>Radiotherapy only for borderline or malignant types with a close margin.</li><li>Check every six months for two years. Malignant ones go to the lungs.</li></ul>"
  });

  add({
   "id": "the-boy-who-drops-his-spoon-11m",
   "chapter": "sspe",
   "chapterTitle": "Subacute sclerosing panencephalitis (SSPE)",
   "title": "The boy who drops his spoon",
   "teaser": "He was third in his class. Now he forgets his own homework, and the teacher writes 'lazy'. At dinner his head nods, and the spoon falls. A few seconds later it happens again. And again.",
   "specialty": "Child neurology",
   "hue": 262,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counted Between the Jerks",
   "diagnosis": "Subacute sclerosing panencephalitis, years after measles",
   "patient": "Boy, 11 years, 31 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "86",
    "BP": "104/66",
    "SpO2": "98%",
    "RR": "18"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "A virus from his first year has been at work in his brain for ten years. Nobody can cure it today. A clear diagnosis spares him useless treatments, and vaccination spares other children."
   },
   "objectives": [
    {
     "t": "Ask for measles when a child loses skills and jerks",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it with EEG and spinal fluid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Speak honestly, and protect the next child",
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
   "intro": "<p><b>School marks falling for six months.</b> <b>Sudden nods and dropped things for five weeks, always at the same interval.</b> Moody and forgetful. <b>Born abroad, no vaccination card.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "School: marks, writing, when it began; behaviour; jerks: when, how often, awake or asleep, falls; fits; sight; walking, speech; fever; MEASLES: age, how ill; vaccines with dates; family: similar illness, Wilson, epilepsy; school stress, bullying; medicines, glue",
       "a": "<b>Measles with pneumonia at 10 months in another country; no vaccine; jerks about every 8 seconds when awake; bumps into door frames; no illness in the family.</b>",
       "k": "key",
       "min": 1,
       "why": "Nobody told you about the measles. You asked.",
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
       "t": "Watch for a full minute, clock in hand: interval between the jerks; writing, drawing a clock, counting backwards; eyes: field, back of the eye; strength, tone, reflexes, walk; liver, eye ring (Wilson); skin",
       "a": "<b>Nod with a drop of both arms every 7 to 9 seconds, he stays awake; writing shaky; pale scar near the centre of the left retina; reflexes brisk; no eye ring, liver normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Jerks by the clock are the hallmark. The retina gives it away early.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "EEG, with video, awake and asleep",
       "tier": 3,
       "tat": 120,
       "a": "<b>Large slow wave groups every 8 seconds, each at the same time as a jerk.</b>",
       "k": "key",
       "why": "Regular complexes in step with the jerks: hardly anything else does that.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture after imaging: cells, protein, measles antibodies with a serum sample",
       "tier": 2,
       "tat": 4320,
       "a": "<b>4 cells, protein normal; measles IgG very high, antibody index raised.</b>",
       "k": "key",
       "why": "The antibodies are made INSIDE the brain.",
       "sec": "invest"
      },
      {
       "t": "MRI of the brain",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Bright patches in the white matter at the back.</b>",
       "k": "key",
       "why": "Early on it can be normal.",
       "sec": "invest"
      },
      {
       "t": "Copper protein (ceruloplasmin), glucose, ammonia, thyroid",
       "tier": 2,
       "tat": 2880,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Wilson disease can be TREATED: always exclude it.",
       "sec": "invest"
      },
      {
       "t": "Whole genome test before anything else",
       "tier": 3,
       "tat": 43200,
       "a": "<b>Months of waiting, not needed.</b>",
       "k": "key",
       "why": "EEG and spinal fluid already answer the question.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not lazy",
     "q": "Falling marks, changed mood, jerks at a fixed interval. The school asks for a psychologist. What do you do?",
     "sec": "presentation",
     "teach": "A child who LOSES SKILLS he already had is ILL until proven otherwise. + JERKS: SSPE, juvenile myoclonic epilepsy (well otherwise, mornings), Wilson, autoimmune brain inflammation, lysosomal disease. ASK: measles, especially before the age of 2. Then EEG.",
     "options": [
      {
       "t": "Admit him for an EEG and a spinal tap with measles antibodies",
       "ok": true,
       "why": "Loss of skills plus jerks is a brain illness, not a school problem.",
       "ref": "SSPE chapter, glance, scenarios, pearls"
      },
      {
       "t": "Psychologist and a review next term",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "He'd lose half a year, and the family its peace."
      },
      {
       "t": "Methylphenidate for his poor attention",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He isn't inattentive. His brain is inflamed."
      },
      {
       "t": "Punishment at home, until the marks rise",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He'd be punished for an illness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The proof",
     "q": "EEG: wave groups every 8 seconds. Spinal fluid: measles antibodies very high. What does that mean?",
     "sec": "invest",
     "teach": "SSPE is proven by: slowly losing skills + PERIODIC EEG complexes + MEASLES ANTIBODIES made in the spinal fluid (index). Cells and protein are often nearly normal. The changed virus sits in nerve cells and passes from cell to cell. He is NOT infectious to others through it.",
     "options": [
      {
       "t": "The measles virus of his first year has stayed in the brain: SSPE is proven",
       "ok": true,
       "why": "Picture, EEG and antibody fit together.",
       "ref": "SSPE chapter, glance, patho, qbank"
      },
      {
       "t": "He has fresh measles: isolate him",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No fever, no rash, and the first illness was ten years ago."
      },
      {
       "t": "He has been vaccinated too often",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He was never vaccinated. The vaccine doesn't do this."
      },
      {
       "t": "It's epilepsy only: valproate, and he will be healthy",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The tablet eases the jerks. The illness goes on."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The talk",
     "q": "The parents ask, 'Will he get well?' What do you say?",
     "sec": "manage",
     "teach": "HONEST AND KIND: no cure at present; usually death within 1–3 YEARS, a few live longer. Say it sitting down, with time, both parents, an interpreter if needed. THEN what we CAN do: calm jerks, prevent pain, feed safely, be there. ISOPRINOSINE: a specialist's trial, benefit uncertain.",
     "options": [
      {
       "t": "'We can't cure it today. But we can do much against the jerks, for eating, sleep and pain, and we stay with you.'",
       "ok": true,
       "why": "Truth with a plan can be carried. A lie falls apart in weeks.",
       "ref": "SSPE chapter, glance, manage, complications (1–3 years)"
      },
      {
       "t": "'Don't worry, that will grow out.'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They'd notice next month, and trust nobody any more."
      },
      {
       "t": "'There is nothing more to do. Take him home.'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "There's a great deal to do, right up to the last day."
      },
      {
       "t": "Tell only the uncle outside the door, not the parents",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The parents decide for him. They need to know it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The help",
     "multi": true,
     "q": "Which measures help him now? Select all that apply. He weighs 31 kg.",
     "sec": "drugs",
     "teach": "JERKS: levetiracetam from 10 mg/kg twice daily (31 × 10 = 310, so about 300 mg twice daily), slowly up; valproate is an alternative (not with liver disease; avoid in girls who can become pregnant); clobazam. Doses STANDARD. EATING: swallowing test, soft food, early talk about a tube. STIFFNESS: physiotherapy, baclofen. PALLIATIVE team from the first day.",
     "options": [
      {
       "t": "Levetiracetam 300 mg twice daily, slowly increased",
       "ok": true,
       "why": "About 10 mg/kg × 31 kg = 310 mg per dose to start.",
       "ref": "SSPE chapter, drugs; dose STANDARD"
      },
      {
       "t": "Test his swallowing, and plan safe feeding",
       "ok": true,
       "why": "Food in the lungs is a common cause of death.",
       "ref": "SSPE chapter, complications (aspiration)"
      },
      {
       "t": "Bring in the palliative team and support for the family now",
       "ok": true,
       "why": "It isn't only for the last week.",
       "ref": "SSPE chapter, manage, scenarios, followup"
      },
      {
       "t": "High-dose steroids for three months",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They don't stop it, and they weaken him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "q": "The father says, 'It was the vaccine.' He has a baby daughter of nine months. What do you answer?",
     "sec": "scenarios",
     "teach": "SSPE comes from the WILD virus. The VACCINE PREVENTS it. Greatest risk: measles before the age of 2, so babies depend on everyone around them being vaccinated. Bhutan: measles vaccine at 9 and 24 months. REPORT the case: it's a signal for the measles programme.",
     "options": [
      {
       "t": "'He never had the vaccine. It was the measles. Your daughter gets her first dose today, and so she's protected.'",
       "ok": true,
       "why": "Two doses prevent both: measles now, and this in ten years.",
       "ref": "SSPE chapter, glance, scenarios, pearls; schedule STANDARD (Bhutan)"
      },
      {
       "t": "'Perhaps. Let's leave the daughter without it.'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Then she'd run the same risk as her brother."
      },
      {
       "t": "'Wait until she's five, then she's stronger.'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The danger is greatest in the first two years."
      },
      {
       "t": "'She needs isoprinosine as a precaution.'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No tablet replaces the vaccine."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Ten years after the measles.</b></li><li>A child who loses skills and jerks at fixed intervals needs an EEG and measles antibodies in the spinal fluid.</li><li>The greatest risk is measles before the age of two. Exclude Wilson disease, because it can be treated.</li><li>There is no cure. Calm the jerks, make eating safe, and be honest.</li><li>The vaccine prevents this illness. Vaccinate the little sister today.</li></ul>"
  });
})();
