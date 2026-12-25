/* Clinical Quest cases, set 507 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the note was wrong.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-nose-drops-on-the-shelf-2f",
   "chapter": "clonidine-imidazoline-poisoning",
   "chapterTitle": "Clonidine and imidazoline poisoning",
   "title": "Drops against a cold",
   "teaser": "A two-year-old girl who was playing an hour ago can hardly be woken. She breathes slowly, her pupils are like pinheads. 'We have no opium in the house,' swears her father. He is right.",
   "specialty": "Paediatrics / Toxicology",
   "hue": 168,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Harmless Bottle",
   "diagnosis": "Poisoning with nose drops (xylometazoline)",
   "patient": "Girl, 2 years, 12 kg",
   "setting": "District hospital",
   "vitals": {
    "RR": "10",
    "Pulse": "62",
    "BP": "68/40",
    "SpO2": "88%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "For a small child a sip of this bottle can stop breathing."
   },
   "objectives": [
    {
     "t": "Breathe for her first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Think of what nobody calls a drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep her until it is safe, and make the house safe",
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
   "intro": "<p>She <b>fell asleep in the middle of playing and is limp</b>. There is <b>no fever and no fall</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Minutes since well; all bottles, drops, patches, tablets of the WHOLE house and guests; empty or open ones; fall, fit, fever; earlier illness; who was with her",
       "a": "<b>Well an hour ago; a cold in the family; the bottle of nose drops (xylometazoline) lay open under the bed, half gone; no opioids; grandmother takes amlodipine, all tablets counted.</b>",
       "k": "key",
       "min": 1,
       "why": "People say 'only nose drops'. One must ask for drops and creams by name.",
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
       "t": "Airway, breathing, pulse, skin, temperature, pupils, reaction to pain, head, bruises, mouth",
       "a": "<b>Breathes 10 times, shallow; opens her eyes only to pain, briefly; pupils 1 mm; cold skin, 35.4 °C; no bruise, no bump.</b>",
       "k": "key",
       "min": 1,
       "why": "Looks just like opium: sleepy, slow, tiny pupils.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 2,
       "a": "<b>84 mg/dL.</b>",
       "k": "key",
       "why": "In every sleepy child, in the first minute.",
       "sec": "invest"
      },
      {
       "t": "ECG and monitor",
       "tier": 1,
       "tat": 5,
       "a": "<b>Slow, regular, normal widths.</b>",
       "k": "key",
       "why": "Wide beats would point to other poisons.",
       "sec": "invest"
      },
      {
       "t": "CT of the head?",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed at first: no fall, the bottle is found.</b>",
       "k": "key",
       "why": "If she does not wake as expected, think again.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minute",
     "q": "10 breaths, 88%. What do you do first?",
     "sec": "manage",
     "teach": "Bag and mask with oxygen, 20–25 breaths a minute; then look for the reason. Glucose. Warm.",
     "options": [
      {
       "t": "Breathe for her with bag and mask",
       "ok": true,
       "why": "She dies of missing breath, not of the poison itself.",
       "ref": "Clonidine chapter, glance, manage and scenarios; rate STANDARD"
      },
      {
       "t": "Make her vomit",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She is too sleepy: it would go into her lungs."
      },
      {
       "t": "Go and look for the bottle first",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Her brain has no time for that."
      },
      {
       "t": "Flumazenil",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is not a diazepam poisoning, and it can cause fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Like opium",
     "q": "Sleepy, slow breath, tiny pupils, no opium in the house. What else looks like this?",
     "sec": "glance",
     "teach": "Clonidine, guanfacine, nose/eye drops (xylometazoline, oxymetazoline, naphazoline). Pressure can first be HIGH, then low. Also organophosphate: wet.",
     "options": [
      {
       "t": "Clonidine, or decongestant nose or eye drops",
       "ok": true,
       "why": "They act on the same brake in the brain.",
       "ref": "Clonidine chapter, glance, ddx and pearls"
      },
      {
       "t": "Nothing: so it must be opium",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The father is telling the truth, and one stops asking."
      },
      {
       "t": "Too much sweet tea",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not make pinhead pupils."
      },
      {
       "t": "A cold",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A cold does not stop breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Try naloxone?",
     "q": "It is no opium. Do you still give naloxone?",
     "sec": "drugs",
     "teach": "Yes, try: 0.1 mg/kg = 1.2 mg IV/IM, up to 2 mg (STANDARD). Wakes some children. Pressure may rise. No answer: go on breathing for her.",
     "options": [
      {
       "t": "Yes, a trial: it wakes some of these children, and does little harm",
       "ok": true,
       "why": "Perhaps it spares her the breathing tube.",
       "ref": "Clonidine chapter, glance, manage and drugs; dose STANDARD"
      },
      {
       "t": "No, never",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "A simple chance would be lost."
      },
      {
       "t": "Yes, and if she does not wake, stop breathing for her",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is the breathing that saves her."
      },
      {
       "t": "Adrenaline 1 mg quickly",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She has a pulse: such a dose could kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pulse 48",
     "q": "She is being ventilated, pulse now 48, pressure 60/34, refill 4 seconds. What next?",
     "sec": "scenarios",
     "teach": "Oxygenated? then atropine 0.02 mg/kg = 0.24 mg IV; fluid 10 mL/kg = 120 mL; still low: adrenaline drip 0.05 µg/kg/min (STANDARD).",
     "options": [
      {
       "t": "Atropine 0.24 mg and 120 mL of fluid",
       "ok": true,
       "why": "First sure of oxygen, then speed up the heart.",
       "ref": "Clonidine chapter, glance, manage and scenarios; doses STANDARD"
      },
      {
       "t": "Atropine 2.4 mg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is ten times her dose."
      },
      {
       "t": "Nothing: children sleep with a slow pulse",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "With a refill of 4 seconds her organs lack blood."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Her pressure would fall further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When home",
     "multi": true,
     "q": "After twelve hours she is playing again. What must happen before she goes? Select all.",
     "sec": "pearls",
     "teach": "Watch until awake, pink, normal pulse/pressure for several hours without help; at least 24 h after a clonidine patch or long-acting form. Bottle high up, locked. Under 2 (some under 6): no such drops.",
     "options": [
      {
       "t": "'Drops and tablets go up high and are locked, those of guests too'",
       "ok": true,
       "why": "For a child each bottle is a drink.",
       "ref": "Clonidine chapter, Bhutan note"
      },
      {
       "t": "Salt water instead of decongestant drops in small children",
       "ok": true,
       "why": "It frees the nose, and is harmless.",
       "ref": "Clonidine chapter; STANDARD"
      },
      {
       "t": "Watch her until she has been quite normal for hours without help",
       "ok": true,
       "why": "It can get deeper once more.",
       "ref": "Clonidine chapter, glance and pearls; hours STANDARD"
      },
      {
       "t": "Blame the father",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He needs a lock, not shame."
      },
      {
       "t": "Give the rest of the bottle back",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would stand on the same shelf tomorrow."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sleepy child, slow breath, tiny pupils, no opioid: ask for nose and eye drops, and clonidine.</b></li><li>First bag and mask. Naloxone as a trial.</li><li>Slow pulse: oxygen, atropine, fluid.</li><li>No decongestant drops for small children.</li></ul>"
  });

  add({
   "id": "the-sodium-falls-again-47f",
   "chapter": "cerebral-salt-wasting",
   "chapterTitle": "Cerebral salt wasting (and hyponatraemia after brain injury)",
   "title": "Do not let her go thirsty",
   "teaser": "Six days after a brain bleed a 47-year-old woman's sodium is falling. 'Too much water: restrict it to one litre.' It is a familiar rule. In her it could cause a stroke.",
   "specialty": "Neurosurgery / Intensive care",
   "hue": 216,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look at the Balance",
   "diagnosis": "Salt loss after a brain bleed (cerebral salt wasting)",
   "patient": "Woman, 47 years, 56 kg",
   "setting": "National referral hospital intensive care",
   "vitals": {
    "BP": "94/58",
    "Pulse": "112",
    "Temp": "37.2 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Between day 4 and 14 the brain vessels cramp. Thick, scarce blood then brings the stroke."
   },
   "objectives": [
    {
     "t": "Two illnesses with the same number: tell them apart",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give what is missing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not correct too fast",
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
   "intro": "<p>Her <b>burst brain vessel was closed five days ago</b>. Since yesterday <b>she is slower and has a headache</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day after the bleed, fluid in and out of the last three days, weight, thirst, vomiting, drugs: water tablets, mannitol; steroid before; fits; speech, arm",
       "a": "<b>Day six; in 2.5 L, out 5.2 L yesterday; 3.4 kg lighter than on day two; no mannitol for four days; no steroid; no fits; speech fine.</b>",
       "k": "key",
       "min": 1,
       "why": "Out twice as much as in: she is running dry.",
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
       "t": "Pressure lying and sitting, pulse, tongue, skin, neck veins; awareness, arm, leg, speech, pupils",
       "a": "<b>Sitting 78/50 and dizzy; tongue dry; neck veins flat; slow, no weakness.</b>",
       "k": "key",
       "min": 1,
       "why": "Dry! In the other illness (SIADH) she would be neither dry nor losing weight.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium, osmolality; urine sodium, urine osmolality",
       "tier": 1,
       "tat": 15,
       "a": "<b>Sodium 124 (136 two days ago); blood thin; urine sodium 142, urine concentrated.</b>",
       "k": "key",
       "why": "Urine is the same in BOTH illnesses. Only the balance separates them.",
       "sec": "invest"
      },
      {
       "t": "Cortisol in the morning, TSH",
       "tier": 1,
       "tat": 15,
       "a": "<b>Cortisol 24 µg/dL, normal.</b>",
       "k": "key",
       "why": "After brain damage cortisol can be missing: looks alike, and kills.",
       "sec": "invest"
      },
      {
       "t": "Doppler of the brain vessels, or CT with contrast",
       "tier": 1,
       "tat": 20,
       "a": "<b>Beginning cramp of the vessels on the left.</b>",
       "k": "key",
       "why": "Now her brain needs full vessels.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which one",
     "q": "Sodium 124, urine sodium 142. How do you decide between salt loss and too much water?",
     "sec": "glance",
     "teach": "Salt loss (CSW): lighter, dry, low pressure, more out than in. SIADH: normal or heavier, pressure normal, little urine.",
     "options": [
      {
       "t": "By her body: weight, balance, pressure on sitting, tongue",
       "ok": true,
       "why": "The urine looks the same in both.",
       "ref": "Salt wasting chapter, glance, presentation and scenarios"
      },
      {
       "t": "By urine sodium alone",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Urine sodium is high in both illnesses."
      },
      {
       "t": "By her age",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Her age says nothing about the cause."
      },
      {
       "t": "One need not: water restriction fits always",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This is the dangerous error."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One litre?",
     "q": "'Restrict water to one litre.' What do you say?",
     "sec": "pearls",
     "teach": "After a brain bleed NEVER restrict: vessel cramp + little blood = stroke. Even in SIADH then rather 3% salt.",
     "options": [
      {
       "t": "'No: she is dry, and her vessels are cramping. She needs salt AND water'",
       "ok": true,
       "why": "Restriction would take blood from her brain.",
       "ref": "Salt wasting chapter, glance, manage and pearls"
      },
      {
       "t": "'Yes, that is the rule for low sodium'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The rule belongs to another illness."
      },
      {
       "t": "'Yes, and furosemide with it'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She would lose even more, and run quite dry."
      },
      {
       "t": "'Glucose 5% by drip'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is water without salt: sodium would fall further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you give her?",
     "sec": "manage",
     "teach": "0.9% saline to match losses (e.g. 1 L in 2–4 h, then by balance), salt tablets; 3% at 0.5 mL/kg/h = 28 mL/h; fludrocortisone 0.1–0.2 mg × 2 (STANDARD). Potassium! Sodium every 4–6 h.",
     "options": [
      {
       "t": "Saline by the losses, some 3% salt, and fludrocortisone if it runs on",
       "ok": true,
       "why": "What goes out must go in again: salt and volume.",
       "ref": "Salt wasting chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Tolvaptan",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It drives out even more water."
      },
      {
       "t": "Half a litre of saline a day",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She loses five litres a day."
      },
      {
       "t": "3% salt, two litres in one hour",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would shoot sodium up, and destroy nerve sheaths."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "She has a fit",
     "q": "In the night: sodium 116, she has a fit. What now, and how fast?",
     "sec": "scenarios",
     "teach": "3% salt 100–150 mL over 10 min, up to 3 times, until sodium +4–6. Then stop. At most 8–10 a day in all. Diazepam/levetiracetam. CT.",
     "options": [
      {
       "t": "3% salt 150 mL in ten minutes, repeat until sodium is 4–6 higher, then slowly, at most 8–10 a day",
       "ok": true,
       "why": "A small rise ends the fit. A large one harms.",
       "ref": "Salt wasting chapter, scenarios and pearls; bolus STANDARD"
      },
      {
       "t": "Bring it to 140 by morning",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Nerve sheaths would dissolve: locked in for life."
      },
      {
       "t": "Only diazepam",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The brain goes on swelling."
      },
      {
       "t": "Normal saline, and wait",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It is too weak for a fit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Each morning",
     "multi": true,
     "q": "What belongs on her chart each morning, until day 14? Select all.",
     "sec": "invest",
     "teach": "Weight, in/out, sodium 1–2 ×, pressure (not low), nimodipine 60 mg every 4 h (STANDARD), new weakness/slowness = cramp: CT.",
     "options": [
      {
       "t": "Weight and balance",
       "ok": true,
       "why": "They showed it two days before the sodium did.",
       "ref": "Salt wasting chapter, invest and presentation"
      },
      {
       "t": "Sodium at least once a day",
       "ok": true,
       "why": "It can fall by ten in two days.",
       "ref": "Salt wasting chapter, Bhutan note"
      },
      {
       "t": "New slowness or weakness: vessel cramp? Doctor at once",
       "ok": true,
       "why": "Hours decide about a stroke.",
       "ref": "Salt wasting chapter, glance; STANDARD"
      },
      {
       "t": "Fluid restriction as a routine",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is the very thing that harms."
      },
      {
       "t": "No blood tests, to let her sleep",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "One would notice it only by the fit."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Low sodium after a brain bleed: is she dry or not? Weight, balance, pressure.</b></li><li>Dry: salt and water. Never restrict fluid after such a bleed.</li><li>Always check cortisol.</li><li>At most 8–10 a day; a fit: 3% salt in small portions.</li></ul>"
  });

  add({
   "id": "a-new-sound-on-day-four-70f",
   "chapter": "post-mi-complications",
   "chapterTitle": "Complications after myocardial infarction",
   "title": "Day four, a new sound",
   "teaser": "A 70-year-old woman survived her infarct. On day four the student hears a harsh sound that is not in the file. 'You must be mistaken,' says the round, and walks on.",
   "specialty": "Cardiology",
   "hue": 348,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Student Was Right",
   "diagnosis": "Hole in the heart wall after an infarct (septal rupture)",
   "patient": "Woman, 70 years, 48 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "82/54",
    "Pulse": "124",
    "SpO2": "90%",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Dead heart muscle turns soft between day three and five. Then it tears."
   },
   "objectives": [
    {
     "t": "Believe the new sound",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Win time in the right way",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not lose an hour until surgery",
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
   "intro": "<p>She came <b>16 hours after the start of pain</b>, too late for the clot-dissolving drug. <b>Since this morning she is breathless and cold.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Hours until hospital, which wall, treatment; pain again; breath: sudden or creeping; urine; ibuprofen or steroid; wishes, family",
       "a": "<b>Front wall, 16 hours, no reopening; no new pain; breathless within two hours; hardly any urine since morning; diclofenac for her knee; 'I want to see my grandson's wedding'.</b>",
       "k": "key",
       "min": 1,
       "why": "Old, a woman, late, first infarct, painkiller: every risk for a tear.",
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
       "t": "Heart: sound, WHERE loudest, thrill; neck veins, lungs, hands, liver, pressure on breathing",
       "a": "<b>Harsh sound through the whole systole at the lower left edge, with a THRILL under the hand; neck veins full; lungs with some crackles; hands cold.</b>",
       "k": "key",
       "min": 1,
       "why": "Thrill + left edge = hole in the wall. Soft sound at the apex with lungs full of water = torn valve muscle.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound at once",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hole of 14 mm in the septum, blood shoots from left to right; no fluid around the heart.</b>",
       "k": "key",
       "why": "It answers in minutes what else would take hours.",
       "sec": "invest"
      },
      {
       "t": "ECG, troponin",
       "tier": 1,
       "tat": 5,
       "a": "<b>No new changes, troponin falling.</b>",
       "k": "key",
       "why": "Against a second infarct.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine, blood group",
       "tier": 1,
       "tat": 10,
       "a": "<b>4.9; 2.1; group known.</b>",
       "k": "key",
       "why": "Lactate is high: her organs lack blood.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Mistaken?",
     "q": "The student hears a new sound, the pressure falls. What do you do?",
     "sec": "glance",
     "teach": "New sound / sudden lung water / shock on days 1–14 = tear until ultrasound shows otherwise. Listen to every infarct patient DAILY.",
     "options": [
      {
       "t": "Listen myself, and do an ultrasound at once",
       "ok": true,
       "why": "A new sound after an infarct is an emergency.",
       "ref": "Complications chapter, glance, scenarios and pearls"
      },
      {
       "t": "Note it for the discharge letter",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She would not live until then."
      },
      {
       "t": "Order an X-ray for tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Half of them die in the first day."
      },
      {
       "t": "Explain to the student that old people have sounds",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Yesterday it was not there."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which tear",
     "q": "In which case would you expect NO sound, but sudden stillness: pressure zero, ECG goes on?",
     "sec": "scenarios",
     "teach": "Outer wall torn: blood in the sac: full neck veins, ECG without pulse. Needle into the sac, surgeon. Valve muscle: flash of lung water, sound soft or missing.",
     "options": [
      {
       "t": "When the outer wall tears, and blood fills the sac around the heart",
       "ok": true,
       "why": "Only a needle into the sac, and surgery, can win minutes.",
       "ref": "Complications chapter, glance and scenarios"
      },
      {
       "t": "When the septum tears",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then there is a loud, harsh sound."
      },
      {
       "t": "With a small second infarct",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The pressure would not fall to zero at once."
      },
      {
       "t": "With fear",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Fear does not take away the pulse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Win time",
     "q": "82/54, hands cold, hole of 14 mm. Which way do you win time?",
     "sec": "manage",
     "teach": "Lower what the heart pumps against: balloon pump if available; small doses of nitroprusside/nitrate only when pressure allows; dobutamine + noradrenaline low (STANDARD). Not much fluid. Breathing help.",
     "options": [
      {
       "t": "Support pump and pressure gently, balloon pump if there is one, breathing help, no large amounts of fluid",
       "ok": true,
       "why": "The higher the resistance, the more blood shoots through the hole.",
       "ref": "Complications chapter, glance, manage and drugs; details STANDARD"
      },
      {
       "t": "Three litres of saline",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her lungs would fill with water."
      },
      {
       "t": "Noradrenaline alone, in the highest dose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would press even more blood through the hole."
      },
      {
       "t": "Metoprolol for the pulse",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would take away her last reserve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Surgery",
     "q": "The hole can only be closed abroad. When do you call?",
     "sec": "glance",
     "teach": "NOW, while stabilising: referral board, heart centre, flight, family. In shock without closure almost all die; with it about half (STANDARD). Catheter patch in some.",
     "options": [
      {
       "t": "Now, at the same time as the treatment, and speak honestly with her and her family",
       "ok": true,
       "why": "Every hour of waiting takes away organs.",
       "ref": "Complications chapter, Bhutan note and glance; survival STANDARD"
      },
      {
       "t": "When she is stable",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She will not become stable with an open hole."
      },
      {
       "t": "In six weeks, when the scar is firm",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Hardly anyone in shock lives that long."
      },
      {
       "t": "Not at all: too old",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She has a wish and a chance. She should decide."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other infarct",
     "multi": true,
     "q": "Next bed: infarct of the LOWER wall, 80/50, lungs clear, neck veins full. What is right? Select all.",
     "sec": "scenarios",
     "teach": "Right heart: ECG lead V4R. Fluid 250 mL steps, up to 1 L. NO nitrate, furosemide, morphine careful. Block: atropine/pacing.",
     "options": [
      {
       "t": "ECG on the right side of the chest",
       "ok": true,
       "why": "It shows the infarct of the right chamber.",
       "ref": "Complications chapter, populations and pearls; lead STANDARD"
      },
      {
       "t": "Fluid in steps of 250 mL",
       "ok": true,
       "why": "The right heart needs filling to pump.",
       "ref": "Complications chapter, scenarios; amount STANDARD"
      },
      {
       "t": "No nitrate",
       "ok": true,
       "why": "It empties the right heart: the pressure would collapse.",
       "ref": "Complications chapter, scenarios and pearls"
      },
      {
       "t": "Furosemide because of the neck veins",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The lungs are clear: he would lose his last pressure."
      },
      {
       "t": "Treat him like the woman in the first bed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The same number, a quite different cause."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Infarct, day 3 to 5, new sound or sudden shock: ultrasound at once.</b></li><li>Thrill at the left edge: hole. Flash of lung water: valve muscle. Pulse gone: sac.</li><li>Support gently, call the heart centre NOW.</li><li>Lower wall + clear lungs + low pressure: fluid, no nitrate.</li></ul>"
  });

  add({
   "id": "green-vomit-after-the-plaster-15f",
   "chapter": "sma-syndrome",
   "chapterTitle": "Superior mesenteric artery (SMA) syndrome",
   "title": "Straight back, green vomit",
   "teaser": "A 15-year-old girl is happy about her straight spine. Since the operation eight days ago she has been vomiting green after each meal. 'She wants to be thin,' the note says.",
   "specialty": "Paediatrics / Surgery",
   "hue": 98,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Squeezed Shut",
   "diagnosis": "Bowel squeezed between two arteries (SMA syndrome)",
   "patient": "Girl, 15 years, 34 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "118",
    "BP": "92/60",
    "Temp": "36.9 °C",
    "Glucose": "66 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The thinner she gets, the tighter it becomes. And feeding her too fast is dangerous as well."
   },
   "objectives": [
    {
     "t": "Take 'green' seriously",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Open the way with food behind the narrow place",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Feed slowly",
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
   "intro": "<p>She <b>is hungry, eats a little, and vomits it green</b>. Lying on her stomach <b>eases the pain</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Vomit: colour, hours after food; pain, position; hunger, fear of getting fat, body image; weight before; operation; stool, wind; fever; pregnancy test",
       "a": "<b>Green, half an hour after food; better on the stomach or knees to chest; WANTS to eat, no fear of getting fat; was 42 kg three months ago; little stool; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "She wants to eat: that speaks against an eating disorder.",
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
       "t": "Belly: swelling above, splashing, tenderness, scars; water loss, muscle, legs, weight, reflexes",
       "a": "<b>Upper belly full, splashes hours after food, soft; dry; very thin.</b>",
       "k": "key",
       "min": 1,
       "why": "Splashing: the stomach does not empty.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Potassium, phosphate, magnesium, blood gas",
       "tier": 1,
       "tat": 15,
       "a": "<b>Potassium 2.6; phosphate 0.9 (low); magnesium low; blood alkaline (pH 7.52).</b>",
       "k": "key",
       "why": "Acid and salt are being vomited away. Phosphate must be right BEFORE feeding.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast, measured from the side",
       "tier": 1,
       "tat": 30,
       "a": "<b>Stomach and first bowel wide, stop at the third part; angle between the arteries 14° (normal 25–60), distance 5 mm.</b>",
       "k": "key",
       "why": "The fat cushion between the arteries has melted away.",
       "sec": "invest"
      },
      {
       "t": "Camera of the stomach",
       "tier": 2,
       "tat": 20,
       "a": "<b>No ulcer, squeezed from outside, pulsating.</b>",
       "k": "key",
       "why": "It excludes a narrowing from inside.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Thin on purpose?",
     "q": "'She wants to be thin.' What do you say?",
     "sec": "pearls",
     "teach": "Green vomit = blocked BELOW the bile duct: picture, always. Even someone with an eating disorder can have this.",
     "options": [
      {
       "t": "'She wants to eat, and vomits green: something is blocked. She needs a CT'",
       "ok": true,
       "why": "Green has a place in the body, not in the character.",
       "ref": "SMA chapter, glance and pearls"
      },
      {
       "t": "'Then a psychiatrist'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Her bowel would remain squeezed."
      },
      {
       "t": "'It is still the anaesthetic'",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Anaesthesia does not last until the eighth day."
      },
      {
       "t": "'Metoclopramide, and home'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It pushes against a closed door."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First 24 hours",
     "q": "Potassium 2.6, pH 7.52, dry. What comes first?",
     "sec": "manage",
     "teach": "Stomach tube: drain. 0.9% saline + potassium 40 mmol/L (ward 0.2 mmol/kg/h = about 7 mmol/h; critical care 0.4 = about 14 mmol/h with ECG; RCH Melbourne), phosphate, magnesium. THIAMINE 100–200 mg before any sugar.",
     "options": [
      {
       "t": "Drain the stomach by a tube, saline with potassium, phosphate and magnesium, and thiamine",
       "ok": true,
       "why": "The salts must be right before food comes.",
       "ref": "SMA chapter, manage, drugs and pearls; doses STANDARD"
      },
      {
       "t": "Bicarbonate",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her blood is already too alkaline."
      },
      {
       "t": "Operate tonight",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most need no operation, and she is too weak now."
      },
      {
       "t": "Potassium 40 mmol pushed into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Pushed in like this it would stop her heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Food",
     "q": "How does she get food past the narrow place?",
     "sec": "glance",
     "teach": "Thin tube through the nose PAST it into the small bowel (nasojejunal). Small meals later, on the left side or stomach. Fat cushion returns in 4–6 weeks. By vein only if no tube works.",
     "options": [
      {
       "t": "Through a thin tube that ends BEHIND the narrow place",
       "ok": true,
       "why": "When she gains weight, the way opens by itself.",
       "ref": "SMA chapter, glance and manage"
      },
      {
       "t": "Large meals, she must eat more",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They would come out again."
      },
      {
       "t": "A tube into the stomach",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The food would stand before the closed door."
      },
      {
       "t": "Nothing for three weeks",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She would grow thinner, and it would get tighter."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How fast",
     "q": "The tube is in place. 34 kg, hardly any food for three weeks. How much on the first day?",
     "sec": "pearls",
     "teach": "Refeeding: begin 10 kcal/kg = 340 kcal (at most 20), raise over 4–7 days. Phosphate, potassium, magnesium DAILY. Swelling, breathless, confused: slow down (STANDARD).",
     "options": [
      {
       "t": "About 340 kcal, raised over a week, with phosphate each day",
       "ok": true,
       "why": "Fast feeding pulls phosphate into the cells: heart and muscles fail.",
       "ref": "SMA chapter, glance and pearls; amounts STANDARD"
      },
      {
       "t": "2,500 kcal at once, to catch up",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could kill her by day three."
      },
      {
       "t": "Only sugar water",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is just what pulls phosphate down fastest."
      },
      {
       "t": "Without blood tests, she is young",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The fall is not seen from outside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And if not",
     "multi": true,
     "q": "What is right for the weeks after? Select all.",
     "sec": "scenarios",
     "teach": "Weight weekly, goal 42 kg. No success after about 6 weeks: keyhole bypass (duodenojejunostomy). In surgery for spine: watch thin ones, green vomit = CT.",
     "options": [
      {
       "t": "After about six weeks without success: a small bypass by keyhole surgery",
       "ok": true,
       "why": "First patience, then the knife.",
       "ref": "SMA chapter, glance, manage and scenarios"
      },
      {
       "t": "'Lie on your left side or stomach after eating'",
       "ok": true,
       "why": "The upper artery falls forward, and the gap opens.",
       "ref": "SMA chapter, manage; position STANDARD"
      },
      {
       "t": "Correct the note 'wants to be thin' in her file",
       "ok": true,
       "why": "Otherwise the next doctor will believe it.",
       "ref": "SMA chapter, pearls; STANDARD"
      },
      {
       "t": "Undo the spine operation",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Gaining weight solves it, and her back stays straight."
      },
      {
       "t": "A slimming diet, so that she stays light",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Losing weight is the cause."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Thin, green vomit after eating, better on the stomach: bowel squeezed. CT.</b></li><li>First tube, salts and thiamine.</li><li>Feed behind the narrow place, slowly, with phosphate each day.</li><li>Surgery only if weeks of feeding do not help.</li></ul>"
  });

  add({
   "id": "eleven-years-of-joints-52m",
   "chapter": "whipple-disease",
   "chapterTitle": "Whipple disease (Tropheryma whipplei)",
   "title": "Eleven years, five diagnoses",
   "teaser": "For eleven years a 52-year-old man's joints have hurt, now here, now there. He was given ever stronger drugs. The strongest made him thin, feverish and forgetful.",
   "specialty": "Gastroenterology / Rheumatology",
   "hue": 64,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Eleven Years Later",
   "diagnosis": "Whipple disease",
   "patient": "Man, 52 years, 51 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "38.0 °C",
    "Pulse": "94",
    "BP": "102/62",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A bacterium has lived in him for years. If it reaches the brain, he may stay demented."
   },
   "objectives": [
    {
     "t": "Doubt a label that never fitted",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get a sample from the right place",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat long enough, and protect the brain",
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
   "intro": "<p>Eight months ago he got <b>an injection against TNF for 'rheumatism without antibodies'</b>. Since then <b>diarrhoea, minus 14 kg, fever</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Joints: which, how long, wandering; X-rays; stool, fat; fever, sweat, weight; memory, sleep, eyes; skin; cough; TB, HIV; travel; work with soil or sewage; drugs and their effect",
       "a": "<b>Knees, wrists, ankles, for days each time, never deformed; pale, fatty stool since the injections; forgets names, sleeps badly; darker skin; TB and HIV tests negative; farmer; each immune drug made it worse.</b>",
       "k": "key",
       "min": 1,
       "why": "Eleven years without damage to a joint, worse with each immune drug: that is no rheumatism.",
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
       "t": "Joints, skin, nodes, belly, heart sounds, eyes: movement up and down, jaw twitching with the eyes, memory",
       "a": "<b>Joints without swelling today; small nodes; skin dark; no heart murmur; eyes move slowly upwards; 21 of 30 in the memory test.</b>",
       "k": "key",
       "min": 1,
       "why": "The brain is already affected. Eye and jaw twitching together would even prove it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Camera with several samples from the small bowel, with PAS stain",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lining full of eating cells packed with PAS-positive material.</b>",
       "k": "key",
       "why": "Acid-fast stain negative: otherwise it would be MAC in HIV.",
       "sec": "invest"
      },
      {
       "t": "PCR for T. whipplei: bowel AND spinal fluid (sent away)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both positive.</b>",
       "k": "key",
       "why": "The brain always has to be checked, even without signs.",
       "sec": "invest"
      },
      {
       "t": "Albumin, Hb, iron, B12, folate, vitamin D",
       "tier": 1,
       "tat": 15,
       "a": "<b>All low.</b>",
       "k": "key",
       "why": "The bowel no longer takes up food.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 2,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It can also sit on the valves, with negative cultures.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The label",
     "q": "'Rheumatism without antibodies,' for eleven years. What makes you doubt it?",
     "sec": "glance",
     "teach": "Wandering joints without damage + later diarrhoea, weight loss, fever, brain + WORSE with immune drugs = infection. Think: Whipple, TB, lymphoma, coeliac.",
     "options": [
      {
       "t": "No joint is damaged, and each immune drug made him worse",
       "ok": true,
       "why": "Whoever gets worse when defence is lowered has an infection.",
       "ref": "Whipple chapter, glance, scenarios and pearls"
      },
      {
       "t": "Nothing: the diagnosis is eleven years old",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Age makes a diagnosis no truer."
      },
      {
       "t": "That he is a farmer",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It fits soil germs, but proves little."
      },
      {
       "t": "The drug was too weak",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It was too strong, for the wrong side."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sample",
     "q": "Where do you look for proof?",
     "sec": "invest",
     "teach": "Small bowel, at least 4–5 samples, PAS + PCR. Tell the pathologist: 'Whipple?' Spinal fluid PCR in ALL.",
     "options": [
      {
       "t": "In several samples of the small bowel, and ask the pathologist for a PAS stain",
       "ok": true,
       "why": "Without the question nobody would look for it.",
       "ref": "Whipple chapter, glance, Bhutan note and invest"
      },
      {
       "t": "In the knee, by X-ray",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It shows nothing but health."
      },
      {
       "t": "In a blood culture for two days",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "This germ does not grow there."
      },
      {
       "t": "Nowhere: try antibiotics",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He needs more than a year: for that one must be sure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "It is proved, and the brain is affected. What is the treatment?",
     "sec": "drugs",
     "teach": "Ceftriaxone 2 g daily 2–4 weeks (brain: 2 g × 2, 4 weeks: STANDARD), then cotrimoxazole 960 mg × 2 for at least 12 months. Folate, blood count, potassium, rash. TNF injection: stop.",
     "options": [
      {
       "t": "Ceftriaxone by vein for four weeks, then cotrimoxazole for at least a year. The TNF drug stops",
       "ok": true,
       "why": "Both reach the brain, where the germ hides.",
       "ref": "Whipple chapter, glance, manage and drugs; brain dose STANDARD"
      },
      {
       "t": "Cotrimoxazole for ten days",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would return in months, and in the brain."
      },
      {
       "t": "Prednisolone 60 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Steroid would let the germ grow."
      },
      {
       "t": "Another TNF drug",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is what has harmed him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fever again",
     "q": "After five weeks he is much better, but suddenly has fever, sore joints and nodes. What do you think of?",
     "sec": "scenarios",
     "teach": "Defence wakes up (IRIS), above all after TNF drug: exclude relapse/other infection, go on with antibiotics, steroid short or thalidomide by specialist.",
     "options": [
      {
       "t": "His defence is waking up and overreacting. Exclude new infection, and go on with the antibiotic",
       "ok": true,
       "why": "Whoever stops now loses both.",
       "ref": "Whipple chapter, scenarios; details STANDARD"
      },
      {
       "t": "The antibiotic does not work: stop",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Relapse in the brain threatens."
      },
      {
       "t": "It was rheumatism after all",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The samples have proved it."
      },
      {
       "t": "Nothing: ignore it",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "A new infection must be looked for."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A long road",
     "multi": true,
     "q": "What does he need for the coming years? Select all.",
     "sec": "pearls",
     "teach": "Weight, vitamins, iron. Spinal fluid again after treatment (6–12 months). Relapse even after years: memory, eyes, joints. All five old labels deleted.",
     "options": [
      {
       "t": "Check the spinal fluid again, and watch memory and eyes for years",
       "ok": true,
       "why": "It returns most dangerously in the brain.",
       "ref": "Whipple chapter, glance, populations and pearls"
      },
      {
       "t": "Iron, B12, folate, vitamin D and plenty of food",
       "ok": true,
       "why": "He has been starving at a full table.",
       "ref": "Whipple chapter, manage"
      },
      {
       "t": "Tell him that he took his tablets rightly, and that the label was wrong",
       "ok": true,
       "why": "He has been blamed for eleven years.",
       "ref": "Whipple chapter; STANDARD"
      },
      {
       "t": "Stop as soon as he feels well",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "After weeks he feels well, but needs a year."
      },
      {
       "t": "Go back to rheumatism drugs for any pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They would open the door again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Wandering joints for years, then diarrhoea and weight loss, worse with immune drugs: Whipple.</b></li><li>Samples of the small bowel with PAS, spinal fluid always too.</li><li>Ceftriaxone for weeks, cotrimoxazole for at least a year.</li><li>A label that never fitted may be taken off.</li></ul>"
  });
})();
