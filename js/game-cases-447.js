/* Clinical Quest cases, set 447 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: poisons of forest, farm and stove.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "mushroom-family-late-vomit-better-day2-alt",
   "chapter": "mushroom-poisoning",
   "chapterTitle": "Mushroom Poisoning",
   "title": "Everyone feels better today",
   "teaser": "A family of four from Trongsa ate wild mushrooms for dinner. All began to vomit about eleven hours later. Today, on the second day, they feel better and want to go home. Only the 6-year-old is sleepy. Their first liver tests were 'nearly normal'.",
   "specialty": "Emergency / Toxicology",
   "hue": 32,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Honeymoon Day",
   "diagnosis": "Amatoxin mushroom poisoning in the false-recovery phase",
   "patient": "Family of four; girl, 6 (18 kg)",
   "setting": "District hospital",
   "vitals": {
    "Onset": "11 hours",
    "Glucose": "44 mg/dL (child)",
    "ALT": "190 rising",
    "INR": "1.5"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The liver is dying quietly while everyone smiles."
   },
   "objectives": [
    {
     "t": "Read the clock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat and watch",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get the family out in time",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the poison or a second victim."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying the antidote or transfer."
    }
   ],
   "intro": "<p>Vomiting that began <b>11 hours</b> after mushrooms; now <b>'better'</b>, with a sleepy child.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time from meal to first symptom, who ate, picture or leftovers, urine, drugs, cooking",
       "a": "<b>Dinner at 7 pm, vomiting from 6 am; all four ate; white caps with a ring and a cup at the base; leftovers in the fridge; passing little urine; no paracetamol.</b>",
       "k": "key",
       "min": 1,
       "why": "A gap of over 6 hours is the danger sign; white with ring and cup fits Amanita; cooking does not destroy the toxin.",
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
       "t": "Each person: consciousness, hydration, jaundice, liver, bruises, pupils, sweating",
       "a": "<b>Child sleepy, dry, liver tender; father faintly yellow; no sweating or small pupils in anyone.</b>",
       "k": "key",
       "min": 1,
       "why": "No sweating or drooling excludes the muscarinic type; sleepiness may be low sugar or liver failure.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose for all, now",
       "tier": 1,
       "tat": 2,
       "a": "<b>Child 44 mg/dL; others 70–88.</b>",
       "k": "key",
       "why": "A failing liver cannot make sugar, and children fall first.",
       "sec": "invest"
      },
      {
       "t": "ALT, INR, creatinine for all, repeated every 12 hours",
       "tier": 1,
       "tat": 40,
       "a": "<b>Child: ALT 190 → 1,400, INR 1.5 → 2.3; father: ALT 95 → 620.</b>",
       "k": "key",
       "why": "The trend tells the truth; one early test is falsely reassuring.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clock",
     "q": "Why does the 11-hour delay matter?",
     "sec": "presentation",
     "teach": "Symptoms ≥ 6 hours after eating = amatoxin until excluded. Day 2–3: apparent improvement while ALT and INR climb; day 3–5: liver failure.",
     "options": [
      {
       "t": "Late onset means liver-killing amatoxin until proven otherwise",
       "ok": true,
       "why": "Early vomiting is usually from milder mushrooms.",
       "ref": "Mushroom chapter, presentation"
      },
      {
       "t": "Late onset means it is mild",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The opposite is true: late means deadly."
      },
      {
       "t": "It was just bad food",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "All four with 11 hours of delay after wild mushrooms is poisoning."
      },
      {
       "t": "Cooked mushrooms are safe",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Heat does not destroy amatoxin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home?",
     "q": "They feel well and want to leave. What do you say?",
     "sec": "presentation",
     "teach": "False recovery (phase 2). All who shared the meal stay, with ALT, INR, glucose 12-hourly for at least 48–72 h.",
     "options": [
      {
       "t": "Nobody leaves: this is the false-recovery phase",
       "ok": true,
       "why": "Liver failure usually shows on days 3 to 5.",
       "ref": "Mushroom chapter, presentation and management"
      },
      {
       "t": "Let them go with return advice",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They could return in a coma, or not at all."
      },
      {
       "t": "Keep only the child",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The father's ALT is already rising."
      },
      {
       "t": "Home after one normal ALT",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "An early test is often nearly normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What do you start for the child (18 kg)? Select all.",
     "sec": "manage",
     "teach": "10% dextrose 2–5 mL/kg then infusion; IV fluids; acetylcysteine 150 mg/kg (2.7 g) over 1 h, 50 mg/kg (0.9 g) over 4 h, 100 mg/kg (1.8 g) over 16 h; silibinin if available. Charcoal is useful only within 1 hour by the STG.",
     "options": [
      {
       "t": "10% dextrose 36–90 mL IV, then a dextrose drip with hourly glucose",
       "ok": true,
       "why": "This is 2–5 mL/kg × 18 kg.",
       "ref": "Mushroom chapter, management; dose STANDARD"
      },
      {
       "t": "Acetylcysteine: 2.7 g over 1 hour, 0.9 g over 4 hours, 1.8 g over 16 hours",
       "ok": true,
       "why": "This is 150, 50 and 100 mg/kg.",
       "ref": "Mushroom chapter, drugs (STG)"
      },
      {
       "t": "Atropine for all",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "No one is sweating or drooling."
      },
      {
       "t": "Make them vomit with salt water",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It is a day too late, and salt water can kill."
      },
      {
       "t": "Paracetamol for the belly pain",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It adds a second liver poison."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Transfer",
     "q": "When do you call the referral centre?",
     "sec": "manage",
     "teach": "Now: late onset with rising ALT/INR. Danger: INR > 2 (or rising), low glucose, drowsy, acidosis, rising creatinine. Transplant is the only definitive treatment for liver failure.",
     "options": [
      {
       "t": "Now, for all four, starting with the child",
       "ok": true,
       "why": "INR 2.3, low sugar and sleepiness mean that her liver is failing.",
       "ref": "Mushroom chapter, management"
      },
      {
       "t": "When jaundice is obvious",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Jaundice comes late in liver failure."
      },
      {
       "t": "If she becomes unconscious",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Transport is far more dangerous by then."
      },
      {
       "t": "Give plasma first to correct the INR, then see",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "INR is the best guide, so it is not hidden unless she bleeds."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another plate",
     "scene": "<p>Next: a man arrives <b>40 minutes</b> after mushrooms, <b>sweating, drooling, pinpoint pupils</b>, pulse 44, wheezing.</p>",
     "q": "What treatment?",
     "sec": "manage",
     "teach": "Muscarinic: atropine 0.5–1 mg IV (child 0.02 mg/kg), repeat until secretions are dry. Not an organophosphate pattern: no fasciculation.",
     "options": [
      {
       "t": "Atropine 0.5–1 mg IV, repeated until his chest is dry",
       "ok": true,
       "why": "Early onset with wet signs is the muscarinic type.",
       "ref": "Mushroom chapter, management"
      },
      {
       "t": "Acetylcysteine and wait",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "This type does not attack the liver first."
      },
      {
       "t": "Pralidoxime",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is for organophosphates."
      },
      {
       "t": "Salbutamol only",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "It does not stop the secretions or slow pulse."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomiting that starts 6 hours or more after mushrooms = liver poison until excluded.</b></li><li>Day 2 'better' is a trap: repeat ALT, INR and glucose every 12 hours.</li><li>Everyone who ate stays. Acetylcysteine and early transfer.</li><li>Early sweating and drooling: atropine.</li></ul>"
  });

  add({
   "id": "pesticide-op-day2-weak-neck-atropine-fever",
   "chapter": "pesticide-poisoning",
   "chapterTitle": "Pesticide and rat-poison poisoning",
   "title": "He was getting better",
   "teaser": "A 28-year-old farmer from Dagana drank a farm spray two days ago. Atropine dried his chest, and yesterday he was chatting. Now his nurse says that he 'won't lift his head from the pillow', and his voice is quiet. The ward plans to discharge him to the psychiatric clinic tomorrow.",
   "specialty": "Emergency / Toxicology",
   "hue": 115,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lift Your Head",
   "diagnosis": "Intermediate syndrome after organophosphate poisoning",
   "patient": "Man, 28 (60 kg)",
   "setting": "District hospital, day 2",
   "vitals": {
    "RR": "28 shallow",
    "SpO2": "93%",
    "Pulse": "96",
    "Temp": "37.1 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His breathing muscles are next."
   },
   "objectives": [
    {
     "t": "Do the acute phase right",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Catch the second wave",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the person",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the poison or a second victim."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying the antidote or transfer."
    }
   ],
   "intro": "<p>Day 2 after organophosphate: <b>cannot lift his head</b>, quiet voice, shallow breaths.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Label, amount, time, first signs, atropine and pralidoxime given, swallowing, breathing, intent",
       "a": "<b>Label: chlorpyrifos; half a cup; vomiting, drooling and twitching at 1 hour; atropine to 48 mg in total; no pralidoxime; swallowing hard since morning; 'I wanted it to end'.</b>",
       "k": "key",
       "min": 1,
       "why": "Organophosphate causes a second wave at 1–3 days; intent means that the mind needs care too.",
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
       "t": "Neck lift, eye muscles, shoulder, reflexes, chest, pupils, sweat, bowel sounds",
       "a": "<b>Lifts his head for 1 second; droopy lids; weak shoulders, stronger hands; reflexes low; chest dry; pupils 3 mm.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak neck with proximal weakness, a dry chest and no small pupils is not a return of the first phase.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas; single-breath count",
       "tier": 1,
       "tat": 5,
       "a": "<b>pCO₂ 54; counts to 8.</b>",
       "k": "key",
       "why": "Rising carbon dioxide means that his muscles are failing.",
       "sec": "invest"
      },
      {
       "t": "Cholinesterase, potassium, phosphate, glucose",
       "tier": 1,
       "tat": 40,
       "a": "<b>Cholinesterase very low; K 3.9; phosphate normal; glucose 98.</b>",
       "k": "key",
       "why": "This confirms the poison and excludes low potassium and phosphate as causes of weakness.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "What is happening to him?",
     "sec": "presentation",
     "teach": "Intermediate syndrome: 1–3 days after organophosphate, once the wet signs have gone: weak neck flexion, cranial nerves, proximal and breathing muscles.",
     "options": [
      {
       "t": "Intermediate syndrome: his breathing muscles are failing",
       "ok": true,
       "why": "Weak neck, lids and shoulders on day 2.",
       "ref": "Pesticide chapter, presentation"
      },
      {
       "t": "Depression; he will not try",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This is real weakness with a pCO₂ of 54."
      },
      {
       "t": "Atropine overdose",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "That gives fever, confusion and wide pupils."
      },
      {
       "t": "Stroke",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Both sides are weak, and he is alert."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Do",
     "q": "What do you do now?",
     "sec": "manage",
     "teach": "Support breathing early: ICU, intubate for failing ventilation (avoid suxamethonium, which would last for hours). Atropine does not reverse this weakness. It recovers over 5–18 days (STANDARD).",
     "options": [
      {
       "t": "Take him to ICU and ventilate him before he tires out; no suxamethonium",
       "ok": true,
       "why": "It recovers fully if breathing is supported.",
       "ref": "Pesticide chapter, OP management; recovery time STANDARD"
      },
      {
       "t": "Large doses of atropine",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Atropine does not work on muscle."
      },
      {
       "t": "Oxygen and check in the morning",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He could stop breathing tonight."
      },
      {
       "t": "Neostigmine, as for myasthenia",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would worsen the poisoning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First day",
     "multi": true,
     "q": "What are the right targets in the first hours of organophosphate poisoning? Select all.",
     "sec": "manage",
     "teach": "Atropine 2–5 mg IV, double every 5 min until: chest clear, pulse > 80, SBP > 80, dry armpits; then 10–20% of the total dose per hour. NOT pupils or tachycardia. Decontaminate; gloves. Pralidoxime 1–2 g IV early (STG).",
     "options": [
      {
       "t": "Clear chest",
       "ok": true,
       "why": "Drowning in secretions is what kills first.",
       "ref": "Pesticide chapter, OP management"
      },
      {
       "t": "Pulse over 80 and systolic over 80",
       "ok": true,
       "why": "These show that atropine is acting on the heart.",
       "ref": "Pesticide chapter, OP management"
      },
      {
       "t": "Wide pupils",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Pupils are an unreliable target."
      },
      {
       "t": "A pulse of 150",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "That is too much atropine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too much",
     "q": "On day 1 another patient on atropine becomes confused and hot, with no bowel sounds and a full bladder. What is it?",
     "sec": "manage",
     "teach": "Atropine toxicity: stop for 30–60 min, restart at a lower rate (70–80%). Catheter, cooling. Not more atropine or haloperidol.",
     "options": [
      {
       "t": "Atropine toxicity: pause it, then restart at a lower rate; catheter and cooling",
       "ok": true,
       "why": "Hot, dry, confused with a silent belly.",
       "ref": "Pesticide chapter, OP management; restart rate STANDARD"
      },
      {
       "t": "Infection; increase atropine too",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It would raise the temperature further."
      },
      {
       "t": "Haloperidol for the confusion",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It raises the risk of heart rhythm problems and heat."
      },
      {
       "t": "Tie him down",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Restraint raises heat and injury; treat the cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "He is off the ventilator on day 12. What must happen before home?",
     "sec": "manage",
     "teach": "Psychiatric assessment for every intentional ingestion; safe storage or removal of pesticide; follow-up: delayed neuropathy at 2–3 weeks.",
     "options": [
      {
       "t": "Psychiatric assessment, remove pesticide from the home, family support, and warn about weak feet at 2–3 weeks",
       "ok": true,
       "why": "His life was in danger twice: from the poison and from despair.",
       "ref": "Pesticide chapter, after recovery and complications"
      },
      {
       "t": "Discharge: his body has recovered",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The reason he drank it has not been treated."
      },
      {
       "t": "Report him to the police",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "He needs care, not punishment."
      },
      {
       "t": "Ask him to promise not to do it",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A promise is not a safety plan."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Day 1–3 after organophosphate: ask him to lift his head.</b> Weak neck = failing breath.</li><li>Atropine: chase a clear chest, not wide pupils. Double every 5 minutes.</li><li>Hot, confused, silent belly = too much atropine.</li><li>Stay 72 hours. Then treat the reason he drank it.</li></ul>"
  });

  add({
   "id": "madhoney-inferior-mi-lookalike-pulse-34",
   "chapter": "mad-honey-poisoning",
   "chapterTitle": "Mad honey (wild rhododendron honey) poisoning",
   "title": "Wild honey for strength",
   "teaser": "A 61-year-old man from Haa ate two spoons of wild cliff honey 'for strength'. An hour later he collapsed. He is sweating with a pulse of 34 and a pressure of 72/40. The ECG shows a slow rhythm. The team is preparing thrombolysis for a heart attack.",
   "specialty": "Emergency / Cardiology",
   "hue": 42,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sweet and Slow",
   "diagnosis": "Mad honey (grayanotoxin) poisoning with bradycardia and shock",
   "patient": "Man, 61 (68 kg)",
   "setting": "District hospital, Haa",
   "vitals": {
    "Pulse": "34",
    "BP": "72/40",
    "SpO2": "97%",
    "GCS": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A slow heart with no pressure can stop."
   },
   "objectives": [
    {
     "t": "Ask what he ate",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the slow pulse",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not harm",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the poison or a second victim."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying the antidote or transfer."
    }
   ],
   "intro": "<p>Collapse an hour after <b>wild honey</b>: pulse <b>34</b>, BP <b>72/40</b>, no chest pain.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What he ate, when, others, chest pain, tingling, tablets (beta-blockers, digoxin), herbs, pesticide",
       "a": "<b>Two spoons of spring cliff honey at 9 am; his brother feels dizzy; no chest pain; lips tingle slightly; no heart tablets; no herbs or spray.</b>",
       "k": "key",
       "min": 1,
       "why": "Rhododendron honey within hours explains it; a second dizzy person supports it; no tablets excludes a drug cause.",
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
       "t": "Perfusion, lungs, secretions, pupils, muscle twitching, heart failure",
       "a": "<b>Cold and sweating; chest dry; pupils normal; no twitching; no heart failure.</b>",
       "k": "key",
       "min": 1,
       "why": "No wet chest, small pupils or twitching excludes organophosphate.",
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
       "a": "<b>Sinus arrest with junctional rhythm at 34; no ST elevation; QRS narrow.</b>",
       "k": "key",
       "why": "No ST elevation means that thrombolysis has no reason.",
       "sec": "invest"
      },
      {
       "t": "Troponin, potassium, glucose",
       "tier": 1,
       "tat": 40,
       "a": "<b>Troponin normal; K 4.4; glucose 108.</b>",
       "k": "key",
       "why": "These exclude a heart attack so far, high potassium and low sugar.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Bradycardia, low BP, sweating within minutes to hours of wild honey. Look-alikes: inferior MI, aconite, organophosphate, beta-blocker overdose.",
     "options": [
      {
       "t": "Mad honey poisoning",
       "ok": true,
       "why": "Honey, slow pulse, no ST change and a dizzy brother.",
       "ref": "Mad honey chapter, presentation and differential"
      },
      {
       "t": "Inferior heart attack",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "There is no pain, ST elevation or troponin rise."
      },
      {
       "t": "Organophosphate",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "His chest is dry and his pupils are normal."
      },
      {
       "t": "Simple faint",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A faint recovers at once when lying down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you give first?",
     "sec": "manage",
     "teach": "IV normal saline and atropine 0.5 mg IV, repeated to 2 mg. Most improve within hours.",
     "options": [
      {
       "t": "Saline bolus and atropine 0.5 mg IV, repeated up to 2 mg",
       "ok": true,
       "why": "The toxin works through the vagus, and atropine blocks it.",
       "ref": "Mad honey chapter, management"
      },
      {
       "t": "Streptokinase",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He is not having a heart attack, and it can cause a brain bleed."
      },
      {
       "t": "Atropine 5 mg at once",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is ten times the first dose."
      },
      {
       "t": "Metoprolol",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It could stop his slow heart completely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not enough",
     "q": "After atropine 2 mg his pulse is 38 and BP 78/46. What next?",
     "sec": "manage",
     "teach": "Refractory: temporary pacing (transcutaneous first), adrenaline infusion 2–10 µg/min (STANDARD), transfer.",
     "options": [
      {
       "t": "External pacing or adrenaline infusion 2–10 µg/min, and transfer to a cardiac centre",
       "ok": true,
       "why": "The effect lasts a few hours, so support is a bridge.",
       "ref": "Mad honey chapter, management; adrenaline dose STANDARD"
      },
      {
       "t": "Atropine 20 mg more",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "2 mg blocks the vagus completely; more causes toxicity."
      },
      {
       "t": "A permanent pacemaker tomorrow",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "The poison wears off within a day."
      },
      {
       "t": "Wait 12 hours at BP 78/46",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "His kidneys and brain need pressure now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Admit",
     "multi": true,
     "q": "He improves in 3 hours: pulse 62, BP 118/70. What now? Select all.",
     "sec": "populations",
     "teach": "Watch on a monitor about 24 hours; repeat ECG and troponin at 61; find others who ate it; keep the honey for testing.",
     "options": [
      {
       "t": "Monitor for about 24 hours with a repeat ECG and troponin",
       "ok": true,
       "why": "At 61 a slow pulse can injure the heart.",
       "ref": "Mad honey chapter, populations; 24 h STANDARD"
      },
      {
       "t": "Call in his brother and everyone who ate the honey",
       "ok": true,
       "why": "His brother is already dizzy.",
       "ref": "Mad honey chapter, management"
      },
      {
       "t": "Send him home to eat less of it",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A spoon can cause the same collapse."
      },
      {
       "t": "Start aspirin and a statin for a heart attack",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "He did not have a heart attack."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look-alike",
     "scene": "<p>Next: a herb collector ate a root tonic. His <b>mouth and hands tingle strongly</b>, he vomits, and the monitor shows <b>runs of ventricular tachycardia</b>.</p>",
     "q": "What is it, and what is the drug?",
     "sec": "ddx",
     "teach": "Aconite: tingling + ventricular arrhythmia. Amiodarone IV; correct K and Mg; early ECMO or prolonged CPR. Lignocaine is rarely effective.",
     "options": [
      {
       "t": "Aconite poisoning: amiodarone 300 mg IV, correct potassium and magnesium, resuscitation area",
       "ok": true,
       "why": "Tingling with ventricular rhythms, not a slow pulse, is aconite.",
       "ref": "Mad honey chapter, differential; Aconite chapter; dose STANDARD"
      },
      {
       "t": "Mad honey; atropine only",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Atropine does not treat ventricular tachycardia."
      },
      {
       "t": "Digoxin",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It worsens these rhythms."
      },
      {
       "t": "Panic attack",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Ventricular tachycardia is not panic."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Slow pulse + low pressure after wild honey: atropine 0.5 mg and saline</b>, not thrombolysis.</li><li>No ST elevation, no heart-attack treatment.</li><li>Not enough: pacing or adrenaline; it wears off within a day.</li><li>Strong tingling + ventricular rhythms = aconite → amiodarone.</li></ul>"
  });

  add({
   "id": "aconite-herbal-soup-refractory-vt-cpr-long",
   "chapter": "aconite-poisoning",
   "chapterTitle": "Aconite (monkshood) poisoning",
   "title": "The root in the soup",
   "teaser": "A 44-year-old healer's helper from Gasa cooked a root in soup to ease his joints. Within half an hour his mouth went numb, then his hands. He now has a pulse of 180 and is fainting. Two shocks and lignocaine have not held the rhythm.",
   "specialty": "Emergency / Toxicology",
   "hue": 265,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Numb Lips, Wild Heart",
   "diagnosis": "Aconite (monkshood) poisoning with refractory ventricular tachycardia",
   "patient": "Man, 44 (65 kg)",
   "setting": "Small hospital, Gasa",
   "vitals": {
    "Pulse": "180",
    "BP": "70/40",
    "SpO2": "94%",
    "GCS": "12"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The rhythm will become fibrillation."
   },
   "objectives": [
    {
     "t": "Name the poison",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use the right drugs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not give up",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the poison or a second victim."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying the antidote or transfer."
    }
   ],
   "intro": "<p><b>Numb mouth</b> then <b>ventricular tachycardia</b> that keeps returning after shocks.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What, how much, how cooked, when, others, tablets, drinking, heart disease, honey",
       "a": "<b>A brown root sliced into soup, cooked 20 minutes, 40 minutes ago; his wife ate one spoon; no tablets or honey; healthy heart.</b>",
       "k": "key",
       "min": 1,
       "why": "Aconite needs hours of boiling to weaken; his wife is a second victim; digoxin and honey are excluded.",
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
       "t": "Sensation, power, pupils, sweating, chest, perfusion",
       "a": "<b>Numb around the mouth, tongue and hands; weak arms; chest dry; pupils normal; cold.</b>",
       "k": "key",
       "min": 1,
       "why": "Tingling and numbness together with arrhythmia is the aconite pattern.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG or monitor strip",
       "tier": 1,
       "tat": 2,
       "a": "<b>Ventricular tachycardia, changing direction from beat to beat.</b>",
       "k": "key",
       "why": "Ventricular tachycardia that alternates in direction is typical of aconite (or digoxin).",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, gas",
       "tier": 1,
       "tat": 8,
       "a": "<b>K 3.2; Mg 0.6 mmol/L; pH 7.24.</b>",
       "k": "key",
       "why": "Low potassium and magnesium make the rhythm harder to stop.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Poison",
     "q": "What is the poison?",
     "sec": "presentation",
     "teach": "Mouth and limb tingling, vomiting, low pressure, then ventricular ectopics, VT/VF, within minutes to 2 hours.",
     "options": [
      {
       "t": "Aconite (monkshood)",
       "ok": true,
       "why": "Numb mouth then ventricular arrhythmia after a root.",
       "ref": "Aconite chapter, presentation"
      },
      {
       "t": "Organophosphate",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "There are no secretions or small pupils."
      },
      {
       "t": "Heart attack",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Numbness came first, after the soup."
      },
      {
       "t": "Allergy to the soup",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Allergy gives a rash or wheeze, not numbness and VT."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "Shocks and lignocaine have failed. Which drug now?",
     "sec": "drugs",
     "teach": "Amiodarone 300 mg IV (150 mg if he has a pulse, STANDARD), flecainide if available. Lignocaine is rarely effective. Correct K > 4 and Mg (2 g IV, STANDARD).",
     "options": [
      {
       "t": "Amiodarone 150 mg IV over 10 minutes, with magnesium 2 g and potassium replacement",
       "ok": true,
       "why": "It works better than lignocaine in aconite poisoning.",
       "ref": "Aconite chapter, drugs; doses STANDARD"
      },
      {
       "t": "More lignocaine at double dose",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is rarely effective, and causes seizures."
      },
      {
       "t": "Digoxin",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Digoxin makes this rhythm worse."
      },
      {
       "t": "Calcium gluconate as first drug",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Aconite opens sodium channels, and calcium does not treat it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Arrest",
     "q": "He arrests in ventricular fibrillation. After 30 minutes the team wants to stop. What do you say?",
     "sec": "complications",
     "teach": "Poisoned hearts recover when the toxin clears: prolonged CPR (hours) is justified; ECMO where available. Continue CPR, shocks, amiodarone.",
     "options": [
      {
       "t": "Continue: his heart is healthy and poisoned, so prolonged CPR can bring him back",
       "ok": true,
       "why": "People have recovered after hours of CPR in aconite poisoning.",
       "ref": "Aconite chapter, complications; prolonged CPR STANDARD"
      },
      {
       "t": "Stop at 30 minutes, as usual",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The usual rule does not apply to a reversible poison."
      },
      {
       "t": "Stop and try again tomorrow",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "CPR cannot be paused even for minutes."
      },
      {
       "t": "Fill the stomach with charcoal during CPR",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It enters the lungs and does not help now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His wife",
     "multi": true,
     "q": "His wife ate one spoon 50 minutes ago. Her lips tingle, and her pulse is normal. What do you do? Select all.",
     "sec": "invest",
     "teach": "Resuscitation area, continuous ECG 24 h; activated charcoal 50 g if within 1–2 hours and alert; K and Mg.",
     "options": [
      {
       "t": "Continuous ECG for 24 hours",
       "ok": true,
       "why": "Serious rhythms can begin within hours of tingling.",
       "ref": "Aconite chapter, tests"
      },
      {
       "t": "Activated charcoal 50 g now, as she is alert",
       "ok": true,
       "why": "She is still within the useful time.",
       "ref": "Aconite chapter, management; timing STANDARD"
      },
      {
       "t": "Home, as her pulse is normal",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Tingling means that she has absorbed the poison."
      },
      {
       "t": "Make her vomit",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "She could inhale it if the rhythm fails."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevention",
     "q": "He survives. What must the family and the healer learn?",
     "sec": "populations",
     "teach": "Aconite roots look like edible roots and are used in tonics. Do not eat wild roots; processing reduces but does not remove toxin; talk with healers; report clusters.",
     "options": [
      {
       "t": "Never cook wild roots as medicine; speak with the healers in the area, and report the case",
       "ok": true,
       "why": "The same root may be in other homes.",
       "ref": "Aconite chapter, populations; reporting STANDARD"
      },
      {
       "t": "Boil the root for 10 minutes next time",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Short boiling leaves it deadly."
      },
      {
       "t": "Use half the root next time",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Even a tiny amount can kill."
      },
      {
       "t": "All traditional medicine is dangerous",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Respect helps people to tell you what they took."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Numb mouth and hands + ventricular tachycardia = aconite.</b></li><li>Amiodarone, potassium and magnesium; lignocaine rarely works.</li><li><b>Do CPR for a long time</b>: the poison wears off.</li><li>Everyone who ate it needs 24 hours of ECG.</li></ul>"
  });

  add({
   "id": "co-bukhari-family-headache-pregnant-99",
   "chapter": "carbon-monoxide",
   "chapterTitle": "Carbon Monoxide Poisoning",
   "title": "The whole family has flu",
   "teaser": "On a cold morning in Bumthang a mother, father and two children come with headache and vomiting. 'Flu,' says the clinic; their oxygen readings are 99%. The mother, 26 weeks pregnant, fainted in the kitchen. They slept beside a new bukhari with the windows sealed.",
   "specialty": "Emergency / Toxicology",
   "hue": 185,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Everyone Has a Headache",
   "diagnosis": "Carbon monoxide poisoning of a household, including a pregnant woman",
   "patient": "Woman, 30, 26 weeks pregnant, and family",
   "setting": "District hospital, Bumthang",
   "vitals": {
    "SpO2": "99% (false)",
    "Pulse": "112",
    "RR": "24",
    "COHb": "28% (mother)"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The baby has more carbon monoxide than the mother."
   },
   "objectives": [
    {
     "t": "See the shared exposure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat with oxygen",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find others and prevent",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the poison or a second victim."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying the antidote or transfer."
    }
   ],
   "intro": "<p><b>Four people</b> with headache after a night by a new <b>bukhari</b>; SpO₂ <b>99%</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Who else, heater, windows, animals, blackout, chest pain, pregnancy, better outside",
       "a": "<b>All ill since waking; charcoal added at night; windows taped; the cat was found dead; mother fainted once; no chest pain; heads clearer in fresh air.</b>",
       "k": "key",
       "min": 1,
       "why": "Several people and an animal ill at once with a stove is carbon monoxide, not flu.",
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
       "t": "Consciousness, gait, heart, fetal heart, burns, cherry colour, fever",
       "a": "<b>Mother slow to answer, unsteady; fetal heart 178; no fever; no burns; skin normal, not cherry red.</b>",
       "k": "key",
       "min": 1,
       "why": "No fever goes against flu; cherry-red skin is rare; a fast fetal heart means that the baby is affected.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Carboxyhaemoglobin (venous) and gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>Mother 28%, father 19%, girl 21%, boy 17%; mother's lactate 4.4.</b>",
       "k": "key",
       "why": "This proves it; it falls once oxygen has started, so a low value later does not exclude it.",
       "sec": "invest"
      },
      {
       "t": "ECG for the adults; glucose",
       "tier": 1,
       "tat": 5,
       "a": "<b>ECG normal; glucose 96.</b>",
       "k": "key",
       "why": "Carbon monoxide can injure the heart; low glucose is excluded.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "The oxygen reading is 99%. Does that exclude poisoning?",
     "sec": "invest",
     "teach": "Pulse oximetry reads carboxyhaemoglobin as oxygenated. Use CO-oximetry. Clues: several ill, heater, no fever, better outside.",
     "options": [
      {
       "t": "No: the probe reads carbon monoxide as oxygen; measure carboxyhaemoglobin",
       "ok": true,
       "why": "99% was false for all four.",
       "ref": "Carbon monoxide chapter, tests"
      },
      {
       "t": "Yes: 99% is normal",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This is the trap that sends people home to die."
      },
      {
       "t": "Flu, as everyone is ill",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Flu does not start in everyone on the same morning."
      },
      {
       "t": "Food poisoning",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Nobody has diarrhoea, and the cat died too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What is the treatment for all four?",
     "sec": "manage",
     "teach": "100% oxygen by tight non-rebreather mask with reservoir at 15 L/min, until symptoms resolve (COHb < 5%, STANDARD). Half-life: 4–5 h in air, about 60–90 min on 100% oxygen.",
     "options": [
      {
       "t": "100% oxygen by tight reservoir mask at 15 L/min for all, until symptoms are gone",
       "ok": true,
       "why": "Oxygen pushes carbon monoxide off the haemoglobin.",
       "ref": "Carbon monoxide chapter, management"
      },
      {
       "t": "Nasal oxygen 2 L/min",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It gives far too little oxygen."
      },
      {
       "t": "Fresh air and paracetamol",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "In air it takes most of the day to clear."
      },
      {
       "t": "Oxygen only for the mother",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The others are poisoned too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The baby",
     "q": "Mother: 28%, fainted, 26 weeks pregnant. What extra does she need?",
     "sec": "populations",
     "teach": "Pregnancy: baby's level is higher and clears more slowly. Longer oxygen (about 5 times the maternal time, STANDARD). Consider hyperbaric: loss of consciousness, > 25%, or pregnancy (lower levels), after expert advice; none in Bhutan; transfer may be unsafe.",
     "options": [
      {
       "t": "Oxygen long after she feels well, fetal monitoring, obstetrics, and expert advice on hyperbaric oxygen",
       "ok": true,
       "why": "The baby clears it much more slowly.",
       "ref": "Carbon monoxide chapter, populations and management; duration STANDARD"
      },
      {
       "t": "Stop once she is at 5%",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The baby's level can still be high."
      },
      {
       "t": "Emergency caesarean",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The baby gets oxygen best through her."
      },
      {
       "t": "Refuse oxygen, as it harms the baby's eyes",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This applies to preterm babies after birth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warnings",
     "multi": true,
     "q": "What do you tell them before they go home? Select all.",
     "sec": "complications",
     "teach": "Delayed neuropsychiatric syndrome: days to weeks later: memory, personality, walking. Do not return until the stove is fixed and the room is aired; flue, window gap, no charcoal indoors.",
     "options": [
      {
       "t": "Come back for memory loss, personality change or walking trouble in the next weeks",
       "ok": true,
       "why": "A second wave can follow apparent recovery.",
       "ref": "Carbon monoxide chapter, complications"
      },
      {
       "t": "Do not go back until the stove and chimney are checked; never burn charcoal inside; keep a window gap",
       "ok": true,
       "why": "The same room would poison them tonight.",
       "ref": "Carbon monoxide chapter, management; stove advice STANDARD"
      },
      {
       "t": "They are immune now",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "No one becomes immune to carbon monoxide."
      },
      {
       "t": "Just use less wood",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The problem is the smoke path, not only the wood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Neighbour",
     "scene": "<p>The grandfather next door, 74, has heart disease. He used the same stove set. He has <b>chest pain</b> and a level of 14%.</p>",
     "q": "What do you do?",
     "sec": "populations",
     "teach": "Coronary disease: chest pain and MI at lower COHb levels. ECG, troponin, 100% oxygen, treat as ACS.",
     "options": [
      {
       "t": "ECG and troponin now, 100% oxygen, treat as a heart attack if positive",
       "ok": true,
       "why": "His heart fails at levels that the young tolerate.",
       "ref": "Carbon monoxide chapter, populations"
      },
      {
       "t": "14% is mild; send him home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "With heart disease 14% can cause a heart attack."
      },
      {
       "t": "Treat the pain with antacid",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "This could miss a heart attack."
      },
      {
       "t": "Smoking explains 14%",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Heavy smokers rarely exceed 10%, and he has chest pain."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Several people with headache and no fever + a heater = carbon monoxide.</b> SpO₂ lies.</li><li>100% oxygen by reservoir mask for all, longer for a pregnant woman.</li><li>Ask who else was in the house. Even the cat is a clue.</li><li>Fix the stove before anyone sleeps there. Watch memory for weeks.</li></ul>"
  });
})();
