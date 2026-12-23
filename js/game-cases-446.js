/* Clinical Quest cases, set 446 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: eyes, ears and nose.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "otitis-diabetic-skull-base-facial-droop-granulation",
   "chapter": "otitis-adult",
   "chapterTitle": "Otitis Externa and Otitis Media — Adults",
   "title": "The earache that will not let him sleep",
   "teaser": "A 68-year-old man with diabetes from Gelephu has had earache for six weeks. He has had three courses of amoxicillin and many ear drops. The pain wakes him every night. Now his face droops on that side.",
   "specialty": "ENT",
   "hue": 70,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Deeper Than the Ear",
   "diagnosis": "Malignant otitis externa (skull-base infection) with facial palsy",
   "patient": "Man, 68 (66 kg)",
   "setting": "Hospital, Gelephu",
   "vitals": {
    "Temp": "37.6 °C",
    "Pulse": "92",
    "Glucose": "312 mg/dL",
    "ESR": "96 mm/h"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The infection is moving along the base of his skull."
   },
   "objectives": [
    {
     "t": "Recognise the deep infection",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat strongly and long",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep ordinary ears simple",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight- or life-saving care."
    }
   ],
   "intro": "<p>Diabetes, <b>night pain for 6 weeks</b>, a discharging ear and <b>facial droop</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain at night, discharge, cotton buds, water, hearing, swallowing, voice, vision, drugs",
       "a": "<b>Deep pain worst at night; green discharge; had the ear syringed 7 weeks ago; hoarse for 3 days; swallows with effort; insulin often missed.</b>",
       "k": "key",
       "min": 1,
       "why": "Night pain out of proportion in a diabetic is the clue; hoarseness and swallowing show more nerves are affected.",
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
       "t": "Canal, drum, face, palate, tongue, neck, mastoid, temperature",
       "a": "<b>Red granulation tissue on the floor of the canal; drum intact; right face weak including forehead; palate weak on the right; mastoid not tender.</b>",
       "k": "key",
       "min": 1,
       "why": "Granulation at the bony join is the classic sign; several weak nerves mean skull-base spread.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ESR, CRP, HbA1c, creatinine, deep swab and biopsy",
       "tier": 1,
       "tat": 40,
       "a": "<b>ESR 96; CRP 88; HbA1c 11%; creatinine 1.1; swab sent; biopsy sent.</b>",
       "k": "key",
       "why": "A high ESR follows the disease; biopsy excludes a cancer that looks the same.",
       "sec": "invest"
      },
      {
       "t": "CT of the temporal bone",
       "tier": 2,
       "tat": 60,
       "a": "<b>Bone eaten away at the skull base.</b>",
       "k": "key",
       "why": "This confirms osteomyelitis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is this?",
     "sec": "complications",
     "teach": "Diabetes + severe night pain + granulation + cranial nerve palsy + high ESR = malignant (necrotising) otitis externa: Pseudomonas skull-base osteomyelitis. Exclude cancer by biopsy.",
     "options": [
      {
       "t": "Malignant otitis externa: infection of the skull base",
       "ok": true,
       "why": "Diabetes, granulations and weak nerves.",
       "ref": "Otitis chapter, complications"
      },
      {
       "t": "Simple swimmer's ear",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Simple cases settle in a week, and never weaken the face."
      },
      {
       "t": "Bell's palsy",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The ear discharge and other weak nerves exclude it."
      },
      {
       "t": "Mastoiditis",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "The mastoid is not tender, and the drum is intact."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Three courses of amoxicillin have failed. Why, and what now?",
     "sec": "drugs",
     "teach": "Pseudomonas: resistant to amoxicillin. Ciprofloxacin 750 mg twice daily (or 400 mg IV 8-hourly) ± pip-taz or ceftazidime, by culture, for 6–8 weeks (duration STANDARD).",
     "options": [
      {
       "t": "It is Pseudomonas: high-dose ciprofloxacin by culture, with IV cover at first, for at least 6 weeks",
       "ok": true,
       "why": "Amoxicillin never touches Pseudomonas, and bone needs weeks.",
       "ref": "Otitis chapter, drugs; duration STANDARD"
      },
      {
       "t": "A fourth course of amoxicillin",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It has no action on Pseudomonas."
      },
      {
       "t": "Ciprofloxacin for 5 days",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Bone infection would return at once."
      },
      {
       "t": "Stronger steroid drops only",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Steroid lets it spread deeper."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Also",
     "multi": true,
     "q": "What else is part of his treatment? Select all.",
     "sec": "populations",
     "teach": "Strict glucose control, cleaning of the ear, ENT and imaging follow-up, pain relief, protect the eye with facial palsy, swallow check.",
     "options": [
      {
       "t": "Insulin for tight glucose control",
       "ok": true,
       "why": "High glucose disables the white cells.",
       "ref": "Otitis chapter, populations"
      },
      {
       "t": "ENT referral, repeated cleaning, and biopsy result chased",
       "ok": true,
       "why": "Cancer of the canal looks just like this.",
       "ref": "Otitis chapter, complications; biopsy STANDARD"
      },
      {
       "t": "Check his swallowing and protect his open eye",
       "ok": true,
       "why": "His palate is weak, and the eye cannot close.",
       "ref": "STANDARD (not in chapter): lower cranial nerve palsy"
      },
      {
       "t": "Syringe the ear again",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Syringing started it, and water spreads it."
      },
      {
       "t": "Wide surgery to remove all the bone first",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Long antibiotics are the main treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to stop",
     "q": "After 6 weeks he has no pain. How do you know that he is cured?",
     "sec": "invest",
     "teach": "ESR/CRP back to normal and imaging improved; pain relief alone is not enough. Relapse is common: follow for a year (STANDARD).",
     "options": [
      {
       "t": "ESR normal, scan improving and no pain; then follow for a year",
       "ok": true,
       "why": "Pain goes long before the bone heals.",
       "ref": "STANDARD (not in chapter): necrotising otitis follow-up"
      },
      {
       "t": "Pain gone: stop today",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Many relapse weeks after an early stop."
      },
      {
       "t": "Dry ear canal: stop today",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The disease is in the bone, not in the canal."
      },
      {
       "t": "Never stop",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It is a long course, not a lifelong one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Simple ear",
     "scene": "<p>Next: a <b>24-year-old</b> swimmer has an itchy, painful canal for 3 days. Pulling the ear hurts. He is well, with no diabetes.</p>",
     "q": "Treatment?",
     "sec": "manage",
     "teach": "Clean the canal, topical treatment for 7 days (chloramphenicol ointment, STG, or antibiotic–steroid drops), pain relief, keep dry. No oral antibiotics. Drops: ciprofloxacin if the drum may be perforated.",
     "options": [
      {
       "t": "Dry-mop the canal, topical antibiotic for 7 days, pain relief, keep water out",
       "ok": true,
       "why": "Topical treatment gives far higher levels than tablets.",
       "ref": "Otitis chapter, section A"
      },
      {
       "t": "Oral amoxicillin for 10 days",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It misses the usual germs, and tablets are not needed."
      },
      {
       "t": "Gentamicin drops without looking at the drum",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "They can deafen him if the drum has a hole."
      },
      {
       "t": "Cotton buds every day",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Cotton buds cause the problem."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Diabetes + ear pain that wakes at night + granulations or a weak nerve = skull-base infection.</b></li><li>Pseudomonas: ciprofloxacin for at least 6 weeks, not amoxicillin.</li><li>Biopsy to exclude cancer. Follow ESR, not only pain.</li><li>Simple swimmer's ear: clean and topical drops for 7 days.</li></ul>"
  });

  add({
   "id": "epistaxis-warfarin-posterior-foley-asleep-hypoxia",
   "chapter": "epistaxis-adult",
   "chapterTitle": "Epistaxis (Nosebleed) — Adults",
   "title": "The blood that runs down his throat",
   "teaser": "A 71-year-old man from Phobjikha takes warfarin for atrial fibrillation. His nose has bled for four hours. He is lying flat with his head tipped back, pinching the bony top of his nose and swallowing blood. The front pack is soaked.",
   "specialty": "ENT / Emergency",
   "hue": 355,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lean Forward",
   "diagnosis": "Posterior nosebleed on over-anticoagulation",
   "patient": "Man, 71 (68 kg)",
   "setting": "District hospital",
   "vitals": {
    "BP": "168/94",
    "Pulse": "108",
    "SpO2": "95%",
    "Hb": "9.4 g/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He is swallowing litres and may choke."
   },
   "objectives": [
    {
     "t": "Do first aid right",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find and stop the back bleed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Manage the blood thinner",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight- or life-saving care."
    }
   ],
   "intro": "<p>Bleeding for <b>4 hours</b> on <b>warfarin</b>, soaking the front pack and running down the throat.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Side, amount, warfarin dose, INR, other drugs, fall, liver, previous bleeds, blocked nose",
       "a": "<b>Right side, now both; about a cupful in the last hour; new antibiotic (co-trimoxazole) 5 days ago; no injury; no blocked nose or lumps before.</b>",
       "k": "key",
       "min": 1,
       "why": "Co-trimoxazole raises the INR; a one-sided blocked nose would suggest a tumour.",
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
       "t": "Front of the nose after clearing clots, throat, pulse, skin, lips",
       "a": "<b>No bleeding point in front; fresh blood runs down the back wall of the throat; bruises on the arms; no spider veins on the lips.</b>",
       "k": "key",
       "min": 1,
       "why": "Blood running down the throat past a front pack is a posterior bleed; bruises show over-anticoagulation.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "INR, Hb, group and save",
       "tier": 1,
       "tat": 20,
       "a": "<b>INR 6.8; Hb 9.4.</b>",
       "k": "key",
       "why": "The high INR explains why it will not stop; Hb falls further later.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>AF, 108, no ischaemia.</b>",
       "k": "key",
       "why": "Anaemia and stress can hurt his heart.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First aid",
     "q": "What do you change at once?",
     "sec": "manage",
     "teach": "Sit up, lean forward, spit out blood; pinch the soft lower third firmly for 10 minutes without peeking. Not the bony bridge. Clear clots, then vasoconstrictor on cotton.",
     "options": [
      {
       "t": "Sit up and lean forward, pinch the soft part for 10 minutes, spit out the blood",
       "ok": true,
       "why": "Blood stays out of the airway, and pressure is on the right place.",
       "ref": "Epistaxis chapter, first aid"
      },
      {
       "t": "Keep him flat to calm him",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "He swallows and can inhale the blood."
      },
      {
       "t": "Pinch the bony top harder",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "The vessels are in the soft part."
      },
      {
       "t": "Blow his nose repeatedly",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It restarts bleeding after the clots are cleared."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where",
     "q": "Bleeding continues from behind the front pack. What do you do?",
     "sec": "manage",
     "teach": "Posterior bleed: posterior pack or Foley catheter balloon (10–15 mL of saline, STANDARD) under ENT guidance with an anterior pack; admit and monitor oxygen and heart rhythm.",
     "options": [
      {
       "t": "Foley catheter with the balloon in the back of the nose, a front pack, and ENT now",
       "ok": true,
       "why": "It presses on the back vessel that the front pack cannot reach.",
       "ref": "Epistaxis chapter, posterior bleeding; volume STANDARD"
      },
      {
       "t": "A second front pack on top",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It cannot reach the back."
      },
      {
       "t": "Burn both sides of the septum with silver nitrate",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It misses the vessel, and can cause a hole."
      },
      {
       "t": "Inflate the balloon with 60 mL",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It tears the nose and blocks his breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warfarin",
     "q": "INR is 6.8 with major bleeding. How do you reverse it?",
     "sec": "populations",
     "teach": "Life-threatening or uncontrolled: vitamin K 5–10 mg IV + prothrombin complex (or FFP 15 mL/kg = about 1 L). Otherwise local treatment first. Stop co-trimoxazole.",
     "options": [
      {
       "t": "Vitamin K 5–10 mg IV and prothrombin complex or FFP; stop co-trimoxazole and warfarin",
       "ok": true,
       "why": "He has bled for 4 hours and has a fall in Hb.",
       "ref": "Epistaxis chapter, populations; doses STANDARD"
      },
      {
       "t": "Only miss tonight's tablet",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "INR would stay high for days."
      },
      {
       "t": "Tranexamic acid tablets only",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "They do not correct the INR."
      },
      {
       "t": "Protamine",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It reverses heparin, not warfarin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "That night",
     "multi": true,
     "q": "He is admitted with packs on both sides. What do you watch for? Select all.",
     "sec": "complications",
     "teach": "Posterior pack: hypoxia and slow heart, especially in sleep; toxic shock; displaced pack blocking the airway. SpO₂ and heart monitoring, no sedatives, antibiotics while packed (STG), remove within 2–3 days.",
     "options": [
      {
       "t": "Oxygen level and heart rhythm all night",
       "ok": true,
       "why": "A pack can block breathing and slow the heart.",
       "ref": "Epistaxis chapter, posterior bleeding"
      },
      {
       "t": "Fever, rash and low pressure: toxic shock",
       "ok": true,
       "why": "Packs can grow toxin-producing staphylococcus.",
       "ref": "Epistaxis chapter, complications; signs STANDARD"
      },
      {
       "t": "A sleeping tablet so that he rests",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "With a blocked nose it can stop his breathing."
      },
      {
       "t": "Leave the packs for 10 days",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Packs stay in for only 2–3 days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One-sided",
     "scene": "<p>Next: a <b>48-year-old</b> man has had small bleeds only from the <b>left</b> nostril for 2 months. His left nose is blocked, and his left ear feels full.</p>",
     "q": "What do you suspect?",
     "sec": "ddx",
     "teach": "One-sided recurrent bleeding + blockage + ear fullness (or neck node): nasopharyngeal or sinonasal cancer. ENT endoscopy and biopsy.",
     "options": [
      {
       "t": "A tumour of the nose or nasopharynx: ENT endoscopy soon",
       "ok": true,
       "why": "Three one-sided signs belong together.",
       "ref": "Epistaxis chapter, differential"
      },
      {
       "t": "Dry air; petroleum jelly",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Dry air does not block one side and one ear."
      },
      {
       "t": "Cauterise blindly",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It would delay the diagnosis."
      },
      {
       "t": "Antihistamine for allergy",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Allergy affects both sides, and does not bleed for months."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sit up, lean forward, pinch the soft part for 10 minutes.</b></li><li>Blood down the throat past a front pack = posterior: balloon, ENT, admit.</li><li>On warfarin with major bleeding: vitamin K + prothrombin complex or FFP. Check the new antibiotic.</li><li>One-sided, blocked, months: look for cancer.</li></ul>"
  });

  add({
   "id": "redeye-lime-splash-construction-irrigate-first",
   "chapter": "redeye-adult",
   "chapterTitle": "Red Eye: Conjunctivitis, Keratitis & Acute Glaucoma — Adults",
   "title": "White powder in both eyes",
   "teaser": "A 26-year-old construction worker in Thimphu had wet lime splash into his eyes twenty minutes ago. His friends wiped his face and hurried him to hospital. The registration clerk asks for his ID card, and the nurse is looking for the vision chart.",
   "specialty": "Ophthalmology / Emergency",
   "hue": 195,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Water Before Paper",
   "diagnosis": "Severe alkali burn of both eyes",
   "patient": "Man, 26",
   "setting": "Emergency department",
   "vitals": {
    "pH": "9.5 (both eyes)",
    "Pain": "9/10",
    "Vision": "blurred",
    "BP": "138/84"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Alkali keeps melting through the eye until it is washed out."
   },
   "objectives": [
    {
     "t": "Irrigate first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Remove every particle",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent blindness",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight- or life-saving care."
    }
   ],
   "intro": "<p><b>Lime</b> in both eyes for <b>20 minutes</b>, and no washing yet.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "While washing: what chemical, when, first aid, contact lenses, allergy, glasses",
       "a": "<b>Wet cement and lime; 20 minutes ago; wiped with a dry cloth; no contact lenses; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Alkali goes deeper than acid; every question is asked while the water runs.",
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
       "t": "After pH is normal: turn the lids inside out, cornea, white of the eye, vision",
       "a": "<b>Grains of lime under both upper lids; hazy cornea on the right; white, bloodless area beside the right cornea; vision 6/60 right, 6/18 left.</b>",
       "k": "key",
       "min": 1,
       "why": "Grains keep releasing alkali; a white bloodless area means that the healing cells are dead.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "pH paper in the lower lid",
       "tier": 1,
       "tat": 1,
       "a": "<b>9.5 at the start; 7.2 after an hour of washing.</b>",
       "k": "key",
       "why": "Only pH tells you when to stop, then check again after 5–10 minutes.",
       "sec": "invest"
      },
      {
       "t": "Fluorescein",
       "tier": 1,
       "tat": 3,
       "a": "<b>Whole right cornea stains; half of the left.</b>",
       "k": "key",
       "why": "It shows the size of the burn.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "He reaches the door. What do you do first?",
     "sec": "manage",
     "teach": "Chemical injury: irrigate immediately with saline or clean water for at least 30 minutes, before registration, vision or examination. Anaesthetic drops help.",
     "options": [
      {
       "t": "Wash both eyes at once with litres of water or saline, with anaesthetic drops",
       "ok": true,
       "why": "Each second of contact destroys more cornea.",
       "ref": "Red eye chapter, chemical injury"
      },
      {
       "t": "Register him and test vision",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "These wait; the burn does not."
      },
      {
       "t": "Neutralise with vinegar",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The reaction makes heat and burns more."
      },
      {
       "t": "Antibiotic ointment and an eye pad",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It seals the alkali inside the eye."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "You have washed for 30 minutes. pH is 8.4. What do you do?",
     "sec": "manage",
     "teach": "Continue until pH is neutral (7.0–7.4), recheck 5–10 min after stopping. Sweep the fornices and evert the upper lids: lime particles are the reason it stays alkaline.",
     "options": [
      {
       "t": "Turn the lids inside out, remove every grain with a wet cotton bud, and keep washing until pH is about 7.2",
       "ok": true,
       "why": "Hidden lime keeps the pH high.",
       "ref": "Red eye chapter, chemical injury; pH target STANDARD"
      },
      {
       "t": "Stop: 30 minutes is enough",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "30 minutes is the minimum, not the end."
      },
      {
       "t": "Wash more, without turning the lids",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The grains would stay there."
      },
      {
       "t": "Stop, as the pain is less",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The anaesthetic drops took the pain away."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Severity",
     "q": "The right eye is hazy with a white, bloodless edge. The nurse says, 'Good, it is not red.' Your view?",
     "sec": "presentation",
     "teach": "White ischaemic limbus = severe: loss of stem cells, risk of melting and scarring. A white eye after alkali is worse than a red one (STANDARD).",
     "options": [
      {
       "t": "This is worse than redness: the blood supply and healing cells are dead; same-day eye surgeon",
       "ok": true,
       "why": "Without these cells the cornea cannot heal.",
       "ref": "STANDARD (not in chapter): grading of chemical burns"
      },
      {
       "t": "It is healing, as redness has gone",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Pale means that the vessels are dead."
      },
      {
       "t": "Send him home with drops",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could lose the eye within days."
      },
      {
       "t": "Laser today",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Laser has no role in a fresh burn."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "multi": true,
     "q": "What starts today, with the eye team? Select all.",
     "sec": "manage",
     "teach": "Antibiotic drops, dilating drop for pain, lubricants without preservative, oral analgesia; steroid drops early only by the eye team; watch eye pressure. No anaesthetic drops to take home. (STANDARD)",
     "options": [
      {
       "t": "Antibiotic and lubricant drops, a dilating drop for pain, and eye pressure checks",
       "ok": true,
       "why": "These prevent infection and pain, and pick up glaucoma.",
       "ref": "STANDARD (not in chapter): chemical burn care"
      },
      {
       "t": "Daily review by the eye team, with pain tablets",
       "ok": true,
       "why": "Melting and infection can start on any day.",
       "ref": "STANDARD (not in chapter): chemical burn care"
      },
      {
       "t": "Anaesthetic drops to take home",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "They stop the cornea from healing and can melt it."
      },
      {
       "t": "Pad both eyes and review in a week",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "The eye must be seen daily."
      },
      {
       "t": "Traditional milk drops",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "They bring infection to a raw cornea."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Workmates",
     "q": "What do you tell the site manager?",
     "sec": "manage",
     "teach": "Eye goggles, clean water point or eyewash bottles on site, wash first for 30 minutes, then travel while washing.",
     "options": [
      {
       "t": "Goggles for all, water ready at the site, and wash for 30 minutes before anyone travels",
       "ok": true,
       "why": "The first minutes decide sight.",
       "ref": "Red eye chapter, chemical injury; prevention STANDARD"
      },
      {
       "t": "Drive to hospital at once and wash there",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Twenty minutes of burning is lost."
      },
      {
       "t": "Keep vinegar at the site",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Neutralising burns the eye."
      },
      {
       "t": "Wipe the eyes with a dry cloth",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It grinds the lime into the cornea."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Chemical in the eye: water first, everything else later.</b> At least 30 min, until pH is about 7.2.</li><li>Turn the lids and remove every grain.</li><li>A <b>white</b> eye after alkali is worse than a red one.</li><li>No anaesthetic drops to take home. Goggles and water at every site.</li></ul>"
  });

  add({
   "id": "keratitis-paddy-leaf-steroid-drops-feathery",
   "chapter": "keratitis",
   "chapterTitle": "Keratitis and Corneal Ulcer",
   "title": "The red-eye drops from the shop",
   "teaser": "A 38-year-old farmer from Wangdue scratched her eye with a paddy leaf ten days ago. A shop sold her dexamethasone–antibiotic drops. For two days it felt better, and now it is much worse, with a white spot and hardly any vision.",
   "specialty": "Ophthalmology",
   "hue": 100,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Leaf and the Steroid",
   "diagnosis": "Fungal corneal ulcer worsened by steroid drops",
   "patient": "Woman, 38",
   "setting": "District hospital with eye unit",
   "vitals": {
    "Vision": "counts fingers",
    "Pain": "7/10",
    "Temp": "36.9 °C",
    "Glucose": "104 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The cornea can burst within days."
   },
   "objectives": [
    {
     "t": "Suspect fungus",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop harm and treat",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the eye if it worsens",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight- or life-saving care."
    }
   ],
   "intro": "<p>Plant injury, <b>steroid drops</b>, then a <b>white spot</b> with falling vision.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Injury, contact lenses, drops used, time, past cold sores, diabetes, sight before",
       "a": "<b>Paddy leaf; no lenses; dexamethasone with neomycin 4 times daily for 8 days; no cold sores; good sight before.</b>",
       "k": "key",
       "min": 1,
       "why": "A plant injury is the fungal clue; steroids feed fungus after a false improvement.",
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
       "t": "Spot, edges, pus level, thinness, dendrite, other eye",
       "a": "<b>5 mm grey-white ulcer with feathery edges, two small satellite spots; pus level of 1 mm; no branching line; not thin yet.</b>",
       "k": "key",
       "min": 1,
       "why": "Feathery edges with satellites are typical of fungus; no branching line argues against herpes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Corneal scraping: Gram, KOH and culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>KOH: branching fungal threads; Gram: no bacteria.</b>",
       "k": "key",
       "why": "KOH shows fungus within minutes and decides the drug.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why worse",
     "q": "Why did it get better, then worse?",
     "sec": "manage",
     "teach": "Steroid hides pain and redness but lets fungus grow. No steroid drops before specialist review.",
     "options": [
      {
       "t": "The steroid hid the signs while the fungus spread",
       "ok": true,
       "why": "It is a fungal ulcer from the leaf.",
       "ref": "Keratitis chapter, management and populations"
      },
      {
       "t": "The neomycin was too weak",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "No antibiotic treats fungus."
      },
      {
       "t": "A new infection from another person",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "The leaf injury and time course explain it."
      },
      {
       "t": "It is only an allergy to the drops",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "An allergy does not make feathery white ulcers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What is the first-choice treatment?",
     "sec": "manage",
     "teach": "Filamentous fungus: natamycin 5% drops hourly (NEML), for weeks; voriconazole second. Stop steroid. Dilating drop for pain. No patch.",
     "options": [
      {
       "t": "Stop the steroid; natamycin 5% drops hourly, day and night at first, with a dilating drop",
       "ok": true,
       "why": "This is the first choice for thread-forming fungus.",
       "ref": "Keratitis chapter, fungal; frequency STANDARD"
      },
      {
       "t": "Continue the steroid, more often",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "More steroid would melt the cornea."
      },
      {
       "t": "Moxifloxacin alone",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "This antibiotic does not kill fungus."
      },
      {
       "t": "Fluconazole skin cream in the eye",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is not made for the eye, and burns it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Do not",
     "multi": true,
     "q": "What must not be done? Select all.",
     "sec": "manage",
     "teach": "No eye pad (warm, dark, wet), no steroid, no shop drops, no anaesthetic drops at home.",
     "options": [
      {
       "t": "Do not cover the eye with a pad",
       "ok": true,
       "why": "It warms and feeds the infection.",
       "ref": "Keratitis chapter, management"
      },
      {
       "t": "Do not give anaesthetic drops to take home",
       "ok": true,
       "why": "They stop healing and hide worsening.",
       "ref": "STANDARD (not in chapter): corneal ulcer care"
      },
      {
       "t": "Do not take a scraping",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "It is what gives the diagnosis."
      },
      {
       "t": "Do not refer until it perforates",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "An ulcer is referred on the same day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 6",
     "q": "The ulcer deepens. She feels a sudden gush of warm fluid, and her pain eases. What has happened?",
     "sec": "complications",
     "teach": "Perforation: hard shield (not a pad), no drops or pressure, nil by mouth, IV antibiotics, urgent surgery: glue or corneal graft (STANDARD).",
     "options": [
      {
       "t": "The cornea has perforated: rigid shield, no pressure, nil by mouth, eye surgeon now",
       "ok": true,
       "why": "The fluid from inside the eye has leaked out.",
       "ref": "Keratitis chapter, complications; steps STANDARD"
      },
      {
       "t": "It is healing; go home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Sudden relief with a gush is a perforation."
      },
      {
       "t": "Press a pad firmly to stop the leak",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Pressure pushes the eye contents out."
      },
      {
       "t": "Increase the drops and wait",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "A hole in the eye needs surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lens wearer",
     "scene": "<p>Next: a <b>21-year-old</b> student washes her contact lenses in tap water. She has <b>terrible pain, with only a small ring-shaped haze</b>, for 3 weeks. Herpes treatment failed.</p>",
     "q": "What do you think of?",
     "sec": "populations",
     "teach": "Acanthamoeba: pain out of proportion, contact lens + water, ring infiltrate, mistaken for herpes. PHMB or chlorhexidine 0.02% for months. Culture lens and case.",
     "options": [
      {
       "t": "Acanthamoeba: stop lenses, send the lens and case for culture, PHMB or chlorhexidine drops for months",
       "ok": true,
       "why": "Tap water and pain out of proportion are the clues.",
       "ref": "Keratitis chapter, populations and management (CDC)"
      },
      {
       "t": "Herpes again; longer aciclovir",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It has already failed, and herpes hurts less."
      },
      {
       "t": "Dry eye",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Dry eye does not cause this pain."
      },
      {
       "t": "Steroid drops for the pain",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Steroids make amoeba worse."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Leaf in the eye + white spot = fungus until the KOH says otherwise.</b></li><li>Never steroid drops from a shop for a red eye.</li><li>Natamycin hourly for weeks. No pad.</li><li>Gush of fluid and sudden relief: perforation → shield and surgery.</li></ul>"
  });

  add({
   "id": "glaucoma-migraine-label-asthma-timolol-halos",
   "chapter": "glaucoma",
   "chapterTitle": "Glaucoma — Open-Angle and Acute Angle-Closure",
   "title": "A migraine with one red eye",
   "teaser": "A 63-year-old woman with asthma has had a severe headache and vomited four times since evening. She is on the medical ward with 'migraine'. She took a cold tablet yesterday. She says that she saw rainbows around the lamps. No one has looked at her eyes.",
   "specialty": "Ophthalmology",
   "hue": 290,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Rainbows Round the Lamp",
   "diagnosis": "Acute angle-closure glaucoma",
   "patient": "Woman, 63 (56 kg)",
   "setting": "Medical ward",
   "vitals": {
    "BP": "162/92",
    "Pulse": "96",
    "Vision": "right: counts fingers",
    "Pain": "9/10"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "High pressure can blind her within hours."
   },
   "objectives": [
    {
     "t": "Look at the eyes",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drop the pressure safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the other eye",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight- or life-saving care."
    }
   ],
   "intro": "<p>Headache and vomiting with <b>rainbow haloes</b>, and one <b>red eye</b> nobody examined.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, vision, haloes, tablets, long sight, family, asthma, sulfa allergy, kidney",
       "a": "<b>In a dark room watching TV; right vision foggy; cold tablet with an antihistamine and decongestant; strong plus glasses; mother went blind; asthma, on inhalers; no sulfa allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "A dark room, the cold tablet and long sight close the angle; asthma decides which drop is unsafe.",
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
       "t": "Vision, pupil, cornea, feel both eyes, neck, temples, neurology",
       "a": "<b>Right cornea steamy, pupil mid-wide and fixed, eye hard as a stone; left eye soft and quiet; neck soft; temples not tender.</b>",
       "k": "key",
       "min": 1,
       "why": "A fixed mid-wide pupil in a hard red eye makes the diagnosis; soft neck and temples exclude mimics.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Eye pressure",
       "tier": 1,
       "tat": 5,
       "a": "<b>Right 58 mmHg; left 17.</b>",
       "k": "key",
       "why": "Normal is up to about 21; 58 damages the nerve in hours.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Acetazolamide needs safe kidneys and lowers potassium.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Headache + vomiting + red eye + haloes + hazy cornea + fixed mid-dilated pupil + hard eye = acute angle closure. Always look at the eyes in headache with vomiting.",
     "options": [
      {
       "t": "Acute angle-closure glaucoma",
       "ok": true,
       "why": "A hard eye with a fixed pupil at 58 mmHg.",
       "ref": "Glaucoma chapter, presentation"
      },
      {
       "t": "Migraine",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Migraine does not make one eye hard and red."
      },
      {
       "t": "Conjunctivitis",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Conjunctivitis has normal vision and pupil."
      },
      {
       "t": "Gastroenteritis",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The vomiting comes from the eye pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "She has asthma. Which first treatment is right?",
     "sec": "manage",
     "teach": "Acetazolamide 500 mg IV if vomiting (no sulfa allergy, normal kidneys), brimonidine 0.2%, pilocarpine 2% once pressure falls. AVOID timolol in asthma: it is absorbed and can cause severe bronchospasm.",
     "options": [
      {
       "t": "Acetazolamide 500 mg IV and brimonidine drops; pilocarpine once pressure starts to fall; no timolol",
       "ok": true,
       "why": "It lowers the pressure without closing her airways.",
       "ref": "Glaucoma chapter, manage; Red eye chapter, timolol"
      },
      {
       "t": "Timolol 0.5% every 30 minutes",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "A beta-blocker drop can trigger a fatal asthma attack."
      },
      {
       "t": "Atropine drops for comfort",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Dilating closes the angle completely."
      },
      {
       "t": "Morphine and wait for morning",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She may be blind by morning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "multi": true,
     "q": "What else is part of the emergency plan? Select all.",
     "sec": "manage",
     "teach": "Lie flat, analgesia, antiemetic, eye specialist now, laser peripheral iridotomy to BOTH eyes; mannitol if pressure does not fall. Stop the cold tablet.",
     "options": [
      {
       "t": "Lie her flat, give pain relief and an antiemetic, and call the eye surgeon now",
       "ok": true,
       "why": "Vomiting raises pressure further.",
       "ref": "Glaucoma chapter, manage"
      },
      {
       "t": "Laser holes in both irises",
       "ok": true,
       "why": "The other eye has an 80% chance of the same attack without laser.",
       "ref": "Glaucoma chapter, complications"
      },
      {
       "t": "Laser to the right eye only",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The left has the same narrow angle."
      },
      {
       "t": "Discharge once the pain is gone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The angle can close again tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressure falls",
     "q": "After 2 hours the pressure is 26. The laser is not possible until tomorrow. What tonight?",
     "sec": "manage",
     "teach": "Continue acetazolamide 250 mg 6-hourly, pilocarpine to both eyes, lights on, avoid dark rooms and dilating drugs; laser tomorrow.",
     "options": [
      {
       "t": "Acetazolamide 250 mg every 6 hours, pilocarpine, avoid dark rooms and cold tablets, laser in the morning",
       "ok": true,
       "why": "It keeps the angle open until the cure.",
       "ref": "Glaucoma chapter, manage"
      },
      {
       "t": "Nothing more, as it is under 30",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The angle is still narrow."
      },
      {
       "t": "Acetazolamide 2.5 g every 6 hours",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Sleep in a dark, quiet room",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The dark widens the pupil and closes the angle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her brother",
     "scene": "<p>Her brother, 60, has <b>no symptoms</b>. His vision is 6/6. The disc shows cupping of 0.8, and his pressure is 19.</p>",
     "q": "What do you do?",
     "sec": "populations",
     "teach": "Open-angle or normal-tension glaucoma is silent; pressure can be normal (commoner in Asian people). Visual fields, OCT; latanoprost at night; screen relatives.",
     "options": [
      {
       "t": "Test his visual fields and refer; it can be glaucoma even with normal pressure and vision",
       "ok": true,
       "why": "Side vision goes first, and he would not notice.",
       "ref": "Glaucoma chapter, populations and presentation"
      },
      {
       "t": "Reassure: 6/6 with normal pressure",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Both can be normal while the nerve dies."
      },
      {
       "t": "Same emergency drugs as his sister",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "He has a slow, open-angle disease."
      },
      {
       "t": "Wait until he bumps into things",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Lost sight never returns."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Headache + vomiting: look at the eyes.</b> Hard, red, foggy, fixed pupil = angle closure.</li><li>Acetazolamide 500 mg; <b>no timolol in asthma</b>, no dilating drops.</li><li>Laser both eyes: the second eye is at 80% risk.</li><li>Glaucoma can be silent with normal pressure. Check relatives.</li></ul>"
  });
})();
