/* Clinical Quest cases, set 544 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: look somewhere else first.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "a-liver-that-beats-61f",
   "chapter": "tricuspid-valve-disease",
   "chapterTitle": "Tricuspid valve disease (tricuspid regurgitation and stenosis)",
   "title": "A liver that beats",
   "teaser": "'Cirrhosis,' it says in the file, though she's never drunk a drop. Big belly, thick legs, yellowish eyes. Put your hand flat on her liver, close your eyes, and count: it beats, in time with her pulse. A liver doesn't do that. It's being knocked at from above.",
   "specialty": "Heart medicine",
   "hue": 348,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Someone Is Knocking",
   "diagnosis": "Severe tricuspid regurgitation, mistaken for cirrhosis",
   "patient": "Woman, 61 years, 58 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "112/70",
    "Pulse": "92 irregular",
    "SpO2": "95%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "As long as it's called 'liver', nobody treats her heart. And the right chamber gives up quietly: from a certain day no surgeon can help any more."
   },
   "objectives": [
    {
     "t": "Look at the neck before the belly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Not mistake a dammed-up liver for a sick one",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Refer before it's too late",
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
   "intro": "<p><b>For a year swollen legs and belly, tired, pressure under the right ribs.</b> <b>Mitral valve replaced nine years ago</b> after rheumatic fever. <b>Hepatitis tests negative, no alcohol.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Order: legs, belly, breath; lying flat possible?; heart operation, which valve, tablets (warfarin!); rheumatic fever; pacemaker/lead?; injections, needles; fever, weight; alcohol, hepatitis, family; lung; TB; slimming tablets; itching, bleeding; how far can she walk",
       "a": "<b>Legs first, then belly; sleeps flat; metal mitral valve, warfarin; no pacemaker; no fever; used to fetch water, now only to the door.</b>",
       "k": "key",
       "min": 1,
       "why": "Sleeps flat with a big belly: the LEFT heart isn't the culprit.",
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
       "t": "NECK VEINS sitting: height, a big wave with each beat?; heart: noise at the lower left edge of the breastbone, LOUDER on breathing in; metal click clear?; liver: hand flat, beats?; belly water; legs; spider veins, spleen, palms; fever, spots",
       "a": "<b>Neck veins up to the ear, a large wave with each beat; soft noise, louder on breathing in; liver beats; no spider veins, small spleen; metal clear.</b>",
       "k": "key",
       "min": 1,
       "why": "In cirrhosis the neck veins are flat. This one glance separates the two.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Severe leak of the tricuspid valve, ring 46 mm; right chamber large, still pumps moderately; metal valve good; lung pressure 42.</b>",
       "k": "key",
       "why": "The leak, its cause, and above all: how strong is the right chamber still?",
       "sec": "invest"
      },
      {
       "t": "Liver values, INR, belly water: protein",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bilirubin 2.3, ALP 210, ALT 38; INR 2.8 (warfarin); water rich in protein 3.4, SAAG 1.6.</b>",
       "k": "key",
       "why": "SAAG ≥ 1.1 AND protein ≥ 2.5: from the heart. In cirrhosis protein is low.",
       "sec": "invest"
      },
      {
       "t": "ECG, creatinine, sodium, BNP",
       "tier": 1,
       "tat": 10,
       "a": "<b>Atrial fibrillation; 1.3; 133; high.</b>",
       "k": "key",
       "why": "The kidneys are dammed up as well.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures with fever",
       "tier": 2,
       "tat": 10,
       "a": "<b>No fever.</b>",
       "k": "key",
       "why": "Metal in the heart + fever = infection until disproved.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Liver or heart",
     "q": "Big belly, big liver. What tells you it isn't cirrhosis?",
     "sec": "pearls",
     "teach": "JVP HIGH + v wave + beating liver + noise louder on breathing in (Carvallo) = tricuspid. Cirrhosis: JVP flat, spider veins, spleen, protein in the water < 2.5. Others with high JVP: stiff pericardium (Kussmaul), lung pressure.",
     "options": [
      {
       "t": "Her neck veins are full with a wave at each beat, and the liver beats along",
       "ok": true,
       "why": "The neck says it before the belly's examined.",
       "ref": "Tricuspid chapter, glance, presentation, ddx and pearls; ascites protein STANDARD"
      },
      {
       "t": "Bilirubin of 2.3",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A dammed-up liver does that too."
      },
      {
       "t": "That she's a woman",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Women get both of these illnesses."
      },
      {
       "t": "The water in her belly",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It's in both. Its protein is the clue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Water",
     "q": "How do you get the water out?",
     "sec": "manage",
     "teach": "FUROSEMIDE 40 mg × 2 (IV at first: swollen bowel) + SPIRONOLACTONE 25–50 mg; goal −0.5–1 kg/day; potassium, sodium, creatinine every 2–3 days: slight creatinine rise ok. Salt < 5 g. Rate control. Stubborn: thiazide added, needle. Warfarin INR 2.5–3.5 (metal mitral): dammed liver: INR swings: weekly.",
     "options": [
      {
       "t": "Furosemide with spironolactone, weigh daily, half to one kilo less a day, check potassium and creatinine",
       "ok": true,
       "why": "As the liver drains her appetite returns.",
       "ref": "Tricuspid chapter, manage and drugs; doses and targets STANDARD"
      },
      {
       "t": "Albumin and a low-protein diet, as for liver disease",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It treats a disease she hasn't got."
      },
      {
       "t": "Five litres out by needle, daily",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The water isn't the source, and pressure would fall."
      },
      {
       "t": "Fluids, because creatinine is 1.3",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her kidney's drowning, not thirsty."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The new tablet",
     "q": "The colleague wants to replace warfarin with apixaban: 'More modern, no blood tests.' What do you say?",
     "sec": "drugs",
     "teach": "METAL valve = WARFARIN only (dabigatran, apixaban: more clots/strokes in trials). Fibrillation without metal/without tight mitral valve: apixaban ok. INR more often: dammed liver, antibiotics. Monthly penicillin (rheumatic): according to age/risk.",
     "options": [
      {
       "t": "No: she has a metal valve. Only warfarin protects it. Her INR is checked more often while the liver's draining",
       "ok": true,
       "why": "Modern isn't the same as suitable.",
       "ref": "Tricuspid chapter, drugs (apixaban, warfarin); mechanical valve rule STANDARD"
      },
      {
       "t": "Yes, 5 mg twice daily",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The metal could clot shut within weeks."
      },
      {
       "t": "Both, for safety",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Then she'd bleed, sooner or later."
      },
      {
       "t": "Neither, her INR's raised anyway from the liver",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A dammed-up liver doesn't thin the blood in a protective way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to the surgeon",
     "q": "With tablets she's better. The right chamber's still pumping moderately. Is that the end?",
     "sec": "glance",
     "teach": "REFER NOW: severe + complaints, before RV + liver + kidney fail. Isolated: repair (ring)/replacement or catheter (clip, high risk): quality of life ↑. At LEFT operation: severe: repair along (I), moderate + ring ≥ 40 mm (IIa): was missed nine years ago? End stage: comfort.",
     "options": [
      {
       "t": "No: refer her now, as long as the right chamber can still take an operation or a catheter repair",
       "ok": true,
       "why": "Later the surgeon says: 'If you'd come last year.'",
       "ref": "Tricuspid chapter, glance, manage, populations and pearls (late referral)"
      },
      {
       "t": "Yes, a right-sided leak is harmless",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It's cost her a year of her life already."
      },
      {
       "t": "Only when the liver has failed",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Then nobody will operate any more."
      },
      {
       "t": "First a liver transplant",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The new one would be dammed up too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three others",
     "multi": true,
     "q": "Whose right valve would you also look at particularly? Select all.",
     "sec": "populations",
     "teach": "NEEDLES + fever + spots in the lung: right-sided ENDOCARDITIS (staph): cultures, cloxacillin/vancomycin; clean needles, help. PACEMAKER lead: leak new: lead through the valve. Before MITRAL operation: ring ≥ 40. Lung pressure. Epstein in the young. Carcinoid.",
     "options": [
      {
       "t": "The young man who injects, with a fever and several spots in his lungs",
       "ok": true,
       "why": "Germs from the needle settle on this valve first.",
       "ref": "Tricuspid chapter, manage (endocarditis), populations (PWID)"
      },
      {
       "t": "The woman whose legs swell since her pacemaker was put in",
       "ok": true,
       "why": "The wire can hold the valve open.",
       "ref": "Tricuspid chapter, scenarios (lead)"
      },
      {
       "t": "Everyone about to have a mitral valve operation",
       "ok": true,
       "why": "A few stitches more spare a second operation.",
       "ref": "Tricuspid chapter, glance, scenarios and pearls"
      },
      {
       "t": "Everyone with a very small leak on a routine ultrasound",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "That's found in most healthy people."
      },
      {
       "t": "Children with an innocent noise",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Listen, reassure, let them run."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Big belly and liver: first look at the neck. High with a wave, liver beats: tricuspid valve, not cirrhosis.</b></li><li>Belly water with much protein speaks for the heart.</li><li>Furosemide plus spironolactone. Metal valve: only warfarin.</li><li>Refer while the right chamber's still strong.</li></ul>"
  });

  add({
   "id": "dont-run-after-him-14m",
   "chapter": "volatile-substance-misuse",
   "chapterTitle": "Volatile substance misuse (inhalants, solvents, glue sniffing)",
   "title": "Don't run after him",
   "teaser": "Behind the school stands a boy with a plastic bag in front of his mouth. It smells of glue. The teacher wants to shout and run after him. It's exactly this that kills: not the glue alone, but the fright on top. Your first word must be quiet.",
   "specialty": "Emergency medicine / Adolescents",
   "hue": 40,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quiet First Word",
   "diagnosis": "Glue sniffing with low potassium and acid blood (toluene)",
   "patient": "Boy, 14 years, 40 kg",
   "setting": "Regional hospital emergency",
   "vitals": {
    "Pulse": "112, some extra beats",
    "BP": "104/62",
    "RR": "26",
    "SpO2": "97%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His heart is a drum with a thin skin. A chase, a needle in fright, a wrong drug, and it flutters and stands still. And his potassium has long been too low for that."
   },
   "objectives": [
    {
     "t": "Keep it calm: a treatment in itself",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for potassium behind weak legs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the child behind the bag",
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
   "intro": "<p><b>Brought by a teacher: staggers, slurs, smells of glue, not of alcohol.</b> <b>Rash around the mouth.</b> For three days <b>his legs have been getting weaker</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE, without a teacher or police: what (glue, thinner, petrol, correction fluid, gas, balloons), how, how much, since when, with whom; today; fainted, heart; legs, hands, numb; urine, thirst; alcohol, tablets; school, sleeping where, eats; blows, abuse; sad, wish to die; family",
       "a": "<b>Shoe glue for five months, daily for six weeks; sleeps in a workshop; father works abroad, mother dead; 'then it's quiet in my head'.</b>",
       "k": "key",
       "min": 1,
       "why": "'Then it's quiet in my head.' That's the diagnosis behind the diagnosis.",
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
       "t": "Quietly, one person: awake, eyes, gait; rash around mouth/nose, burns, glue on fingers; heart rhythm; STRENGTH thighs, breathing, reflexes; feeling in the feet; weight; bruises",
       "a": "<b>Drowsy but answers; legs 3/5, arms 4/5, reflexes weak; feeling good; old bruises on the back; 40 kg.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak without numbness: think of potassium. Numb and unsteady: balloons (laughing gas).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG and monitor, straight away",
       "tier": 1,
       "tat": 5,
       "a": "<b>112, extra beats, flat T, U waves.</b>",
       "k": "key",
       "why": "The ECG shows the potassium before the laboratory does.",
       "sec": "invest"
      },
      {
       "t": "Sugar, blood gas, potassium, phosphate, chloride",
       "tier": 1,
       "tat": 5,
       "a": "<b>88; pH 7.21, HCO₃ 11; K 1.9; phosphate 1.8; chloride 116: gap normal.</b>",
       "k": "key",
       "why": "Acid WITH low potassium and normal gap: the kidney doesn't let the acid out (toluene).",
       "sec": "invest"
      },
      {
       "t": "Urine pH, creatinine, CK, liver",
       "tier": 1,
       "tat": 10,
       "a": "<b>6.5; 0.9; 1,400; slightly raised.</b>",
       "k": "key",
       "why": "Urine should be sour here. It isn't: tubular acidosis.",
       "sec": "invest"
      },
      {
       "t": "Lead (petrol), B12 (balloons): by history",
       "tier": 3,
       "tat": 10,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Every bag has its own poison.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first word",
     "q": "He's leaning against the wall with the bag, heart racing. What do you do, and what not?",
     "sec": "pearls",
     "teach": "CALM: quiet voice, one person, sit down, fresh air, don't chase, don't hold, don't frighten: solvents + adrenaline = ventricular fibrillation ('sudden sniffing death'). Monitor, oxygen. NO adrenaline/salbutamol without need. Arrest: CPR, shock.",
     "options": [
      {
       "t": "Sit down with him, speak quietly, open the window, take the bag gently. Don't chase, don't shout",
       "ok": true,
       "why": "His heart can't tell a scolding from a tiger.",
       "ref": "Volatile substance chapter, glance, manage, scenarios and pearls"
      },
      {
       "t": "Hold him with four men so he doesn't run away",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The struggle could stop his heart."
      },
      {
       "t": "Shout, so that he learns something",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The fright could be the last thing."
      },
      {
       "t": "Adrenaline because of the staggering",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It'd light the fuse to his heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Potassium 1.9",
     "q": "pH 7.21, bicarbonate 11, potassium 1.9, legs weak. What comes first?",
     "sec": "scenarios",
     "teach": "POTASSIUM FIRST (bicarbonate + glucose drip push it lower → breathing stops!). 40 kg: arm vein: ≤ 10 mmol/h, ≤ 40 mmol/L, in 0.9% saline (no glucose), on the monitor, + by mouth. Intensive care, central line: up to 0.4 mmol/kg/h = 16 mmol/h. Measure K every 1–2 h. Mg, phosphate. K > 3: then bicarbonate/citrate. Count breath hourly.",
     "options": [
      {
       "t": "Potassium first, on the monitor, in saline without glucose: 10 mmol an hour by arm vein, up to 16 in intensive care through a central line. Bicarbonate only when potassium's above 3",
       "ok": true,
       "why": "Acid can wait two hours. His diaphragm can't.",
       "ref": "Volatile substance chapter, glance, drugs, scenarios and pearls; rate and order STANDARD"
      },
      {
       "t": "Bicarbonate first, because pH is 7.21",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Potassium would fall to 1.4, and he'd stop breathing."
      },
      {
       "t": "Potassium 40 mmol as an injection",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It stops the heart within seconds."
      },
      {
       "t": "Glucose 10% with insulin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Both drive potassium into the cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "The teacher asks: 'And when he's sober he can go home?' What do you say?",
     "sec": "manage",
     "teach": "Rhythm danger: monitor ≥ 4–6 h, longer if K low: until K > 3.5, strong, pH ok: 2–4 days. Stop → kidney recovers in days. HOME: which home? Social worker, child protection BEFORE discharge. No punishment, no police as a threat. Drowsy long: brain, sugar, other poison.",
     "options": [
      {
       "t": "'No. A few days, until heart and muscles are safe. And first we'll find out where home is'",
       "ok": true,
       "why": "In the workshop the tin stands next to his bed.",
       "ref": "Volatile substance chapter, manage; observation time and safeguarding STANDARD"
      },
      {
       "t": "'Yes, in an hour'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With potassium at 1.9 he'd die on the way."
      },
      {
       "t": "'He goes to the police'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He's a child with a poisoning."
      },
      {
       "t": "'Lock him in for a week'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A lock doesn't heal what makes him sniff."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The girl with the balloons",
     "q": "A girl of 17: numb feet and hands, unsteady gait, electric tingling when she bends her neck. 'I only do balloons at parties, every weekend.' What does she have?",
     "sec": "scenarios",
     "teach": "NITROUS OXIDE uses up B12: spinal cord + nerves (like vegetarian B12 lack, quicker). B12 may be NORMAL: homocysteine/MMA high. HYDROXOCOBALAMIN 1 mg IM every other day/daily until no more improvement, at once, don't wait; folic acid only after. STOP. MRI neck. Folate alone harms.",
     "options": [
      {
       "t": "Laughing gas has made her vitamin B12 useless: hydroxocobalamin 1 mg into the muscle today, then every other day, and no balloon any more",
       "ok": true,
       "why": "The B12 value in the blood may lie. Her feet don't.",
       "ref": "Volatile substance chapter, glance, invest, drugs, scenarios and pearls; regimen STANDARD"
      },
      {
       "t": "Potassium, as with him",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Numb and unsteady speaks another language than weak."
      },
      {
       "t": "Folic acid alone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The nerves would die on underneath it."
      },
      {
       "t": "Party tiredness, sleep it off",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In four weeks she'd be in a wheelchair."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The child behind the bag",
     "multi": true,
     "q": "What does this boy need so that it isn't his last bag but one? Select all.",
     "sec": "populations",
     "teach": "One steady person; safe place to sleep, meals, school back without shame; talk therapy (weekly), grief, abuse check (bruises!), self-harm; relatives; youth centre; friends too. SHOPS: glue not to children. School: calm training + CPR/AED. Appointment in days, not months. Relapse isn't failure. No tablet cures it.",
     "options": [
      {
       "t": "A safe bed, food, and one adult who asks after him every week",
       "ok": true,
       "why": "The bag gave him quiet. Something must take its place.",
       "ref": "Volatile substance chapter, manage (psychosocial), populations (street children); mentoring STANDARD"
      },
      {
       "t": "Ask about the bruises, in private, and bring in child protection",
       "ok": true,
       "why": "Someone was hitting him before the glue came.",
       "ref": "Volatile substance chapter, glance (safeguarding)"
      },
      {
       "t": "Teach the school: speak quietly, don't chase, and how to do chest compressions",
       "ok": true,
       "why": "The next bag's already standing behind the wall.",
       "ref": "Volatile substance chapter, glance, scenarios and pearls; school training STANDARD"
      },
      {
       "t": "Expel him from school",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then he'd have only the workshop."
      },
      {
       "t": "A lecture before the whole class",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Shame is what he sniffs against."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sniffing: stay calm, don't chase. Fright on top of solvent stops the heart.</b></li><li>Weak legs + acid blood with a normal gap: potassium low from toluene. Potassium BEFORE bicarbonate.</li><li>Balloons and numb feet: hydroxocobalamin at once.</li><li>Safe place, food, one steady person.</li></ul>"
  });

  add({
   "id": "the-arm-that-grew-heavy-55f",
   "chapter": "lymphoedema",
   "chapterTitle": "Lymphoedema (secondary and primary)",
   "title": "The arm that grew heavy",
   "teaser": "She's beaten breast cancer. Four years ago. Since autumn her arm's been heavy, the ring too tight, the sleeve cuts in. 'Water,' they said, and gave her water tablets. It isn't water. And before one consoles her, one must know why it's coming NOW.",
   "specialty": "Cancer aftercare / Skin",
   "hue": 282,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Why Now?",
   "diagnosis": "Lymphoedema of the arm after breast cancer treatment",
   "patient": "Woman, 55 years, 68 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "76",
    "BP": "132/82"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Behind a new swelling the cancer may have returned, or a clot. If it's neither, it's a lifelong companion that one can tame with bandages, cream and patience, but never with a water tablet."
   },
   "objectives": [
    {
     "t": "Exclude cancer and clot first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the swelling with hands and bandages",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the infections that make it worse each time",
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
   "intro": "<p><b>Left breast operated on four years ago, armpit nodes removed, radiated.</b> <b>Left arm thick and heavy for three months, twice red and hot with fever.</b> <b>Furosemide doesn't help.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When, slowly or within days; painful?, colour; numb, weak hand (nerve plexus!); red/hot/fever: how often, treated how; which operation, radiation, checks; weight; injuries, burns, blood pressure on that arm, heavy carrying; other arm, legs; tablets; travel from a filaria region",
       "a": "<b>Slowly over weeks; heavy, no pain; hand strong; two infections in five months; +7 kg since the cancer.</b>",
       "k": "key",
       "min": 1,
       "why": "Painful + numb + weak + quick: suspect cancer in the armpit.",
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
       "t": "Both arms: girth every 10 cm; press (pit?), pinch the skin at the 2nd FINGER: can it be lifted (Stemmer)?; skin: cracks, fungus, colour; ARMPIT, scar, collarbone, other breast: lumps; veins on the shoulder; strength, feeling; pulses",
       "a": "<b>Left +4 cm; pits a little; Stemmer positive; dry cracks between the fingers; no lump; no wide veins; strong.</b>",
       "k": "key",
       "min": 1,
       "why": "Skin over the finger can't be lifted: lymphoedema.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of arm and armpit veins, armpit itself",
       "tier": 1,
       "tat": 20,
       "a": "<b>Veins open; no lump.</b>",
       "k": "key",
       "why": "A NEW swelling needs this before any bandage.",
       "sec": "invest"
      },
      {
       "t": "Mammography, CT of chest/armpit when signs are suspicious",
       "tier": 2,
       "tat": 30,
       "a": "<b>No sign of return.</b>",
       "k": "key",
       "why": "Pain, weakness, lump, quick: always CT/MRI.",
       "sec": "invest"
      },
      {
       "t": "Volume of both arms (tape or water)",
       "tier": 1,
       "tat": 10,
       "a": "<b>+22%.</b>",
       "k": "key",
       "why": "The starting number. Without it nobody knows whether anything helps.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, albumin, TSH, if both sides/legs",
       "tier": 2,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "One arm isn't made by kidney, liver or heart.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why now",
     "q": "A new thick arm four years after breast cancer. What must be known first?",
     "sec": "glance",
     "teach": "EXCLUDE: 1 cancer in the armpit (pain, numb, weak, quick, lump), 2 clot, 3 infection. Then: lymphoedema: heavy, slow, STEMMER +; up to 1 in 5 after armpit clearance, may come years later; triggers: infection, weight, injury.",
     "options": [
      {
       "t": "Whether the cancer has come back in the armpit, or a vein's closed: feel, ultrasound, look at the scar",
       "ok": true,
       "why": "Only then may one say: 'It's the lymph.'",
       "ref": "Lymphoedema chapter, glance, ddx, scenarios and pearls; frequency STANDARD"
      },
      {
       "t": "Nothing, it's always lymph",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Until it's the one time it isn't."
      },
      {
       "t": "How much she drinks",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It has nothing to do with this arm."
      },
      {
       "t": "Whether she sleeps on that side",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Not three months, not 22%."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The water tablet",
     "q": "She's been taking furosemide for two months. What do you do with it?",
     "sec": "pearls",
     "teach": "STOP: it pulls WATER, leaves the protein: skin gets harder; dizziness, low potassium. Only for heart/kidney reasons. Lymph swelling = protein + water behind a broken drain.",
     "options": [
      {
       "t": "Stop it: it draws water out of the blood, not protein out of the arm. The arm would only become harder",
       "ok": true,
       "why": "Potassium's recovered in a week, the arm is where it was.",
       "ref": "Lymphoedema chapter, pearls (diuretics); mechanism STANDARD"
      },
      {
       "t": "Double it, it's been too little",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Twice the wrong drug isn't the right one."
      },
      {
       "t": "Add spironolactone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Two pumps on the wrong pipe."
      },
      {
       "t": "Continue, it does no harm",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It costs her potassium and time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hands and bandages",
     "q": "What's the real treatment?",
     "sec": "manage",
     "teach": "CDT phase 1 (2–4 weeks, daily): lymph massage by trained hands, SHORT-stretch bandages day and night, exercise in the bandage, skin care. Phase 2 for LIFE: fitted sleeve (class 2) by day, new every 4–6 months, exercise. Don't bandage: fresh infection, arteries closed. Weight. Surgery: selected.",
     "options": [
      {
       "t": "Several weeks of daily bandaging with special massage and exercise, then a fitted sleeve every day",
       "ok": true,
       "why": "+22% becomes +8% in three weeks, and the ring fits.",
       "ref": "Lymphoedema chapter, glance, manage and scenarios; phases and example result STANDARD"
      },
      {
       "t": "Arm in a sling until it's better",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without muscles no lymph flows."
      },
      {
       "t": "A tight elastic bandage only around the wrist",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The hand would swell like a balloon."
      },
      {
       "t": "Prick it with needles so it runs out",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It lets germs in, and lymph trickles for weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Red again",
     "q": "Third time: arm fiery red since noon, 39.3 °C, shivers. What does she get now, and what afterwards?",
     "sec": "scenarios",
     "teach": "CELLULITIS in lymphoedema: at once: amoxicillin 500 mg–1 g × 3 (or cloxacillin/cefazolin IV if shivers, ill, vomits) for ≥ 14 days until calm; arm up, bandage off until bearable; blood culture; other arm for needles. ≥ 2–3 a year: penicillin V 250 mg × 2 for 1–2 years. Allergy: other. At-home pack.",
     "options": [
      {
       "t": "Antibiotic at once, by vein with shivers, for at least two weeks. Afterwards penicillin V 250 mg twice daily as protection for a year or longer",
       "ok": true,
       "why": "Every infection burns another piece of the drain.",
       "ref": "Lymphoedema chapter, drugs and scenarios (penicillin prophylaxis); doses and duration STANDARD"
      },
      {
       "t": "Cold compresses, wait until morning",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By morning it's in her blood."
      },
      {
       "t": "Antifungal cream alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It cares for the cracks, not for 39.3."
      },
      {
       "t": "Bandage more tightly",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "On a burning arm that hurts and spreads it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Every day",
     "multi": true,
     "q": "What does she do herself every day? Select all.",
     "sec": "pearls",
     "teach": "Cream (pH-neutral) evening; gloves in garden/kitchen; cuts: wash + antiseptic; fungus between fingers: clotrimazole. EXERCISE incl. slowly rising weights WITH sleeve: allowed + good (PAL trial). Weight −5%. Blood pressure/needle on the other arm if possible, no panic. Red/fever: start pack, come. Woman is not 'fragile'.",
     "options": [
      {
       "t": "Cream the skin, wear gloves in the garden, treat every small wound and the cracks at once",
       "ok": true,
       "why": "Germs need only a door as small as a rose thorn.",
       "ref": "Lymphoedema chapter, glance, manage and pearls (skin care); specifics STANDARD"
      },
      {
       "t": "Move and slowly train the arm, with the sleeve on",
       "ok": true,
       "why": "The muscle's the only pump the lymph still has.",
       "ref": "Lymphoedema chapter, manage (exercise); training evidence STANDARD"
      },
      {
       "t": "New pain, numbness, weakness or a lump: come at once",
       "ok": true,
       "why": "The question 'why now?' is asked anew each time.",
       "ref": "Lymphoedema chapter, scenarios and pearls (missing recurrence)"
      },
      {
       "t": "Never lift anything again",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The arm gets weak, and the swelling grows."
      },
      {
       "t": "Sauna and hot sand every day",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Heat widens the vessels and fills the arm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>New thick arm after breast cancer: first exclude cancer and clot, then call it lymph.</b></li><li>Skin on the second finger can't be lifted: lymphoedema.</li><li>No water tablets. Bandage, massage, sleeve, exercise.</li><li>Red and hot: antibiotic at once. Two to three a year: penicillin as protection.</li></ul>"
  });

  add({
   "id": "ten-months-and-still-a-gap-39m",
   "chapter": "fracture-nonunion",
   "chapterTitle": "Delayed union and nonunion of fractures",
   "title": "Ten months, and still a gap",
   "teaser": "The plate's in place, the scar is beautiful, and the bone hasn't grown. He's been told three times: 'Give it time.' Ten months is time enough. Bones need four things: calm, blood, building material, and no enemy. He's missing one of them, perhaps two.",
   "specialty": "Orthopaedics",
   "hue": 216,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What Does the Bone Lack?",
   "diagnosis": "Tibial non-union from smoking, with a hidden infection",
   "patient": "Man, 39 years, 59 kg",
   "setting": "National referral hospital orthopaedic clinic",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "80",
    "BP": "126/78"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A new plate on an infected bone breaks as well. If one doesn't look for the enemy first, one operates twice, and in the end the leg's at stake."
   },
   "objectives": [
    {
     "t": "Recognise that waiting is over",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for what's missing, and above all for germs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Bring the man in order before the bone",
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
   "intro": "<p><b>Open fracture of the shin ten months ago, plate.</b> <b>Pain at each step, still on crutches.</b> Smokes <b>20 a day</b>, takes <b>diclofenac daily</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Accident: open? dirty? how quickly operated; wound: wept, reddened, antibiotics; pain: at rest (germ) or load; fever; SMOKING, khaini; diabetes, thyroid, food, weight, alcohol; NSAIDs, steroid; how much load; what's it cost: work, mood",
       "a": "<b>Open, field soil, wound wept for six weeks; pain also at night; sells nothing any more, the wife earns.</b>",
       "k": "key",
       "min": 1,
       "why": "Open + wept for six weeks: think of a germ, even if the skin is closed today.",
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
       "t": "Skin, scar, SINUS (little hole), warm; press, bend carefully: does it move?; leg length, rotation; joints; pulses, feeling; walk; nutrition, teeth",
       "a": "<b>Scar closed but warm; springs a little; 1.5 cm shorter; pulses good; tips of the fingers yellow.</b>",
       "k": "key",
       "min": 1,
       "why": "It moves after ten months: not grown together.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray in two planes, old ones beside it",
       "tier": 1,
       "tat": 10,
       "a": "<b>Gap visible, bone ends thin and rounded like pencils, two screws loose; no change for four months.</b>",
       "k": "key",
       "why": "THICK like an elephant's foot = lacks calm. THIN like a pencil = lacks blood and life.",
       "sec": "invest"
      },
      {
       "t": "CT",
       "tier": 2,
       "tat": 20,
       "a": "<b>Only a quarter bridged.</b>",
       "k": "key",
       "why": "Shows more clearly than X-ray whether bone goes across.",
       "sec": "invest"
      },
      {
       "t": "CRP, ESR, white cells",
       "tier": 1,
       "tat": 10,
       "a": "<b>24; 52; normal.</b>",
       "k": "key",
       "why": "Slightly raised ten months later: suspicious. Normal doesn't exclude it either.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, vitamin D, calcium, TSH, albumin",
       "tier": 1,
       "tat": 10,
       "a": "<b>5.6%; 9 (low); normal; normal; 3.1.</b>",
       "k": "key",
       "why": "The building material's missing: vitamin D and protein.",
       "sec": "invest"
      },
      {
       "t": "Deep samples in the operation: at least 5, antibiotic stopped 2 weeks before",
       "tier": 2,
       "tat": 30,
       "a": "<b>3 of 5: Staphylococcus epidermidis.</b>",
       "k": "key",
       "why": "Swabs from the skin don't count. Only what comes from the bone.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Give it time?",
     "q": "Ten months, no change for four. 'Give it time,' it says. What do you say?",
     "sec": "glance",
     "teach": "NON-UNION: ≥ 9 months + no progress for 3 months (gap/plate breaking: earlier). Delayed: 4–6 months: act too. It won't come by itself. ~5–10% of fractures; open shin more. Ask: calm? blood? material? enemy?",
     "options": [
      {
       "t": "The time is over. This bone won't grow together by itself, and we must look for what it lacks",
       "ok": true,
       "why": "He's silent, then says: 'At last someone.'",
       "ref": "Non-union chapter, glance; frequency STANDARD"
      },
      {
       "t": "Another six months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The plate would tire before the bone wakes."
      },
      {
       "t": "Full weight on it, that wakes it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With loose screws the plate would break."
      },
      {
       "t": "It's a habit of the leg to hurt",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It moves in the middle of the shin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The enemy",
     "q": "What must be excluded before anyone thinks of a new plate?",
     "sec": "pearls",
     "teach": "INFECTION: open fracture, wept, night pain, warm, CRP/ESR, loose screws, sinus = proof. 5+ deep samples, 14 days culture, pathology. Infected: STAGED: metal out, dead bone out, antibiotic cement, external frame, 6(–12) weeks targeted antibiotic, then graft.",
     "options": [
      {
       "t": "A quiet infection in the bone: CRP, ESR, and several deep samples without antibiotics beforehand",
       "ok": true,
       "why": "A germ that's silent for ten months hides under the plate.",
       "ref": "Non-union chapter, invest, manage, scenarios and pearls; sampling details STANDARD"
      },
      {
       "t": "A tumour in the lungs",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Without a reason one doesn't search for it."
      },
      {
       "t": "Only whether the plate is modern",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The most modern one breaks on infected bone."
      },
      {
       "t": "Nothing, CRP is only 24",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Only? It should've been under 5 long ago."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Smoke",
     "q": "Which single thing can HE do that counts most?",
     "sec": "manage",
     "teach": "STOP SMOKING (also khaini, e-cig nicotine): risk ~2× higher, heals weeks later; ≥ 4–6 weeks before the graft; nicotine patch ok (better than smoke), varenicline. DICLOFENAC out → paracetamol 15 mg/kg ≈ 900 mg × 3–4. Vitamin D 2,000–4,000 IU/day (or 60,000/week × 8), calcium, protein 1.2–1.5 g/kg = 71–89 g.",
     "options": [
      {
       "t": "Stop smoking, with help such as a nicotine patch. And paracetamol instead of diclofenac, vitamin D, more protein",
       "ok": true,
       "why": "Every cigarette squeezes the smallest vessels for an hour.",
       "ref": "Non-union chapter, glance, manage, drugs, scenarios and pearls; amounts STANDARD"
      },
      {
       "t": "Drink more milk",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Good, but it won't outweigh twenty cigarettes."
      },
      {
       "t": "Smoke only ten",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The bone counts nicotine, not good intentions."
      },
      {
       "t": "Double diclofenac, so he can walk",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It slows down the healing, and hides the germ."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Elephant or pencil",
     "q": "Another man: 11 months, no infection, on the X-ray thick bone like an elephant's foot around the gap. What does HIS bone need?",
     "sec": "pearls",
     "teach": "HYPERTROPHIC (elephant): alive, wants to, too much movement: CALM: thicker nail/firm plate, NO graft: heals in > 90%. ATROPHIC (pencil): dead ends off + own bone from the pelvis + firm. INFECTED: staged. Scaphoid: proximal piece: blood lacking.",
     "options": [
      {
       "t": "Only calm: a firmer nail or plate. It has life enough, it's only being shaken",
       "ok": true,
       "why": "Whoever grafts here does too much.",
       "ref": "Non-union chapter, glance, manage and pearls; success rate STANDARD"
      },
      {
       "t": "Bone from the pelvis, as with the first one",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It has bone in abundance."
      },
      {
       "t": "Amputation",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's nearly healed, it's only wobbling."
      },
      {
       "t": "Antibiotics for six weeks",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Without a germ there's nothing to kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The long way",
     "multi": true,
     "q": "Two or three operations over a year await him. What do you organise? Select all.",
     "sec": "manage",
     "teach": "A PLAN on paper: stages, dates, goal. Income: social support, wife, light work sitting. Mood: PHQ-9, pain, opioids short. Rifampicin only with a partner + after wound closed. Physio knee/ankle. Leg length: insole. Alarm: fever, pus, hot, numb foot. Smoke check in the breath. Amputation: talk about it honestly, if everything fails.",
     "options": [
      {
       "t": "Draw him the stages with dates: clean, treat, build, walk",
       "ok": true,
       "why": "A year with a plan is shorter than one without.",
       "ref": "Non-union chapter, manage (staged); written plan STANDARD"
      },
      {
       "t": "Ask about money and mood, and bring in social help",
       "ok": true,
       "why": "Ten months on crutches break more than a bone.",
       "ref": "Non-union chapter, manage; psychosocial care STANDARD"
      },
      {
       "t": "Keep knee and ankle moving from the first day",
       "ok": true,
       "why": "Otherwise the bone heals and the joints are stiff.",
       "ref": "Non-union chapter, manage; physiotherapy STANDARD"
      },
      {
       "t": "Morphine tablets for the whole year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They'd be the third illness."
      },
      {
       "t": "Not tell him that smoking matters, so he isn't sad",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's the only thing lying in his own hands."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Nine months and no progress for three: non-union. Waiting is over.</b></li><li>First look for infection: CRP, ESR, several deep samples.</li><li>Thick like an elephant's foot: more calm. Thin like a pencil: bone graft.</li><li>No smoking, no diclofenac, vitamin D and protein.</li></ul>"
  });

  add({
   "id": "a-bubble-in-the-pancreas-68m",
   "chapter": "pancreatic-cystic-lesions",
   "chapterTitle": "Pancreatic cystic lesions (including IPMN)",
   "title": "A bubble in the pancreas",
   "teaser": "In the MRI because of his back, a bubble in the pancreas was found: 14 millimetres. He's looked up on his phone what cancer of the pancreas means. Two of his neighbours have bubbles as well, says the radiologist: every tenth man of his age. Which of them may be forgotten, and which must be cut?",
   "specialty": "Surgery / Gastroenterology",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Forget It, Watch It, Cut It",
   "diagnosis": "Small side-branch pancreatic cyst (branch-duct IPMN) without danger signs",
   "patient": "Man, 68 years, 64 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "134/80",
    "Pulse": "72",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The operation he's now asking for kills some and makes others diabetic. The operation that's missed in his neighbour costs him his life. The signs that separate them fit on one hand."
   },
   "objectives": [
    {
     "t": "Know the danger signs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Not mistake an old inflammation for a tumour",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan controls, and their end",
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
   "intro": "<p><b>Feels well, weight steady.</b> <b>14 mm cyst in the head of the pancreas, found by chance.</b> <b>Hasn't slept for ten days</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "YELLOW, itch, dark urine; weight; pain in belly/back; pancreatitis ever, alcohol, gallstones; diabetes NEW or suddenly worse; fatty stool; family: pancreas, breast, ovary cancer; earlier pictures; how fit: would he survive a large operation, does he want it?",
       "a": "<b>None of it; no pancreatitis ever; HbA1c normal two years ago; no cancer in the family; walks to the monastery every day.</b>",
       "k": "key",
       "min": 1,
       "why": "New diabetes over 60 with loss of weight: always think of the pancreas.",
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
       "t": "Eyes, skin; belly: lump, full gall bladder; nodes; weight; back",
       "a": "<b>All normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Painless yellow with a full gallbladder would be a different day.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the pancreas and ducts (MRCP)",
       "tier": 1,
       "tat": 40,
       "a": "<b>14 mm, connected to a small side branch; main duct 3 mm; no nodule, thin wall.</b>",
       "k": "key",
       "why": "Main duct, nodule, wall: the three questions to the picture.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, liver values, lipase, CA 19-9",
       "tier": 1,
       "tat": 10,
       "a": "<b>5.6%; normal; normal; 18.</b>",
       "k": "key",
       "why": "CA 19-9 isn't a search test. Here it only calms.",
       "sec": "invest"
      },
      {
       "t": "Endoscopic ultrasound with a needle",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Only with worrying signs. It has its own dangers.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The danger signs",
     "q": "What makes a cyst of the pancreas dangerous?",
     "sec": "glance",
     "teach": "HIGH RISK → operate if fit: JAUNDICE; enhancing nodule ≥ 5 mm; MAIN duct ≥ 10 mm; cancer cells. WORRYING → EUS: ≥ 3 cm, wall thick/enhancing, main duct 5–9 mm, duct jumps, nodes, CA 19-9 high, growth ≥ 2.5 mm/yr, pancreatitis, new diabetes. Neither: MRI.",
     "options": [
      {
       "t": "Yellow eyes, a nodule inside that takes up contrast, or a main duct of 10 mm or more",
       "ok": true,
       "why": "Three signs, and he hasn't got one.",
       "ref": "Pancreatic cysts chapter, glance, manage and pearls; worrisome list STANDARD"
      },
      {
       "t": "That it's in the pancreas",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Every tenth older person has one there."
      },
      {
       "t": "Over 10 mm in size",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Size alone begins to count at 3 cm."
      },
      {
       "t": "That he's worried",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He'd be worried in either case."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Cut it out!'",
     "q": "He begs: 'Cut it out, so it's gone.' What do you say?",
     "sec": "manage",
     "teach": "Honest: branch-duct, 14 mm, no signs: risk of cancer ~<1% a year (much less when stable); operation of the head (Whipple): dead 2–5%, complications ~40%, diabetes, enzymes for life. Not now. Fear is real: sleep, partner, written plan, number to call.",
     "options": [
      {
       "t": "'The danger from the operation is far greater than that from the bubble. We'll keep an eye on it, and here's the plan'",
       "ok": true,
       "why": "He asks for the plan in writing, and sleeps.",
       "ref": "Pancreatic cysts chapter, glance, manage; risk figures STANDARD"
      },
      {
       "t": "'Good, next Thursday'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "For something that will probably never harm him."
      },
      {
       "t": "'It's nothing, forget it'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is something, only small. He'd not believe you."
      },
      {
       "t": "'You probably have cancer'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It isn't so, and he'd never sleep again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "q": "Which control plan do you write down?",
     "sec": "scenarios",
     "teach": "Kyoto 2024: < 20 mm: MRI at 6 months, then every 18 months if unchanged. 20–29: 6 mo × 2, then yearly. ≥ 30: every 6 months. Stable 5 YEARS, < 20 mm: may STOP. MRI, not CT (radiation, less sharp). + HbA1c yearly. END earlier if he couldn't or wouldn't be operated on.",
     "options": [
      {
       "t": "MRI in six months, then every eighteen months. If it's stable and small after five years, it may end",
       "ok": true,
       "why": "A plan with an end date is half the cure.",
       "ref": "Pancreatic cysts chapter, glance, scenarios and pearls; intervals for larger cysts STANDARD"
      },
      {
       "t": "CT every three months for life",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Radiation twenty times, and less to be seen."
      },
      {
       "t": "Come only when it hurts",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "When it hurts it's mostly late."
      },
      {
       "t": "CA 19-9 every month",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It misses early ones and frightens with false alarms."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three neighbours",
     "q": "Three other cysts. Who goes to the surgeon THIS week?",
     "sec": "scenarios",
     "teach": "A 72, fit, main duct 12 mm + nodule, HbA1c 5.8 → 8.9, −5 kg: RESECT. B 45, drinker, pancreatitis 8 weeks ago, 6 cm, no nodule: PSEUDOCYST: watch/drain through the stomach if it hurts or is infected. C 88, frail, 22 mm: no controls. Young woman, solid-cystic/tail + thick wall (MCN): resect too.",
     "options": [
      {
       "t": "The fit man with a main duct of 12 mm, a nodule, and diabetes newly out of control",
       "ok": true,
       "why": "For him it's just still early enough.",
       "ref": "Pancreatic cysts chapter, glance, presentation, scenarios and pearls"
      },
      {
       "t": "The drinker with a 6 cm bubble eight weeks after pancreatitis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That's a pseudocyst. Drain it only if it troubles him."
      },
      {
       "t": "The frail woman of 88 with 22 mm",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She wouldn't survive the operation, but would the cyst."
      },
      {
       "t": "None, all are 'cysts'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "One word, but three different fates."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until next time",
     "multi": true,
     "q": "With what should he come earlier, and what else helps? Select all.",
     "sec": "presentation",
     "teach": "EARLIER: yellow, dark urine, pale stool; weight −; pain upper belly → back; new diabetes; pancreatitis; fatty stool. STOP smoking (strongest lever), alcohol little, weight. Enter the date for him + letter to BHU. Family: ≥ 2 with pancreatic cancer: advice. Back pain: treat it, that's why he came!",
     "options": [
      {
       "t": "Yellow eyes, dark urine, loss of weight, pain through to the back or new diabetes: at once",
       "ok": true,
       "why": "The five signs that change the plan.",
       "ref": "Pancreatic cysts chapter, presentation and pearls; list STANDARD"
      },
      {
       "t": "No smoking: the only thing that really lowers his risk",
       "ok": true,
       "why": "It protects more than any MRI.",
       "ref": "Pancreatic cysts chapter, manage; risk reduction STANDARD"
      },
      {
       "t": "And treat his back: that's what he came for",
       "ok": true,
       "why": "It's been forgotten for ten days.",
       "ref": "Pancreatic cysts chapter, presentation (incidental); original complaint STANDARD"
      },
      {
       "t": "Enzyme capsules as a precaution",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "His pancreas is working. They're for after an operation."
      },
      {
       "t": "No more climbing to the monastery",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A bubble doesn't burst from climbing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pancreatic cyst: yellow, nodule, main duct 10 mm or more = operate if fit.</b></li><li>None of it and small: MRI in 6 months, then 18-monthly, end after 5 stable years.</li><li>After pancreatitis: probably a pseudocyst.</li><li>Too frail for an operation: no controls either. New diabetes and weight loss: act.</li></ul>"
  });
})();
