/* Clinical Quest cases, set 586 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "always-the-right-eye-34f",
   "chapter": "hemicranias",
   "chapterTitle": "Paroxysmal hemicrania and hemicrania continua",
   "title": "Always the right eye",
   "teaser": "Fourteen times a day, she's counted. Ten minutes, a knife behind the right eye, the eye runs, the nose closes, then it's over as though nothing had happened. She teaches class 4. The children know: when Madam turns to the board and stays there, they count quietly to six hundred.",
   "specialty": "Headache",
   "hue": 286,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counts the Attacks",
   "diagnosis": "Paroxysmal hemicrania",
   "patient": "Woman, 34 years, 55 kg",
   "setting": "Neurology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "118/74",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "There are a few headaches that a single tablet switches off completely. Not better: off. Anyone who doesn't know them gives everything else for years. You recognise them by three things: always the same side, an eye that cries along, and a clock. How long does it last, how often does it come? With those two numbers the diagnosis is almost arithmetic."
   },
   "objectives": [
    {
     "t": "Use length and number of attacks to give the headache a name",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take a picture before you believe in a harmless cause",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Carry out the test with one tablet properly and safely",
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
   "intro": "<p><b>Right-sided headache in short attacks, 10 to 15 a day for seven months.</b> <b>Eye red and watering, nose blocked, always on the same side.</b> Sumatriptan and propranolol without effect.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SIDE: ever changed?; HOW LONG (seconds, minutes, hours)?; HOW OFTEN a day?; between attacks: free or a dull ache?; eye red/tears/lid droops, nose, sweat; RESTLESS or lies still?; touching the face sets it off?; night, same hour?; sickness, light; NEW, sudden, worse lying, sight, periods gone/milk (pituitary!); painkillers how many days/month; STOMACH ulcer, kidney, asthma with aspirin, pregnant?; mood",
       "a": "<b>Never the left; 8–15 minutes; 10–15 times; free in between; restless; touching sets off nothing; periods regular; no ulcer, not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "8–15 minutes and more than five a day: too short for cluster, too long for the lightning kind.",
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
       "t": "Wait for an ATTACK (at 14 a day you needn't wait long): eye, lid, pupil, nose; between: pupils, visual fields with a finger, eye movements, feeling on the forehead, back of the eye; temple artery (> 50); neck; pressure; teeth, sinuses",
       "a": "<b>Attack of 11 minutes seen: right eye red, tears, lid droops slightly, she's rocking; afterwards everything normal; visual fields full.</b>",
       "k": "key",
       "min": 1,
       "why": "You saw it and stopped the time. The most valuable test of the day.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the head with a view of the pituitary",
       "tier": 2,
       "tat": 60,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Tumours of the pituitary and vessels can imitate exactly this picture, including the good response to the tablet.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood count, pregnancy test",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal; negative.</b>",
       "k": "key",
       "why": "Before a tablet that's hard on stomach and kidney.",
       "sec": "invest"
      },
      {
       "t": "Attack diary, two weeks",
       "tier": 1,
       "tat": 20160,
       "a": "<b>168 attacks, on average 11 minutes, all on the right.</b>",
       "k": "key",
       "why": "168 in 14 days makes 12 a day. That's the ruler for the tablet test.",
       "sec": "invest"
      },
      {
       "t": "Sinus X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "The blocked nose belongs to the nerve, not to the sinus.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clock",
     "q": "Always on the right, eye waters, 11 minutes, 12 times a day. What's it called?",
     "sec": "glance",
     "teach": "SAME side + EYE/NOSE cries along: LENGTH decides: SECONDS–10 min, up to hundreds/day: SUNCT (lamotrigine). 2–30 MIN, > 5/day: PAROXYSMAL HEMICRANIA (indomethacin). 15–180 MIN, 1–8/day, same hour, men: CLUSTER (oxygen, sumatriptan injection). ALWAYS there: HEMICRANIA CONTINUA (indomethacin). MIGRAINE: 4–72 h, lies still. TRIGEMINAL: lightning on touch.",
     "options": [
      {
       "t": "Paroxysmal hemicrania: MRI, and then the test with indomethacin",
       "ok": true,
       "why": "Two numbers, and it has a name.",
       "ref": "Hemicranias chapter, glance (2–30 min, more than 5 a day; indomethacin test; MRI pituitary)"
      },
      {
       "t": "Migraine: another triptan",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Migraine doesn't come twelve times a day."
      },
      {
       "t": "Sinusitis: antibiotic",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That sort of sinus would need an alarm clock."
      },
      {
       "t": "Have a tooth pulled",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The tooth is innocent. It would be the first of several."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablet as a test",
     "q": "MRI normal. How do you carry out the indomethacin test?",
     "sec": "drugs",
     "teach": "INDOMETHACIN 25 mg × 3 with FOOD, 3–7 days → 50 mg × 3 (= 150/day) → up to 75 mg × 3 (= 225/day); at 150 or more for about 2 weeks. + OMEPRAZOLE 20 mg. COMPLETE = proof. HALF better = question the diagnosis. NOT: ulcer/bleeding, kidney, heart failure, aspirin asthma, pregnancy > 20 weeks, blood thinner. PRESSURE, creatinine after 1–2 weeks. SIDE effects: dizzy, stomach.",
     "options": [
      {
       "t": "25 mg three times a day with food, then 50 mg three times a day, omeprazole with it, for about two weeks; keep the diary going",
       "ok": true,
       "why": "On day nine there was a zero in the diary. She thought she'd forgotten to count.",
       "ref": "Hemicranias chapter, glance (up to 150 mg/day for about 2 weeks with stomach protection), drugs, bt note"
      },
      {
       "t": "One tablet of 25 mg, and if it's still there it wasn't that",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Too little, too short: a false 'no' for years."
      },
      {
       "t": "Diclofenac, that's the same thing",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Here of all places it isn't. Only this one switches it off."
      },
      {
       "t": "75 mg three times from today without stomach protection",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The headache would go, and the ulcer would come."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Zero",
     "multi": true,
     "q": "No attack for four weeks. What applies now for the coming months? Select all that apply.",
     "sec": "manage",
     "teach": "LOWEST dose: every 2–4 weeks down by 25 mg until something returns, then one step up. STOMACH protection as long as she takes it. CHECK: creatinine, pressure, Hb at 2 weeks, then 3–6 monthly; black stool = come. TRY without every 6 months. DOESN'T tolerate: CELECOXIB, verapamil, gabapentin, nerve block at the back of the head. PREGNANCY planned: talk beforehand.",
     "options": [
      {
       "t": "Reduce slowly to the smallest dose that still keeps the zero",
       "ok": true,
       "why": "For her that was 25 mg twice daily.",
       "ref": "Hemicranias chapter, manage (maintenance at the lowest dose)"
      },
      {
       "t": "Keep on with the stomach protection, and check kidney and pressure regularly",
       "ok": true,
       "why": "A good tablet with a bad character.",
       "ref": "Hemicranias chapter, bt note (always add a PPI; check renal function and blood pressure)"
      },
      {
       "t": "If she'd like a child: speak to us beforehand",
       "ok": true,
       "why": "From mid-pregnancy it harms the baby's vessels and kidneys.",
       "ref": "NSAIDs in pregnancy STANDARD (FDA/BNF); Hemicranias chapter, populations"
      },
      {
       "t": "Take ibuprofen as well for headaches from the neck",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Two of the same family: twice the stomach, no more effect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never quite gone",
     "q": "Her colleague, 45: headache only on the left for eight months, NEVER entirely gone, some days worse, then the eye waters. What's that, and what do you do?",
     "sec": "presentation",
     "teach": "HEMICRANIA CONTINUA: one side, > 3 months, ALWAYS there, waves with eye/nose/restless, sand in the eye. MRI + indomethacin the same way. DON'T mix up: chronic MIGRAINE (switches sides, sick), tablet headache (> 10–15 days/month), neck. > 50 + new + jaw/scalp hurts: TEMPLE ARTERY: ESR, cortisone SAME day. NEW one-sided with drooping lid + small pupil + neck pain: torn neck artery: NOW.",
     "options": [
      {
       "t": "Hemicrania continua: the same MRI and the same tablet test",
       "ok": true,
       "why": "The constant sister of the short attacks.",
       "ref": "Hemicranias chapter, glance (never fully goes away: hemicrania continua), subtitle"
      },
      {
       "t": "Tension: massage",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Tension presses on both sides and doesn't cry."
      },
      {
       "t": "Paracetamol daily",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "After three months she'd have a second headache."
      },
      {
       "t": "Glasses",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "No glasses make one eye water in waves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop",
     "q": "Man, 48: since YESTERDAY strongest pain on the left side of head and neck after shovelling snow, left lid droops, pupil small. The houseman: 'Hemicrania, indomethacin!' What do you say?",
     "sec": "ddx",
     "teach": "NEW + sudden + neck + DROOPING lid + SMALL pupil that STAY = tear in the NECK ARTERY: STROKE threatens in hours–days. CT/MR ANGIO of neck + head NOW; aspirin/blood thinner after the picture. ONE single attack NEVER is 'hemicrania'. BIG pupil + drooping lid = ANEURYSM: also now. RED eye + stone-hard + sees rings = GLAUCOMA. > 50: ESR.",
     "options": [
      {
       "t": "'No. That's a torn neck artery until a CT with contrast says otherwise. Now.'",
       "ok": true,
       "why": "The CT showed the tear. The aspirin came before the stroke.",
       "ref": "Cervical artery dissection STANDARD (AHA/ESO); Hemicranias chapter, ddx (secondary lesions)"
      },
      {
       "t": "'Yes, 25 mg three times'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A name for months doesn't fit pain since yesterday."
      },
      {
       "t": "'An MRI in two weeks'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In two weeks he may no longer be speaking."
      },
      {
       "t": "'Straighten the neck with a jerk'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A jerk on a torn blood vessel."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Counts the attacks.</b></li><li>Always the same side and the eye cries along: ask how long and how often.</li><li>2–30 minutes, more than five a day: paroxysmal hemicrania. Never quite gone: hemicrania continua.</li><li>MRI with the pituitary, then indomethacin upwards for about two weeks with stomach protection. Complete = proof.</li><li>New, sudden, with neck pain, drooping lid and a small pupil: neck artery, now.</li></ul>"
  });

  add({
   "id": "eighteen-times-a-day-31m",
   "chapter": "pouchitis",
   "chapterTitle": "Pouchitis and ileal pouch disorders",
   "title": "Eighteen times a day",
   "teaser": "They took out his large bowel and built him a new reservoir from the small one. For three years it was a miracle: six times a day, no bag, playing football. For two weeks it's been eighteen times. He's sitting beside the toilet door in the waiting room and whispers: 'The colitis has come back.' It can't. There's no colon left for it to live in.",
   "specialty": "Gut",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks into the Pouch",
   "diagnosis": "Inflammation of the ileal pouch (pouchitis)",
   "patient": "Man, 31 years, 58 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "37.5 °C",
    "Pulse": "94",
    "BP": "110/68",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The surgeon turned small bowel into a store room. But small bowel has never stored anything; now there's stool standing in it, and with it billions of new lodgers. In half of the patients with colitis there's a row at some time. The good news: mostly two weeks of an antibiotic are enough. The bad: a leak, a narrow spot or another illness feels the same. So look in before you name it."
   },
   "objectives": [
    {
     "t": "Know what's normal with a pouch and what isn't",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look inside and rule out the imitators",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat it once, and know the plan for coming back",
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
   "intro": "<p><b>Large bowel removed four years ago for ulcerative colitis, pouch joined to the anus.</b> <b>For two weeks up to 18 stools, urgency, cramps, leaks at night.</b> Three kilos lost.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "NORMAL for him: how often, at night, firm? NOW?; blood; fever; PAIN where: belly, anus; leaks; straining, thin stream (NARROW)?; ANTIBIOTIC in the last 3 months (C. difficile!); IBUPROFEN; travelled, food; why the operation: colitis or polyps?; leak after the operation; joints, skin, eyes; LIVER/bile ducts (PSC); drinking, salt, urine; medicines; how often had this before; sex, work, football",
       "a": "<b>Normal 6 a day, once at night; ibuprofen for his knee for three weeks; no other antibiotic; no fever above 38; never had it before; stream normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Ibuprofen for three weeks: can set fire to a pouch. That tablet goes first.",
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
       "t": "Dry? stand up: pulse/pressure; belly: soft, lump; scar; anus: skin raw, OPENING (fistula), lump; finger: narrow spot at the join?, painful swelling (abscess!); joints; eyes; weight",
       "a": "<b>Slightly dry; belly soft; skin raw; no opening, no narrow spot; no painful swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "No fever, no swelling at the join: argues against a leak with pus.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Camera into the pouch with samples",
       "tier": 2,
       "tat": 30,
       "a": "<b>Pouch red, swollen, small ulcers with a coating; the tube above it normal; the last 2 cm of old lining quiet.</b>",
       "k": "key",
       "why": "Above normal: not Crohn's. The last ring quiet: not cuffitis. Only the pouch.",
       "sec": "invest"
      },
      {
       "t": "Stool: C. difficile, culture, worms/amoebae",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "Even without a colon you can get C. difficile. Then the treatment's a different one.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, salts, kidney",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 10.9, CRP 28, potassium 3.3, creatinine 1.3.</b>",
       "k": "key",
       "why": "Eighteen stools wash out salt and water. Potassium first.",
       "sec": "invest"
      },
      {
       "t": "Iron, B12, vitamin D",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Iron low, B12 at the lower limit, vitamin D low.</b>",
       "k": "key",
       "why": "The new store room eats up B12, and small amounts of blood carry off the iron.",
       "sec": "invest"
      },
      {
       "t": "MRI of the pelvis",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "With fever, pain at the anus, openings, or if it doesn't get better: then yes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The colitis?",
     "q": "No large bowel left, yet it's as it was back then. What's going on?",
     "sec": "glance",
     "teach": "NORMAL pouch: 4–8 ×/day, 0–2 at night, mushy, no blood. MORE + urgency + cramps = PROBLEM: POUCHITIS (~half in colitis, rarely with polyps). IMITATORS: C. DIFFICILE, CMV; CUFFITIS (blood! old ring): mesalazine suppository; NARROW spot: thin stream; CROHN's: tube above, fistulas; LEAK/abscess: fever, pain; IRRITABLE pouch: camera normal; coeliac.",
     "options": [
      {
       "t": "Probably an inflamed pouch: camera with samples, and stool for C. difficile",
       "ok": true,
       "why": "The house is new. The row in it is new as well.",
       "ref": "Pouchitis chapter, glance (pouchoscopy with biopsy; exclude cuffitis, Crohn's, CMV, C. difficile, strictures)"
      },
      {
       "t": "Colitis: prednisolone 40 mg",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The organ it belonged to is in a jar."
      },
      {
       "t": "Normal with a pouch, he must put up with it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Six was his normal. Not eighteen."
      },
      {
       "t": "Out with the pouch",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For a first attack that heals in two weeks?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which tablet?",
     "q": "Pouchitis, first time, 58 kg. What do you prescribe?",
     "sec": "drugs",
     "teach": "FIRST attack: CIPROFLOXACIN 500 mg × 2 for 14 days (tendons! no iron/calcium/milk for 2 h before or after, after IRON better 4 h: they swallow it up!) or METRONIDAZOLE 400–500 mg × 3 (no ara, metal taste, tingling feet). BETTER in 2–4 days. SALT water (ORS), POTASSIUM, IRON later. IBUPROFEN stop. LOPERAMIDE only when C. diff negative + no fever. Bhutan's TB: don't hand out ciprofloxacin endlessly.",
     "options": [
      {
       "t": "Ciprofloxacin 500 mg twice daily for two weeks, away from iron and milk, no more ibuprofen, plenty of salty fluid",
       "ok": true,
       "why": "On day four: seven times. On day ten he played in goal.",
       "ref": "Pouchitis chapter, glance (2 weeks of ciprofloxacin or metronidazole), subtitle; interactions STANDARD (BNF)"
      },
      {
       "t": "Loperamide sixteen a day, nothing else",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "That's only a lid on a boiling pot."
      },
      {
       "t": "Vancomycin by mouth",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "That's for C. difficile. It wasn't there."
      },
      {
       "t": "Ciprofloxacin for a year at once",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "First see whether two weeks are enough. Mostly they are."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fourth time",
     "multi": true,
     "q": "Within a year it comes back three more times, a week after the tablet's stopped each time. What do you think of now? Select all that apply.",
     "sec": "manage",
     "teach": "≥ 3–4 ×/year or straight back = CHRONIC. LOOK again (camera, MRI, C. diff, CMV, ibuprofen, Crohn's, PSC). THEN: lowest dose: CIPRO 250–500 mg/day or METRONIDAZOLE 500 mg/day, ROTATE; PROBIOTIC (multi-strain) to hold on; TENDON pain/tingling feet: stop. DOESN'T respond: BUDESONIDE, VEDOLIZUMAB (abroad). LAST: temporary bag, pouch out. TB test beforehand.",
     "options": [
      {
       "t": "Look in once more, and rule out Crohn's, CMV, C. difficile and a hidden leak",
       "ok": true,
       "why": "The fourth time deserves a new thought, not a fourth prescription.",
       "ref": "Pouchitis chapter, glance, subtitle (exclusions); ddx (infection, stricture, sepsis/fistula)"
      },
      {
       "t": "Small doses in turn, and warn about tendon pain and tingling feet",
       "ok": true,
       "why": "As little as possible, and different ones.",
       "ref": "Pouchitis chapter, subtitle (low-dose ciprofloxacin or metronidazole; watch tendinopathy and neuropathy; rotation)"
      },
      {
       "t": "Ask a specialist centre abroad about vedolizumab, if that isn't enough either",
       "ok": true,
       "why": "A key for exactly this lock.",
       "ref": "Pouchitis chapter, glance (vedolizumab for refractory disease), bt note (refer for biologics)"
      },
      {
       "t": "Prednisolone 40 mg permanently",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Bones and sugar for a problem in 15 cm of bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Everyday life with a pouch",
     "q": "'What can I do myself?' What do you advise?",
     "sec": "followup",
     "teach": "EAT small, slowly, 4–6 ×; thickening: rice, banana, potato; less: chilli, fizzy, beans, coffee, late supper. DRINK 2 L, SALTY in summer/at altitude/on treks (no colon = salt lost!): ORS packet in the pocket. SKIN: water, pat, zinc. IRON, B12, vitamin D yearly. ALARM: fever, no stool + vomiting (blockage!), blood. CANCER check of pouch: PSC/earlier cell changes yearly. CHILDREN wish: women talk early.",
     "options": [
      {
       "t": "Several small meals, enough salty fluid, zinc on the skin, blood values once a year, and come at once with vomiting and no stool",
       "ok": true,
       "why": "He's got two ORS packets in his football bag now.",
       "ref": "Pouchitis chapter, followup; pouch self-care and dehydration risk STANDARD (ECCO)"
      },
      {
       "t": "Drink less, then you'll go less often",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then the kidney makes stones, and he gets dizzy."
      },
      {
       "t": "Never play football again",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He had the operation so that he could."
      },
      {
       "t": "Only rice for the rest of his life",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He's to live, not to be punished."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Night call",
     "q": "Ten months later: no stool or wind for 14 hours, vomits, belly hard as a drum. His mother wants to give loperamide 'because of the pouch'. What do you do?",
     "sec": "scenarios",
     "teach": "NO stool + vomiting + swollen = BOWEL BLOCKAGE (adhesions; 1 in 4–5 with pouch): nothing by mouth, DRIP, salts, tube through the nose, CT, SURGEON NOW. TWISTED: pain unbearable, lactate: theatre within hours. NO loperamide, NO laxative, no blind enema into the pouch. NARROW spot at the outlet: finger/thin catheter by an expert. FILE: 'has a POUCH' + operation letter.",
     "options": [
      {
       "t": "No loperamide; that's a bowel blockage: to hospital now, nothing to eat, drip, tube, CT and surgeon",
       "ok": true,
       "why": "A scar had wound round the bowel. In time.",
       "ref": "Bowel obstruction STANDARD (WSES); Pouchitis chapter, complications"
      },
      {
       "t": "Loperamide as the mother says",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Against stool that isn't coming?"
      },
      {
       "t": "A strong laxative",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Pressure against a closed door."
      },
      {
       "t": "Ciprofloxacin, he knows it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The same name on the file, a different illness in the belly."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks into the pouch.</b></li><li>With an ileal pouch four to eight stools are normal. Clearly more with urgency: look inside.</li><li>Rule out C. difficile, CMV, Crohn's, cuffitis, a narrow spot and a leak. Stop ibuprofen.</li><li>First attack: ciprofloxacin or metronidazole for two weeks. Often: look again, small doses in turn, vedolizumab.</li><li>No stool with vomiting is no pouchitis but a blockage: surgeon now.</li></ul>"
  });

  add({
   "id": "a-small-fall-from-a-stool-71m",
   "chapter": "diffuse-idiopathic-skeletal-hyperostosis",
   "chapterTitle": "Diffuse idiopathic skeletal hyperostosis (DISH, Forestier disease)",
   "title": "A small fall from a stool",
   "teaser": "He fell off a stool, 40 centimetres high. 'Bruised,' says the X-ray report, 'severe wear'. He can go home. He gets up like a man made of one plank, and when he sits down his legs tingle. Forty centimetres is nothing. Not for a back like yours. For a back like his it's a great deal.",
   "specialty": "Spine",
   "hue": 208,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Distrusts the Stiff Back",
   "diagnosis": "Unstable fracture of a stiff spine (DISH)",
   "patient": "Man, 71 years, 92 kg",
   "setting": "Emergency room, Gelephu",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "98",
    "BP": "148/86",
    "SpO2": "95%",
    "RR": "20"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "A healthy spine is a chain: it gives way. In some older people, often with sugar and weight, bone flows down the front like candle wax until the chain has become a rod. Mostly it bothers nobody. But a rod doesn't bend, it snaps, right across, and with every movement both halves work like a lever on the spinal cord. The X-ray hides it behind all that wax. Whoever sends him home sends him into the wheelchair."
   },
   "objectives": [
    {
     "t": "Recognise a stiffened spine and what it means after a fall",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Order the CT that the X-ray can't replace",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Lay and move him so that nothing snaps",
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
   "intro": "<p><b>Fell backwards off a low stool this morning, strong pain between the shoulder blades.</b> <b>Back stiff for years, type 2 diabetes for 15 years.</b> X-ray: 'severe wear, no fracture seen'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "FALL: how, height, head?; PAIN new, different from usual?; LEGS: tingling, weak, electric; URINE since the fall?, bowel, numb seat; NECK pain; since when STIFF, from young/morning > 30 min/better by moving (ankylosing spondylitis!)?; SWALLOWING, hoarse; sugar, weight; blood thinner; breathless; how was he brought here (sitting?); earlier falls; bone tablets, fluoride area",
       "a": "<b>New, cutting pain with every movement; legs tingling when sitting up; urine passed at noon; bread has got stuck for two years; stiff since about 60; no blood thinner.</b>",
       "k": "key",
       "min": 1,
       "why": "Tingling when sitting up: the break moves. From this sentence on he lies flat.",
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
       "t": "LYING, don't sit up!; roll with FOUR people like a log; every process pressed: where?; step?; feeling from the neck to the anus, every toe, squeeze reflex; reflexes; how bent is he NATURALLY (keep that shape!); chest: ribs, lungs; belly; bladder",
       "a": "<b>Sharp pain at the 9th chest vertebra; legs strong, feeling normal lying down; squeeze reflex there; natural hump, head doesn't reach the couch.</b>",
       "k": "key",
       "min": 1,
       "why": "His head doesn't reach the couch: lay pillows under it. Pressing him flat would open the break.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the WHOLE spine",
       "tier": 2,
       "tat": 30,
       "a": "<b>Break right through the 9th chest vertebra, 4 mm open at the front; bone flowing over nine vertebrae, discs preserved, hip-back joints normal.</b>",
       "k": "key",
       "why": "On the X-ray it lay behind the bone wax. Whole spine, because one in ten has a second one.",
       "sec": "invest"
      },
      {
       "t": "MRI of the spine",
       "tier": 2,
       "tat": 60,
       "a": "<b>Small bleed behind the vertebra, cord still free.</b>",
       "k": "key",
       "why": "The bleed can grow. It tells you to hurry.",
       "sec": "invest"
      },
      {
       "t": "Blood count, clotting, group, sugar",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 12.8; normal; sugar 14.</b>",
       "k": "key",
       "why": "He's going to theatre. Sugar to 8–10 beforehand.",
       "sec": "invest"
      },
      {
       "t": "The X-ray once more",
       "tier": 1,
       "tat": 20,
       "a": "<b>In hindsight a fine line.</b>",
       "k": "key",
       "why": "A normal X-ray never rules out anything in a stiff back.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bruised?",
     "q": "Stiff diabetic, low fall, new cutting pain, X-ray 'only wear'. What do you do?",
     "sec": "glance",
     "teach": "STIFF spine (DISH, ankylosing spondylitis) + ANY fall + NEW pain = BROKEN + UNSTABLE until CT of the WHOLE spine. X-RAY misses ~half. DISH: bone flows ≥ 4 vertebrae, DISCS good, hip-back joints FREE, old, sugar. ANKYLOSING: young, morning, joints fused. DELAY = PARALYSIS (up to 1 in 3–5 late cord damage). ALSO without pain if drunk/confused.",
     "options": [
      {
       "t": "Leave him lying, CT of the whole spine now",
       "ok": true,
       "why": "The rod was broken. The film hid it.",
       "ref": "DISH chapter, glance (after any fall CT the whole spine: fused spine breaks easily and unstably), bt note"
      },
      {
       "t": "Home with diclofenac, X-ray's normal",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "On the third step his legs would've been gone."
      },
      {
       "t": "Have him sit up and see whether it works",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He's just told you that it tingles then."
      },
      {
       "t": "Appointment for a CT next week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Until then he'd be levering it open every day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How does he lie?",
     "q": "The ambulance men want to press him flat on to the hard board with a collar, 'by the book'. What do you say?",
     "sec": "manage",
     "teach": "HIS natural BEND stays: PILLOWS/blankets under head and upper back until it fits; NO straightening, NO standard collar with a hump (opens the neck break!). LOG roll with 4. VACUUM mattress. PADS: pressure sores in 2 h. HEAD tilted 20–30° as a whole. NERVES every hour, WRITTEN. PAIN: paracetamol 1 g, morphine 2 mg steps; NO NSAID before theatre/bleed. CATHETER. ENOXAPARIN only after surgeon.",
     "options": [
      {
       "t": "'He stays in the shape he's got. Pillows under the head, roll him with four people, check the legs every hour'",
       "ok": true,
       "why": "The book was written for straight backs.",
       "ref": "Ankylosed spine immobilisation STANDARD (AO Spine/ATLS); DISH chapter, scenarios"
      },
      {
       "t": "Press him flat, rules are rules",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With force you'd open the break at the front."
      },
      {
       "t": "Let him sit, it's more comfortable for him",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "His legs tingled when he was sitting."
      },
      {
       "t": "Hang him on a rope to stretch",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Pulling on a rod that's broken."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plaster corset?",
     "q": "The ward: 'Corset and bed rest for six weeks, like other vertebral breaks.' What do you say?",
     "sec": "complications",
     "teach": "THIS break isn't an egg-shaped squashed vertebra: ALL THREE columns through + LONG LEVER: UNSTABLE: OPERATION: long rods ≥ 3 vertebrae above + below, small cuts possible, within 24–48 h; EARLIER with leg weakness/bleed growing. CORSET only if he can't be operated: high death rate, moves on. BED 6 weeks at 71: lungs, clots, sores. TRANSFER: flat, own shape, doctor along: Thimphu/air.",
     "options": [
      {
       "t": "'No: this break goes right through and swings like two levers. He needs rods, soon; I'm calling Thimphu now'",
       "ok": true,
       "why": "Helicopter, eleven hours, twelve screws. He walked out.",
       "ref": "Ankylosed spine fracture surgery STANDARD (AO Spine); DISH chapter, complications (unstable fracture)"
      },
      {
       "t": "'Agreed, corset'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It holds a shirt together, not this break."
      },
      {
       "t": "'Cement into the vertebra'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That's for squashed ones, not for ones broken through."
      },
      {
       "t": "'Get up tomorrow and walk'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Straight into the wheelchair."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bread",
     "q": "After the operation he mentions: 'Bread's been sticking for two years.' What do you do about that?",
     "sec": "presentation",
     "teach": "BONE at the front of the NECK presses on the GULLET: solids, better with head forward; hoarse; rarely SHORT OF BREATH. DON'T put it down to that at once: > 60 + swallowing = CAMERA: CANCER first! (careful: camera can injure at the bone ledge: tell them.) BARIUM swallow + side X-ray. HELP: small bites, soft, head forward; severe/weight loss: plane the bone off. TUBE into the windpipe difficult: warn ANAESTHETICS.",
     "options": [
      {
       "t": "Rule out cancer with a careful camera, barium swallow from the side, and small soft bites until then",
       "ok": true,
       "why": "It was the bone. But only after having looked was one allowed to say it.",
       "ref": "DISH chapter, glance (treat dysphagia from cervical osteophytes), invest (barium swallow); alarm symptom STANDARD (NICE)"
      },
      {
       "t": "'That's from the back', done",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It could've been two illnesses."
      },
      {
       "t": "Omeprazole, see you in a year",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Swallowing trouble at 71 doesn't get a year."
      },
      {
       "t": "Eat harder things as training",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He'd choke on them sooner or later."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His back afterwards",
     "multi": true,
     "q": "What goes into the letter to the BHU? Select all that apply.",
     "sec": "followup",
     "teach": "'STIFF SPINE: every fall = CT, even without much pain' in RED. FALLS: rails, light, shoes, no stools!, eyes, hypo?, sleeping tablets away. MOVE: walking, stretching, breathing daily: bending gently, no jerking/manipulation. METABOLISM: HbA1c, weight (92 kg), pressure, fats: heart kills more often than the back. BONE density, vitamin D. HIP replacement: extra bone grows: tell them. PAIN paracetamol.",
     "options": [
      {
       "t": "In red: 'Stiff spine. After any fall lay him flat and do a CT.'",
       "ok": true,
       "why": "The next houseman won't have to be clever, only able to read.",
       "ref": "DISH chapter, glance, bt note (older patients with stiff spines after a fall need CT)"
      },
      {
       "t": "Walk and stretch daily, and look after sugar and weight",
       "ok": true,
       "why": "The bone wax runs down in people with sugar.",
       "ref": "DISH chapter, glance (exercise, risk control), patho"
      },
      {
       "t": "No more stools: rail, light, sturdy shoes, sleeping tablets checked",
       "ok": true,
       "why": "Forty centimetres were enough once.",
       "ref": "Falls prevention STANDARD (NICE); DISH chapter, manage"
      },
      {
       "t": "A bone-setter is to loosen the back with a jerk",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He'd break it a second time."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Distrusts the stiff back.</b></li><li>Stiff spine and a fall, however small, with new pain: CT of the whole spine. An X-ray rules out nothing.</li><li>DISH: bone flows over four or more vertebrae, discs and hip-back joints are fine; often diabetes.</li><li>Keep him in his natural shape, roll with four people, check the legs hourly. The break needs rods.</li><li>Swallowing trouble: first rule out cancer, then blame the bone.</li></ul>"
  });

  add({
   "id": "the-first-ten-steps-44m",
   "chapter": "achilles-tendinopathy",
   "chapterTitle": "Achilles tendinopathy (mid-portion and insertional)",
   "title": "The first ten steps",
   "teaser": "In the morning he goes downstairs sideways, like a crab. After ten steps it gets better, after the third kilometre worse. He's registered for the Snowman run in five months. 'Give me the injection,' he says, 'the one my friend had.' You ask how his friend is. 'In plaster,' he says.",
   "specialty": "Tendon and sport",
   "hue": 142,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Loads Instead of Rests",
   "diagnosis": "Achilles tendinopathy, mid-portion",
   "patient": "Man, 44 years, 81 kg",
   "setting": "Sports clinic, Thimphu",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "58",
    "BP": "126/78",
    "SpO2": "98%",
    "RR": "12"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Everyone wants to rest a tendon. That's wrong, and it's the most expensive mistake there is. A tendon's no muscle that's exhausted; it's a rope that's become too weak for its load. In plaster it gets weaker still. It becomes strong only by carrying: slowly, heavily, regularly, for months. Nobody can inject that. But one can explain it so that he goes along with it."
   },
   "objectives": [
    {
     "t": "Distinguish a sore tendon from a torn one in half a minute",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the reasons, tablets included",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give load like a medicine: dose, frequency, duration",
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
   "intro": "<p><b>Pain in the right Achilles tendon for three months, worst on the first steps in the morning.</b> <b>Running raised from 20 to 60 km a week in a month.</b> Three weeks' rest helped until the first run.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE: 2–6 cm above the heel or right AT the heel bone?; morning, first steps; running: how much, how quickly raised, hills, shoes; CRACK like a kick? (torn!); CIPROFLOXACIN/levofloxacin last 6 months, cortisone, statin; sugar, weight, thyroid, FAMILY cholesterol (lumps on tendons!); both sides + morning back stiffness, psoriasis, eye (enthesitis); calf swollen (clot); goal, job; what tried",
       "a": "<b>4 cm above the heel; no crack; ciprofloxacin for diarrhoea four weeks before it began; father had a heart attack at 47; back fine.</b>",
       "k": "key",
       "min": 1,
       "why": "Two traces: an antibiotic that weakens tendons, and a father with a heart attack at 47. Feel for lumps.",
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
       "t": "Lying face down, feet hanging: both the same angle?; squeeze the CALF: foot moves? (THOMPSON); gap?; feel: thick, tender WHERE, lumps; one-legged heel raise: how many?, pain; ankle bends?; calf measured; heel bone; knuckle tendons, eyelids (cholesterol); joints, skin",
       "a": "<b>Squeezing: foot moves; spindle-shaped thickening 4 cm above the heel, tender when pinched; right 9 heel raises, left 27; no lumps on hands.</b>",
       "k": "key",
       "min": 1,
       "why": "9 to 27: that's not a tendon with inflammation, it's a leg that's too weak for 60 km.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound",
       "tier": 2,
       "tat": 15,
       "a": "<b>Thickened, dark, new vessels; fibres continuous.</b>",
       "k": "key",
       "why": "Only when it's doubtful. Thick tendons also exist without pain: it's the leg that's treated, not the picture.",
       "sec": "invest"
      },
      {
       "t": "Sugar, fats, thyroid",
       "tier": 1,
       "tat": 1440,
       "a": "<b>LDL 212, HbA1c 5.6%, TSH normal.</b>",
       "k": "key",
       "why": "LDL 212 and a father at 47: inherited high cholesterol likely. The tendon has perhaps saved his heart.",
       "sec": "invest"
      },
      {
       "t": "Score sheet for pain and function (VISA-A)",
       "tier": 1,
       "tat": 10,
       "a": "<b>48 out of 100.</b>",
       "k": "key",
       "why": "Measure at the start, or nobody will believe in the progress.",
       "sec": "invest"
      },
      {
       "t": "MRI",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "It'd cost a lot and change nothing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Half a minute",
     "q": "What do you do FIRST with any painful Achilles tendon?",
     "sec": "glance",
     "teach": "THOMPSON: face down, squeeze the calf: foot DOESN'T move = TORN: point the foot down, splint, today. 1 in 5 tears are missed ('sprained', can still walk!). THEN: 2–6 cm above = MIDDLE; AT the bone = INSERTION (other exercise!). BOTH sides + morning back/psoriasis: rheumatic. CALF thick, warm: CLOT. CHILD 8–14: growth plate (Sever). LUMPS + family: cholesterol.",
     "options": [
      {
       "t": "Squeeze the calf and see whether the foot moves; then ask about ciprofloxacin and cortisone",
       "ok": true,
       "why": "It moves. So it's sore, not torn.",
       "ref": "Achilles tendinopathy chapter, glance (Thompson test; stop any fluoroquinolone)"
      },
      {
       "t": "MRI first",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Your hand's quicker and free of charge."
      },
      {
       "t": "Plaster for safety's sake",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "In plaster it'd become even weaker."
      },
      {
       "t": "Let him run and watch",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "If it had been torn, a bad idea."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The injection",
     "q": "'My friend got cortisone into it, he was pain-free for two weeks.' What do you answer?",
     "sec": "conflicts",
     "teach": "CORTISONE into/at the ACHILLES: pain gone for weeks, tendon weaker: TEARS. NO. CIPRO/levofloxacin: STOP, in future another antibiotic; note 'tendon' in the file; risk × 3–4, more > 60 + with cortisone. IBUPROFEN a few days okay, no cure. SHOCK waves: after ≥ 3 months without success, together with exercise. PLASMA injections: no use proven. LASER: no. INSOLE wedge: eases a little.",
     "options": [
      {
       "t": "'And then it tore. Cortisone takes away the pain and the strength. I'll give you something slower that lasts'",
       "ok": true,
       "why": "He looked at his foot, and thought of the plaster.",
       "ref": "Achilles tendinopathy chapter, glance (avoid steroid injections), subtitle (rupture risk; no low-level laser)"
      },
      {
       "t": "'All right, a small one'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A small one's enough for a big tear."
      },
      {
       "t": "'Then plasma from your own blood'",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Expensive, and no better than salt water in studies."
      },
      {
       "t": "'Another course of ciprofloxacin, there's perhaps a germ'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That's what helped to weaken it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Load as a dose",
     "q": "How exactly do you prescribe the exercise?",
     "sec": "manage",
     "teach": "1. HOLD on tiptoe 5 × 45 s, 1–2 ×/day (eases pain). 2. HEAVY + SLOW: heel raises, 3 s up, 3 s down, 3–4 × 6–15, every 2nd day, with RUCKSACK (+ 5 kg/week), knee straight + bent; ON A STEP lower the heel below the edge (MIDDLE only!). 3. HOP, skip from week 8–12. PAIN up to 3–5/10 during it allowed, gone next morning. ≥ 12 WEEKS. RUNNING: on the flat, less, not zero.",
     "options": [
      {
       "t": "Heel raises slow and heavy, every second day, with a rucksack that gets heavier, at least twelve weeks; a little pain is allowed, if it's no worse next morning",
       "ok": true,
       "why": "Three kilos of rice in the bag. In the tenth week twenty.",
       "ref": "Achilles tendinopathy chapter, glance (progressive calf loading at least 12 weeks: isometric, heavy slow resistance, plyometric), subtitle (JOSPT 2024)"
      },
      {
       "t": "Stretch a little when you think of it",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Too little for a rope that has to carry 81 kg."
      },
      {
       "t": "Complete rest for three months",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It'd come back with the first run. It already has."
      },
      {
       "t": "Only without any pain at all",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Then he'd never even begin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the bone",
     "multi": true,
     "q": "The next runner, 52, has pain right at the heel bone, not above it. What's different? Select all that apply.",
     "sec": "scenarios",
     "teach": "INSERTION: tendon is SQUEEZED against the bone when the toes come up: NO lowering below the step: exercise on the FLAT floor; HEEL WEDGE 1–2 cm in the shoe for weeks; SOFT heel cap/open; no calf stretching. X-RAY: spur, bone lump. LONGER: 4–6 months. SHOCK waves work well here. BOTH + morning stiff back/psoriasis: HLA-B27, rheumatologist. GOUT: uric acid.",
     "options": [
      {
       "t": "Heel raises on the flat floor, don't drop the heel below the step",
       "ok": true,
       "why": "Over the edge the bone would rub the tendon.",
       "ref": "Achilles tendinopathy chapter, glance (for insertional pain avoid dropping the heel below step level), subtitle"
      },
      {
       "t": "A heel wedge in both shoes, and a soft heel cap",
       "ok": true,
       "why": "Two centimetres that let it breathe.",
       "ref": "Insertional tendinopathy care STANDARD (JOSPT 2024); Achilles tendinopathy chapter, manage"
      },
      {
       "t": "Ask about morning back stiffness, psoriasis and red eyes",
       "ok": true,
       "why": "A heel can be the first joint of a rheumatic illness.",
       "ref": "Achilles tendinopathy chapter, ddx (enthesitis, spondyloarthritis), invest"
      },
      {
       "t": "Stretch the calf against the wall as hard as he can",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "That presses the tendon against the bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The father at 47",
     "q": "LDL 212, father had a heart attack at 47. He only wants to talk about running. What do you do?",
     "sec": "populations",
     "teach": "LDL ≥ 190 or thick tendon + family heart early = FAMILIAL HIGH CHOLESTEROL (1 in ~300): untreated half of the men have a heart attack by ~50. ATORVASTATIN 40 mg; goal LDL halved + < 70–100. STATIN + tendon: hardly a reason not to. MUSCLES: ache? CK. CHILDREN, siblings: fats tested (from 5–10 years). ECG, pressure, smoking. 'RUNNING doesn't protect enough here.'",
     "options": [
      {
       "t": "'Your tendon will heal. Today we'll look after the other thing: atorvastatin 40 mg, and your children should have their blood tested'",
       "ok": true,
       "why": "He came because of a rope. He kept his heart.",
       "ref": "Familial hypercholesterolaemia STANDARD (ESC/EAS 2025); Achilles tendinopathy chapter, subtitle (risk factors)"
      },
      {
       "t": "'You're a runner, your heart's healthy'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His father was perhaps slim as well."
      },
      {
       "t": "'Less butter, see you in a year'",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "From 212 butter takes ten away at most."
      },
      {
       "t": "Write it in the letter, small print",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The most important number of the day, in the smallest print."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Loads instead of rests.</b></li><li>Painful Achilles tendon: squeeze the calf. Foot doesn't move = torn.</li><li>Ask about ciprofloxacin and cortisone. Never inject cortisone into it.</li><li>Heel raises, heavy and slow, at least twelve weeks. A little pain is allowed. At the heel bone: only on flat ground.</li><li>Thick tendons and early heart attacks in the family: measure the cholesterol.</li></ul>"
  });

  add({
   "id": "a-hundred-and-eighteen-on-the-sofa-28f",
   "chapter": "inappropriate-sinus-tachycardia",
   "chapterTitle": "Inappropriate sinus tachycardia",
   "title": "A hundred and eighteen on the sofa",
   "teaser": "Her watch wakes her: 'Your heart rate's unusually high.' She's sitting on the sofa, reading. 118. On the stairs 160. Three doctors said 'nerves', the fourth gave her diazepam. She's shown the chart on her telephone so many times that she knows every spike. She asks: 'Is my heart going to wear out?'",
   "specialty": "Heart",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Clears the List First",
   "diagnosis": "Inappropriate sinus tachycardia",
   "patient": "Woman, 28 years, 52 kg",
   "setting": "Cardiology outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "118",
    "BP": "112/70",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A fast pulse is nearly always an answer: to fever, bleeding, thyroid, a clot, fear, coffee. Slowing it down without looking for the question means switching off the smoke alarm while the kitchen's burning. Only when the list is empty, and it's a long one, may one say: this heart's own clock ticks too fast. Then the best news of the day comes: it doesn't wear out from it."
   },
   "objectives": [
    {
     "t": "Search for the cause of a fast pulse in the right order",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell it from POTS and from a rhythm fault that looks similar",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Reassure truthfully and slow it only as much as she needs",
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
   "intro": "<p><b>Pulse over 100 at rest for nine months, tired, palpitations on every staircase.</b> <b>Never fainted, no chest pain.</b> Four energy drinks a day at the call centre.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALWAYS or in FITS (sudden start/stop = rhythm fault)?; at NIGHT asleep: normal?; on STANDING UP (dizzy)?; PERIODS heavy, bleeding, pale; PREGNANT?; weight, heat, trembling; fever, sweat, cough (TB); breathless, leg, pill (CLOT); infection/Covid before; COFFEE, energy drinks, cold tablets, salbutamol, thyroxine, slimming, cannabis, ara stopped; fear, sleep; heart in the family, sudden death; sport since when no longer",
       "a": "<b>Always, slowly up and down; asleep 82; not worse on standing up; after flu nine months ago; four energy drinks, two coffees; periods normal; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "Slowly up and down: the heart's own clock. A rhythm fault jumps on and off like a switch.",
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
       "t": "Pulse, pressure LYING and after 1, 3, 5, 10 min STANDING; temperature; thyroid, trembling hands, eyes; pale; heart sounds, murmur, 3rd sound; lungs; neck veins, legs; belly; weight course; mood",
       "a": "<b>Lying 112, after 10 min standing 128, pressure unchanged; thyroid normal; not pale; no murmur; legs normal.</b>",
       "k": "key",
       "min": 1,
       "why": "+16 on standing: POTS needs +30 or more. And lying down she's already fast: that isn't POTS.",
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
       "a": "<b>Regular, 116; normal waves.</b>",
       "k": "key",
       "why": "Before every beat a normal first wave: the right clock is ticking. Just too fast.",
       "sec": "invest"
      },
      {
       "t": "TSH, blood count, iron, CRP, salts, pregnancy test",
       "tier": 1,
       "tat": 1440,
       "a": "<b>TSH 1.8; Hb 13.1; ferritin 38; the rest normal; negative.</b>",
       "k": "key",
       "why": "The six most common causes for the price of one tube of blood.",
       "sec": "invest"
      },
      {
       "t": "24-hour ECG",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Mean 101; awake 114, asleep 84; no jumps.</b>",
       "k": "key",
       "why": "Mean over 90 and slow transitions: that's the definition.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 30,
       "a": "<b>Normal, pump strength 62%.</b>",
       "k": "key",
       "why": "Rules out a weak heart that beats fast because it has to. And one that has become weak from it.",
       "sec": "invest"
      },
      {
       "t": "Cortisol/adrenal hormones in the urine",
       "tier": 3,
       "tat": 2880,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "Only with attacks of high pressure, sweating and headache.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nerves?",
     "q": "118 on the sofa. Before anybody says 'nerves': what comes first?",
     "sec": "glance",
     "teach": "FAST pulse = ASK WHY: BLOOD (Hb), THYROID (TSH), FEVER/TB, DRY, CLOT in the lung, HEART weak/inflamed, PREGNANT, low sugar, PAIN, FEAR, MEDICINES (salbutamol, thyroxine, cold tablets), CAFFEINE, withdrawal. RHYTHM: ECG 12 leads: is it really the normal clock? 150 fixed = FLUTTER! JUMPS = SVT. ALARM: faint, breathless, oxygen low, murmur, family death.",
     "options": [
      {
       "t": "ECG, blood count, thyroid, pregnancy test, pulse lying and standing, and go through every drink and tablet with her",
       "ok": true,
       "why": "Four energy drinks. Nobody'd asked.",
       "ref": "Inappropriate sinus tachycardia chapter, glance (only after excluding hyperthyroidism, anaemia, infection, dehydration, stimulants, anxiety, POTS)"
      },
      {
       "t": "Diazepam",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It mostly calms the doctor."
      },
      {
       "t": "Bisoprolol at once, the pulse is too high",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The smoke alarm off, without having looked for fire."
      },
      {
       "t": "Burn away the clock",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At the first visit? She'd perhaps need a pacemaker."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which fast one?",
     "q": "All blood values normal. How do you tell this from POTS and from a rhythm fault?",
     "sec": "ddx",
     "teach": "IST: ALREADY fast LYING (> 100), 24-h mean > 90, slowly up/down, normal P wave. POTS: lying NORMAL, STANDING + ≥ 30 (teenagers ≥ 40) within 10 min, pressure stays: salt, water, stockings. ATRIAL tachycardia: P wave DIFFERENT, jumps. SVT: on/off like a switch, 150–220, no P. FLUTTER: ~150 fixed. FEAR: with cause, normal asleep. DECONDITIONED: weeks in bed.",
     "options": [
      {
       "t": "Already fast lying down, only +16 on standing, mean 101, no jumps, normal waves: inappropriate sinus tachycardia",
       "ok": true,
       "why": "Four numbers, and three other illnesses are gone.",
       "ref": "Inappropriate sinus tachycardia chapter, subtitle (24-hour mean above 90; exclude POTS), ddx, invest"
      },
      {
       "t": "POTS, because she's young",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "There the pulse is normal lying down."
      },
      {
       "t": "SVT: press on the neck",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "SVT jumps. This one climbs."
      },
      {
       "t": "Panic: psychiatrist",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Is she afraid because it's racing, or the other way round?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Does it wear out?",
     "q": "'Is my heart going to wear out?' What do you say?",
     "sec": "overview",
     "teach": "HONEST: BENIGN; heart weakness from it extremely rare: ultrasound is normal, repeat only if she gets worse (every 1–2 years). LIFE expectancy normal. 'It's not in your head: it's the clock.' OFTEN improves over months–years. WATCH: alarm off, look 1 ×/week, not 100 ×/day (fear drives it up). ALLOWED: sport, travel, sleep, children. COME with: faint, breathless lying, jumps.",
     "options": [
      {
       "t": "'No. Your heart's strong and healthy, only its clock ticks too fast. You haven't imagined it, and it isn't dangerous'",
       "ok": true,
       "why": "She put the telephone down. It said 104.",
       "ref": "Inappropriate sinus tachycardia chapter, subtitle (prognosis benign), glance (reassure)"
      },
      {
       "t": "'Possibly, we'll have to see'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That sentence makes 118 into 135."
      },
      {
       "t": "'It's just your nerves'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That's what the last three said. She's still here."
      },
      {
       "t": "'Protect yourself, no more stairs'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Resting makes the pulse go faster still."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What she does herself",
     "multi": true,
     "q": "What do you begin with, before a tablet? Select all that apply.",
     "sec": "manage",
     "teach": "CAFFEINE down over 1–2 weeks (abruptly: headache): energy drink 0. COLD tablets (pseudoephedrine) no. WATER 2–2.5 L, salt normal–more if pressure low. SLEEP 7–8 h (shift!). TRAINING: start LYING/sitting: exercise bike, rowing, swimming 20 min × 3/week, pulse no matter, slowly longer over 3 months. BREATHE 6 ×/min for 10 min. FEAR: talk therapy as an addition. REVIEW after 6–8 weeks.",
     "options": [
      {
       "t": "Reduce the energy drinks to zero over two weeks",
       "ok": true,
       "why": "The first week was bad. The second made 118 into 106.",
       "ref": "Inappropriate sinus tachycardia chapter, glance (cut caffeine and stimulants), subtitle (lifestyle first)"
      },
      {
       "t": "Training three times a week, at first lying or sitting, slowly more",
       "ok": true,
       "why": "A trained heart needs fewer beats for the same staircase.",
       "ref": "Inappropriate sinus tachycardia chapter, glance (build exercise tolerance)"
      },
      {
       "t": "Switch off the watch alarm, look once a week",
       "ok": true,
       "why": "A hundred glances a day are a hundred small frights.",
       "ref": "Health anxiety and wearables STANDARD; Inappropriate sinus tachycardia chapter, manage"
      },
      {
       "t": "Three weeks of bed rest",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "After that the kitchen would be a mountain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which tablet, if any?",
     "q": "After eight weeks 104, but she can't manage the stairs at work. She'd like to have a child next year. What do you give her?",
     "sec": "drugs",
     "teach": "PROPRANOLOL 10–20 mg × 2–3 or METOPROLOL 25 mg × 2 (EML): asthma?, pressure low?, tired. GOAL: how she FEELS, not 60. IVABRADINE 2.5–5 mg × 2: works best, light flashes; HARMS the unborn: safe contraception, stop beforehand; not with diltiazem/clarithromycin. DON'T: digoxin, amiodarone. BURNING the clock away: no (pacemaker, comes back). CHILD wish: metoprolol/propranolol lowest, talk.",
     "options": [
      {
       "t": "Metoprolol 25 mg twice daily or a little propranolol, goal: stairs without a break; no ivabradine because she'd like to have a child",
       "ok": true,
       "why": "The stairs were called three floors, and then they were just stairs.",
       "ref": "Inappropriate sinus tachycardia chapter, bt note (propranolol or metoprolol first choice), glance (ivabradine not in pregnancy)"
      },
      {
       "t": "Ivabradine, it works best",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Best for the pulse, dangerous for the child."
      },
      {
       "t": "Digoxin",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It hardly slows a healthy clock, and poisons easily."
      },
      {
       "t": "Amiodarone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Thyroid, lungs, liver: for a harmless pulse."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Clears the list first.</b></li><li>A fast pulse is an answer: look for blood, thyroid, fever, clot, pregnancy, medicines and caffeine first.</li><li>Fast already lying down, 24-hour mean over 90, no jumps, normal waves, list empty: inappropriate sinus tachycardia.</li><li>Harmless, and not imagined. Caffeine off, training slowly up, watch alarm off.</li><li>Only then a small beta-blocker. Ivabradine never with a child wish. Don't burn the clock away.</li></ul>"
  });
})();
