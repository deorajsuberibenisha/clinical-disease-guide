/* Clinical Quest cases, set 508 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: small signs, large danger.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "one-tablet-missing-from-the-box-3m",
   "chapter": "hypoglycaemic-agent-overdose",
   "chapterTitle": "Overdose of sulfonylureas, insulin and other glucose-lowering drugs",
   "title": "One tablet is missing",
   "teaser": "A three-year-old boy plays happily in the waiting room. In his grandmother's box ONE sugar tablet is missing. Glucose 92. 'All fine, go home.' Tonight he could die in his sleep.",
   "specialty": "Paediatrics / Toxicology",
   "hue": 144,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Is Enough",
   "diagnosis": "Swallowed sugar tablet (glibenclamide) in a small child",
   "patient": "Boy, 3 years, 13 kg",
   "setting": "BHU, then district hospital",
   "vitals": {
    "Glucose": "92 mg/dL",
    "Pulse": "108",
    "RR": "24",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The tablet can act only after hours, and then for a whole day."
   },
   "objectives": [
    {
     "t": "Do not trust a good first number",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Watch long enough",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Use the drug that stops the seesaw",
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
   "intro": "<p>An hour ago he <b>was sitting beside the open tablet box</b>. He <b>is lively and hungry</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When, what exactly, how many missing, other tablets in the box; brothers and sisters; eaten since; earlier illness; weight; sleepy, sweating",
       "a": "<b>About an hour; glibenclamide 5 mg, one missing, the others counted; also amlodipine: complete; his sister was at school; well until now.</b>",
       "k": "key",
       "min": 1,
       "why": "Always count ALL tablets: one amlodipine would be a different danger.",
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
       "t": "Awareness, skin, tremor, pupils, mouth, breathing",
       "a": "<b>Lively, dry warm skin; a trace of white on his lip.</b>",
       "k": "key",
       "min": 1,
       "why": "The trace on the lip: he had it in his mouth.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose every hour, for 24 hours, at night too",
       "tier": 1,
       "tat": 2,
       "a": "<b>92 – 88 – 71 – 38 after five hours.</b>",
       "k": "key",
       "why": "He was still playing at 71.",
       "sec": "invest"
      },
      {
       "t": "Potassium, creatinine",
       "tier": 2,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "After insulin poisoning potassium falls, watch it there closely.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Go home?",
     "q": "Glucose 92, he is playing. May he go home?",
     "sec": "glance",
     "teach": "ONE sulfonylurea tablet in a child = 24 h in hospital, glucose hourly. Effect can come after 8–12 h, or more with slow-release.",
     "options": [
      {
       "t": "No: 24 hours in hospital, glucose every hour, even at night",
       "ok": true,
       "why": "The first good number says nothing about the night.",
       "ref": "Sugar tablet overdose chapter, glance, Bhutan note, scenarios and pearls"
      },
      {
       "t": "Yes, with a sweet for the road",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At three in the morning nobody would notice him sweating."
      },
      {
       "t": "Yes, if he is well after two hours",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The fall can come much later."
      },
      {
       "t": "Yes, one tablet is nothing",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "For 13 kilos it can be deadly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the BHU",
     "q": "You are in the BHU, two hours from the hospital. What do you do before the drive?",
     "sec": "manage",
     "teach": "He is awake: let him eat and drink (sugar + rice). Charcoal 1 g/kg = 13 g if within 1 h and awake (STANDARD). Glucose 10% drawn up for the drive, somebody beside him, glucose every 30 min.",
     "options": [
      {
       "t": "Let him eat, take glucose with you, measure on the way, and do not let him travel alone",
       "ok": true,
       "why": "The fall could come on the road.",
       "ref": "Sugar tablet overdose chapter, Bhutan note and manage; details STANDARD"
      },
      {
       "t": "Let him fast until the hospital",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "His sugar would fall faster."
      },
      {
       "t": "Make him vomit with salt water",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Salt poisoning can kill children."
      },
      {
       "t": "Let him sleep in the car",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Sleeping and low sugar look the same."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "38",
     "q": "After five hours: 38, pale, sweating, does not answer. 13 kg. What dose?",
     "sec": "drugs",
     "teach": "Glucose 10% 2–5 mL/kg = 26–65 mL IV in 2–3 min; check after 5–10 min; then drip G10 at 5 mL/kg/h = 65. No vein: glucagon 0.5 mg IM. NOT 50% in small veins (STANDARD).",
     "options": [
      {
       "t": "Glucose 10%, about 30–60 mL into the vein, measure again after ten minutes",
       "ok": true,
       "why": "Quick, but not so much that it shoots over.",
       "ref": "Sugar tablet overdose chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Glucose 50%, 60 mL, quickly",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It burns the vein, and draws water from the brain."
      },
      {
       "t": "Honey into his mouth, as he is asleep",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He is not awake: he would breathe it in."
      },
      {
       "t": "Wait for the laboratory result",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "At 38 brain cells are dying."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The seesaw",
     "q": "Up to 160, down to 41. Up again, down again, three times. What stops this?",
     "sec": "glance",
     "teach": "Each glucose push calls out more insulin. Octreotide 1–1.25 µg/kg = about 13–16 µg under the skin every 6 h (STANDARD) closes the pancreas. After last dose 12–24 h without glucose drip.",
     "options": [
      {
       "t": "Octreotide about 15 micrograms under the skin",
       "ok": true,
       "why": "It closes the door through which insulin comes out.",
       "ref": "Sugar tablet overdose chapter, glance, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "Ever more glucose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Each push calls out the next insulin."
      },
      {
       "t": "Octreotide 1.5 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is a hundred times his dose."
      },
      {
       "t": "Insulin when it is 160",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would push him down for ever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The box",
     "multi": true,
     "q": "He goes home on day three. What do you settle? Select all.",
     "sec": "manage",
     "teach": "Grandmother: glibenclamide in old age is risky itself: ask her doctor. One-tablet killers for toddlers: sugar tablets, amlodipine, chloroquine, opioids, theophylline, tricyclics (STANDARD).",
     "options": [
      {
       "t": "Grandmother's tablets go into a locked box, high up",
       "ok": true,
       "why": "Next time it would perhaps be the heart tablet.",
       "ref": "Sugar tablet overdose chapter, Bhutan note"
      },
      {
       "t": "Ask whether glibenclamide is still right for the grandmother",
       "ok": true,
       "why": "It often lowers sugar for too long in old people.",
       "ref": "Sugar tablet overdose chapter, populations; change STANDARD"
      },
      {
       "t": "Teach the family: sweating, pale, sleepy = sugar and hospital",
       "ok": true,
       "why": "They were the ones who noticed the missing tablet.",
       "ref": "Sugar tablet overdose chapter, presentation"
      },
      {
       "t": "Scold the grandmother",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Next time she would not tell."
      },
      {
       "t": "Regular insulin tests for years",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "One tablet leaves no diabetes."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One sugar tablet in a small child: 24 hours in hospital, glucose every hour.</b></li><li>A good first value deceives.</li><li>Glucose 10%, then octreotide if it falls again.</li><li>Lock all tablets away.</li></ul>"
  });

  add({
   "id": "the-butcher-with-bleeding-gums-45m",
   "chapter": "crimean-congo-haemorrhagic-fever",
   "chapterTitle": "Crimean-Congo haemorrhagic fever (CCHF)",
   "title": "Do not go in yet",
   "teaser": "A 45-year-old cattle trader, back from a market abroad, bleeds from his gums and from every needle prick. The nurse is just putting on ordinary gloves. The first treatment is a closed door.",
   "specialty": "Infectious disease / Public health",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stop at the Door",
   "diagnosis": "Suspected Crimean-Congo haemorrhagic fever",
   "patient": "Man, 45 years, 70 kg",
   "setting": "Regional hospital near the border",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "118",
    "BP": "92/58",
    "RR": "26"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This illness passes on by blood. More than one hospital has lost staff to it."
   },
   "objectives": [
    {
     "t": "Protect everybody first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Call before you test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Support him, and look for what is curable",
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
   "intro": "<p>Six days ago he <b>slaughtered animals abroad</b>. For four days <b>fever, muscle pain, vomiting</b>, since this morning <b>blood</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From the door: travel, animals, blood, ticks, ill people there; day of fever; bleeding; tablets: ibuprofen; who touched him, who drew blood; vaccines; pregnancy at home",
       "a": "<b>Cattle market abroad 6 days ago, cut himself while slaughtering, removed ticks; diclofenac for the pain; wife washed his bloody shirt; one nurse drew blood with gloves only.</b>",
       "k": "key",
       "min": 1,
       "why": "Slaughter, ticks, cut: three ways in. Wife and nurse are on the list.",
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
       "t": "Only what is needed, in full protection: skin, gums, belly, awareness, needle sites",
       "a": "<b>Large bruises at needle sites; gums ooze; liver sore; clear, very tired; red face and eyes.</b>",
       "k": "key",
       "min": 1,
       "why": "Bruises at each prick: as few needles as possible.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ONE sample, laboratory warned BEFORE, triple packing: blood count, liver, clotting, malaria quick test",
       "tier": 1,
       "tat": 15,
       "a": "<b>Platelets 24,000; AST 1,850; clotting prolonged; malaria negative.</b>",
       "k": "key",
       "why": "Low platelets and high AST fit. Malaria must be asked in every fever from abroad.",
       "sec": "invest"
      },
      {
       "t": "PCR in the reference laboratory, via the RCDC",
       "tier": 1,
       "tat": 15,
       "a": "<b>Positive after two days.</b>",
       "k": "key",
       "why": "Nobody here grows or opens it.",
       "sec": "invest"
      },
      {
       "t": "Dengue, scrub typhus, leptospirosis",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Until then doxycycline costs little, and may save.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the door",
     "q": "What is the first action?",
     "sec": "glance",
     "teach": "Single room, door closed, own toilet. As few people as possible. Gloves × 2, waterproof gown, mask FFP2, face shield, boots. A buddy checks taking OFF.",
     "options": [
      {
       "t": "Isolate him, and only enter in full protection, with a second person who watches",
       "ok": true,
       "why": "The most dangerous moment is taking the clothes off.",
       "ref": "CCHF chapter, glance, manage and pearls; details STANDARD"
      },
      {
       "t": "Quickly draw blood with gloves on",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "One splash into the eye can be enough."
      },
      {
       "t": "Put him into the four-bed room",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Three patients and all visitors would be at risk."
      },
      {
       "t": "Send him home until it is clear",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "His family would be nursing him with bare hands."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whom to call",
     "q": "It is Saturday, 9 pm. Whom do you tell, and when?",
     "sec": "scenarios",
     "teach": "Suspicion is enough. RCDC + hospital leadership NOW. Laboratory before any sample. In Bhutan rarely or never reported: travel + animals count.",
     "options": [
      {
       "t": "The RCDC and the hospital management at once, and the laboratory before any sample",
       "ok": true,
       "why": "For a suspicion like this there is no weekend.",
       "ref": "CCHF chapter, glance, Bhutan note and scenarios"
      },
      {
       "t": "The RCDC on Monday, when the result is there",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then twenty more people would have had contact."
      },
      {
       "t": "Nobody, so as not to spread fear",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Silence spreads the germ."
      },
      {
       "t": "The newspaper",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His name belongs to nobody but the team."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What helps him now? Select all.",
     "sec": "manage",
     "teach": "Fluid in 250–500 mL steps, platelets/plasma when bleeding, paracetamol max 2–3 g (liver), ceftriaxone + doxycycline until excluded, ribavirin by protocol early (proof is weak). No IM, no NSAID.",
     "options": [
      {
       "t": "Fluid in steps, platelets and plasma for bleeding",
       "ok": true,
       "why": "Good support saves most of those who live.",
       "ref": "CCHF chapter, glance and drugs; steps STANDARD"
      },
      {
       "t": "Doxycycline and ceftriaxone until scrub typhus and other infections are excluded",
       "ok": true,
       "why": "What is curable must not be missed.",
       "ref": "CCHF chapter, ddx; treatment STANDARD"
      },
      {
       "t": "Talk with the specialist about ribavirin, early",
       "ok": true,
       "why": "Later it helps less, and the proof is weak.",
       "ref": "CCHF chapter, drugs"
      },
      {
       "t": "Diclofenac again for the pain",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Diclofenac makes him bleed even more."
      },
      {
       "t": "Vitamin K into the muscle",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A bruise the size of a hand would follow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "The nurse pricked herself with the used needle this morning. What do you do?",
     "sec": "populations",
     "teach": "Wash with soap + water, do not squeeze. Report. Temperature twice a day × 14 days, no work on patients at fever. Ribavirin by protocol within hours. HIV/HBV/HCV as well.",
     "options": [
      {
       "t": "Wash, report, take the temperature twice a day for 14 days, and ask at once about ribavirin",
       "ok": true,
       "why": "She is not guilty, she is a patient with a plan.",
       "ref": "CCHF chapter, glance, populations and scenarios; details STANDARD"
      },
      {
       "t": "Say nothing, so that nobody worries",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If she fell ill, she would infect her children."
      },
      {
       "t": "Lock her in for 14 days, without a phone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She needs watching and care, not a prison."
      },
      {
       "t": "Cut the wound, and suck it out",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Cutting only opens more ways in."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Those around him",
     "q": "What do you do about the wife, the driver, the market?",
     "sec": "glance",
     "teach": "List of all contacts: 14 days of watching. Clothes: soak in chlorine 0.5%, gloves. Dead: safe burial/cremation with dignity. Ticks: crush none with fingers; slaughter: gloves, goggles; repellent.",
     "options": [
      {
       "t": "Make a list, watch each one for 14 days, and explain ticks and slaughter with gloves",
       "ok": true,
       "why": "Calm facts prevent panic and further cases.",
       "ref": "CCHF chapter, glance and pearls; hygiene STANDARD"
      },
      {
       "t": "Kill all the cattle in the district",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The animals are hardly ill, and it would ruin people."
      },
      {
       "t": "Test them all today",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Without symptoms the test can still be negative."
      },
      {
       "t": "Nothing: he was infected abroad",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He was infected abroad, but his blood is here now."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + bleeding + animals, ticks or travel: first the closed door and full protection.</b></li><li>Call the RCDC on suspicion. Warn the laboratory.</li><li>Support, no diclofenac, cover what is curable.</li><li>Contacts 14 days. A needle prick is an emergency.</li></ul>"
  });

  add({
   "id": "not-only-rhesus-matters-31f",
   "chapter": "red-cell-alloimmunisation",
   "chapterTitle": "Red cell alloimmunisation in pregnancy (haemolytic disease of the fetus and newborn)",
   "title": "'She is Rh positive, all fine'",
   "teaser": "A 31-year-old woman is expecting her third child. Rh positive, so no one looked further. Only in small print stands: 'antibody screen: anti-K 1:4'. A small number, a large danger.",
   "specialty": "Obstetrics / Transfusion",
   "hue": 292,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Small Print",
   "diagnosis": "Kell antibodies endangering the unborn child",
   "patient": "Woman, 31 years, 58 kg, 20 weeks pregnant",
   "setting": "Regional hospital antenatal clinic",
   "vitals": {
    "BP": "108/66",
    "Pulse": "84",
    "Temp": "36.7 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This antibody does not only destroy blood, it stops its making. The child can die without a warning."
   },
   "objectives": [
    {
     "t": "Read the whole result",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Watch the child, not the number",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Be ready for birth and for the weeks after",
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
   "intro": "<p>She <b>feels well, and the child moves</b>. After her second birth she <b>got three units of blood</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Earlier children: yellow, pale, blood exchange, stillbirth; blood given: when, why; miscarriage; father the same; his blood; child's movements; anti-D injections",
       "a": "<b>Two healthy children by the same father; blood three years ago after heavy bleeding; no miscarriage; nobody ever told her about antibodies.</b>",
       "k": "key",
       "min": 1,
       "why": "The blood was tested for A, B and Rh, but not for Kell.",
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
       "t": "Pressure, belly height, child's heart, swelling",
       "a": "<b>Belly right for 20 weeks; heart 146; no swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "The mother feels nothing. Only ultrasound sees the child's blood.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Antibody screen repeated, kind and titre",
       "tier": 1,
       "tat": 15,
       "a": "<b>Anti-K 1:4.</b>",
       "k": "key",
       "why": "For anti-D one watches from about 1:16 or 1:32. For Kell every value counts.",
       "sec": "invest"
      },
      {
       "t": "Father's Kell group",
       "tier": 1,
       "tat": 15,
       "a": "<b>Kell positive, mixed.</b>",
       "k": "key",
       "why": "So the child has it with a chance of 50%. If he were negative, there would be no danger from him.",
       "sec": "invest"
      },
      {
       "t": "Child's Kell gene from the mother's blood (sent abroad)",
       "tier": 2,
       "tat": 15,
       "a": "<b>Kell positive.</b>",
       "k": "key",
       "why": "Without a needle into the womb.",
       "sec": "invest"
      },
      {
       "t": "Doppler of the child's brain artery (MCA-PSV)",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.2 times the average today; at 25 weeks 1.62.</b>",
       "k": "key",
       "why": "Thin blood runs faster. Over 1.5: serious anaemia.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rh positive",
     "q": "'She is Rh positive, so she needs no antibody test.' What do you say?",
     "sec": "glance",
     "teach": "EVERY pregnant woman: group + antibody screen at the first visit and at 28 weeks. Dangerous: D, c, Kell. From blood or earlier children.",
     "options": [
      {
       "t": "Everyone needs the antibody screen, as Rh is only one of many",
       "ok": true,
       "why": "She got the Kell antibody from the blood that saved her.",
       "ref": "Alloimmunisation chapter, glance"
      },
      {
       "t": "Right, it is settled",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The child would be lost without anyone knowing why."
      },
      {
       "t": "Only in the last month",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The damage begins before 20 weeks."
      },
      {
       "t": "Only after a stillbirth",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Then it is too late for one child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Only 1:4",
     "q": "'1:4 is very low, check again in two months.' What do you answer?",
     "sec": "pearls",
     "teach": "Kell: the titre does NOT match the danger, as it stops blood making. Any titre = fetal medicine now.",
     "options": [
      {
       "t": "With Kell any value counts: refer her to fetal medicine now",
       "ok": true,
       "why": "A low number can hide a very pale child.",
       "ref": "Alloimmunisation chapter, glance, scenarios and pearls"
      },
      {
       "t": "Agreed, two months",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The child could have died by then."
      },
      {
       "t": "Give anti-D",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It protects only against anti-D antibodies, before they arise."
      },
      {
       "t": "End the pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is not a reason: the child can be treated."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watching",
     "q": "How does one see from outside whether the child's blood is thin?",
     "sec": "manage",
     "teach": "Doppler MCA-PSV every 1–2 weeks from 16–18 weeks. Over 1.5 × average: moderate to severe. Water in belly/skin (hydrops): very late sign.",
     "options": [
      {
       "t": "Doppler of the brain artery every one to two weeks: thin blood flows faster",
       "ok": true,
       "why": "So one notices it weeks before water collects.",
       "ref": "Alloimmunisation chapter, glance and scenarios"
      },
      {
       "t": "By the mother's haemoglobin",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It says nothing about the child."
      },
      {
       "t": "By its weight",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It stays normal for long."
      },
      {
       "t": "When it stops moving",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Then it is mostly too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "1.62",
     "q": "25 weeks, Doppler 1.62. What does the child need?",
     "sec": "scenarios",
     "teach": "Blood through the cord vein in the womb (IUT), O negative, Kell-negative, irradiated; abroad; repeated every 2–4 weeks, birth about 36–37 weeks (STANDARD). Survival over 90%.",
     "options": [
      {
       "t": "Blood through the umbilical vein, in the womb, at a centre abroad, this week",
       "ok": true,
       "why": "The road must have been planned beforehand.",
       "ref": "Alloimmunisation chapter, glance, Bhutan note and scenarios; schedule STANDARD"
      },
      {
       "t": "Iron for the mother",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is not a lack of iron."
      },
      {
       "t": "Birth today at 25 weeks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Too early, when it can be treated inside."
      },
      {
       "t": "Look again in a month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It would have died of heart failure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After the birth",
     "multi": true,
     "q": "He is born at 36 weeks, pink and well. What must not be forgotten? Select all.",
     "sec": "populations",
     "teach": "Bilirubin at birth + every 4–6 h, light, exchange; late anaemia: Hb WEEKLY for 6–12 weeks (blood from the womb hides his own missing cells). Mother: card for blood.",
     "options": [
      {
       "t": "Haemoglobin each week for two to three months",
       "ok": true,
       "why": "He can turn pale at home weeks later.",
       "ref": "Alloimmunisation chapter, glance, populations and pearls; duration STANDARD"
      },
      {
       "t": "Bilirubin from birth on, and light early",
       "ok": true,
       "why": "The antibodies are still in his blood.",
       "ref": "Alloimmunisation chapter, glance and manage"
      },
      {
       "t": "A card for the mother: 'Kell antibodies: Kell-negative blood'",
       "ok": true,
       "why": "At the next bleeding minutes count.",
       "ref": "Alloimmunisation chapter; STANDARD"
      },
      {
       "t": "No breastfeeding because of the antibodies",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Her milk does him no harm, only good."
      },
      {
       "t": "Iron drops from the first day because he is pale",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "After blood in the womb he often has too much iron."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Every pregnant woman: antibody screen, even if Rh positive.</b></li><li>Kell: any titre counts. Refer at once.</li><li>Doppler of the brain artery over 1.5: blood in the womb.</li><li>After birth weekly Hb for months.</li></ul>"
  });

  add({
   "id": "pain-on-the-high-pass-24m",
   "chapter": "splenic-infarct-abscess",
   "chapterTitle": "Splenic infarction and splenic abscess",
   "title": "The soldier on the high pass",
   "teaser": "A healthy 24-year-old recruit from abroad gets a stabbing pain under his left ribs at 4,300 metres. 'He is not used to walking,' they joke. He carries something in his blood that he does not know about.",
   "specialty": "Emergency / Haematology",
   "hue": 164,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What the Mountain Shows",
   "diagnosis": "Splenic infarct from sickle cell trait at high altitude",
   "patient": "Man, 24 years, 68 kg",
   "setting": "District hospital at 2,900 m",
   "vitals": {
    "SpO2": "84%",
    "Pulse": "110",
    "Temp": "37.9 °C",
    "BP": "126/78"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In thin air his red cells become stiff, and clog the spleen."
   },
   "objectives": [
    {
     "t": "Think of the spleen on the left",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Bring him down, and give oxygen",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Exclude the dangerous other causes",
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
   "intro": "<p>On the second day at altitude <b>severe pain under the left ribs, up into the shoulder</b>. He <b>vomited twice</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Altitude, days, speed of ascent; pain: beginning, breath, shoulder; fall, blow; fever before, teeth, needles; irregular heart; family: blood illness; drink; urine colour; headache, cough",
       "a": "<b>From 300 m to 4,300 m in two days; no fall; well before; no drugs; father and an aunt 'with a blood illness', never tested himself; dark urine; slight headache.</b>",
       "k": "key",
       "min": 1,
       "why": "Family with blood illness + altitude: sickle cell trait. In the lowlands he never noticed it.",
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
       "t": "Belly left above, ribs, lungs, heart: murmur, rhythm; nails, skin, eyes, legs, awareness",
       "a": "<b>Very sore under the left ribs, no hardness of the whole belly; no murmur; regular pulse; no spots; clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Murmur + fever would mean: bits from a heart valve.",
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
       "a": "<b>Two thirds of the spleen without blood, wedge-shaped; no tear, no pus, no free blood.</b>",
       "k": "key",
       "why": "It also shows an abscess or a tear.",
       "sec": "invest"
      },
      {
       "t": "Sickle test, haemoglobin analysis",
       "tier": 1,
       "tat": 20,
       "a": "<b>Sickle test positive; HbS 38%, HbA 58%.</b>",
       "k": "key",
       "why": "Trait, not the disease: there would be no HbA.",
       "sec": "invest"
      },
      {
       "t": "ECG, heart ultrasound, three blood cultures",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal; negative.</b>",
       "k": "key",
       "why": "So neither atrial fibrillation nor infected valve.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 14.2, platelets 190.</b>",
       "k": "key",
       "why": "Normal: it is no blood cancer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Left side",
     "q": "Pain below the left ribs, rising to the shoulder. Which organ do you think of?",
     "sec": "presentation",
     "teach": "Spleen: infarct, abscess, tear. Also lung base, pancreas, kidney, stomach, heart. At altitude + unknown origin/family: sickle trait.",
     "options": [
      {
       "t": "The spleen: CT with contrast",
       "ok": true,
       "why": "The pain in the shoulder comes from the diaphragm above it.",
       "ref": "Spleen chapter, glance, presentation and ddx"
      },
      {
       "t": "A pulled muscle: ointment",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A muscle gives no fever and no SpO₂ of 84%."
      },
      {
       "t": "The appendix",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It lies on the other side."
      },
      {
       "t": "Homesickness",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Homesickness does not make wedges in the CT."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why here",
     "q": "Why did it happen on the pass, and never at home?",
     "sec": "populations",
     "teach": "Trait: 35–40% HbS. Under lack of oxygen, dryness, cold, effort cells turn stiff. Spleen is the first. Also muscle breakdown with extreme effort.",
     "options": [
      {
       "t": "In thin air some of his red cells become stiff sickles, and clog the spleen",
       "ok": true,
       "why": "At home there is enough oxygen, so nobody knew.",
       "ref": "Spleen chapter, Bhutan note and populations"
      },
      {
       "t": "He ate something bad",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Food does not cut off the spleen."
      },
      {
       "t": "He has sickle cell disease",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Then he would have been ill since childhood, and anaemic."
      },
      {
       "t": "From carrying the rucksack on the left",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not block vessels."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What does he need now?",
     "sec": "manage",
     "teach": "Down below 2,000–2,500 m, oxygen to over 94%, fluid 1.5–2 mL/kg/h = 100–135 mL/h, paracetamol + morphine. No blood thinner for this cause. Ultrasound again (STANDARD).",
     "options": [
      {
       "t": "Oxygen, fluid, real pain relief, and down to the valley",
       "ok": true,
       "why": "The mountain is the cause: so it must end.",
       "ref": "Spleen chapter, glance and manage; altitude and amounts STANDARD"
      },
      {
       "t": "Take out the spleen today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most heal without a knife."
      },
      {
       "t": "Let him rest up here for a week",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The rest of the spleen would go too."
      },
      {
       "t": "Aspirin and marching on",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could bleed, and clog further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another left side",
     "q": "Next door: a diabetic of 60, fever 39.6 °C, same place, CT: several hollows with pus. What is different?",
     "sec": "glance",
     "teach": "Abscess: cultures, heart ultrasound (valve!), melioidosis (ceftazidime 2 g every 6–8 h), TB. Ceftriaxone + vancomycin + metronidazole, needle/tube. Many chambers/failed: take it out + vaccines.",
     "options": [
      {
       "t": "Pus: cultures, look at the heart valves, antibiotics and a tube, and think of melioidosis and TB",
       "ok": true,
       "why": "In diabetics melioidosis loves the spleen.",
       "ref": "Spleen chapter, glance, Bhutan note, manage and scenarios; dose STANDARD"
      },
      {
       "t": "The same: down to the valley and fluid",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would die of blood poisoning."
      },
      {
       "t": "A blood thinner",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In infected bits it can cause a brain bleed."
      },
      {
       "t": "Antibiotic tablets, and home",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Pus in the spleen needs draining."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "What do you tell him and his unit? Select all.",
     "sec": "pearls",
     "teach": "Not over about 2,500–3,000 m without advice, slow ascent, drink. Family testing, partner before children. Spleen lost or shrunken: vaccines against pneumococcus, meningococcus, Hib + fever card.",
     "options": [
      {
       "t": "No more quick ascents to great heights, drink much, and stop at the first pain",
       "ok": true,
       "why": "At lower altitude he can live and work normally.",
       "ref": "Spleen chapter, Bhutan note; limits STANDARD"
      },
      {
       "t": "Vaccines, if his spleen no longer works",
       "ok": true,
       "why": "Without a spleen some germs kill in hours.",
       "ref": "Spleen chapter, glance, manage and pearls"
      },
      {
       "t": "Offer the test to his partner before they have children",
       "ok": true,
       "why": "If both carry it, a child can have the full disease.",
       "ref": "Spleen chapter; STANDARD"
      },
      {
       "t": "Discharge him as 'unfit for any work'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He is healthy, and only the height is dangerous."
      },
      {
       "t": "Penicillin allergy card, to be safe",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He has none, and it would harm him later."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pain under the left ribs at altitude: think of the spleen, and of sickle cell trait.</b></li><li>Oxygen, fluid, pain relief, and down.</li><li>Fever + hollows: pus. Cultures, heart valves, melioidosis, TB.</li><li>Spleen gone: vaccines and a fever card.</li></ul>"
  });

  add({
   "id": "two-hundred-and-forty-beats-28w",
   "chapter": "non-immune-hydrops",
   "chapterTitle": "Non-immune hydrops fetalis",
   "title": "Treat the child through the mother",
   "teaser": "At 28 weeks the ultrasound shows water in the child's belly, chest and skin. 'Nothing can be done.' Nobody has counted its heartbeat. The Doppler sounds like a sewing machine.",
   "specialty": "Obstetrics / Fetal medicine",
   "hue": 236,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Count the Heartbeat",
   "diagnosis": "Unborn child in heart failure from a racing rhythm",
   "patient": "Woman, 25 years, 62 kg, 28 weeks pregnant",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "112/70",
    "Pulse": "82",
    "Temp": "36.8 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Its heart races so fast that it can no longer fill. Without treatment it will die in days."
   },
   "objectives": [
    {
     "t": "Count before giving up",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the child through the mother",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Watch over the mother as well",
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
   "intro": "<p>She comes because <b>her belly has grown very quickly</b> and <b>the child moves less</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Movements, growth of the belly; rash, fever, contact with a child with red cheeks; blood group, antibodies; earlier losses; origin, thalassaemia; caffeine, drugs; tightness, breath, headache; twins; mother's heart illness",
       "a": "<b>Moves less for three days; no rash; Rh positive, antibodies negative; first pregnancy; one child; no heart trouble; no tablets.</b>",
       "k": "key",
       "min": 1,
       "why": "Antibodies negative: not the blood group kind. Then the cause is often in the heart.",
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
       "t": "Belly height, contractions, child's heart: count for a whole minute; mother's pressure, swelling, urine",
       "a": "<b>Belly as at 33 weeks; child's heart about 240, regular; mother: pressure normal, no swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal is 110–160. At 240 nobody can count: it whirs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound of the child, with rhythm",
       "tier": 1,
       "tat": 30,
       "a": "<b>240, atria and chambers 1:1, heart built normally, weak.</b>",
       "k": "key",
       "why": "Built normally and only too fast: curable.",
       "sec": "invest"
      },
      {
       "t": "Doppler of the brain artery",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.1 times the average: no anaemia.</b>",
       "k": "key",
       "why": "It excludes parvovirus and thalassaemia as the driver.",
       "sec": "invest"
      },
      {
       "t": "Parvovirus, CMV, toxoplasma, syphilis; mother's haemoglobin analysis",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative; normal.</b>",
       "k": "key",
       "why": "It belongs to every such search. Syphilis would be curable as well.",
       "sec": "invest"
      },
      {
       "t": "Mother: ECG, potassium, calcium, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal; potassium 4.2.</b>",
       "k": "key",
       "why": "SHE takes the heart drug: so her heart is tested first.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nothing to be done?",
     "q": "Water in belly, chest and skin. 'Nothing can be done.' What do you ask first?",
     "sec": "glance",
     "teach": "Search what is curable: rhythm (SVT/flutter), anaemia (parvovirus: blood), syphilis, water in the chest, twins. Otherwise often poor outlook: honest.",
     "options": [
      {
       "t": "'How fast is its heart beating, and is it built normally?'",
       "ok": true,
       "why": "A too fast heart is one of the few causes that can be healed.",
       "ref": "Hydrops chapter, glance, scenarios and pearls"
      },
      {
       "t": "'Would you like to end the pregnancy?'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Before the cause is known this question is premature."
      },
      {
       "t": "'Is it a girl or a boy?'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It has no meaning for its life."
      },
      {
       "t": "Nothing: come back in four weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It will not live that long."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Through the mother",
     "q": "The child has 240 beats, 28 weeks. How do you treat it?",
     "sec": "manage",
     "teach": "Through the placenta: digoxin (weak when water has collected), better flecainide 100 mg × 3 or sotalol to the mother, ECG before + daily at first (STANDARD). Heart doctor for mother and child.",
     "options": [
      {
       "t": "With a heart drug such as flecainide or digoxin that the MOTHER takes, in hospital with ECG",
       "ok": true,
       "why": "It passes through the placenta, and slows the child's heart.",
       "ref": "Hydrops chapter, drugs and scenarios; doses STANDARD"
      },
      {
       "t": "Birth today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At 28 weeks, with a failing heart: a very bad start."
      },
      {
       "t": "Salbutamol for the mother",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would make the child's heart faster still."
      },
      {
       "t": "Furosemide for the mother",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not take water from the child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her safety",
     "q": "She takes flecainide. What must be watched in HER?",
     "sec": "drugs",
     "teach": "ECG: QRS more than 25% wider, QT over 500: stop. Potassium over 4. Level. Dizzy, seeing yellow, vomiting (digoxin). Not with metoclopramide/ondansetron/erythromycin without checking.",
     "options": [
      {
       "t": "ECG, potassium, and signs such as dizziness or vomiting, each day at the beginning",
       "ok": true,
       "why": "She is healthy, and must remain so.",
       "ref": "Hydrops chapter, drugs; checks STANDARD"
      },
      {
       "t": "Nothing: she is young",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Such drugs can trigger dangerous rhythms even in healthy people."
      },
      {
       "t": "Only the child",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The drug works in two hearts."
      },
      {
       "t": "Double the dose every six hours, until the child is slower",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Her own heart could stop."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mirror",
     "q": "A week later she herself swells up: pressure 158/102, protein in the urine, breathless. What is it?",
     "sec": "scenarios",
     "teach": "Mirror syndrome: mother swells like the child, like pre-eclampsia, but blood THIN. Child getting better: may pass. Otherwise birth. Magnesium, pressure treatment, watch lungs.",
     "options": [
      {
       "t": "Mirror syndrome: she becomes ill like her child. Her life goes first: treat her, and plan the birth",
       "ok": true,
       "why": "If the child does not get better quickly, the birth ends it.",
       "ref": "Hydrops chapter, glance, presentation, scenarios and pearls"
      },
      {
       "t": "Too much salt",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not explain protein and breathlessness."
      },
      {
       "t": "Normal in late pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "158/102 with protein is never normal."
      },
      {
       "t": "Three litres of fluid, as the blood is thin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The water would run into her lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Good news",
     "multi": true,
     "q": "After ten days the heart beats at 145, and the water is going. What do you plan? Select all.",
     "sec": "manage",
     "teach": "Go on with the drug until birth. Ultrasound twice weekly, then weekly. Birth at term in the hospital with newborn unit; ECG of the newborn (WPW), it can race again: teach the parents to count.",
     "options": [
      {
       "t": "Go on with the drug until birth, with regular ultrasound",
       "ok": true,
       "why": "If stopped, the race begins again.",
       "ref": "Hydrops chapter, manage; STANDARD"
      },
      {
       "t": "Birth where there is a newborn unit, and an ECG for the child",
       "ok": true,
       "why": "In some it returns after birth.",
       "ref": "Hydrops chapter, manage; STANDARD"
      },
      {
       "t": "Tell her honestly: the outlook is now good, but we are watching",
       "ok": true,
       "why": "She has been told that there was no hope.",
       "ref": "Hydrops chapter, glance; STANDARD"
      },
      {
       "t": "Stop the drug as soon as 145 is reached",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is 145 BECAUSE of the drug."
      },
      {
       "t": "Birth at home, as all is well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A newborn with 260 beats needs help in minutes."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Water in the unborn child: count the heartbeat, before anyone says 'hopeless'.</b></li><li>Over 200: treat through the mother, with ECG.</li><li>Thin blood in the brain Doppler: parvovirus, blood in the womb.</li><li>Mother swells and pressure rises: mirror syndrome.</li></ul>"
  });
})();
