/* Clinical Quest cases, set 582 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "four-scars-and-no-knot-36f",
   "chapter": "chronic-intestinal-pseudo-obstruction",
   "chapterTitle": "Chronic intestinal pseudo-obstruction (CIPO / PIPO)",
   "title": "Four scars and no knot",
   "teaser": "Four times they've opened her up because the gut was shut. Four times they found: nothing. An open gut, only wide and tired, like a hose without water. Today the belly's tight again, the X-ray looks like a blocked gut again, the surgeon's already washing. She holds on to his sleeve. 'Please,' she says, 'look at my hands first.'",
   "specialty": "Gut",
   "hue": 186,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stops the Fifth Operation",
   "diagnosis": "Intestinal pseudo-obstruction from systemic sclerosis",
   "patient": "Woman, 36 years, 40 kg, 160 cm",
   "setting": "Surgical ward, JDWNRH",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "104",
    "BP": "104/64",
    "SpO2": "98%",
    "RR": "18"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "A gut can be shut in two ways: because something's in the way, or because nobody's pushing any more. On the X-ray both look the same. In the first case the knife saves, in the second it harms, for each cut leaves scars that really do block one day. Whoever's been opened up twice for nothing doesn't need a third surgeon but someone who asks: why isn't this gut pushing?"
   },
   "objectives": [
    {
     "t": "Rule out a real blockage with one good picture",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the illness that's paralysing the gut",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Relieve, feed and protect from needless knives and tablets",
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
   "intro": "<p><b>Belly blown up, vomiting, pain for three days; fifth time in four years.</b> <b>Four operations: never a cause.</b> 11 kg lost. Tramadol daily for a year.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "EACH attack: how, what was FOUND (operation reports!); between: full, wind, diarrhoea (germs overgrown); FINGERS white-blue in the cold, skin tight, heartburn (systemic sclerosis); SUGAR, thyroid, Parkinson, muscles, drooping lids (MNGIE), hearing; BLADDER won't empty; MEDICINES: TRAMADOL/codeine, amitriptyline, antispasmodics, iron; lung cancer; childhood, family; weight; vomit green/stool-like; wind today?",
       "a": "<b>Fingers white in the cold for eight years; swallowing hard; tramadol three times a day since the third operation; wind still passes a little; no sugar.</b>",
       "k": "key",
       "min": 1,
       "why": "Two culprits: an illness in the hands, and a tablet that finishes the paralysis off.",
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
       "t": "Belly: tight, HARD or soft?, GUT SOUNDS: high, tinkling (blocked) or silent?, scars, hernias; HANDS: skin thick, shiny, fingertip pits, red dots; mouth opening; pressure; reflexes, lids; bladder; finger in the rectum; weight/height; dry?",
       "a": "<b>Tight, not hard; few sounds; no hernia; fingers shiny, tight, two pits; mouth opens 3 cm; BMI 15.6.</b>",
       "k": "key",
       "min": 1,
       "why": "That's why she said: look at my hands. The answer was there for eight years.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast in the vein and the gut",
       "tier": 1,
       "tat": 120,
       "a": "<b>Small gut wide everywhere, no narrow place, contrast gets through to the end; no twist, wall well supplied.</b>",
       "k": "key",
       "why": "Contrast at the end = open. That's the sentence that spares her the fifth cut.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, calcium, TSH, sugar, CK",
       "tier": 1,
       "tat": 60,
       "a": "<b>2.7; 0.55; normal; normal; normal.</b>",
       "k": "key",
       "why": "Potassium and magnesium this low paralyse a healthy gut as well.",
       "sec": "invest"
      },
      {
       "t": "Antibodies: ANA, anti-centromere, anti-Scl-70",
       "tier": 2,
       "tat": 4320,
       "a": "<b>ANA 1:1280, centromere positive.</b>",
       "k": "key",
       "why": "Systemic sclerosis: the muscle in the gut wall is turning into scar.",
       "sec": "invest"
      },
      {
       "t": "Lactate, white cells, CRP",
       "tier": 1,
       "tat": 30,
       "a": "<b>1.2; 9,100; 8.</b>",
       "k": "key",
       "why": "No dead gut, no hole. There's time to think.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 104, flat T waves, small U waves.</b>",
       "k": "key",
       "why": "Potassium. And before each medicine for the gut look at the QT!",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The surgeon's washing",
     "q": "Tight belly, wide gut, four empty operations. What do you say at the washbasin?",
     "sec": "glance",
     "teach": "KNIFE yes: twist, narrow place on CT, hernia stuck, DEAD gut (lactate, hard belly, fever), hole. KNIFE NO: CONTRAST passes, no narrow place, wide ALL over, ≥ 1 empty operation: PSEUDO-obstruction. EACH cut = new scars = later a REAL blockage + picture confused. ACUTE large bowel in the very ill (Ogilvie): > 12 cm: neostigmine/scope.",
     "options": [
      {
       "t": "'Please wait: first CT with contrast. If it runs through, the gut's lame, not blocked, and the knife makes it worse'",
       "ok": true,
       "why": "He dried his hands. That was the best operation of the year.",
       "ref": "Chronic intestinal pseudo-obstruction chapter, glance (no mechanical cause, especially after a negative laparotomy: avoid further surgery)"
      },
      {
       "t": "'Good luck, perhaps you'll find it the fifth time'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He'd find scars, his own."
      },
      {
       "t": "'Laxatives, strong ones'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Against a full, lame gut: pain, perhaps a hole."
      },
      {
       "t": "'It's psychological'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A gut can't be blown up to 6 cm by thoughts."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why lame?",
     "multi": true,
     "q": "What do you remove or treat today, so that the gut has a chance? Select all that apply.",
     "sec": "patho",
     "teach": "BRAKES off: TRAMADOL/codeine (slowly: −10–25% per week, not abruptly), AMITRIPTYLINE, hyoscine, iron. SALTS: POTASSIUM > 4, MAGNESIUM > 0.8. CAUSE: SCLERODERMA, thyroid, sugar, Parkinson, Chagas, amyloid, LUNG cancer (anti-Hu), MNGIE. STOMACH tube only while vomiting. PAIN instead: paracetamol, heat, gabapentin; nerve block.",
     "options": [
      {
       "t": "Replace potassium and magnesium",
       "ok": true,
       "why": "2.7 and 0.55: with that even a horse's gut would sleep.",
       "ref": "Chronic intestinal pseudo-obstruction chapter, invest; replacement STANDARD"
      },
      {
       "t": "Reduce tramadol step by step, and find another way for the pain",
       "ok": true,
       "why": "It was given against the pain that it now causes.",
       "ref": "Chronic intestinal pseudo-obstruction chapter, glance (stop opioids and anticholinergics)"
      },
      {
       "t": "Look for the illness behind it: systemic sclerosis, with heart, lung and kidney",
       "ok": true,
       "why": "The gut's only the loudest room in the house.",
       "ref": "Chronic intestinal pseudo-obstruction chapter, glance (secondary causes: scleroderma…), subtitle"
      },
      {
       "t": "Hyoscine for the cramps",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It takes away the last bit of movement."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A push for the gut",
     "q": "The belly gets softer. Which medicine can help this gut to push, and what do you check beforehand?",
     "sec": "drugs",
     "teach": "PRUCALOPRIDE 2 mg/day; OCTREOTIDE 50 µg under the skin in the evening (scleroderma); ERYTHROMYCIN 250 mg short; METOCLOPRAMIDE short (stiffness!); PYRIDOSTIGMINE. QT: ECG + potassium first; NOT erythromycin + others prolonging QT. GERMS overgrown (bloated, diarrhoea, B12 low): RIFAXIMIN/co-amoxiclav/doxycycline 7–10 days a month, change. NO PREDNISOLONE > 15 mg in scleroderma: KIDNEY crisis!",
     "options": [
      {
       "t": "Octreotide small in the evening or prucalopride, after an ECG and corrected potassium, and antibiotics now and then against overgrown germs",
       "ok": true,
       "why": "Little by little it began to murmur again.",
       "ref": "Chronic intestinal pseudo-obstruction chapter, subtitle (prokinetics: cardiac side effects; antibiotics for SIBO); scleroderma gut STANDARD"
      },
      {
       "t": "Prednisolone 60 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "In scleroderma it can tear down the kidney."
      },
      {
       "t": "Erythromycin, haloperidol and ondansetron together, today, at a potassium of 2.7",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Three times QT on an empty salt store: the heart could stop."
      },
      {
       "t": "Neostigmine every hour",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "That's for another illness, once, with a monitor."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "40 kilos",
     "q": "BMI 15.6. How do you feed someone whose gut's hardly working?",
     "sec": "manage",
     "teach": "STEPS: 1. small SOFT/liquid portions 6–8 ×, little fibre + fat. 2. DRINK nutrition. 3. TUBE behind the stomach (jejunum), slowly 10–20 ml/h. 4. VEIN only if 1–3 fail: infection, clots, liver; not possible long term in Bhutan: EARLY contact abroad. REFEEDING: 10 kcal/kg = 400 kcal, THIAMINE, phosphate. VENTING tube through the skin (PEG) against vomiting. VITAMINS B12, A, D, E, K.",
     "options": [
      {
       "t": "Slowly: thiamine, liquid food in many small portions, a thin tube into the small gut if needed, and early contact with a gut centre",
       "ok": true,
       "why": "First 400 calories, then every few days more.",
       "ref": "Chronic intestinal pseudo-obstruction chapter, glance (nutrition: enteral if possible), bt note (long-term PN unavailable: refer early); refeeding STANDARD"
      },
      {
       "t": "2,500 kcal from tomorrow, she's starving",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Phosphate falls, the heart stops."
      },
      {
       "t": "High-fibre food and bran",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It'd make a cork in a hose without a pump."
      },
      {
       "t": "Nothing by mouth for three weeks, saline",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She'd starve to death on the drip."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The card",
     "q": "She's going home at 43 kg. What do you give her so that a sixth surgeon isn't washing in half a year?",
     "sec": "pearls",
     "teach": "CARD: 'PSEUDO-obstruction, systemic sclerosis. BEFORE a knife: CT with contrast + phone …. NO opioids, NO hyoscine, NO prednisolone > 15 mg. Potassium!' KNIFE only for: hard belly, fever, lactate, narrow place. SCLERODERMA: PRESSURE weekly (> 150/90: CAPTOPRIL), LUNG + heart yearly, FINGERS warm; NIFEDIPINE only if needed, low: it slows the gut too. APOLOGY for years. PATIENT group.",
     "options": [
      {
       "t": "A card with the name of the illness, 'CT before the knife', forbidden medicines, and your phone number",
       "ok": true,
       "why": "She's had it laminated. She carries it on her belt like a talisman.",
       "ref": "Chronic intestinal pseudo-obstruction chapter, bt note (avoid repeated laparotomy), pearls; scleroderma renal advice STANDARD"
      },
      {
       "t": "A prescription for tramadol for emergencies",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The first culprit back in the bag."
      },
      {
       "t": "'Come if it hurts'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "And the night doctor sees four scars and thinks 'adhesions'."
      },
      {
       "t": "A date for a fifth operation 'to have a look'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Four looks inside have been quite enough."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Stops the fifth operation.</b></li><li>Blocked gut without a cause, twice empty: CT with contrast. If it runs through, it's lame, not shut.</li><li>Every needless operation makes scars that one day really do block it.</li><li>Take off the brakes: opioids, antispasmodics, low potassium and magnesium. And look at the hands.</li><li>Little food, often, slowly. And a card: 'CT before the knife.'</li></ul>"
  });

  add({
   "id": "diagnosis-too-many-trabeculae-22m",
   "chapter": "lv-noncompaction",
   "chapterTitle": "Left ventricular non-compaction (hypertrabeculation)",
   "title": "Too much of a good heart",
   "teaser": "He runs marathons at altitude and wants to join the national team. The routine ultrasound: 'Non-compaction cardiomyopathy.' Within ten minutes on the internet he's found: sudden death. He's stopped running, sleeping, and has bought his mother a photo of himself. You look at the ultrasound again. The heart's pumping like a ram.",
   "specialty": "Heart",
   "hue": 132,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Takes a Diagnosis Away",
   "diagnosis": "Normal athlete's heart with prominent muscle strands (no illness)",
   "patient": "Man, 22 years, 60 kg",
   "setting": "Heart clinic, JDWNRH",
   "vitals": {
    "Temp": "36.4 °C",
    "Pulse": "46",
    "BP": "112/66",
    "SpO2": "98%",
    "RR": "12"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Inside every heart there are little beams. In some there are many, because they were born like that, because they run a lot, because they're pregnant. Once upon a time somebody measured the beams and made a disease out of a number. Meanwhile we know: the number isn't the disease. What counts is how the heart pumps, whether it's scarred, stumbles, and who died in the family. Taking a wrong diagnosis away from someone is a treatment like any other."
   },
   "objectives": [
    {
     "t": "Know the four questions that decide, not the ratio",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise a trained heart",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take fear away with proof, and still not overlook the one who's really ill",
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
   "intro": "<p><b>No complaints; runs 110 km a week.</b> <b>Ultrasound for the team: 'strands in the left chamber, illness?'</b> Hasn't slept for three weeks since then.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "FAINTS during EXERTION?, chest pain, racing/stumbling; breathless, less able; STROKE/clot; FAMILY: sudden death < 50, heart failure, pacemaker, drowned, 'epilepsy', muscle illness; TRAINING hours/week, since when; steroids, EPO, energy drinks; viral illness lately; muscles weak; hearing; earlier ECG/ultrasound; what has he READ, sleeping?",
       "a": "<b>Never fainted; best time last month; parents and both grandfathers alive, no sudden deaths; 12 h of training a week for five years; no substances.</b>",
       "k": "key",
       "min": 1,
       "why": "Best time last month: an ill heart doesn't do that.",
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
       "t": "Pulse, pressure both arms; heart: noise, louder when STANDING (HCM)?; signs of failure; muscles: strength, calves, fist opens slowly?; height/arm span (Marfan); skin; fundus only if; squat + stand; run the stairs",
       "a": "<b>Pulse 46, strong; no noise; no swelling; muscles normal; after four floors pulse 88, he isn't even breathing hard.</b>",
       "k": "key",
       "min": 1,
       "why": "46 at rest in a runner is a medal, not a warning.",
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
       "tat": 10,
       "a": "<b>Sinus rhythm 46, normal waves in every lead.</b>",
       "k": "key",
       "why": "Slow and otherwise normal: trained heart. NOT normal would be: T waves downwards at the side, left bundle branch block, Q waves.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound again, by an experienced person",
       "tier": 1,
       "tat": 40,
       "a": "<b>Pumping power 61%; chamber slightly big, wall normal; strands 2.1 : 1; relaxes excellently.</b>",
       "k": "key",
       "why": "Over 2 'fulfils' the old measure. But up to 1 in 12 athletes do that, and nearly 1 in 5 have more strands than usual.",
       "sec": "invest"
      },
      {
       "t": "Exercise test to exhaustion with ECG",
       "tier": 2,
       "tat": 40,
       "a": "<b>Far above normal for his age; no extra beats; pumping power rises to 74%.</b>",
       "k": "key",
       "why": "It rises: a trained heart. An ill one would stay flat.",
       "sec": "invest"
      },
      {
       "t": "24-hour ECG with a training session",
       "tier": 1,
       "tat": 1440,
       "a": "<b>38 to 184, no dangerous runs; short pauses of 2.1 s at night.</b>",
       "k": "key",
       "why": "Pauses under 3 s while asleep: normal in runners.",
       "sec": "invest"
      },
      {
       "t": "MRI with contrast, only because he's to compete at the top",
       "tier": 3,
       "tat": 60,
       "a": "<b>No scar.</b>",
       "k": "key",
       "why": "No scar, good power, clean rhythm, healthy family: four times no.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What counts?",
     "q": "Strands 2.1 : 1 and an internet full of deaths. Which findings decide whether he's ill?",
     "sec": "glance",
     "teach": "FOUR QUESTIONS: 1. PUMPS (< 50%?), rises on exertion? 2. SCAR (MRI)? 3. RHYTHM: faint, runs? 4. FAMILY: sudden death, muscle illness? ALL four NO = TRAIT, not an illness (ESC 2023 no longer lists it as one of the heart muscle illnesses). COMMON in: athletes, PREGNANCY (goes back), African descent, kidney illness. ≥ 1 YES: treat THAT.",
     "options": [
      {
       "t": "Pumping power, scar, rhythm and family, not the ratio of the strands",
       "ok": true,
       "why": "Four doors, all four empty.",
       "ref": "LV noncompaction chapter, glance (hypertrabeculation is a trait: LV function, scar, arrhythmia and family history matter), subtitle"
      },
      {
       "t": "The ratio: over 2 is ill",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then up to one in twelve in the team would have to go to hospital."
      },
      {
       "t": "The slow pulse: he needs a pacemaker",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's the pulse of a runner asleep in the sun."
      },
      {
       "t": "His age: young people die suddenly",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "From something. And that's what's been looked for."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablets as a precaution?",
     "q": "The colleague suggests: 'Warfarin and bisoprolol, then we're on the safe side.' What do you say?",
     "sec": "manage",
     "teach": "HEALTHY heart: NO blood thinner (bleeding 1–3%/year), NO beta-blocker, NO defibrillator, NO ban on sport. BLOOD thinner only: atrial fibrillation, CLOT seen, stroke/embolism; (pump < 40%: weigh up). HEART FAILURE tablets when < 50/40%. DEFIBRILLATOR by the usual rules. TOO MUCH treatment is also a mistake.",
     "options": [
      {
       "t": "'The safe side of what? He has no clot, no fibrillation, a strong heart. Every tablet could only harm'",
       "ok": true,
       "why": "Nothing is sometimes the most precise prescription.",
       "ref": "LV noncompaction chapter, subtitle (anticoagulation if AF, prior embolism, LV thrombus; HF therapy for LV dysfunction), glance"
      },
      {
       "t": "'Yes, one never knows'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He'd bleed at the first fall."
      },
      {
       "t": "'Only aspirin'",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Against nothing, with stomach bleeding thrown in."
      },
      {
       "t": "'A defibrillator straight away'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A wire for life, for a word in a report."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Taking it away",
     "q": "How do you tell him so that he believes it and sleeps again?",
     "sec": "pearls",
     "teach": "SHOW him the film: 'Look, that's how a strong heart pumps.' CLEAR sentence, without 'probably': 'You're NOT ill.' EXPLAIN the word: beams. CORRECT the FILE + letter to the team: 'normal variant, fit for sport'. INTERNET: talk about it. FEAR may linger: appointment in 2 weeks, run together with the trainer. CONTROL: one ultrasound in 1–2 years or on complaints.",
     "options": [
      {
       "t": "Show him the film, say clearly 'You're not ill, you may run', and delete the diagnosis in writing",
       "ok": true,
       "why": "He looked at his own heart for a long time. Then he asked: 'Is that me?'",
       "ref": "LV noncompaction chapter, bt note (avoid labelling isolated trabeculation with normal function as disease)"
      },
      {
       "t": "'It's probably nothing, but be careful'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "'Probably' is a word for more sleepless weeks."
      },
      {
       "t": "'Read this article, it says it all'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He has already read more than enough."
      },
      {
       "t": "Say nothing and note 'check in 3 months'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the word stays in his head and the file."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other one",
     "q": "The same week: woman, 34, same finding '2.4 : 1', breathless on the stairs, pumping power 32%. Brother died suddenly at 29. What's different?",
     "sec": "scenarios",
     "teach": "HERE it's an ILLNESS: weak pump + family: treat HEART FAILURE: RAMIPRIL or sacubitril-valsartan (never both), BISOPROLOL, SPIRONOLACTONE, DAPAGLIFLOZIN; contraception talk (tablets harm the baby; pregnancy risky). CLOT? RHYTHM: 24 h. DEFIBRILLATOR if < 35% after 3 months. GENE + ALL first-degree relatives: ECG + ultrasound. IRON, thyroid, ara, birth (peripartum)?",
     "options": [
      {
       "t": "Here the heart's weak and a brother dead: treat heart failure, look for clots and rhythm, examine the family",
       "ok": true,
       "why": "The same strands, another life.",
       "ref": "LV noncompaction chapter, subtitle (treat LV dysfunction, family screening and genetic testing when cardiomyopathy is present)"
      },
      {
       "t": "Nothing, it's a normal variant as in the runner",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Four questions, and here three answer yes."
      },
      {
       "t": "Only a blood thinner",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It doesn't help the pump."
      },
      {
       "t": "Send her running, it strengthens",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Not at 32% and before the rhythm's been checked."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fit for sport?",
     "multi": true,
     "q": "Which of these findings in a young athlete MUST be checked before the next training? Select all that apply.",
     "sec": "ddx",
     "teach": "STOP + CHECK: FAINT DURING exertion (not afterwards standing); T waves DOWN at the side/below; sudden DEATH in the family < 40–50; left bundle branch block, very long QT, delta wave; chest pain on exertion; noise louder on standing. NORMAL: pulse 40–60, tall waves, early lifting, short block 1st degree/Wenckebach asleep. AFTER a virus with chest pain: 3–6 months' break.",
     "options": [
      {
       "t": "A 17-year-old collapses in the middle of a sprint",
       "ok": true,
       "why": "In the middle of it is the dangerous one.",
       "ref": "Athlete screening STANDARD (ESC 2020; International ECG criteria); LV noncompaction chapter, ddx"
      },
      {
       "t": "T waves pointing downwards in the side leads",
       "ok": true,
       "why": "That isn't trained, that's suspicious: thickened muscle.",
       "ref": "International ECG criteria STANDARD; LV noncompaction chapter, ddx (HCM apical)"
      },
      {
       "t": "A sister 'drowned' at 15, although she could swim",
       "ok": true,
       "why": "A rhythm illness can look like drowning.",
       "ref": "Family history STANDARD (channelopathies); LV noncompaction chapter, glance"
      },
      {
       "t": "Pulse 44 at rest, no complaints",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "That's what training's for."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Takes a diagnosis away.</b></li><li>Many strands in the heart are a trait, not an illness, in runners and pregnant women above all.</li><li>Four questions decide: pump, scar, rhythm, family.</li><li>All four fine: no tablets, no ban, and delete the word from the file.</li><li>Weak pump or a sudden death in the family: then treat it seriously and examine the relatives.</li></ul>"
  });

  add({
   "id": "the-thigh-that-turns-to-stone-31m",
   "chapter": "heterotopic-ossification",
   "chapterTitle": "Heterotopic ossification (HO)",
   "title": "The thigh that turns to stone",
   "teaser": "Since falling from the roof nine weeks ago he hasn't felt anything below the navel. That's why nobody complained when the left thigh became thick and hot. The physiotherapist noticed it: 'Yesterday the hip still bent to 100 degrees. Today it stops at 70. As though somebody had put a stone in it.' She wasn't far wrong.",
   "specialty": "Rehabilitation",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Listens to the Physiotherapist",
   "diagnosis": "New bone growing in the muscle (heterotopic ossification) after spinal cord injury",
   "patient": "Man, 31 years, 62 kg",
   "setting": "Rehabilitation ward, JDWNRH",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "92",
    "BP": "112/70",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "After severe injuries of the brain, spinal cord, hip or skin the body sometimes loses its map: it builds bone where muscle should be. At the start it looks like a clot, an infection or a break, and those three must be ruled out first. The X-ray's still empty in the first weeks. If you wait till it's white, you've lost the hip. The first to notice it are those who bend it every day."
   },
   "objectives": [
    {
     "t": "Rule out the three dangerous twins first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it while the X-ray is still empty",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep the joint moving, slow down the bone, and operate at the right time",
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
   "intro": "<p><b>Left hip and thigh swollen, warm, stiff for four days; feels no pain.</b> <b>Paralysed from T10 for nine weeks.</b> Daily enoxaparin 40 mg.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when, which day after the injury (3–12 weeks typical); MOVEMENT: how much less; fever; BREATHLESS, chest pain (clot in the lung!); fall during the transfer, cracking noise (break without pain!); pressure SORE; urine infection; sudden HEADACHE/sweating/pressure high (above T6); blood thinner really given?; earlier: hip operation, burns, brain injury; bleeding; stomach ulcer, kidney (indometacin)",
       "a": "<b>No fall; enoxaparin given daily; no breathlessness; no sore; urine clear; kidney healthy, never an ulcer.</b>",
       "k": "key",
       "min": 1,
       "why": "He can't say 'it hurts'. The signs have to speak for him: warm, thick, stiff.",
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
       "t": "MEASURE both thighs 15 cm above the knee; warm, red, skin; HIP bends how far, end HARD like bone?; knee; feel: firm lump inside the muscle; pulses, foot; SORES at the tailbone/hip bone; calf; leg shorter/twisted (break)?; belly, bladder",
       "a": "<b>Left 5 cm thicker, warm, hardly red; hip bends to 70 degrees with a hard stop; firm lump in front of the hip; no sore; leg not twisted.</b>",
       "k": "key",
       "min": 1,
       "why": "A hard stop: that isn't tight muscle. There's something in the way.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the leg veins, TODAY",
       "tier": 1,
       "tat": 30,
       "a": "<b>All veins open.</b>",
       "k": "key",
       "why": "Swollen leg in a paralysed man: clot until it's disproved. Always first.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the muscle at the same time",
       "tier": 1,
       "tat": 10,
       "a": "<b>In the hip muscle a shell-like zone with bright flakes, soft in the middle.</b>",
       "k": "key",
       "why": "The ultrasound sees it weeks before the X-ray. It costs two minutes more.",
       "sec": "invest"
      },
      {
       "t": "X-ray pelvis and thigh",
       "tier": 1,
       "tat": 20,
       "a": "<b>No break; no bone in the muscle yet.</b>",
       "k": "key",
       "why": "Empty isn't no: the lime only comes after 3–6 weeks.",
       "sec": "invest"
      },
      {
       "t": "Alkaline phosphatase, CRP, blood count, CK",
       "tier": 1,
       "tat": 60,
       "a": "<b>ALP 310 (up to 120); CRP 22; white cells 8,400; CK 680.</b>",
       "k": "key",
       "why": "The bone factory's running (ALP), but no pus: that'd be CRP over 100.",
       "sec": "invest"
      },
      {
       "t": "Bone scan (abroad), only if unclear",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Shows it early, also whether it's 'ripe'. Here the ultrasound was enough.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Thick and warm",
     "q": "Swollen, warm leg in a paralysed man, 37.9 °C. In which order do you think?",
     "sec": "ddx",
     "teach": "1. CLOT: ultrasound TODAY (12% despite prevention). 2. INFECTION: joint/bone/sore: CRP, needle into the joint if unsure. 3. BREAK without pain: X-ray (thin bones!). 4. BLEEDING into the muscle (blood thinner): Hb. 5. BONE in the muscle: 3–12 weeks after, HIP most often, stiff, ALP high. SEVERAL together happen! PRESSURE sore from the stiff hip.",
     "options": [
      {
       "t": "Clot, infection, break and bleeding first, and at the same time look for new bone in the muscle",
       "ok": true,
       "why": "Four dangerous ones go through the door first.",
       "ref": "Heterotopic ossification chapter, scenarios (SCI, swollen warm thigh: Doppler first), ddx"
      },
      {
       "t": "Antibiotics for a skin infection",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "CRP 22, hardly red, no wound."
      },
      {
       "t": "Raise the leg and wait",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "If it's a clot, waiting's the worst idea."
      },
      {
       "t": "Enoxaparin 60 mg twice daily without an ultrasound",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "If it's a bleed, that'd be petrol."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Empty X-ray",
     "q": "The report says: 'No pathological finding.' The houseman wants to close the case. What do you say?",
     "sec": "invest",
     "teach": "TIME: ULTRASOUND + bone scan positive from week 1–2; X-RAY only week 3–6; CT for the operation. ALP rises early (> 2 ×), falls when RIPE. REPEAT the X-ray after 3 weeks. BROOKER 1–4: islands → bridge. CHILDREN + big toes crooked + lumps after knocks/injections: FOP: NEVER cut/inject! AFTER a kick in the muscle: 'myositis ossificans': edge bony outside; cancer: inside.",
     "options": [
      {
       "t": "'It's too early for the X-ray. The ultrasound and the ALP show it. Again in three weeks'",
       "ok": true,
       "why": "Three weeks later it was white as chalk.",
       "ref": "Heterotopic ossification chapter, subtitle (ultrasound or bone scan early; X-ray positive after 3–6 weeks), glance"
      },
      {
       "t": "'All right then, case closed'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then the hip closes along with the case."
      },
      {
       "t": "'Then a sample from the lump'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It looks like cancer under the microscope and bleeds."
      },
      {
       "t": "'MRI every week'",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It costs a lot and changes nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Slow it down",
     "multi": true,
     "q": "What do you do now, in the first weeks? Select all that apply.",
     "sec": "manage",
     "teach": "MOVE daily, GENTLY to the stop, never force (tears = more bone). INDOMETACIN 25 mg × 3 (75 mg/day) 3–6 weeks + OMEPRAZOLE; NOT with kidney illness, ulcer, fresh fracture that must heal; enoxaparin + NSAID = bleeding: weigh. POSITION, skin check 2 × daily, special cushion. RADIATION 7–8 Gy once: high risk/no NSAID. ETIDRONATE formerly.",
     "options": [
      {
       "t": "Move the hip gently twice a day up to the stop, but never by force",
       "ok": true,
       "why": "Lose no degree, tear no fibre.",
       "ref": "Heterotopic ossification chapter, subtitle (gentle range-of-motion physiotherapy), bt note (daily range of motion)"
      },
      {
       "t": "Indometacin with omeprazole for some weeks, after a look at kidney, stomach and blood thinner",
       "ok": true,
       "why": "It's cheap, and it slows down the bone builders.",
       "ref": "Heterotopic ossification chapter, glance (indomethacin), drugs (omeprazole protection); treatment dose STANDARD"
      },
      {
       "t": "Look at his skin twice a day, new cushion for the crooked sitting position",
       "ok": true,
       "why": "A stiff hip makes pressure in new places.",
       "ref": "Heterotopic ossification chapter, complications (pressure ulcers)"
      },
      {
       "t": "Bend the hip forcibly under anaesthetic",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It tears muscle and breaks thin bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to cut?",
     "q": "Seven months later: hip stuck at 40 degrees, he can't sit upright in the wheelchair. 'Please cut it out!' What do you say?",
     "sec": "conflicts",
     "teach": "OPERATION only if FUNCTION suffers: sitting, washing, sores, nerve. WHEN: RIPE: edge clear on the X-ray, ALP normal, usually 6–12+ months; newer data: earlier possible if well defined. CT: vessels, nerves. BLEEDS a lot: blood ready. AFTERWARDS at once: RADIATION 7 Gy within 72 h or INDOMETACIN + moving from day 1; otherwise back in up to 1 of 2.",
     "options": [
      {
       "t": "'Yes, as soon as it's ripe: X-ray with clear edges and ALP normal. And afterwards protection straight away, so that it doesn't grow again'",
       "ok": true,
       "why": "He wants to sit at the table at Losar. That's a date you can plan with.",
       "ref": "Heterotopic ossification chapter, subtitle (excision once mature, 6–12+ months, for functional limitation, followed by prophylaxis)"
      },
      {
       "t": "'Cut it out at once' (in week nine)",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Unripe bone comes back angrier."
      },
      {
       "t": "'Never, it always comes back'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "With protection mostly not."
      },
      {
       "t": "'You're sitting in a wheelchair anyway'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Exactly for that he needs a hip that bends."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the next one",
     "q": "Tomorrow a man of 66 is getting a new hip. On the other side bone grew in after the first operation. What do you suggest?",
     "sec": "glance",
     "teach": "HIGH RISK: earlier such bone, both-sided severe arthrosis/man, hip socket break, Bechterew, burns, brain/spinal injury. PREVENTION: INDOMETACIN 50 mg × 2 (or 25 × 3) for 7 DAYS (–14) + omeprazole; OR RADIATION 7 Gy ONCE, < 24 h before–72 h after. NOT both routinely. KIDNEY < 60, ulcer, blood thinner: radiation. Gentle with tissue, rinse bone dust.",
     "options": [
      {
       "t": "Indometacin 50 mg twice daily for seven days with stomach protection, or a single radiation if kidney or stomach forbid it",
       "ok": true,
       "why": "Seven days of tablets against a stiff life.",
       "ref": "Heterotopic ossification chapter, subtitle (indomethacin 50 mg twice daily for 7 days; single-dose radiotherapy 7 Gy), glance"
      },
      {
       "t": "Calcium-free diet",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The body fetches its lime from elsewhere."
      },
      {
       "t": "Immobilise for six weeks",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then it stiffens, with or without bone."
      },
      {
       "t": "Nothing, lightning doesn't strike twice",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "In this man it does, in up to every second."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Listens to the physiotherapist.</b></li><li>Swollen, warm, stiff joint weeks after a spinal, brain or hip injury: clot, infection, break first, then think of new bone.</li><li>Ultrasound and ALP show it early. The X-ray's empty for the first weeks.</li><li>Move gently every day, indometacin with stomach protection, watch the skin.</li><li>Cut only when it's ripe and function suffers, and protect straight afterwards.</li></ul>"
  });

  add({
   "id": "eleven-tests-and-one-finger-17f",
   "chapter": "slipping-rib-syndrome",
   "chapterTitle": "Slipping rib syndrome",
   "title": "Eleven tests and one finger",
   "teaser": "Two ultrasounds, a camera into the stomach, a CT, a heart ECG, three pregnancy tests. Everything normal. 'It clicks,' she says, 'when I draw the bow.' The last doctor wrote 'exam stress'. You ask if you may put your fingers under her ribs. She nods. You hook and pull. She screams, and then she laughs with tears in her eyes: 'That's it! That's IT!'",
   "specialty": "Chest wall",
   "hue": 270,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hooks the Rib",
   "diagnosis": "Slipping rib syndrome",
   "patient": "Girl, 17 years, 51 kg",
   "setting": "BHU, Paro",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "108/66",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "The lowest ribs don't hold on to the breastbone but to each other, with a bit of fibre. If this tears, one slips under the next and pinches the nerve that lies there. No blood test sees that, no CT, because a CT lies still. The illness only exists in movement. And it's proved with the oldest instrument in medicine, which even a BHU has ten of."
   },
   "objectives": [
    {
     "t": "Tell pain in the wall from pain inside",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do the hooking test properly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat in steps, and give her back her credibility",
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
   "intro": "<p><b>Stabbing pain at the lower left edge of the ribs for a year, then a dull ache for hours.</b> <b>Eleven tests without a finding.</b> Archer; has given up competing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE with ONE finger?; stabs then dull; CLICK?; TRIGGERS: twist, bend, cough, lying on the side, bow; since: blow, cough, sport, pregnancy; EATING, stool, periods (inside!); weight, fever, vomiting, blood; breathless, faint, racing on exertion; skin rash (zoster); night; mood, school, pressure at home; tests so far; painkillers; pregnant?",
       "a": "<b>One finger on the left edge of the ribs; clicks when drawing the bow and rolling over in bed; nothing to do with eating or period; weight steady; began after a fall in the field.</b>",
       "k": "key",
       "min": 1,
       "why": "One finger, one click, one movement. The gut can't click.",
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
       "t": "CARNETT: lift the head while you press: pain MORE = wall; HOOKING: fingers under the edge, pull forwards, BOTH sides: compare; feel along each rib; spine; lungs, belly, spleen; skin: rash?; shoulder blade, posture; breathing deep",
       "a": "<b>Carnett: more; hooking on the left: click and exactly HER pain, right nothing; spleen not felt; skin clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Exactly her pain, on one side only: that's the diagnosis. Now, not after test twelve.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lay out all eleven results",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal, 14 months.</b>",
       "k": "key",
       "why": "Each one says what it isn't. Nobody had touched the place that hurts.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound while MOVING: lift the head, press, twist",
       "tier": 1,
       "tat": 15,
       "a": "<b>The tenth rib tip slides under the ninth, back with a click.</b>",
       "k": "key",
       "why": "A film instead of a photo. Useful for doubters, not a must.",
       "sec": "invest"
      },
      {
       "t": "A numbing injection at the nerve under the rib",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pain gone within five minutes, for six hours.</b>",
       "k": "key",
       "why": "Test and treatment in one: whatever becomes numb, that's where it was.",
       "sec": "invest"
      },
      {
       "t": "Another CT",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "She's 17 and lies still inside it. Radiation for nothing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Wall or inside?",
     "q": "Pain at the edge of the ribs, everything inside normal. How do you separate the wall from the inside in one minute?",
     "sec": "presentation",
     "teach": "WALL: ONE finger, movement, CARNETT more pain when lifting the head, not related to food/stool. CAUSES: SLIPPING RIB (8–10, click), nerve trapped in the belly muscle (ACNES: 2 cm spot, cold skin), COSTOCHONDRITIS (2–5, front), rib break (cough), ZOSTER before the rash, hernia, back. INSIDE: gallbladder, stomach, spleen, lung, heart. RED: fever, weight, night, breathless.",
     "options": [
      {
       "t": "Press on the spot and let her lift her head: more pain means wall. Then hook the ribs",
       "ok": true,
       "why": "Two moves, twenty seconds, fourteen months late.",
       "ref": "Slipping rib chapter, subtitle (Carnett's sign; hooking manoeuvre is diagnostic), glance"
      },
      {
       "t": "A camera into the bowel as test twelve",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The bowel doesn't click when you draw a bow."
      },
      {
       "t": "Omeprazole for eight weeks",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The pain doesn't know when she's eating."
      },
      {
       "t": "'It's stress'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Stress doesn't jump back with a click."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hook",
     "q": "How do you do the test so that it counts, and doesn't harm her?",
     "sec": "glance",
     "teach": "EXPLAIN + consent, companion present. LYING/half sitting, knees bent, belly loose. FINGERS hooked under the EDGE (8th–10th rib), pull gently FORWARDS + UP. POSITIVE: exactly HER pain ± click. BOTH sides. NOT after a fresh accident (rib/SPLEEN: ultrasound first!). ONCE is enough: it hurts. SAY it: 'I believe you, and I've found it.'",
     "options": [
      {
       "t": "Ask, let her lie with bent knees, hook under the edge, pull gently forwards, compare sides, once",
       "ok": true,
       "why": "The healthy side first. Then she knows what's coming.",
       "ref": "Slipping rib chapter, subtitle (hook fingers under the lower costal margin and pull anteriorly)"
      },
      {
       "t": "Press the breastbone hard with your fist",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That's testing another illness."
      },
      {
       "t": "Pull ten times, to be quite sure",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Once was more than sure, and it hurts."
      },
      {
       "t": "Not at all, it might hurt",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It's been hurting for a year. One second gives it a name."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first step",
     "multi": true,
     "q": "What do you begin with? Select all that apply.",
     "sec": "manage",
     "teach": "1. NAME + explain: half of the treatment. 2. PHYSIO: core, breathing, posture, shoulder blade; BOW: lighter, other side/form, pause 4–6 weeks. 3. PAIN: heat, IBUPROFEN 400 mg × 3 short with food, DICLOFENAC gel, LIDOCAINE patch. 4. NOT opioids. 8–12 weeks. SCHOOL letter. REFUTE stress, but ask how she's been doing in this year.",
     "options": [
      {
       "t": "Draw the picture for her: 'This rib's slipping under that one, and here's the nerve'",
       "ok": true,
       "why": "She took a photo of the drawing and sent it to her mother.",
       "ref": "Slipping rib chapter, manage (explanation and reassurance: often a relief after years)"
      },
      {
       "t": "Physiotherapy for belly, back and shoulder blade, and a lighter bow for some weeks",
       "ok": true,
       "why": "Muscles hold what the fibre no longer holds.",
       "ref": "Slipping rib chapter, glance (physiotherapy), bt note (archery and farm work)"
      },
      {
       "t": "Ibuprofen 400 mg with food on bad days, or a gel on the spot",
       "ok": true,
       "why": "It's meant for days, not for years.",
       "ref": "Slipping rib chapter, subtitle (simple analgesia, NSAIDs, topical agents); dose STANDARD"
      },
      {
       "t": "Tramadol daily",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A dependence for a piece of fibre."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it stays",
     "q": "Three months later: better, but the bow's still out of the question. What's the next step?",
     "sec": "followup",
     "teach": "STEP 2: INJECTION at the intercostal nerve: LIDOCAINE/bupivacaine ± cortisone, ultrasound, under the lower edge of the rib: helps weeks–months; danger: AIR in the chest. STEP 3: OPERATION: tip of cartilage out or ribs tied together/plate: 70–90% satisfied; recurrence possible. TAPE. WHO: chest/children's surgeon who knows it. BEFORE: test numbing positive.",
     "options": [
      {
       "t": "A nerve injection with ultrasound, and if it helps only briefly: talk about the small operation",
       "ok": true,
       "why": "Whoever's numb and laughing has the right rib.",
       "ref": "Slipping rib chapter, subtitle (intercostal nerve block; excision or stabilisation for persistent disabling pain)"
      },
      {
       "t": "Start again from the beginning with the tests",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Number twelve to twenty-two."
      },
      {
       "t": "'You'll have to live with it'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There are two steps left."
      },
      {
       "t": "Take the whole rib out straight away",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "First come the smaller steps."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not every rib is harmless",
     "q": "Which of these four with pain at the left edge of the ribs must NOT be hooked but needs an ultrasound of the belly today?",
     "sec": "ddx",
     "teach": "SPLEEN: fell/kicked TODAY or up to 2 weeks ago, pain at the left ribs + left SHOULDER, pale, pulse: ULTRASOUND NOW, 2 veins, blood. GLANDULAR fever + pain on the left: burst spleen! LUNG: breathless, stabs on breathing, pill/leg: clot. ZOSTER: burning in a belt, 2 days later blisters: ACICLOVIR. HEART: older, exertion. WOMAN: kidney, pregnancy.",
     "options": [
      {
       "t": "Boy, 15, fell off his bike yesterday on to the handlebars, left shoulder hurts too, pulse 118",
       "ok": true,
       "why": "Spleen. Hands off the ribs, ultrasound, veins.",
       "ref": "Splenic injury STANDARD (ATLS); Slipping rib chapter, ddx (rib fracture and other causes)"
      },
      {
       "t": "Woman, 40, clicks when hoeing, one finger",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "In her the ribs may be hooked."
      },
      {
       "t": "Man, 66, burning in a belt for two days, three blisters since today",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That's zoster: aciclovir today."
      },
      {
       "t": "Girl, 13, swimmer, clicks when turning",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "It's got the same name as in our archer."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hooks the rib.</b></li><li>Stabbing at the edge of the ribs, a click, on twisting and bending, everything inside normal: slipping rib.</li><li>Carnett: more pain when lifting the head means wall. Then hook, gently, once, compare sides.</li><li>Give it a name, physiotherapy, lighter load, gel. Then injection, last of all the small operation.</li><li>After a fall don't hook: the spleen first. And never write 'stress' where nobody has felt.</li></ul>"
  });

  add({
   "id": "something-moves-on-the-screen-27f",
   "chapter": "soil-transmitted-helminths-adult",
   "chapterTitle": "Soil-transmitted helminths in adults (roundworm, hookworm, whipworm)",
   "title": "Something moves on the screen",
   "teaser": "You're looking for a gallstone. She has the pain for it, the fever, the slightly yellow eyes. Instead a long, pale tube lies in the bile duct, with a second line inside it, like railway tracks. You hold the probe still, because you think you're trembling. You aren't. The railway track is bending.",
   "specialty": "Gut infection",
   "hue": 40,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Holds the Probe Still",
   "diagnosis": "Roundworm in the bile duct (biliary ascariasis) in pregnancy",
   "patient": "Woman, 27 years, 48 kg, 22 weeks pregnant",
   "setting": "Emergency room, Samtse General Hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "108",
    "BP": "104/62",
    "SpO2": "98%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "A roundworm lives in the gut and likes narrow holes. Normally it stays put. But when it gets restless, through fever, hunger, or too little medicine, it starts wandering, and the exit of the bile duct is just the right size. There it brings germs with it. Most turn round again, if the gut's calm and one's patient. And here two are waiting with you, not one."
   },
   "objectives": [
    {
     "t": "Recognise a worm in the bile duct, and its infection",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose what's safe for mother and child",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get her iron up and close the circle for the family",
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
   "intro": "<p><b>Cramps under the right ribs for two days, vomiting, fever since last night.</b> <b>Vomited a worm yesterday, 'as long as a pencil'.</b> Hasn't dared to tell anybody.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WORM passed/vomited (out of MOUTH/nose)?; pain cramps, fever, chills, yellow, urine dark, ITCHING (pregnancy liver!); WEEK of pregnancy, child moving, bleeding, contractions; deworming when; barefoot, latrine, field manured; children with worms; COUGH/wheeze weeks ago (migration); pale, breathless, eating EARTH; gallstones; earlier belly operations; steroids",
       "a": "<b>22 weeks, child moving; never dewormed in this pregnancy; two children with 'big bellies'; eats clay secretly; no itching.</b>",
       "k": "key",
       "min": 1,
       "why": "She's ashamed of the worm. The sentence 'That's very common' opens the rest of the history.",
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
       "t": "Yellow, pale; right upper: pain when breathing in; belly: hard?, lump of worms, gut sounds; womb: height = weeks, contractions, child's HEART; pressure, refill, clear in the head; lungs; legs; nails spoon-shaped; weight",
       "a": "<b>Eyes slightly yellow; very pale; pain at the upper right, belly soft; womb at the navel; child's heart 148.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever + yellow + pain: infected bile duct. But pressure and head are clear.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the belly AND the child",
       "tier": 1,
       "tat": 20,
       "a": "<b>Long moving double line without a shadow in the 9 mm wide bile duct; gallbladder without a stone; child 22 weeks, well.</b>",
       "k": "key",
       "why": "A stone throws a shadow and lies still. This one doesn't, and doesn't.",
       "sec": "invest"
      },
      {
       "t": "Liver values, bilirubin, lipase, white cells",
       "tier": 1,
       "tat": 60,
       "a": "<b>Bilirubin 3.2, ALP 260, ALT 88; lipase 44; white cells 15,900, eosinophils 9%.</b>",
       "k": "key",
       "why": "Lipase normal: the pancreas is still spared. The worm could turn off there too.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, ferritin",
       "tier": 1,
       "tat": 60,
       "a": "<b>7.4; 5.</b>",
       "k": "key",
       "why": "Under 7–8 in pregnancy: dangerous at birth. Hookworm drinks along.",
       "sec": "invest"
      },
      {
       "t": "Stool under the microscope",
       "tier": 1,
       "tat": 60,
       "a": "<b>Many roundworm eggs, some hookworm eggs.</b>",
       "k": "key",
       "why": "Two kinds, one tablet later. Do count them.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Taken before the antibiotic.</b>",
       "k": "key",
       "why": "The worm carries gut germs into the bile.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stone or worm?",
     "q": "A long double line without a shadow that moves, in the bile duct. What is it, and what's urgent about it?",
     "sec": "presentation",
     "teach": "WORM in the bile duct: line/tube WITHOUT shadow, bends; more often in WOMEN, PREGNANCY (duct relaxed), after gallbladder operation. DANGER: INFECTION (fever, yellow, pain; + shock, confused), PANCREAS, liver abscess. OTHERS: stone (shadow), FLUKE (raw fish; small), cancer. PREGNANT + itching + ALT: cholestasis; + pressure: HELLP.",
     "options": [
      {
       "t": "A roundworm in the bile duct with an infection: the infection's what's urgent",
       "ok": true,
       "why": "The most common long tenant there is, in the wrong room.",
       "ref": "Soil-transmitted helminths chapter, subtitle (biliary ascariasis: biliary colic, cholangitis; worms seen on ultrasound), glance"
      },
      {
       "t": "A gallstone: operate tonight",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It has no shadow, and it's waving."
      },
      {
       "t": "Pregnancy cholestasis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "No itching, but fever and a tenant."
      },
      {
       "t": "A mistake of the machine",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Machine mistakes don't bend and wave."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "22 weeks, 38.4 °C, bilirubin 3.2, 48 kg. What do you give tonight? Select all that apply.",
     "sec": "manage",
     "teach": "INFECTION: CEFTRIAXONE 2 g i.v. daily (safe), + METRONIDAZOLE 500 mg × 3. CRAMP: HYOSCINE butylbromide 20 mg i.v. FLUID, nothing/clear by mouth 24 h, left side. PARACETAMOL. NO NSAID (> 20 weeks: child's kidney; > 28: duct). HOURLY: pressure, head, urine, contractions, child's heart. WORSE/no better in 24–48 h: ERCP (lead apron, little X-ray): pull the worm.",
     "options": [
      {
       "t": "Ceftriaxone 2 g into the vein, after the blood culture",
       "ok": true,
       "why": "Safe for the child, deadly for gut germs.",
       "ref": "Soil-transmitted helminths chapter, glance (biliary ascariasis may need ERCP); cholangitis in pregnancy STANDARD (TG18)"
      },
      {
       "t": "Hyoscine butylbromide 20 mg into the vein and paracetamol against the cramps",
       "ok": true,
       "why": "If the gate relaxes, the guest often leaves by himself.",
       "ref": "Biliary ascariasis conservative care STANDARD; paracetamol in pregnancy STANDARD"
      },
      {
       "t": "Watch her and the child hourly, ring the endoscopist now",
       "ok": true,
       "why": "If she isn't better in a day or two, it's pulled out.",
       "ref": "Soil-transmitted helminths chapter, subtitle (ERCP extraction if the worm persists or there is cholangitis)"
      },
      {
       "t": "Diclofenac 75 mg into the muscle",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "From week 20 on it harms the child's kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And the worm tablet?",
     "q": "The nurse is holding albendazole. 'In pregnancy? And now?' What do you say?",
     "sec": "drugs",
     "teach": "NOT in the first 12 WEEKS. From week 13 allowed: ALBENDAZOLE 400 mg ONCE (or mebendazole 500 mg). WHEN: after the acute days, when she's eating/worm has left the duct: a worm PARALYSED in the duct stays lying there, dies, becomes a STONE. MANY worms: 400 mg × 3 days. HOOKWORM too. CHECK ultrasound after 3–7 days, 3 weeks; stool. HUSBAND + children the same day.",
     "options": [
      {
       "t": "'Yes, she's past week 12. But only in a few days, when the pain's gone and the worm's out of the duct: 400 mg once'",
       "ok": true,
       "why": "A dead worm in the duct would be a plug.",
       "ref": "Soil-transmitted helminths chapter, glance (avoid in first trimester), subtitle (albendazole 400 mg single dose; 2nd or 3rd trimester); timing STANDARD"
      },
      {
       "t": "'Never in pregnancy'",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "After week 12 WHO recommends it."
      },
      {
       "t": "'Now, at once, 400 mg'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It'd paralyse him right in the doorway."
      },
      {
       "t": "'4,000 mg, so that it's certain'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "One nought too many: ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Haemoglobin 7.4",
     "q": "The third day: no fever, worm gone, she's eating. Now to the 7.4 in week 22. What do you do?",
     "sec": "complications",
     "teach": "IRON lack from HOOKWORM + pregnancy + little meat + CLAY (binds iron). WEEK 13–34 + Hb 7–10: iron by mouth 100–120 mg/day + folic acid; badly tolerated/< 8/late: IRON INTO THE VEIN: need = 48 × (11 − 7.4) × 2.4 + 500 = ~915 mg → IRON SUCROSE 200 mg × 5, at most 3 × a week, never more at once; begin when the infection is over. BLOOD: < 7 near birth/unwell/< 5–6. NOT with tea/clay. CHECK 4 weeks: +2.",
     "options": [
      {
       "t": "Once the infection is over, iron sucrose into the vein, 200 mg five times, at most three a week; folic acid, worm tablets, check in four weeks",
       "ok": true,
       "why": "The birth's in four months. By then the store must be full.",
       "ref": "Soil-transmitted helminths chapter, subtitle (hookworm: major cause of anaemia in pregnancy; treat iron deficiency); iron dose STANDARD (Ganzoni; WHO/FOGSI)"
      },
      {
       "t": "Two bags of blood at once",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "She's stable, there are 18 weeks left, and there's iron."
      },
      {
       "t": "A little more spinach",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For that she'd have to eat a field."
      },
      {
       "t": "Iron tablets with her butter tea",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Tea and clay hold on to the iron."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The house in the field",
     "q": "She's going home. What stops the next worm?",
     "sec": "followup",
     "teach": "SAME day ALL: husband, children > 12 months (12–24 months: 200 mg; > 2 y: 400 mg), then every 6 MONTHS in school. LATRINE used, field: fresh human manure NO (eggs live for YEARS). HANDS with soap before cooking + after latrine; vegetables washed/cooked; SHOES in the field (hookworm). CLAY: iron stops the craving. SHAME: 'one in five people in the world'.",
     "options": [
      {
       "t": "Deworm the whole family on the same day, latrine and soap, shoes in the field, no fresh human manure on the vegetables",
       "ok": true,
       "why": "A tablet empties the gut. Only the latrine empties the garden.",
       "ref": "Soil-transmitted helminths chapter, glance (prevent with WASH, footwear, periodic deworming), subtitle"
      },
      {
       "t": "Only her: she was the one who was ill",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The two big bellies at home are full."
      },
      {
       "t": "Albendazole every week for ever",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "And tomorrow new eggs from the garden."
      },
      {
       "t": "Boil the clay before eating it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Better to ask why she's eating it: iron."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Holds the probe still.</b></li><li>Fever, yellow eyes and pain on the right, with a moving double line without a shadow: roundworm in the bile duct.</li><li>First treat the infection, relax, watch. If it isn't better in one or two days: pull it out by endoscope.</li><li>Albendazole from week 13, but only when the worm's out of the duct.</li><li>Iron for the mother, the tablet for the whole family, and a latrine for the garden.</li></ul>"
  });
})();
