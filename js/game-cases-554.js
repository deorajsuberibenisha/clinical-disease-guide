/* Clinical Quest cases, set 554 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-belly-that-fits-no-trousers-16mo",
   "chapter": "hepatoblastoma",
   "chapterTitle": "Hepatoblastoma",
   "title": "The trousers that won't close",
   "teaser": "'She's got a good appetite,' everyone says about the round belly. But arms and legs have grown thin, and her mother can't close her trousers any more. She was born at 27 weeks, a handful. Under the right ribs you feel something hard. It isn't food.",
   "specialty": "Child oncology",
   "hue": 14,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Thin Arms, Round Belly",
   "diagnosis": "Hepatoblastoma in a child born very early",
   "patient": "Girl, 16 months, 9 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "124",
    "BP": "88/52",
    "SpO2": "98%",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In the right hands more than eight in ten of the children with it in one part of the liver are cured. The way there leads through three things: feel gently, one blood value read by age, and a phone call today."
   },
   "objectives": [
    {
     "t": "Take a painless belly lump seriously",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read AFP by the age",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan chemotherapy, surgery and hearing together",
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
   "intro": "<p><b>Belly's grown for two months, arms thinner.</b> <b>Doesn't cry when it's touched.</b> <b>Born in week 27 with 900 g.</b> Eats less.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, who noticed; pain, fever, weight, vomits, stool, URINE red (kidney), jaundice; bruises, bone pain; born early, weight, ventilator; large tongue, one side of the body bigger, big at birth (Beckwith-Wiedemann); family: bowel polyps (FAP), childhood cancer; early breasts/pubic hair; hepatitis B of the mother; vaccines",
       "a": "<b>Mother noticed it while bathing; no red urine, no fever; 900 g at birth; both sides the same size; an uncle with 'many bowel polyps' operated on at 30.</b>",
       "k": "key",
       "min": 1,
       "why": "The uncle's polyps: write it down. It may concern the whole family.",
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
       "t": "GENTLY, once, not everybody!; which side, moves with breathing, crosses the middle?; spleen; pressure; colour; eyes (dark rings, trembling: neuroblastoma); tongue, limbs same length; skin; genitals; nodes; weight curve",
       "a": "<b>Hard, uneven, painless lump on the right that moves with breathing; pressure normal; not yellow; no signs of puberty.</b>",
       "k": "key",
       "min": 1,
       "why": "Moves with breathing: liver. Doesn't, at the side: kidney.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound, today",
       "tier": 1,
       "tat": 20,
       "a": "<b>10 cm solid lump in the right liver, vessels free; kidneys normal.</b>",
       "k": "key",
       "why": "An hour after the feeling, not next week.",
       "sec": "invest"
      },
      {
       "t": "AFP, read by AGE",
       "tier": 1,
       "tat": 20,
       "a": "<b>384,000 ng/mL (normal at this age under about 10).</b>",
       "k": "key",
       "why": "A newborn has tens of thousands NORMALLY. At 16 months that's proof enough for alarm.",
       "sec": "invest"
      },
      {
       "t": "Blood count, INR, ALT, bilirubin, potassium, urate, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 9.2, platelets 780; 1.1; 60; normal; fine; 0.2.</b>",
       "k": "key",
       "why": "Many platelets go with it.",
       "sec": "invest"
      },
      {
       "t": "MRI or CT of the liver with contrast, CT of the chest",
       "tier": 1,
       "tat": 40,
       "a": "<b>Two of four liver sections, big vessels free; lungs clear.</b>",
       "k": "key",
       "why": "PRETEXT II: that's what the plan is called after.",
       "sec": "invest"
      },
      {
       "t": "Needle sample according to protocol; hearing test, heart ultrasound",
       "tier": 1,
       "tat": 40,
       "a": "<b>Confirmed; hearing normal; normal.</b>",
       "k": "key",
       "why": "Hearing BEFORE cisplatin, or else one never knows what it's taken.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The lump",
     "q": "Hard, painless lump under the right ribs, moves with breathing, 16 months, born at 27 weeks. What do you do today?",
     "sec": "presentation",
     "teach": "CHILD + belly LUMP = CANCER until disproved: ultrasound TODAY, don't knead (Wilms can burst). LIVER < 3 y: HEPATOBLASTOMA (very early birth, Beckwith-Wiedemann, FAP). KIDNEY: Wilms (well, red urine, pressure). ADRENAL: neuroblastoma (ill, bones, crosses the middle). Stool: goes with a finger mark.",
     "options": [
      {
       "t": "Ultrasound today, AFP, and nobody else presses on the belly",
       "ok": true,
       "why": "The student doctors are allowed to look, not feel.",
       "ref": "Hepatoblastoma chapter, glance, presentation, ddx, populations (ex-preterm); handling STANDARD"
      },
      {
       "t": "Deworm and see her in a month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In a month it's twice as big."
      },
      {
       "t": "A laxative against constipation",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Stool leaves a dent. This doesn't."
      },
      {
       "t": "Belly massage with oil",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The very thing it mustn't have."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The number",
     "q": "AFP 384,000. What does this number tell you?",
     "sec": "invest",
     "teach": "AFP normal: newborn ~50,000 (more if early), 1 month ~3,000–10,000, 6 months ~< 100, from 8–12 months < 10–20. HERE: hepatoblastoma. AFP < 100 with a liver tumour: WORSE outlook/other tumour: sample. Falls = treatment works (half-life 5–7 days); rises again = relapse.",
     "options": [
      {
       "t": "At 16 months it ought to be under about 10: that speaks strongly for hepatoblastoma, and we'll measure the success by it",
       "ok": true,
       "why": "From now on there's a curve on the wall, and it's to fall.",
       "ref": "Hepatoblastoma chapter, glance, scenarios, pearls (age-normal AFP); age values STANDARD"
      },
      {
       "t": "High AFP's normal in small children",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In newborns. She's sixteen months old."
      },
      {
       "t": "The higher, the more hopeless",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "With this tumour a very LOW one is the bad sign."
      },
      {
       "t": "It proves hepatitis",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Hepatitis raises it a little, not to 384,000."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The order",
     "q": "Two of four liver sections, vessels and lungs free. How's she treated?",
     "sec": "manage",
     "teach": "CENTRE (from Bhutan: referral abroad, call TODAY). CISPLATIN first (shrinks it; under 10 kg dosed per KILO, by the protocol) + much fluid + ondansetron; ~4–6 courses; OPERATION in between; PRETEXT IV/central: TRANSPLANT, think of it early. Cisplatin: KIDNEY, Mg, HEARING. Some small ones: operate at once.",
     "options": [
      {
       "t": "In a children's cancer centre: cisplatin so that it shrinks, then take it out completely, then a few more courses",
       "ok": true,
       "why": "After the second course: 384,000 becomes 6,200.",
       "ref": "Hepatoblastoma chapter, glance, manage and drugs; cycle numbers and dosing rule STANDARD"
      },
      {
       "t": "Operate here tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "First smaller, then safer: less liver, less blood."
      },
      {
       "t": "Take her home, it's cancer",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "More than eight in ten live. That sentence belongs at the beginning."
      },
      {
       "t": "Cisplatin dosed like in an adult, by surface",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Under ten kilos that's often too much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The quiet harm",
     "q": "What must be checked again and again during cisplatin?",
     "sec": "pearls",
     "teach": "HEARING before every/every other course: high tones go first; for good; speech is just developing! SODIUM THIOSULFATE 6 h after cisplatin (where obtainable, not spread). No gentamicin/furosemide besides if avoidable. KIDNEY: creatinine, Mg, K. FEVER ≥ 38 with few white cells: antibiotic ≤ 1 h. No live vaccines.",
     "options": [
      {
       "t": "Hearing, kidney and magnesium. And fever during these months is always an emergency",
       "ok": true,
       "why": "She's just learning to speak. She needs the high tones.",
       "ref": "Hepatoblastoma chapter, invest (audiology, renal), manage (sodium thiosulfate) and pearls; fever rule STANDARD"
      },
      {
       "t": "Only her weight",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Important, but her ears don't stand on the scale."
      },
      {
       "t": "Nothing, children tolerate everything",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Much. Hearing doesn't grow back."
      },
      {
       "t": "Gentamicin as a precaution with every course",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Two drugs against the same ear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Years later",
     "multi": true,
     "q": "She's healthy. What stays on the plan? Select all.",
     "sec": "scenarios",
     "teach": "AFP monthly at first, then 3-monthly to ~3–5 y: relapse mostly in 2–3 y + pictures. FAP: gene test (APC): uncle! → bowel check from ~10–12 y, whole family. HEARING yearly, speech, school. Kidney, heart (doxorubicin). Vaccines again after 3–6 months. BECKWITH-WIEDEMANN children: ultrasound/AFP every 3 months to age 4. Parents: money, work, siblings.",
     "options": [
      {
       "t": "Measure AFP regularly for years: if it rises, look for the relapse",
       "ok": true,
       "why": "The curve stays on the wall till she starts school.",
       "ref": "Hepatoblastoma chapter, scenarios (rising AFP after resection); schedule STANDARD"
      },
      {
       "t": "Have the bowel polyps in the family looked into",
       "ok": true,
       "why": "The uncle's note from the first day now protects four cousins.",
       "ref": "Hepatoblastoma chapter, ddx and glance; FAP link STANDARD"
      },
      {
       "t": "Hearing and speech every year",
       "ok": true,
       "why": "A child who doesn't hear seems 'naughty'.",
       "ref": "Hepatoblastoma chapter, pearls (missed ototoxicity); follow-up STANDARD"
      },
      {
       "t": "Keep her away from other children for ever",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She's well. She needs children."
      },
      {
       "t": "Liver herbs from the market for strengthening",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For half a liver every unknown herb's a risk."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Child with a painless belly lump: ultrasound today, don't knead.</b></li><li>AFP is read by age. High fits hepatoblastoma, very low is an unfavourable sign.</li><li>Cisplatin, operation, in a centre. Transplant thought of early.</li><li>Hearing test before and during it. AFP for years.</li></ul>"
  });

  add({
   "id": "six-infections-in-one-year-38f",
   "chapter": "urethral-diverticulum",
   "chapterTitle": "Female urethral diverticulum",
   "title": "Six infections in one year",
   "teaser": "Nitrofurantoin, ciprofloxacin, cefalexin, again. Always better for three weeks. She's stopped sleeping with her husband because it hurts, and after passing water she drips into her clothes when she stands up. In six visits nobody's asked, and nobody's looked. It'd have taken two minutes.",
   "specialty": "Urology / Women's health",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Six Visits, No Look",
   "diagnosis": "Pouch of the urethra (urethral diverticulum)",
   "patient": "Woman, 38 years, 57 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "76",
    "BP": "118/74"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There's a small pocket at the urethra where urine and germs stay lying. No tablet empties a pocket. And whoever cuts into it because it 'looks like an abscess' leaves a hole between bladder and vagina."
   },
   "objectives": [
    {
     "t": "Ask the three embarrassing questions",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look, with consent and with somebody beside you",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take a picture before anybody cuts",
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
   "intro": "<p><b>Six bladder infections in twelve months.</b> <b>Burning, pain during sex, dribbling after passing water.</b> Always antibiotics, never examined.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "PRIVATELY: burning; pain during SEX; DRIBBLING after getting up; lump; pus, blood; how many proved by CULTURE, same germ?; urge, leaks on coughing; birth injuries, operations; stones, kidney pain, fever; STI, partner; sugar; periods; violence, fear?; what does it do to her",
       "a": "<b>All three; three cultures: always E. coli; a tender place 'at the front'; two births; nobody's ever hurt her; 'I thought that's how it is after children'.</b>",
       "k": "key",
       "min": 1,
       "why": "'That's how it is after children' has cost her a year.",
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
       "t": "Explain, ask, female companion, stop at any time. Belly, kidneys; look: outlet, caruncle; feel the FRONT wall along the urethra: soft tender lump?; press gently forward: PUS or urine from the outlet?; hard?; prolapse, cough test; womb",
       "a": "<b>Soft, tender swelling of 2 cm at the front wall, 2 cm behind the outlet; on pressing cloudy urine comes out; not hard.</b>",
       "k": "key",
       "min": 1,
       "why": "That one drop out of the outlet makes the diagnosis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine with culture",
       "tier": 1,
       "tat": 10,
       "a": "<b>E. coli, sensitive to nitrofurantoin and cefalexin.</b>",
       "k": "key",
       "why": "Treat the present one. But it's the seventh in the same pocket.",
       "sec": "invest"
      },
      {
       "t": "MRI of the pelvis",
       "tier": 1,
       "tat": 40,
       "a": "<b>Pocket half-moon round the urethra, 2.2 cm, thin wall, no firm part.</b>",
       "k": "key",
       "why": "The best map: size, neck, stone, tumour. If it's missing: ultrasound through the vagina.",
       "sec": "invest"
      },
      {
       "t": "Looking into urethra and bladder",
       "tier": 2,
       "tat": 30,
       "a": "<b>Small opening at 5 o'clock; bladder normal.</b>",
       "k": "key",
       "why": "For the surgeon: where's the door?",
       "sec": "invest"
      },
      {
       "t": "X-ray while passing water",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Overlooks many. MRI's better.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The seventh",
     "q": "Seventh infection in a year, always the same germ, three weeks' rest each time. What do you do differently?",
     "sec": "pearls",
     "teach": "RECURRENT (≥ 2 in 6 or ≥ 3 in 12 months): CULTURE, ASK (3 D: dysuria, dyspareunia, dribbling), LOOK. Same germ + quick return = germ's HOUSE: diverticulum, stone, leftover urine (scan), fistula. New germs, after sex: ordinary: drink, oestrogen cream after the menopause.",
     "options": [
      {
       "t": "Ask about pain during sex and dribbling, and examine the front wall with her consent",
       "ok": true,
       "why": "She breathes out. 'At last somebody's asking.'",
       "ref": "Urethral diverticulum chapter, glance, presentation, scenarios (6 UTIs a year) and pearls (endless antibiotics)"
      },
      {
       "t": "The next antibiotic, this time for a month",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Longer, but at the wrong address."
      },
      {
       "t": "'Drink more and wash better'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's washing herself sore as it is."
      },
      {
       "t": "Treat her husband",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Neither he nor she has brought this home."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One doesn't cut",
     "q": "The colleague: 'That's an abscess, I'll quickly open it.' What do you say?",
     "sec": "pearls",
     "teach": "NOT cut from the vagina: hole urethra–vagina (FISTULA), leaks day and night. Acute, big, pus, fever: antibiotic, NEEDLE at most by the urologist, plan. DD: Skene's gland (beside the outlet), Gartner's cyst (side, doesn't empty), prolapse, caruncle, CANCER (hard, bleeding).",
     "options": [
      {
       "t": "'Please don't. If it's a pouch of the urethra she'll have a fistula afterwards. First the MRI'",
       "ok": true,
       "why": "The scalpel stays in its wrapping.",
       "ref": "Urethral diverticulum chapter, ddx and pearls (incision and drainage: fistula)"
      },
      {
       "t": "'Yes, pus has to come out'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's coming out by itself, through the outlet."
      },
      {
       "t": "'Burn it with silver nitrate'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That'd be a burn on an already thin wall."
      },
      {
       "t": "'Just wait, it'll burst'",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Then the hole's there without a surgeon."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "q": "Pocket 2.2 cm, thin wall, pain, seven infections. What do you offer her?",
     "sec": "manage",
     "teach": "TROUBLE: remove through the vagina (experienced hand), in layers, catheter ~2 weeks. First no infection: NITROFURANTOIN 100 mg × 2, 5 days (kidney ok) or cefalexin 500 mg × 3. NO TROUBLE: may be watched. TELL: leaks on coughing ~1 in 6–10, fistula rare (few %), returns ~1 in 10. Pregnant: afterwards.",
     "options": [
      {
       "t": "First treat the infection, then have the pocket removed by somebody who does it often, and tell her the risks beforehand honestly",
       "ok": true,
       "why": "She asks four questions. Good ones.",
       "ref": "Urethral diverticulum chapter, glance, manage, drugs, populations; doses and complication rates STANDARD"
      },
      {
       "t": "Low-dose antibiotic for life",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "A dam round a pocket that goes on filling."
      },
      {
       "t": "Ciprofloxacin for three months",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Tendons and nerves pay, the pocket stays."
      },
      {
       "t": "An operation on the womb",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The womb's got nothing to do with it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hard spot",
     "q": "With another woman, 61, the MRI shows a solid knot in the pocket, and it bleeds. What do you think of?",
     "sec": "scenarios",
     "teach": "CANCER in the diverticulum (rare: adenocarcinoma, stones too): SOLID, blood, hard: biopsy in theatre, cystoscopy, CT, cancer team. BLOOD in the urine without infection > 40 y: always bladder + kidneys looked at.",
     "options": [
      {
       "t": "Of cancer in the pocket: take a sample, look into the bladder, and to the cancer team soon",
       "ok": true,
       "why": "Three weeks from the picture to the operation.",
       "ref": "Urethral diverticulum chapter, populations (postmenopausal), scenarios (solid component: biopsy)"
      },
      {
       "t": "Of an old infection: antibiotic",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Infections don't grow knots with their own vessels."
      },
      {
       "t": "Oestrogen cream and come in a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Good for dry skin, not for a knot."
      },
      {
       "t": "Of a stone, it doesn't matter",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A stone doesn't light up with contrast."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "What belongs to the time after the operation? Select all.",
     "sec": "glance",
     "teach": "CATHETER 10–14 days, don't pull, bag low; no sex 6 weeks (–12), no tampon, no heavy loads. LEAKS on coughing: pelvic floor, look again at 3 months. Water from the VAGINA: fistula: come. FEVER, blocked: same day. SEX pain: talk, slowly, lubricant, her pace; husband in on it. INFECTION again: culture + look.",
     "options": [
      {
       "t": "Leave the catheter in for about two weeks, and don't lift anything heavy for six",
       "ok": true,
       "why": "The seam's as thin as silk.",
       "ref": "Urethral diverticulum chapter, manage; catheter time STANDARD"
      },
      {
       "t": "If urine comes from the vagina, or if she leaks on coughing: come, both can be treated",
       "ok": true,
       "why": "One doesn't have to live with it. Tell her beforehand.",
       "ref": "Urethral diverticulum chapter, glance, scenarios (leakage after surgery)"
      },
      {
       "t": "Talk about closeness too, at her pace, with her husband if she'd like that",
       "ok": true,
       "why": "The year took more than her sleep.",
       "ref": "Urethral diverticulum chapter, presentation (dyspareunia); counselling STANDARD"
      },
      {
       "t": "Pull the catheter out herself if it's a nuisance",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The balloon would tear the seam."
      },
      {
       "t": "If it burns: the old tablets from the drawer",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "This time first the culture."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Bladder infections again and again + pain during sex + dribbling: examine the front wall.</b></li><li>Pus from the outlet on pressing: pouch of the urethra. MRI.</li><li>Don't cut into it from the vagina: fistula.</li><li>Solid part or bleeding: cancer until disproved.</li></ul>"
  });

  add({
   "id": "legs-of-an-old-man-at-23m",
   "chapter": "popliteal-artery-entrapment",
   "chapterTitle": "Popliteal artery entrapment syndrome (PAES)",
   "title": "Legs of an old man at twenty-three",
   "teaser": "After 400 metres his calf cramps up, he stops, two minutes, he can go on. Exactly like Grandfather, who's been smoking for fifty years. But he's a soldier, twenty-three, non-smoker, pulses perfect. Everybody's felt them. Lying down. Feet relaxed. 'Now push your foot against my hand,' you say, and leave your finger where it is.",
   "specialty": "Vascular surgery / Sports medicine",
   "hue": 206,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Leave the Finger There",
   "diagnosis": "Artery behind the knee trapped by the calf muscle",
   "patient": "Man, 23 years, 66 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "118/72",
    "Pulse": "58",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With each step the muscle squeezes the artery against the bone. At first it opens again. In time the wall scars, a clot forms, and one morning the foot stays cold."
   },
   "objectives": [
    {
     "t": "Recognise circulation pain in a young person",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test the pulse with the foot pushing down",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Free the artery before it's ruined",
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
   "intro": "<p><b>Calf pain on the right on running for a year, now on walking uphill too.</b> <b>Foot goes cold and pale and tingles.</b> Treated as <b>'shin splints'</b> with rest and ibuprofen.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE: calf or shin; after what distance, same each time; how long until it goes: minutes or hours; cold, pale, tingling; at rest, at NIGHT; worse walking than running?; one side; smoking, sugar, cholesterol, family; clots; fingers; training stepped up; drugs: anabolic, ergotamine; back",
       "a": "<b>Calf, 400 m, gone after two minutes; foot white; no pain at night; never smoked; no tablets.</b>",
       "k": "key",
       "min": 1,
       "why": "Gone in MINUTES = blood. Bone goes on hurting for hours.",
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
       "t": "Pulses groin, knee, foot on BOTH sides; then with the foot PUSHED DOWN and with it pulled up, knee straight; ankle index at rest and pushing; after running on the stairs; calf size, scars; press the shin bone: one spot?; feeling; belly: humming",
       "a": "<b>All there at rest; right foot pulse vanishes on pushing down, left weaker; index 1.06 → 0.58; shin doesn't hurt.</b>",
       "k": "key",
       "min": 1,
       "why": "At rest a normal leg, at work a sick one.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Doppler/duplex behind the knee, at rest and pushing",
       "tier": 1,
       "tat": 30,
       "a": "<b>Artery closed completely on the right on pushing.</b>",
       "k": "key",
       "why": "A clue, no proof: many healthy people squeeze it too.",
       "sec": "invest"
      },
      {
       "t": "MRI with vessels (or CT angiography), foot relaxed and pushing",
       "tier": 1,
       "tat": 40,
       "a": "<b>Artery makes a bow round the inner calf muscle; wall slightly thickened, open; on the left the same, milder.</b>",
       "k": "key",
       "why": "That's the proof: the muscle's attached in the wrong place.",
       "sec": "invest"
      },
      {
       "t": "Pressure in the muscle chambers after running",
       "tier": 2,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Excludes the other illness of young runners.",
       "sec": "invest"
      },
      {
       "t": "Cholesterol, sugar, clotting",
       "tier": 2,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Nothing speaks for ordinary hardening.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The finger",
     "q": "Pulses normal lying down. How do you find it nevertheless?",
     "sec": "glance",
     "teach": "PROVOKE: knee straight, foot pushed DOWN hard (or pulled up): pulse gone, index ↓. Then MRI/CTA in both positions. DD: COMPARTMENT syndrome of runners (shin, tight, pulses stay), SHIN bone stress (one spot, hurts for hours), cyst in the artery wall, back, clot.",
     "options": [
      {
       "t": "Leave the finger on the pulse and let him push his foot down hard: if the pulse disappears, the artery's being squeezed",
       "ok": true,
       "why": "'There, gone. And there again.' He feels it himself.",
       "ref": "Popliteal entrapment chapter, glance, presentation, ddx and pearls (check pulses with provocation)"
      },
      {
       "t": "Pulses normal: circulation excluded",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's how a year went by."
      },
      {
       "t": "X-ray of the shin bone",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Good against another suspicion, not this one."
      },
      {
       "t": "Treadmill until he drops",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "One can do that more gently with a finger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Enough proof?",
     "q": "The duplex shows the artery closing on pushing. The surgeon asks: 'Operate?' What do you say?",
     "sec": "pearls",
     "teach": "DUPLEX alone OVERCALLS: up to ~half of healthy athletes squeeze it. NEED: typical pain + index falls + ANATOMY on MRI/CTA. 'FUNCTIONAL' form (muscle just big): first training change, physio; operation less certain. ANATOMICAL: operate, also with few complaints.",
     "options": [
      {
       "t": "Not yet: many healthy people squeeze it too. First MRI, whether muscle or artery really run in the wrong place",
       "ok": true,
       "why": "The picture shows the bow. Now he can ask for a theatre date.",
       "ref": "Popliteal entrapment chapter, glance, scenarios (duplex only) and pearls (relying on duplex alone); proportion STANDARD"
      },
      {
       "t": "Yes, straight away",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Every second footballer in the team would then be operated on."
      },
      {
       "t": "No, he's young, it'll settle",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The wall's already thickened."
      },
      {
       "t": "A stent into the artery",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The muscle would crush it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Setting it free",
     "q": "MRI: muscle in the wrong place, artery still open. What's the right treatment?",
     "sec": "manage",
     "teach": "OPERATION: cut the muscle band, free the artery. WALL damaged/closed/bulge: VEIN bypass (own vein). In good time = only free it, ~9 in 10 well. OTHER side: ~1/3 or more: look, treat if anatomical. Aspirin 75–100 mg by the surgeon. Not: stent, balloon, exercise 'to stretch the artery'.",
     "options": [
      {
       "t": "Cut the wrongly attached muscle band and free the artery, in good time, before it needs a bypass",
       "ok": true,
       "why": "One cut, one night in hospital, one artery that stays his.",
       "ref": "Popliteal entrapment chapter, glance, manage and pearls (late referral: bypass needed); success rate STANDARD"
      },
      {
       "t": "Aspirin and go on running",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Aspirin doesn't move a muscle."
      },
      {
       "t": "Walk through the pain, like Grandfather",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For Grandfather it's right. Here every step harms."
      },
      {
       "t": "Cilostazol",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It widens arteries, but against a muscle it loses."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cold foot",
     "q": "A comrade with the same story rings: 'Since this morning my foot's been white and cold, the toes are numb.' What do you do?",
     "sec": "scenarios",
     "teach": "ACUTE LEG ISCHAEMIA: 6 P: pain, pale, pulseless, paraesthesia, paralysis, perishing cold. HEPARIN 80 IU/kg IV (70 kg: 5,600 IU) at once if no reason against, vascular surgeon NOW, leg low, not warmed, painkiller, nothing by mouth. NUMB + WEAK = hours count (≤ 6 h).",
     "options": [
      {
       "t": "Emergency: heparin straight into the vein and to the vascular surgeon at once. Numb toes mean that hours count",
       "ok": true,
       "why": "Three hours later the foot's pink again.",
       "ref": "Popliteal entrapment chapter, scenarios (acute cold foot: limb ischaemia pathway); heparin dose STANDARD"
      },
      {
       "t": "Hot water bottle and rub it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Numb skin burns without its noticing."
      },
      {
       "t": "Come to the clinic tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Tomorrow the foot's black."
      },
      {
       "t": "Ibuprofen, he's overdone it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Overdone muscles are warm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back on duty",
     "multi": true,
     "q": "The operation went well. What do you plan? Select all.",
     "sec": "populations",
     "teach": "WALK from day 1; stitches 10–14 days; jog ~6 weeks, full duty ~3 months. CHECK: index at rest + pushing, duplex at 1, 6, 12 months, then yearly if bypass. LEFT side: plan. WARN: cold, white, numb = same day; calf thick: clot. NO smoking ever. Army doctor: letter: who else has 'shin splints'?",
     "options": [
      {
       "t": "Look at the left leg too: it's often on both sides",
       "ok": true,
       "why": "The left one had already been weaker under the finger.",
       "ref": "Popliteal entrapment chapter, populations (bilateral: assess both legs)"
      },
      {
       "t": "Check pulse and ankle index again, pushing as well",
       "ok": true,
       "why": "Success is measured with the same trick as the illness.",
       "ref": "Popliteal entrapment chapter, invest (provocative ABI); schedule STANDARD"
      },
      {
       "t": "A letter to the army doctor: leg pain that goes in minutes needs a pulse test",
       "ok": true,
       "why": "Two others from his company are coming in March.",
       "ref": "Popliteal entrapment chapter, pearls (labelled as shin splints); feedback STANDARD"
      },
      {
       "t": "Never run again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He's to run. That's what it was done for."
      },
      {
       "t": "Compression stockings, as tight as possible",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "On an artery freshly freed that's the wrong present."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young person, calf pain after the same distance, gone in minutes, foot cold: circulation until disproved.</b></li><li>Feel the pulse while the foot's pushing down. Then MRI/CTA in both positions.</li><li>Duplex alone isn't enough. No stent.</li><li>Operate in good time. Suddenly cold and numb: emergency.</li></ul>"
  });

  add({
   "id": "full-term-but-small-2h",
   "chapter": "sga-infant",
   "chapterTitle": "Small for gestational age infant: newborn care and follow-up",
   "title": "Two kilos and wide-awake eyes",
   "teaser": "Thirty-nine weeks, 2,050 grams. He looks like a little old man: loose skin, big eyes, wide awake. 'He's lively, just small,' says the midwife, and is already writing the discharge. He's used up all his supplies in the womb. The sugar in his blood is just now running out, and he won't cry because of it.",
   "specialty": "Newborn care",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lively, Just Small",
   "diagnosis": "Small-for-dates newborn with low blood sugar and thick blood",
   "patient": "Newborn boy, 2 hours, 39 weeks, 2.05 kg",
   "setting": "District hospital maternity ward",
   "vitals": {
    "Temp": "36.1 °C",
    "Pulse": "148",
    "RR": "52",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Low sugar in a newborn makes no noise. It harms the brain while everybody's admiring how awake he is. A drop from the heel costs one minute."
   },
   "objectives": [
    {
     "t": "Know what a small-for-dates baby lacks",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat sugar and cold as a pair",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find out why he's small",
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
   "intro": "<p><b>Born two hours ago, term, 2,050 g.</b> Mother has <b>high blood pressure and chews doma and smokes cigarettes</b>. Cried at once. <b>Skin loose and dry, hands cool.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weeks sure (scan early?); weight on the CURVE; mother: PRESSURE, pre-eclampsia, smoking, alcohol, weight, anaemia, infections, rash, drugs (beta-blocker: sugar!); growth curve in pregnancy, movements; placenta; twins; earlier small babies; birth, Apgar; fed yet?; passed water?; group, syphilis, HIV, hepatitis B",
       "a": "<b>Pressure since week 32, labetalol; growth flattened since week 34; ten cigarettes; syphilis test negative; not fed yet.</b>",
       "k": "key",
       "min": 1,
       "why": "Labetalol in the mother: one more reason for low sugar.",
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
       "t": "Warm, skin to skin while examining!; weight, LENGTH, HEAD on curves: only thin (asymmetrical) or everything small?; awake, trembles, floppy; colour: dark red?; breath, heart; liver/spleen, petechiae, eyes (cataract); face, hands; palate; anus",
       "a": "<b>Weight under the 3rd centile, length and head normal; dark red; not trembling, good tone; liver normal, no spots.</b>",
       "k": "key",
       "min": 1,
       "why": "Head normal, body thin: the food ran short, late. Everything small + big liver: infection or genes, early.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood sugar from the heel, NOW",
       "tier": 1,
       "tat": 2,
       "a": "<b>32 mg/dL (1.8 mmol/L).</b>",
       "k": "key",
       "why": "Not when he trembles. He's small: that's reason enough.",
       "sec": "invest"
      },
      {
       "t": "Haematocrit from a VEIN",
       "tier": 1,
       "tat": 10,
       "a": "<b>67%.</b>",
       "k": "key",
       "why": "Over 65% = thick blood. From the heel it reads too high.",
       "sec": "invest"
      },
      {
       "t": "Platelets, bilirubin at 24 h",
       "tier": 2,
       "tat": 10,
       "a": "<b>118; 7.</b>",
       "k": "key",
       "why": "Slightly low platelets are common after pre-eclampsia: control.",
       "sec": "invest"
      },
      {
       "t": "CMV from urine/saliva (first 3 weeks), further tests",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed at present.</b>",
       "k": "key",
       "why": "Yes, if head small, liver big, spots, hearing test failed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two hours old",
     "q": "'He's lively, he's allowed home tonight.' What do you say?",
     "sec": "glance",
     "teach": "SGA < 10th centile (here < 3rd): SUGAR before feeds (≥ 24 h; first within 1–2 h), WARM, FEED ≤ 1 h then every 2–3 h, haematocrit, JAUNDICE, infection. No home before: sugar stable off help ≥ 3 ×, 36.5–37.5 °C, feeds well, ≥ 24(–48) h.",
     "options": [
      {
       "t": "'He's staying. He's got no reserves: sugar now and before every feed for at least 24 hours, warmth, and feed him straight away'",
       "ok": true,
       "why": "The discharge paper becomes a sugar chart.",
       "ref": "Small-for-gestational-age chapter, glance and pearls (no glucose checks, early discharge); discharge criteria STANDARD"
      },
      {
       "t": "'Yes, he looks fit'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He's looking so awake because he's hungry."
      },
      {
       "t": "'A bath first, then we'll see'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "At 36.1 °C a bath's a cold shower."
      },
      {
       "t": "'Sugar only if he has a fit'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "By then the brain's already lost something."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "32",
     "q": "32 mg/dL, awake, doesn't tremble, sucks well. What do you do in the next ten minutes?",
     "sec": "scenarios",
     "teach": "GEL 40% 200 mg/kg = 0.5 mL/kg = 1 mL into the cheek + BREAST/expressed milk at once, skin to skin; again in 30 MIN. Goal ≥ 45. STILL < 45, < 25 or TREMBLING/FIT/floppy/won't suck: VEIN: glucose 10% 2 mL/kg = 4 mL slowly, then 80 mL/kg/day = 164 mL/day ≈ 6.8 mL/h (~5.5 mg/kg/min). Not 25–50%!",
     "options": [
      {
       "t": "1 mL of glucose gel into his cheek, straight to the breast skin to skin, and measure again after 30 minutes. If it stays low: glucose by vein",
       "ok": true,
       "why": "After half an hour: 51. He sleeps on his mother.",
       "ref": "Small-for-gestational-age chapter, scenarios (glucose 1.8: gel + feed, monitor); doses and thresholds STANDARD"
      },
      {
       "t": "10 mL of glucose 50% by vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "So strong that it burns the vein, and the sugar plunges afterwards."
      },
      {
       "t": "Water with sugar from the bottle",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Too little sugar, no fat, and he forgets the breast."
      },
      {
       "t": "Measure again in six hours",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Six hours of hunger for a brain that eats only sugar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "36.1 °C",
     "q": "His hands are cool. How do you warm him?",
     "sec": "manage",
     "teach": "COLD burns SUGAR: warm = treat sugar. KANGAROO: naked on the bare chest, cap, dry nappy, blanket over both, as long as possible day + night (father too!); room ≥ 25 °C; no bath for 24 h+; measure 3-hourly → 6-hourly. < 36 or not rising: warmer. No hot water bottle (burns).",
     "options": [
      {
       "t": "Naked on his mother's bare chest, with cap and blanket over both, day and night, and Father takes turns",
       "ok": true,
       "why": "The best incubator in the house has a heartbeat.",
       "ref": "Small-for-gestational-age chapter, glance (skin-to-skin), manage; details STANDARD"
      },
      {
       "t": "Hot water bottle beside him",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Thin skin burns before anybody notices."
      },
      {
       "t": "Wrap him tightly in five blankets and put him down",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Blankets hold warmth. He's hardly making any."
      },
      {
       "t": "Next to the bukhari",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Too hot, too dry, and smoke for small lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dark red",
     "q": "Haematocrit from the vein 67%, he's red, drinks well, no complaints. What do you do?",
     "sec": "glance",
     "teach": "POLYCYTHAEMIA > 65% (placenta short of oxygen): sugar ↓, jaundice, poor feeding, breathless, fit, bowel. NO complaints 65–70%: FEED well/fluid, again in 6–12 h, bilirubin. COMPLAINTS or > 70–75%: specialist: partial exchange with SALINE: volume = 85 × 2.05 × (67 − 55) ÷ 67 ≈ 31 mL. Never just draw blood off.",
     "options": [
      {
       "t": "Feed him well, watch him and measure again in some hours. An exchange only if he has complaints or it gets much higher",
       "ok": true,
       "why": "In the evening 63. He's sleeping, pink and full.",
       "ref": "Small-for-gestational-age chapter, glance (haematocrit); thresholds and formula STANDARD"
      },
      {
       "t": "Draw off 30 mL of blood",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Then he'd be in shock: that's a sixth of all his blood."
      },
      {
       "t": "Iron, because he's small",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "He's got too much blood, not too little. Iron later."
      },
      {
       "t": "Nothing, red's healthy",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Red like that means thick. Look a second time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why, and what next",
     "multi": true,
     "q": "What belongs to him and his mother before they go home? Select all.",
     "sec": "populations",
     "teach": "BABY: weigh 2–3 days after, then weekly: 20–30 g/day; breast 8–12 ×; IRON 2 mg/kg from 2–6 weeks; catch up by 2 y; not: → growth clinic at 2–4 y. NOT fatten: later sugar, pressure. Hearing, vit K 1 mg given?, vaccines on time. MOTHER: pressure for 6 weeks, smoking + doma, next pregnancy: aspirin 75–150 mg from week 12, growth scans; spacing.",
     "options": [
      {
       "t": "Weigh in two to three days and then weekly, and plot on the curve until he's caught up",
       "ok": true,
       "why": "Most manage it by their second birthday.",
       "ref": "Small-for-gestational-age chapter, glance (catch up by 2 years), manage; weighing schedule STANDARD"
      },
      {
       "t": "Feed him steadily, but don't fatten him up",
       "ok": true,
       "why": "Whoever grows too quickly pays later with sugar and pressure.",
       "ref": "Small-for-gestational-age chapter, glance and pearls (overfeeding later)"
      },
      {
       "t": "For the mother: check her pressure, help her to stop smoking, and in the next pregnancy aspirin from week 12 and growth scans",
       "ok": true,
       "why": "The placenta has told us something for next time.",
       "ref": "Small-for-gestational-age chapter, manage; maternal follow-up STANDARD"
      },
      {
       "t": "Thicken his milk with butter and flour",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His bowel's as thin as he is."
      },
      {
       "t": "Put off all vaccinations until he weighs 3 kg",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Small ones need them more, not later."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Small for dates: measure sugar in the first 1–2 hours and before feeds for at least 24 hours, even if he's lively.</b></li><li>Low but well: 0.5 mL/kg gel + breast, again in 30 minutes. Trembling, floppy, fit or still low: 2 mL/kg of glucose 10% by vein.</li><li>Skin to skin. Cold uses up sugar.</li><li>Everything small, big liver, spots: look for infection (CMV).</li></ul>"
  });

  add({
   "id": "the-mouse-in-the-knee-13m",
   "chapter": "osteochondritis-dissecans",
   "chapterTitle": "Osteochondritis dissecans (OCD of the knee, elbow and ankle)",
   "title": "The mouse in the knee",
   "teaser": "'Growing pains,' for five months. Ordinary X-ray: normal. But his thigh's got thinner, and he can put one finger on the spot. There's an X-ray that hardly anybody orders: knee bent, beam through the notch. That's where it's lying: a piece of bone that's coming away from its bed, still held by cartilage.",
   "specialty": "Orthopaedics / Sports medicine",
   "hue": 160,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Finger",
   "diagnosis": "Osteochondritis dissecans of the knee, still stable",
   "patient": "Boy, 13 years, 41 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "104/62"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Today the piece can grow back on by itself, if he lets it. After the final it could be swimming about in the joint, and then no rest in the world helps."
   },
   "objectives": [
    {
     "t": "Not accept 'growing pains' on one side",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Order the right X-ray",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Use the time while the growth plates are open",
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
   "intro": "<p><b>Pain inside the left knee on football for five months, gone at rest.</b> <b>Slightly swollen after matches.</b> <b>Doesn't lock.</b> Plays <b>six days a week</b>, the final's in three weeks.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE: one finger or whole knee; when; swells; LOCKS, clicks, gives way; NIGHT pain, fever, weight (tumour, infection!); fall; other joints, other knee, elbow, ankle; HIP; how much sport, which; growth spurt; family; short, joints",
       "a": "<b>One finger, inner side at the front; after matches; no night pain, no fever; no locking; right knee 'sometimes a bit'.</b>",
       "k": "key",
       "min": 1,
       "why": "Growing pains: both sides, evenings, never while playing. This is the opposite.",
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
       "t": "HIP first: turn inwards (slipped hip in teenagers hurts in the KNEE!); thigh size both sides; fluid; bent knee: press beside the kneecap, inner femur; stretch with the shin turned in; ligaments, meniscus; bump below the kneecap (Osgood); walk",
       "a": "<b>Hip free; thigh 1.5 cm thinner; little fluid; precise pressure pain on the inner femur; ligaments firm.</b>",
       "k": "key",
       "min": 1,
       "why": "The thinner thigh doesn't lie: he's been sparing the leg for months.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray: front, side AND tunnel view (knee bent); both knees",
       "tier": 1,
       "tat": 10,
       "a": "<b>Tunnel view: oval hollow of 14 mm at the inner femur with a fragment in it; right: nothing.</b>",
       "k": "key",
       "why": "From the front it was hidden. A quarter have it on the other side as well.",
       "sec": "invest"
      },
      {
       "t": "MRI",
       "tier": 1,
       "tat": 40,
       "a": "<b>Cartilage whole, no fluid line behind the piece, growth plates wide open: stable.</b>",
       "k": "key",
       "why": "Fluid BEHIND the piece = loose. That decides between rest and operation.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, vitamin D",
       "tier": 2,
       "tat": 10,
       "a": "<b>Normal; 4; 14 (low).</b>",
       "k": "key",
       "why": "Only with night pain, fever or doubt, vitamin D is cheap to correct.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Growing pains'",
     "q": "Five months, one knee, one finger, during sport, X-ray normal. What do you do?",
     "sec": "pearls",
     "teach": "GROWING PAINS: BOTH legs, evenings, 3–12 y, no limp, normal examination. ONE knee + sport + fluid/thin thigh: TUNNEL view, MRI. HIP always (slipped epiphysis: knee pain!). NIGHT pain/fever/weight/swelling: tumour, infection. Osgood: bump below the kneecap.",
     "options": [
      {
       "t": "Another X-ray with a bent knee through the notch, and examine the hip",
       "ok": true,
       "why": "On the third picture one sees what was missing in the first two.",
       "ref": "Osteochondritis dissecans chapter, glance, ddx and pearls (no tunnel view); growing-pain features STANDARD"
      },
      {
       "t": "Growing pains, it'll go by itself",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Growing pains don't keep to one finger."
      },
      {
       "t": "A cortisone injection into the knee",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A child's cartilage pays for that."
      },
      {
       "t": "Keyhole surgery to look at once",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The picture shows it without a hole."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stable or loose",
     "q": "What on the MRI and in the story tells you whether rest is enough?",
     "sec": "invest",
     "teach": "STABLE: growth plates OPEN, cartilage whole, no fluid behind, < ~2 cm, no locking → rest. LOOSE: fluid line, cyst, piece shifted, LOCKS, adult → operation: fix (screws/pins), drill, loose body: put back or out + cartilage repair.",
     "options": [
      {
       "t": "Growth plates open, cartilage whole, no fluid behind the piece, doesn't lock: it may heal on by itself",
       "ok": true,
       "why": "About two in three of these heal in half a year.",
       "ref": "Osteochondritis dissecans chapter, glance, invest, manage and scenarios; stability signs and rate STANDARD"
      },
      {
       "t": "Only the size of the pain",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Loose pieces sometimes hurt less."
      },
      {
       "t": "His age alone",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It helps, but the picture has the last word."
      },
      {
       "t": "Whether he can run",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He's been running with it for five months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The final",
     "q": "The final's in three weeks. 'Only this one match!' What do you say?",
     "sec": "manage",
     "teach": "STOP sport with jumping, running, turning: 3–6 MONTHS. First 4–6 weeks partly crutches/brace if walking hurts; walk, then cycle, swim, thigh training. X-ray/MRI at 3 and 6 months. PARACETAMOL 15 mg/kg = 600 mg by need; not in order to play. VITAMIN D 2,000 IU 6–12 weeks. Meet HIM: a job in the team.",
     "options": [
      {
       "t": "'No. Now it can grow back on. If it breaks off in the final it won't be about this match any more, but about all of them'",
       "ok": true,
       "why": "He cries. The coach makes him assistant, with a whistle.",
       "ref": "Osteochondritis dissecans chapter, glance, scenarios (stop sport 3–6 months) and pearls (returning early); drug doses STANDARD"
      },
      {
       "t": "'Yes, with ibuprofen beforehand'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He'd run painlessly off the cliff."
      },
      {
       "t": "'Yes, with a tight bandage'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A bandage doesn't hold a piece inside the bone."
      },
      {
       "t": "'Lie in bed for six months'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He's to move, only not jump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Locked",
     "q": "His cousin, 16: the knee's stuck since yesterday at 30 degrees, thick, he's known 'something's running about in there' for weeks. What does he need?",
     "sec": "scenarios",
     "teach": "LOCKED knee: LOOSE BODY or bucket-handle meniscus: orthopaedics in DAYS: X-ray (+ tunnel), MRI, keyhole: fix the piece if fresh and good, else out + cartilage repair. Don't force it straight. HOT, fever: joint infection: needle TODAY.",
     "options": [
      {
       "t": "To the orthopaedic surgeon in the next few days: the piece is loose in the joint and wedged. If it's still good it can be fixed back",
       "ok": true,
       "why": "It's put back where it belongs, with two pins.",
       "ref": "Osteochondritis dissecans chapter, scenarios (loose body: surgery) and pearls (ignoring locking); timing STANDARD"
      },
      {
       "t": "Push it straight with force",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The piece would be crushed, or the cartilage beside it."
      },
      {
       "t": "Rest for six months, as with his cousin",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "This one's already left its bed."
      },
      {
       "t": "Physiotherapy twice a week",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nobody trains with a stone in the hinge."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The way back",
     "multi": true,
     "q": "Six months later: healed on the picture. How does he get back? Select all.",
     "sec": "populations",
     "teach": "BACK when: no pain, no fluid, thigh equal (≥ 90%), picture healed: walk → jog → run → turn → jump → match, 1–2 weeks each. LOAD: ≤ 5 days/week, not more hours than years of age (13), one break of months per year. Swelling: one step back. Yearly until grown. ELBOW of throwers, archers?: lateral pain: same illness; < 10 y elbow: Panner: harmless.",
     "options": [
      {
       "t": "Step by step: running, turning, jumping, match, and only on without pain or swelling",
       "ok": true,
       "why": "In week seven he scores, with the right.",
       "ref": "Osteochondritis dissecans chapter, manage, pearls (wait for healing); steps STANDARD"
      },
      {
       "t": "First bring the thigh to the same strength on both sides",
       "ok": true,
       "why": "The muscle's the shock absorber.",
       "ref": "Osteochondritis dissecans chapter, presentation (quadriceps wasting); strength goal STANDARD"
      },
      {
       "t": "No longer six days a week: at least one or two days off, and a break each year",
       "ok": true,
       "why": "It was the sum, not the one kick.",
       "ref": "Osteochondritis dissecans chapter, glance (activity restriction); load limits STANDARD"
      },
      {
       "t": "Calcium injections into the knee",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They don't belong in any knee."
      },
      {
       "t": "Stop football for good",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It's healed. Let him live."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One knee, pain on sport, one finger, thinner thigh: not growing pains. Tunnel view, then MRI.</b></li><li>Always examine the hip too.</li><li>Stable with open growth plates: no jumping sport for 3–6 months. No 'last match'.</li><li>Locking or loose: orthopaedics within days.</li></ul>"
  });
})();
