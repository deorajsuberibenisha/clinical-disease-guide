/* Clinical Quest cases, set 522 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: one question more.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "it-is-only-skin-germs-54m",
   "chapter": "staphylococcus-aureus-bacteraemia",
   "chapterTitle": "Staphylococcus aureus bacteraemia (SAB)",
   "title": "'Probably just skin germs'",
   "teaser": "A cannula that nobody needed any more, a fever, a blood culture. The laboratory rings: 'Staphylococcus.' The ward says: 'Probably just skin germs.' There is one question which decides between harmless and deadly.",
   "specialty": "Medicine / Infections",
   "hue": 6,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Which Staphylococcus?",
   "diagnosis": "Staphylococcus aureus in the blood from a cannula",
   "patient": "Man, 54 years, 70 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "112",
    "BP": "104/62",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This germ settles: on heart valves, in the spine, in joints. It does so quietly, while the fever falls."
   },
   "objectives": [
    {
     "t": "Never call this germ a contaminant",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Carry out the five steps in full",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the drug that kills best",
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
   "intro": "<p>On day six after a simple gallstone attack he has <b>shivers, and a hot, red cord on his forearm</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cannula since when, needed?; shivers when; back pain, joints, breath, sight; heart valve, pacemaker, artificial joint, dialysis; injections; allergy: what exactly happened; diabetes; earlier resistant germs",
       "a": "<b>Cannula for five days, unused for three; new back pain since this morning; no valve, no metal; 'penicillin allergy': a mild rash as a child.</b>",
       "k": "key",
       "min": 1,
       "why": "New back pain with this germ: spine until proven otherwise.",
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
       "t": "Cannula site: pus, cord; heart murmur; nails, palms, soles, eyelids; tap each vertebra; joints; legs: strength; belly",
       "a": "<b>Pus drop on pressing; no murmur; knock pain at L3; strength normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Repeat murmur and strength DAILY. Today's normal does not count tomorrow.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures: which kind, how many bottles",
       "tier": 1,
       "tat": 10,
       "a": "<b>Staphylococcus AUREUS in 4 of 4 bottles; sensitive to cloxacillin.</b>",
       "k": "key",
       "why": "Coagulase-negative in ONE bottle: often skin. AUREUS: never, not even in one.",
       "sec": "invest"
      },
      {
       "t": "New blood cultures after 48 hours of treatment",
       "tier": 1,
       "tat": 10,
       "a": "<b>Still positive.</b>",
       "k": "key",
       "why": "This one result changes everything: 'complicated'.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart, through the chest, then through the gullet",
       "tier": 2,
       "tat": 40,
       "a": "<b>First: normal. Through the gullet: growth of 6 mm on the mitral valve.</b>",
       "k": "key",
       "why": "Positive again after 48 hours: the first normal ultrasound is not enough.",
       "sec": "invest"
      },
      {
       "t": "MRI of the spine",
       "tier": 2,
       "tat": 40,
       "a": "<b>Inflamed disc L3/4, no pus on the cord.</b>",
       "k": "key",
       "why": "Pus on the cord would be an operation tonight.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Skin germs?",
     "q": "The laboratory says 'staphylococcus'. Which one question do you ask at once?",
     "sec": "glance",
     "teach": "AUREUS (coagulase positive) = always real, always treat, even 1 bottle, even without fever. Coagulase-negative, 1 of 4: often from the skin; 2+ or a line/metal: also real.",
     "options": [
      {
       "t": "'Is it AUREUS?' If yes, it is never a contaminant, not even in one bottle",
       "ok": true,
       "why": "One word separates harmless from deadly.",
       "ref": "S. aureus bacteraemia chapter, glance, ddx and pearls"
      },
      {
       "t": "'Does he still have fever?' If not, we wait",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The fever can fall while it grows on the valve."
      },
      {
       "t": "None, it is skin germs",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This is what it says in many case files of people who died."
      },
      {
       "t": "'What does the laboratory charge?'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Let us stay with the patient."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Five steps",
     "q": "It is aureus. What belongs to it, always and completely?",
     "sec": "glance",
     "teach": "1 source OUT (cannula, abscess). 2 right drug IV. 3 cultures again at 48 h, until negative. 4 heart ultrasound for EVERYONE. 5 count days from the first NEGATIVE culture. + call an expert.",
     "options": [
      {
       "t": "Cannula out, the right drug by vein, new cultures after 48 hours, an ultrasound of the heart, and ask an infection specialist",
       "ok": true,
       "why": "Where all steps are done, clearly fewer people die.",
       "ref": "S. aureus bacteraemia chapter, glance, manage and pearls"
      },
      {
       "t": "Cannula out, and wait and see",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The germ is no longer in the arm."
      },
      {
       "t": "Amoxicillin tablets for five days",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Too weak, too short, by the wrong way."
      },
      {
       "t": "Drug first, but leave the cannula for it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The cannula is the source itself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "The germ is sensitive to cloxacillin. He is on vancomycin, 'as it is stronger'. And the 'penicillin allergy'? 70 kg.",
     "sec": "manage",
     "teach": "Sensitive: cloxacillin 2 g/4 h IV or CEFAZOLIN 2 g/8 h: kill faster than vancomycin. Mild old rash: cefazolin is fine. Real shock from penicillin: ask first. Vancomycin only for MRSA.",
     "options": [
      {
       "t": "Change to cefazolin 2 g every eight hours: it kills a sensitive germ better than vancomycin, and is safe with his old rash",
       "ok": true,
       "why": "'Reserve' does not mean 'stronger'.",
       "ref": "S. aureus bacteraemia chapter, glance, manage, scenarios and pearls; doses STANDARD"
      },
      {
       "t": "Stay with vancomycin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "More people die with it when the germ is sensitive."
      },
      {
       "t": "Vancomycin, gentamicin and meropenem together",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It costs kidneys, and helps no one."
      },
      {
       "t": "Ciprofloxacin tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It quickly becomes useless with this germ."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "48 hours",
     "q": "After 48 hours the cultures are still positive, though he has no fever. What does this mean?",
     "sec": "scenarios",
     "teach": "Positive after 48–72 h = there is a NEST: valve, spine, abscess, clot in the vein. TOE, MRI, look for pus. Now 'complicated': 4–6 weeks. Do not just add drugs.",
     "options": [
      {
       "t": "There is a nest somewhere: ultrasound through the gullet and an MRI of the spine, and 4–6 weeks of treatment",
       "ok": true,
       "why": "Fever is a poor witness here, the culture a good one.",
       "ref": "S. aureus bacteraemia chapter, glance, invest, manage and scenarios"
      },
      {
       "t": "The laboratory has made a mistake",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "With this germ one believes it."
      },
      {
       "t": "All good, he has no fever",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is just growing on his valve."
      },
      {
       "t": "Change drugs each day until it works",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A nest is not found by changing drugs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six weeks",
     "multi": true,
     "q": "What belongs to the plan for the weeks to come? Select all.",
     "sec": "pearls",
     "teach": "By vein, count from the first NEGATIVE culture: uncomplicated ≥ 14 days, valve/spine 4–6(–8) weeks. Daily: murmur, strength, legs, new pain. Weekly creatinine, CRP. Warn: weak legs, stroke signs, breath. Ward: every cannula out if not needed.",
     "options": [
      {
       "t": "Count the days from the first negative culture, not from the first dose",
       "ok": true,
       "why": "Many stop a week too early because of it.",
       "ref": "S. aureus bacteraemia chapter, glance; counting rule STANDARD"
      },
      {
       "t": "Each day a new look: murmur, strength in the legs, new pain",
       "ok": true,
       "why": "Weak legs would be an emergency within hours.",
       "ref": "S. aureus bacteraemia chapter, presentation; STANDARD"
      },
      {
       "t": "Ask on every ward round: does this person still need this cannula?",
       "ok": true,
       "why": "All this began with one that nobody needed.",
       "ref": "S. aureus bacteraemia chapter, Bhutan note and pearls"
      },
      {
       "t": "Seven days are enough, as the fever has gone",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would come back, and worse."
      },
      {
       "t": "Change cannulas daily for all patients",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Each needle stick is a new door."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Staphylococcus AUREUS in the blood is never a contaminant.</b></li><li>Source out, right drug, cultures at 48 hours, heart ultrasound, expert.</li><li>Sensitive germ: cloxacillin or cefazolin, not vancomycin.</li><li>At least 14 days, with a nest 4–6 weeks, from the first negative culture.</li></ul>"
  });

  add({
   "id": "eight-weeks-on-oxygen-2m",
   "chapter": "bronchiolitis-obliterans",
   "chapterTitle": "Bronchiolitis obliterans (post-infectious and post-transplant)",
   "title": "Eight weeks, and still on oxygen",
   "teaser": "His pneumonia is long over, the X-ray 'nearly clean'. But the two-year-old still wheezes, and without oxygen he turns blue. 'Asthma,' they say, and give the fifth spray. It does nothing.",
   "specialty": "Paediatrics / Chest medicine",
   "hue": 196,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Scarred Small Airways",
   "diagnosis": "Post-infectious bronchiolitis obliterans",
   "patient": "Boy, 2 years, 10 kg",
   "setting": "Regional hospital",
   "vitals": {
    "SpO2": "86% without oxygen",
    "RR": "48",
    "Pulse": "132",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His smallest airways are scarred shut. If he is treated as asthma he gets much steroid, but no plan."
   },
   "objectives": [
    {
     "t": "Doubt an asthma that does not respond",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Order the right picture, in the right way",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get child and family home safely",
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
   "intro": "<p>Eight weeks ago he had <b>severe pneumonia with adenovirus, and was ventilated</b>. He <b>gets out of breath while drinking, and loses weight</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before the illness: ever wheezed?; what germ, how long ventilated; since then one good day?; choking on food, nuts; fever, night sweat, TB at home; many infections, fatty stool, ear; eczema, asthma in the family; smoke, stove; vaccines, measles",
       "a": "<b>Never wheezed before; not one free day in eight weeks; no choking; no eczema; wood stove in the room.</b>",
       "k": "key",
       "min": 1,
       "why": "Asthma comes and goes. This has never gone.",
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
       "t": "Without oxygen for a moment (watch SpO₂); chest shape, sounds on BOTH sides; before and after the spray; fingers; heart, liver; weight curve",
       "a": "<b>Chest barrel-shaped; wheeze AND fine crackles everywhere; the same after 3 × salbutamol; no murmur; weight 1.2 kg less.</b>",
       "k": "key",
       "min": 1,
       "why": "Crackles with wheeze, and no answer to the spray: not asthma.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray, compared with the last",
       "tier": 1,
       "tat": 10,
       "a": "<b>Over-inflated, otherwise little.</b>",
       "k": "key",
       "why": "A quiet picture with such a sick child: that is the clue.",
       "sec": "invest"
      },
      {
       "t": "CT with thin slices, breathing in AND out",
       "tier": 2,
       "tat": 30,
       "a": "<b>Patchwork: dark and light areas; the dark ones stay dark on breathing OUT; some airways wide.</b>",
       "k": "key",
       "why": "Dark = air is trapped. Seen only on breathing out.",
       "sec": "invest"
      },
      {
       "t": "Sweat test, antibodies, HIV, TB test",
       "tier": 1,
       "tat": 20,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Cystic fibrosis, weak defence and TB can look alike.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 2,
       "tat": 20,
       "a": "<b>Right heart slightly strained.</b>",
       "k": "key",
       "why": "Lack of oxygen narrows the lung vessels: another reason for enough oxygen.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Asthma?",
     "q": "Wheezing for eight weeks after a severe pneumonia, never a free day. What speaks against asthma?",
     "sec": "presentation",
     "teach": "After adenovirus/measles/mycoplasma: small airways scar shut. Against asthma: no wheeze before, never free, crackles, constant low oxygen, spray useless. 6 weeks+ → CT.",
     "options": [
      {
       "t": "Not one free day, crackles, lack of oxygen at rest, and no effect of the spray",
       "ok": true,
       "why": "Asthma has good days, and answers.",
       "ref": "Bronchiolitis obliterans chapter, glance, Bhutan note, presentation and pearls"
      },
      {
       "t": "Nothing: children who wheeze have asthma",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "So he would get steroids for years."
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Asthma can well start at two."
      },
      {
       "t": "That he is a boy",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Boys even have it more often."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The picture",
     "q": "You order a CT. What do you write on the request so that it shows the disease?",
     "sec": "invest",
     "teach": "HRCT breathing in AND out (small child: lying on each side, lower lung = 'breathing out'). Mosaic + trapped air in nearly all. One side only bright: Swyer–James; exclude foreign body.",
     "options": [
      {
       "t": "'Thin slices, also on breathing OUT: trapped air?'",
       "ok": true,
       "why": "On breathing in alone it can look normal.",
       "ref": "Bronchiolitis obliterans chapter, glance, invest and pearls"
      },
      {
       "t": "'CT with contrast, clot?'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is a question for another disease."
      },
      {
       "t": "Nothing: they know what to do",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "They only know if you ask."
      },
      {
       "t": "A new X-ray each day",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It will never show it, only radiate him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "It is proven, eight weeks after the infection. What can be tried?",
     "sec": "manage",
     "teach": "Early: methylprednisolone pulse, e.g. 10–30 mg/kg/day × 3 days monthly (specialist) + azithromycin 10 mg/kg = 100 mg 3 ×/week. ECG first. Weak evidence: fixed goal + end after 3 months. Rule out TB BEFORE steroid!",
     "options": [
      {
       "t": "With the specialist: monthly steroid pulses for a limited time, and azithromycin 100 mg three times a week. First exclude TB",
       "ok": true,
       "why": "Early there is still inflammation, later only scar.",
       "ref": "Bronchiolitis obliterans chapter, glance, manage and scenarios; doses STANDARD"
      },
      {
       "t": "Prednisolone daily, without an end",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He would stop growing, without more air."
      },
      {
       "t": "Salbutamol every hour",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Scars do not relax with a spray."
      },
      {
       "t": "A new strong antibiotic every week",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The infection itself is long over."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Oxygen",
     "q": "The ward wants to 'wean him off': 86% is 'enough for him'. What do you say?",
     "sec": "manage",
     "teach": "Goal 92–94% or more, also asleep and drinking. Too little = growth stops, high lung pressure. Home concentrator + spare bottle, power cut plan, no stove/smoke near it (FIRE).",
     "options": [
      {
       "t": "No: at least 92–94%, also asleep and while drinking, and at home with a concentrator",
       "ok": true,
       "why": "He needs oxygen for his growth and his heart.",
       "ref": "Bronchiolitis obliterans chapter, Bhutan note and manage"
      },
      {
       "t": "Agreed, he will get used to it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His right heart is already strained."
      },
      {
       "t": "Oxygen only when he is blue",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "One sees blue far too late."
      },
      {
       "t": "Stay in hospital until he is six",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He needs his home, and it can be made safe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "multi": true,
     "q": "What do he and his parents need at home? Select all.",
     "sec": "manage",
     "teach": "Food: energy-rich, small, often. Vaccines: flu (yearly), pneumococcus, measles. Smoke out: stove outside/chimney. Chest physio. Plan for infections: come early. Outlook: mostly does not progress, many need less oxygen as they grow.",
     "options": [
      {
       "t": "Energy-rich food in small portions, and weigh him every month",
       "ok": true,
       "why": "The lung grows only if the child grows.",
       "ref": "Bronchiolitis obliterans chapter, manage and populations"
      },
      {
       "t": "Flu and pneumococcal vaccine, and no smoke in the room",
       "ok": true,
       "why": "The next infection should not find him.",
       "ref": "Bronchiolitis obliterans chapter, manage"
      },
      {
       "t": "Honest hope: usually it does not get worse, and many need less oxygen with time",
       "ok": true,
       "why": "Parents can carry what they understand.",
       "ref": "Bronchiolitis obliterans chapter, glance; less oxygen with growth STANDARD"
      },
      {
       "t": "Oxygen beside the wood stove",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could set the house on fire."
      },
      {
       "t": "No other children around him until school",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He needs play too, only no sick visitors."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Still wheezy and on oxygen six weeks after pneumonia: not asthma, but a CT.</b></li><li>CT on breathing out shows the trapped air.</li><li>Oxygen to at least 92–94%, food, vaccines, no smoke.</li><li>Usually it does not progress: tell the parents.</li></ul>"
  });

  add({
   "id": "six-diagnoses-one-man-71m",
   "chapter": "vexas-syndrome",
   "chapterTitle": "VEXAS syndrome",
   "title": "Six specialists, six diagnoses",
   "teaser": "The ear doctor says cartilage. The skin doctor says Sweet. The lung doctor says pneumonia. The eye doctor, the joint doctor and the blood doctor have an opinion as well. He is one man. He has one disease.",
   "specialty": "Medicine / Rheumatology",
   "hue": 262,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Man, One Disease",
   "diagnosis": "VEXAS syndrome (UBA1)",
   "patient": "Man, 71 years, 66 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "38.6 °C",
    "Pulse": "98",
    "BP": "128/74",
    "SpO2": "94%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Nobody has looked at one number which has been wrong in every blood count for two years."
   },
   "objectives": [
    {
     "t": "Lay the pieces side by side",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Notice the size of the red cells",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect him from disease and treatment",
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
   "intro": "<p>For two years he has had <b>fevers, red painful ears, plum-red lumps on the skin</b>. With 30 mg of prednisolone he is well, <b>at 15 mg everything returns</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "On ONE sheet, by date: fever, ear, nose, skin, eye, lung, joints, testicle, clots; steroid dose with each flare; alcohol, vitamin B12, drugs (azathioprine, methotrexate); weight; relatives; infections",
       "a": "<b>12 flares, all at under 20 mg; a leg clot last year without a reason; no alcohol; no methotrexate; family healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "A mutation that comes only late in life, in the blood: not inherited.",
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
       "t": "Ears: is the LOBE spared?; bridge of the nose; voice, breath (windpipe!); skin; eyes; lungs; legs",
       "a": "<b>Both ears purple-red, lobes spared; nose bridge sore; tender plum-red lumps; right eye red; crackles; voice normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The lobe has no cartilage: that is why it stays pale.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, two years side by side",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 8.9; MCV 108, 109, 111; platelets 118,000.</b>",
       "k": "key",
       "why": "Large cells in EVERY count. Nobody had written it down.",
       "sec": "invest"
      },
      {
       "t": "B12, folate, thyroid, liver",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "So the usual reasons for large cells are excluded.",
       "sec": "invest"
      },
      {
       "t": "CRP",
       "tier": 1,
       "tat": 5,
       "a": "<b>142 mg/L; under 5 only with 40 mg.</b>",
       "k": "key",
       "why": "Inflammation that follows the steroid like a shadow.",
       "sec": "invest"
      },
      {
       "t": "Bone marrow",
       "tier": 2,
       "tat": 30,
       "a": "<b>Bubbles (vacuoles) in the young cells.</b>",
       "k": "key",
       "why": "A strong hint. Also look for a preliminary stage of leukaemia.",
       "sec": "invest"
      },
      {
       "t": "Gene test UBA1",
       "tier": 2,
       "tat": 20,
       "a": "<b>Change at the typical place, in the blood cells.</b>",
       "k": "key",
       "why": "This change proves the disease.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lay it together",
     "q": "Ear, skin, eye, lung, fever, clot. How do you go about it?",
     "sec": "pearls",
     "teach": "Man, over 50, inflamed ear/nose cartilage + skin + fever + LARGE red cells + dependent on steroids = VEXAS. Rare in women (gene on X).",
     "options": [
      {
       "t": "Look for ONE disease that explains it all, and look at the red cells",
       "ok": true,
       "why": "With six labels, nobody treats the whole man.",
       "ref": "VEXAS chapter, glance and pearls"
      },
      {
       "t": "Six diseases, six tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He would be ill from the tablets as well."
      },
      {
       "t": "It's old age",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Age does not turn ears purple."
      },
      {
       "t": "A seventh specialist",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Someone must finally hold the threads together."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The overlooked number",
     "q": "MCV 111, B12 and folate normal, no alcohol. Why does it matter here?",
     "sec": "glance",
     "teach": "Inflammation makes cells normal/SMALL. LARGE + inflammation = marrow problem: VEXAS or MDS. Methotrexate/azathioprine can do it too. → marrow + UBA1.",
     "options": [
      {
       "t": "Inflammation usually makes small cells. Large ones point to the marrow: puncture and UBA1 test",
       "ok": true,
       "why": "This number joins blood and inflammation.",
       "ref": "VEXAS chapter, glance, invest and pearls; cell-size rule STANDARD"
      },
      {
       "t": "It does not matter, only Hb counts",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It has been the key for two years."
      },
      {
       "t": "Give iron",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "With lack of iron cells are small."
      },
      {
       "t": "Folic acid, and done",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "His folate is normal, so it cannot help."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The steroid",
     "q": "Under 20 mg everything flares. What now?",
     "sec": "manage",
     "teach": "Steroid calms, but does not heal: lowest dose + steroid-sparing drug (tocilizumab, ruxolitinib, azacitidine: specialist). Methotrexate/azathioprine mostly weak. Fit/high risk: stem cell transplant discussion.",
     "options": [
      {
       "t": "Add a steroid-sparing drug with haematology and rheumatology, and look for the lowest dose",
       "ok": true,
       "why": "Two years on 30 mg cost more than they give.",
       "ref": "VEXAS chapter, manage, drugs and scenarios; agents' ranking STANDARD"
      },
      {
       "t": "60 mg for ever",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Infections and fractures would kill him."
      },
      {
       "t": "Stop prednisolone today",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "After two years his own glands are asleep: a crisis threatens."
      },
      {
       "t": "Ibuprofen in its place",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is too weak, and harms kidneys and stomach."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "New fever",
     "q": "Now 39.4 °C, coughing, and the SpO₂ falls. 'Another flare: more prednisolone!' What do you do?",
     "sec": "presentation",
     "teach": "Fever under steroids: INFECTION first: cultures, X-ray/CT, Pneumocystis, TB, Legionella. Antibiotic within the hour. Many with VEXAS die of infections. On steroid ≥ 20 mg: co-trimoxazole for prevention.",
     "options": [
      {
       "t": "Look for an infection first and treat it: cultures, X-ray, antibiotic now. Do not lower the steroid suddenly",
       "ok": true,
       "why": "A flare can wait for six hours, a sepsis cannot.",
       "ref": "VEXAS chapter, ddx (infection), presentation; infection plan STANDARD"
      },
      {
       "t": "Triple the prednisolone and send him home",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With an infection it can be fatal."
      },
      {
       "t": "Wait two days to see",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He has hardly any defence."
      },
      {
       "t": "Only paracetamol",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It hides the last warning sign."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect him",
     "multi": true,
     "q": "What belongs to his care from now on? Select all.",
     "sec": "manage",
     "teach": "Clots: common; with a clot without a reason: thinner. Vaccines (NO live ones). Bones, sugar, stomach. Co-trimoxazole. Transfusion as needed. Windpipe: hoarse, whistling = emergency. Not inherited: calm the children.",
     "options": [
      {
       "t": "A blood thinner after the clot without a reason, as further clots are frequent",
       "ok": true,
       "why": "Check platelets regularly while on it.",
       "ref": "VEXAS chapter, presentation and scenarios"
      },
      {
       "t": "Vaccines without live germs, protection for the bones, and prevention of Pneumocystis",
       "ok": true,
       "why": "It is mostly complications that kill, not the ears.",
       "ref": "VEXAS chapter, manage; prevention STANDARD"
      },
      {
       "t": "Tell his children: it is not inherited",
       "ok": true,
       "why": "The change arose late, in his blood cells only.",
       "ref": "VEXAS chapter, glance; inheritance STANDARD"
      },
      {
       "t": "A live vaccine against shingles",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "With so much steroid it can make him ill."
      },
      {
       "t": "Tell him it is imagination",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He has waited two years for a name."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Older man, red ears, fever, skin lumps, LARGE red cells: one disease.</b></li><li>Marrow with bubbles, UBA1 test.</li><li>Steroid-sparing drug; never stop steroids suddenly.</li><li>Fever: infection first, flare second.</li></ul>"
  });

  add({
   "id": "the-boy-who-fell-at-the-goal-15m",
   "chapter": "coronary-artery-anomalies",
   "chapterTitle": "Coronary artery anomalies and myocardial bridging",
   "title": "He fell WHILE running",
   "teaser": "A 15-year-old boy collapses in the middle of a sprint, and gets up again. The ECG is normal, the ultrasound 'normal'. 'He hadn't eaten breakfast.' One small word in his story should keep you from signing him fit.",
   "specialty": "Cardiology / Sports medicine",
   "hue": 214,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "While, Not After",
   "diagnosis": "Coronary artery arising from the wrong side of the aorta",
   "patient": "Boy, 15 years, 56 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "64",
    "BP": "112/68",
    "SpO2": "98%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next collapse may be the last. It comes under the greatest strain: in a final."
   },
   "objectives": [
    {
     "t": "Tell 'while' from 'after'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Go on looking when the ECG is normal",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Say no in such a way that he accepts it",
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
   "intro": "<p>On Saturday there is a <b>football final</b>. His father wants <b>a certificate that he may play</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exactly: WHILE running or after stopping, standing?; warning, heart racing, chest pain; how long, injury, colour, twitching; before; relatives: sudden death, drowned, under 50; pills, energy drinks; fever lately",
       "a": "<b>In the middle of the sprint, no warning, struck his face; twice before 'a pressure on the chest' when running uphill; an uncle drowned at 19.</b>",
       "k": "key",
       "min": 1,
       "why": "No arms put out: he was unconscious BEFORE he hit the ground.",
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
       "t": "Pressure lying and standing; murmur lying, standing, on pressing; pulses in arms and groin; body shape, joints",
       "a": "<b>All normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A healthy boy, that is what makes it so treacherous.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG at rest, read precisely",
       "tier": 1,
       "tat": 5,
       "a": "<b>Normal: no thick heart, no long QT, no early wave.</b>",
       "k": "key",
       "why": "At rest this disease is invisible.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound: ask for BOTH coronary origins",
       "tier": 1,
       "tat": 20,
       "a": "<b>Muscle normal. Second look: left coronary not where it should be.</b>",
       "k": "key",
       "why": "The first examiner had looked at the muscle only.",
       "sec": "invest"
      },
      {
       "t": "CT of the coronary arteries",
       "tier": 2,
       "tat": 30,
       "a": "<b>The LEFT artery arises from the right side, slit-like, and runs between the aorta and the lung artery.</b>",
       "k": "key",
       "why": "Under effort both great vessels swell, and squeeze it.",
       "sec": "invest"
      },
      {
       "t": "Exercise ECG, only with a team and a defibrillator, after the CT",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not carried out: the CT is enough.</b>",
       "k": "key",
       "why": "A normal exercise test would NOT clear him.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The little word",
     "q": "What makes this faint more dangerous than most others?",
     "sec": "scenarios",
     "teach": "WHILE running = heart until proven otherwise. AFTER stopping, standing, warm, with nausea = usually harmless. Red: no warning, injury, chest pain on effort, sudden death in the family (also 'drowned', 'car').",
     "options": [
      {
       "t": "It came WHILE running, without a warning, and there was chest pain on effort before",
       "ok": true,
       "why": "While, not after: one word, two worlds.",
       "ref": "Coronary anomalies chapter, presentation, scenarios and pearls; faint rule STANDARD"
      },
      {
       "t": "That he had not had breakfast",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It explains no blow to the face in the sprint."
      },
      {
       "t": "That he is 15",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Most who faint at 15 are healthy, he is not."
      },
      {
       "t": "Nothing, boys fall down",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The uncle has 'only drowned' as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Normal ECG",
     "q": "ECG normal, ultrasound 'normal'. The father smiles. What do you say?",
     "sec": "pearls",
     "teach": "Normal resting ECG does NOT exclude it. Ask for origins of both coronaries on echo → CT/MRI. Also: HCM, ARVC, long QT, CPVT, myocarditis.",
     "options": [
      {
       "t": "It is good news, but not enough: we must see where the heart arteries arise. A CT, before he runs again",
       "ok": true,
       "why": "The question was not asked, so it was not answered.",
       "ref": "Coronary anomalies chapter, glance, Bhutan note, invest and pearls"
      },
      {
       "t": "Then he may play",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would be a signature under a gamble."
      },
      {
       "t": "Again in a year",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The final is on Saturday."
      },
      {
       "t": "Give magnesium against it",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Magnesium moves no artery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The finding",
     "q": "Left artery from the right side, running between the two great vessels. How dangerous is this, and what helps?",
     "sec": "glance",
     "teach": "LEFT from the right side, between the vessels: high risk → operation, even without symptoms. RIGHT from the left side, no symptoms, adult: test for lack of blood, decide case by case.",
     "options": [
      {
       "t": "High risk: no effort now, and an operation that gives the artery its own free opening",
       "ok": true,
       "why": "After that, many can do sport again.",
       "ref": "Coronary anomalies chapter, glance, manage and scenarios; return to sport STANDARD"
      },
      {
       "t": "A stent in the slit",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is squeezed from outside: the stent could break."
      },
      {
       "t": "Aspirin, and carry on",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The artery is not blocked by a clot, but squeezed."
      },
      {
       "t": "Harmless variant",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "For the RIGHT one often true, for the LEFT one not."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Saturday",
     "q": "The father: 'One last match! It is the final!' What do you say?",
     "sec": "manage",
     "teach": "Clear, short, to BOTH: 'No sport until the operation: not training, not running for the bus. It could kill him.' Write it, name to the club/school. Walk is allowed. Offer him a role: coach's bench. Teach family CPR.",
     "options": [
      {
       "t": "'No. Not this match. His heart could stop on the field. After the operation we will talk about football again'",
       "ok": true,
       "why": "He weeps. He will be able to.",
       "ref": "Coronary anomalies chapter, scenarios; wording STANDARD"
      },
      {
       "t": "'Only the second half'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The artery does not count the minutes."
      },
      {
       "t": "'Do as you think'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They need a doctor now, not a shrug."
      },
      {
       "t": "A certificate with 'at own risk'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A 15-year-old cannot bear this risk."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others",
     "multi": true,
     "q": "Three further coronary stories. Which statements are correct? Select all.",
     "sec": "scenarios",
     "teach": "Bridge: artery dips into the muscle: beta-blocker, NO nitrate, no stent. Baby 2–3 months, sweats and cries when drinking, large heart = ALCAPA: infarct in a baby: operation. School/club: defibrillator + CPR save whoever was missed.",
     "options": [
      {
       "t": "Angina with an artery that dips into the muscle: bisoprolol helps, nitrate makes it worse",
       "ok": true,
       "why": "Slower pulse, longer rest, more blood.",
       "ref": "Coronary anomalies chapter, manage, drugs, scenarios and pearls"
      },
      {
       "t": "A baby who sweats and screams while drinking, with a large heart: the left artery may arise from the lung artery",
       "ok": true,
       "why": "It is a heart attack at the breast.",
       "ref": "Coronary anomalies chapter, presentation and populations"
      },
      {
       "t": "A defibrillator at the football ground, and people who know how to press",
       "ok": true,
       "why": "Not everyone will faint beforehand and get up again.",
       "ref": "Coronary anomalies chapter; prevention STANDARD"
      },
      {
       "t": "Every child needs a coronary CT before sport",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "A question about fainting and family finds more, without rays."
      },
      {
       "t": "A stent helps every bridge",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It may break or tear the vessel."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fainting WHILE running is the heart until proven otherwise.</b></li><li>A normal ECG and a quick ultrasound do not clear him.</li><li>Left artery from the wrong side: no sport, operation.</li><li>Muscle bridge: beta-blocker, no nitrate, no stent.</li></ul>"
  });

  add({
   "id": "water-that-is-not-water-41m",
   "chapter": "pulmonary-alveolar-proteinosis",
   "chapterTitle": "Pulmonary alveolar proteinosis (PAP)",
   "title": "Three months of furosemide",
   "teaser": "His lungs are white on the picture, so he gets water tablets. For three months. He gets thinner, drier, and no less breathless. His heart is perfectly healthy. What fills his lungs is not water.",
   "specialty": "Chest medicine",
   "hue": 188,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Milk in the Lung",
   "diagnosis": "Autoimmune pulmonary alveolar proteinosis",
   "patient": "Man, 41 years, 63 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "88%",
    "RR": "22",
    "BP": "102/64",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His lung scavengers no longer work. That means: he is drowning slowly, and germs have an easy time."
   },
   "objectives": [
    {
     "t": "Doubt 'water' when the heart is healthy",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the pattern and prove it with one blood test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know a treatment that sounds unbelievable",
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
   "intro": "<p>For ten months he has become <b>slowly more breathless, coughing up a little whitish stuff</b>. <b>No fever, no swelling, he can lie flat.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pace; lying flat, night; swelling; dust: stone, sand, metal, cement, how many years; smoking; HIV, blood disease, steroid; fever, weight; furosemide: better?; birds, hay; earlier TB",
       "a": "<b>Ten months, sleeps flat; tiler, 6 years, dry cutting; 20 cigarettes; no fever; furosemide: only dizzy.</b>",
       "k": "key",
       "min": 1,
       "why": "Water on the lung gets better within hours with furosemide. His did not in three months.",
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
       "t": "Neck veins, legs, heart, lungs: how much crackling?; fingers; pressure on standing; nodes, spleen",
       "a": "<b>Veins flat; no swelling; only a few crackles; pressure falls to 86 on standing.</b>",
       "k": "key",
       "min": 1,
       "why": "White lungs on the picture, but hardly a sound: this mismatch is typical.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "NT-proBNP and heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>40 pg/mL; heart normal.</b>",
       "k": "key",
       "why": "This would have saved three months.",
       "sec": "invest"
      },
      {
       "t": "CT with thin slices",
       "tier": 2,
       "tat": 20,
       "a": "<b>Milky-grey areas with a fine net in them, sharply bounded, like crazy paving.</b>",
       "k": "key",
       "why": "Also in Pneumocystis, bleeding, one cancer: the pattern is not a proof.",
       "sec": "invest"
      },
      {
       "t": "Wash of the lung (bronchoscopy)",
       "tier": 2,
       "tat": 30,
       "a": "<b>Fluid like milk; PAS stain positive; no germs, no TB, no Nocardia, no cancer cells.</b>",
       "k": "key",
       "why": "One sees it in the glass with the naked eye.",
       "sec": "invest"
      },
      {
       "t": "Antibody against GM-CSF in the blood",
       "tier": 2,
       "tat": 10,
       "a": "<b>Strongly positive.</b>",
       "k": "key",
       "why": "Proves the autoimmune form, about 9 of 10.",
       "sec": "invest"
      },
      {
       "t": "Blood count, HIV",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal; negative.</b>",
       "k": "key",
       "why": "A blood disease can cause it as well: not here.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Water?",
     "q": "White lungs, but flat veins, normal heart, NT-proBNP 40. What do you do with the furosemide?",
     "sec": "ddx",
     "teach": "No heart cause = STOP furosemide, let him drink. A treatment that has not helped in 3 days is a question, not a reason for 3 months.",
     "options": [
      {
       "t": "Stop it, and begin anew: this is not water from the heart",
       "ok": true,
       "why": "The healthy heart was on the table from the beginning.",
       "ref": "Alveolar proteinosis chapter, ddx and pearls; stopping rule STANDARD"
      },
      {
       "t": "Double the dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He already gets dizzy on standing."
      },
      {
       "t": "Add digoxin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His heart is healthy and needs no digoxin."
      },
      {
       "t": "Prednisolone on trial",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In this disease it helps little, and invites germs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why milk",
     "q": "What is in his air sacs, and why?",
     "sec": "glance",
     "teach": "Lungs make surfactant (soapy film). Scavenger cells clear it away; GM-CSF switches them on. Antibody blocks GM-CSF → film piles up. Also after dust or in blood disease.",
     "options": [
      {
       "t": "The lung's own film. The scavengers that clear it away are switched off by an antibody",
       "ok": true,
       "why": "Nobody carries the rubbish away.",
       "ref": "Alveolar proteinosis chapter, glance; mechanism STANDARD"
      },
      {
       "t": "Milk that he inhaled",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The fluid only looks like milk."
      },
      {
       "t": "Pus",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "No fever, no germs, and few white cells."
      },
      {
       "t": "Cement from his work",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Dust can contribute, but this is protein."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The wash",
     "q": "At rest his oxygen in the blood is 54 mmHg. What is the treatment for the severe form?",
     "sec": "manage",
     "teach": "PaO₂ under 60 mmHg/8 kPa at rest: whole lung lavage: anaesthesia, tube with two channels: one lung breathes, the other is washed with 10–20 L warm saline until clear. Other side days later. Expert centre.",
     "options": [
      {
       "t": "Under anaesthesia wash one lung with litres of warm salt water until it runs clear, while the other breathes. Refer him",
       "ok": true,
       "why": "It sounds unbelievable, and often helps for years.",
       "ref": "Alveolar proteinosis chapter, glance, Bhutan note, manage and scenarios; volumes STANDARD"
      },
      {
       "t": "More antibiotics",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "There is nothing to kill."
      },
      {
       "t": "Lung transplant next week",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is the last way, and rarely needed."
      },
      {
       "t": "He should drink much milk",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not get into the lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another way",
     "q": "A second patient has mild symptoms, SpO₂ 95%, the same antibody. What fits?",
     "sec": "scenarios",
     "teach": "Mild: watch, lung function every 3–6 months; some clear by themselves. Or inhale GM-CSF (molgramostim): wakes the scavengers. Secondary form: treat the blood disease, end the dust.",
     "options": [
      {
       "t": "Observe with checks, or inhaled GM-CSF, which wakes up the scavengers again",
       "ok": true,
       "why": "Some heal without any treatment.",
       "ref": "Alveolar proteinosis chapter, glance, manage and scenarios; interval STANDARD"
      },
      {
       "t": "Wash him too, at once",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "An anaesthetic for mild symptoms is too much."
      },
      {
       "t": "Chemotherapy",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This disease is not a cancer."
      },
      {
       "t": "Prednisolone 60 mg for a year",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It brings infections, and rarely benefit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stay alert",
     "multi": true,
     "q": "What do you put into his plan? Select all.",
     "sec": "manage",
     "teach": "Fever/nodules/head pain: Nocardia, TB, fungus: culture, also brain. No smoke, no dust: wet cutting, mask, better another job. Vaccines. Oxygen until the wash. Again breathless: wash again.",
     "options": [
      {
       "t": "Fever or new spots on the lung: look for Nocardia, TB and fungi at once",
       "ok": true,
       "why": "Without scavengers, unusual germs come.",
       "ref": "Alveolar proteinosis chapter, manage, scenarios and pearls"
      },
      {
       "t": "Stop smoking, and no more dry cutting of stone",
       "ok": true,
       "why": "Smoke and dust are more rubbish for idle scavengers.",
       "ref": "Alveolar proteinosis chapter, manage; dust protection STANDARD"
      },
      {
       "t": "Lung function and oxygen regularly, as it can come back",
       "ok": true,
       "why": "Then one simply washes again.",
       "ref": "Alveolar proteinosis chapter, manage; follow-up STANDARD"
      },
      {
       "t": "Furosemide in reserve, just in case",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It harmed him for three months."
      },
      {
       "t": "Once washed, healed for ever",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The antibody is still there."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>White lungs, few sounds, healthy heart: it is not water.</b></li><li>CT like crazy paving, wash like milk, GM-CSF antibody.</li><li>Severe: wash the whole lung. Mild: observe or inhaled GM-CSF.</li><li>Fever: think of Nocardia, TB and fungi.</li></ul>"
  });
})();
