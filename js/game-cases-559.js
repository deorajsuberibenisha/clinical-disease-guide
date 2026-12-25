/* Clinical Quest cases, set 559 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "after-the-chicken-skewers-27m",
   "chapter": "campylobacter-infection",
   "chapterTitle": "Campylobacter enteritis",
   "title": "First the belly, then the legs",
   "teaser": "The surgeon already has the consent form for the appendix. Three days ago, he ate chicken skewers at a stall. His belly hurts low on the right, his fever is 39.4 °C, and his stools are bloody. In two weeks he'll be back, and it won't be about his belly.",
   "specialty": "Infection and nerves",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Weeks Later",
   "diagnosis": "Campylobacter enterocolitis, later Guillain-Barré syndrome",
   "patient": "Man, 27 years, 60 kg",
   "setting": "Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "112",
    "BP": "108/64",
    "SpO2": "98%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "This germ imitates an appendix, laughs at ciprofloxacin, and in rare cases sets the immune system on the nerves two weeks later. Whoever warns the patient saves him the ventilator, or gets him there in time."
   },
   "objectives": [
    {
     "t": "Tell an inflamed bowel from an appendix",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the antibiotic, and for whom",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the weakness that climbs, and measure breathing",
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
   "intro": "<p><b>Fever and aching for a day, then diarrhoea 12 times a day, since yesterday with blood.</b> <b>Strong cramps low on the right.</b> Ciprofloxacin for two days, no effect. Ate grilled chicken three days before.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Order: fever first or pain first?; pain: wandered from the navel?; stool: how often, blood, slime; vomiting, appetite; food in the last week (chicken, raw milk), others ill; medicines; earlier attacks, weight; pregnant contacts, food job; drinks, urine",
       "a": "<b>Fever and aching first, then diarrhoea, then pain in waves; hungry in between; chicken 'pink at the bone'; two friends ill too; urine dark, twice today.</b>",
       "k": "key",
       "min": 1,
       "why": "In appendicitis the pain comes first, and hunger is gone.",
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
       "t": "Dry? tongue, skin fold, refill; belly: where, guarding, rebound, cough pain; bowel sounds; hernias, testicles; rectal: tender, blood; rash, joints; reflexes at knee and ankle (for later!)",
       "a": "<b>Dry tongue, refill 2 s; tender low on the right and along the left, soft, no guarding; lively bowel sounds; blood on the glove; reflexes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain in several places and a soft belly speak for the bowel. Note the reflexes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Stool culture on special plates, or PCR",
       "tier": 2,
       "tat": 4320,
       "a": "<b>Campylobacter jejuni, resistant to ciprofloxacin.</b>",
       "k": "key",
       "why": "Write 'Campylobacter?' on the form: it needs its own plates.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP",
       "tier": 1,
       "tat": 30,
       "a": "<b>White cells 13,400; CRP 96.</b>",
       "k": "key",
       "why": "High in both appendix and bowel infection. It doesn't decide.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the belly",
       "tier": 2,
       "tat": 30,
       "a": "<b>Appendix 5 mm, normal; last bowel loop thickened, many nodes.</b>",
       "k": "key",
       "why": "The scan saves him the operation.",
       "sec": "invest"
      },
      {
       "t": "Sodium, potassium, creatinine",
       "tier": 1,
       "tat": 60,
       "a": "<b>133; 3.3; 1.2 mg/dL.</b>",
       "k": "key",
       "why": "Twelve stools cost salt and potassium.",
       "sec": "invest"
      },
      {
       "t": "Stool for toxin of E. coli (STEC)",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Important before an antibiotic is given in bloody diarrhoea.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The knife",
     "q": "Fever first, then bloody diarrhoea, soft belly, appendix 5 mm on the scan. The surgeon asks, 'Shall we?'",
     "sec": "scenarios",
     "teach": "APPENDIX: pain first (navel, then right), no hunger, little diarrhoea, guarding, > 6 mm. BOWEL INFECTION: FEVER first, many stools, cramps in waves, soft belly, thick last loop. Campylobacter and Yersinia imitate it. Unsure: scan, examine again after 6 hours, not straight to theatre.",
     "options": [
      {
       "t": "'No operation. It's an infected bowel. We examine him again this evening'",
       "ok": true,
       "why": "The appendix is normal, and the story runs the wrong way round.",
       "ref": "Campylobacter chapter, scenarios, pearls (laparotomy for pseudoappendicitis), glance"
      },
      {
       "t": "'Yes, better one too many'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A scar and a risk for a healthy appendix."
      },
      {
       "t": "'Home, it's only food poisoning'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "39.4 °C, blood, dry: he needs more than that."
      },
      {
       "t": "'Colonoscopy tonight'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "In a bowel this inflamed it can make a hole."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The antibiotic",
     "q": "High fever, blood, 12 stools, ciprofloxacin useless. What now?",
     "sec": "drugs",
     "teach": "MOST need NO antibiotic, only fluid. YES if: high fever, blood, > 1 week, pregnant, weak defences, very old. AZITHROMYCIN 500 mg once daily for 3 DAYS (child 10 mg/kg). NOT ciprofloxacin: resistance is common. NO loperamide with blood and fever. FLUID: ORS; drip if he can't keep up.",
     "options": [
      {
       "t": "Azithromycin 500 mg once daily for three days, and plenty of ORS",
       "ok": true,
       "why": "Severe and bloody: here it's worth it.",
       "ref": "Campylobacter chapter, drugs, glance, qbank"
      },
      {
       "t": "Double the ciprofloxacin",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The germ is resistant. More of it doesn't help."
      },
      {
       "t": "Loperamide, so that he can sleep",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "With blood and fever it can swell the bowel dangerously."
      },
      {
       "t": "Azithromycin 5 g a day",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Ten times too much for heart and stomach."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sentence",
     "q": "Day four: he's well and wants to go. Which sentence must not be missing?",
     "sec": "pearls",
     "teach": "WARN: 1–8 weeks later: TINGLING or WEAKNESS in the legs, climbing, face droops, breathless = GUILLAIN-BARRÉ: come AT ONCE. About 1 in 1,000. KNEE swollen: reactive arthritis, about 1%. BELLY sensitive for months: common. COOK chicken through, separate board, wash hands.",
     "options": [
      {
       "t": "'If your legs get weak or tingle in the next weeks, come the same day'",
       "ok": true,
       "why": "One sentence, three days gained.",
       "ref": "Campylobacter chapter, pearls (not warning about GBS), glance, followup"
      },
      {
       "t": "'All over, you're now immune'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Not all over, and hardly immune."
      },
      {
       "t": "'Take azithromycin for another month, to be safe'",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It doesn't prevent the nerve illness."
      },
      {
       "t": "'Never eat chicken again'",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Cooked through, it's harmless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two weeks later",
     "q": "He's back, supported by two friends. Since yesterday his legs give way, now his hands too. No knee reflexes. He breathes out 1.1 litres (60 kg). What do you do?",
     "sec": "complications",
     "teach": "GUILLAIN-BARRÉ: weakness climbs, REFLEXES GONE, pain in the back. BREATHING (vital capacity) every 4–6 h: < 20 mL/kg = INTENSIVE CARE, tube planned at < 15. HERE 1,100 ÷ 60 = 18. SpO₂ falls LAST! IMMUNOGLOBULIN 0.4 g/kg daily for 5 days: 24 g; or plasma exchange. NO steroids. Pulse and pressure swing: monitor. STANDARD.",
     "options": [
      {
       "t": "Intensive care today, measure breathing every four hours, immunoglobulin 24 g daily for five days, monitor",
       "ok": true,
       "why": "18 mL/kg is under 20, although he can still talk.",
       "ref": "Campylobacter chapter, scenarios (weakness 2 weeks after: GBS, FVC); limits and dose STANDARD"
      },
      {
       "t": "SpO₂ is 97%, so he can stay on the ward",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It falls only when it's almost too late."
      },
      {
       "t": "High-dose steroids",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "In studies they didn't help in this illness."
      },
      {
       "t": "Potassium is surely low: give a drip and send him home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Low potassium can do it too, so measure it. But he doesn't go home."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The way ahead",
     "multi": true,
     "q": "His mother asks what is coming. What is true? Select all that apply.",
     "sec": "followup",
     "teach": "COURSE: worse for up to 4 WEEKS, stands still, then better over months. About 8 in 10 walk alone after 6 months; 3–5 in 100 die (breathing, heart rhythm, clots, infection). MEANWHILE: enoxaparin against clots, move joints, turn him, treat pain, explain. NOT infectious. STANDARD.",
     "options": [
      {
       "t": "'It can still get worse for up to four weeks, so we watch him closely'",
       "ok": true,
       "why": "Whoever knows that doesn't lose courage in week two.",
       "ref": "Guillain-Barré course STANDARD; Campylobacter chapter, complications"
      },
      {
       "t": "'Most walk again by themselves within half a year'",
       "ok": true,
       "why": "About eight in ten walk alone again after six months.",
       "ref": "Guillain-Barré outlook STANDARD"
      },
      {
       "t": "'His own defences are confusing the nerves with the germ'",
       "ok": true,
       "why": "They look alike on the surface.",
       "ref": "Campylobacter chapter, patho (molecular mimicry)"
      },
      {
       "t": "'You'll catch it if you touch him'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It isn't passed on. He needs her hand."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>First the belly, then the legs.</b></li><li>Fever first, then bloody diarrhoea, soft belly: bowel infection, not appendix. Scan before knife.</li><li>Antibiotic only if severe: azithromycin 500 mg for three days, not ciprofloxacin.</li><li>Warn everyone about weak legs in the next weeks.</li><li>Weak and no reflexes: measure breathing. Under 20 mL/kg he belongs in intensive care.</li></ul>"
  });

  add({
   "id": "the-soldier-and-the-second-cuff-34m",
   "chapter": "bicuspid-aortic-valve",
   "chapterTitle": "Bicuspid aortic valve and aortopathy",
   "title": "The second cuff",
   "teaser": "High pressure at 34, runs every day, eats sensibly. Three tablets haven't solved it. Nobody has yet put a cuff on his leg. And under the stethoscope there's a small, sharp click that isn't supposed to be there.",
   "specialty": "Heart and vessels",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Arm and Leg",
   "diagnosis": "Bicuspid aortic valve with coarctation and a widened ascending aorta",
   "patient": "Man, 34 years, 70 kg",
   "setting": "Heart clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "68",
    "BP": "164/92",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "One valve with two leaflets instead of three: common, often harmless. But it brings two companions, a narrow place in the great artery and a thin, wide wall. Each can kill silently."
   },
   "objectives": [
    {
     "t": "Measure arm and leg in every young person with high pressure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look at the aorta, not only the valve",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the limits for surgery, and invite the family",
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
   "intro": "<p><b>High blood pressure for five years, with three tablets still 164/92.</b> <b>Legs tire on steep paths, cold feet, headache.</b> No chest pain. Father died suddenly at 49, 'his heart burst'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when high, which tablets, taken?; headache, nosebleeds, cold feet, legs tire; chest pain, tearing, breathless, faint on effort; fever, teeth; father, siblings: sudden death, valve, aorta, tall and long-limbed (Marfan); lifting weights; smoking; painkillers, liquorice, stimulants; antibiotic allergy",
       "a": "<b>Takes everything; legs tire for years; no pain, no fainting; father at 49 'chest pain, dead in an hour'; two children, one sister; trains with heavy weights.</b>",
       "k": "key",
       "min": 1,
       "why": "A father dead at 49 with chest pain: that may have been a torn aorta.",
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
       "t": "Pressure in BOTH arms and ONE leg; pulse in arm and groin at the same time (delay?); heart: click, murmur, where, front and between the shoulder blades; pulses at ribs; height, arm span, palate; eyes; neck",
       "a": "<b>Right arm 164/92, left arm 160/90, leg 118/74; groin pulse weak and late; click after the first heart sound, soft murmur right of the breastbone and on the back; no Marfan signs.</b>",
       "k": "key",
       "min": 1,
       "why": "Normally the leg is HIGHER than the arm. Here it's 46 lower.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound: valve AND great artery",
       "tier": 2,
       "tat": 45,
       "a": "<b>Valve with two leaflets, slightly narrow (mean gradient 14 mmHg), tiny leak; ascending aorta 4.6 cm; thick left chamber.</b>",
       "k": "key",
       "why": "If you ask only for 'valve', the aorta often goes unmeasured.",
       "sec": "invest"
      },
      {
       "t": "CT of the whole aorta with contrast",
       "tier": 3,
       "tat": 120,
       "a": "<b>Ascending 4.6 cm; tight narrowing just below the left arm artery; many detours along the ribs.</b>",
       "k": "key",
       "why": "It shows both companions, and is the basis for later measurements.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 68, tall waves over the left chest with sagging ST: thick, strained left chamber.</b>",
       "k": "key",
       "why": "Years of pressure leave their mark.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, urine",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.0 mg/dL; 4.2; normal.</b>",
       "k": "key",
       "why": "Kidneys behind a narrow place are often the driver of the pressure.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Notches at the lower edges of several ribs.</b>",
       "k": "key",
       "why": "Detour vessels have worn them into the bone.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three tablets",
     "q": "34 years, three tablets, 164/92, leg 118/74, late groin pulse. What does that mean?",
     "sec": "presentation",
     "teach": "HIGH PRESSURE UNDER 40: look for a cause. ARM–LEG: leg > 20 LOWER than arm + late groin pulse = COARCTATION (narrow aorta). OTHER causes: kidney, kidney artery, adrenal gland, thyroid, sleep apnoea. A CLICK + narrow aorta: think of a valve with TWO LEAFLETS (they go together).",
     "options": [
      {
       "t": "A narrow place in the great artery behind the arm vessels",
       "ok": true,
       "why": "46 mmHg difference and a late pulse: the finger has made the diagnosis.",
       "ref": "Bicuspid valve chapter, invest (arm-leg BP), pearls (missing coarctation), qbank"
      },
      {
       "t": "He isn't taking his tablets",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He is. The mistake is ours."
      },
      {
       "t": "A fourth tablet, then he'll be fine",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It lowers the pressure in the legs and kidneys too far."
      },
      {
       "t": "Stress in the service: take leave",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Leave doesn't widen an artery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The valve report",
     "q": "The first report says only: 'Bicuspid valve, mildly narrowed. Check in five years.' What's missing?",
     "sec": "pearls",
     "teach": "VALVE WITH TWO LEAFLETS: 1–2% of all people. ALWAYS three questions: 1 VALVE: narrow or leaking? 2 AORTA: how wide? (widened in about 40% at centres). 3 NARROW PLACE further down? AORTA ≥ 4.0 cm: lifelong imaging. High PRESSURE is what tears a wide aorta.",
     "options": [
      {
       "t": "The width of the ascending aorta: 4.6 cm, so he needs yearly pictures",
       "ok": true,
       "why": "The valve is the smaller of his problems.",
       "ref": "Bicuspid valve chapter, glance, pearls (imaging valve only), subtitle"
      },
      {
       "t": "Nothing, five years is fine",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In five years the aorta may have torn."
      },
      {
       "t": "An immediate valve replacement",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The valve is only slightly narrow."
      },
      {
       "t": "A lifelong blood thinner",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It doesn't protect the aorta, and there's no reason for it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "q": "Narrow place with a 46 mmHg difference, aorta 4.6 cm. What do you organise?",
     "sec": "manage",
     "teach": "NARROW PLACE: difference ≥ 20 mmHg + high pressure = widen it (STENT or surgery), at a centre abroad. UNTIL then: BISOPROLOL or LOSARTAN, goal about < 130/80 at the arm, but not too low: kidneys lie behind the narrow place, so check creatinine after 1–2 weeks. AORTA surgery: > 5.5 cm; 5.0–5.5 with risk; or ≥ 0.5 cm growth in a year. STANDARD for coarctation.",
     "options": [
      {
       "t": "Refer for a stent or operation on the narrow place, bisoprolol and losartan until then with kidney checks, aorta in 6 to 12 months again",
       "ok": true,
       "why": "The cause is mechanical, so the cure is too.",
       "ref": "Bicuspid valve chapter, manage, drugs, bt note (surgery abroad); coarctation limit STANDARD"
      },
      {
       "t": "Operate on the aorta at once: 4.6 cm is too wide",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The limit is above 5.5, or 5.0 with risk."
      },
      {
       "t": "Bring the pressure to 100/60 with five drugs",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Behind the narrow place the kidneys would fail."
      },
      {
       "t": "Just carry on with three tablets",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The pressure stays, and the wall gets thinner."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A year later",
     "q": "The stent is in, pressure 126/78. The new CT shows the ascending aorta at 5.1 cm (last year 4.6). He feels fine. What do you say?",
     "sec": "scenarios",
     "teach": "OPERATE: > 5.5 cm; OR 5.0–5.5 with RISK (father died of it, coarctation, high pressure); OR growth ≥ 0.5 cm in a YEAR. HE meets TWO. Feeling fine means nothing: it hurts only when it tears. TEAR: sudden worst pain in chest or back, pulses differ: heart surgeon, pressure 100–120, NO blood thinner.",
     "options": [
      {
       "t": "'It has grown by half a centimetre, and your father died early. Now is the time for the operation, while it's planned'",
       "ok": true,
       "why": "Two reasons, each enough by itself.",
       "ref": "Bicuspid valve chapter, subtitle (growth ≥ 0.5 cm/year; 5.0–5.5 with risk), scenarios"
      },
      {
       "t": "'Wait until 5.5, that's the limit'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "For him the limit is lower."
      },
      {
       "t": "'You feel fine, so in two years'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "His father felt fine too."
      },
      {
       "t": "'Then train harder, to strengthen the wall'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Pressing with heavy weights is what tears it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family and daily life",
     "multi": true,
     "q": "What do you tell him before he goes? Select all that apply.",
     "sec": "followup",
     "teach": "FAMILY: heart ultrasound for parents, siblings and CHILDREN (runs in about 15%). SPORT: walking, light running, yes; NO heavy lifting or pressing. TEETH: clean, regular dentist; ANTIBIOTIC before the dentist only with an ARTIFICIAL valve or earlier infection. AVOID ciprofloxacin: weakens the aortic wall (STANDARD). WOMEN: advice BEFORE pregnancy.",
     "options": [
      {
       "t": "Heart ultrasound for his sister and both children",
       "ok": true,
       "why": "The illness runs in families.",
       "ref": "Bicuspid valve chapter, glance, pearls (no family screening), qbank"
      },
      {
       "t": "No more heavy weights, but endurance sport at a level where he can talk",
       "ok": true,
       "why": "Pressing shoots the pressure above 250.",
       "ref": "Bicuspid valve chapter, scenarios (athlete: sport advice); details STANDARD"
      },
      {
       "t": "Avoid ciprofloxacin and its relatives if there's another choice",
       "ok": true,
       "why": "They can weaken the wall of a wide aorta.",
       "ref": "Fluoroquinolone warning STANDARD (FDA/EMA)"
      },
      {
       "t": "Amoxicillin before every dentist visit for life",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Only with an artificial valve or after an earlier heart infection."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Arm and leg.</b></li><li>High pressure under 40: measure a leg once and feel arm and groin together.</li><li>Two leaflets: always ask about valve, aorta and a narrow place.</li><li>Surgery on the aorta above 5.5 cm, from 5.0 with risk, or with 0.5 cm growth in a year.</li><li>Echo for siblings and children. No heavy lifting.</li></ul>"
  });

  add({
   "id": "the-thumb-that-stays-bent-2f",
   "chapter": "trigger-thumb-child",
   "chapterTitle": "Trigger thumb in children",
   "title": "The thumb that stays bent",
   "teaser": "Grandmother noticed it while washing her: the tip of the thumb won't straighten. The healer has already pulled at it twice. An X-ray has been requested, a steroid needle is ready on the table, and the little girl is happily painting with the bent thumb.",
   "specialty": "Child bones and joints",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hands Off, Eyes On",
   "diagnosis": "Trigger thumb of early childhood",
   "patient": "Girl, 2 years, 11.5 kg",
   "setting": "Orthopaedic clinic, regional referral hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "108",
    "BP": "90/56",
    "SpO2": "99%",
    "RR": "24"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Nothing is broken here, and nothing is urgent. The skill lies in what you leave out: X-ray, needle, an early knife. And in noticing the one child in whom it's something else."
   },
   "objectives": [
    {
     "t": "Make the diagnosis with one finger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Leave out what doesn't help",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when to operate after all",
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
   "intro": "<p><b>Tip of the right thumb bent for four months, sometimes with a click, now always.</b> <b>Doesn't hurt.</b> No fall. She uses the hand for everything. The parents fear a fracture or 'a dead nerve'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, always or clicking; pain, injury, birth; both thumbs?; other fingers; uses the hand?; other milestones: sits, walks, speaks; early birth, stiffness (cerebral palsy); family; what has been tried; what worries you most",
       "a": "<b>Four months, clicking at first; no pain; walks and speaks well for her age; born on time; the healer pulled, she cried; worry: 'Will she be able to write?'</b>",
       "k": "key",
       "min": 1,
       "why": "The worry is about school. Answer it.",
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
       "t": "Watch her PLAY first; then the thumb: only the TIP bent?, base joint free?; feel the crease at the base on the palm side: a small lump that moves with the tip?; how many degrees are missing; other thumb, all fingers; tone in arm and leg, fist opens?",
       "a": "<b>Only the tip bent, lacks 25 degrees; lump like a rice grain at the base that glides along; other thumb free; tone normal, opens her fist.</b>",
       "k": "key",
       "min": 1,
       "why": "The rice grain is the diagnosis: a thick spot in the tendon.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "The lump at the base of the thumb, felt with one finger",
       "tier": 1,
       "tat": 1,
       "a": "<b>There, moves with the tip, doesn't hurt.</b>",
       "k": "key",
       "why": "The most important test costs nothing.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the hand",
       "tier": 1,
       "tat": 20,
       "a": "<b>Not needed: normal.</b>",
       "k": "key",
       "why": "Without injury it shows nothing that helps.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the tendon",
       "tier": 2,
       "tat": 20,
       "a": "<b>Not needed; it would show the thick spot.</b>",
       "k": "key",
       "why": "Only if you don't find the lump.",
       "sec": "invest"
      },
      {
       "t": "Nerve test",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "She moves everything, only the tip is blocked.",
       "sec": "invest"
      },
      {
       "t": "Blood test for storage diseases",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Not needed with ONE thumb.</b>",
       "k": "key",
       "why": "It would be, if several FINGERS were caught.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rice grain",
     "q": "Painless bent thumb tip, small gliding lump at the base, two years old. What is it?",
     "sec": "glance",
     "teach": "TRIGGER THUMB of the child: the tendon has a thick spot (NOTTA NODE) that no longer fits through its ring. NOT from birth, NOT from a fall, PAINLESS. About 3 in 1,000 children. The hand makes the diagnosis, no picture is needed.",
     "options": [
      {
       "t": "A trigger thumb: the tendon is too thick for its ring",
       "ok": true,
       "why": "Lump and lock belong together.",
       "ref": "Trigger thumb chapter, glance, patho, qbank"
      },
      {
       "t": "An old fracture",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "No fall, no pain, full use."
      },
      {
       "t": "A damaged nerve",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "A nerve would make it limp. This tip is locked."
      },
      {
       "t": "Rickets",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That doesn't bend one single thumb."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Something else?",
     "multi": true,
     "q": "Which findings would make you think of another illness? Select all that apply.",
     "sec": "ddx",
     "teach": "RED FLAGS: whole THUMB folded into the palm + stiff arm = cerebral palsy. Thumb can't be STRETCHED OUT since birth = clasped thumb (tendon missing). Several FINGERS locked = storage disease, inflammation. Many STIFF joints since birth = arthrogryposis. RED, hot, painful = infection: at once!",
     "options": [
      {
       "t": "The whole thumb lies in the palm, and the arm is stiff",
       "ok": true,
       "why": "Then the brain is the place to look.",
       "ref": "Trigger thumb chapter, ddx, scenarios (thumb-in-palm: neurology)"
      },
      {
       "t": "Several fingers lock, not just the thumb",
       "ok": true,
       "why": "Then look for a storage or joint disease.",
       "ref": "Trigger thumb chapter, populations, scenarios (multiple digits)"
      },
      {
       "t": "The finger is red, hot, swollen, and she won't let you touch it",
       "ok": true,
       "why": "That's an infected tendon: antibiotic and theatre today.",
       "ref": "Tendon sheath infection STANDARD"
      },
      {
       "t": "It clicks when the tip is straightened",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "That's typical of the harmless form."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What now?",
     "q": "25 degrees, one thumb, two years old. What do you suggest to the parents?",
     "sec": "manage",
     "teach": "WAIT: 4–6 in 10 straighten BY THEMSELVES, more the longer you wait (about 59% after 2 years or more). BETTER chance: under 30 degrees, one side. GENTLE stretching 10 times twice daily, or a night splint, is an option. CHECK every 6–12 months, measure the degrees. School and writing: no danger.",
     "options": [
      {
       "t": "Wait, gently stretch it if she allows, and measure again in six months",
       "ok": true,
       "why": "About half need nothing more.",
       "ref": "Trigger thumb chapter, glance, subtitle, followup"
      },
      {
       "t": "Operate next week",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Every second one would have got better alone."
      },
      {
       "t": "Pull it straight firmly under a short anaesthetic",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It springs back, or it tears."
      },
      {
       "t": "Plaster up to the elbow for three months",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It stiffens the healthy hand."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "The colleague has drawn up triamcinolone: 'In my adults it works every time.' What do you say?",
     "sec": "drugs",
     "teach": "ADULTS: steroid into the ring often helps. CHILDREN: another cause (thick tendon, no inflammation), NO injection: no proof, thin skin, pain, fear. NO tablets either. PAIN isn't part of it, so no painkillers.",
     "options": [
      {
       "t": "'Not in children: there's no inflammation here. We wait or, later, open the ring'",
       "ok": true,
       "why": "What helps grandfather doesn't fit his granddaughter.",
       "ref": "Trigger thumb chapter, drugs (no injections in children), pearls"
      },
      {
       "t": "'Good, but half the dose'",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Half of nothing useful is still a needle in a child."
      },
      {
       "t": "'Rather ibuprofen for six weeks'",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Nothing hurts, nothing is inflamed."
      },
      {
       "t": "'Vitamin B injections for the nerve'",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The nerve is healthy, so there is nothing for it to treat."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three years and nine months",
     "q": "The tip is now fixed at 40 degrees. She starts school next year. What do you suggest?",
     "sec": "scenarios",
     "teach": "OPERATE: fixed beyond 3–4 YEARS, > 30 DEGREES, or both sides. SMALL operation: cut the ring (A1 PULLEY) through 1 cm, 15 minutes, home the same day. SURGEON's care: the small NERVE on the outer side runs right across. Returns rarely. Move from the first day. Results also good at 4–5 years: no rush.",
     "options": [
      {
       "t": "Now the small operation: split the ring, home the same day, move the thumb at once",
       "ok": true,
       "why": "Over 30 degrees and over three years: it hardly resolves alone any more.",
       "ref": "Trigger thumb chapter, scenarios (> 30° at age 3), glance, qbank"
      },
      {
       "t": "Keep waiting until she's ten",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "Then the joint itself may be stiff."
      },
      {
       "t": "Remove the lump from the tendon",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's enough to open the ring. A cut tendon can tear."
      },
      {
       "t": "Stiffen the joint",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She needs this joint for 70 years."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hands off, eyes on.</b></li><li>Bent thumb tip, gliding rice grain, no pain: trigger thumb. No X-ray.</li><li>About half get better alone. Gentle stretching, check every 6 to 12 months.</li><li>No steroid injection in children.</li><li>Fixed beyond 3 to 4 years or over 30 degrees: small operation. Whole thumb in the palm or several fingers: look for something else.</li></ul>"
  });

  add({
   "id": "two-centimetres-and-a-wish-29f",
   "chapter": "visceral-artery-aneurysms",
   "chapterTitle": "Visceral artery aneurysms (splenic, hepatic, renal, mesenteric)",
   "title": "Two centimetres and a wish",
   "teaser": "The CT was for a kidney stone. The stone is gone. In the last line of the report, under 'also noted', stands something nobody has told her about. She's planning her second child next spring.",
   "specialty": "Vascular surgery",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Last Line",
   "diagnosis": "Splenic artery aneurysm in a woman planning pregnancy",
   "patient": "Woman, 29 years, 54 kg",
   "setting": "Surgical clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "114/70",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In an 80-year-old man you'd leave this bulge alone. In her it can burst in the last months of pregnancy, and then usually both mother and child die. The difference is one question."
   },
   "objectives": [
    {
     "t": "Read reports to the last line",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Decide by type, size and wish for children",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the rupture",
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
   "intro": "<p><b>Feels healthy.</b> <b>CT six weeks ago for a kidney stone: 'also noted: 2.1 cm bulge of the splenic artery'.</b> One child, one miscarriage. She'd like to be pregnant again next spring.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain upper left, into the shoulder; collapse; pregnancies, how many, wish for more, WHEN, contraception now?; pancreatitis, ara, injury, operation; liver disease, portal pressure; fever, heart valve (infected bulge); family: burst arteries, very stretchy skin; pressure, smoking",
       "a": "<b>No pain; two pregnancies; wants to stop contraception in two months; no pancreatitis, no liver disease; family healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "If you don't ask about children, you give the wrong advice.",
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
       "t": "Pressure both arms; belly: tender upper left, spleen, murmur; signs of liver disease; skin: thin, stretchy, bruises; joints; pulses everywhere",
       "a": "<b>All normal; spleen not felt; no murmur; skin normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The hand can't find these. Only the picture does.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the vessels with contrast, thin slices",
       "tier": 3,
       "tat": 60,
       "a": "<b>True bulge of the splenic artery, 21 mm, near the spleen; no others; no fluid around it.</b>",
       "k": "key",
       "why": "Type, size, place, further ones: it all decides the way.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test, before the CT",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Radiation, and a different urgency if it's positive.",
       "sec": "invest"
      },
      {
       "t": "Blood count, liver values, amylase",
       "tier": 1,
       "tat": 60,
       "a": "<b>Platelets 240,000; liver normal; amylase 48.</b>",
       "k": "key",
       "why": "Portal pressure or an inflamed pancreas would change the plan.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound with colour",
       "tier": 2,
       "tat": 30,
       "a": "<b>Bulge visible, blood flow swirling.</b>",
       "k": "key",
       "why": "Good for checks without radiation, if you can see it.",
       "sec": "invest"
      },
      {
       "t": "Needle sample of the 'lump'",
       "tier": 2,
       "tat": 60,
       "a": "<b>Never. It's an artery.</b>",
       "k": "key",
       "why": "A round, bright spot next to the pancreas: always ask 'vessel?' first.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The last line",
     "q": "2.1 cm, no symptoms, 29 years, wants a child. Watch or treat?",
     "sec": "scenarios",
     "teach": "SPLENIC artery, TRUE bulge: TREAT at ANY size in women who can become pregnant; > 3 cm; growing; painful. WATCH: small, stable, older. FALSE bulge (wall torn, after pancreatitis or injury): TREAT ALWAYS, any size. LIVER and BOWEL artery: treat earlier.",
     "options": [
      {
       "t": "Treat before the pregnancy, although it's only 2.1 cm",
       "ok": true,
       "why": "The highest risk is in the last three months.",
       "ref": "Visceral aneurysm chapter, scenarios (2 cm, age 30: treat), glance, subtitle"
      },
      {
       "t": "Watch: the limit is 3 cm",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That limit isn't meant for her."
      },
      {
       "t": "Don't mention it, so as not to frighten her",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She'd read it herself one day, or never."
      },
      {
       "t": "Forbid pregnancy for ever",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It can be treated. Then she may."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The way",
     "q": "How is it done, and what do you arrange?",
     "sec": "manage",
     "teach": "FIRST choice: closed from INSIDE through the groin artery (coils, covered stent). Spleen usually survives through side vessels; part may die: fever and pain for some days. OR keyhole surgery: tie off, spleen out if needed. BEFORE: VACCINES (pneumococcus, meningococcus, Hib) at least 2 WEEKS earlier in case the spleen is lost. Until then CONTRACEPTION. In Bhutan often by referral abroad.",
     "options": [
      {
       "t": "Refer for closure from inside, vaccinate two weeks before, and safe contraception until it's done",
       "ok": true,
       "why": "The vaccines protect her if the spleen is lost.",
       "ref": "Visceral aneurysm chapter, manage, bt note; vaccines STANDARD"
      },
      {
       "t": "Blood pressure tablets, and it will shrink",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "No drug shrinks a bulging artery."
      },
      {
       "t": "Open operation tonight",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It isn't bursting. Planned is safer."
      },
      {
       "t": "Blood thinner, so that it doesn't clot",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "If it bursts, she bleeds to death faster."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another woman",
     "q": "Emergency call: 31 weeks pregnant, sudden pain upper left and in the left shoulder, collapse, now a little better. Pulse 124, 84/46. Womb soft. What do you think of?",
     "sec": "populations",
     "teach": "BURST SPLENIC ARTERY: pain upper LEFT + left shoulder + shock in late pregnancy. 'Better for a while' = the bleed is held in a pocket, then the SECOND burst. DIFFERENT: placenta coming away (womb HARD), womb rupture (scar), liver tear in pre-eclampsia, lung clot. FAST scan: free fluid. THEATRE: surgeon + obstetrician together, on her LEFT side.",
     "options": [
      {
       "t": "Bleeding in the belly from a burst artery: ultrasound at the bed, blood, theatre with surgeon and obstetrician now",
       "ok": true,
       "why": "The short pause is the only chance.",
       "ref": "Visceral aneurysm chapter, populations (third trimester), subtitle; steps STANDARD"
      },
      {
       "t": "Placenta coming away: wait for labour",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The womb is soft, and the pain is up high."
      },
      {
       "t": "Heartburn: antacid",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Heartburn doesn't make 84/46."
      },
      {
       "t": "CT first, two hours away",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She'd die on the road. Ultrasound shows the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The man with the pancreas",
     "q": "Ward 3: 44 years, pancreatitis for three weeks. Suddenly Hb 11.2 to 7.4, black stool, pain. The gastroscopy shows no source. What now?",
     "sec": "pearls",
     "teach": "PANCREATITIS + sudden HB DROP = FALSE bulge eaten open by pancreatic juice, until disproved. It bleeds into the bowel, a pseudocyst or the belly. CT ANGIOGRAPHY at once, CLOSE from inside, ANY size. Often a small WARNING bleed first. Blood, no draining of the cyst before the CT!",
     "options": [
      {
       "t": "CT of the vessels at once: an artery eaten open by the pancreas, close it from inside",
       "ok": true,
       "why": "The small bleed warns of the big one.",
       "ref": "Visceral aneurysm chapter, scenarios (pancreatitis, Hb drop), pearls, bt note"
      },
      {
       "t": "Drain the pseudocyst first",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If the artery lies in it, he bleeds out through the drain."
      },
      {
       "t": "Repeat the gastroscopy tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Tomorrow may be the big bleed."
      },
      {
       "t": "Omeprazole into the vein, and wait",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "There's no ulcer. An artery doesn't respond to it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "Three months later: bulge closed, spleen well supplied. What do you tell her? Select all that apply.",
     "sec": "followup",
     "teach": "CHECK: picture after 1–3 months, then yearly at first (ultrasound or MRI, less radiation). PREGNANT: allowed once closure is proven; tell the obstetrician, plan the birth in a hospital with a surgeon. PAIN upper left or fainting: AT ONCE. SPLEEN lost: fever = antibiotic at once, vaccines, card in the wallet. STANDARD.",
     "options": [
      {
       "t": "'You may get pregnant once the check picture is good'",
       "ok": true,
       "why": "That's what it was all for.",
       "ref": "Visceral aneurysm chapter, glance (treat before childbearing), followup"
      },
      {
       "t": "'Tell every midwife and doctor what was there'",
       "ok": true,
       "why": "The next one may not read the old report.",
       "ref": "Handover STANDARD"
      },
      {
       "t": "'Pain upper left, pain in the left shoulder or fainting: come at once'",
       "ok": true,
       "why": "It's the pattern of a burst splenic artery.",
       "ref": "Visceral aneurysm chapter, presentation; safety advice STANDARD"
      },
      {
       "t": "'No further pictures are needed'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Closed vessels can reopen."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Read the last line. Ask about children.</b></li><li>Splenic artery bulge in a woman who can become pregnant: treat at any size.</li><li>Otherwise treat over 3 cm, growing or painful. A false bulge always.</li><li>Late pregnancy, pain upper left, shock: a burst splenic artery. Theatre.</li><li>Pancreatitis with a sudden drop in haemoglobin: CT of the vessels before any drain.</li></ul>"
  });

  add({
   "id": "the-third-bag-of-blood-68m",
   "chapter": "small-bowel-bleeding",
   "chapterTitle": "Small bowel bleeding (formerly obscure GI bleeding)",
   "title": "The third bag of blood",
   "teaser": "Third transfusion this year. Stomach normal, large bowel normal, twice. 'Then you just get blood when you need it,' he's been told. He's brought a note on which he has written every bag. And in his chest there's a murmur nobody has linked to it.",
   "specialty": "Stomach and bowel",
   "hue": 4,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Six Metres Unseen",
   "diagnosis": "Bleeding small-bowel vessels with aortic stenosis (Heyde syndrome)",
   "patient": "Man, 68 years, 60 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "94",
    "BP": "118/76",
    "SpO2": "96%",
    "RR": "18"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Between stomach and large bowel lie six metres that no ordinary scope reaches. The cause is there, and its driver is in the chest. Whoever only refills never closes the tap."
   },
   "objectives": [
    {
     "t": "Go on searching after two normal scopes, in the right place",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop what makes it bleed, and fill up the iron",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Link the bowel with the heart valve",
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
   "intro": "<p><b>Tired and breathless, black stool now and then for a year.</b> <b>Hb 6.2 before the last bag, 8.0 today.</b> Gastroscopy and colonoscopy normal twice. Takes diclofenac for his knees and aspirin 'for the heart'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stool: black, red, how often; every transfusion with date; pain after meals, weight, fever, night sweats; nosebleeds, red spots on lips, family (Osler); drugs: diclofenac, ibuprofen, aspirin, thinner, ara; kidney disease; heart: breathless on stairs, chest pain, FAINTING on effort; earlier bowel operations, narrowing",
       "a": "<b>Black stool every few weeks, no pain, weight steady; diclofenac twice daily for 2 years; almost fainted on the monastery steps; no nosebleeds; no operations.</b>",
       "k": "key",
       "min": 1,
       "why": "Almost fainting on effort isn't explained by the blood alone.",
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
       "t": "Conjunctiva; lips, tongue, fingertips (red spots); heart: murmur, where, into the neck?, second sound soft?; neck pulse slow and weak?; lungs, ankles; belly: lump, scar; rectal: colour",
       "a": "<b>Pale; lips clear; rough murmur right of the breastbone, into the neck, second sound barely audible; neck pulse slow; belly soft; stool dark.</b>",
       "k": "key",
       "min": 1,
       "why": "The soft second sound: the valve hardly moves any more.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, ferritin",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 8.0 g/dL; MCV 69; platelets 410,000; ferritin 6 ng/mL.</b>",
       "k": "key",
       "why": "Three bags, and still no iron in the store.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 2,
       "tat": 45,
       "a": "<b>Aortic valve severely narrowed: opening 0.7 cm², mean gradient 52 mmHg; pumping power 58%.</b>",
       "k": "key",
       "why": "Under 1.0 cm² or over 40 mmHg is severe.",
       "sec": "invest"
      },
      {
       "t": "CT of the small bowel with contrast",
       "tier": 3,
       "tat": 120,
       "a": "<b>No tumour, no narrowing, no Crohn's.</b>",
       "k": "key",
       "why": "Must come before a capsule if a narrow place is possible.",
       "sec": "invest"
      },
      {
       "t": "Capsule camera (referral abroad), within 48 hours of a bleed",
       "tier": 3,
       "tat": 2880,
       "a": "<b>Seven bright red vessel spots in the upper small bowel, one oozing.</b>",
       "k": "key",
       "why": "The best first test for the small bowel.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 94, tall waves over the left chest with sagging ST: strained left chamber.</b>",
       "k": "key",
       "why": "It fits the narrow valve.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next test",
     "q": "Two good gastroscopies, two good colonoscopies, black stool again. What next?",
     "sec": "glance",
     "teach": "5–10% bleed from the SMALL BOWEL. Scopes were COMPLETE? Then don't repeat them for ever. FIRST: CAPSULE within 48 h of a visible bleed. Narrow place possible (Crohn's, operation, diclofenac for years): CT of the small bowel BEFORE, or it gets stuck. THEN long scope to treat. In Bhutan: CT here, capsule abroad.",
     "options": [
      {
       "t": "Look at the small bowel: CT first, then capsule, by referral",
       "ok": true,
       "why": "Diclofenac for years can leave narrow rings, so the CT comes first.",
       "ref": "Small-bowel bleeding chapter, glance, flowchart, bt note, pearls"
      },
      {
       "t": "Colonoscopy for the third time",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "It never reaches the place."
      },
      {
       "t": "Just give blood when needed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's the third bag already. Next come antibodies against donor blood, or a big bleed."
      },
      {
       "t": "Open the belly and look",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "From outside you don't see these spots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The box of tablets",
     "q": "Diclofenac twice daily, aspirin 'for the heart' without heart attack or stent. What do you do, and how do you fill up the iron?",
     "sec": "drugs",
     "teach": "STOP: diclofenac (harms the small bowel too, an acid blocker doesn't protect there); aspirin WITHOUT clear reason. KNEE: paracetamol 1 g up to 3 times, gel, exercise. IRON into the vein: weight × (goal Hb − Hb) × 2.4 + 500: 60 × (13 − 8) × 2.4 + 500 = 1,220 mg. IRON SUCROSE 200 mg per dose, 3 times a week, 6 doses. STANDARD.",
     "options": [
      {
       "t": "Stop both, paracetamol for the knee, and about 1,200 mg of iron as iron sucrose, 200 mg a time",
       "ok": true,
       "why": "With a ferritin of 6, tablets can't keep up with the bleeding.",
       "ref": "Small-bowel bleeding chapter, subtitle (stop NSAIDs), drugs, pearls (no iron); sum STANDARD"
      },
      {
       "t": "Omeprazole with it, then diclofenac may continue",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It protects the stomach, not the small bowel."
      },
      {
       "t": "Iron sucrose 1,200 mg in one go",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Far too fast: pressure falls, he collapses. At most 200 mg a time."
      },
      {
       "t": "Tranexamic acid for life",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It isn't established here, and it can make clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The murmur",
     "q": "Severe narrow aortic valve, and bleeding vessel spots in the bowel. Coincidence?",
     "sec": "populations",
     "teach": "HEYDE SYNDROME: in the narrow valve a clotting protein (VON WILLEBRAND factor) is torn apart: fragile vessel spots in the bowel then bleed. NEW VALVE (surgery or through the groin): bleeding often stops. HE needs it anyway: severe + breathless + nearly fainted. CAREFUL: no fast pressure drop, no nitrates.",
     "options": [
      {
       "t": "No: the narrow valve destroys a clotting protein. A new valve treats both",
       "ok": true,
       "why": "And without it he has only a few years.",
       "ref": "Small-bowel bleeding chapter, subtitle (Heyde), populations; mechanism STANDARD"
      },
      {
       "t": "Coincidence: treat the bowel, the heart is a separate matter",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the next spot bleeds, and the next."
      },
      {
       "t": "The murmur comes only from the low blood",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That one is soft. This is rough, runs into the neck, and the opening is 0.7."
      },
      {
       "t": "He's too ill for a valve",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Without a valve he's more ill. The groin route is there for such people."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Night on the ward",
     "q": "Before the referral: three bright-red-black stools, pulse 128, 82/48, Hb 5.9. What do you do?",
     "sec": "scenarios",
     "teach": "BIG BLEED: two lines, blood (not litres of salt water), upper pressure about 100. UNSTABLE + scopes normal: CT ANGIOGRAPHY while he bleeds, then CLOSE the vessel from inside; if not available: surgeon. NARROW VALVE: he needs a full heart and a steady pressure: no nitrates, vasopressor early. Octreotide 50 µg/h can be tried.",
     "options": [
      {
       "t": "Blood now, CT of the vessels while he's bleeding, and close the vessel from inside or surgically",
       "ok": true,
       "why": "The bleeding can only be found while it flows.",
       "ref": "Small-bowel bleeding chapter, scenarios (unstable: CTA), glance, flowchart"
      },
      {
       "t": "Capsule tonight",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It takes eight hours, and closes nothing."
      },
      {
       "t": "Three litres of saline quickly",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It dilutes the blood, and a stiff heart drowns in it."
      },
      {
       "t": "Wait until he's stable, then CT",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Then the bleeding stops, and nobody finds it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "By age",
     "multi": true,
     "q": "The students want to know what else bleeds in the small bowel. What is right? Select all that apply.",
     "sec": "overview",
     "teach": "OVER 40: vessel spots (commonest), diclofenac damage, tumours. UNDER 40: MECKEL's pouch (special scan), CROHN's, tumours. AORTIC GRAFT + any bleed = connection to the bowel: SURGEON AT ONCE. KIDNEY patients: many vessel spots. BHUTAN: hookworm lowers iron slowly, so treat it too.",
     "options": [
      {
       "t": "A 19-year-old with painless maroon stools: think of Meckel's pouch and request the special scan",
       "ok": true,
       "why": "It carries stomach lining that makes acid.",
       "ref": "Small-bowel bleeding chapter, subtitle, populations (Meckel scan)"
      },
      {
       "t": "Weight loss and a lump at 60: think of a tumour of the small bowel",
       "ok": true,
       "why": "GIST, lymphoma and others bleed too.",
       "ref": "Small-bowel bleeding chapter, subtitle (tumours)"
      },
      {
       "t": "An earlier artificial aorta and a 'small' bleed: surgeon at once",
       "ok": true,
       "why": "The small bleed announces the deadly one.",
       "ref": "Small-bowel bleeding chapter, ddx (aortoenteric fistula); urgency STANDARD"
      },
      {
       "t": "After two normal scopes, cancer is excluded",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Not in the six metres between."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Six metres unseen.</b></li><li>Two good scopes and still bleeding: the small bowel. CT, then capsule within 48 hours of a bleed.</li><li>Stop diclofenac and needless aspirin. Fill up iron by calculation.</li><li>Vessel spots and a rough murmur into the neck: Heyde. A new valve treats both.</li><li>Unstable: CT of the vessels while it's bleeding.</li></ul>"
  });
})();
