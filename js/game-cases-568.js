/* Clinical Quest cases, set 568 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "three-times-in-the-heart-room-49f",
   "chapter": "oesophageal-motility-disorders",
   "chapterTitle": "Oesophageal motility disorders (spasm, hypercontractile oesophagus, ineffective motility)",
   "title": "Three times in the heart room",
   "teaser": "Three nights in the emergency room, three normal ECGs, one catheter with vessels like a twenty-year-old's. 'Your heart is perfect,' says the cardiologist. That makes her cry. Because the pain comes back that same night, as if somebody were wringing out a cloth behind her breastbone.",
   "specialty": "Gullet and stomach",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads the Pill Box",
   "diagnosis": "Spasm of the gullet caused by opioid tablets",
   "patient": "Woman, 49 years, 60 kg",
   "setting": "Medical clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "124/78",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The gullet is a muscle that should push in one wave. If it cramps all at once, it hurts exactly like the heart, because both report through the same wire. After 'not the heart' the work begins, not ends. And often the answer lies in the patient's handbag."
   },
   "objectives": [
    {
     "t": "First the heart, then the gullet, in order",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read food that sticks: solids only or liquids too",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look for the medicine that causes it",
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
   "intro": "<p><b>Squeezing pain behind the breastbone, minutes to an hour, often with cold drinks or at night.</b> <b>Rice AND water get stuck, not every time.</b> Heart catheter normal two months ago.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: on EFFORT or with eating, cold, lying down?; how long; sweat, arm; what sticks: only SOLID (narrowing) or LIQUID too (movement)?; always or now and then?; getting worse, WEIGHT, blood, vomiting at night; heartburn; allergy, asthma (EoE); hands white in the cold (scleroderma); ALL medicines, especially PAINKILLERS",
       "a": "<b>Never on effort; solid and liquid, on some days only; no weight lost; tramadol 100 mg three times a day for two years because of her back; it began about six months after that.</b>",
       "k": "key",
       "min": 1,
       "why": "She didn't mention the tramadol: 'That's for the back.' Ask for the box.",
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
       "t": "Chest pressing painful?; heart, lungs; neck nodes; belly; skin, fingers (tight, white); mouth (thrush, dry); weight; swallow a glass of water in front of you",
       "a": "<b>Everything normal; swallows water, stops, presses her hand on her chest, waits a minute, goes on.</b>",
       "k": "key",
       "min": 1,
       "why": "One glass of water shows more than ten pages of file.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, troponin in the attack",
       "tier": 1,
       "tat": 60,
       "a": "<b>Both normal, three times.</b>",
       "k": "key",
       "why": "The heart first. Always. Also in a woman who 'has it every week'.",
       "sec": "invest"
      },
      {
       "t": "Look into the gullet WITH tissue samples, even if it looks normal",
       "tier": 2,
       "tat": 1440,
       "a": "<b>No narrowing, no tumour; samples: no eosinophils.</b>",
       "k": "key",
       "why": "Allergic inflammation is only seen in the samples. At least six.",
       "sec": "invest"
      },
      {
       "t": "X-ray while swallowing contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>Corkscrew for some seconds, then normal; the lower gate opens.</b>",
       "k": "key",
       "why": "A gate that never opens and a wide gullet above would be achalasia.",
       "sec": "invest"
      },
      {
       "t": "Pressure measurement in the gullet (abroad or when available)",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Too early and far too strong contractions; the gate relaxes, a little late.</b>",
       "k": "key",
       "why": "Spasm. Measure it WITHOUT opioids if possible: they make precisely this picture.",
       "sec": "invest"
      },
      {
       "t": "Acid blocker for 8 weeks as a trial",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Heartburn gone, the cramps remained.</b>",
       "k": "key",
       "why": "Acid can trigger spasm. That was worth trying.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What gets stuck?",
     "q": "Rice and water both stick, on some days only, for a year, without losing weight. What does that tell you?",
     "sec": "presentation",
     "teach": "SOLID only, getting worse = NARROW: scar, ring, CANCER. SOLID + LIQUID from the start = MOVEMENT. NOW AND THEN = spasm, ring. ALWAYS, food comes back at night, weight falls = ACHALASIA. YOUNG, allergic, meat stuck = EoE. CAN'T START to swallow, coughs = throat, nerves. WEIGHT down, blood, > 50 new = camera within 2 WEEKS.",
     "options": [
      {
       "t": "Liquid too, from the start and only sometimes: it's the movement, not a narrowing",
       "ok": true,
       "why": "One question separates the plumber from the electrician.",
       "ref": "Motility chapter, subtitle (solids and liquids), presentation; ddx"
      },
      {
       "t": "Cancer",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then solids first, every time, and she'd be thinner. The camera has seen nothing."
      },
      {
       "t": "She's anxious",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Anxious people have spasm too. The X-ray shows it."
      },
      {
       "t": "Achalasia",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The gate opens, and the gullet isn't wide."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The box",
     "q": "You ask to see all her medicines. Which one catches your eye?",
     "sec": "populations",
     "teach": "OPIOIDS (tramadol, codeine, morphine) for months: up to 1 in 4 get a gullet that CRAMPS or a gate that opens badly: like spasm or achalasia. OFTEN GONE when stopped. ALSO: gut slow, more pain (!). TABLETS that burn: doxycycline, potassium, alendronate, iron: with a glass of water, upright. RELAX the gate: nitrates, nifedipine.",
     "options": [
      {
       "t": "Tramadol 300 mg a day: opioids can cause exactly these cramps",
       "ok": true,
       "why": "It began six months after the first tablet.",
       "ref": "Motility chapter, populations (opioid-induced oesophageal dysfunction), subtitle"
      },
      {
       "t": "Omeprazole",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It's helped the heartburn and doesn't cause cramps."
      },
      {
       "t": "Vitamin D",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It has nothing to do with it."
      },
      {
       "t": "None: tablets for the back have nothing to do with the gullet",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A tablet goes through the whole body."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How to stop?",
     "q": "She's afraid: 'Without tramadol I can't get out of bed.' How do you do it?",
     "sec": "manage",
     "teach": "NEVER STOP SUDDENLY: sweat, trembling, diarrhoea, FITS possible. DOWN by 50 mg every 1–2 WEEKS: 300 → 0 in about 6–12 weeks. INSTEAD: paracetamol 1 g × 3, MOVEMENT for the back, warmth. NOT TOGETHER: tramadol + amitriptyline/fluoxetine: fits, serotonin poisoning. Relapse: hold the step, don't scold.",
     "options": [
      {
       "t": "Down by 50 mg every one to two weeks, paracetamol and back exercises at the same time",
       "ok": true,
       "why": "Slowly, and with something in her hand instead.",
       "ref": "Motility chapter, populations (reduce opioids); tapering STANDARD"
      },
      {
       "t": "Throw it all away tonight",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Withdrawal and perhaps a fit."
      },
      {
       "t": "Add amitriptyline 25 mg today and keep the tramadol",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Together they can cause fits and poisoning."
      },
      {
       "t": "Morphine instead of tramadol",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The same cramp, only stronger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until it's better",
     "q": "Six weeks later, tramadol nearly gone, cramps half as frequent. What helps against the rest?",
     "sec": "drugs",
     "teach": "LUKEWARM, slowly, small bites, no ice water; peppermint. ACID: omeprazole 20–40 mg. CRAMP: DILTIAZEM 60 mg or NIFEDIPINE 10 mg to swallow 30 min before meals (pressure, headache, swollen legs!). PAIN nerve calm: AMITRIPTYLINE 10–25 mg at night, only AFTER tramadol. LAST: botulinum, cutting the muscle (POEM): only if proven WITHOUT opioids.",
     "options": [
      {
       "t": "Lukewarm small meals, diltiazem 60 mg before eating, and amitriptyline 10 mg at night once tramadol is out",
       "ok": true,
       "why": "Conservative first, one thing after another.",
       "ref": "Motility chapter, manage (conservative first), drugs; subtitle (relaxants, neuromodulators)"
      },
      {
       "t": "Cut the muscle now (POEM)",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The cause is just leaving. A cut can't be undone."
      },
      {
       "t": "Diltiazem 600 mg before eating",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times too much: the heart stands still."
      },
      {
       "t": "Another heart catheter",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The vessels were clean two months ago, and the pain pattern is explained."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four who can't swallow",
     "multi": true,
     "q": "Four others in the clinic. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "> 50, solids stick, −6 kg: CAMERA within 2 weeks: cancer. YOUNG man, meat stuck, asthma: camera + SAMPLES: EoE: budesonide to swallow/PPI. WHITE fingers, tight skin, heartburn: scleroderma: weak gullet: strong acid blocker, sleep raised. FOOD comes back at night, wide gullet: achalasia. SWEAT + arm + effort: HEART first.",
     "options": [
      {
       "t": "Man, 63, rice gets stuck more every week, 6 kg lost: camera within two weeks",
       "ok": true,
       "why": "It's cancer until you've seen it isn't.",
       "ref": "Motility chapter, ddx (cancer, stricture); 2-week rule STANDARD (NICE NG12)"
      },
      {
       "t": "Man, 24, asthma, meat stuck twice: camera with samples even if everything looks healthy",
       "ok": true,
       "why": "Without samples allergic inflammation is overlooked.",
       "ref": "Motility chapter, pearls (no biopsies: missed EoE), subtitle"
      },
      {
       "t": "Woman, 45, white fingers in the cold, tight skin, heartburn: strong acid blocker, look for systemic sclerosis",
       "ok": true,
       "why": "Here the gullet isn't too strong but too weak.",
       "ref": "Motility chapter, populations (systemic sclerosis), subtitle (ineffective motility)"
      },
      {
       "t": "Woman, 66, diabetes, pressure in the chest walking uphill, better at rest: omeprazole for eight weeks",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's the heart until proven otherwise. Not everyone has a spasm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads the pill box.</b></li><li>Chest pain: first the heart, always. Then the work begins.</li><li>Solid and liquid from the start: movement. Only solid and getting worse: narrowing, camera.</li><li>Opioids can cramp the gullet. Slowly down, and it often goes away.</li><li>Take samples even when the gullet looks healthy. Cut only when nothing else helps.</li></ul>"
  });

  add({
   "id": "twelve-times-too-high-43m",
   "chapter": "raised-ck-approach",
   "chapterTitle": "Raised creatine kinase (hyperCKemia): approach",
   "title": "Twelve times too high",
   "teaser": "The muscle value is twelve times the limit. The internet says: muscle wasting. The colleague says: that's the statin. The wife says: 'He wears two pullovers in August, and he's become so slow.' One of the three is right about the true cause.",
   "specialty": "Muscles and hormones",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks for the Quiet Reason",
   "diagnosis": "Muscle damage from an underactive thyroid, made worse by a statin",
   "patient": "Man, 43 years, 78 kg",
   "setting": "Medical outpatient, Samdrup Jongkhar Hospital",
   "vitals": {
    "Temp": "35.9 °C",
    "Pulse": "52",
    "BP": "132/92",
    "SpO2": "97%",
    "RR": "12"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "CK is the smoke above the muscle. First ask who lit the fire: sport, injections, tablets, alcohol, thyroid. Four of them cost nothing but a question. And sometimes the tablet is only the match in a barn that has long been dry."
   },
   "objectives": [
    {
     "t": "Ask the free questions before the expensive tests",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Name the limit at which a statin must stop",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not miss kidney danger and real muscle disease",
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
   "intro": "<p><b>Tired, cramps in the calves, climbing stairs is hard, for four months.</b> <b>Atorvastatin 40 mg for ten weeks because of high fats.</b> Muscle value (CK) 2,400; limit 190.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SPORT or heavy work in the last week, falls, fits, injections into the muscle?; TABLETS: statin, colchicine, zidovudine, herbs, interaction (clarithromycin!); alcohol; WEAK (can't) or PAINFUL (hurts)?: stairs, combing, swallowing; URINE like cola?; cold, slow, constipated, hoarse, weight; rash; family: muscles, anaesthesia deaths; swallowing, breath",
       "a": "<b>No sport for weeks; urine clear; always cold, constipated, 6 kg more, hair falls out; weak in the thighs already BEFORE the statin; no family history.</b>",
       "k": "key",
       "min": 1,
       "why": "'Already before the statin': so the tablet isn't the first culprit.",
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
       "t": "Stand up from squatting without hands; arms; muscles: painful, thin, big calves; eyelids, hands: rash; THYROID; skin, hair, voice; reflexes: does the foot come back SLOWLY?; pulse; heart, breath; swelling",
       "a": "<b>Gets up from squatting only with a hand; no rash; skin dry and cool, face puffy; ankle reflex: goes down fast, comes back in slow motion; thyroid small and firm.</b>",
       "k": "key",
       "min": 1,
       "why": "The foot in slow motion is one of medicine's finest signs. It takes ten seconds.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TSH and free T4",
       "tier": 1,
       "tat": 1440,
       "a": "<b>TSH 78 (limit 4.2); fT4 almost zero.</b>",
       "k": "key",
       "why": "The thyroid is asleep. That explains CK, cold, weight AND the high blood fats.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, urine dip",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.2; 4.3; no 'blood'.</b>",
       "k": "key",
       "why": "Dip says blood, microscope sees no red cells: that would be muscle pigment. Not so here.",
       "sec": "invest"
      },
      {
       "t": "CK again after seven days without exertion and without the statin",
       "tier": 1,
       "tat": 10080,
       "a": "<b>1,650.</b>",
       "k": "key",
       "why": "Falling, but still high. So the statin was only part of it.",
       "sec": "invest"
      },
      {
       "t": "Thyroid antibodies, blood fats, ECG",
       "tier": 1,
       "tat": 1440,
       "a": "<b>TPO strongly positive; LDL 214; ECG sinus bradycardia 52.</b>",
       "k": "key",
       "why": "Hashimoto. High fats often fall by themselves once the thyroid is treated.",
       "sec": "invest"
      },
      {
       "t": "Muscle test (EMG), muscle biopsy",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "Only if CK stays above 1.5 times the limit when the thyroid is normal.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The free questions",
     "q": "CK 2,400. What do you ask before ordering any expensive test?",
     "sec": "invest",
     "teach": "FREE: SPORT (up to 4 days later), INJECTION into the muscle, fall, FIT, STATIN and co., ALCOHOL. CHEAP: TSH, potassium, phosphate, creatinine, urine dip. THEN 7 DAYS rest and repeat. STILL > 1.5 × limit: EMG, antibodies, genes. MUSCULAR men and people of African descent: normally higher. TROPONIN isn't CK.",
     "options": [
      {
       "t": "Sport, injections, falls, tablets, alcohol; then thyroid, potassium and urine; then again after seven days' rest",
       "ok": true,
       "why": "Nine out of ten find their answer there.",
       "ref": "Raised CK chapter, glance (repeat after 7 days' rest, TSH), subtitle, pearls"
      },
      {
       "t": "Muscle biopsy straight away",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A scar for a question a drop of blood answers."
      },
      {
       "t": "MRI of all muscles",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Beautiful, expensive and too early."
      },
      {
       "t": "None, 2,400 always comes from the statin",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He was weak before the first tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The statin",
     "q": "2,400 at a limit of 190. What do you do with atorvastatin?",
     "sec": "scenarios",
     "teach": "MULTIPLE = 2,400 ÷ 190 = 12.6. > 10 × = STOP at once + kidney + urine. 4–10 × with complaints: stop. < 4 ×, no or little complaints: go on, repeat in 2–4 weeks. AFTERWARDS: thyroid normal, CK normal: try AGAIN, small dose, another one. WEAK still 2–3 months after stopping: antibody anti-HMGCR.",
     "options": [
      {
       "t": "Stop today: it's more than ten times the limit. Try again later, when the thyroid is in order",
       "ok": true,
       "why": "It's a pause, not a farewell for ever.",
       "ref": "Raised CK chapter, glance (statin > 10× ULN stop), scenarios"
      },
      {
       "t": "Continue, it's only a number",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "From here the kidneys are in danger."
      },
      {
       "t": "Halve the dose",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Over ten times the limit there's no half."
      },
      {
       "t": "Stop it for life and note 'allergy'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "If his heart needs it later, this note will cost him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sleeping thyroid",
     "q": "TSH 78, 43 years, heart healthy, 78 kg. How do you begin?",
     "sec": "manage",
     "teach": "LEVOTHYROXINE 1.6 µg × kg: 78 × 1.6 = 125 µg once daily. > 60 years or HEART disease: begin with 25–50, slowly up. EMPTY stomach, 30–60 min before breakfast/suja, not with IRON or calcium (4 h). TSH after 6–8 WEEKS. FIRST ask about ADRENAL weakness (brown, low pressure): else cortisone first. µg NOT mg!",
     "options": [
      {
       "t": "Levothyroxine 125 µg every morning on an empty stomach, TSH again in 6 to 8 weeks",
       "ok": true,
       "why": "1.6 × 78 = 125. The muscles recover within two to three months.",
       "ref": "Raised CK chapter, drugs (treat hypothyroidism), pearls; dose STANDARD (hypothyroidism chapter)"
      },
      {
       "t": "Levothyroxine 125 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A thousand times too much."
      },
      {
       "t": "Prednisolone 60 mg because of muscle inflammation",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It isn't inflamed, it's starved."
      },
      {
       "t": "Iodine drops",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "With Hashimoto they do nothing or harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Five kinds of smoke",
     "multi": true,
     "q": "More people with a high CK in the same month. Which decisions are right? Select all that apply.",
     "sec": "populations",
     "teach": "GYM, 800, well: 7 days' rest, repeat. > 5 × + COLA urine: SALINE until 200–300 ml urine per hour, POTASSIUM, ECG. HARD, screaming limb: CUT the sheath (compartment). BOY 3–5 years, falls, thick calves: DUCHENNE. RASH eyelids/knuckles + weak: dermatomyositis: cortisone + look for CANCER. STIFF + fever + haloperidol: neuroleptic syndrome.",
     "options": [
      {
       "t": "Woman, 27, first week at the gym, 800, well: rest, repeat in seven days",
       "ok": true,
       "why": "The muscle is only complaining.",
       "ref": "Raised CK chapter, scenarios (CK 800 after gym)"
      },
      {
       "t": "Man, 35, carried stones for two days, 12,000, urine like cola: saline by drip today, potassium, ECG",
       "ok": true,
       "why": "Muscle pigment blocks the kidneys, potassium stops the heart.",
       "ref": "Raised CK chapter, scenarios (12,000, dark urine)"
      },
      {
       "t": "Boy, 4, climbs up his own legs to stand, thick calves, 14,000: gene test for Duchenne",
       "ok": true,
       "why": "Don't look for a liver disease because ALT and AST are also raised.",
       "ref": "Raised CK chapter, populations (children: Duchenne)"
      },
      {
       "t": "Man, 60, violet eyelids, can't lift his arms, 5,000: gym break and vitamins",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That's dermatomyositis: cortisone, and look for cancer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three months later",
     "q": "TSH 3.1, CK 170, climbs the stairs whistling. LDL 142 without a tablet (it was 214). What now?",
     "sec": "followup",
     "teach": "LDL falls by itself when the thyroid works. NOW calculate the heart RISK afresh: pressure, tobacco, sugar, age. IF a statin: small (rosuvastatin 5 mg), CK only if complaints. LEVOTHYROXINE lifelong, TSH yearly. ANAESTHESIA: mention earlier high CK. FAMILY: thyroid.",
     "options": [
      {
       "t": "Work out his heart risk again, first food and walking; statin only if the risk is high, then small",
       "ok": true,
       "why": "He was given a tablet for a symptom of his thyroid.",
       "ref": "Raised CK chapter, subtitle, followup; statin decision STANDARD (WHO HEARTS)"
      },
      {
       "t": "Atorvastatin 80 mg again, LDL is over 100",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "For what risk? And why the highest dose?"
      },
      {
       "t": "Stop levothyroxine, he's healthy",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He's healthy because he takes it."
      },
      {
       "t": "CK every month for life",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Without complaints the test only causes worry."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks for the quiet reason.</b></li><li>Ask first: sport, injection, fall, tablet, alcohol. Then thyroid and potassium.</li><li>Repeat after seven days' rest.</li><li>Statin: stop above ten times the limit. Try again later, small.</li><li>Cola urine: saline at once. A boy with thick calves: Duchenne.</li></ul>"
  });

  add({
   "id": "the-word-on-the-biopsy-41f",
   "chapter": "fsgs",
   "chapterTitle": "Focal segmental glomerulosclerosis (FSGS)",
   "title": "The word on the biopsy",
   "teaser": "The biopsy report bears a long, dark word. The colleague has looked it up: 'High-dose cortisone, up to 16 weeks.' She weighs 98 kilos and is afraid of diabetes. In the same report, two lines further down, there's half a sentence that everyone has skipped.",
   "specialty": "Kidney",
   "hue": 46,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads to the Last Line",
   "diagnosis": "Kidney scarring from overload in obesity (maladaptive FSGS)",
   "patient": "Woman, 41 years, 98 kg, 160 cm",
   "setting": "Kidney clinic, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "82",
    "BP": "148/94",
    "SpO2": "96%",
    "RR": "16"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "The word describes a scar, not a cause. Like 'broken window': it could be a storm, a ball or a burglar. In one kind cortisone saves the kidney. In the other it only makes the patient heavier, and so harms the kidney once more."
   },
   "objectives": [
    {
     "t": "Separate primary from overload by albumin and history",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect the kidney without cortisone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Accept a small rise in creatinine and know the limit",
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
   "intro": "<p><b>Protein in the urine found at a health check, no swelling, no complaints.</b> <b>Biopsy: 'focal segmental glomerulosclerosis'.</b> Has gained 30 kg in twelve years.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SWOLLEN, suddenly or never?; foaming since when; weight over the years; birth weight, only ONE kidney, bladder infections as a child (reflux); pressure, sugar, snoring; HIV, hepatitis; medicines: gym injections, pamidronate, ibuprofen; family: dialysis, deaf; pregnancies, pre-eclampsia; wants children? contraception",
       "a": "<b>Never swollen; foam for years; two pregnancies, pressure in the second; snores; no ibuprofen; grandfather had sugar; no wish for more children, uses a coil.</b>",
       "k": "key",
       "min": 1,
       "why": "Slow, quiet, without swelling: this story isn't one of a poison in the blood.",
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
       "t": "Pressure on both arms with a WIDE cuff; legs, eyelids, belly: water?; weight, waist; back of the eye; heart; throat; skin (dark folds)",
       "a": "<b>148/94; no swelling at all; BMI 38; dark velvety folds in the neck.</b>",
       "k": "key",
       "min": 1,
       "why": "With 2 g of protein and no swelling, albumin is certainly almost normal.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Protein ÷ creatinine in urine; albumin in BLOOD",
       "tier": 1,
       "tat": 120,
       "a": "<b>2.1 g/g; 3.9 g/dL (normal).</b>",
       "k": "key",
       "why": "THE number. Primary FSGS: usually over 3.5 g AND albumin under 3.0.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, eGFR, potassium",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.1; 64; 4.3.</b>",
       "k": "key",
       "why": "A third is already lost. Potassium is the starting value for the tablets.",
       "sec": "invest"
      },
      {
       "t": "Biopsy with electron microscope, to the end",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Large filters, scars in 4 of 22; foot processes flattened only in PATCHES (35%).</b>",
       "k": "key",
       "why": "The skipped half-sentence. In the primary one they're flattened almost everywhere (over 80%).",
       "sec": "invest"
      },
      {
       "t": "HIV, hepatitis B and C, HbA1c, blood fats",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All negative; 6.2%; LDL 158.</b>",
       "k": "key",
       "why": "HIV can make the same scar, and then needs HIV tablets.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the kidneys",
       "tier": 1,
       "tat": 20,
       "a": "<b>Two, equal, rather large, no scars.</b>",
       "k": "key",
       "why": "One small or scarred kidney would explain an overload too.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which one?",
     "q": "2.1 g of protein, albumin 3.9, no swelling, BMI 38, foot processes flattened only in patches. Which kind of FSGS is it?",
     "sec": "patho",
     "teach": "PRIMARY: something in the BLOOD attacks: SUDDEN, swollen, > 3.5 g, albumin < 3.0, feet flat EVERYWHERE: cortisone helps. OVERLOAD: too few filters or too much body (OBESITY, one kidney, reflux, born small): SLOW, no swelling, albumin NORMAL, patches: cortisone DOESN'T. GENE: young, family, cortisone fails. HIV, gym injections, pamidronate.",
     "options": [
      {
       "t": "The overload kind: too few filters for too much body",
       "ok": true,
       "why": "Albumin normal and patchy: both speak against the primary.",
       "ref": "FSGS chapter, subtitle (secondary maladaptive), scenarios (BMI 38, uPCR 2 g/day, albumin 38 g/L)"
      },
      {
       "t": "The primary kind: FSGS is FSGS",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The word describes a scar, not a cause."
      },
      {
       "t": "Diabetic kidney",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "6.2% isn't diabetes yet, and the biopsy would look different."
      },
      {
       "t": "Healthy: under 3 g doesn't count",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With 2 g untreated the kidney is lost in ten to fifteen years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cortisone?",
     "q": "The colleague has written up prednisolone 98 mg daily (1 mg per kilo). What do you do?",
     "sec": "pearls",
     "teach": "OVERLOAD: cortisone = no use + 10 kg MORE, DIABETES, pressure, bones, infections: worse for exactly this kidney. PRIMARY: 1 mg/kg, MAXIMUM 80 mg, up to 16 weeks, then slowly down; BEFORE: strongyloides (ivermectin), hepatitis B, TB. DIABETIC or very obese with PRIMARY: tacrolimus instead.",
     "options": [
      {
       "t": "Cross it out: in this kind it doesn't help and makes everything worse that made her ill",
       "ok": true,
       "why": "The best prescription today is one line less.",
       "ref": "FSGS chapter, pearls (steroids for maladaptive FSGS), glance (immunosuppression ineffective)"
      },
      {
       "t": "Give it as written",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would also be above the maximum of 80 mg."
      },
      {
       "t": "Give half for half the time",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Half of no use is no use."
      },
      {
       "t": "Tacrolimus instead",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It's also for the primary kind, and poisonous to the kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What then?",
     "q": "What does she get instead?",
     "sec": "manage",
     "teach": "1 LOSARTAN 50 → 100 mg (or enalapril), NEVER both. 2 DAPAGLIFLOZIN 10 mg: relieves the filter, also without diabetes. 3 WEIGHT −10%: 98 → 88: protein often halves. 4 SALT < 5 g. PRESSURE < 130/80. 5 STATIN. 6 snoring: sleep test. NO ibuprofen. SICK days (vomiting, diarrhoea): pause 1 + 2. PREGNANT: losartan out at once.",
     "options": [
      {
       "t": "Losartan 50 mg, dapagliflozin 10 mg, less salt, a plan for ten kilos, and a statin",
       "ok": true,
       "why": "Four hands that take the load off the filter.",
       "ref": "FSGS chapter, manage (ACEi/ARB, SGLT2 inhibitor, salt, statin, weight loss), drugs"
      },
      {
       "t": "Losartan and enalapril together, double protection",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Double potassium and kidney failure."
      },
      {
       "t": "A lot of protein, because she's losing it",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It makes the filters work even harder."
      },
      {
       "t": "Just water tablets",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "She has no water. She has pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The creatinine",
     "q": "Two weeks later: creatinine 1.3 (it was 1.1), potassium 4.9. 'The tablets are ruining my kidney!' What do you say?",
     "sec": "followup",
     "teach": "EXPECTED: pressure in the filter falls: creatinine up to +30% allowed: 1.1 × 1.3 = 1.43. SHE: +18%: go on. > 30%: dry? ibuprofen? narrow kidney artery? > POTASSIUM 5.5: diet, dose down; > 6.0: stop. CHECK 1–2 weeks after every step. LONG TERM the kidney lives years longer.",
     "options": [
      {
       "t": "'That's what we want: the filter gets less pressure. Up to 1.43 is all right. We carry on and check again'",
       "ok": true,
       "why": "A small step back, for many years forward.",
       "ref": "FSGS chapter, manage, followup (uPCR, eGFR); 30% rule STANDARD (KDIGO)"
      },
      {
       "t": "Stop both immediately",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the overload begins again."
      },
      {
       "t": "Double the losartan and never check again",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Raise it, yes. But potassium is watching."
      },
      {
       "t": "Prednisolone after all",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The kidney isn't inflamed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The same word, four people",
     "multi": true,
     "q": "Four others with the same word on the report. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "SUDDENLY swollen, 9 g, albumin 1.8, flat everywhere: PREDNISOLONE 1 mg/kg (max 80) up to 16 weeks; no answer: tacrolimus/ciclosporin. HIV + kidney falling fast: 'collapsing': HIV TABLETS. CHILD, cortisone failed, sister too: GENE test, no more poison. GYM injections: stop. TRANSPLANT, protein back within days: plasma exchange.",
     "options": [
      {
       "t": "Man, 28, swollen in one week, 9 g, albumin 1.8, flat everywhere: high-dose prednisolone",
       "ok": true,
       "why": "Here the same word is a completely different illness.",
       "ref": "FSGS chapter, manage (primary: prednisolone 1 mg/kg/day up to 16 weeks)"
      },
      {
       "t": "Man, 39, HIV, creatinine doubled in six weeks: HIV tablets now",
       "ok": true,
       "why": "The virus itself is destroying the filters.",
       "ref": "FSGS chapter, scenarios (HIVAN collapsing: ART), presentation"
      },
      {
       "t": "Girl, 7, eight weeks of cortisone without effect, brother on dialysis: gene test before the next strong medicine",
       "ok": true,
       "why": "If the gene is broken, no immune medicine helps.",
       "ref": "FSGS chapter, populations (steroid-resistant: genetic testing), pearls"
      },
      {
       "t": "Man, 30, only one kidney since birth, 1.2 g, albumin 4.1: prednisolone 80 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "One kidney does the work of two: overload. Losartan, no cortisone."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads to the last line.</b></li><li>FSGS is a scar, not an illness. Ask: from what?</li><li>Albumin normal, no swelling, slow: overload. No cortisone.</li><li>Losartan, dapagliflozin, less salt, less weight. Up to 30% more creatinine is allowed.</li><li>Suddenly swollen and albumin low: the primary kind. That one gets cortisone.</li></ul>"
  });

  add({
   "id": "arms-like-wood-45m",
   "chapter": "eosinophilic-fasciitis",
   "chapterTitle": "Eosinophilic fasciitis (Shulman syndrome)",
   "title": "Arms like wood",
   "teaser": "After four days as a porter his forearms were swollen. 'Sore muscles,' he thought. That was ten weeks ago. Now they feel like bark, he can't make a fist, and someone has written 'scleroderma' on his card. When he lifts his arms, something appears that doesn't belong to that word.",
   "specialty": "Skin and joints",
   "hue": 74,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lifts the Arm",
   "diagnosis": "Eosinophilic fasciitis (inflamed muscle sheath)",
   "patient": "Man, 45 years, 70 kg",
   "setting": "Skin and joint clinic, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "78",
    "BP": "122/76",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "It isn't the skin that's ill but the sheath beneath it, the sleeve around the muscle. That's why a small skin sample finds nothing. And that's why the outlook is quite different from scleroderma: if somebody recognises it in time."
   },
   "objectives": [
    {
     "t": "Tell it from scleroderma with eyes and hands",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take the right sample from the right depth",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give cortisone early, but kill the worms first",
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
   "intro": "<p><b>Both forearms and lower legs first swollen and painful, now hard as wood, for ten weeks.</b> <b>It began after four days of carrying heavy loads.</b> Hands and face normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Beginning: after EXERTION, injury?; both sides?; fingers WHITE in the cold (scleroderma)?; swallowing, breath; morning stiffness, tingling fingers (squeezed nerve); weight, fever, bruises, infections (marrow); new medicines, cancer immune injections, L-tryptophan; walks BAREFOOT, itching, worms; how much can he still do?",
       "a": "<b>Four days of 40 kg; never white fingers; swallows and breathes normally; tingling at night in three fingers; barefoot in the fields; albendazole twice, without effect.</b>",
       "k": "key",
       "min": 1,
       "why": "No white fingers: practically everyone with scleroderma has them.",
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
       "t": "Fingers, face: soft, wrinkles?; pinch a fold: forearm, shin; LIFT the arm: does a FURROW appear along the vein?; orange-peel skin; wrist, elbow: how far?; nail folds; 'praying hands'; lungs, heart; nodes, spleen",
       "a": "<b>Fingers and face soft; forearms can't be pinched; when the arm is raised a furrow sinks in along the veins; elbows lack 25° to straight; nail folds normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The furrow: the skin still moves, the sheath below holds the vein fast. A look costs nothing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count with eosinophils",
       "tier": 1,
       "tat": 60,
       "a": "<b>2,900 (limit 500); Hb 14.1; platelets 240,000.</b>",
       "k": "key",
       "why": "High in most, but not in all. The others normal: the marrow is all right.",
       "sec": "invest"
      },
      {
       "t": "Stool three times, strongyloides antibodies",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Stool clear; strongyloides antibodies POSITIVE.</b>",
       "k": "key",
       "why": "In Bhutan the first thought with eosinophils. And before cortisone a matter of life and death.",
       "sec": "invest"
      },
      {
       "t": "ESR, immunoglobulins, CK, ANA, Scl-70",
       "tier": 2,
       "tat": 2880,
       "a": "<b>48; raised; normal; all negative.</b>",
       "k": "key",
       "why": "Against scleroderma and against muscle inflammation.",
       "sec": "invest"
      },
      {
       "t": "MRI of the forearm",
       "tier": 3,
       "tat": 1440,
       "a": "<b>The sheath thick and bright on both sides, muscle and skin almost normal.</b>",
       "k": "key",
       "why": "It shows the illness and where to cut.",
       "sec": "invest"
      },
      {
       "t": "DEEP sample: skin, fat, SHEATH and muscle in one piece",
       "tier": 3,
       "tat": 7200,
       "a": "<b>Sheath five times too thick, full of inflammation cells and eosinophils.</b>",
       "k": "key",
       "why": "The usual 4 mm punch ends above the sheath and says 'normal'.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The word on the card",
     "q": "Hard skin on both arms. Why isn't it scleroderma?",
     "sec": "ddx",
     "teach": "SCLERODERMA: begins at the FINGERS, white fingers, nail folds, face, gullet, lung, kidney. FASCIITIS: forearms and shins, FINGERS + FACE FREE, FURROW along the vein, after exertion, eosinophils. NECK/back hard + diabetes: scleroedema. KIDNEY failure + MRI contrast: other. ONE patch: morphoea.",
     "options": [
      {
       "t": "Fingers and face are soft, no white fingers, and there's a furrow along the veins",
       "ok": true,
       "why": "Three looks change the whole prognosis.",
       "ref": "Eosinophilic fasciitis chapter, glance (hands, face spared; no Raynaud; groove sign), pearls"
      },
      {
       "t": "It is: hard skin is scleroderma",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then he'd live with the wrong fear and without the right medicine."
      },
      {
       "t": "Because he's a man",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Men get it too, only more seldom."
      },
      {
       "t": "Because the ANA is negative",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It fits, but alone it isn't enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sample",
     "q": "A small punch biopsy said 'normal skin'. What do you order?",
     "sec": "invest",
     "teach": "FASCIA lies UNDER the fat: 4 mm punch doesn't reach it. NEEDED: 2–3 cm long, SKIN + FAT + SHEATH + MUSCLE in one piece, place chosen on MRI. BEFORE cortisone if possible (within days); eosinophils may be missing later. MRI typical + no biopsy possible: treat.",
     "options": [
      {
       "t": "A deep sample in one piece down to the muscle, at the place that shines on the MRI",
       "ok": true,
       "why": "Whoever drills on the roof doesn't find a leak in the cellar.",
       "ref": "Eosinophilic fasciitis chapter, invest, pearls (superficial punch: misses fascia)"
      },
      {
       "t": "None, the skin is healthy",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The skin is. It isn't about the skin."
      },
      {
       "t": "The same punch again on the other arm",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The same depth, the same nothing."
      },
      {
       "t": "A bone marrow sample",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Only if other blood cells are missing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the cortisone",
     "q": "Cortisone is to begin tomorrow. Strongyloides antibodies are positive. What comes first?",
     "sec": "drugs",
     "teach": "STRONGYLOIDES + CORTISONE = the worm multiplies without limit and carries gut germs into blood and brain: up to 8 in 10 die. IVERMECTIN 200 µg/kg: 70 × 0.2 = 14 mg (≈ 5 tablets of 3 mg = 15 mg) today AND tomorrow (or in 2 weeks). ALBENDAZOLE works badly here. ALSO: hepatitis B, TB. Then cortisone without waiting.",
     "options": [
      {
       "t": "Ivermectin 15 mg today and once more tomorrow, then cortisone straight away",
       "ok": true,
       "why": "Two days' delay, and a deadly trap less.",
       "ref": "Eosinophilic fasciitis chapter, bt note (parasites, don't delay steroids); ivermectin STANDARD (WHO)"
      },
      {
       "t": "Cortisone now, worms later",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The worm needs only a few days."
      },
      {
       "t": "Albendazole for the third time",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It has already failed twice, and it's the weaker one."
      },
      {
       "t": "First wait three months until the antibodies are gone",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "By then his arms are stiff for ever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "Which treatment do you start, and how do you go on when the cortisone is reduced?",
     "sec": "manage",
     "teach": "PREDNISOLONE 1 mg/kg: 60–70 mg in the morning, 4 weeks, then slowly down over 12–18 months. FROM THE START or at relapse METHOTREXATE 15 mg ONCE A WEEK (name the DAY!) + FOLIC ACID 5 mg on another day; blood count + liver. EXERCISES daily, warm. BONES: calcium, vitamin D, alendronate; CO-TRIMOXAZOLE: not with methotrexate.",
     "options": [
      {
       "t": "Prednisolone 60 mg daily, methotrexate 15 mg ONCE a week with folic acid, stretch every day",
       "ok": true,
       "why": "Early cortisone gives back most of the movement.",
       "ref": "Eosinophilic fasciitis chapter, subtitle (prednisolone ~1 mg/kg, methotrexate), manage, scenarios"
      },
      {
       "t": "Methotrexate 15 mg every day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It destroys the marrow within a week or two."
      },
      {
       "t": "Ibuprofen and rest",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "At rest exactly these joints grow stiff."
      },
      {
       "t": "Cut open the sheath of both arms",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That's for an acute, screaming pressure. This is slow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hard arms, soft words",
     "multi": true,
     "q": "Follow-ups and similar cases. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "PLATELETS, white cells or Hb FALL: STOP METHOTREXATE first (it can do this), then MARROW: aplastic anaemia, lymphoma sometimes hide behind it. RELAPSE when going down: a step back + methotrexate. TINGLING in three fingers: squeezed nerve, improves along with it, splint at night. FINGERS white + hard + PRESSURE 190: scleroderma KIDNEY: CAPTOPRIL now, and NO high cortisone.",
     "options": [
      {
       "t": "In him platelets fall to 60,000 in the third month: stop methotrexate at once, then examine the bone marrow",
       "ok": true,
       "why": "Methotrexate itself can do this. And sometimes a marrow illness hides behind the fasciitis.",
       "ref": "Eosinophilic fasciitis chapter, scenarios (cytopenias: marrow assessment)"
      },
      {
       "t": "At 15 mg of prednisolone the arms become hard again: back a step, methotrexate up",
       "ok": true,
       "why": "A relapse isn't a failure, it's a sign that the brake is too weak.",
       "ref": "Eosinophilic fasciitis chapter, scenarios (relapse on taper)"
      },
      {
       "t": "Tingling fingers: splint at night, test the nerve if it stays",
       "ok": true,
       "why": "The swollen sheath squeezes the nerve at the wrist.",
       "ref": "Eosinophilic fasciitis chapter, complications (carpal tunnel)"
      },
      {
       "t": "Woman, 50, white hard fingers, pressure 198/118, creatinine doubled: prednisolone 60 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "In scleroderma that can trigger this very crisis. She needs captopril."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lifts the arm.</b></li><li>Hard forearms, soft fingers, no white fingers: not scleroderma. A furrow along the vein is the sign.</li><li>Take the sample deep, down to the muscle. The small punch says 'normal'.</li><li>Before cortisone, ivermectin: strongyloides kills under cortisone.</li><li>Methotrexate once a week. Stretch every day. Falling blood cells: stop methotrexate, then look at the marrow.</li></ul>"
  });

  add({
   "id": "the-girl-in-the-third-chair-20f",
   "chapter": "blood-donation",
   "chapterTitle": "Blood donation and donor selection",
   "title": "The girl in the third chair",
   "teaser": "In the college hall there are twelve chairs, music and biscuits. She's giving blood for the first time, laughs, and takes a photo of herself. Four minutes later the phone is lying on the floor, and she beside it. Two hundred students are staring, and at the door the queue is quietly getting shorter.",
   "specialty": "Blood bank",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Protects the Giver Too",
   "diagnosis": "Fainting after giving blood, and a hepatitis B finding in the donor test",
   "patient": "Woman, 20 years, 52 kg",
   "setting": "Blood donation day, College in Kanglung",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "46",
    "BP": "76/44",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Safe blood has two patients: the one who receives it and the one who gives it. The second is healthy and trusts you. That's why you owe her more, not less: a safe chair, an honest no, and a quiet conversation if the laboratory finds something."
   },
   "objectives": [
    {
     "t": "Choose donors by rules, not by pressure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the faint calmly, and recognise what isn't one",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Convey a finding so that nobody else hears it",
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
   "intro": "<p><b>Collapsed four minutes after the first donation, pale, sweating.</b> <b>Hardly had breakfast, was afraid of the needle.</b> Haemoglobin before 12.8.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before EVERY donation, ALONE: age, weight, last donation, eaten, slept; fever, cough, antibiotics; pregnant, breastfeeding; tattoo, piercing, needle, new partner; malaria area, operation, blood received; heart, fits, bleeding; medicines; jaundice, hepatitis B in the family; gives VOLUNTARILY?; now: what did she feel first?",
       "a": "<b>Warm, black before the eyes, ringing in the ears, then away; fell softly on her side; awake after 20 seconds; no jerking worth mentioning, tongue unhurt; mother 'has something with the liver'.</b>",
       "k": "key",
       "min": 1,
       "why": "Warning first, short, clear at once: a faint. The half-sentence about the mother will become important.",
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
       "t": "Awake?, breathing, pulse (SLOW = nerve; FAST = blood loss, allergy), pressure lying; skin: pale or HIVES, lips; head, neck, wrist after the fall; needle place: swelling?, BRIGHT red and throbbing (artery), tingling (nerve)",
       "a": "<b>Clear, pulse 46, 76/44; no hives; no wound to the head; needle place dry.</b>",
       "k": "key",
       "min": 1,
       "why": "Slow pulse with low pressure: the nerve put on the brake. Not blood loss: 450 ml doesn't do that.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Haemoglobin before donating",
       "tier": 1,
       "tat": 2,
       "a": "<b>12.8 (women from 12.0, men from 13.0).</b>",
       "k": "key",
       "why": "She was allowed. 11.9 would be a kind, clear no.",
       "sec": "invest"
      },
      {
       "t": "Pressure and pulse lying down, after 5 and 15 minutes",
       "tier": 1,
       "tat": 15,
       "a": "<b>94/58 and 58; then 108/66 and 70.</b>",
       "k": "key",
       "why": "It gets better by itself. If not, it's something else.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus bradycardia 46, otherwise normal.</b>",
       "k": "key",
       "why": "Only needed if there was no warning, pain, or fainting on effort. Here done for training.",
       "sec": "invest"
      },
      {
       "t": "The bag: HIV, hepatitis B, hepatitis C, syphilis, group",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Hepatitis B REACTIVE, the rest negative; A positive.</b>",
       "k": "key",
       "why": "Each bag, each time. This one is destroyed, the donor is not forgotten.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis B in full, liver values (after confirmation)",
       "tier": 2,
       "tat": 10080,
       "a": "<b>HBsAg confirmed; HBeAg negative; ALT 22; virus 900 units.</b>",
       "k": "key",
       "why": "A quiet infection, probably from birth. No treatment today, but supervision for life.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the hall",
     "q": "She's lying on the floor, pale, pulse 46, 76/44. What do you do?",
     "sec": "scenarios",
     "teach": "FLAT, LEGS UP, needle OUT, press. SCREEN off, quiet voice, tell people. WAIT: pressure back in 1–5 minutes. Then DRINK, salty, sit 10 min, stand only with someone. NOT back within 15 min or pulse < 40: drip 500 ml, ATROPINE 0.5 mg. HIVES/breath: allergy: ADRENALINE. JERKS for seconds happen with a faint, too.",
     "options": [
      {
       "t": "Leave her flat, legs up, needle out, screen in front, speak calmly",
       "ok": true,
       "why": "Three minutes later she's asking for her phone.",
       "ref": "Blood donation chapter, scenarios (donor faints: lie flat, legs up, fluids)"
      },
      {
       "t": "Sit her up and slap her cheeks",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Sitting up, the blood runs away from the brain again."
      },
      {
       "t": "Adrenaline 0.5 mg into the thigh",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "That's for allergy: hives, breath, fast pulse."
      },
      {
       "t": "Give her blood back",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Her body has enough. Only the brake was on."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The queue",
     "multi": true,
     "q": "In the queue stand four students. Who may donate today? Select all that apply.",
     "sec": "manage",
     "teach": "YES: 18–65, ≥ 50 kg (45 for a 350 ml bag in some places), Hb ≥ 12 woman/13 man, healthy, last time ≥ 12 weeks (man)/16 (woman). LATER: fever, antibiotics, pregnant and 6–12 months after, TATTOO/piercing 4–12 months, operation/transfusion 12 months, malaria. NEVER: HIV, hepatitis B/C, injected drugs. Say NO kindly, thank them.",
     "options": [
      {
       "t": "Man, 22, 70 kg, 14.6, last donated five months ago",
       "ok": true,
       "why": "That's the best kind of all: he comes again and again.",
       "ref": "Blood donation chapter, subtitle (eligibility, intervals), glance"
      },
      {
       "t": "Woman, 24, 55 kg, 12.4, healthy, gives voluntarily",
       "ok": true,
       "why": "Every number is on the right side.",
       "ref": "Blood donation chapter, subtitle (≥ 12.0 g/dL in women, ≥ 50 kg)"
      },
      {
       "t": "Man, 21, new tattoo for three weeks",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A germ could still be invisible. Please in some months."
      },
      {
       "t": "Woman, 19, 43 kg, 'but I really want to'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "450 ml is too much for her. She can bring friends and pour the tea."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The laboratory",
     "q": "The laboratory calls: hepatitis B reactive. How does she learn of it?",
     "sec": "followup",
     "teach": "BAG destroyed, not the person. ALONE, in person, by someone who can ANSWER; no letter on the board, no phone in the corridor, NOT to college, NOT to parents. SAY: 'Test shows..., we'll confirm.' EXPLAIN: usually from BIRTH, no kissing/eating danger, sex + blood yes. FOLLOW-UP appointment WITH date. DONATE: no more. NOT her fault.",
     "options": [
      {
       "t": "Invite her alone, explain calmly, take a second sample to confirm, and give her a fixed appointment",
       "ok": true,
       "why": "A finding without a next step is only a fright.",
       "ref": "Blood donation chapter, scenarios (reactive screen: confidential notification, confirm, refer), pearls (breach of confidentiality)"
      },
      {
       "t": "Tell the head of the college, so that everyone's protected",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Nobody is in danger there, and her trust would be destroyed for ever."
      },
      {
       "t": "Say nothing, simply destroy the bag",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She'd find out in thirty years: from liver cancer."
      },
      {
       "t": "A text message: 'You have hepatitis B'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At night, alone, with the internet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What it means",
     "q": "Confirmed; ALT 22, virus 900, HBeAg negative. She asks, 'Do I need tablets now? Will I die?'",
     "sec": "complications",
     "teach": "TODAY no tablets: ALT normal, little virus, no scar, no family cancer. SUPERVISION: ALT + virus every 6–12 months, liver ultrasound by age/risk. TABLETS (tenofovir) if ALT stays up, virus > 2,000, scar, or PREGNANT with a lot of virus. FAMILY: mother, siblings, partner: test + VACCINATE. ALCOHOL: little to none. CHILDREN later: vaccine at BIRTH.",
     "options": [
      {
       "t": "'Not today. But every six to twelve months we look. Your family should be tested, and your children can be protected at birth'",
       "ok": true,
       "why": "Most people like her live a normal life, if someone keeps an eye on it.",
       "ref": "Hepatitis B care STANDARD (WHO 2024); Blood donation chapter, subtitle (referral of positive donors)"
      },
      {
       "t": "'Tenofovir for life, starting tomorrow'",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "There's no reason for it at the moment."
      },
      {
       "t": "'It's harmless, forget about it'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In some it awakens and scars the liver silently."
      },
      {
       "t": "'You must never marry'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The partner gets three vaccinations, and that's that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The father at the desk",
     "q": "In the hospital a surgeon demands: 'No operation before the family has brought two donors.' The son, pale, 11.4, is supposed to give. What do you say?",
     "sec": "overview",
     "teach": "PRESSURE makes blood UNSAFE: people hide risks. BEST: voluntary, unpaid, REGULAR. WHO goal 100%. BLOOD for the patient comes from the BANK, never dependent on a replacement. IRON: each bag 200–250 mg: young women who give often: ferritin, iron. REMINDER by phone after 16 weeks: brings more blood than any emergency call.",
     "options": [
      {
       "t": "'He gets blood from the bank, without conditions. The son is anaemic and mustn't give. Whoever wants to is welcome, voluntarily'",
       "ok": true,
       "why": "A frightened donor doesn't tell the truth on the form.",
       "ref": "Blood donation chapter, scenarios (family pressure), subtitle (replacement less safe), overview"
      },
      {
       "t": "'Then the son must give, 11.4 is almost 13'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Two anaemic people instead of one."
      },
      {
       "t": "'Pay someone at the bus station'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Paid blood carries the most infections."
      },
      {
       "t": "'Then we postpone the operation'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The patient pays for the hospital's lack of organisation."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Protects the giver too.</b></li><li>Voluntary, regular donors give the safest blood. Never apply pressure.</li><li>Fainted, slow pulse: flat, legs up, wait. Hives and fast pulse: allergy.</li><li>Test every bag for HIV, hepatitis B and C and syphilis.</li><li>Tell the donor of a finding alone, confirm it, and give her the next appointment.</li></ul>"
  });
})();
