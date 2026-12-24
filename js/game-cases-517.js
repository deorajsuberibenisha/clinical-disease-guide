/* Clinical Quest cases, set 517 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: look, ask, then name it.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "three-travellers-one-stamp-30m",
   "chapter": "yellow-fever",
   "chapterTitle": "Yellow Fever — Vaccine Certificates and Travellers",
   "title": "Three travellers, one stamp",
   "teaser": "Three people stand in your clinic. A soldier flies to Africa in five days. His colleague takes methotrexate. The third came back last week, and has fever and yellow eyes. One of them must not have the vaccine, and one must not wait.",
   "specialty": "Travel medicine / Public health",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Ten-Day Rule",
   "diagnosis": "Yellow fever: vaccine, exemption and a suspected case",
   "patient": "Man, 30 years, 70 kg, and two companions",
   "setting": "Regional hospital travel clinic",
   "vitals": {
    "Soldier": "healthy",
    "Colleague": "on methotrexate",
    "Returned man": "39.3 °C, yellow"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The vaccine is alive. In the wrong body it can kill. And a fever from Africa is malaria until it is excluded."
   },
   "objectives": [
    {
     "t": "Know the calendar of the vaccine",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise who must not have it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Examine the returned man for the most urgent illness first",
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
   "intro": "<p>All of them <b>go to, or come from, a peace mission in a country with yellow fever</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "All: country, dates, vaccines with book, egg allergy, thymus illness, medicines, HIV, pregnancy, breastfeeding, infants. Returned man: malaria tablets, bites, bleeding, urine, contacts",
       "a": "<b>Soldier: departure in 5 days, healthy, eats eggs. Colleague: methotrexate 15 mg weekly for joints. Returned man: no malaria tablets for two weeks, never vaccinated, bites every evening, urine dark.</b>",
       "k": "key",
       "min": 1,
       "why": "Three stories, three different answers.",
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
       "t": "Returned man: awareness, neck, gums, skin, eyes, liver, spleen, urine, pulse and pressure",
       "a": "<b>Awake; eyes yellow; gums bleed a little; liver sore; pulse only 72 at 39.3 °C.</b>",
       "k": "key",
       "min": 1,
       "why": "A slow pulse with a high fever can occur in yellow fever, typhoid and others.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Returned man: malaria quick test AND smear, at once",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative, repeated after 12 and 24 hours: negative.</b>",
       "k": "key",
       "why": "The first test for every fever from Africa.",
       "sec": "invest"
      },
      {
       "t": "Blood count, liver, creatinine, clotting",
       "tier": 1,
       "tat": 15,
       "a": "<b>Platelets 68,000; AST 4,200, higher than ALT; creatinine 2.1; INR 1.9.</b>",
       "k": "key",
       "why": "Liver and kidney together: yellow fever, leptospirosis, severe malaria.",
       "sec": "invest"
      },
      {
       "t": "PCR and antibodies through the national laboratory",
       "tier": 1,
       "tat": 15,
       "a": "<b>Yellow fever PCR positive.</b>",
       "k": "key",
       "why": "Tell the laboratory and the RCDC beforehand.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The soldier",
     "q": "He is healthy and flies in FIVE days. What do you tell him about the vaccine?",
     "sec": "glance",
     "teach": "One dose 0.5 mL under the skin; protects and is valid from day 10, then FOR LIFE. Given today: he is allowed in from day 10. Move the flight, or else entry can be refused.",
     "options": [
      {
       "t": "Vaccinate today, and move the flight: the certificate is valid only from the tenth day",
       "ok": true,
       "why": "Neither body nor border guard can be hurried.",
       "ref": "Yellow fever chapter, glance, manage and pearls"
      },
      {
       "t": "Vaccinate today, he may fly in five days",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He could be turned back, and he is not yet protected."
      },
      {
       "t": "Write last month's date into the book",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is forgery, and he would travel unprotected."
      },
      {
       "t": "Two doses today, so that it works faster",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A second dose does not make it faster."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The colleague",
     "q": "He takes methotrexate each week. May he be vaccinated?",
     "sec": "pearls",
     "teach": "LIVE vaccine: NO in weak defence (methotrexate, steroid high dose, chemo, HIV with low CD4), under 6 months, thymus illness, severe egg allergy. Exemption letter with stamp + repellent, net, long sleeves; better not to go.",
     "options": [
      {
       "t": "No: it is a live vaccine. Exemption letter, strict protection against bites, and better another posting",
       "ok": true,
       "why": "The weakened virus could spread freely in him.",
       "ref": "Yellow fever chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, in half a dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Even half a dose is a living virus."
      },
      {
       "t": "Yes, and stop methotrexate for two days",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His defence needs months, not days."
      },
      {
       "t": "Yes, together with prednisolone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It weakens the defence even more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The returned man",
     "q": "Fever, yellow, ten days after returning. What is your very first test?",
     "sec": "ddx",
     "teach": "Malaria: test + smear NOW, repeat × 3. Even with a 'clear' yellow fever. Then: blood, liver, kidney, cultures; leptospirosis: ceftriaxone.",
     "options": [
      {
       "t": "Malaria, at once: it is curable, and can kill today",
       "ok": true,
       "why": "Only what is excluded may be forgotten.",
       "ref": "Yellow fever chapter, ddx and invest"
      },
      {
       "t": "Hepatitis B, result in a week",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In a week malaria may have killed him."
      },
      {
       "t": "The yellow fever test, and then wait two days",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Two days are too long for malaria."
      },
      {
       "t": "None: it is jaundice, give him rest",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He has 39.3 °C, and was in Africa."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat him",
     "multi": true,
     "q": "Yellow fever is confirmed. What helps him, and those around him? Select all.",
     "sec": "manage",
     "teach": "No drug against the virus. ICU: fluid, glucose, plasma/platelets at bleeding, dialysis, omeprazole. NET over the bed: mosquitoes here can carry it on. Notify at once.",
     "options": [
      {
       "t": "Careful fluid, sugar checks and blood products, in intensive care",
       "ok": true,
       "why": "Good support is the whole treatment.",
       "ref": "Yellow fever chapter, manage; details STANDARD"
      },
      {
       "t": "Protect him from mosquitoes with a net and screens",
       "ok": true,
       "why": "A mosquito that bites him now can carry it on.",
       "ref": "Yellow fever chapter, manage"
      },
      {
       "t": "Report it the same day",
       "ok": true,
       "why": "A single case can call for vaccinating a district.",
       "ref": "Yellow fever chapter, invest and manage"
      },
      {
       "t": "Aspirin or diclofenac for the fever",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Both drugs would make him bleed."
      },
      {
       "t": "The vaccine now, afterwards",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is too late, the virus is already in him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "An old book",
     "q": "A monk shows a vaccination from 2010. 'Expired after ten years!' says the clerk. What do you say?",
     "sec": "scenarios",
     "teach": "Since 2016: valid for LIFE, also old books. Lost book: copy from the vaccination centre. New dose only in special cases (e.g. was pregnant/HIV then).",
     "options": [
      {
       "t": "It is valid for life, a second dose is not needed",
       "ok": true,
       "why": "The rule was changed: one dose lasts for life.",
       "ref": "Yellow fever chapter, glance, scenarios and pearls"
      },
      {
       "t": "Vaccinate him again every ten years",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is an old rule, without gain."
      },
      {
       "t": "He may never travel",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Nothing speaks against it."
      },
      {
       "t": "Correct the date with a pen",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A changed book is worth nothing any more."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Yellow fever vaccine: one dose, valid from day 10, for life.</b></li><li>Live vaccine: not with weak defence, not under 6 months.</li><li>Fever from Africa: malaria first.</li><li>Suspected case: net, report, no aspirin.</li></ul>"
  });

  add({
   "id": "lumps-behind-one-ear-23f",
   "chapter": "kikuchi-fujimoto-disease",
   "chapterTitle": "Kikuchi–Fujimoto disease (histiocytic necrotising lymphadenitis)",
   "title": "Three labels in three weeks",
   "teaser": "A 23-year-old student has sore lumps on one side of her neck, and fever. First they say TB, then lymphoma. TB drugs are already on the table, chemotherapy is being discussed. The right piece of tissue will free her from both.",
   "specialty": "Infectious disease / Haematology",
   "hue": 88,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Whole Node, Please",
   "diagnosis": "Kikuchi–Fujimoto disease",
   "patient": "Woman, 23 years, 50 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "38.6 °C",
    "Pulse": "98",
    "BP": "106/66",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A wrong label would cost her six months of tablets, or her hair and perhaps her fertility."
   },
   "objectives": [
    {
     "t": "Demand tissue",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Send it to two places",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat lightly, and watch for a companion",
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
   "intro": "<p>For three weeks <b>fever in the evenings and sore lumps on the left behind the neck muscle</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Lumps: since when, painful, both sides?; fever, sweat, weight; cough, TB contact; cats, raw meat, tick bites; throat; rash, sun, joints, hair, mouth sores; medicines (phenytoin); partner, HIV; dental pain",
       "a": "<b>Three weeks, sore, only left; two kilos; no cough, no contact; no cat; slight joint pain, no sun rash; no medicines.</b>",
       "k": "key",
       "min": 1,
       "why": "Sore and quick: speaks somewhat against lymphoma and TB, but proves nothing.",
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
       "t": "All node regions, size, soft/hard, moving; scalp, teeth, throat, ears; spleen, liver; skin, joints",
       "a": "<b>Five nodes of 1–2.5 cm at the back of the left neck, sore, movable, not stuck together, no pus; nothing in armpit or groin; spleen not felt.</b>",
       "k": "key",
       "min": 1,
       "why": "TB nodes often stick together, and become soft.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, LDH, ESR",
       "tier": 1,
       "tat": 10,
       "a": "<b>White cells 2.7; LDH raised; ESR 52; Hb 11.9; platelets normal.</b>",
       "k": "key",
       "why": "Few white cells fit, and make people think of lymphoma.",
       "sec": "invest"
      },
      {
       "t": "HIV, EBV, toxoplasma, chest X-ray, TB skin test",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative, clear; EBV long past.</b>",
       "k": "key",
       "why": "The common causes of nodes come first.",
       "sec": "invest"
      },
      {
       "t": "Fine needle",
       "tier": 2,
       "tat": 15,
       "a": "<b>'Suspicious for lymphoma.'</b>",
       "k": "key",
       "why": "A few cells without their order mislead here.",
       "sec": "invest"
      },
      {
       "t": "WHOLE NODE taken out: half to pathology, half fresh for Xpert and culture",
       "tier": 1,
       "tat": 40,
       "a": "<b>Dying patches with crescent-shaped eaters, no neutrophils; no lymphoma; Xpert and culture negative.</b>",
       "k": "key",
       "why": "It needs an experienced pathologist: tell them the suspicion.",
       "sec": "invest"
      },
      {
       "t": "ANA, dsDNA, complement",
       "tier": 1,
       "tat": 15,
       "a": "<b>ANA 1:160, others normal.</b>",
       "k": "key",
       "why": "It must be watched: lupus can follow.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablets on the table",
     "q": "'We are in Bhutan: neck nodes are TB. Start.' What do you say?",
     "sec": "glance",
     "teach": "TB is by far the most common here: test for it seriously. But: sore, quick, one-sided, few white cells, no contact: tissue BEFORE treatment, if she is not seriously ill.",
     "options": [
      {
       "t": "It is the most likely guess, but take a node first, and send it for TB as well",
       "ok": true,
       "why": "Drugs without proof hide both TB and lymphoma.",
       "ref": "Kikuchi disease chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Yes, start, and look again after six months",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A lymphoma would have had six months."
      },
      {
       "t": "Prednisolone, so that the nodes shrink",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It hides lymphoma, and feeds TB."
      },
      {
       "t": "A strong antibiotic every two weeks",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Two have already been useless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Suspicious for lymphoma",
     "q": "The needle says 'suspicious for lymphoma'. 'Then chemotherapy!' What do you want first?",
     "sec": "scenarios",
     "teach": "Never chemo from a needle. Whole node, second look by an expert, markers. Kikuchi is one of the best-known mimics.",
     "options": [
      {
       "t": "The whole node, looked at by an experienced pathologist",
       "ok": true,
       "why": "Only in the whole one can see the building plan.",
       "ref": "Kikuchi disease chapter, glance, scenarios and pearls"
      },
      {
       "t": "Chemotherapy on Monday",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "For an illness that heals by itself."
      },
      {
       "t": "A second needle in the same place",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "It would show the same few cells."
      },
      {
       "t": "Radiation of the neck",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could give a healthy young woman cancer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In two jars",
     "q": "The surgeon puts the whole node in formalin. What do you call out?",
     "sec": "invest",
     "teach": "Half in formalin (pathology), half FRESH in saline (Xpert, culture). In formalin every germ dies: no culture possible.",
     "options": [
      {
       "t": "'Stop: half of it fresh in saline for the TB test!'",
       "ok": true,
       "why": "Formalin kills what the culture is meant to grow.",
       "ref": "Kikuchi disease chapter, Bhutan note; jars STANDARD"
      },
      {
       "t": "'Well done, all of it'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The TB question would stay open."
      },
      {
       "t": "'Throw half away, it is enough'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Each millimetre is precious."
      },
      {
       "t": "'All in alcohol, please'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It destroys the culture just as much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The name",
     "q": "The answer: Kikuchi disease. No TB, no lymphoma. How do you treat her?",
     "sec": "manage",
     "teach": "Heals by itself in 1–4 months. Naproxen 250–500 mg × 2 or ibuprofen 400 mg × 3 with food, paracetamol. Severe/long: prednisolone 0.5 mg/kg = 25 mg a few weeks. Returning: hydroxychloroquine.",
     "options": [
      {
       "t": "Ibuprofen or naproxen, rest, and the good news that it heals by itself within months",
       "ok": true,
       "why": "The hardest treatment here is holding back.",
       "ref": "Kikuchi disease chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "TB drugs, as a precaution",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Six months of danger to the liver, for nothing."
      },
      {
       "t": "Remove all the nodes in the neck",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nerves would be harmed, without any gain."
      },
      {
       "t": "Prednisolone 60 mg for a year",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is far too much for an illness that passes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The companion",
     "multi": true,
     "q": "'Am I healthy now?' What do you follow? Select all.",
     "sec": "pearls",
     "teach": "Lupus in some, before, with or after: ANA, urine, blood count after 3, 6, 12 months, then yearly. Returns in a few percent. Fever over 2 weeks more + counts fall + ferritin very high = HLH: hospital.",
     "options": [
      {
       "t": "Check for lupus over the next years: joints, skin, urine, blood",
       "ok": true,
       "why": "Kikuchi can be its forerunner.",
       "ref": "Kikuchi disease chapter, glance, scenarios and pearls; intervals STANDARD"
      },
      {
       "t": "If fever stays and all blood cells fall: come at once",
       "ok": true,
       "why": "Rarely the defence runs wild.",
       "ref": "Kikuchi disease chapter, scenarios"
      },
      {
       "t": "If a node grows again: look at it again, with tissue if in doubt",
       "ok": true,
       "why": "A new lump is a new question.",
       "ref": "Kikuchi disease chapter; STANDARD"
      },
      {
       "t": "A CT every month for ten years",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It means much radiation without any gain."
      },
      {
       "t": "Never sit in the sun again, and never have children",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Neither of these bans is justified."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Neck nodes: tissue before treatment. The whole node, half of it fresh.</b></li><li>Sore, one-sided, few white cells, young woman: Kikuchi is possible.</li><li>It heals by itself.</li><li>Watch for lupus for years.</li></ul>"
  });

  add({
   "id": "good-for-the-bones-62f",
   "chapter": "milk-alkali-syndrome",
   "chapterTitle": "Milk-alkali (calcium-alkali) syndrome",
   "title": "'It's good for my bones'",
   "teaser": "A 62-year-old woman is confused, thirsty, and vomiting. Calcium 3.4. 'Cancer!' A bone drug is already hanging on the stand. Nobody has looked in her handbag. Four boxes lie in it, all without a prescription.",
   "specialty": "Endocrinology / Nephrology",
   "hue": 172,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look in the Handbag",
   "diagnosis": "Milk-alkali syndrome from calcium tablets",
   "patient": "Woman, 62 years, 52 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "104/62",
    "Pulse": "106",
    "Temp": "36.7 °C",
    "Glucose": "112 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her kidneys are failing. The hurried bone drug could drop her calcium into the cellar next week."
   },
   "objectives": [
    {
     "t": "Ask about what has no prescription",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read calcium, blood gas and PTH together",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Water first, everything else later",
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
   "intro": "<p>For ten days <b>vomiting, much urine, thirst</b>. Since yesterday <b>she has been mixing up names</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALL tablets, powders, also without prescription: open the bag. Calcium, vitamin D, antacids, water tablets, lithium; milk; weight, bone pain, cough; stones; back pain; family",
       "a": "<b>Calcium carbonate 500 mg six to eight a day 'for the bones', chewing tablets against heartburn (also calcium carbonate), vitamin D drops, hydrochlorothiazide for pressure.</b>",
       "k": "key",
       "min": 1,
       "why": "Four sources that strengthen each other. The water tablet keeps the calcium in.",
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
       "t": "Awareness, dryness, breasts, lungs, nodes, bones, reflexes, belly",
       "a": "<b>Drowsy, very dry; breasts, lungs, nodes, bones without findings.</b>",
       "k": "key",
       "min": 1,
       "why": "Nothing points to cancer. It must still be excluded.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium (corrected), PTH, phosphate",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.4 mmol/L; PTH 4 (low); phosphate normal.</b>",
       "k": "key",
       "why": "PTH low: so not the neck glands. Something from outside, or cancer.",
       "sec": "invest"
      },
      {
       "t": "Bicarbonate/blood gas, creatinine, potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Bicarbonate 36, pH 7.51; creatinine 3.1 (0.9 in spring); potassium 3.0.</b>",
       "k": "key",
       "why": "High calcium + ALKALINE + failing kidneys: this trio is the signature.",
       "sec": "invest"
      },
      {
       "t": "Vitamin D, protein electrophoresis, chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Vitamin D 96 nmol/L (good); no band; clear.</b>",
       "k": "key",
       "why": "Not vitamin D poisoning, not myeloma.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>QT short.</b>",
       "k": "key",
       "why": "High calcium shortens it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bag",
     "q": "Calcium 3.4, PTH low, bicarbonate 36, creatinine 3.1. What do you do before you say 'cancer'?",
     "sec": "glance",
     "teach": "Trio: calcium high + alkaline + kidney injury = calcium carbonate. Ask: antacid, 'bone tablets', vitamin D, thiazide, chalk in betel (lime!).",
     "options": [
      {
       "t": "Have the handbag opened, and count the calcium in all the boxes",
       "ok": true,
       "why": "In cancer the blood is seldom so alkaline.",
       "ref": "Milk-alkali chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Tell the family it is cancer",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It could be a wrong death sentence."
      },
      {
       "t": "Search for the neck gland operation",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "PTH is low: the glands are asleep."
      },
      {
       "t": "Give her sleeping tablets for the confusion",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The cause would go on working."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Water",
     "q": "She is very dry, 104/62, heart healthy. What do you begin with?",
     "sec": "manage",
     "teach": "Stop calcium, vitamin D, thiazide, antacid. 0.9% saline 1 L in 1–2 h, then 150–250 mL/h: 3–4 L/24 h; potassium. Urine over 100 mL/h. Furosemide only after filling up, if overloaded.",
     "options": [
      {
       "t": "Stop all four, and give salt solution generously, with potassium",
       "ok": true,
       "why": "Water and salt let the kidney flush out the calcium.",
       "ref": "Milk-alkali chapter, glance, manage and pearls; rates STANDARD"
      },
      {
       "t": "Furosemide 80 mg first",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Dry kidneys would fail altogether."
      },
      {
       "t": "Bicarbonate, because of the kidneys",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her blood is already too alkaline."
      },
      {
       "t": "Drink milk to calm the stomach",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would be the next load of calcium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hanging bottle",
     "q": "Zoledronate is already on the stand. 'Quickly, calcium is 3.4!' What do you say?",
     "sec": "pearls",
     "teach": "Here calcium falls in 1–3 days with water alone. Bone drug works for weeks: PTH asleep → calcium too LOW (cramps, fits). Also harms the kidney at creatinine 3.1. Only in cancer.",
     "options": [
      {
       "t": "Take it down: water is enough, and the drug could push calcium far too low next week",
       "ok": true,
       "why": "The sleeping glands could not help her then.",
       "ref": "Milk-alkali chapter, glance, scenarios and pearls"
      },
      {
       "t": "Run it in, certain is certain",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "At a creatinine of 3.1 it harms the kidney as well."
      },
      {
       "t": "Double the dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The fall would be twice as deep."
      },
      {
       "t": "Run it in, and give calcium tablets with it",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Both together make no sense."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "Calcium 2.3, creatinine 1.4, she knows everybody's name. On day five her lips tingle, calcium 1.95. What is it?",
     "sec": "scenarios",
     "teach": "Rebound: glands still asleep. ECG, magnesium. Mild: oral calcium in small dose for a few days + check; cramps: calcium gluconate 10 mL slowly.",
     "options": [
      {
       "t": "Her glands are still asleep: a small, short, measured calcium dose, with daily checks",
       "ok": true,
       "why": "The pendulum swings for a few days.",
       "ref": "Milk-alkali chapter, glance and scenarios; doses STANDARD"
      },
      {
       "t": "Never calcium again, whatever happens",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "With 1.95 and falling she could cramp."
      },
      {
       "t": "Eight tablets a day again",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "This is exactly how it all began."
      },
      {
       "t": "Anxiety",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Tingling lips and 1.95 belong together."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And the bones?",
     "multi": true,
     "q": "'But my bones!' What do you advise her? Select all.",
     "sec": "scenarios",
     "teach": "Calcium from food: about 1,000 mg/day; tablet at most 500 mg/day if food lacks. Heartburn: omeprazole short/ranitidine-type, find cause. Pressure: amlodipine instead of thiazide. Bone density. Pharmacies: ask.",
     "options": [
      {
       "t": "Calcium from food, and a tablet only in the amount a doctor has worked out",
       "ok": true,
       "why": "More does not make bones stronger.",
       "ref": "Milk-alkali chapter, scenarios; amounts STANDARD"
      },
      {
       "t": "Another tablet for her pressure than the thiazide, and another for heartburn than chalk",
       "ok": true,
       "why": "So two of the four sources fall away.",
       "ref": "Milk-alkali chapter, glance and manage; choice STANDARD"
      },
      {
       "t": "Measure bone density, and walk and exercise daily",
       "ok": true,
       "why": "So one knows whether a bone drug is needed at all.",
       "ref": "Milk-alkali chapter, scenarios; STANDARD"
      },
      {
       "t": "Vitamin D 60,000 units daily to balance it",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would start the whole thing again."
      },
      {
       "t": "Hide the boxes from her without a word",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She would simply buy new ones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>High calcium, alkaline blood, failing kidneys: ask about calcium tablets and antacids.</b></li><li>Stop them, salt solution generously.</li><li>No hurried bone drug: calcium then falls too low.</li><li>'Natural' and 'without prescription' can also harm.</li></ul>"
  });

  add({
   "id": "the-water-was-white-38m",
   "chapter": "chylous-ascites",
   "chapterTitle": "Chylous ascites",
   "title": "The needle draws milk",
   "teaser": "The belly of a 38-year-old weaver has been swelling for two months. You put in the needle, expecting yellow water. White milk comes. 'Pus!' No. This is fat from his last meal, and it is telling you what is blocked.",
   "specialty": "Gastroenterology / Infectious disease",
   "hue": 60,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "White Is a Clue",
   "diagnosis": "Milky belly fluid from tuberculosis of the belly nodes",
   "patient": "Man, 38 years, 47 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "94",
    "BP": "104/66",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With every litre he loses fat, protein and defence cells. He is starving on a full plate."
   },
   "objectives": [
    {
     "t": "Prove what the milk is",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the block",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Feed him so that the leak dries up",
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
   "intro": "<p>He has <b>lost nine kilos, although his belly is growing</b>. In the evenings <b>he feels feverish and sweats</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Belly: since when, pain; weight, fever, sweat; cough, TB contact; operations, injury; alcohol, liver; nodes; diarrhoea, stool fatty; swollen leg, filaria regions; food; HIV",
       "a": "<b>Two months; no operation, no blow; hardly any alcohol; his uncle had lung TB last year; no thick leg.</b>",
       "k": "key",
       "min": 1,
       "why": "An uncle with TB: this makes the most curable cause likely.",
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
       "t": "Belly, liver signs, nodes everywhere, lungs, legs, testicles, weight and muscles",
       "a": "<b>Tight belly with moving dullness, some doughy lumps; no spider veins; nodes in the neck 1.5 cm; arms very thin.</b>",
       "k": "key",
       "min": 1,
       "why": "No signs of cirrhosis. The neck node is the easiest door.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Fluid: triglycerides, cells, protein, culture, cancer cells, ADA, Xpert",
       "tier": 1,
       "tat": 15,
       "a": "<b>Triglycerides 1,140 mg/dL; 900 cells, mostly lymphocytes; ADA 78; Xpert negative; no cancer cells.</b>",
       "k": "key",
       "why": "Over 200 mg/dL proves chyle. ADA over about 39 points to TB. Xpert often misses TB in belly fluid.",
       "sec": "invest"
      },
      {
       "t": "CT of the belly",
       "tier": 1,
       "tat": 30,
       "a": "<b>Large nodes with a dead middle around the main vessels; thick fat apron.</b>",
       "k": "key",
       "why": "TB nodes are often dark inside, lymphoma mostly even.",
       "sec": "invest"
      },
      {
       "t": "The neck node: pathology AND Xpert",
       "tier": 1,
       "tat": 30,
       "a": "<b>TB found, sensitive to rifampicin; no lymphoma.</b>",
       "k": "key",
       "why": "Instead of a belly operation: a small cut at the neck.",
       "sec": "invest"
      },
      {
       "t": "Albumin, lymphocytes, HIV, liver",
       "tier": 1,
       "tat": 15,
       "a": "<b>Albumin 2.2; lymphocytes 500; HIV negative; liver good.</b>",
       "k": "key",
       "why": "The defence cells run out with the milk.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Milk",
     "q": "White fluid without foul smell. How do you prove what it is?",
     "sec": "glance",
     "teach": "Triglycerides over 200 mg/dL = chyle. Pus: stinks, neutrophils. Let a tube stand: cream rises.",
     "options": [
      {
       "t": "Measure the triglycerides in the fluid",
       "ok": true,
       "why": "This one test is almost always forgotten.",
       "ref": "Chylous ascites chapter, glance, invest and pearls"
      },
      {
       "t": "Pus: open the belly tonight",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The cells are lymphocytes, and it does not smell."
      },
      {
       "t": "He has drunk too much milk",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Milk from the stomach does not run into the belly."
      },
      {
       "t": "Pour it away, and drain again next week",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The clue would go down the drain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where from",
     "q": "Which causes are you looking for?",
     "sec": "presentation",
     "teach": "Blocked/torn lymph vessels: lymphoma + cancers, TB, operation/injury, cirrhosis, filaria, inborn (child). CT + TISSUE.",
     "options": [
      {
       "t": "Tuberculosis, lymphoma and other cancers, earlier operation or injury, cirrhosis, filaria",
       "ok": true,
       "why": "Two of them look the same in the CT, only tissue separates them.",
       "ref": "Chylous ascites chapter, glance, Bhutan note and ddx"
      },
      {
       "t": "Only the liver",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "His liver values and signs are healthy."
      },
      {
       "t": "An allergy to milk",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not fill a belly."
      },
      {
       "t": "None: it is simply there",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A block always has a reason."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Proof",
     "q": "Xpert from the fluid is negative. 'So no TB.' What do you say?",
     "sec": "invest",
     "teach": "In belly fluid Xpert finds only a part. ADA high, lymphocytes, nodes, uncle: get tissue: neck node, camera of the belly.",
     "options": [
      {
       "t": "Not excluded: take the neck node, and send half of it fresh for Xpert",
       "ok": true,
       "why": "In the fluid there are few germs, in the node many.",
       "ref": "Chylous ascites chapter, Bhutan note, scenarios; sensitivity STANDARD"
      },
      {
       "t": "Right, so it is lymphoma: chemotherapy",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Without tissue it could kill him."
      },
      {
       "t": "Right, so nothing",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He has fever and has lost nine kilos."
      },
      {
       "t": "Repeat Xpert from the fluid five times",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It will hardly get better."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Food",
     "q": "He eats fat meat and butter tea 'to gain weight'. The belly fills faster. What should he eat?",
     "sec": "manage",
     "teach": "Ordinary fat goes through the lymph vessels = leak. MCT oil (coconut-based) goes straight to the liver. Little normal fat, much protein 1.5 g/kg = 70 g, vitamins A, D, E, K. If that fails: feeding by vein, octreotide.",
     "options": [
      {
       "t": "Much protein, very little ordinary fat, and MCT oil in its place",
       "ok": true,
       "why": "So the leaking pipe gets a rest.",
       "ref": "Chylous ascites chapter, glance, manage and pearls; amounts STANDARD"
      },
      {
       "t": "Even more butter",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Each spoon runs into his belly."
      },
      {
       "t": "Nothing at all for a month",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He is already starving, it would weaken him more."
      },
      {
       "t": "Only fruit",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He lacks protein above all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "multi": true,
     "q": "TB is proved. What does the plan look like? Select all.",
     "sec": "scenarios",
     "teach": "HRZE 2 months, HR 4 (by weight: 47 kg = 3 tablets fixed dose), pyridoxine. Drain for comfort, albumin if much. Uncle's contacts: screen. No steroid by habit. After 4–8 weeks no better: look for resistance/lymphoma, close the leak.",
     "options": [
      {
       "t": "Four TB drugs for two months, then two for four months",
       "ok": true,
       "why": "If the nodes shrink, the pipe opens again.",
       "ref": "Chylous ascites chapter, drugs; regimen STANDARD"
      },
      {
       "t": "Drain fluid when it presses, and replace protein",
       "ok": true,
       "why": "He breathes and eats better.",
       "ref": "Chylous ascites chapter, glance and manage; STANDARD"
      },
      {
       "t": "Examine his family for TB",
       "ok": true,
       "why": "His uncle was probably the beginning.",
       "ref": "Chylous ascites chapter, Bhutan note; contact check STANDARD"
      },
      {
       "t": "Furosemide in a high dose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It dries him out, and leaves the milk."
      },
      {
       "t": "Operate at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Most leaks close when the cause is treated."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Milky belly fluid: measure triglycerides. Over 200 mg/dL is chyle.</b></li><li>TB and lymphoma look alike: tissue decides.</li><li>Protein yes, ordinary fat no, MCT oil.</li><li>If the cause is treated, the leak closes.</li></ul>"
  });

  add({
   "id": "asthma-that-makes-noise-breathing-in-16f",
   "chapter": "inducible-laryngeal-obstruction",
   "chapterTitle": "Inducible laryngeal obstruction (vocal cord dysfunction)",
   "title": "Asthma that whistles the wrong way",
   "teaser": "A 16-year-old runner has been in the emergency room eleven times this year. Steroid tablets each time. Oxygen: 99%, each time. If you listen closely, she does not whistle breathing out, but in. Nobody has said it aloud.",
   "specialty": "Respiratory / ENT",
   "hue": 182,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "In, Not Out",
   "diagnosis": "Vocal cords closing the wrong way (inducible laryngeal obstruction)",
   "patient": "Girl, 16 years, 51 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "SpO2": "99%",
    "RR": "34",
    "Pulse": "128",
    "BP": "118/72"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It is not deadly. But the wrong treatment has made her heavier, sadder, and afraid."
   },
   "objectives": [
    {
     "t": "Hear in which direction it whistles",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude the dangerous lookalikes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach her a trick that no spray can do",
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
   "intro": "<p>In the <b>final sprint her throat closes suddenly</b>. After ten minutes' rest <b>it is over</b>. Her spray <b>does not help</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When: at the peak or AFTER sport; how quickly it comes and goes; breathing in or out; throat or chest; voice; night, cough; triggers: smell, cold, stress; bee, food; heartburn; asthma tests; steroid courses; mood, pressure",
       "a": "<b>At the peak of effort, gone within minutes; difficulty breathing IN, throat tight, voice hoarse; never at night; perfume sets it off too; heartburn; no food; eleven steroid courses, five kilos more; trainer: 'Pull yourself together.'</b>",
       "k": "key",
       "min": 1,
       "why": "Asthma comes mostly 5–15 minutes AFTER sport, and lasts longer.",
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
       "t": "During the attack: listen at the NECK and at the lungs; skin, lips, tongue, pressure; afterwards: throat, neck lump, heart",
       "a": "<b>High whistling sound breathing in, loudest at the neck; lungs clear; no wheals, no swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "No wheals, normal pressure: not an anaphylaxis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lung function with loop, before and after salbutamol",
       "tier": 1,
       "tat": 15,
       "a": "<b>FEV₁ 104%, no change; the lower half of the loop (breathing in) is flattened.</b>",
       "k": "key",
       "why": "The flat lower half shows: the narrow place is above.",
       "sec": "invest"
      },
      {
       "t": "Camera through the nose DURING an attack (on the bicycle)",
       "tier": 1,
       "tat": 20,
       "a": "<b>The vocal cords close when breathing IN, only a small gap is left.</b>",
       "k": "key",
       "why": "Proof is only possible during the attack.",
       "sec": "invest"
      },
      {
       "t": "Asthma test (methacholine or exhaled NO)",
       "tier": 2,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "About a third have both: so one must test.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In or out",
     "q": "Where must you put the stethoscope, and what do you listen for?",
     "sec": "presentation",
     "teach": "Neck, breathing IN = larynx. Chest, breathing OUT = asthma. SpO₂ 99%, sudden begin and end, spray useless.",
     "options": [
      {
       "t": "On the neck: it whistles breathing IN. The narrow place is the voice box",
       "ok": true,
       "why": "Asthma whistles breathing out, over the lungs.",
       "ref": "Inducible laryngeal obstruction chapter, glance and presentation"
      },
      {
       "t": "Nowhere: she has the label asthma",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The label is the problem."
      },
      {
       "t": "On the belly",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The noise is in the throat."
      },
      {
       "t": "Only the oxygen counts, 99%: go home",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is really frightening, and can be treated."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dangerous",
     "q": "Before you say 'harmless': what must you exclude in a girl with noise on breathing in?",
     "sec": "ddx",
     "teach": "Anaphylaxis (wheals, pressure, bee/food), something swallowed, infection (fever, drooling), swelling, goitre, paralysed cord, heart. Then ILO.",
     "options": [
      {
       "t": "Anaphylaxis, a foreign body, a swelling infection, and a paralysed vocal cord",
       "ok": true,
       "why": "They need adrenaline, tweezers or a surgeon, at once.",
       "ref": "Inducible laryngeal obstruction chapter, ddx; foreign body and infection STANDARD"
      },
      {
       "t": "Nothing: she is young",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The young also choke and have allergies."
      },
      {
       "t": "Pregnancy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not make the throat whistle."
      },
      {
       "t": "Only anaemia",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It does not make this noise."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "She is having an attack now, and is afraid. What do you do?",
     "sec": "manage",
     "teach": "Calm voice, sit forward, shoulders down. SNIFF in quickly through the nose (cords open), out slowly through pursed lips 'fff'. 'It will pass.' No adrenaline/steroid, once danger is excluded.",
     "options": [
      {
       "t": "Calmly breathe with her: sniff briefly through the nose, breathe out long through pursed lips",
       "ok": true,
       "why": "A sniff opens the vocal cords by reflex.",
       "ref": "Inducible laryngeal obstruction chapter, manage; technique STANDARD"
      },
      {
       "t": "Prednisolone course number twelve",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Her lungs are healthy, steroid does nothing here."
      },
      {
       "t": "Salbutamol twenty puffs",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It makes the heart race, and her fear grow."
      },
      {
       "t": "'Pull yourself together'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She cannot do it on purpose, and it makes it worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The label",
     "q": "Proved with the camera. What about the asthma sprays and the steroid?",
     "sec": "pearls",
     "teach": "Lung tests normal × 2: step down asthma drugs in steps with checks. After 11 courses + inhaled high dose: adrenal glands can be asleep: do not stop suddenly after long use, know the signs. Heartburn: omeprazole trial. Nose spray.",
     "options": [
      {
       "t": "Lower them step by step while measuring the lungs, as the tests speak against asthma",
       "ok": true,
       "why": "She has carried the side effects without any gain.",
       "ref": "Inducible laryngeal obstruction chapter, manage, scenarios and pearls; tapering STANDARD"
      },
      {
       "t": "Double all sprays, to be safe",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "More of the wrong stays wrong."
      },
      {
       "t": "Stop everything today, without looking again",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "About a third have real asthma as well."
      },
      {
       "t": "Steroid tablets every day for prevention",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She would get weak bones and a round face."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Running again",
     "multi": true,
     "q": "She wants to run at the national games. What helps her? Select all.",
     "sec": "manage",
     "teach": "Speech therapist 3–6 sessions: throat relaxed, belly breathing, sniff trick BEFORE the peak. Warm up. Treat heartburn, nose. Talk about pressure. If it does not help: inspiratory training, rarely laser. Card for the emergency room.",
     "options": [
      {
       "t": "Practise the breathing technique daily, and use it before the final sprint",
       "ok": true,
       "why": "Most get it under control within weeks.",
       "ref": "Inducible laryngeal obstruction chapter, Bhutan note and manage"
      },
      {
       "t": "Treat heartburn and a blocked nose",
       "ok": true,
       "why": "Both irritate the voice box.",
       "ref": "Inducible laryngeal obstruction chapter, manage"
      },
      {
       "t": "A letter: 'Noise on breathing IN, SpO₂ normal: breathing technique, no steroid'",
       "ok": true,
       "why": "So she is spared course number twelve elsewhere.",
       "ref": "Inducible laryngeal obstruction chapter, scenarios; letter STANDARD"
      },
      {
       "t": "Never run again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She can, and it does her good."
      },
      {
       "t": "Tell her it is only in her head",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The camera has shown it closing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'Asthma' with 99%, useless sprays and a whistle breathing IN: look at the voice box.</b></li><li>First exclude allergy, foreign body, infection.</li><li>Sniff in, breathe out long: a technique, not a drug.</li><li>Lower the wrong drugs step by step.</li></ul>"
  });
})();
