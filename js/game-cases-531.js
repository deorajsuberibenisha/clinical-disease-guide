/* Clinical Quest cases, set 531 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: what others overlooked.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "half-the-newspaper-is-gone-58m",
   "chapter": "ischaemic-optic-neuropathy",
   "chapterTitle": "Ischaemic optic neuropathy (NAION and arteritic AION)",
   "title": "Half the newspaper is gone",
   "teaser": "He wakes up, opens the newspaper, and the lower half is missing. No pain, no redness. By evening there are two questions. One must be answered within the hour. The other lies beside him at night, and has been complaining about his snoring for years.",
   "specialty": "Eye medicine",
   "hue": 206,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Lower Half",
   "diagnosis": "Non-arteritic ischaemic optic neuropathy",
   "patient": "Man, 58 years, 94 kg",
   "setting": "Regional hospital eye clinic",
   "vitals": {
    "BP": "108/62",
    "Pulse": "70",
    "Temp": "36.6 °C",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There is no eye drop that brings this back. But the other eye can still be protected, and one dangerous twin must be excluded today."
   },
   "objectives": [
    {
     "t": "Exclude the dangerous twin first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Say honestly what helps and what does not",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find what happens at night",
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
   "intro": "<p>Diabetes and high blood pressure. <b>Noticed on waking that he sees nothing below the middle with his right eye.</b> He <b>takes his three pressure tablets at bedtime</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Sudden or creeping; pain on moving the eye; both eyes?; TWIN: headache, sore scalp, tired jaw, shoulders, fever, weight, short double vision; night: tablets when, snoring, breathing pauses; new drugs: sildenafil, amiodarone, semaglutide; operation, blood loss lately",
       "a": "<b>Suddenly, painless; no headache, jaw good; snores 'like a yak', stops breathing; took sildenafil that evening.</b>",
       "k": "key",
       "min": 1,
       "why": "On waking: during the night the pressure was lowest.",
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
       "t": "Vision each eye alone; field with the finger; swinging lamp; red colour; back of the eye, BOTH sides; temples, scalp; pressure lying and standing; neck girth",
       "a": "<b>Vision 6/12; lower half missing; right pupil widens when the lamp swings to it; disc swollen with small bleeds; left disc small and crowded, without a cup; temples soft.</b>",
       "k": "key",
       "min": 1,
       "why": "A small crowded disc is the trait he was born with: there is no room for swelling.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ESR, CRP and platelets, today, for everyone over 50",
       "tier": 1,
       "tat": 20,
       "a": "<b>ESR 14; CRP 3; platelets 230,000.</b>",
       "k": "key",
       "why": "All three normal, and no complaints: the dangerous twin is very unlikely.",
       "sec": "invest"
      },
      {
       "t": "Glucose, HbA1c, fats, Hb",
       "tier": 1,
       "tat": 10,
       "a": "<b>HbA1c 8.8%; LDL 148; Hb 14.</b>",
       "k": "key",
       "why": "Risk factors for the vessel and the second eye.",
       "sec": "invest"
      },
      {
       "t": "Pressure over 24 hours",
       "tier": 2,
       "tat": 15,
       "a": "<b>At 3 am 84/46.</b>",
       "k": "key",
       "why": "Three tablets at bedtime meet the natural low.",
       "sec": "invest"
      },
      {
       "t": "Sleep study",
       "tier": 2,
       "tat": 30,
       "a": "<b>38 breathing pauses per hour.</b>",
       "k": "key",
       "why": "It is very common in this disease, and hardly ever asked about.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First question",
     "q": "Sudden loss of vision without pain at 58. What must be answered within the hour?",
     "sec": "glance",
     "teach": "Giant cell arteritis: headache, scalp, JAW, shoulders, ESR/CRP/platelets up, chalk-white disc. Suspicion → methylprednisolone 500–1,000 mg IV ×3 TODAY, biopsy within 2 weeks. The second eye goes blind within days otherwise.",
     "options": [
      {
       "t": "Is it an inflammation of the arteries? Ask about headache and jaw, and take ESR, CRP and platelets at once",
       "ok": true,
       "why": "This twin takes the second eye within days.",
       "ref": "Ischaemic optic neuropathy chapter, glance, invest, manage and pearls"
      },
      {
       "t": "Does he need new glasses?",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Glasses do not bring back half a field."
      },
      {
       "t": "Has he got a cataract?",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It creeps, and dims everything alike."
      },
      {
       "t": "Nothing is urgent, as it doesn't hurt",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The worst things in the eye often do not hurt."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid?",
     "q": "The twin is excluded. He has read that cortisone helps. What do you say?",
     "sec": "manage",
     "teach": "NAION: NO proven treatment: no steroid, injection, operation. Course: about 4 in 10 improve a little within 6 months, seldom worse. With his diabetes, steroid harms. Honest + low-vision help.",
     "options": [
      {
       "t": "'For your form nothing is proven. Cortisone would only drive up your sugar. Some of it often returns by itself'",
       "ok": true,
       "why": "Honesty protects him from harmful attempts.",
       "ref": "Ischaemic optic neuropathy chapter, glance and manage; natural course STANDARD"
      },
      {
       "t": "Prednisolone 60 mg for three months, one never knows",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "One does know: his sugar would run away."
      },
      {
       "t": "Operate to give the nerve air",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In a large study it made some worse."
      },
      {
       "t": "'Nothing can be done', and next, please",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For the other eye a great deal can be done."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At night",
     "q": "What do you change in his evening?",
     "sec": "manage",
     "teach": "Pressure tablets into the MORNING, not at bedtime; no overtreatment at night; sildenafil: stop; amiodarone: talk to cardiology. Breathing pauses: CPAP. Aspirin for vessels: per risk, not for the nerve.",
     "options": [
      {
       "t": "Pressure tablets in the morning, no more sildenafil, and treat the breathing pauses",
       "ok": true,
       "why": "Between two and four the nerve starved.",
       "ref": "Ischaemic optic neuropathy chapter, manage, populations and pearls; low night pressure STANDARD"
      },
      {
       "t": "A fourth pressure tablet at night",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "84/46 is already too low."
      },
      {
       "t": "Stop all pressure tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The daytime pressure would then threaten brain and heart."
      },
      {
       "t": "A sleeping tablet",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It makes the breathing pauses longer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which other one",
     "q": "Woman, 26: loss of vision over three days, PAIN on moving the eye, colours pale. What is it more likely to be?",
     "sec": "ddx",
     "teach": "Optic neuritis: young, painful, hours–days, disc often normal, recovers; MRI (MS, NMO). NAION: > 50, painless, on waking, lower half, disc swollen. Both discs swollen: brain pressure: today CT/MRI.",
     "options": [
      {
       "t": "An inflammation of the optic nerve: MRI, and it mostly recovers",
       "ok": true,
       "why": "Age and pain separate the two.",
       "ref": "Ischaemic optic neuropathy chapter, ddx and scenarios; details STANDARD"
      },
      {
       "t": "The same as with him",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "At 26, with pain, hardly."
      },
      {
       "t": "Migraine",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It is gone after an hour."
      },
      {
       "t": "Hysteria",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The lamp test does not lie."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other eye",
     "multi": true,
     "q": "What protects the left eye and helps him in daily life? Select all.",
     "sec": "manage",
     "teach": "Second eye: ~15% in 5 years. Sugar, fats, no smoke, CPAP, night pressure. At once again: any loss of vision, headache, jaw. Driving: only after a field test. Help: light, edge line, reading rule; bumps into things from below (stairs!).",
     "options": [
      {
       "t": "Bring sugar and fats under control, and use the breathing mask every night",
       "ok": true,
       "why": "The left disc is just as crowded.",
       "ref": "Ischaemic optic neuropathy chapter, manage and pearls (sleep apnoea)"
      },
      {
       "t": "No driving until the field has been tested, and take care on stairs",
       "ok": true,
       "why": "What is missing below is exactly where the child runs.",
       "ref": "Ischaemic optic neuropathy chapter, manage (low-vision support); driving STANDARD"
      },
      {
       "t": "Come at once with any new loss of vision, headache or a tired jaw",
       "ok": true,
       "why": "For the twin there is always only today.",
       "ref": "Ischaemic optic neuropathy chapter, glance; safety net STANDARD"
      },
      {
       "t": "Cover the good eye so that the bad one practises",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Covering it only makes him fall."
      },
      {
       "t": "Eye exercises from the internet for 200 dollars",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They have never brought back a nerve."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Over 50 and suddenly blind without pain: ESR, CRP and platelets now, ask about the jaw.</b></li><li>Suspected arteritis: high-dose steroid today.</li><li>The other form: no proven treatment, no steroid.</li><li>Protect the second eye: tablets in the morning, breathing pauses, sugar.</li></ul>"
  });

  add({
   "id": "six-weeks-after-the-new-infusion-52m",
   "chapter": "hypophysitis",
   "chapterTitle": "Hypophysitis (lymphocytic and checkpoint inhibitor-related)",
   "title": "Six weeks after the new infusion",
   "teaser": "His melanoma is shrinking. He, too. Headache, no strength, 92 over 54. 'That's the cancer.' No: the cancer is disappearing. It is the drug that has set the guards on the smallest and most important gland.",
   "specialty": "Oncology / Hormones",
   "hue": 264,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Pea Behind the Nose",
   "diagnosis": "Inflammation of the pituitary gland from cancer immunotherapy",
   "patient": "Man, 52 years, 71 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "92/54",
    "Pulse": "96",
    "Temp": "37.1 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without the gland's command the body makes no cortisol. The next fever, the next tooth can then kill him."
   },
   "objectives": [
    {
     "t": "Think of hormones in immunotherapy",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the two hormones in the right order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep the cancer drug that works",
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
   "intro": "<p>Third dose of <b>ipilimumab with nivolumab</b> two weeks ago. For ten days <b>headache behind the forehead, nausea, sleeps all day</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which cancer drug, which cycle; headache, vision (sides!), double vision; dizzy on standing, nausea, sugar low; sex drive; thirst and much urine; diarrhoea, rash, breath, chest (other organs!); steroid taken?; fever",
       "a": "<b>Third cycle; no thirst; dizzy on standing; no steroid ever; sees well.</b>",
       "k": "key",
       "min": 1,
       "why": "It typically comes 6–12 weeks after the start of ipilimumab.",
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
       "t": "Pressure lying and standing; fields with the finger; eye movements; skin: pale, not brown; thyroid; reflexes slow?; neck stiff?",
       "a": "<b>92/54 → 74/40 standing; fields full; pale; reflexes slow.</b>",
       "k": "key",
       "min": 1,
       "why": "Pale speaks for the pituitary, brown for the adrenal itself.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium, potassium, glucose",
       "tier": 1,
       "tat": 10,
       "a": "<b>126; 4.3; 62 mg/dL.</b>",
       "k": "key",
       "why": "Low sodium with NORMAL potassium: command is missing, not the adrenal. (Aldosterone works by itself.)",
       "sec": "invest"
      },
      {
       "t": "Cortisol and ACTH, BEFORE the first dose, but don't wait for it",
       "tier": 1,
       "tat": 10,
       "a": "<b>Cortisol 1.2 µg/dL; ACTH below measuring.</b>",
       "k": "key",
       "why": "Both low = pituitary. Cortisol low + ACTH high = adrenal.",
       "sec": "invest"
      },
      {
       "t": "TSH and free T4, LH, FSH, testosterone, prolactin",
       "tier": 1,
       "tat": 15,
       "a": "<b>fT4 low, TSH 0.4 ('normal'); testosterone, LH low.</b>",
       "k": "key",
       "why": "With low fT4, TSH should shout. If it is silent, the pituitary is ill.",
       "sec": "invest"
      },
      {
       "t": "MRI of the pituitary",
       "tier": 2,
       "tat": 40,
       "a": "<b>Gland enlarged, stalk thick, optic nerves free.</b>",
       "k": "key",
       "why": "Normal in some: a normal MRI excludes nothing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Headache, weak, sodium 126, on ipilimumab. What do you think of first?",
     "sec": "glance",
     "teach": "Immunotherapy = immune attack on ANY organ: pituitary, thyroid, adrenal, bowel, liver, lung, heart. Headache + weak + low pressure/sodium = hypophysitis: cortisol today. Also: brain metastasis: MRI.",
     "options": [
      {
       "t": "That the drug has inflamed the pituitary gland, and cortisol is missing",
       "ok": true,
       "why": "Every new complaint on this drug is guilty until disproved.",
       "ref": "Hypophysitis chapter, glance, presentation and scenarios"
      },
      {
       "t": "The cancer makes him tired",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The cancer is just shrinking."
      },
      {
       "t": "Too little salt in his food",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "This does not lower cortisol."
      },
      {
       "t": "Depression",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Depression doesn't lower the pressure to 74 on standing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "92/54, on standing 74, glucose 62. What do you give within minutes?",
     "sec": "drugs",
     "teach": "Tube for cortisol/ACTH, then at once hydrocortisone 100 mg IV/IM, then 200 mg/24 h (50 mg/6 h); saline 1 L in the first hour, glucose. Sodium: hydrocortisone makes water run off: rises quickly: ≤ 10(–8)/24 h, measure 4-hourly!",
     "options": [
      {
       "t": "Hydrocortisone 100 mg into the vein at once, salt water, glucose, and check sodium every 4 hours",
       "ok": true,
       "why": "Tube first, then syringe, waiting for no result.",
       "ref": "Hypophysitis chapter, drugs and scenarios; crisis dose and sodium limits STANDARD"
      },
      {
       "t": "Wait for the cortisol result tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then his heart could stand still."
      },
      {
       "t": "Hydrocortisone 10 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A tenth is not enough in a crisis."
      },
      {
       "t": "Only salt water",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without cortisol the pressure does not hold."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The order",
     "q": "His thyroid hormone is low too. The assistant writes up levothyroxine for this evening. What do you say?",
     "sec": "pearls",
     "teach": "ALWAYS cortisol FIRST, thyroxine 3–7 days later: thyroxine speeds up the breakdown of cortisol + demand: crisis. Control by fT4, never by TSH. Testosterone later.",
     "options": [
      {
       "t": "Not today: first cortisol for some days, only then thyroid hormone. The other way round it can bring on a crisis",
       "ok": true,
       "why": "The order is the treatment.",
       "ref": "Hypophysitis chapter, glance, drugs, scenarios and pearls; interval STANDARD"
      },
      {
       "t": "Yes, both at once, quickly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He is missing the brake, and you step on the gas."
      },
      {
       "t": "Never thyroid hormone, TSH is normal",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "TSH lies if the pituitary is ill."
      },
      {
       "t": "Only thyroid hormone",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "So Addison crises are made."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Large dose?",
     "q": "Does he need high-dose steroid against the inflammation, and must the cancer drug go?",
     "sec": "manage",
     "teach": "Replacement dose (hydrocortisone 15–25 mg/day in 2–3 portions) suffices: high dose does not save the gland. High dose ONLY: loss of vision/field, severe headache with swelling. Pause ICI until stable, then CONTINUE.",
     "options": [
      {
       "t": "Only replacement. A large dose only with loss of vision or very severe headache. As soon as he is stable, the cancer drug can go on",
       "ok": true,
       "why": "One can replace a gland, but not a lost chance.",
       "ref": "Hypophysitis chapter, glance, manage, populations and pearls; doses STANDARD"
      },
      {
       "t": "Prednisolone 100 mg for three months",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It does not bring back the gland, and can weaken the effect on the cancer."
      },
      {
       "t": "Never again a cancer drug",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is the drug that shrinks his tumour."
      },
      {
       "t": "Operate on the gland",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is inflamed, not a tumour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "multi": true,
     "q": "The command for cortisol hardly ever returns. What must he know and have for life? Select all.",
     "sec": "manage",
     "teach": "Sick days: fever > 38: double, > 39: triple 2–3 days. VOMITING: injection 100 mg IM + hospital. Emergency card, kit, family practises. Operation: tell. Never stop. Thirst after starting cortisol = hidden diabetes insipidus.",
     "options": [
      {
       "t": "With fever double or triple the dose, and never stop it",
       "ok": true,
       "why": "The gland would do the same.",
       "ref": "Hypophysitis chapter, manage (hormone replacement); sick-day rules STANDARD"
      },
      {
       "t": "If he vomits: injection of hydrocortisone, and to hospital. His wife practises it today",
       "ok": true,
       "why": "A vomited tablet is no tablet.",
       "ref": "Hypophysitis chapter, drugs (crisis); injection teaching STANDARD"
      },
      {
       "t": "An emergency card, and tell every doctor and dentist",
       "ok": true,
       "why": "Unconscious he cannot explain it.",
       "ref": "Hypophysitis chapter; card STANDARD"
      },
      {
       "t": "Take the tablets only when tired",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Tired is already too late."
      },
      {
       "t": "Salt tablets instead of hydrocortisone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The salt is not what is missing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Immunotherapy + headache, weakness, low sodium: cortisol and ACTH at once, hydrocortisone 100 mg.</b></li><li>Cortisol before thyroid hormone, always.</li><li>A normal MRI and a 'normal' TSH exclude nothing.</li><li>Replacement for life, sick-day rules, and the cancer drug may go on.</li></ul>"
  });

  add({
   "id": "the-spleen-that-reached-the-navel-64f",
   "chapter": "myelofibrosis",
   "chapterTitle": "Myelofibrosis (primary and post-PV/ET)",
   "title": "Full after three spoons",
   "teaser": "After three spoons of rice she is full. 'Stomach,' says one. 'Water in the belly,' says the next. Something hard fills her left side down to the navel. The needle into the bone marrow brings up nothing at all. This 'nothing' is the most important finding.",
   "specialty": "Haematology",
   "hue": 330,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Dry Tap",
   "diagnosis": "Primary myelofibrosis",
   "patient": "Woman, 64 years, 46 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.5 °C",
    "Pulse": "94",
    "BP": "116/68",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Two diseases can make such a spleen. One lasts for years. The other kills within months, and is healed by a few infusions."
   },
   "objectives": [
    {
     "t": "Work through a giant spleen in order",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read a dry needle and teardrop cells",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Weigh up benefit against burden at 64",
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
   "intro": "<p>In one year <b>nine kilos less, soaked at night, itches after a warm bath</b>. She comes from <b>a warm valley in the south</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when; fever pattern; night sweat, weight, itch, bone pain, gout; SAND FLIES, malaria, TB, journeys; bleeding, clots; earlier blood counts; alcohol, liver; family",
       "a": "<b>Sweats without real fever; sharp pain on the left last month for three days; toe gout; blood count three years ago: platelets 720,000, 'nobody said anything'.</b>",
       "k": "key",
       "min": 1,
       "why": "Sharp pain on the left: a piece of spleen has died (infarct). High platelets: the forerunner.",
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
       "t": "Spleen in cm below the ribs, liver; nodes; skin; signs of a sick liver; gout lumps; legs",
       "a": "<b>Spleen 16 cm, hard, tender; liver 3 cm; no nodes; pale.</b>",
       "k": "key",
       "min": 1,
       "why": "A giant spleen (over 8 cm): few causes: kala-azar, malaria, CML, myelofibrosis, some lymphomas.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and film under the microscope",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 8.4; white 14; platelets 130,000; TEARDROP cells, young red and white cells.</b>",
       "k": "key",
       "why": "Red cells become teardrops when they squeeze through scar tissue.",
       "sec": "invest"
      },
      {
       "t": "rK39 rapid test, malaria film",
       "tier": 1,
       "tat": 15,
       "a": "<b>Both negative.</b>",
       "k": "key",
       "why": "First what can be healed in days! Kala-azar occurs in the southern valleys.",
       "sec": "invest"
      },
      {
       "t": "BCR::ABL1; JAK2, CALR, MPL",
       "tier": 2,
       "tat": 20,
       "a": "<b>BCR::ABL1 negative; JAK2 positive.</b>",
       "k": "key",
       "why": "BCR::ABL1 positive = CML, for which there are tablets.",
       "sec": "invest"
      },
      {
       "t": "Marrow: needle dry, therefore a CYLINDER of bone",
       "tier": 2,
       "tat": 40,
       "a": "<b>Dense fibres, few cells.</b>",
       "k": "key",
       "why": "'Nothing came' is a result, not a failure.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First this",
     "q": "Giant spleen, weight loss, from a warm valley. What must be excluded first of all?",
     "sec": "pearls",
     "teach": "Kala-azar (rK39), malaria: both curable, kala-azar deadly without treatment. Then CML (BCR::ABL1). Then TB, lymphoma, liver. Only then myelofibrosis.",
     "options": [
      {
       "t": "Kala-azar and malaria: two drops of blood, and both can be healed",
       "ok": true,
       "why": "First what kills quickly and heals quickly.",
       "ref": "Myelofibrosis chapter, ddx and pearls"
      },
      {
       "t": "Stomach cancer by gastroscopy",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It is not the stomach, something presses on it."
      },
      {
       "t": "Nothing: old people have a big spleen",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At no age is that normal."
      },
      {
       "t": "Take the spleen out and look",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She could die of it, and without a diagnosis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dry",
     "q": "The marrow needle is dry twice. The film shows teardrops. What does it mean?",
     "sec": "glance",
     "teach": "Dry tap: scarred (fibrosis), packed (leukaemia), hairy cells, metastases, TB. → bone cylinder with fibre stain. Blood is now made in spleen and liver: hence their size and young cells in the blood.",
     "options": [
      {
       "t": "The marrow is scarred. Spleen and liver now make the blood. A bone cylinder proves it",
       "ok": true,
       "why": "That's why the spleen grew: it's working.",
       "ref": "Myelofibrosis chapter, glance and invest; mechanism STANDARD"
      },
      {
       "t": "The doctor is unskilled: a third time",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The third time will be just as dry."
      },
      {
       "t": "The marrow is healthy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Healthy marrow flows into the syringe."
      },
      {
       "t": "She has too little blood",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It can be drawn from a pale person too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat what",
     "q": "Sweat, weight loss, full after three spoons. Which treatment is aimed at this?",
     "sec": "manage",
     "teach": "Ruxolitinib: shrinks spleen, sweat, itch go; does not heal. Before: TB, hepatitis B, HIV, zoster history (infections!). Dose by platelets (100–200: 15 mg × 2). Hb falls at first. No drug access: hydroxyurea. No complaints + low risk: observe.",
     "options": [
      {
       "t": "Ruxolitinib, after testing for TB and hepatitis B, with the dose by platelets",
       "ok": true,
       "why": "She can eat again, even if it does not heal.",
       "ref": "Myelofibrosis chapter, glance, manage and drugs; screening and dose STANDARD"
      },
      {
       "t": "Remove the spleen",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is making her blood, and the operation is dangerous."
      },
      {
       "t": "Iron, high-dose",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is not iron that she lacks."
      },
      {
       "t": "Omeprazole and small meals",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The spleen stays where it is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablets finished",
     "q": "On a journey she runs out of ruxolitinib. Two days later: fever, 39.4 °C, breathless, spleen painful. What do you think of?",
     "sec": "scenarios",
     "teach": "Rebound (cytokine storm) after a sudden stop: restart + prednisolone; ALSO infection: cultures, antibiotic. Never stop suddenly: taper over 1–2 weeks. Always one month's reserve.",
     "options": [
      {
       "t": "The storm after the sudden stop: give it again, steroid, and at the same time look for an infection and treat it",
       "ok": true,
       "why": "Nobody had told her about it.",
       "ref": "Myelofibrosis chapter, manage, scenarios and pearls; steroid STANDARD"
      },
      {
       "t": "Only flu",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "With this spleen and this drug?"
      },
      {
       "t": "Good that she is off it",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The stopping is what makes her ill."
      },
      {
       "t": "Splenic infarct, painkillers suffice",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not explain breathlessness and 39.4."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What else",
     "multi": true,
     "q": "She asks: 'Will I be healthy again?' What belongs to your honest plan? Select all.",
     "sec": "manage",
     "teach": "Only cure: donor marrow: risk high, for higher-risk + fit (up to ~70): ask siblings early. Otherwise: transfusion, allopurinol (gout), folic acid, splenic infarct: painkiller + fluid. Vaccines before. AML in some. Aspirin by clot risk. Iron overload after many bags.",
     "options": [
      {
       "t": "'Only a marrow transplant can heal. It is risky. We calculate your risk, and test your brothers and sisters in good time'",
       "ok": true,
       "why": "So she can decide, and not only wait.",
       "ref": "Myelofibrosis chapter, glance, invest and manage; age limit STANDARD"
      },
      {
       "t": "Transfusion when needed, allopurinol against gout, folic acid",
       "ok": true,
       "why": "Small things that give her back her days.",
       "ref": "Myelofibrosis chapter, manage and drugs"
      },
      {
       "t": "Vaccinations, and come at once with fever or blisters like a belt",
       "ok": true,
       "why": "Ruxolitinib puts part of the defence to sleep.",
       "ref": "Myelofibrosis chapter, drugs; infection advice STANDARD"
      },
      {
       "t": "'Yes, with these tablets'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They relieve, they do not heal."
      },
      {
       "t": "'There is nothing to be done'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "There is a lot between healing and nothing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Giant spleen: first rK39 and malaria, then BCR::ABL1.</b></li><li>Teardrop cells + dry tap: scarred marrow, take a bone cylinder.</li><li>Ruxolitinib relieves; never stop suddenly.</li><li>Only a transplant heals: calculate risk, test siblings early.</li></ul>"
  });

  add({
   "id": "one-toe-like-a-sausage-41m",
   "chapter": "psoriatic-arthritis",
   "chapterTitle": "Psoriatic arthritis (PsA)",
   "title": "One toe like a sausage",
   "teaser": "Colchicine for gout. Uric acid: normal. Painkillers for wear and tear. He is 41. Nobody asked him to take off his cap. Behind his ears and in the fold of his bottom lies the diagnosis, he was too embarrassed to mention it.",
   "specialty": "Rheumatology",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look in the Fold",
   "diagnosis": "Psoriatic arthritis",
   "patient": "Man, 41 years, 82 kg",
   "setting": "Regional hospital clinic",
   "vitals": {
    "BP": "144/90",
    "Pulse": "78",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Within two years the first joints are eaten away, for ever. And he has already lost eight months."
   },
   "objectives": [
    {
     "t": "Look for hidden skin signs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat all parts of one disease",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid the drug that sets the skin on fire",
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
   "intro": "<p><b>For eight months one toe thick as a sausage, two finger ends swollen, heel pain on the first steps.</b> <b>Mornings an hour of stiffness.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Morning stiffness how long; which joints; whole finger thick?; heel, back at night; skin: scalp, ears, navel, bottom fold, genitals; nails; EYE red and painful; bowel; family with psoriasis; infection before; alcohol, liver; child wish; heart",
       "a": "<b>60 minutes; back good; 'dandruff' for years; his mother has psoriasis; two beers daily; plans another child with his wife.</b>",
       "k": "key",
       "min": 1,
       "why": "'Dandruff' and 'nail fungus' are the two favourite disguises.",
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
       "t": "All nails with a lamp; cap off, behind the ears, navel, fold; each joint; heel; back; eye; belly girth",
       "a": "<b>Four nails with small pits, one lifted; thick scale behind the ears; red shiny patch in the fold; toe swollen from end to end; end joints of two fingers; heel tender.</b>",
       "k": "key",
       "min": 1,
       "why": "Whole toe thick = joint AND tendon. Gout and wear and tear don't do this.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CRP, ESR",
       "tier": 1,
       "tat": 10,
       "a": "<b>CRP 6: almost normal.</b>",
       "k": "key",
       "why": "Normal in about half: excludes nothing.",
       "sec": "invest"
      },
      {
       "t": "Rheumatoid factor, anti-CCP, uric acid",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative; 6.4 mg/dL.</b>",
       "k": "key",
       "why": "Uric acid is often raised with psoriasis: it does not prove gout.",
       "sec": "invest"
      },
      {
       "t": "X-ray of hands and feet",
       "tier": 1,
       "tat": 15,
       "a": "<b>First gnawing at the edge of an end joint, with new bone fluff beside it.</b>",
       "k": "key",
       "why": "Eating and building side by side is typical.",
       "sec": "invest"
      },
      {
       "t": "Before methotrexate: blood count, liver, kidney, hepatitis B/C, HIV, chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>ALT 58, otherwise good.</b>",
       "k": "key",
       "why": "Alcohol and fat: talk about it before the tablet does.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three things",
     "q": "What makes the diagnosis, although CRP and rheumatoid factor are inconspicuous?",
     "sec": "presentation",
     "teach": "Sausage toe + end joints + NAILS (pits, lifting) + heel + psoriasis (hidden or in the family). Asymmetric. RF/CCP negative. Skin first in 70%, joints first in ~15%.",
     "options": [
      {
       "t": "Sausage toe, nail pits and a hidden patch in the fold",
       "ok": true,
       "why": "Lamp and courage for the fold, more was not needed.",
       "ref": "Psoriatic arthritis chapter, glance, presentation and scenarios; percentages STANDARD"
      },
      {
       "t": "A normal CRP excludes inflammation",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In this disease it does not."
      },
      {
       "t": "Uric acid 6.4: gout",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Gout does not sit in nails and heels."
      },
      {
       "t": "Wear and tear",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "An hour of stiffness at 41 is inflammation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "Several joints, first gnawing, skin affected. What do you start?",
     "sec": "glance",
     "teach": "Methotrexate 15 mg ONCE A WEEK, up to 20–25; folic acid 5 mg on another day; blood count + liver every 2–4 weeks, then 8–12. No alcohol. Child wish: man: talk; WOMAN: stop ≥ 3 months before. Ibuprofen short. Target 3–6 months, else biologic.",
     "options": [
      {
       "t": "Methotrexate 15 mg once a WEEK, folic acid, blood checks, and for now ibuprofen for the pain",
       "ok": true,
       "why": "It treats joints and skin together.",
       "ref": "Psoriatic arthritis chapter, glance, manage and drugs; dose and checks STANDARD"
      },
      {
       "t": "Methotrexate 15 mg every day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Daily it destroys marrow and mucosa: people die of it."
      },
      {
       "t": "Ibuprofen alone for two years",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It dulls, while the joint is being eaten."
      },
      {
       "t": "Colchicine again",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It has done nothing twice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cortisone",
     "q": "The village shop sells him prednisolone 40 mg, 'it works at once'. What do you warn him about?",
     "sec": "pearls",
     "teach": "When stopped: skin flares up over the whole body (erythroderma, pustular): life-threatening. An injection into ONE joint: OK. Also careful: hydroxychloroquine, lithium, beta-blockers can worsen the skin.",
     "options": [
      {
       "t": "When it is stopped his skin can flare over the whole body. An injection into one joint is something else",
       "ok": true,
       "why": "It helps for a week and is paid for with the whole skin.",
       "ref": "Psoriatic arthritis chapter, drugs and pearls; other triggers STANDARD"
      },
      {
       "t": "Nothing, good that it works",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It only works until he stops it."
      },
      {
       "t": "Let him take it for ever",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His bones, sugar and pressure would pay for it."
      },
      {
       "t": "Double it when it itches",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Then the fall is even deeper."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which biologic",
     "q": "After six months of methotrexate three joints are still thick. A biologic is possible. What decides which one?",
     "sec": "glance",
     "teach": "Skin bad: IL-17/IL-23 blocker. Bowel inflammation or uveitis: TNF ANTIBODY (adalimumab, infliximab); NOT IL-17 with bowel, etanercept not for eye. Back/heel alone: methotrexate useless: biologic after NSAID. Before: TB test!",
     "options": [
      {
       "t": "Which other parts are ill: skin, eye, bowel, back. And before it a TB test in any case",
       "ok": true,
       "why": "One disease, five domains, one choice.",
       "ref": "Psoriatic arthritis chapter, glance, invest, manage and scenarios; IL-17 and bowel STANDARD"
      },
      {
       "t": "The most expensive one is the best",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The best one is the one that fits."
      },
      {
       "t": "TB test only with a cough",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Sleeping TB does not cough, until it is woken."
      },
      {
       "t": "None: three joints are not much",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Three joints now, ten later."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The whole man",
     "multi": true,
     "q": "What else belongs to his treatment? Select all.",
     "sec": "manage",
     "teach": "Heart risk up: pressure, fats, sugar, weight (−5–10% also calms joints), smoke. Liver: alcohol. Red painful eye: same day. Mood, embarrassment, sex. Skin: calcipotriol/steroid cream. Keep moving. Children can inherit the tendency: explain the signs.",
     "options": [
      {
       "t": "Treat pressure, weight and fats: the disease also strikes the heart",
       "ok": true,
       "why": "The inflammation does not stop at the joints.",
       "ref": "Psoriatic arthritis chapter, manage and pearls"
      },
      {
       "t": "Red painful eye: come on the same day",
       "ok": true,
       "why": "Uveitis takes sight in silence.",
       "ref": "Psoriatic arthritis chapter, scenarios; urgency STANDARD"
      },
      {
       "t": "Talk about alcohol, and about embarrassment. He is not contagious",
       "ok": true,
       "why": "He has not been swimming for four years.",
       "ref": "Psoriatic arthritis chapter, manage; counselling STANDARD"
      },
      {
       "t": "Spare the joints, move as little as possible",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Movement keeps the joints supple."
      },
      {
       "t": "Antifungal for the nails for a year",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "There is no fungus, but a strain on the liver."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sausage toe, end joints, heel: look at nails, scalp, behind the ears, in the fold.</b></li><li>Normal CRP and negative rheumatoid factor exclude nothing.</li><li>Methotrexate once a WEEK. No prednisolone tablets.</li><li>Eye, bowel, skin and back decide on the biologic. TB test first.</li></ul>"
  });

  add({
   "id": "something-came-out-with-the-urine-55f",
   "chapter": "renal-papillary-necrosis",
   "chapterTitle": "Renal papillary necrosis",
   "title": "Something came out with the urine",
   "teaser": "'A stone,' says everyone, for the pain is a stone's. But what lies in the cup is not hard. It is grey-brown, soft, and triangular. She has kept it in a small jar. It is a piece of herself.",
   "specialty": "Kidney medicine / Urology",
   "hue": 36,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keep the Little Jar",
   "diagnosis": "Renal papillary necrosis (diabetes and painkillers) with obstruction",
   "patient": "Woman, 55 years, 60 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "39.1 °C",
    "Pulse": "116",
    "BP": "98/58",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Behind the plug the pus is under pressure. Antibiotics do not get there. And her other kidney has eaten the same tablets."
   },
   "objectives": [
    {
     "t": "Know that not every colic is a stone",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Open up before it is too late",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove the cause for good",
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
   "intro": "<p>Diabetes for 14 years. <b>For two days cramps in the right flank, blood in the urine, now shivers.</b> <b>Takes diclofenac every day for her knees.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, course; passed something? look at it!; fever; painkillers: which, how much, how many YEARS, headache powders too; diabetes, sickle cell in the family; TB; stones earlier; urine amount; contrast, pressure tablets; metformin",
       "a": "<b>Diclofenac 2–3 a day for six years; metformin, enalapril; passed little urine today; no stones earlier.</b>",
       "k": "key",
       "min": 1,
       "why": "Ask by name: 'knee tablets', powder, injections. Many do not call them medicine.",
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
       "t": "Sepsis signs; flank, bladder; the PIECE in the jar; feet (diabetes); fluid state",
       "a": "<b>Refill 4 seconds; right flank very tender; soft grey-brown triangle of 8 mm.</b>",
       "k": "key",
       "min": 1,
       "why": "Soft and triangular = the tip of the kidney marrow.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, creatinine, potassium, glucose",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.6; 2.9 (earlier 1.3); 5.4; 340.</b>",
       "k": "key",
       "why": "Both kidneys are suffering.",
       "sec": "invest"
      },
      {
       "t": "Urine and blood cultures",
       "tier": 1,
       "tat": 5,
       "a": "<b>Pus and blood in the urine; later E. coli.</b>",
       "k": "key",
       "why": "Before the first dose, without delaying it.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound at once",
       "tier": 1,
       "tat": 10,
       "a": "<b>Right kidney blocked and wide, floating flakes.</b>",
       "k": "key",
       "why": "It is enough to decide to open it.",
       "sec": "invest"
      },
      {
       "t": "CT without contrast today; with contrast after recovery",
       "tier": 1,
       "tat": 30,
       "a": "<b>No stone; soft plug in the ureter; later 'ring' shadows in both kidneys.</b>",
       "k": "key",
       "why": "No contrast tonight at creatinine 2.9, unless it decides.",
       "sec": "invest"
      },
      {
       "t": "The piece to the pathologist",
       "tier": 2,
       "tat": 10,
       "a": "<b>Dead kidney tip, no cancer.</b>",
       "k": "key",
       "why": "A tumour of the ureter can shed pieces too.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the jar",
     "q": "Soft, grey-brown, triangular. What is it?",
     "sec": "glance",
     "teach": "Papilla: tip of the kidney marrow, worst supplied place. POSTCARDS: Pyelonephritis, Obstruction, Sickle, TB, Cirrhosis, Analgesics, Renal transplant rejection, Diabetes. Sieve the urine → histology.",
     "options": [
      {
       "t": "A piece of dead kidney tissue. It comes with diabetes, painkillers, sickle cell and infection",
       "ok": true,
       "why": "Whoever sieves the urine finds the truth.",
       "ref": "Renal papillary necrosis chapter, glance, invest and pearls; cause list STANDARD"
      },
      {
       "t": "A kidney stone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A stone clicks in the dish."
      },
      {
       "t": "A blood clot, throw it away",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "With it one would throw away the diagnosis."
      },
      {
       "t": "A worm",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It has neither head nor movement."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "39.1 °C, 98/58, blocked kidney. What must happen tonight?",
     "sec": "manage",
     "teach": "Infected + blocked = drain within hours: stent or needle through the flank (nephrostomy). + ceftriaxone 2 g IV, fluid 30 mL/kg = 1.8 L in portions, insulin. Gentamicin: at most one dose (creatinine 2.9). Taking pieces out: later.",
     "options": [
      {
       "t": "Antibiotic and fluid at once, and drain the kidney tonight, by stent or through the flank",
       "ok": true,
       "why": "Pus under pressure needs a door, not only a drug.",
       "ref": "Renal papillary necrosis chapter, glance, manage, scenarios and pearls; doses STANDARD"
      },
      {
       "t": "Antibiotics, and wait and see for three days",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "No drop of antibiotic reaches behind the plug."
      },
      {
       "t": "Plenty to drink, so it is washed out",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It presses against a closed door."
      },
      {
       "t": "Remove the kidney at once",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It can recover, and she needs it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her pain",
     "q": "She is screaming with pain. The nurse is holding the usual colic injection: diclofenac 75 mg. What do you say?",
     "sec": "drugs",
     "teach": "NO NSAID: they narrow the marrow vessels: cause! + sepsis + ACE + creatinine 2.9. Paracetamol 1 g IV, morphine 2–3 mg IV in steps (kidney: small). Pause enalapril, metformin (lactate, kidney).",
     "options": [
      {
       "t": "Stop! That is what broke her kidneys. Paracetamol, and small doses of morphine",
       "ok": true,
       "why": "The usual would be the wrong thing here.",
       "ref": "Renal papillary necrosis chapter, drugs, scenarios and pearls; morphine steps STANDARD"
      },
      {
       "t": "Yes, one more doesn't matter",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This one could be the last for her kidneys."
      },
      {
       "t": "Ibuprofen instead",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Another name, the same damage."
      },
      {
       "t": "Nothing, so as not to hide the pain",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Pain helps nobody with the diagnosis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her tablets",
     "q": "Which of her regular tablets do you pause tonight?",
     "sec": "manage",
     "teach": "SADMANS on sick days: Sulfonylurea, ACE blocker, Diuretic, Metformin, ARB, NSAID, SGLT2. Metformin + kidney failure + sepsis: lactate. Again after recovery by creatinine; diclofenac NEVER again.",
     "options": [
      {
       "t": "Metformin and enalapril for now, diclofenac for ever, and insulin for the sugar",
       "ok": true,
       "why": "Two may come back, one never.",
       "ref": "Renal papillary necrosis chapter, manage; sick-day rule STANDARD"
      },
      {
       "t": "None, she needs them",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "In this kidney metformin heaps up."
      },
      {
       "t": "Only metformin",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Enalapril takes the last pressure from the kidney."
      },
      {
       "t": "All, and no insulin either",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A sugar of 340 feeds the germs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the long run",
     "multi": true,
     "q": "Creatinine settles at 1.6. What saves what is left? Select all.",
     "sec": "manage",
     "teach": "No NSAID for life (also cream sparingly, powders, 'herbal' mixtures); knee: weight, exercise, paracetamol, injection. Sugar, pressure < 130/80, enalapril again. Creatinine + protein every 3–6 months. Fever/colic: AT ONCE (next plug). Blood in the urine persists: cystoscopy, CT: cancer after analgesics.",
     "options": [
      {
       "t": "Never again diclofenac or its relatives, and a different plan for the knees",
       "ok": true,
       "why": "Without a plan for the knees she takes them again.",
       "ref": "Renal papillary necrosis chapter, drugs, scenarios and pearls; knee plan STANDARD"
      },
      {
       "t": "Sugar and pressure well controlled, kidney values every few months",
       "ok": true,
       "why": "What dies there does not grow again.",
       "ref": "Renal papillary necrosis chapter, populations and manage; intervals STANDARD"
      },
      {
       "t": "Colic or fever again: at once. Blood in the urine that stays: look for a tumour",
       "ok": true,
       "why": "The next piece can plug the ureter again.",
       "ref": "Renal papillary necrosis chapter, ddx and scenarios; tumour risk STANDARD"
      },
      {
       "t": "Contrast CT every month",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It strains exactly what one wants to save."
      },
      {
       "t": "A kidney-cleansing powder from the market",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Some contain precisely the painkiller."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Colic with a soft piece in the urine: not a stone, a dead kidney tip. Send it in.</b></li><li>Blocked + fever: drain tonight.</li><li>No diclofenac here, not even once.</li><li>Causes: diabetes, painkillers, sickle cell, infection.</li></ul>"
  });
})();
