/* Clinical Quest cases, set 492 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the finding that others dismissed.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "probably-from-the-skin-48m",
   "chapter": "staphylococcus-aureus-bacteraemia",
   "chapterTitle": "Staphylococcus aureus bacteraemia (SAB)",
   "title": "'Probably from the skin'",
   "teaser": "The laboratory calls about a blood culture. 'Probably just skin germs,' it says in the notes. The man feels better, and his discharge is prepared for the afternoon.",
   "specialty": "Infectious disease",
   "hue": 14,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never a Contaminant",
   "diagnosis": "Staphylococcus aureus in the blood, from a drip needle",
   "patient": "Man, 48 years, 60 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "102",
    "BP": "118/70",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "About one in four with this germ in the blood dies, most of them because someone called it harmless."
   },
   "objectives": [
    {
     "t": "Believe the germ",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find where it came from, and where it went",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the right drug, for long enough",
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
   "intro": "<p>He was treated for pneumonia, and is <b>nearly well</b>. Last night he had <b>shaking chills</b>. The blood grows <b>Staphylococcus aureus</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Drip needles and dates, back pain, joints, breath, vision, heart valve, pacemaker, joint replacement, injections, diabetes, dialysis, allergy",
       "a": "<b>Drip needle in the left arm for six days, sore since yesterday; dull back pain for two days; no valve or metal; no diabetes; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Six days with one needle. And back pain must not be ignored with this germ.",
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
       "t": "Needle site, vein, heart murmur, nails, hands, eyes, spine, legs, joints, spleen",
       "a": "<b>Red cord along the vein, pus at the needle; soft murmur, not described before; tapping L3 hurts; legs strong; joints cool.</b>",
       "k": "key",
       "min": 1,
       "why": "Source: the needle. Possible targets: valve and spine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures again now, and every 48 hours until negative",
       "tier": 1,
       "tat": 20,
       "a": "<b>Again Staphylococcus aureus in both sets.</b>",
       "k": "key",
       "why": "Without them you never know when the blood is clean.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 30,
       "a": "<b>First through the chest: no clear growth, small leak.</b>",
       "k": "key",
       "why": "It does not exclude it. With a high risk, look through the gullet.",
       "sec": "invest"
      },
      {
       "t": "MRI of the spine",
       "tier": 1,
       "tat": 45,
       "a": "<b>Inflammation L3–4, no pus on the nerves.</b>",
       "k": "key",
       "why": "So the course is 'complicated': weeks, not days.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The laboratory calls",
     "q": "How do you read S. aureus in a blood culture?",
     "sec": "glance",
     "teach": "S. aureus = always real, even in ONE bottle. Germs that are often from the skin: coagulase-negative staphylococci.",
     "options": [
      {
       "t": "It is always real: he stays, and treatment starts now",
       "ok": true,
       "why": "Even a single bottle counts with this germ.",
       "ref": "S. aureus bacteraemia chapter, glance and pearls"
      },
      {
       "t": "A skin germ: discharge",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That is another staphylococcus. This one kills."
      },
      {
       "t": "Repeat it, and decide in three days",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Every day the germ settles in new places."
      },
      {
       "t": "Tablets for five days at home",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is far too weak and too short."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Source",
     "q": "What do you do within the first ten minutes?",
     "sec": "glance",
     "teach": "Remove the needle, send its tip or pus (STANDARD), new needle in the other arm. No source left behind.",
     "options": [
      {
       "t": "Take out the drip needle, and place a new one in the other arm",
       "ok": true,
       "why": "As long as it stays, it feeds the blood with germs.",
       "ref": "S. aureus bacteraemia chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Rinse the needle with antibiotic",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The germ sits in a film on the plastic."
      },
      {
       "t": "A bandage over it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It hides the source, and leaves it in the vein."
      },
      {
       "t": "Nothing before the MRI",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It takes seconds, and matters most."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "The germ is sensitive to cloxacillin. He has no allergy. What is best?",
     "sec": "pearls",
     "teach": "Sensitive: cloxacillin 2 g IV every 4–6 h (STANDARD) or cefazolin 2 g every 8 h. Vancomycin only if resistant (MRSA): it is weaker here.",
     "options": [
      {
       "t": "Cloxacillin or cefazolin IV, in high dose",
       "ok": true,
       "why": "For a sensitive germ they work better than vancomycin.",
       "ref": "S. aureus bacteraemia chapter, glance, drugs and pearls; dose STANDARD"
      },
      {
       "t": "Vancomycin, as it is stronger",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "For sensitive germs it fails more often."
      },
      {
       "t": "Ciprofloxacin tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They are too weak, and resistance comes quickly."
      },
      {
       "t": "Gentamicin alone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It harms the kidneys, and does not cure him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "multi": true,
     "q": "Which of these make the course 'complicated', so that he needs 4–6 weeks or more? Select all.",
     "sec": "glance",
     "teach": "Uncomplicated (at least 14 days from the first negative culture): source gone, negative within 2–4 days, no fever after 72 h, normal echo, no metal, no focus (criteria STANDARD). Everything else: 4–6 weeks.",
     "options": [
      {
       "t": "Inflammation in his spine",
       "ok": true,
       "why": "It is a focus, so weeks are needed.",
       "ref": "S. aureus bacteraemia chapter, glance and scenarios"
      },
      {
       "t": "Cultures still positive after several days",
       "ok": true,
       "why": "There is a hidden focus: look for it.",
       "ref": "S. aureus bacteraemia chapter, scenarios"
      },
      {
       "t": "Growth on a heart valve",
       "ok": true,
       "why": "This is an infected valve, and needs weeks.",
       "ref": "S. aureus bacteraemia chapter, glance; STANDARD"
      },
      {
       "t": "He feels better",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Feeling better says nothing about the valve."
      },
      {
       "t": "The needle was in his left arm",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The side does not matter."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "What would have prevented his illness?",
     "sec": "pearls",
     "teach": "Look at each needle every shift, remove if not needed or red, clean hands, note the date. Switch to tablets early.",
     "options": [
      {
       "t": "Look at each needle on every shift, and remove it when it is no longer needed",
       "ok": true,
       "why": "He had been able to swallow tablets for three days.",
       "ref": "S. aureus bacteraemia chapter, Bhutan note"
      },
      {
       "t": "Antibiotics for everyone with a needle",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It breeds resistant germs."
      },
      {
       "t": "Needles only in the leg",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "There they get inflamed more often."
      },
      {
       "t": "Nothing: such things happen",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is almost always avoidable."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Staphylococcus aureus in the blood is never harmless.</b></li><li>Remove the source, culture again every 48 hours, heart ultrasound for everyone.</li><li>Sensitive: cloxacillin or cefazolin, not vancomycin.</li><li>14 days at least. Spine, valve or still positive: 4–6 weeks.</li></ul>"
  });

  add({
   "id": "yellow-eyes-run-in-the-family-8f",
   "chapter": "hereditary-spherocytosis",
   "chapterTitle": "Hereditary spherocytosis",
   "title": "Yellow eyes run in the family",
   "teaser": "Father, aunt and grandmother all had 'yellow eyes and a stone'. Now an eight-year-old girl is no longer yellow, but white. 'Better,' says her uncle. It is worse than ever.",
   "specialty": "Paediatrics / Haematology",
   "hue": 50,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "White Is Worse Than Yellow",
   "diagnosis": "Inherited round red cells, and a virus that stops new blood",
   "patient": "Girl, 8 years, 22 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "38.1 °C",
    "Pulse": "148",
    "BP": "92/54",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her cells live only for weeks. If the factory stops, she runs out of blood within days."
   },
   "objectives": [
    {
     "t": "Recognise the family illness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Understand why she is white",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect her for the time after the spleen",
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
   "intro": "<p>She had <b>fever and red cheeks</b> a week ago. Now she is <b>white, short of breath and sleepy</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Family with jaundice, stones, spleen removed; jaundice after birth, food such as beans, medicines, fever, rash, brothers and sisters, transfusions",
       "a": "<b>Father had gallstones at 24; jaundice after birth with light treatment; often a little yellow in winter; no beans or new tablets; fever and red cheeks a week ago; her brother has the same cheeks.</b>",
       "k": "key",
       "min": 1,
       "why": "Stones at 24 in a thin man: blood that breaks down all the time.",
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
       "t": "Colour, eyes, heart, breath, spleen, liver, skin, nodes",
       "a": "<b>Very pale, eyes only slightly yellow; heart races, soft murmur; spleen 4 cm below the ribs; no nodes, no bruises.</b>",
       "k": "key",
       "min": 1,
       "why": "No bruises and no nodes speak against leukaemia.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and RETICULOCYTES",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 4.1 g/dL; reticulocytes 0.1%; platelets and white cells normal; MCHC high.</b>",
       "k": "key",
       "why": "With this anaemia they should be very high. Almost zero: the factory stands still.",
       "sec": "invest"
      },
      {
       "t": "Blood film and direct Coombs test (DAT)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Many small round cells without a pale centre; DAT negative.</b>",
       "k": "key",
       "why": "A positive DAT would mean: antibodies destroy them. Then steroid is needed.",
       "sec": "invest"
      },
      {
       "t": "Blood group and cross-match",
       "tier": 1,
       "tat": 40,
       "a": "<b>Ready in 40 minutes.</b>",
       "k": "key",
       "why": "Ask for it at once: she needs blood today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "White, not yellow",
     "q": "Why is it a bad sign that she is no longer yellow?",
     "sec": "scenarios",
     "teach": "Yellow: many cells break, many new ones. White + reticulocytes near 0: parvovirus B19 has stopped the marrow for 7–10 days (STANDARD).",
     "options": [
      {
       "t": "There are hardly any cells left to break, and no new ones come",
       "ok": true,
       "why": "A virus has stopped the marrow.",
       "ref": "Hereditary spherocytosis chapter, presentation and scenarios"
      },
      {
       "t": "It is good: the liver has recovered",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Hb 4.1 is a danger to her life."
      },
      {
       "t": "She was too little in the sun",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The sun does not change blood."
      },
      {
       "t": "Iron deficiency",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not come within a week."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood",
     "q": "Hb 4.1, racing heart. How do you transfuse, at 22 kg?",
     "sec": "manage",
     "teach": "5 mL/kg = 110 mL over 3–4 h, repeat (slow, as the heart is strained; STANDARD). Watch breath and liver. Goal about 7–8, not normal.",
     "options": [
      {
       "t": "Red cells slowly, about 110 mL at first, and then again",
       "ok": true,
       "why": "5 × 22. A strained heart does not bear haste.",
       "ref": "Hereditary spherocytosis chapter, scenarios; volume STANDARD"
      },
      {
       "t": "Wait, as the marrow will recover",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It takes a week that she does not have."
      },
      {
       "t": "One litre in an hour",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Her lungs would fill with water."
      },
      {
       "t": "Iron through the vein",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She has enough iron. Cells are missing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others at home",
     "q": "Whom do you also want to see today?",
     "sec": "manage",
     "teach": "Brother: same virus, perhaps the same illness: blood count + reticulocytes today and after a few days. Pregnant women with contact: danger for the baby.",
     "options": [
      {
       "t": "Her brother with the red cheeks, and ask about a pregnant woman in the house",
       "ok": true,
       "why": "He may follow in a few days, and the virus harms unborn babies.",
       "ref": "Hereditary spherocytosis chapter, manage; pregnancy STANDARD"
      },
      {
       "t": "Nobody",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Her brother may already be pale."
      },
      {
       "t": "Only the grandmother",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She has had it for decades."
      },
      {
       "t": "The whole class, for a bone marrow test",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A look and a blood count are enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The spleen",
     "multi": true,
     "q": "Her illness is moderate. The spleen may be removed later. What must be done first? Select all.",
     "sec": "glance",
     "teach": "After age 6, vaccines (pneumococcus, Hib, meningococcus) at least 2 weeks before (STANDARD), look for gallstones, penicillin afterwards, fever plan.",
     "options": [
      {
       "t": "Vaccines against pneumococcus, Hib and meningococcus",
       "ok": true,
       "why": "Without a spleen these germs kill within hours.",
       "ref": "Hereditary spherocytosis chapter, Bhutan note and manage"
      },
      {
       "t": "Ultrasound for gallstones",
       "ok": true,
       "why": "Both could be done in one operation.",
       "ref": "Hereditary spherocytosis chapter, manage"
      },
      {
       "t": "Teach: any fever later is an emergency",
       "ok": true,
       "why": "For the rest of her life.",
       "ref": "Hereditary spherocytosis chapter, manage and scenarios"
      },
      {
       "t": "Remove it now, with Hb 4.1",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "First the blood, then calm, then the decision."
      },
      {
       "t": "In mild cases as well, for safety",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The mild form needs no operation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fever without a spleen",
     "q": "An uncle without a spleen has had 39.5 °C for two hours, and feels 'only a bit cold'. What do you say on the telephone?",
     "sec": "scenarios",
     "teach": "Take the emergency antibiotic now (amoxicillin at home, STANDARD), come at once: blood culture, ceftriaxone 2 g within minutes. He can be dead by evening.",
     "options": [
      {
       "t": "'Take your emergency antibiotic, and come at once'",
       "ok": true,
       "why": "Hours decide between life and death.",
       "ref": "Hereditary spherocytosis chapter, scenarios"
      },
      {
       "t": "'Paracetamol, and call tomorrow'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He may not live to see tomorrow."
      },
      {
       "t": "'Come to the clinic on Monday'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It is Friday, and he could die tonight."
      },
      {
       "t": "'It is a cold'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Without a spleen this sentence is deadly."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Jaundice and stones in the family, large spleen, round cells, DAT negative.</b></li><li>Suddenly white, with no reticulocytes: parvovirus. Transfuse slowly.</li><li>Spleen out only after age 6, with vaccines.</li><li>Fever without a spleen: antibiotic now.</li></ul>"
  });

  add({
   "id": "asthma-and-a-falling-foot-44f",
   "chapter": "egpa",
   "chapterTitle": "Eosinophilic granulomatosis with polyangiitis (EGPA, Churg-Strauss)",
   "title": "Asthma does not drop a foot",
   "teaser": "A 44-year-old woman has had 'difficult asthma' for three years. She now drags one foot, and her hand tingles. One doctor treats the lungs, another the back.",
   "specialty": "Rheumatology / Respiratory",
   "hue": 276,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Disease, Not Three",
   "diagnosis": "Inflamed small vessels with asthma and eosinophils (EGPA)",
   "patient": "Woman, 44 years, 54 kg",
   "setting": "National referral hospital",
   "vitals": {
    "RR": "22",
    "SpO2": "94%",
    "BP": "138/86",
    "Pulse": "104"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The nerves are the loud sign. The heart is the silent one, and it kills."
   },
   "objectives": [
    {
     "t": "Put the pieces together",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Search the silent organ",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat without waking a worm",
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
   "intro": "<p><b>Asthma since the age of 41</b>, polyps in the nose, and for two weeks <b>her left foot hangs down</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start of asthma, steroid courses, nose, nerves, skin, chest pain, urine, belly, weight, raw food, barefoot walking, tablets, smoking",
       "a": "<b>Asthma since 41; each time better on steroid, and worse without; polyps removed twice; foot since two weeks, right hand since four days; chest pressure on climbing; lost 6 kg; walked barefoot in the rice fields all her life.</b>",
       "k": "key",
       "min": 1,
       "why": "Asthma that begins after 40 deserves suspicion. Barefoot in the fields: think of Strongyloides.",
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
       "t": "Skin, foot, hand, feeling, nose, lungs, heart, legs",
       "a": "<b>Raised red dots on the shins; cannot lift the left foot; little finger numb on the right; wheeze; pulse 104 at rest; crackles below.</b>",
       "k": "key",
       "min": 1,
       "why": "Two nerves far apart: this is not the back.",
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
       "tat": 10,
       "a": "<b>6.8 × 10⁹/L eosinophils.</b>",
       "k": "key",
       "why": "Above 1.0–1.5 with asthma: think further.",
       "sec": "invest"
      },
      {
       "t": "TROPONIN, ECG and heart ultrasound",
       "tier": 1,
       "tat": 30,
       "a": "<b>Troponin raised; pump function 42%.</b>",
       "k": "key",
       "why": "The heart is affected. This makes it severe.",
       "sec": "invest"
      },
      {
       "t": "Urine, creatinine, ANCA",
       "tier": 2,
       "tat": 45,
       "a": "<b>A little protein, creatinine normal; ANCA NEGATIVE.</b>",
       "k": "key",
       "why": "It is negative in half or more. It excludes nothing.",
       "sec": "invest"
      },
      {
       "t": "Strongyloides test and stool",
       "tier": 1,
       "tat": 30,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "It must be known before high-dose steroid.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One disease",
     "q": "Asthma, polyps, eosinophils, dots on the skin and two failing nerves. What is it?",
     "sec": "glance",
     "teach": "EGPA: late asthma + eosinophils + vessel inflammation (nerves, skin, heart, kidneys, lungs).",
     "options": [
      {
       "t": "An inflammation of small vessels with eosinophils (EGPA)",
       "ok": true,
       "why": "One disease explains all five.",
       "ref": "EGPA chapter, glance and scenarios"
      },
      {
       "t": "Asthma and a slipped disc",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The numb hand does not come from the lower back."
      },
      {
       "t": "Only worms",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They raise eosinophils, but do not drop a foot."
      },
      {
       "t": "Leprosy",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is slow, and does not raise eosinophils like this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "ANCA negative",
     "q": "ANCA is negative. A colleague says, 'So it is not that.' What do you answer?",
     "sec": "pearls",
     "teach": "ANCA positive in only 30–60%. The picture decides; a biopsy of skin or nerve helps, without delaying treatment.",
     "options": [
      {
       "t": "'It is negative in about half. The picture decides'",
       "ok": true,
       "why": "Nerves and heart cannot wait for a test.",
       "ref": "EGPA chapter, glance and pearls"
      },
      {
       "t": "'Right: we treat the asthma'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would lose nerve after nerve."
      },
      {
       "t": "'We will repeat it for a year'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then her heart would be scarred."
      },
      {
       "t": "'Then it is in her mind'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A hanging foot and troponin are not imagined."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before steroid",
     "q": "She needs high-dose steroid. The Strongyloides test is positive. What comes first?",
     "sec": "populations",
     "teach": "Ivermectin 200 µg/kg = about 11 mg (12 mg) today and again (STANDARD: 1–2 days, repeat after 2 weeks). Then steroid the same day: do not wait.",
     "options": [
      {
       "t": "Ivermectin today, and then steroid without delay",
       "ok": true,
       "why": "Steroid can let the worm flood the whole body.",
       "ref": "EGPA chapter, invest, populations and pearls; dose STANDARD"
      },
      {
       "t": "Steroid alone, as worms are harmless",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A flood of larvae kills most people."
      },
      {
       "t": "No steroid at all",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her heart and nerves would go on dying."
      },
      {
       "t": "First treat the worms for three months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The vessels do not wait three months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Strength",
     "q": "The heart is affected. How strong must the treatment be?",
     "sec": "scenarios",
     "teach": "Severe (heart, nerves, kidney, bowel): methylprednisolone 500–1,000 mg IV × 3 (STANDARD), then prednisolone 1 mg/kg = 54 mg, plus cyclophosphamide or rituximab. Cotrimoxazole against lung infection.",
     "options": [
      {
       "t": "Methylprednisolone IV for three days, and cyclophosphamide or rituximab as well",
       "ok": true,
       "why": "With a sick heart steroid alone is not enough.",
       "ref": "EGPA chapter, glance, scenarios and drugs; dose STANDARD"
      },
      {
       "t": "A stronger inhaler",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It reaches neither heart nor nerves."
      },
      {
       "t": "Prednisolone 5 mg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A tenth of what she needs."
      },
      {
       "t": "Surgery on the back",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her back is healthy. The vessels are ill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next year",
     "multi": true,
     "q": "What belongs to her care in the coming year? Select all.",
     "sec": "glance",
     "teach": "Eosinophils, troponin, echo, urine, pressure, sugar. Splint for the foot, physiotherapy. Lower steroid slowly; relapse: mepolizumab. Talk about fertility before cyclophosphamide.",
     "options": [
      {
       "t": "Regular checks of heart, urine and eosinophils",
       "ok": true,
       "why": "A relapse begins silently.",
       "ref": "EGPA chapter, glance, invest and pearls"
      },
      {
       "t": "A splint and exercises for her foot",
       "ok": true,
       "why": "Nerves need months, and she must not fall.",
       "ref": "EGPA chapter; STANDARD"
      },
      {
       "t": "Protection of bones, sugar and pressure while on steroid",
       "ok": true,
       "why": "Treatment must not make new illnesses.",
       "ref": "EGPA chapter, drugs; STANDARD"
      },
      {
       "t": "Stop steroid when the foot moves",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The heart would pay for it."
      },
      {
       "t": "Never exercise again",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Careful movement helps her heart and nerves."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asthma after 40 + eosinophils + a failing nerve = think of EGPA.</b></li><li>ANCA is often negative. Always check troponin and heart.</li><li>First ivermectin where the worm lives, then steroid.</li><li>Heart or nerve affected: steroid plus a second strong drug.</li></ul>"
  });

  add({
   "id": "sugar-stops-the-fits-39f",
   "chapter": "insulinoma",
   "chapterTitle": "Insulinoma",
   "title": "The epilepsy that sweets can cure",
   "teaser": "For two years a 39-year-old woman has been treated for epilepsy, with three drugs. Her daughter has found out something: a spoonful of honey ends each attack.",
   "specialty": "Endocrinology",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Prick During the Attack",
   "diagnosis": "Small tumour that makes too much insulin (insulinoma)",
   "patient": "Woman, 39 years, 68 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Glucose": "38 mg/dL in the attack",
    "Pulse": "104",
    "BP": "132/78",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each deep attack costs brain cells. And the cure is a small operation."
   },
   "objectives": [
    {
     "t": "Catch the attack",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove that the insulin is her own",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the tumour, and keep her safe until then",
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
   "intro": "<p>Before breakfast she <b>speaks nonsense, sweats, and sometimes has a fit</b>. After honey she is <b>clear within minutes</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time of attacks, relation to food, work, fasting days, sweets, weight, tablets in the house, diabetes in the family, alcohol, stomach surgery, memory, other glands",
       "a": "<b>At five in the morning and on fasting days; weight up by 11 kg, as she eats to prevent them; does not remember the attacks; her mother-in-law takes glibenclamide; no alcohol or surgery; no stones or gland disease in the family.</b>",
       "k": "key",
       "min": 1,
       "why": "A diabetes tablet in the house: a mix-up must be excluded.",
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
       "t": "Awareness, nerves, sweat, belly, injection marks, skin, neck",
       "a": "<b>Normal between attacks; no marks; nothing to feel in the belly; neck normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Between attacks everything is normal. So one has to come at the right time.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose DURING the attack",
       "tier": 1,
       "tat": 1,
       "a": "<b>38 mg/dL, clear after glucose.</b>",
       "k": "key",
       "why": "Signs + low sugar + better with sugar = Whipple's three signs.",
       "sec": "invest"
      },
      {
       "t": "Fast under supervision, up to 72 hours: glucose, insulin, C-peptide, ketones, tablet search",
       "tier": 1,
       "tat": 60,
       "a": "<b>After 14 h: glucose 41, insulin HIGH, C-peptide HIGH, ketones low; no diabetes tablet found.</b>",
       "k": "key",
       "why": "The insulin is her own, and no tablet drives it.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound from inside the stomach (EUS)",
       "tier": 3,
       "tat": 60,
       "a": "<b>14 mm in the tail of the pancreas; CT had been normal.</b>",
       "k": "key",
       "why": "Small ones are often invisible on CT.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The test nobody did",
     "q": "Two years, three drugs, brain scan and EEG normal. Which test had been missed?",
     "sec": "pearls",
     "teach": "Glucose in every fit, every confusion, every strange behaviour: DURING the attack.",
     "options": [
      {
       "t": "A glucose test during an attack",
       "ok": true,
       "why": "A drop of blood would have saved her two years.",
       "ref": "Insulinoma chapter, scenarios and pearls"
      },
      {
       "t": "A second brain scan",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The brain is healthy. It is starving."
      },
      {
       "t": "A higher dose of her drugs",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They do not feed the brain."
      },
      {
       "t": "Glucose at the clinic, after lunch",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "After lunch it is normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whose insulin",
     "q": "Low sugar, insulin high. How do you know whether it is her own?",
     "sec": "scenarios",
     "teach": "C-peptide high + no tablet = own (tumour). C-peptide LOW = injected. High + tablet found = glibenclamide etc.",
     "options": [
      {
       "t": "By C-peptide, and by a search for diabetes tablets",
       "ok": true,
       "why": "The body makes C-peptide with its own insulin, and the syringe does not contain it.",
       "ref": "Insulinoma chapter, scenarios, invest and pearls"
      },
      {
       "t": "By her face",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "No illness is proven like that."
      },
      {
       "t": "By a CT",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It finds only half of them, and does not answer the question."
      },
      {
       "t": "It does not matter",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She might be operated on because of a mixed-up tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Attack now",
     "q": "She is confused, and does not swallow safely. Glucose 34. What do you do?",
     "sec": "drugs",
     "teach": "Glucose IV: 10% 150–200 mL or 50% 50 mL (STANDARD), then drip of 10%, test every 15 min. Glucagon 1 mg IM works weakly here, and sugar may fall again after it.",
     "options": [
      {
       "t": "Glucose IV at once, then a glucose drip, with a test every 15 minutes",
       "ok": true,
       "why": "The tumour goes on pouring out insulin.",
       "ref": "Insulinoma chapter, drugs; dose STANDARD"
      },
      {
       "t": "Honey into her mouth",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She does not swallow safely, and could breathe it in."
      },
      {
       "t": "Diazepam",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It stops the fit, while the brain goes on starving."
      },
      {
       "t": "Insulin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Insulin would lower it further, and kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cure",
     "q": "A single tumour of 14 mm in the tail. What cures her?",
     "sec": "glance",
     "teach": "Shell it out (or remove the tail): about 90% cured. Until then: meals every 3 h, a late snack, diazoxide (watch for swelling), sugar beside her bed. Several tumours, stones, gland disease: MEN1.",
     "options": [
      {
       "t": "An operation that removes only the tumour",
       "ok": true,
       "why": "Nine of ten people are cured by it.",
       "ref": "Insulinoma chapter, glance and manage"
      },
      {
       "t": "Remove the whole pancreas",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would get severe diabetes for nothing."
      },
      {
       "t": "Eating all the time, for life",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The attacks would go on, and so would her weight."
      },
      {
       "t": "Radiation of the belly",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It does not cure her, and harms the bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "The operation is in five weeks. What keeps her safe? Select all.",
     "sec": "manage",
     "teach": "Family and work know. Snack at night, no fasting, no driving, no steep paths alone. Glucose meter. Slowly stop epilepsy drugs with the neurologist after the cure.",
     "options": [
      {
       "t": "Eat every three hours, also at night, and do not fast",
       "ok": true,
       "why": "Attacks come with an empty stomach.",
       "ref": "Insulinoma chapter, manage; STANDARD"
      },
      {
       "t": "Diazoxide, and a glucose meter at home",
       "ok": true,
       "why": "It holds back insulin, and shows the danger early.",
       "ref": "Insulinoma chapter, drugs; meter STANDARD"
      },
      {
       "t": "No driving, and no walking alone on steep paths",
       "ok": true,
       "why": "An attack there would be deadly.",
       "ref": "Insulinoma chapter; STANDARD"
      },
      {
       "t": "Stop all epilepsy drugs today",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Suddenly stopping can itself cause fits."
      },
      {
       "t": "A long fast, to rest the pancreas",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A long fast could kill her."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fit, confusion or odd behaviour with an empty stomach: glucose DURING the attack.</b></li><li>Insulin and C-peptide high, no tablet: a tumour.</li><li>CT normal? Look from inside the stomach.</li><li>A small operation cures nine of ten.</li></ul>"
  });

  add({
   "id": "the-tube-that-will-not-breathe-52m",
   "chapter": "tracheostomy-care",
   "chapterTitle": "Tracheostomy care and emergencies",
   "title": "The bag will not empty",
   "teaser": "Three days after a cut into his windpipe, a 52-year-old man turns blue. The nurse presses the bag onto the tube, harder and harder. It hardly gives way.",
   "specialty": "Intensive care / ENT",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Take It Out",
   "diagnosis": "Blocked breathing tube in the neck",
   "patient": "Man, 52 years, 63 kg",
   "setting": "National referral hospital ward",
   "vitals": {
    "SpO2": "71%",
    "RR": "44, then 6",
    "Pulse": "142, falling",
    "BP": "168/96"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The tube is now the obstacle. Whoever clings to it loses him."
   },
   "objectives": [
    {
     "t": "Give oxygen at two places",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Follow the order in seconds",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Dare to remove the tube",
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
   "intro": "<p>His <b>throat was operated on three days ago</b>, and he breathes through a <b>tube in his neck</b>. For two minutes he has been <b>turning blue</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Why the tube, which operation, can the mouth still be used for breathing, since when blocked, last cleaning, mucus, bleeding, tube size",
       "a": "<b>Swelling after throat surgery; voice box is still THERE; inner tube last cleaned yesterday evening; thick mucus; no moisture on the air; size 8 with cuff.</b>",
       "k": "key",
       "min": 1,
       "why": "Voice box there: he can also be ventilated from above. That saves him.",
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
       "t": "Listen at neck and mouth, CO₂ trace, neck for air under the skin, both lungs, suction tube",
       "a": "<b>No air from the tube; CO₂ line flat; the suction tube stops after 6 cm; no crackling skin; chest hardly moves.</b>",
       "k": "key",
       "min": 1,
       "why": "The suction tube does not pass: the tube is blocked, until proved otherwise.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not now.</b>",
       "k": "key",
       "why": "It takes longer than he has.",
       "sec": "invest"
      },
      {
       "t": "After rescue: blood gas and chest X-ray",
       "tier": 2,
       "tat": 20,
       "a": "<b>Oxygen normal; both lungs open.</b>",
       "k": "key",
       "why": "Only when he is pink again.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Oxygen",
     "q": "Blue, tube in the neck. Where do you give oxygen?",
     "sec": "manage",
     "teach": "Shout for help, 100% oxygen on FACE and NECK, look at the CO₂ line.",
     "options": [
      {
       "t": "At both: a mask on the face, and one at the neck",
       "ok": true,
       "why": "You do not know yet which way is open.",
       "ref": "Tracheostomy chapter, glance and manage"
      },
      {
       "t": "Only at the tube",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The tube is closed, so nothing arrives."
      },
      {
       "t": "Only at the nose, 2 L",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Two litres are far too little for him."
      },
      {
       "t": "First his papers",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "His brain has three minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In order",
     "q": "The suction tube does not pass. What is the next step?",
     "sec": "manage",
     "teach": "1) Take off cap/valve/filter. 2) Take out the INNER tube. 3) Suction. 4) Deflate the cuff. 5) Still not: take the whole tube out.",
     "options": [
      {
       "t": "Take off everything that is attached, pull out the inner tube, and try suction again",
       "ok": true,
       "why": "The plug often sits in the inner tube.",
       "ref": "Tracheostomy chapter, glance and manage"
      },
      {
       "t": "Press the bag harder",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It pushes the plug deeper, or air under the skin."
      },
      {
       "t": "Push the suction tube through by force",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can tear the windpipe."
      },
      {
       "t": "A sedative, so that he calms down",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He fights because he has no air."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not enough",
     "q": "The inner tube is out, the cuff is empty, and he is still at 64%. What now?",
     "sec": "glance",
     "teach": "Remove the whole tube. Close the hole in the neck with a gauze, ventilate by bag over mouth and nose; if it fails: through the hole; then breathing tube by mouth. Day 3: the channel is fresh and collapses, so do not poke blindly.",
     "options": [
      {
       "t": "Take the tube out, cover the hole, and ventilate over his mouth and nose",
       "ok": true,
       "why": "A tube that lets no air through is worth nothing.",
       "ref": "Tracheostomy chapter, glance, manage, scenarios and pearls"
      },
      {
       "t": "Leave it in, as nobody may remove a new tube",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "This fear has killed many."
      },
      {
       "t": "Wait for the ENT surgeon, who comes in 20 minutes",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He has only three minutes left."
      },
      {
       "t": "Chest compressions, though the heart beats",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His heart still beats. He needs air."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No voice box",
     "q": "In the next room lies a man whose voice box was removed completely. He turns blue as well. What is different?",
     "sec": "scenarios",
     "teach": "Mouth and lungs are no longer connected. Oxygen, suction and breathing tube ONLY at the neck. A sign over the bed.",
     "options": [
      {
       "t": "Everything goes through the neck: from the mouth no air reaches his lungs",
       "ok": true,
       "why": "A mask on his face would be useless.",
       "ref": "Tracheostomy chapter, glance, populations and pearls"
      },
      {
       "t": "The same: ventilate over the mouth",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The air would only fill his stomach."
      },
      {
       "t": "A breathing tube through his mouth",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "After this operation the throat ends blindly."
      },
      {
       "t": "Close the hole in his neck",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is his only way to breathe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "What would have prevented it, and what lies at his bed from now on? Select all.",
     "sec": "invest",
     "teach": "Moist air, suction by need, inner tube cleaned at least every 8 h, tie checked. At the bed: same size + one smaller, spreader, suction, bag, gauze, sign 'voice box: yes/no'.",
     "options": [
      {
       "t": "Moist air, and the inner tube cleaned at least every eight hours",
       "ok": true,
       "why": "Dry mucus becomes a cork.",
       "ref": "Tracheostomy chapter, invest"
      },
      {
       "t": "Two spare tubes: the same size, and one smaller",
       "ok": true,
       "why": "A smaller one goes in when the channel narrows.",
       "ref": "Tracheostomy chapter, invest and Bhutan note"
      },
      {
       "t": "Suction, bag and a sign over the bed",
       "ok": true,
       "why": "In the emergency nobody searches.",
       "ref": "Tracheostomy chapter, invest; sign STANDARD"
      },
      {
       "t": "Never touch the tube",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That is exactly how it got blocked."
      },
      {
       "t": "Change the whole tube every hour",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It injures the fresh channel."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tube in the neck and blue: oxygen on face AND neck.</b></li><li>Suction tube does not pass: inner tube out, cuff empty.</li><li>Still not? Take the tube out.</li><li>Voice box removed: only the neck counts.</li></ul>"
  });
})();
