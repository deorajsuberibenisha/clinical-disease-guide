/* Clinical Quest cases, set 540 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-picture-wants-an-operation-53f",
   "chapter": "meniscal-tear",
   "chapterTitle": "Meniscal tear",
   "title": "The picture wants an operation",
   "teaser": "The MRI says 'tear'. The word sounds like repair. The date for the keyhole operation has already been offered to her. But she's never twisted her knee. Among people over forty without any pain, about every fifth has the same picture.",
   "specialty": "Orthopaedics",
   "hue": 192,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treat Her, Not the Picture",
   "diagnosis": "Degenerative meniscal tear",
   "patient": "Woman, 53 years, 71 kg",
   "setting": "National referral hospital orthopaedic clinic",
   "vitals": {
    "BP": "128/80",
    "Pulse": "74",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "An operation on this knee costs time, money and cartilage, and helps no better than exercises. But in the next room sits a boy whose knee must be operated on this week."
   },
   "objectives": [
    {
     "t": "Read a picture in the light of the person",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the one knee that can't wait",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give exercise like a medicine, with a dose",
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
   "intro": "<p><b>For four months pain on the inside of the right knee, worse on stairs and squatting.</b> <b>No accident.</b> Weaver, sits on the ground for hours.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Accident: twist, crack, swelling WITHIN hours or next day?; can she stretch it fully, does it lock; giving way; morning stiffness; stairs, squatting, praying; night, fever; other joints; hip, back; work; weight; what does she expect, what does she fear",
       "a": "<b>Crept in; stretches fully; sometimes catches, comes free by itself; stiff for ten minutes in the morning; afraid of 'tearing on'.</b>",
       "k": "key",
       "min": 1,
       "why": "Catching isn't locking. Locking means: it doesn't stretch, not even for you.",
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
       "t": "Both knees: fluid, stretch and bend fully compared; joint line; squat, twist standing on one leg (Thessaly); ligaments; kneecap; HIP rotation; walk; thigh girth",
       "a": "<b>Stretches fully, small amount of fluid, inner joint line tender; ligaments firm; hips free; right thigh 2 cm thinner.</b>",
       "k": "key",
       "min": 1,
       "why": "2 cm less thigh: this is where the treatment lies.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray standing",
       "tier": 1,
       "tat": 10,
       "a": "<b>Joint slightly narrower inside, small spurs.</b>",
       "k": "key",
       "why": "Beginning wear: the tear is part of it, not its cause.",
       "sec": "invest"
      },
      {
       "t": "MRI (she's brought it)",
       "tier": 3,
       "tat": 40,
       "a": "<b>Horizontal tear at the back inner meniscus.</b>",
       "k": "key",
       "why": "A sign of age like grey hair. Order only if one would operate.",
       "sec": "invest"
      },
      {
       "t": "Joint puncture: only if hot, red, fever",
       "tier": 2,
       "tat": 15,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Hot joint = infection until the opposite is proven.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What the picture says",
     "q": "She asks: 'Something's torn. Must it be sewn?' What do you say?",
     "sec": "glance",
     "teach": "Without accident, > 40–45: degenerative tear: in ~1 in 5 painless people over 40. No sewing (no blood supply). Trials: arthroscopy = no better than exercise/sham; more arthrosis later. Traumatic tear in the young: other world.",
     "options": [
      {
       "t": "'No. It's frayed, not torn off, as in many people of your age without pain. What helps is a strong thigh'",
       "ok": true,
       "why": "She'd imagined a rope that is just about to snap.",
       "ref": "Meniscal tear chapter, glance, manage, scenarios and pearls; frequency STANDARD"
      },
      {
       "t": "'Yes, the sooner the better'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would help her no more than exercises."
      },
      {
       "t": "'Yes, otherwise it'll go on tearing'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It doesn't. Movement does it good."
      },
      {
       "t": "'There's nothing there'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "There is, only nothing for the knife."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next room",
     "q": "Boy, 19: twisted his knee at football yesterday. It's been bent since then, and can't be stretched the last 30 degrees, not even by you. What do you do?",
     "sec": "scenarios",
     "teach": "TRUE LOCKING (bucket-handle): MRI quickly, arthroscopy within days (~1–2 weeks), REPAIR instead of cutting out. Don't force it straight. Crutches, ice. Within 2 h thick with blood: cruciate/fracture too. First X-ray.",
     "options": [
      {
       "t": "Locked: a piece is trapped in the joint. X-ray, MRI, and operation within days, sewing if possible",
       "ok": true,
       "why": "He keeps his shock absorber for the next sixty years.",
       "ref": "Meniscal tear chapter, glance, scenarios and pearls; timing STANDARD"
      },
      {
       "t": "Exercises for three months, as with her",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The trapped piece would tear and die."
      },
      {
       "t": "Pull it straight with force",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "So one tears what could've been sewn."
      },
      {
       "t": "Cut out the whole meniscus",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At forty he'd have the knee of an old man."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The dose of exercise",
     "q": "What exactly do you prescribe her?",
     "sec": "manage",
     "teach": "12 weeks, 3 × a week, 2–3 × 10–15: sit–stand from a chair, step up, bridge, calf raise, heel slides; + walking/cycling. Pain ≤ 3–4/10, calm by next day. Physio shows. Weaving: stool instead of floor, stand up every 30 min. Weight −5%.",
     "options": [
      {
       "t": "Twelve weeks, three times a week: stand up from a chair, steps, bridges, with a written plan, and a stool for weaving",
       "ok": true,
       "why": "In week six she climbs the steps to the temple.",
       "ref": "Meniscal tear chapter, glance, manage and scenarios; programme STANDARD"
      },
      {
       "t": "'Take it easy for three months'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The thigh would get even thinner."
      },
      {
       "t": "Knee bandage for good",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It holds the knee, and lets the muscle sleep."
      },
      {
       "t": "Squat 100 times daily",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Deep squatting presses exactly on the sore place."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pain",
     "q": "Against the pain until then?",
     "sec": "drugs",
     "teach": "Diclofenac GEL 3–4 × daily first; paracetamol 1 g up to 3–4 × when needed; ibuprofen 400 mg briefly (stomach, kidney, pressure). Cortisone injection: at most once in bad flares; not before an operation. No glucosamine, no opioid.",
     "options": [
      {
       "t": "Diclofenac gel on the knee, paracetamol on bad days, tablets such as ibuprofen only for a few days",
       "ok": true,
       "why": "The gel reaches the knee and spares the stomach.",
       "ref": "Meniscal tear chapter, drugs; doses and order STANDARD"
      },
      {
       "t": "Ibuprofen three times daily for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The stomach would bleed before the knee is well."
      },
      {
       "t": "Tramadol",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It makes her dizzy on the stairs."
      },
      {
       "t": "Cortisone into the knee every month",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It eats away what's left of the cartilage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When something else",
     "multi": true,
     "q": "When should she come earlier, and what do you agree on? Select all.",
     "sec": "scenarios",
     "teach": "Early: can't stretch, hot/red/fever, gives way, sudden twist, calf thick, night pain. After 12 weeks: better in ~2 of 3; if not: again hip, X-ray, injection; arthroscopy only with true mechanical locking. Later severe arthrosis: new joint.",
     "options": [
      {
       "t": "If the knee can't be stretched, or gets hot and red with fever: at once",
       "ok": true,
       "why": "The first is mechanics, the second is pus.",
       "ref": "Meniscal tear chapter, ddx and scenarios; warning signs STANDARD"
      },
      {
       "t": "Appointment after twelve weeks: measure pain, stairs, thigh girth",
       "ok": true,
       "why": "A treatment without a date is only advice.",
       "ref": "Meniscal tear chapter, manage and scenarios; review STANDARD"
      },
      {
       "t": "Cancel the operation date together with her, and explain why",
       "ok": true,
       "why": "The place is now free for the boy.",
       "ref": "Meniscal tear chapter, glance and pearls"
      },
      {
       "t": "A new MRI every three months",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It stays the same, even when she runs."
      },
      {
       "t": "Give up weaving",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's her work. A stool is enough."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Over 40, no accident, stretches fully: degenerative tear. Three months of exercise, not arthroscopy.</b></li><li>Young, twisted, can't be stretched: locked, operate within days and sew.</li><li>Catching isn't locking.</li><li>Gel, paracetamol, strong thighs.</li></ul>"
  });

  add({
   "id": "grandfathers-cough-at-table-4m",
   "chapter": "latent-tb-infection",
   "chapterTitle": "TB infection and TB preventive treatment (TPT)",
   "title": "Grandfather's cough at the table",
   "teaser": "Grandfather has TB, is being treated, and all are relieved. The boy of four plays under the table and is healthy. That's precisely why nobody has thought of him. In grown-ups the bacillus often sleeps for years. In small children it doesn't sleep long.",
   "specialty": "Child health / Infectious diseases",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Wake Nobody Up",
   "diagnosis": "TB contact needing preventive treatment (no active disease)",
   "patient": "Boy, 4 years, 15 kg",
   "setting": "Basic health unit",
   "vitals": {
    "Temp": "36.6 °C",
    "RR": "24",
    "Pulse": "98",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Under five, one in five infected children falls ill, often in the brain. Twelve weeks of tablets would've prevented it. But given to a child who's already ill, they breed resistance."
   },
   "objectives": [
    {
     "t": "Exclude the disease before preventing it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the regimen and count the tablets",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Think of everyone in the room",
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
   "intro": "<p><b>Lives and sleeps in one room with his grandfather, who has infectious lung TB.</b> The boy is <b>lively, eats well, no cough</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHO all sleeps, eats there: age, pregnant, HIV, ill?; grandfather's germ: rifampicin resistance?; boy: cough, fever, weight curve, plays less, nodes, headache/vomiting; earlier TB; liver, yellow; fits; drugs; BCG; hepatitis",
       "a": "<b>Grandfather: Xpert +, rifampicin sensitive. In the house: mother (pregnant, 20 weeks), uncle WITH a cough for three weeks, baby of 3 months. Boy: weight curve steady, no signs.</b>",
       "k": "key",
       "min": 1,
       "why": "The uncle is the next patient, not a contact.",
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
       "t": "Weigh and enter; temperature; nodes in the neck; lungs; liver; back; neck stiffness, awake; BCG scar",
       "a": "<b>15 kg, on his line; no nodes; lungs clear; lively.</b>",
       "k": "key",
       "min": 1,
       "why": "Weight that stands still is the earliest TB sign in children.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Four questions: cough, fever, not gaining weight, contact (+ less playful)",
       "tier": 1,
       "tat": 5,
       "a": "<b>Only: contact.</b>",
       "k": "key",
       "why": "No symptom = no active TB, even without an X-ray, in children under five.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, if reachable",
       "tier": 2,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Not having one is no reason to refuse protection.",
       "sec": "invest"
      },
      {
       "t": "Skin test (or blood test)",
       "tier": 3,
       "tat": 10,
       "a": "<b>Not needed for him.</b>",
       "k": "key",
       "why": "Under five and in HIV one treats without it. In others it helps if available.",
       "sec": "invest"
      },
      {
       "t": "Uncle: sputum Xpert today",
       "tier": 1,
       "tat": 10,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "That's why everyone is asked, not only the child.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Healthy, but",
     "q": "He's lively and coughs not at all. What does he need?",
     "sec": "glance",
     "teach": "WHO: household contact (all ages), HIV+, others → 1 exclude active TB, 2 PREVENT. < 5 y: highest risk (~20% within 2 years, meningitis, miliary). Preventive treatment lowers it by ~60% or more. BCG doesn't replace it.",
     "options": [
      {
       "t": "A preventive treatment, after active TB has been excluded. He belongs to those most at risk",
       "ok": true,
       "why": "He looks healthy. That's the best moment.",
       "ref": "Latent TB chapter, glance, presentation, invest; risk figures STANDARD"
      },
      {
       "t": "Nothing, he's healthy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In half a year perhaps in a coma with meningitis."
      },
      {
       "t": "He's had BCG, that's enough",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It softens the worst, but doesn't protect him enough."
      },
      {
       "t": "The full treatment with four drugs",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He isn't ill. He needs less."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How many tablets",
     "q": "15 kg. In the cupboard: dispersible tablets of isoniazid 50 mg + rifampicin 75 mg. How much, and for how long?",
     "sec": "populations",
     "teach": "3HR: daily × 3 months (84 doses): 4–7.9 kg 1, 8–11.9 kg 2, 12–15.9 kg 3, 16–24.9 kg 4 tablets. 15 kg: 3 = H 150 (10 mg/kg) + R 225 (15 mg/kg). In water, empty stomach. Pyridoxine 12.5(–25) mg if malnourished/HIV. Urine turns orange. Adults: 3HP weekly × 12.",
     "options": [
      {
       "t": "Three tablets dissolved in water, every day for three months",
       "ok": true,
       "why": "150 mg and 225 mg: fits exactly for his weight.",
       "ref": "Latent TB chapter, glance, drugs and populations (3HR dispersible); weight bands STANDARD"
      },
      {
       "t": "One tablet daily",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A third of the dose protects a third of the way."
      },
      {
       "t": "Three tablets once a week",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "This one is for every day. Weekly is another drug."
      },
      {
       "t": "Three tablets for three weeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The sleepers would wake again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The uncle and the mother",
     "q": "The uncle coughs for three weeks, the mother is 20 weeks pregnant. The same tablets for both?",
     "sec": "pearls",
     "teach": "UNCLE: symptom = NO prevention: Xpert → full treatment (2HRZE/4HR). PREGNANT, well: isoniazid 300 mg/day × 6 (6H) + pyridoxine 25–50 mg: may be begun now or after birth, liver values; rifapentine not in pregnancy. HIV test for all.",
     "options": [
      {
       "t": "Uncle: test sputum, no preventive drug. Mother: isoniazid with vitamin B6, now or after the birth, after a talk",
       "ok": true,
       "why": "One tablet for a coughing man would breed a resistant germ.",
       "ref": "Latent TB chapter, ddx, populations, scenarios and pearls; doses STANDARD"
      },
      {
       "t": "Yes, all in the house the same",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The uncle has active TB, and two drugs aren't enough."
      },
      {
       "t": "Mother: nothing at all, she's pregnant",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "After birth TB strikes more often."
      },
      {
       "t": "Mother: weekly rifapentine",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It isn't yet recommended in pregnancy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another house",
     "q": "In the next village the father has TB that's RESISTANT to rifampicin. His children are healthy. What do they get?",
     "sec": "scenarios",
     "teach": "MDR/RR contact: LEVOFLOXACIN 6 months (WHO 2024), child 15–20 mg/kg/day; ask resistance to quinolones; tendon, joints, sleep. NOT isoniazid/rifampicin. Active excluded even more strictly; seen for 2 years.",
     "options": [
      {
       "t": "Levofloxacin for six months, after active TB has been excluded, with the TB programme",
       "ok": true,
       "why": "The key must fit the father's lock.",
       "ref": "Latent TB chapter, glance, drugs and scenarios; child dose and follow-up STANDARD"
      },
      {
       "t": "The same three tablets",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "His father's germ laughs at rifampicin."
      },
      {
       "t": "Nothing, there's nothing for that",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "There is: the WHO recommends one since 2024."
      },
      {
       "t": "The father's drugs in a smaller dose",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Months of poison for healthy children."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three months",
     "multi": true,
     "q": "How do you make sure that it works? Select all.",
     "sec": "manage",
     "teach": "Seen monthly: WEIGHT → adjust dose; liver: vomiting, yellow, dark urine, belly pain: STOP, come at once. Fever/cough/no weight gain: exclude TB again. Calendar, health worker, missed doses. Baby 3 months: also prevention (6H 10 mg/kg or 3HR), breastfeeding goes on. Window open. Register.",
     "options": [
      {
       "t": "Weigh him monthly, and adjust the number of tablets",
       "ok": true,
       "why": "At 16 kilos he needs four.",
       "ref": "Latent TB chapter, manage (adherence, monitoring); weight adjustment STANDARD"
      },
      {
       "t": "Stop and come at once if he vomits, has belly pain, yellow eyes or dark urine",
       "ok": true,
       "why": "Rare in children, but one must know it.",
       "ref": "Latent TB chapter, manage and pearls; liver warning signs STANDARD"
      },
      {
       "t": "Also examine the baby of three months, and protect it",
       "ok": true,
       "why": "The smallest falls ill fastest.",
       "ref": "Latent TB chapter, glance and populations; infant regimen STANDARD"
      },
      {
       "t": "Separate the baby from its mother",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's healthy, and her milk is the best thing it has."
      },
      {
       "t": "Stop when grandfather no longer coughs",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His cough doesn't show what's sleeping in the boy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>TB in the house: ask everyone. Ill = test. Well = prevent. Under five first.</b></li><li>15 kg: 3 dispersible HR tablets daily for 3 months.</li><li>Never prevention with a cough, fever or weight loss.</li><li>Resistant to rifampicin: levofloxacin for 6 months.</li></ul>"
  });

  add({
   "id": "since-the-gallbladder-went-45f",
   "chapter": "bile-acid-diarrhoea",
   "chapterTitle": "Bile acid diarrhoea",
   "title": "Since the gallbladder went",
   "teaser": "She knows every toilet between Thimphu and Paro. Six times a day, also at three at night, for three years. 'Irritable bowel, stress.' But a nervous bowel sleeps at night. And nobody has asked when it began: four weeks after her gallbladder operation.",
   "specialty": "Gastroenterology",
   "hue": 62,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Bowel That Doesn't Sleep",
   "diagnosis": "Bile acid diarrhoea after gallbladder removal",
   "patient": "Woman, 45 years, 63 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "118/74",
    "Pulse": "76",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "A spoon of powder could give her back her life. Though the same sentence, 'it's only bile', must never be said to somebody with blood, loss of weight or anaemia."
   },
   "objectives": [
    {
     "t": "Ask when it began",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude the dangerous causes in few steps",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Dose a powder that binds everything, even her other tablets",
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
   "intro": "<p><b>Five to seven watery stools a day, urgent, sometimes too late for the toilet.</b> <b>Also at night.</b> Weight <b>steady</b>, no blood.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, after WHAT; night, urgency, accidents; watery, greasy, blood; weight; food: fat, milk, sorbitol, coffee; operations (gall bladder, bowel), radiation; metformin, PPI, SSRI, laxatives; antibiotics; family: cancer, coeliac, IBD; travel; thyroid; how she lives with it",
       "a": "<b>Began four weeks after the operation; worse after fatty food; takes levothyroxine 75 µg; no cancer in the family; no longer goes to weddings.</b>",
       "k": "key",
       "min": 1,
       "why": "NIGHT stools and accidents don't fit an irritable bowel.",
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
       "t": "Weight, fluid, belly, scar, thyroid, skin; rectum: lump, blood, muscle strength",
       "a": "<b>Well, belly soft, rectum empty and normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A finger finds the low cancer that bile gets blamed for.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, CRP, coeliac test, TSH",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 13.1; 2; negative; 2.4.</b>",
       "k": "key",
       "why": "Anaemia would've changed everything.",
       "sec": "invest"
      },
      {
       "t": "Calprotectin, blood test of the stool (FIT), Giardia",
       "tier": 1,
       "tat": 10,
       "a": "<b>Low; negative; negative.</b>",
       "k": "key",
       "why": "No inflammation, no hidden blood, no parasite.",
       "sec": "invest"
      },
      {
       "t": "SeHCAT or C4 (only in large centres)",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not obtainable here.</b>",
       "k": "key",
       "why": "Under 15% remains: proven. Without a test one treats on trial.",
       "sec": "invest"
      },
      {
       "t": "Colonoscopy with samples",
       "tier": 2,
       "tat": 60,
       "a": "<b>Needed for: alarm signs, age for screening, or if the powder doesn't help.</b>",
       "k": "key",
       "why": "Lymphocytic colitis only shows in the sample.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What doesn't fit",
     "q": "'Irritable bowel' it says for three years. What speaks against it?",
     "sec": "pearls",
     "teach": "IBS: pain + changes, sleeps at night. NIGHT stools, accidents, watery, onset after gall bladder/bowel operation/radiation = BILE ACIDS. A quarter to a third of 'IBS with diarrhoea' have it! Also: microscopic colitis, coeliac, metformin.",
     "options": [
      {
       "t": "Watery stools at night, accidents, and the start four weeks after the operation",
       "ok": true,
       "why": "A nervous bowel sleeps when she sleeps.",
       "ref": "Bile acid diarrhoea chapter, glance, presentation and pearls; frequency STANDARD"
      },
      {
       "t": "That she's under stress",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Who wouldn't be, with seven toilets a day."
      },
      {
       "t": "Her age",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "At 45 every one of these is possible."
      },
      {
       "t": "That weight is steady",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A steady weight fits both of them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What happens",
     "q": "How do you explain it to her?",
     "sec": "glance",
     "teach": "Gall bladder = store. Without it bile drips all day; too much gets into the large bowel → draws water and drives. Ileum resected/ill: isn't taken back. Common (5–10+% after the operation), often temporary, treatable. She did nothing wrong.",
     "options": [
      {
       "t": "'Your bile used to be stored. Now it drips all day, and irritates the large bowel, which pours out water. There's something that binds it'",
       "ok": true,
       "why": "'So it isn't my nerves?' She weeps with relief.",
       "ref": "Bile acid diarrhoea chapter, glance and populations; mechanism STANDARD"
      },
      {
       "t": "'The operation was done wrongly'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It wasn't. It happens after good ones as well."
      },
      {
       "t": "'You must live without fat for ever'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Less fat at one time is enough."
      },
      {
       "t": "'It's your nerves'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For three years this hasn't helped her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The powder",
     "q": "How do you start colestyramine?",
     "sec": "manage",
     "teach": "LOW: ½ sachet (2 g) – 4 g in the evening/before breakfast in water or juice; +4 g each week by effect, mostly 4–12 (max 24) g. Works in days. Constipated, bloated: less. Not tolerated: colesevelam 625 mg tablets. + loperamide 2 mg before travelling. Fat < 40 g/day.",
     "options": [
      {
       "t": "2 to 4 g once daily, stirred into a lot of water, and slowly more by effect",
       "ok": true,
       "why": "By Friday she's slept through the night.",
       "ref": "Bile acid diarrhoea chapter, glance, manage, drugs and pearls (start low); doses STANDARD"
      },
      {
       "t": "24 g on the first day",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Like cement: bloated, she'd throw it away."
      },
      {
       "t": "Dry powder on the tongue",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It swells, and can stick in the throat."
      },
      {
       "t": "Ciprofloxacin for two weeks",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "There's no germ that it could hit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other tablet",
     "q": "She takes levothyroxine at seven in the morning. What must she know?",
     "sec": "scenarios",
     "teach": "The powder binds OTHER drugs: levothyroxine, warfarin, digoxin, the pill, thiazide, iron: take 1 h before or 4–6 h AFTER powder. Her: levothyroxine 7 o'clock, powder in the evening. TSH in 6–8 weeks. Long use: vitamins A, D, E, K, triglycerides.",
     "options": [
      {
       "t": "Never together: thyroid tablet in the morning, powder in the evening, at least four hours apart. TSH after six to eight weeks",
       "ok": true,
       "why": "Otherwise the stool gets firm, and she tired and cold.",
       "ref": "Bile acid diarrhoea chapter, scenarios and pearls; recheck STANDARD"
      },
      {
       "t": "Both together, so she won't forget",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The powder would swallow the hormone."
      },
      {
       "t": "Stop levothyroxine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her thyroid can't manage alone."
      },
      {
       "t": "Double levothyroxine straight away",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "First the clock, then the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who doesn't fit",
     "multi": true,
     "q": "In whom would you NOT simply try the powder? Select all.",
     "sec": "populations",
     "teach": "ALARM: blood, anaemia, weight loss, > 50 new, family, lump: colonoscopy. > 100 cm ileum missing: fat stool: powder WORSENS (needs MCT/low fat, loperamide). Blocked bowel, itch + jaundice: other way. Not better in 2–4 weeks: look again.",
     "options": [
      {
       "t": "The man of 62 with new diarrhoea and Hb 9.4",
       "ok": true,
       "why": "He needs a camera, not a powder.",
       "ref": "Bile acid diarrhoea chapter, ddx; red flags STANDARD"
      },
      {
       "t": "The woman missing 150 cm of small bowel, with greasy stools",
       "ok": true,
       "why": "She has too little bile left. The powder takes the rest.",
       "ref": "Bile acid diarrhoea chapter, populations"
      },
      {
       "t": "Anyone in whom it hasn't helped after a few weeks: then the diagnosis must be opened again",
       "ok": true,
       "why": "A trial is only a trial if it may also fail.",
       "ref": "Bile acid diarrhoea chapter, glance (trial) and ddx; stop rule STANDARD"
      },
      {
       "t": "The young man with diarrhoea after 30 cm of small bowel taken out for Crohn's, no inflammation now",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It was made precisely for him."
      },
      {
       "t": "The woman with night diarrhoea after her gallbladder operation",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That's exactly our own patient."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Watery, urgent, also at night, after gallbladder or bowel operation: bile acids, not nerves.</b></li><li>Exclude first: blood, anaemia, weight loss, coeliac, inflammation.</li><li>Colestyramine, start low with 2–4 g, four hours away from other drugs.</li><li>Over 100 cm of ileum missing: it gets worse with it.</li></ul>"
  });

  add({
   "id": "he-only-went-to-sleep-22m",
   "chapter": "sudden-cardiac-death-young",
   "chapterTitle": "Sudden cardiac death in the young and family screening (SADS)",
   "title": "He only went to sleep",
   "teaser": "His brother was 25, healthy, and didn't wake up on Sunday. The post-mortem found nothing. In the village they say a spirit sat on his chest. The living brother has come 'just because mother wanted it'. He has a cold and a fever. Write an ECG now, while the fever's still there.",
   "specialty": "Heart medicine",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Living Brother",
   "diagnosis": "Brugada syndrome found after a brother's sudden death",
   "patient": "Man, 22 years, 64 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "38.7 °C",
    "Pulse": "92",
    "BP": "118/72",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A dead man with a normal heart has left a message for his relatives. It's in their ECGs. Whoever says 'fate' will lose the second son."
   },
   "objectives": [
    {
     "t": "Treat a sudden death as the family's illness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look at the right place on the ECG, at the right time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect him tonight, and then for ever",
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
   "intro": "<p><b>His brother died in his sleep nine days ago at 25.</b> He himself feels well except for a cold. <b>Two years ago his wife woke because he was gasping and couldn't be woken for a minute.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Brother: what doing, sleep, sport, noise; fever, drugs, alcohol; fainted before; post-mortem, samples kept?; family tree: sudden deaths, drownings, cot death, 'epilepsy', car accidents; himself: fainted, gasping at night, palpitations, with sport/alarm clock; drugs; others: children?",
       "a": "<b>Brother asleep after a large meal, had a fever; uncle dead in his sleep at 38; himself: gasping at night two years ago, 'nightmare'.</b>",
       "k": "key",
       "min": 1,
       "why": "Asleep, fever, men: a pattern. Swimming or fright would be another.",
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
       "t": "Heart lying/standing, murmur; pressure; nerves; signs of Marfan; fever: cause",
       "a": "<b>Everything normal, throat red.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal examination calms wrongly here.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, also with V1/V2 one and two spaces HIGHER, now, with fever",
       "tier": 1,
       "tat": 10,
       "a": "<b>V1–V2: ST rises 3 mm like a shark's fin and falls into a negative T. QTc 405.</b>",
       "k": "key",
       "why": "Type 1. Fever brings it out. Tomorrow without a fever it might be normal.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, troponin",
       "tier": 1,
       "tat": 10,
       "a": "<b>4.3; 0.9; normal.</b>",
       "k": "key",
       "why": "Looks like a heart attack in front, but he has no pain and normal troponin.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound (then MRI)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Muscle disease excluded: it's the current.",
       "sec": "invest"
      },
      {
       "t": "Brother: samples for a gene test",
       "tier": 2,
       "tat": 10,
       "a": "<b>Spleen and blood were kept.</b>",
       "k": "key",
       "why": "Molecular autopsy. Without a sample the answer's lost.",
       "sec": "invest"
      },
      {
       "t": "Exercise ECG, 24-h ECG for relatives",
       "tier": 2,
       "tat": 40,
       "a": "<b>In planning.</b>",
       "k": "key",
       "why": "Finds the forms that only show under stress.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First thought",
     "q": "Dead at 25 in his sleep, post-mortem 'normal'. What does it mean for the family?",
     "sec": "glance",
     "teach": "SADS: heart looks healthy, CURRENT ill: Brugada, long QT, CPVT. ~Up to half of families: a cause found. ALL first-degree relatives: history, ECG (high leads), echo, exercise. Sample/DNA. Under 40, seizure-like, drowning, car: think of it too.",
     "options": [
      {
       "t": "The heart's current may have been ill, and it can be inherited: parents, brothers, sisters and children all need an ECG",
       "ok": true,
       "why": "The dead one can still save four.",
       "ref": "Sudden death chapter, glance, invest, scenarios and pearls; yield STANDARD"
      },
      {
       "t": "Nothing found: fate, one can do nothing",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Nothing found is precisely the finding."
      },
      {
       "t": "Heart attack from bad fats",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 25, with clean vessels, that isn't it."
      },
      {
       "t": "Only relatives with complaints need checking",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His brother had none either."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "V1–V2 like a shark's fin, fever 38.7, gasping at night before. What happens tonight?",
     "sec": "manage",
     "teach": "MONITOR, defibrillator beside. FEVER DOWN: paracetamol 1 g × 4 (64 kg), cool. Electrolytes. STORM: isoprenaline drip, quinidine; NO amiodarone/beta-blocker/lidocaine-class. Look for infection. Cardiologist.",
     "options": [
      {
       "t": "Admit him to a monitored bed, bring the fever down with paracetamol 1 g, and ring the cardiologist",
       "ok": true,
       "why": "For him a fever is a trigger, not a trifle.",
       "ref": "Sudden death chapter, manage; Brugada care STANDARD"
      },
      {
       "t": "Home, appointment in three weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He must first survive this night of fever."
      },
      {
       "t": "Thrombolysis because of the raised ST",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It isn't a closed vessel. He could bleed."
      },
      {
       "t": "Flecainide against rhythm trouble",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It brings on precisely the deadly rhythm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For ever",
     "q": "The type 1 ECG is still there after the fever has gone, and he probably had an arrhythmia at night. What protects him?",
     "sec": "drugs",
     "teach": "ICD: after arrest or fainting by arrhythmia + spontaneous type 1. Quinidine: storm/ICD impossible. LIST brugadadrugs.org: NOT: flecainide, propafenone, tricyclics, lithium, bupivacaine/propofol long, cocaine. Not much alcohol, no large meal late, treat every FEVER. Beta-blocker: doesn't help here (helps LQT, CPVT).",
     "options": [
      {
       "t": "An implanted defibrillator, and a list of drugs he must never take. Treat every fever at once",
       "ok": true,
       "why": "No tablet replaces the small guard in his chest.",
       "ref": "Sudden death chapter, drugs (ICD, by diagnosis); Brugada indications STANDARD"
      },
      {
       "t": "Beta-blocker, as in all inherited rhythm diseases",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It helps long QT, not him."
      },
      {
       "t": "Sleep sitting up",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The rhythm doesn't ask about position."
      },
      {
       "t": "A ritual alone against the spirit",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Do it with pleasure, only not instead."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cousin",
     "q": "A cousin of 15 fainted when the alarm clock rang. QTc 495 ms. The same disease?",
     "sec": "scenarios",
     "teach": "LONG QT 2: alarm, telephone, fright; T notched. LQT1: SWIMMING, sport. LQT3: sleep. Treatment: beta-blocker nadolol/propranolol EVERY day, potassium ≥ 4, no QT drugs (macrolides, ondansetron, antimalarials…), quiet telephone. CPVT: exertion, ECG normal at rest. QT list at crediblemeds.",
     "options": [
      {
       "t": "No: long QT. A beta-blocker every day, no drugs that lengthen QT, no shrill alarm clock, and check her family",
       "ok": true,
       "why": "Same fear, different current, different protection.",
       "ref": "Sudden death chapter, drugs, scenarios; subtype detail STANDARD"
      },
      {
       "t": "Fainted from fright, that's normal at 15",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "495 isn't fright, it's a warning."
      },
      {
       "t": "Epilepsy tablets",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "They'd hide it until the next alarm clock."
      },
      {
       "t": "Flecainide, as a heart drug",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Without knowing the type that's playing with fire."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "multi": true,
     "q": "What do you do for the family in the next weeks? Select all.",
     "sec": "manage",
     "teach": "All 1st degree: ECG incl. high leads (+ in fever), echo; children repeatedly up to adulthood. Everyone learns CPR; AED nearest. Gene test starts with the DEAD/affected one. Card. Mother: grief: explain it's no one's fault; ask about sleep, thoughts of dying. Respect rituals.",
     "options": [
      {
       "t": "ECG for parents, siblings and children, repeated in the children as they grow",
       "ok": true,
       "why": "A normal ECG at six isn't valid for life.",
       "ref": "Sudden death chapter, glance, invest, populations and pearls"
      },
      {
       "t": "Teach his wife and the family resuscitation",
       "ok": true,
       "why": "At night she's the only ambulance.",
       "ref": "Sudden death chapter, glance (CPR + AED)"
      },
      {
       "t": "Sit with the mother: nobody's to blame, and her insistence has saved the second son",
       "ok": true,
       "why": "That's the sentence she'll live on.",
       "ref": "Sudden death chapter, manage (family); bereavement care STANDARD"
      },
      {
       "t": "Tell nobody, so that there's no fear",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Fear passes. The other thing doesn't."
      },
      {
       "t": "Defibrillators for all relatives as a precaution",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Only for those who've got a reason."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sudden death under 40 with a normal post-mortem: every close relative gets an ECG.</b></li><li>Asleep or fever: Brugada. Swimming: LQT1. Alarm clock: LQT2.</li><li>Brugada: bring fever down, forbidden drug list, implanted defibrillator.</li><li>Keep a sample for the gene test. Teach the family resuscitation.</li></ul>"
  });

  add({
   "id": "a-number-in-red-ink-57m",
   "chapter": "asymptomatic-hyperuricaemia",
   "chapterTitle": "Asymptomatic hyperuricaemia",
   "title": "A number in red ink",
   "teaser": "Health check: uric acid 8.9, in red ink. No pain, never any. The shop has already sold him allopurinol 300 mg, 'for prevention'. One of the most dangerous rashes in medicine begins just like that: with a tablet nobody needed.",
   "specialty": "General medicine",
   "hue": 6,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not Every Red Number",
   "diagnosis": "High uric acid without gout",
   "patient": "Man, 57 years, 84 kg",
   "setting": "Basic health unit",
   "vitals": {
    "BP": "152/94",
    "Pulse": "78",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The tablet can peel off his skin. The number, on the other hand, points to something nobody has marked in red: his pressure, his waist, his evenings."
   },
   "objectives": [
    {
     "t": "Not treat a number without a disease",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find out what raises it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Use the finding for his heart",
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
   "intro": "<p><b>Feels healthy.</b> <b>Never a swollen joint, never a kidney stone.</b> Takes <b>hydrochlorothiazide for blood pressure</b>, drinks <b>ara every evening</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ever a joint at night: big toe, red, swollen within hours?; stones; lumps on ear, elbow; family; drugs: thiazide, furosemide, low-dose aspirin, pyrazinamide, ciclosporin; alcohol: what, how much; meat, sweet drinks; kidney; cancer/chemo; psoriasis; lead; has he already SWALLOWED any?; rash, fever",
       "a": "<b>Never; since the pressure tablet no other new thing; ara daily, three glasses; swallowed none yet.</b>",
       "k": "key",
       "min": 1,
       "why": "'None yet': you're in time.",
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
       "t": "Joints, ears, elbows; pressure repeated; waist, BMI; heart; legs; liver signs",
       "a": "<b>No lumps; 150/92; waist 106 cm, BMI 30.</b>",
       "k": "key",
       "min": 1,
       "why": "Those are the numbers that deserve red ink.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Uric acid again, fasting",
       "tier": 2,
       "tat": 10,
       "a": "<b>8.7 mg/dL.</b>",
       "k": "key",
       "why": "From 6.8 up crystals can form. Can, not must.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, urine protein",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.1 (eGFR 77); none.</b>",
       "k": "key",
       "why": "Kidney trouble raises it, and would raise the risk of allopurinol.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, fats, liver values",
       "tier": 1,
       "tat": 10,
       "a": "<b>6.0%; LDL 148, triglycerides 260; GGT 92.</b>",
       "k": "key",
       "why": "This is where his real danger is.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of kidneys, ONLY with pain or blood",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "No stone, no complaint, no reason.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablet",
     "q": "He's holding the box of allopurinol. What do you say?",
     "sec": "glance",
     "teach": "No gout, no stones = NO tablet (ACR, EULAR, KDIGO; Japan ≥ 8 with illnesses, ≥ 9 without: different). ~4 in 5 at 8–9 never/not within years get gout; no proof for heart or kidney. Risk: DRESS/SJS-TEN, esp. in the first 8 weeks, HLA-B*58:01 (more common in East/Southeast Asia), kidney disease, high starting dose.",
     "options": [
      {
       "t": "'Don't take it. You've no gout. It would bring you no benefit, and in rare cases a life-threatening rash'",
       "ok": true,
       "why": "He puts the box on your table and leaves it there.",
       "ref": "Asymptomatic hyperuricaemia chapter, glance, manage and pearls; reaction details STANDARD"
      },
      {
       "t": "'Take it, prevention is better'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It's prevention against something he hasn't got."
      },
      {
       "t": "'Half the tablet, then it's harmless'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A smaller risk for no benefit is still a bad bargain."
      },
      {
       "t": "'Take it only when a joint hurts'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "In an attack it's the wrong drug to snatch at."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who drives it up",
     "q": "What pushes his uric acid up?",
     "sec": "ddx",
     "teach": "THIAZIDE, ALCOHOL (beer, ara), sweet drinks, waist, much red meat/offal, kidney. Change: LOSARTAN 50 mg (lowers uric acid, pressure) or amlodipine 5 mg; potassium/creatinine after 2 weeks. Low-dose aspirin after a heart attack: STAYS. Milk, coffee: help a bit.",
     "options": [
      {
       "t": "The water tablet for his pressure, ara and his weight. Change the tablet to losartan or amlodipine",
       "ok": true,
       "why": "One prescription less, one number better.",
       "ref": "Asymptomatic hyperuricaemia chapter, glance, manage, scenarios and pearls; doses STANDARD"
      },
      {
       "t": "Tomatoes and lentils",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "They play hardly any part."
      },
      {
       "t": "His bones",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Uric acid doesn't come from bones."
      },
      {
       "t": "It's inherited, nothing can be done",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A part of it. The rest is on his table."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The real red numbers",
     "q": "What deserves the red ink?",
     "sec": "pearls",
     "teach": "Pressure 150/92, HbA1c 6.0 (prediabetes), LDL 148, triglycerides 260, waist 106, 3 glasses a day: WHO risk chart → pressure < 130–140/80–90, statin by risk, −5–7% (84 kg → 4–6 kg), walk 150 min, < 5 g salt. Alcohol: AUDIT, cut down stepwise (withdrawal?).",
     "options": [
      {
       "t": "Pressure, sugar, fats, waist and alcohol: calculate his heart risk, and begin with that",
       "ok": true,
       "why": "The uric acid has only knocked at the door.",
       "ref": "Asymptomatic hyperuricaemia chapter, glance and pearls (CV risk); targets STANDARD"
      },
      {
       "t": "Only the uric acid again every month",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It'd be watching the wrong number."
      },
      {
       "t": "His pressure is 'normal for his age'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "At 150/92 it isn't normal at any age."
      },
      {
       "t": "A strict diet without any meat and fish",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It lowers it by about one, and nobody keeps it up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who does need it",
     "q": "Four people with high uric acid. Who really needs treatment?",
     "sec": "scenarios",
     "teach": "YES: gout ≥ 2 attacks/yr, tophi, joint damage; urate stones; before chemo with tumour lysis. Allopurinol 100 mg (kidney: 50) → + 100 every 2–4 weeks to < 6; HLA-B*58:01 test if obtainable; colchicine 0.5 mg as cover. Pregnant + high: think PRE-ECLAMPSIA, not gout.",
     "options": [
      {
       "t": "The man with uric acid 11 and his third urate stone",
       "ok": true,
       "why": "For him it's a disease, not a number.",
       "ref": "Asymptomatic hyperuricaemia chapter, drugs, populations and scenarios; start low STANDARD"
      },
      {
       "t": "The woman with 9.5, weak kidneys, never gout",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Follow her up, but no tablet for the number."
      },
      {
       "t": "The pregnant woman of 34 weeks with 7.9 and headache",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Measure her pressure NOW: this is pre-eclampsia."
      },
      {
       "t": "The healthy man with 7.4",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That's many men on this earth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it does begin",
     "multi": true,
     "q": "What do you give him to take along? Select all.",
     "sec": "manage",
     "teach": "GOUT: big toe/ankle/knee, at night, red, hot: come within 24 h: ibuprofen/colchicine/prednisolone; FEVER + hot joint = puncture (pus). No allopurinol from shop/neighbour. Rash + fever + mouth sores on any new drug: STOP, hospital. Pressure in 4 weeks, uric acid once a year at most.",
     "options": [
      {
       "t": "A joint that turns red, hot and very painful overnight: come within a day",
       "ok": true,
       "why": "Then the number has become a disease, and there's treatment.",
       "ref": "Asymptomatic hyperuricaemia chapter, ddx (gout); flare advice STANDARD"
      },
      {
       "t": "Pressure again in four weeks with the new tablet, with potassium and creatinine",
       "ok": true,
       "why": "This is the appointment that prolongs his life.",
       "ref": "Asymptomatic hyperuricaemia chapter, scenarios; follow-up STANDARD"
      },
      {
       "t": "Rash with fever or a sore mouth on any new tablet: stop it at once and come",
       "ok": true,
       "why": "He might still swallow it one day somewhere else.",
       "ref": "Asymptomatic hyperuricaemia chapter, pearls (SJS/DRESS); instruction STANDARD"
      },
      {
       "t": "Keep the box for the first attack",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Started in an attack without cover it can prolong it."
      },
      {
       "t": "Uric acid test every month",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Each red number would sell him the next box."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>High uric acid without gout or stones: no allopurinol.</b></li><li>It can cause a deadly rash. Benefit: none shown.</li><li>Look for thiazide, alcohol, sweet drinks, weight.</li><li>Use it to check pressure, sugar, fats. Pregnant: think of pre-eclampsia.</li></ul>"
  });
})();
