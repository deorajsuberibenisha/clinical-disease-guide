/* Clinical Quest cases, set 482 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: poisons and toxins.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "sunburn-in-the-ward-7f",
   "chapter": "toxic-shock-syndrome",
   "chapterTitle": "Toxic shock syndrome (staphylococcal and streptococcal)",
   "title": "A sunburn she did not get from the sun",
   "teaser": "A seven-year-old girl was getting over chickenpox. One blister is now red and painful. Today she is burning red all over, and her pressure is falling.",
   "specialty": "Infectious disease / Critical care",
   "hue": 8,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Switch Off the Toxin",
   "diagnosis": "Streptococcal toxic shock after chickenpox",
   "patient": "Girl, 7 years, 22 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "40.1 °C",
    "Pulse": "168",
    "BP": "72/38",
    "SpO2": "94%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A toxin is shutting down her organs hour by hour."
   },
   "objectives": [
    {
     "t": "Read fever, shock and a red skin together",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Kill the germ and stop its toxin",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find and clean the source",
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
   "intro": "<p>On <b>day 5 of chickenpox</b> she is <b>red like after sunburn</b>, vomits, and is <b>confused</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Chickenpox: start, fever course; painful blister; medicines; tampon, packing, wound; urine; rash; ticks; contacts",
       "a": "<b>Fever had gone, and came back higher; one blister on the thigh hurts terribly; ibuprofen for three days; no urine for ten hours; younger brother has a sore throat.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever that returns on day 4–5 of chickenpox means bacteria, until proved otherwise.",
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
       "t": "Whole skin, the painful place, mouth, eyes, mind, refill, belly, joints",
       "a": "<b>Red all over, fades on pressure; thigh swollen, dusky, much more painful than it looks; red eyes; refills in 5 seconds; confused.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain far beyond what you see means infection in the deep layers.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, gas, creatinine, liver, clotting, CK, blood count",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lactate 6.1; creatinine 1.9 mg/dL; ALT 210; platelets 78,000; CK 3,400.</b>",
       "k": "key",
       "why": "Kidney, liver, blood and muscle all fail: it is a toxin, not a rash.",
       "sec": "invest"
      },
      {
       "t": "Blood and wound cultures, before the antibiotic if that takes no time",
       "tier": 1,
       "tat": 20,
       "a": "<b>Chains of round germs (streptococci) from the blister.</b>",
       "k": "key",
       "why": "It names the germ.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three signs",
     "q": "Fever, low pressure and a red skin all over, after chickenpox. What is it?",
     "sec": "glance",
     "teach": "Fever + shock + sunburn-like skin = toxic shock. Sources: infected chickenpox, burns, wounds, tampon, nose packing, after birth.",
     "options": [
      {
       "t": "Toxic shock from bacteria in a blister",
       "ok": true,
       "why": "The toxin, not the number of germs, causes the shock.",
       "ref": "TSS chapter, glance and scenarios"
      },
      {
       "t": "Ordinary chickenpox",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not lower pressure to 72/38."
      },
      {
       "t": "An allergy to ibuprofen",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Allergy does not give 40 °C with failing kidneys."
      },
      {
       "t": "Sunburn",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She has lain in bed for five days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which antibiotics",
     "q": "What do you give within the first hour, at 22 kg?",
     "sec": "glance",
     "teach": "Penicillin (or cloxacillin/ceftriaxone + vancomycin until the germ is known) PLUS clindamycin 10–13 mg/kg every 8 hours = 220–290 mg (doses STANDARD). Clindamycin stops the toxin.",
     "options": [
      {
       "t": "Penicillin IV plus clindamycin 220–290 mg IV, and vancomycin until the germ is certain",
       "ok": true,
       "why": "One kills the germ, the other stops the making of its toxin.",
       "ref": "TSS chapter, glance, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "Penicillin alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The toxin would go on being made."
      },
      {
       "t": "Aciclovir alone",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The virus is no longer the killer."
      },
      {
       "t": "Clindamycin 2,900 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times the dose could stop her heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "What else belongs to the first hour? Select all.",
     "sec": "manage",
     "teach": "Oxygen, fluid 10–20 mL/kg (220–440 mL) and look again (STANDARD), early adrenaline or noradrenaline, glucose, intensive care.",
     "options": [
      {
       "t": "Fluid 220–440 mL, and then look again at liver, lungs and pulse",
       "ok": true,
       "why": "Her vessels leak and are wide open.",
       "ref": "TSS chapter, manage; volume STANDARD"
      },
      {
       "t": "Noradrenaline or adrenaline early, if pressure stays low",
       "ok": true,
       "why": "Fluid alone often fails here.",
       "ref": "TSS chapter, drugs; STANDARD"
      },
      {
       "t": "The surgeon to her bed, now",
       "ok": true,
       "why": "The dusky, very painful thigh may be dying.",
       "ref": "TSS chapter, scenarios and pearls"
      },
      {
       "t": "More ibuprofen for the fever",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is linked with worse skin infection in chickenpox, and harms kidneys. STANDARD."
      },
      {
       "t": "A dose of steroid, and wait",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It does not remove the source."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The thigh",
     "q": "The surgeon says, 'Let us see how the thigh is tomorrow.' What do you answer?",
     "sec": "pearls",
     "teach": "Severe pain + dusky skin + shock: open it today. Dead tissue makes toxin, and antibiotics do not reach it. A scan must not delay.",
     "options": [
      {
       "t": "'It must be opened today. Dead tissue feeds the shock'",
       "ok": true,
       "why": "Each hour of waiting raises the risk of death.",
       "ref": "TSS chapter, scenarios and pearls"
      },
      {
       "t": "'Good, tomorrow'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She may not live until then."
      },
      {
       "t": "'Let us warm it'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Heat makes dying tissue worse."
      },
      {
       "t": "'First an MRI in another town'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It would cost the hours she needs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others at risk",
     "q": "Who else can have the same shock, and what must you look for?",
     "sec": "pearls",
     "teach": "Menstruating woman: look for a tampon. After birth: womb. Nose packing: out. Burns, small wounds. Report severe streptococcal disease; watch the household.",
     "options": [
      {
       "t": "A woman with a forgotten tampon, after birth, with nose packing, or burns: find it and remove it",
       "ok": true,
       "why": "No antibiotic works while the source stays.",
       "ref": "TSS chapter, glance and pearls"
      },
      {
       "t": "Only children",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Adults get it as well, often from small wounds."
      },
      {
       "t": "Only people with chickenpox",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Chickenpox is only one of many doors."
      },
      {
       "t": "Only people with a large wound",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A tiny scratch is enough for the germ."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + shock + red skin all over = toxic shock.</b></li><li>Penicillin AND clindamycin: kill, and stop the toxin.</li><li>Find the source: blister, wound, tampon, packing, womb.</li><li>Pain beyond what you see: surgeon today.</li></ul>"
  });

  add({
   "id": "drank-from-the-cola-bottle-2m",
   "chapter": "hydrocarbon-poisoning",
   "chapterTitle": "Hydrocarbon (kerosene, petrol) poisoning",
   "title": "It was in the cola bottle",
   "teaser": "A two-year-old boy drank lamp kerosene from a cola bottle and coughed hard. His grandmother holds salt water ready, to make him vomit.",
   "specialty": "Paediatrics / Toxicology",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keep It Down",
   "diagnosis": "Kerosene poisoning with lung injury",
   "patient": "Boy, 2 years, 11 kg",
   "setting": "BHU, and then district hospital",
   "vitals": {
    "SpO2": "91%",
    "RR": "52",
    "Pulse": "142",
    "Temp": "37.9 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "What he swallowed is less dangerous than what he may breathe in."
   },
   "objectives": [
    {
     "t": "Leave the stomach alone",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Watch the lungs for six hours",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next bottle",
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
   "intro": "<p>Forty minutes ago he <b>drank kerosene</b>. He <b>choked and coughed at once</b>, and now breathes fast.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What, how much, when, cough at once, vomiting, sleepiness, what was done, anything else mixed in",
       "a": "<b>Lamp kerosene; perhaps a mouthful; coughed at once; vomited once; a little sleepy; milk was given; no insecticide in it.</b>",
       "k": "key",
       "min": 1,
       "why": "Coughing at once means that some went into the lung. Always ask about insecticide dissolved in kerosene.",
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
       "t": "Smell, skin and clothes, breathing work, chest, awareness, mouth",
       "a": "<b>Smells of kerosene; shirt soaked; draws in under the ribs; crackles on the right; drowsy, but answers.</b>",
       "k": "key",
       "min": 1,
       "why": "The shirt burns his skin and gives off fumes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Oxygen level, again and again",
       "tier": 1,
       "tat": 1,
       "a": "<b>91%, then 88% in air after an hour.</b>",
       "k": "key",
       "why": "The injury grows in the first hours.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 2,
       "tat": 15,
       "a": "<b>Patchy shadow in the right lower lobe.</b>",
       "k": "key",
       "why": "It can be normal at first. In a well child do it at six hours.",
       "sec": "invest"
      },
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>84 mg/dL.</b>",
       "k": "key",
       "why": "A sleepy child needs it checked, always.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The salt water",
     "q": "What do you say to the grandmother with the salt water?",
     "sec": "glance",
     "teach": "No vomiting, no stomach washing, no charcoal. Kerosene is thin, and runs into the lung when it comes up.",
     "options": [
      {
       "t": "'Please do not make him vomit. Coming up, it could run into his lungs'",
       "ok": true,
       "why": "It is the most important rule in this poisoning.",
       "ref": "Hydrocarbon chapter, glance and pearls"
      },
      {
       "t": "'Good, let him vomit it all'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could kill him within hours."
      },
      {
       "t": "'Give two spoons of oil'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would add more oil to the lungs."
      },
      {
       "t": "'Give charcoal'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not bind kerosene, and makes him vomit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First things",
     "multi": true,
     "q": "What do you do in the first ten minutes? Select all.",
     "sec": "glance",
     "teach": "Clothes off, wash skin with soap and water, oxygen, let him sit up on the lap, glucose, then refer: he has symptoms.",
     "options": [
      {
       "t": "Take off the wet clothes, and wash his skin",
       "ok": true,
       "why": "It burns, and he goes on breathing the fumes.",
       "ref": "Hydrocarbon chapter, glance"
      },
      {
       "t": "Oxygen, held near his face on the lap",
       "ok": true,
       "why": "88–91% is too low, and crying makes it worse.",
       "ref": "Hydrocarbon chapter, glance and scenarios"
      },
      {
       "t": "Refer him to hospital with oxygen",
       "ok": true,
       "why": "Fast breathing and low oxygen need admission.",
       "ref": "Hydrocarbon chapter, Bhutan note and scenarios"
      },
      {
       "t": "Wash out his stomach",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It carries kerosene into the lung."
      },
      {
       "t": "Give him a sedative to calm him",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He could stop protecting his airway."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fever",
     "q": "Next day he has 38.6 °C, and still needs a little oxygen. The team wants strong antibiotics and steroid. What do you think?",
     "sec": "pearls",
     "teach": "Fever in the first days comes from the chemical. Antibiotics only with clear signs of bacteria: fever after day 2–3, worse again (STANDARD). Steroid does not help.",
     "options": [
      {
       "t": "Go on with oxygen and watching. The fever comes from the chemical injury",
       "ok": true,
       "why": "Routine antibiotics and steroid bring nothing here.",
       "ref": "Hydrocarbon chapter, glance and pearls"
      },
      {
       "t": "Three antibiotics for two weeks",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It is not a bacterial infection."
      },
      {
       "t": "High-dose steroid",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "No benefit has been shown."
      },
      {
       "t": "Send him home, as fever is normal",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He still needs oxygen, so he is not ready."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A well child",
     "q": "His cousin took a sip too. She did not cough, and is well. When may she go home?",
     "sec": "scenarios",
     "teach": "Observe 6 hours: breathing, oxygen, chest. All normal: home with warning signs. No early discharge.",
     "options": [
      {
       "t": "After six hours, if breathing, oxygen and chest stay normal",
       "ok": true,
       "why": "Lung injury shows itself within that time.",
       "ref": "Hydrocarbon chapter, scenarios and pearls"
      },
      {
       "t": "At once, as she feels well",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Trouble may start in the third hour."
      },
      {
       "t": "After seven days in hospital",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It is not needed for a well child."
      },
      {
       "t": "After vomiting it up",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Vomiting is exactly what harms the lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tomorrow",
     "q": "What prevents this in the whole village?",
     "sec": "glance",
     "teach": "Never in drink bottles. Original can, child lock, high and closed. Tell every family with a lamp or stove.",
     "options": [
      {
       "t": "Never keep kerosene in a drink bottle. Lock it up, high and labelled",
       "ok": true,
       "why": "A child trusts the bottle, not the smell.",
       "ref": "Hydrocarbon chapter, glance and Bhutan note"
      },
      {
       "t": "Tell children to be careful",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A two-year-old cannot be."
      },
      {
       "t": "Keep salt water ready",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Salt water would do harm, not good."
      },
      {
       "t": "Blame the grandmother in public",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Shame hides the next accident."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Kerosene swallowed: no vomiting, no washing out, no charcoal.</b></li><li>Clothes off, wash, oxygen, watch the lungs.</li><li>A well child: six hours. Cough or fast breathing: admit.</li><li>Never keep it in a drink bottle.</li></ul>"
  });

  add({
   "id": "weedkiller-half-a-bottle-46m",
   "chapter": "glyphosate-poisoning",
   "chapterTitle": "Glyphosate-surfactant herbicide poisoning",
   "title": "Weedkiller, and no antidote",
   "teaser": "A 46-year-old farmer drank a cup and a half of weedkiller after an argument. The nurse reaches for atropine. His sister has brought the bottle.",
   "specialty": "Toxicology / Critical care",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read the Label",
   "diagnosis": "Severe glyphosate poisoning",
   "patient": "Man, 46 years, 62 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "84/48",
    "Pulse": "124",
    "RR": "32",
    "SpO2": "90%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There is no antidote. Your care is the treatment."
   },
   "objectives": [
    {
     "t": "Identify the poison before the antidote",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat acid, potassium and pressure",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "See the person behind the act",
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
   "intro": "<p>Three hours ago he <b>drank about 300 mL of a weedkiller</b>. He vomits, and his <b>throat burns</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact name, amount, time, vomiting, other substances, ara, earlier attempts, reason, who is at home",
       "a": "<b>Label: glyphosate 41% with a wetting agent; about 300 mL; three hours ago; vomited four times; ara as well; no earlier attempt; debts.</b>",
       "k": "key",
       "min": 1,
       "why": "More than 200 mL and age over 40 both raise the risk of death.",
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
       "t": "Pupils, sweat, saliva, twitching, mouth, lungs, awareness, urine",
       "a": "<b>Pupils normal; skin dry; no flood of saliva; no twitching; mouth sore; crackles at both bases; sleepy; little urine.</b>",
       "k": "key",
       "min": 1,
       "why": "No small pupils, no sweat, no twitching: it is not an insecticide of the nerve type.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas, lactate",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.12; bicarbonate 9; lactate 8.4.</b>",
       "k": "key",
       "why": "Strong acid means severe poisoning.",
       "sec": "invest"
      },
      {
       "t": "Potassium, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Potassium 6.7; creatinine 2.3 mg/dL.</b>",
       "k": "key",
       "why": "The two that kill first.",
       "sec": "invest"
      },
      {
       "t": "ECG, repeated",
       "tier": 1,
       "tat": 5,
       "a": "<b>Tall T waves; QTc 512 ms.</b>",
       "k": "key",
       "why": "A long QTc goes with a worse course.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Atropine?",
     "q": "The nurse has drawn up atropine. What do you do?",
     "sec": "pearls",
     "teach": "Read the bottle. Glyphosate is no nerve poison: no atropine, no pralidoxime. Ask about paraquat too: there, extra oxygen is harmful (STANDARD).",
     "options": [
      {
       "t": "Read the label, look at the pupils and sweat, and do not give atropine",
       "ok": true,
       "why": "It is the wrong antidote for this poison.",
       "ref": "Glyphosate chapter, pearls and ddx"
      },
      {
       "t": "Give atropine until the pupils are wide",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It harms, and hides the picture."
      },
      {
       "t": "Give both antidotes, to be safe",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Two wrong antidotes are not safer."
      },
      {
       "t": "Wash out his stomach three hours later",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It can pour poison into his lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Potassium",
     "q": "Potassium is 6.7, and the T waves are tall. What first?",
     "sec": "drugs",
     "teach": "Calcium gluconate 10% 30 mL IV over 5–10 min, insulin 10 units + 25 g glucose, salbutamol, bicarbonate as acid is severe (doses STANDARD). Then dialysis.",
     "options": [
      {
       "t": "Calcium gluconate 30 mL of 10% IV, and then insulin with glucose",
       "ok": true,
       "why": "Calcium protects the heart in minutes. Insulin moves potassium into cells.",
       "ref": "Glyphosate chapter, drugs; doses STANDARD"
      },
      {
       "t": "Furosemide, and wait",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "He makes almost no urine."
      },
      {
       "t": "Potassium drip, because he vomited",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "More potassium could stop his heart."
      },
      {
       "t": "Nothing until tomorrow's result",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "His heart may stop tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dialysis",
     "q": "pH is still 7.1, potassium 6.4, and he passes no urine. What now?",
     "sec": "scenarios",
     "teach": "Dialysis early: severe acid, high potassium, kidney failure. Fluid, noradrenaline, breathing support go on.",
     "options": [
      {
       "t": "Dialysis now, with noradrenaline and breathing support",
       "ok": true,
       "why": "It clears acid and potassium, when his kidneys cannot.",
       "ref": "Glyphosate chapter, scenarios and glance"
      },
      {
       "t": "Sodium bicarbonate alone for three days",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It does not replace his kidneys."
      },
      {
       "t": "More atropine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Atropine has no place in this poisoning."
      },
      {
       "t": "Nothing: there is no antidote",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Many survive with good care."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lungs",
     "multi": true,
     "q": "What protects him in the next two days? Select all.",
     "sec": "manage",
     "teach": "Airway tube if sleepy or low oxygen, head up, fluid measured, ECG and potassium every few hours, mouth care, pain relief.",
     "options": [
      {
       "t": "A breathing tube early, if he gets sleepier or oxygen falls",
       "ok": true,
       "why": "Vomit and swelling threaten his airway.",
       "ref": "Glyphosate chapter, glance and presentation"
      },
      {
       "t": "Repeat potassium, acid and ECG every few hours",
       "ok": true,
       "why": "They can turn within an hour.",
       "ref": "Glyphosate chapter, glance and pearls"
      },
      {
       "t": "Fluid with measured urine",
       "ok": true,
       "why": "He needs volume, but his lungs are wet.",
       "ref": "Glyphosate chapter, manage; STANDARD"
      },
      {
       "t": "Vomiting with salt water",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It burns the throat twice."
      },
      {
       "t": "Food by mouth today",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "His throat and airway are not safe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The person",
     "q": "On day 6 he is awake, and ashamed. What do you do before he goes home?",
     "sec": "glance",
     "teach": "Talk privately about debts, sadness, ara. Risk assessment, mental health team, safety plan, family, no pesticide in the house, visit within a week (STANDARD).",
     "options": [
      {
       "t": "Speak with him alone, assess the risk, involve the mental health team and family, and get the poisons out of the house",
       "ok": true,
       "why": "The weeks after are the most dangerous.",
       "ref": "Glyphosate chapter, glance and Bhutan note; follow-up STANDARD"
      },
      {
       "t": "Tell him never to do such a thing again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A lecture does not lift debts or despair."
      },
      {
       "t": "Say nothing, to spare him shame",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Silence leaves him alone with it."
      },
      {
       "t": "Report him to the police as punishment",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He needs care, not punishment."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Unknown poison: read the bottle, look at pupils, sweat and twitching.</b></li><li>Glyphosate: no antidote and no atropine.</li><li>Over 200 mL, acid, high potassium: intensive care and early dialysis.</li><li>Before discharge: talk, plan, and poisons out of the house.</li></ul>"
  });

  add({
   "id": "felt-fine-on-day-one-29f",
   "chapter": "colchicine-poisoning",
   "chapterTitle": "Colchicine poisoning",
   "title": "She feels fine. Do not send her home",
   "teaser": "A 29-year-old woman swallowed her father's gout tablets two hours ago. She is well, and wants to go home. Nobody in the team sees a problem.",
   "specialty": "Toxicology",
   "hue": 262,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quiet Day",
   "diagnosis": "Colchicine overdose",
   "patient": "Woman, 29 years, 50 kg",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "88",
    "BP": "116/74",
    "Temp": "36.8 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In three days her organs and her blood may fail."
   },
   "objectives": [
    {
     "t": "Calculate the dose per kilogram",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act in the quiet hours",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Foresee days 2 to 7",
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
   "intro": "<p>Two hours ago she took <b>60 tablets of 0.5 mg colchicine</b>. She has <b>no complaints</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which tablet, strength, number, time, other tablets, kidneys, antibiotics, pregnancy, reason",
       "a": "<b>Colchicine 0.5 mg, 60 missing; two hours ago; nothing else; healthy; takes clarithromycin since yesterday for a cough; not pregnant; exam failed.</b>",
       "k": "key",
       "min": 1,
       "why": "Clarithromycin blocks its removal, and makes the same dose more dangerous.",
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
       "t": "Awareness, belly, skin, wetness, power, reflexes",
       "a": "<b>All normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The first hours are nearly always silent. Normal means nothing here.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Dose per kilogram",
       "tier": 1,
       "tat": 1,
       "a": "<b>60 × 0.5 mg = 30 mg. 30 ÷ 50 kg = 0.6 mg/kg.</b>",
       "k": "key",
       "why": "Above 0.5 mg/kg is serious. About 0.8 mg/kg is often fatal.",
       "sec": "invest"
      },
      {
       "t": "Blood count, creatinine, liver, CK, clotting, gas, ECG: now, and twice a day",
       "tier": 1,
       "tat": 20,
       "a": "<b>All normal now.</b>",
       "k": "key",
       "why": "You need a starting point, as they change on day 2.",
       "sec": "invest"
      },
      {
       "t": "Paracetamol level, pregnancy test",
       "tier": 1,
       "tat": 30,
       "a": "<b>Both negative.</b>",
       "k": "key",
       "why": "Always check, as people take more than they say. STANDARD.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sum",
     "q": "She took 0.6 mg/kg and is well. What do you decide?",
     "sec": "glance",
     "teach": "Over 0.5 mg/kg: serious. No safe limit exists. Admit every overdose, for at least 24 hours of watching even in small ones (STANDARD).",
     "options": [
      {
       "t": "Admit her to intensive care now, although she is well",
       "ok": true,
       "why": "The poison works silently for the first 24 hours.",
       "ref": "Colchicine chapter, glance and pearls"
      },
      {
       "t": "Send her home with advice",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She would die at home on day 3."
      },
      {
       "t": "Watch for four hours",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Trouble starts after 10–24 hours."
      },
      {
       "t": "Give loperamide in advance",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does nothing against the poison."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now or never",
     "q": "What can still reduce the dose in her body?",
     "sec": "glance",
     "teach": "Activated charcoal 50 g as early as possible, repeated doses can be considered (STANDARD). Dialysis does not remove it: it sits in the cells.",
     "options": [
      {
       "t": "Activated charcoal 50 g now, as she is awake",
       "ok": true,
       "why": "These hours are the only chance to catch it.",
       "ref": "Colchicine chapter, glance and drugs; dose STANDARD"
      },
      {
       "t": "Dialysis to wash it out",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Dialysis cannot remove this drug from the cells."
      },
      {
       "t": "Salt water to vomit",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is dangerous and useless."
      },
      {
       "t": "Wait until symptoms begin",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Then it is in every cell."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The timetable",
     "q": "What do you expect, and when?",
     "sec": "presentation",
     "teach": "0–24 h: vomiting, diarrhoea. Day 2–7: shock, kidneys, heart, breathing, blood cells fall, sepsis. After day 7: hair loss, recovery.",
     "options": [
      {
       "t": "First vomiting and diarrhoea, then from day 2 shock and failing organs, with very low blood cells",
       "ok": true,
       "why": "Plan the bed, the blood and the transfer for it today.",
       "ref": "Colchicine chapter, glance and presentation; times STANDARD"
      },
      {
       "t": "Nothing more after tonight",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The worst comes later, from day 2 on."
      },
      {
       "t": "Only a stomach upset",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is only the first act."
      },
      {
       "t": "Deep sleep, and then recovery",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is not a sleeping tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 3",
     "multi": true,
     "q": "On day 3: 39.2 °C, BP 80/44, white cells 400. What do you do? Select all.",
     "sec": "scenarios",
     "teach": "Febrile neutropenia + shock: broad antibiotic within an hour, fluid, noradrenaline, filgrastim (G-CSF), blood products, breathing and kidney support.",
     "options": [
      {
       "t": "Broad antibiotic within the hour",
       "ok": true,
       "why": "With 400 white cells, infection kills in hours.",
       "ref": "Colchicine chapter, drugs and scenarios"
      },
      {
       "t": "Noradrenaline and support for lungs and kidneys",
       "ok": true,
       "why": "Organs can recover, if they are carried through.",
       "ref": "Colchicine chapter, manage and scenarios"
      },
      {
       "t": "Filgrastim to wake up the bone marrow",
       "ok": true,
       "why": "It shortens the dangerous gap.",
       "ref": "Colchicine chapter, glance and drugs"
      },
      {
       "t": "An injection into the muscle for fever",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "With few platelets it bleeds."
      },
      {
       "t": "Stop care, as there is no antidote",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Who survives the first week usually recovers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not overdose",
     "q": "A man of 71 with weak kidneys takes colchicine for gout. He gets clarithromycin for his chest. A week later: diarrhoea and weak legs. What is it?",
     "sec": "scenarios",
     "teach": "Poisoning by interaction. Stop both. Before any new drug, look at the list. Weak kidneys: lower dose or avoid.",
     "options": [
      {
       "t": "Colchicine poisoning through the antibiotic: stop both, admit him, and check blood and CK",
       "ok": true,
       "why": "Normal tablets became an overdose.",
       "ref": "Colchicine chapter, scenarios and pearls"
      },
      {
       "t": "Gastroenteritis: go on with the tablets",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He could die of the two drugs together."
      },
      {
       "t": "Gout in the legs: raise the dose",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A higher dose would kill him."
      },
      {
       "t": "Old age",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Age does not begin within a week."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Colchicine overdose: admit, even if well. The quiet day deceives.</b></li><li>Over 0.5 mg/kg is serious.</li><li>Charcoal early. No antidote, and dialysis does not remove it.</li><li>Clarithromycin + colchicine can kill.</li></ul>"
  });

  add({
   "id": "lupus-tablets-and-a-toddler-26f",
   "chapter": "chloroquine-quinine-poisoning",
   "chapterTitle": "Chloroquine, hydroxychloroquine and quinine poisoning",
   "title": "Potassium of 1.9",
   "teaser": "An hour ago a 26-year-old woman swallowed her lupus tablets. She is drowsy. Her ECG is wide, and her potassium is 1.9. 'Replace it fast,' says somebody.",
   "specialty": "Toxicology / Critical care",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "It Comes Back",
   "diagnosis": "Hydroxychloroquine poisoning",
   "patient": "Woman, 26 years, 52 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "BP": "76/40",
    "Pulse": "58",
    "GCS": "12",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her heart can stop within the next hour."
   },
   "objectives": [
    {
     "t": "Expect sudden collapse",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use three unusual treatments",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat potassium with restraint",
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
   "intro": "<p>An hour ago she took <b>40 tablets of 200 mg hydroxychloroquine</b>. She is <b>drowsy, and her sight is blurred</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Drug, strength, number, time, other drugs, fits, sight, heart disease, reason, children at home",
       "a": "<b>200 mg × 40 = 8 g; an hour ago; nothing else; no fit yet; blurred sight; heart was healthy; a quarrel; a toddler at home.</b>",
       "k": "key",
       "min": 1,
       "why": "4 g or more is life-threatening. She has taken twice that.",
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
       "t": "Awareness, breathing, pulse, pupils, skin, twitching",
       "a": "<b>Drowsy, but wakes; breathing shallow; pulse weak; pupils middle; hands cool; small twitches.</b>",
       "k": "key",
       "min": 1,
       "why": "She can go from talking to cardiac arrest within minutes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, continuous",
       "tier": 1,
       "tat": 2,
       "a": "<b>QRS 138 ms; QTc 560 ms.</b>",
       "k": "key",
       "why": "QRS of 100 ms or more: intubate early.",
       "sec": "invest"
      },
      {
       "t": "Potassium",
       "tier": 1,
       "tat": 5,
       "a": "<b>1.9 mmol/L.</b>",
       "k": "key",
       "why": "It has moved into the cells. It is not lost from the body.",
       "sec": "invest"
      },
      {
       "t": "Glucose, gas, lactate",
       "tier": 1,
       "tat": 5,
       "a": "<b>62 mg/dL; pH 7.29; lactate 5.</b>",
       "k": "key",
       "why": "These drugs also lower sugar.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Early tube",
     "q": "She still talks a little. When do you secure her airway?",
     "sec": "glance",
     "teach": "Early, and planned: 4 g or more, low pressure, or QRS of 100 ms or more. She has all three. Avoid thiopental: pressure falls (STANDARD).",
     "options": [
      {
       "t": "Now, calmly, with adrenaline ready",
       "ok": true,
       "why": "Waiting for coma means doing it during cardiac arrest.",
       "ref": "Chloroquine chapter, glance and pearls"
      },
      {
       "t": "When GCS falls under 8",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Her heart may stop before that."
      },
      {
       "t": "Never: oxygen is enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not protect her from what comes."
      },
      {
       "t": "After a scan of the head",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It would waste the last safe minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three treatments",
     "multi": true,
     "q": "Which treatments does this poisoning need? Select all.",
     "sec": "glance",
     "teach": "Adrenaline drip, high-dose diazepam (1–2 mg/kg over 30 min, only with a breathing tube) and hypertonic saline for the wide QRS. Charcoal only with a safe airway. Doses STANDARD.",
     "options": [
      {
       "t": "An adrenaline drip",
       "ok": true,
       "why": "It holds the pressure in this poisoning.",
       "ref": "Chloroquine chapter, glance and drugs"
      },
      {
       "t": "High-dose diazepam, once she is on the ventilator",
       "ok": true,
       "why": "It calms the heart and brain here. 1–2 × 52 = 52–104 mg.",
       "ref": "Chloroquine chapter, glance and drugs; dose STANDARD"
      },
      {
       "t": "Hypertonic saline for the wide QRS",
       "ok": true,
       "why": "It gives sodium without lowering potassium as much.",
       "ref": "Chloroquine chapter, glance and scenarios"
      },
      {
       "t": "Amiodarone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It lengthens the QT still more. STANDARD."
      },
      {
       "t": "A beta-blocker",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Slowing it further could stop her heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Potassium",
     "q": "Potassium is 1.9. How do you replace it?",
     "sec": "pearls",
     "teach": "Carefully: small amounts, for example 10 mmol/hour through a good vein, on a monitor, measured every hour. When the drug wears off, potassium returns from the cells and can kill (rates STANDARD).",
     "options": [
      {
       "t": "Slowly and in small amounts, and measure every hour",
       "ok": true,
       "why": "It hides in the cells, and will come back.",
       "ref": "Chloroquine chapter, glance and pearls; rate STANDARD"
      },
      {
       "t": "Fast, 80 mmol in an hour",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The rebound could stop her heart."
      },
      {
       "t": "Not at all",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "1.9 can itself cause fatal rhythms."
      },
      {
       "t": "By a quick injection into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Potassium pushed into a vein is deadly at once."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bicarbonate",
     "q": "A colleague wants sodium bicarbonate for the wide QRS, as in other poisonings. What is the problem here?",
     "sec": "pearls",
     "teach": "Bicarbonate pushes potassium into cells: 1.9 would fall further. Prefer 3% saline. In tricyclic poisoning bicarbonate is right.",
     "options": [
      {
       "t": "It would lower potassium still further, so use hypertonic saline",
       "ok": true,
       "why": "Same ECG, other poison, other choice.",
       "ref": "Chloroquine chapter, glance and pearls"
      },
      {
       "t": "None: give 200 mmol",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Potassium could fall under 1.5."
      },
      {
       "t": "It is too expensive",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is cheap. That is not the reason."
      },
      {
       "t": "It causes blindness",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The drug itself does that, not bicarbonate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The toddler",
     "q": "She survives. There is a toddler at home. What do you teach the family?",
     "sec": "populations",
     "teach": "One or two tablets can kill a small child: any intake = hospital. Tablets locked. Mental health care for her, weekly packs of tablets.",
     "options": [
      {
       "t": "Lock the tablets away: even one or two can kill a toddler, and any swallowing means hospital at once",
       "ok": true,
       "why": "It looks like a small sweet.",
       "ref": "Chloroquine chapter, populations and Bhutan note; amount STANDARD"
      },
      {
       "t": "A few tablets do no harm",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "They can kill a child within hours."
      },
      {
       "t": "Throw away her lupus treatment for ever",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She needs it, with a safe plan."
      },
      {
       "t": "Tell nobody about the event",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then nobody can protect her or the child."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>4 g or more, low pressure or QRS ≥ 100 ms: early breathing tube.</b></li><li>Adrenaline, high-dose diazepam, hypertonic saline.</li><li>Low potassium: replace slowly. It comes back.</li><li>One tablet can kill a toddler.</li></ul>"
  });
})();
