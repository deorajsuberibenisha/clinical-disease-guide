/* Clinical Quest cases, set 525 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: common Bhutan diseases: when the first label is wrong.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "always-exactly-one-hundred-fifty-58m",
   "chapter": "atrial-flutter",
   "chapterTitle": "Atrial flutter",
   "title": "Always exactly 150",
   "teaser": "His pulse is 150. After an hour's rest: 150. After two litres of fluid: 150. A frightened heart changes from minute to minute. This one runs like a machine.",
   "specialty": "Cardiology / Emergency",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Pulse Like a Machine",
   "diagnosis": "Atrial flutter with 2:1 conduction",
   "patient": "Man, 58 years, 80 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Pulse": "150",
    "BP": "126/80",
    "SpO2": "96%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Whoever believes 'sinus' misses the clot that may form, and the drug that could drive the pulse to 300."
   },
   "objectives": [
    {
     "t": "Doubt a fixed 150",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Uncover the hidden waves safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the stroke, before and after the shock",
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
   "intro": "<p>For four days his <b>heart has been racing, and he is breathless on the stairs</b>. The ECG says: <b>'sinus tachycardia'</b>. The computer wrote that.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when EXACTLY; beginning sudden?; breath, chest pain, fainting; stroke before, pressure, sugar, heart failure; alcohol, thyroid, lung, sleep pauses; heart operation as a child; drugs (flecainide!); bleeding",
       "a": "<b>Four days, sudden; high pressure for ten years; festival with much ara before; no stroke, no operation.</b>",
       "k": "key",
       "min": 1,
       "why": "Four days: over 48 hours. This number decides about the shock.",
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
       "t": "Pulse for a full minute, at rest, sitting, after a walk; pressure; neck veins, lungs, legs; murmur, thyroid",
       "a": "<b>150, 150, 150; a little crackling at the bases; no murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "Sinus rhythm would have gone from 118 to 140 and back.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG with 12 leads, read by you: II, III, aVF, V1",
       "tier": 1,
       "tat": 5,
       "a": "<b>Narrow, regular, 150. In the lower leads the line never lies still: like a saw.</b>",
       "k": "key",
       "why": "One tooth hides in the QRS. Turn the ECG upside down: it is easier to see.",
       "sec": "invest"
      },
      {
       "t": "Vagal manoeuvre or adenosine, ECG running",
       "tier": 2,
       "tat": 10,
       "a": "<b>For four seconds the QRS stop: teeth at 300 a minute come to light.</b>",
       "k": "key",
       "why": "Adenosine does not heal here, it lifts the curtain.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, TSH, creatinine",
       "tier": 1,
       "tat": 15,
       "a": "<b>3.6; 0.72; 1.4; 1.0.</b>",
       "k": "key",
       "why": "A thyroid that runs wild must never be overlooked.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pump 45%, left atrium large.</b>",
       "k": "key",
       "why": "Days at 150 tire a heart. It mostly recovers.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The machine",
     "q": "Regular, narrow, and fixed at 150. What is it until proven otherwise?",
     "sec": "glance",
     "teach": "Atria 300, every SECOND beat goes through = 150. Also 100 (3:1), 75 (4:1). Sinus: changes with rest, fluid, fever; max ≈ 220 − age (58 years: 162).",
     "options": [
      {
       "t": "Atrial flutter: the atria run at 300, and every second beat comes through",
       "ok": true,
       "why": "A fixed 150 is its signature.",
       "ref": "Atrial flutter chapter, glance, Bhutan note and scenarios"
      },
      {
       "t": "Sinus tachycardia, as the computer says",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would not stay at 150 for hours."
      },
      {
       "t": "Fear",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Fear is never so exact for hours."
      },
      {
       "t": "Ventricular tachycardia",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The QRS would then be wide."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The curtain",
     "q": "You want to be sure. How do you make the waves visible, and what must you check first?",
     "sec": "invest",
     "teach": "Modified Valsalva, else adenosine 6 mg quickly IV (then 12), ECG RUNNING, defibrillator beside. NOT with wide irregular (WPW + AF), severe asthma, block. Warn: 'For ten seconds you'll feel dreadful.'",
     "options": [
      {
       "t": "Vagal manoeuvre, then adenosine 6 mg quickly with the ECG running, defibrillator ready, and not with severe asthma",
       "ok": true,
       "why": "The paper strip is the result, not the pulse afterwards.",
       "ref": "Atrial flutter chapter, invest, scenarios and pearls; dose and cautions STANDARD"
      },
      {
       "t": "Adenosine without the ECG running",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then you see nothing, and he has suffered for nothing."
      },
      {
       "t": "Press both neck arteries at once",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It can stop the blood to the brain."
      },
      {
       "t": "Adenosine slowly over five minutes",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It falls apart in ten seconds: no effect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Shock today?",
     "q": "He is stable. 'Let's shock him quickly, then it's over.' It has lasted four days. What do you say?",
     "sec": "manage",
     "teach": "OVER 48 h/unknown: clot in the atrium possible. 3 weeks of thinner first, OR ultrasound through the gullet to exclude a clot. Unstable (pressure, chest pain, lung water): shock AT ONCE, synchronised 50–100 J.",
     "options": [
      {
       "t": "Not today: over 48 hours a clot may sit in the atrium. First three weeks of blood thinner, or look by ultrasound through the gullet",
       "ok": true,
       "why": "The shock starts the atrium, and flings the clot out.",
       "ref": "Atrial flutter chapter, manage; energy STANDARD"
      },
      {
       "t": "Yes, one can see that he is well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "So he was, until the stroke."
      },
      {
       "t": "Never shock flutter",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It responds very well to a small shock."
      },
      {
       "t": "Shock without a sedative",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He is awake, and there is time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "What do you give today, and which drug never on its own?",
     "sec": "pearls",
     "teach": "Rate: bisoprolol 2.5–5 mg or diltiazem (not if pump under 40%). Thinner: pressure = 1 point → apixaban 5 mg × 2. NEVER flecainide alone: atria slow to 220 → 1:1 → pulse 220–280.",
     "options": [
      {
       "t": "Bisoprolol to slow it, and apixaban against the stroke. Never flecainide alone: every beat could come through",
       "ok": true,
       "why": "A pulse of 150 would become 280.",
       "ref": "Atrial flutter chapter, glance, manage, drugs, scenarios and pearls; doses STANDARD"
      },
      {
       "t": "Flecainide alone",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It can drive the pulse to 280."
      },
      {
       "t": "Aspirin, in place of apixaban",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It hardly protects from this stroke."
      },
      {
       "t": "Two litres more of fluid",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "His lungs are already crackling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "Three weeks later the shock brings him back to 72. What now? Select all.",
     "sec": "manage",
     "teach": "Thinner ≥ 4 weeks after the shock WHATEVER the score (atrium still 'stunned'), then by CHA₂DS₂-VASc. Comes back often: ablation cures the typical form (abroad). AF later: Holter. Alcohol, pressure, sleep pauses.",
     "options": [
      {
       "t": "Blood thinner for at least four more weeks, then decide by his risk",
       "ok": true,
       "why": "The atrium beats again, but it is still stunned.",
       "ref": "Atrial flutter chapter, glance and manage"
      },
      {
       "t": "Refer for ablation if it returns: a small burn in the right atrium cures most typical ones",
       "ok": true,
       "why": "One of the few cures in rhythm medicine.",
       "ref": "Atrial flutter chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Ultrasound again in some weeks, treat pressure, little alcohol",
       "ok": true,
       "why": "The tired heart should have recovered by then.",
       "ref": "Atrial flutter chapter, presentation (tachycardia cardiomyopathy); follow-up STANDARD"
      },
      {
       "t": "Stop the thinner today, he is in rhythm",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Most strokes after a shock come in the first ten days."
      },
      {
       "t": "Never exercise again",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He should exercise, it helps his heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A pulse fixed at 150, narrow and regular: flutter until proven otherwise.</b></li><li>Adenosine with a running ECG lifts the curtain.</li><li>Over 48 hours: no shock without three weeks of thinner or a look through the gullet.</li><li>Never flecainide alone. Ablation can cure.</li></ul>"
  });

  add({
   "id": "the-second-break-31m",
   "chapter": "femoral-shaft-fracture",
   "chapterTitle": "Femoral shaft fractures (adults and children)",
   "title": "The break nobody saw",
   "teaser": "The thigh is broken, that can be seen from the door. The rod is ready, everyone is hurrying. On the edge of the X-ray, one centimetre before the picture ends, there is a fine line. Nobody has taken a picture of the hip.",
   "specialty": "Orthopaedics / Emergency",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Joint Above",
   "diagnosis": "Femoral shaft fracture with bleeding shock and a hidden femoral neck fracture",
   "patient": "Man, 31 years, 68 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "BP": "88/54",
    "Pulse": "134",
    "SpO2": "94%",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "More than a litre of blood can disappear in one thigh. And a hidden break of the neck can kill the head of his hip within hours."
   },
   "objectives": [
    {
     "t": "Life before the leg",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the whole bone, with both joints",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the right moment for the rod",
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
   "intro": "<p>His car fell down a slope two hours ago. <b>The right thigh is short, swollen and crooked.</b> He is <b>pale and restless</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Crash: how high, belted, trapped, others dead?; awake throughout; pain elsewhere; allergies, thinner, last meal; tetanus; since when cold foot",
       "a": "<b>Four metres deep, knees struck the dashboard; pain in the thigh 'and somewhere in the groin'; tetanus unknown.</b>",
       "k": "key",
       "min": 1,
       "why": "Knees at the dashboard: force runs through knee, shaft, NECK and hip socket.",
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
       "t": "Airway, chest, belly, pelvis, then the leg: wound?, pulses, feeling, toes; tension; knee; other leg; back",
       "a": "<b>Belly soft, pelvis firm; no wound; foot pulse weak before pulling, strong after; knee swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "A bone end through the skin, even one centimetre: antibiotic within the hour.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of belly and chest, X-ray of chest and pelvis",
       "tier": 1,
       "tat": 10,
       "a": "<b>No free blood, no air; pelvis whole.</b>",
       "k": "key",
       "why": "So the blood is in the thigh. But never assume it before looking.",
       "sec": "invest"
      },
      {
       "t": "Lactate, blood gas, Hb, clotting, blood group",
       "tier": 1,
       "tat": 10,
       "a": "<b>Lactate 6.2; Hb 8.4; INR 1.4; 34.9 °C.</b>",
       "k": "key",
       "why": "Cold, sour, clotting badly: the deadly triad begins.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the WHOLE thigh, with hip and knee",
       "tier": 1,
       "tat": 15,
       "a": "<b>Shaft broken in the middle; knee whole; hip: fine line in the neck.</b>",
       "k": "key",
       "why": "Joint above and joint below: always.",
       "sec": "invest"
      },
      {
       "t": "Thin CT slices of the femoral neck",
       "tier": 1,
       "tat": 20,
       "a": "<b>Neck broken, not shifted.</b>",
       "k": "key",
       "why": "A few in a hundred have both, and many are missed on the first day.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "88/54, pulse 134, thigh like a balloon. What do you do in the first ten minutes?",
     "sec": "manage",
     "teach": "Blood early (O neg/pos), tranexamic acid 1 g within 3 h, warm. Pull the leg straight + traction splint = less bleeding, less pain; pulse before/after. Block (fascia iliaca), then ketamine/morphine in small steps. NOT if pelvis/ankle/knee is broken (traction splint).",
     "options": [
      {
       "t": "Blood and tranexamic acid, pull the leg straight, a traction splint, keep him warm, and look for bleeding elsewhere",
       "ok": true,
       "why": "Straightening the leg is the best tourniquet for the thigh.",
       "ref": "Femoral shaft fracture chapter, glance, Bhutan note, manage and pearls; tranexamic acid STANDARD"
      },
      {
       "t": "X-rays from all sides first",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He would bleed on the X-ray table."
      },
      {
       "t": "Five litres of cold salt water",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It makes him cold and thin-blooded."
      },
      {
       "t": "Leave the leg crooked until the operation",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It bleeds and hurts more, and the foot goes cold."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The edge of the picture",
     "q": "The X-ray shows the broken shaft clearly. Is it enough?",
     "sec": "pearls",
     "teach": "WHOLE bone + hip + knee. High energy: thin CT slices of the neck, and look again DURING and AFTER the operation. Missed neck = head dies/does not heal. Also: knee ligaments, hip dislocated.",
     "options": [
      {
       "t": "No: I want to see hip and knee, and with this force thin CT slices of the femoral neck",
       "ok": true,
       "why": "The most dangerous break is the one that nobody has asked for.",
       "ref": "Femoral shaft fracture chapter, invest and pearls; intraoperative re-check STANDARD"
      },
      {
       "t": "Yes, the break is clear",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The second one was one centimetre next to the edge."
      },
      {
       "t": "Yes, if he has no pain in the hip",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The thigh is shouting louder than the groin."
      },
      {
       "t": "A picture of the other leg is enough",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not show this hip."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rod",
     "q": "Lactate 6.2, 34.9 °C, INR 1.4. The surgeon wants to put in the long rod now. What do you say?",
     "sec": "scenarios",
     "teach": "Unstable (lactate over 4, cold, clotting bad): DAMAGE CONTROL: external frame in 20–30 min, ICU, warm, blood. Lactate under ~2.5, warm: definite operation, usually within 24–48 h. Stable from the start: rod within 24 h.",
     "options": [
      {
       "t": "Today only a quick frame from outside, then warmth and blood. The rod when his lactate has fallen",
       "ok": true,
       "why": "A long operation now would be a second accident.",
       "ref": "Femoral shaft fracture chapter, glance, manage and scenarios; lactate threshold STANDARD"
      },
      {
       "t": "Yes, a rod within 24 hours is the rule",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It holds for stable people, he is not one."
      },
      {
       "t": "Plaster for three months",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would lie, get clots, and heal crooked."
      },
      {
       "t": "Amputate",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The foot is warm, the leg can be saved."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two breaks",
     "q": "He is stable the next morning. Shaft AND neck broken. Which one matters most?",
     "sec": "pearls",
     "teach": "NECK first and perfect (31 years: his own head must live!), then the shaft. Capsule, screws/plate; shaft: second implant. VTE: enoxaparin from ~24 h after bleeding has stopped. X-ray neck at 6, 12 weeks.",
     "options": [
      {
       "t": "The neck: it must be set perfectly and fixed first, or the head of his hip dies",
       "ok": true,
       "why": "The shaft forgives much, the neck nothing.",
       "ref": "Femoral shaft fracture chapter, pearls (avascular necrosis); order STANDARD"
      },
      {
       "t": "The shaft, it is bigger",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Size does not decide over the blood supply."
      },
      {
       "t": "Neither, bed rest heals both",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would never walk normally again."
      },
      {
       "t": "An artificial hip at once",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "At 31 one fights for his own."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other thighs",
     "multi": true,
     "q": "Three other broken thighs. What is right? Select all.",
     "sec": "populations",
     "teach": "Child not yet walking + broken femur: abuse until disproved: whole skeleton, protect. Under 6 months: Pavlik; to ~5: plaster trousers; 5–11: flexible nails. Woman on alendronate for years, thigh aches: X-ray BOTH femurs. Day 2 confused + low O₂ + dots: fat embolism.",
     "options": [
      {
       "t": "An infant who does not walk yet: think of abuse, and protect it",
       "ok": true,
       "why": "Whoever cannot walk cannot fall like that.",
       "ref": "Femoral shaft fracture chapter, glance, populations, scenarios and pearls"
      },
      {
       "t": "A woman on alendronate for eight years with a dull ache in the thigh: X-ray both sides",
       "ok": true,
       "why": "The bone cracks quietly before it breaks.",
       "ref": "Femoral shaft fracture chapter, populations"
      },
      {
       "t": "Confused on day two, SpO₂ 84%, red dots in the armpits: fat in the lungs and brain",
       "ok": true,
       "why": "Give oxygen, and support him until it passes.",
       "ref": "Femoral shaft fracture chapter, scenarios; dots STANDARD"
      },
      {
       "t": "A child of three gets the same rod as an adult",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would destroy the growth zones."
      },
      {
       "t": "Heparin in high dose against fat embolism",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not help, and he could bleed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Broken thigh: up to 1–1.5 litres of blood. Straighten, splint, transfuse.</b></li><li>Always see hip and knee: a hidden neck fracture kills the hip head.</li><li>Unstable: frame today, rod later.</li><li>Infant with a broken thigh: protect the child.</li></ul>"
  });

  add({
   "id": "her-trousers-do-not-close-61f",
   "chapter": "ovarian-cancer",
   "chapterTitle": "Ovarian cancer (epithelial)",
   "title": "Her trousers no longer close",
   "teaser": "'Irritable bowel,' say three doctors in five months. At 61, for the first time in her life. She eats like a bird, and her waist grows. The bowel is not irritable. It has no room.",
   "specialty": "Women's health / General practice",
   "hue": 314,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "New at Sixty",
   "diagnosis": "Ovarian cancer",
   "patient": "Woman, 61 years, 54 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "BP": "126/78",
    "Pulse": "92",
    "Temp": "36.8 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This cancer whispers. It says 'bloating' while it spreads over the whole belly."
   },
   "objectives": [
    {
     "t": "Not accept a first 'irritable bowel' at sixty",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Turn three numbers into a decision",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do nothing that spreads it",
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
   "intro": "<p><b>Bloated every day, full after four spoonfuls, always running to the toilet.</b> She has <b>lost weight, but her waist has grown</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "EVERY day or now and then; since when; full quickly, waist, weight; bladder; bleeding after the change; stool changed; family: breast, ovary, bowel; children, pill; breath; what has been tried",
       "a": "<b>Almost daily for five months; no blood; last period at 51; sister had breast cancer at 44; no children; sprays, probiotics, omeprazole: nothing.</b>",
       "k": "key",
       "min": 1,
       "why": "Over 12 times a month and new after 50: measure CA125.",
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
       "t": "Belly lying and on the side (fluid moves), lump, navel; lungs: dull below?; breasts, nodes; gentle vaginal and rectal examination; legs",
       "a": "<b>Flanks dull, moves on turning; firm lump on the left of the pelvis, hardly moves; right lung dull below.</b>",
       "k": "key",
       "min": 1,
       "why": "Fluid in the belly AND lung: it is far advanced, but not without hope.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CA125",
       "tier": 1,
       "tat": 15,
       "a": "<b>640 U/mL (under 35).</b>",
       "k": "key",
       "why": "Raised in endometriosis and TB, too. And normal in HALF of the early cancers.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the pelvis and belly",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lump 11 cm, walls and solid parts, on both sides, fluid: ultrasound score 3.</b>",
       "k": "key",
       "why": "Many chambers, solid, both sides, fluid, spread: each one counts.",
       "sec": "invest"
      },
      {
       "t": "CT chest to pelvis",
       "tier": 2,
       "tat": 30,
       "a": "<b>Spread over the peritoneum; fluid on the right lung; liver free.</b>",
       "k": "key",
       "why": "This is the map for the surgeon.",
       "sec": "invest"
      },
      {
       "t": "Belly fluid: cells, ADA, Xpert",
       "tier": 1,
       "tat": 20,
       "a": "<b>Cancer cells; ADA low; Xpert negative.</b>",
       "k": "key",
       "why": "TB of the belly also gives fluid and a high CA125. Never forget it here.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Irritable?",
     "q": "61 years, new bloating almost daily for five months. What do you say to 'irritable bowel'?",
     "sec": "pearls",
     "teach": "Irritable bowel hardly ever BEGINS after 50. Woman 50+ with daily bloating/quickly full/pelvic pain/bladder: CA125 + ultrasound. CA125 normal and it stays: ultrasound all the same.",
     "options": [
      {
       "t": "Irritable bowel hardly ever begins at 61. She needs CA125 and an ultrasound this week",
       "ok": true,
       "why": "Three doctors heard the word, none counted the years.",
       "ref": "Ovarian cancer chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "It fits, more fibre",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would lose five more months."
      },
      {
       "t": "It is her nerves",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Nerves do not make a waist grow while weight falls."
      },
      {
       "t": "First a course for worms",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It costs weeks, and does not explain the lump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The number",
     "q": "CA125 640, ultrasound score 3, after the menopause (score 3). What is her risk index?",
     "sec": "glance",
     "teach": "RMI = U × M × CA125. U: 0/1/3; M: 1 before, 3 after the menopause. 3 × 3 × 640 = 5,760. From 250 (some 200) → cancer team, not the next free surgeon.",
     "options": [
      {
       "t": "3 × 3 × 640 = 5,760. Far above 250: to the gynaecological cancer team",
       "ok": true,
       "why": "Three numbers, one direction.",
       "ref": "Ovarian cancer chapter, glance, invest and scenarios; formula STANDARD"
      },
      {
       "t": "3 + 3 + 640 = 646: wait",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "One multiplies, and even so it would be too high."
      },
      {
       "t": "640 alone is decisive",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "TB and endometriosis raise it too."
      },
      {
       "t": "The number is not needed if she looks well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most women look well at first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Do not do this",
     "q": "'Let's stick a needle into the lump, then we'll know.' What do you say?",
     "sec": "invest",
     "teach": "Cyst only in the ovary: a puncture can burst it and spread cells (stage 1 → worse). Already spread/fluid: fluid from the belly or biopsy of the peritoneum guided by imaging, decided by the team. No keyhole cutting-up.",
     "options": [
      {
       "t": "Not into the lump: it could spread. As there is fluid already, we examine that, and the team decides about the biopsy",
       "ok": true,
       "why": "Many a cure has been spilled through a needle hole.",
       "ref": "Ovarian cancer chapter, invest; puncture warning STANDARD"
      },
      {
       "t": "Yes, straight through the belly wall",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The needle track can carry cells."
      },
      {
       "t": "Drain the cyst and send her home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It comes back, and has been spread."
      },
      {
       "t": "Start chemotherapy without any tissue",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It could be TB of the belly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "What gives her the best chance?",
     "sec": "manage",
     "teach": "Goal of the operation: NO visible rest: the greatest influence on survival → experienced surgeon. Too spread/weak: 3 × carboplatin + paclitaxel, then operation, then 3 more. Drain lung/belly if breathless.",
     "options": [
      {
       "t": "An operation by an experienced team that leaves nothing visible behind, with carboplatin and paclitaxel before or after it",
       "ok": true,
       "why": "What is left behind decides more than anything else.",
       "ref": "Ovarian cancer chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Remove only the larger ovary",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The rest would go on growing."
      },
      {
       "t": "Morphine only, it has spread",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Many live for years, some are cured."
      },
      {
       "t": "Hormone tablets",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They play only a minor part here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Beyond her",
     "multi": true,
     "q": "Her sister had breast cancer at 44. What else is part of good care? Select all.",
     "sec": "manage",
     "teach": "BRCA test for EVERY woman with this cancer: olaparib/niraparib as maintenance + family. Calf/breath: clots are frequent → prophylaxis. Pain, bowel blocked, fluid: palliative care from the START. Woman under 40 with a solid lump: AFP, hCG, LDH: often curable, keep the womb.",
     "options": [
      {
       "t": "A BRCA test: it opens the way to olaparib, and warns her sister and nieces",
       "ok": true,
       "why": "One tube of blood, two uses.",
       "ref": "Ovarian cancer chapter, glance, manage and pearls"
      },
      {
       "t": "Palliative care from the beginning, for fluid, nausea and fear",
       "ok": true,
       "why": "It is not the end, it is a companion.",
       "ref": "Ovarian cancer chapter, manage; early start STANDARD"
      },
      {
       "t": "In a woman of 25 with a solid lump: AFP, hCG and LDH, and save her fertility",
       "ok": true,
       "why": "It is another cancer, and mostly curable.",
       "ref": "Ovarian cancer chapter, glance, invest, populations and scenarios"
      },
      {
       "t": "Do not tell the family anything",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The nieces have the right to prevention."
      },
      {
       "t": "CA125 for all healthy women every year",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It finds much false, and saves no lives."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>New daily bloating after 50: not irritable bowel, but CA125 and ultrasound.</b></li><li>Risk index = ultrasound × menopause × CA125. From 250: cancer team.</li><li>No needle into the lump. Think of belly TB.</li><li>BRCA test for every woman with this cancer.</li></ul>"
  });

  add({
   "id": "cured-by-stopping-the-hair-pills-36f",
   "chapter": "thyroid-function-tests",
   "chapterTitle": "Thyroid function tests: interpreting TSH, free T4 and free T3",
   "title": "The laboratory says Graves, the woman says no",
   "teaser": "TSH as good as zero, T4 high, even the antibody test positive. The laboratory shouts: thyroid storm ahead! But her pulse is 68, her hands are dry, and she has put on weight. Who is wrong: she, or the machine?",
   "specialty": "General practice / Hormones",
   "hue": 134,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treat Her, Not the Slip",
   "diagnosis": "False thyroid results from high-dose biotin",
   "patient": "Woman, 36 years, 63 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "Pulse": "68",
    "BP": "118/76",
    "Temp": "36.6 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In a moment a healthy woman will get a drug which can wipe out her white blood cells."
   },
   "objectives": [
    {
     "t": "Notice when paper and person do not match",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the vitamin that deceives machines",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Read TSH and T4 as a pair",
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
   "intro": "<p>She came <b>because of her hair falling out</b>. She feels <b>otherwise well</b>. On the desk lies the prescription for <b>carbimazole 30 mg</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weight, sweat, trembling, sleep, stool, heart, periods; pregnant?; ALL powders and tablets: hair, nails, 'beauty', multivitamin, MS treatment; amiodarone, lithium, heparin, steroid; recently ill; neck pain; family",
       "a": "<b>No complaint of too much thyroid; 'hair and nails forte', biotin 10,000 µg daily, for three months; no pregnancy; not ill.</b>",
       "k": "key",
       "min": 1,
       "why": "The body needs about 30 µg a day. She takes over 300 times as much.",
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
       "t": "Pulse, hands stretched out, skin, eyes, neck swallowing, reflexes, weight",
       "a": "<b>Everything calm, neck not enlarged, no trembling.</b>",
       "k": "key",
       "min": 1,
       "why": "A real T4 of this height would shake her.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the first result again",
       "tier": 1,
       "tat": 5,
       "a": "<b>TSH 0.02; free T4 high; T3 high; receptor antibody 'positive'.</b>",
       "k": "key",
       "why": "All wrong in the SAME direction: this points to the method.",
       "sec": "invest"
      },
      {
       "t": "Same tests, after 2–3 days without the tablets (very high doses: longer)",
       "tier": 1,
       "tat": 15,
       "a": "<b>TSH 1.9; free T4 normal; antibody negative.</b>",
       "k": "key",
       "why": "Healthy overnight, without a single drug.",
       "sec": "invest"
      },
      {
       "t": "TSH in a laboratory with another method",
       "tier": 2,
       "tat": 20,
       "a": "<b>Also normal, even on the first tube.</b>",
       "k": "key",
       "why": "Methods without biotin–streptavidin are not deceived.",
       "sec": "invest"
      },
      {
       "t": "Ferritin",
       "tier": 1,
       "tat": 10,
       "a": "<b>9 µg/L.</b>",
       "k": "key",
       "why": "This is why her hair falls out.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Paper or person",
     "q": "The values say severe over-activity, the woman is calm, pulse 68. What do you do?",
     "sec": "glance",
     "teach": "Paper ≠ person: do NOT treat. Ask: drugs/biotin, pregnancy, just ill, mix-up of the tube. Repeat, other method. Exception: real symptoms + fever/fast heart: treat at once.",
     "options": [
      {
       "t": "Do not treat yet: the paper does not match the person, so I look for the error first",
       "ok": true,
       "why": "It is always the person who is right, until proven otherwise.",
       "ref": "Thyroid tests chapter, glance, ddx and scenarios"
      },
      {
       "t": "Carbimazole today, the numbers are clear",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would hit a healthy thyroid."
      },
      {
       "t": "Radioactive iodine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would destroy a healthy thyroid for ever."
      },
      {
       "t": "Throw the result away and say nothing",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Perhaps something is behind it after all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The vitamin",
     "q": "How can a hair vitamin make a false thyroid disease?",
     "sec": "ddx",
     "teach": "Many tests use biotin as glue. Much of it in the blood: TSH reads falsely LOW, T4/T3 and antibodies falsely HIGH = 'perfect Graves'. Also false: TROPONIN too low (missed heart attack!), hCG, vitamin D, PTH. Stop 2+ days, repeat.",
     "options": [
      {
       "t": "Many machines use biotin as glue. If it swims in the blood, they measure TSH too low and T4 too high",
       "ok": true,
       "why": "Her thyroid knows nothing about it.",
       "ref": "Thyroid tests chapter, ddx and scenarios; other tests STANDARD"
      },
      {
       "t": "It excites the thyroid",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It does nothing at all to the thyroid."
      },
      {
       "t": "It is a poison",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "For the body it is harmless, only the test is fooled."
      },
      {
       "t": "It cannot, vitamins are harmless",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It nearly brought her carbimazole."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Heart attack?",
     "q": "A man with chest pain takes the same tablets. His troponin is 'normal'. What do you think of?",
     "sec": "ddx",
     "teach": "With some machines biotin makes troponin falsely LOW. ECG + story decide, other method, tell the laboratory. Ask EVERYONE: 'hair, skin, nail tablets?'",
     "options": [
      {
       "t": "It may be falsely low: rely on ECG and story, tell the laboratory, and measure with another method",
       "ok": true,
       "why": "The same glue, a much more dangerous error.",
       "ref": "Thyroid tests chapter, ddx; troponin effect STANDARD (FDA warning)"
      },
      {
       "t": "Normal is normal, send him home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could die at the bus stop."
      },
      {
       "t": "He should take more biotin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would make the error larger."
      },
      {
       "t": "Repeat it in a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "A heart attack does not wait."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pairs",
     "q": "Another person: tired, TSH 1.1 'normal', free T4 clearly LOW, headache, periods gone. What is it?",
     "sec": "pearls",
     "teach": "Low T4 must make TSH HIGH. Normal/low TSH + low T4 = PITUITARY (or severe illness). Cortisol 9 am FIRST, then thyroxine. Then follow T4, not TSH. MRI.",
     "options": [
      {
       "t": "The pituitary is not calling. First check cortisol, then give thyroxine",
       "ok": true,
       "why": "Whoever looks only at TSH says 'normal', and is wrong.",
       "ref": "Thyroid tests chapter, glance, manage and pearls"
      },
      {
       "t": "Normal, as TSH is normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "For so low a T4, it is much too low."
      },
      {
       "t": "Thyroxine at once",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Without cortisol it can bring on a crisis."
      },
      {
       "t": "Iodine tablets",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They do not wake the pituitary."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before you order",
     "multi": true,
     "q": "Which rules save you most wrong thyroid treatment? Select all.",
     "sec": "manage",
     "teach": "Very ill/ICU: TSH and T4 crazy: do not test without a reason, repeat ~6 weeks after. TSH 4–10, T4 normal: repeat in 6–12 weeks (many normalise), old people often normal. Change of dose: TSH after 6–8 weeks. Pregnancy: own limits.",
     "options": [
      {
       "t": "In severe illness test only if I suspect a thyroid disease, and repeat after recovery",
       "ok": true,
       "why": "A sick body turns the thyroid down by itself.",
       "ref": "Thyroid tests chapter, presentation, scenarios and pearls"
      },
      {
       "t": "TSH 6.5 with a normal T4: repeat in 6–12 weeks before treating anything",
       "ok": true,
       "why": "Many go back to normal by themselves.",
       "ref": "Thyroid tests chapter, manage and scenarios"
      },
      {
       "t": "After a change of dose wait 6–8 weeks for the next TSH",
       "ok": true,
       "why": "TSH is slow: earlier it deceives.",
       "ref": "Thyroid tests chapter, drugs"
      },
      {
       "t": "Test TSH every week",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It confuses doctors and patients."
      },
      {
       "t": "Give everyone who is tired some thyroxine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It brings racing hearts and thin bones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>If paper and person do not match, look for the error, do not treat.</b></li><li>Biotin: TSH falsely low, T4 falsely high, troponin perhaps falsely low.</li><li>Always read TSH with free T4. Both low: pituitary, cortisol first.</li><li>Severely ill: repeat after recovery.</li></ul>"
  });

  add({
   "id": "thirty-forbidden-foods-3f",
   "chapter": "food-allergy",
   "chapterTitle": "Food allergy (IgE-mediated and non-IgE)",
   "title": "Thirty forbidden foods",
   "teaser": "A blood test for 90 foods, 30 of them 'positive'. For eight months the three-year-old has eaten rice, potatoes and pears. Her itching is the same. But she has stopped growing.",
   "specialty": "Paediatrics / Allergy",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "History Before Test",
   "diagnosis": "Over-diagnosed food allergy with malnutrition; one true peanut allergy",
   "patient": "Girl, 3 years, 10.4 kg",
   "setting": "Regional hospital clinic",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "112",
    "BP": "88/54",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 128,
   "decay": {
    "grace": 128,
    "every": 5,
    "drop": 3,
    "why": "Twenty-nine bans make her ill, one could save her life. The test cannot tell them apart. The mother can."
   },
   "objectives": [
    {
     "t": "Understand what a positive test does NOT mean",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the one real allergy",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the food back safely",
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
   "intro": "<p>She has <b>had eczema since infancy</b>. She is <b>tired, her hair is thin, her legs bow</b>. Her mother <b>cooks three hours a day, and is afraid of every bite</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "For EACH food: ever eaten? What happened? How MANY minutes after? How much? Again next time?; wheals, lips, vomiting, breath, collapse; asthma; what treatment; what she ate happily BEFORE the test; family; growth curve",
       "a": "<b>Egg, milk, wheat, dal: eaten for two years without anything. Once peanut butter at a neighbour's: after five minutes wheals, swollen lips, vomiting, hoarse. Wheezes with colds.</b>",
       "k": "key",
       "min": 1,
       "why": "The whole diagnosis lies in this one paragraph.",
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
       "t": "Weight, height, arm circumference; skin, hair; legs, wrists, skull; lungs; mood",
       "a": "<b>Weight far below the lowest line; arm 11.9 cm; wrists thick, legs bowed; eczema dry, never properly creamed.</b>",
       "k": "key",
       "min": 1,
       "why": "Arm under 12.5 cm: malnourished. Thick wrists: rickets.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "The panel, read anew",
       "tier": 1,
       "tat": 10,
       "a": "<b>30 of 90 'positive', mostly weak; peanut strong.</b>",
       "k": "key",
       "why": "IgE means 'met', not 'ill'. With eczema almost everything lights up.",
       "sec": "invest"
      },
      {
       "t": "Specific test for peanut, if possible the component Ara h 2",
       "tier": 2,
       "tat": 20,
       "a": "<b>Clearly positive.</b>",
       "k": "key",
       "why": "Story + component: real allergy.",
       "sec": "invest"
      },
      {
       "t": "Hb, ferritin, vitamin D, calcium, phosphate, ALP",
       "tier": 1,
       "tat": 15,
       "a": "<b>8.9; 6; 14 nmol/L; low; low; very high.</b>",
       "k": "key",
       "why": "Lack of iron and rickets, brought on by a piece of paper.",
       "sec": "invest"
      },
      {
       "t": "Supervised eating test in hospital, where the story is unclear (here: cashew)",
       "tier": 3,
       "tat": 120,
       "a": "<b>Ate the full portion, nothing happened.</b>",
       "k": "key",
       "why": "The best test of all is the food itself, in a safe place.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Positive",
     "q": "30 foods 'positive'. She ate 25 of them happily for two years. What does this mean?",
     "sec": "scenarios",
     "teach": "IgE positive + eats it without anything = TOLERANT: keep eating! Positive ≠ allergic. Never order panels: test only what the story points to. IgG tests from the internet: worthless.",
     "options": [
      {
       "t": "That she is not allergic to these 25: whoever eats something without symptoms tolerates it",
       "ok": true,
       "why": "The best proof is a full plate.",
       "ref": "Food allergy chapter, glance, scenarios and pearls; IgG STANDARD"
      },
      {
       "t": "That all 30 are forbidden for life",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This sentence nearly starved her."
      },
      {
       "t": "That one should test another 90",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would only give 30 more fears."
      },
      {
       "t": "That the eczema comes from food",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Eight months without them did not change it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The one",
     "q": "How do you recognise the one real allergy among 30?",
     "sec": "glance",
     "teach": "Within MINUTES to 2 h, wheals/lips/vomiting/breath, again each time, small amount is enough. Hours–days later, only 'more itching': rarely allergy. Milk belly ache = often lactose.",
     "options": [
      {
       "t": "By the story: within minutes after peanut wheals, swollen lips, vomiting and hoarseness",
       "ok": true,
       "why": "It comes in minutes, not in days.",
       "ref": "Food allergy chapter, glance and presentation"
      },
      {
       "t": "By the highest number in the laboratory",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The number says how likely, not how bad."
      },
      {
       "t": "By what the child doesn't like",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then vegetables would be the most common allergy."
      },
      {
       "t": "By a hair test",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is a business, not a test."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Give it back",
     "q": "The mother trembles: 'What if she dies of an egg?' How do you give the food back?",
     "sec": "manage",
     "teach": "Eaten before without anything AND only briefly left out: at home, normal portions. Left out for MONTHS + strongly positive + eczema: tolerance can be lost: first bite in hospital, small steps, adrenaline ready. Keep it regular afterwards.",
     "options": [
      {
       "t": "Step by step: the first bites here with us, because she has avoided them for eight months. Then regularly at home",
       "ok": true,
       "why": "After a long pause even a tolerated food can surprise.",
       "ref": "Food allergy chapter, Bhutan note, invest and manage; loss of tolerance STANDARD"
      },
      {
       "t": "Everything at once today, at home",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "After eight months' pause this is a risk."
      },
      {
       "t": "Not until she is six",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then she will have missed her growth."
      },
      {
       "t": "Peanut first, to see",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This is the one that can kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Peanut in kindergarten",
     "q": "She has eaten a peanut by mistake: wheals, hoarse, coughing. What must the teacher do first? 10.4 kg.",
     "sec": "pearls",
     "teach": "ADRENALINE 0.01 mg/kg = 0.1 mg = 0.1 mL of 1 mg/mL into the outer thigh, at once; again after 5 min. Lie down, legs up (breathless: sit). Then ambulance. Antihistamine only later. Pen 0.15 mg is accepted for small children.",
     "options": [
      {
       "t": "Adrenaline 0.1 mg, that is 0.1 mL from the ampoule, into the outer thigh, lay her down, then call for help",
       "ok": true,
       "why": "Hoarse and coughing: every minute counts.",
       "ref": "Food allergy chapter, Bhutan note, manage and pearls; dose STANDARD"
      },
      {
       "t": "Cetirizine, and watch for half an hour",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It does not open a throat."
      },
      {
       "t": "1 mL of adrenaline",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: her heart could fail."
      },
      {
       "t": "Make her vomit",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The allergy is already in her blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "multi": true,
     "q": "What do you do for skin, bones, mother and the baby on the way? Select all.",
     "sec": "manage",
     "teach": "Eczema: cream 250 g/week + steroid ointment properly: heals the skin, not the diet. Vitamin D 2,000–3,000 IU/day × 3 months + calcium, iron 3 mg/kg = 31 mg. Food therapy, weekly weight. Baby: smooth peanut + egg from ~6 months, babies with eczema too. Test again every 1–2 years.",
     "options": [
      {
       "t": "Treat the eczema properly on the skin: much cream, and ointment in sufficient amounts",
       "ok": true,
       "why": "The skin was the beginning, not the plate.",
       "ref": "Food allergy chapter, scenarios; eczema care STANDARD"
      },
      {
       "t": "Iron, vitamin D and energy-rich food, and weigh her every week",
       "ok": true,
       "why": "She has eight months to catch up on.",
       "ref": "Food allergy chapter, pearls (malnutrition, dietitian); treatment STANDARD"
      },
      {
       "t": "Give the new baby smooth peanut and egg early, from about six months",
       "ok": true,
       "why": "Early eating protects, avoiding does not.",
       "ref": "Food allergy chapter, glance and populations"
      },
      {
       "t": "Avoid all nuts, egg and milk in the next pregnancy",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not prevent an allergy."
      },
      {
       "t": "A new panel every six months",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would begin all over again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A positive test without a story is not an allergy.</b></li><li>Real: within minutes, wheals, lips, vomiting, breath.</li><li>Never order panels. Whoever tolerates a food goes on eating it.</li><li>Peanut reaction with hoarseness: adrenaline 0.01 mg/kg into the thigh first.</li></ul>"
  });
})();
