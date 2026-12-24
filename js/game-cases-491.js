/* Clinical Quest cases, set 491 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: look behind the obvious.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "day-five-still-forty-54f",
   "chapter": "renal-perinephric-abscess",
   "chapterTitle": "Renal and Perinephric Abscess",
   "title": "The third antibiotic",
   "teaser": "On day five a 54-year-old woman with a kidney infection still has 39.6 °C. The germ is sensitive to the drug. The team is about to change the antibiotic, for the third time.",
   "specialty": "Urology / Infectious disease",
   "hue": 24,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Picture Before Pill",
   "diagnosis": "Pus in and around the kidney",
   "patient": "Woman, 54 years, 58 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "39.6 °C",
    "Pulse": "112",
    "BP": "108/66",
    "Glucose": "312 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pus has no blood supply. No drug reaches it."
   },
   "objectives": [
    {
     "t": "Know the 72-hour rule",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure the pus, then decide",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find what feeds it",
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
   "intro": "<p>She has had <b>fever and pain in her right side</b> for twelve days, five of them on the <b>right antibiotic</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, drug and doses really given, diabetes, stones, weight, hip pain, boils on the skin, pregnancy, TB",
       "a": "<b>Ceftriaxone given every day; diabetes for eight years, little treated; a kidney stone two years ago; lost 5 kg; hurts to stretch the right leg; no boils.</b>",
       "k": "key",
       "min": 1,
       "why": "Diabetes and a stone: the two great friends of an abscess.",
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
       "t": "Side, lump, back, belly, stretching the hip, refill, mind",
       "a": "<b>Very tender; fullness you can feel in the right side; back slightly bent; hip stretching hurts; warm hands; clear mind.</b>",
       "k": "key",
       "min": 1,
       "why": "The pus presses on the muscle that bends the hip.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine and blood cultures",
       "tier": 1,
       "tat": 20,
       "a": "<b>E. coli, sensitive to ceftriaxone.</b>",
       "k": "key",
       "why": "The drug is right. So something else is wrong.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound today, then CT with contrast",
       "tier": 1,
       "tat": 35,
       "a": "<b>6 cm of pus behind the right kidney, a stone below, urine flows freely, no gas.</b>",
       "k": "key",
       "why": "It should have been done on day three.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood count, HbA1c",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.4 mg/dL; white cells 21,000; HbA1c 11.2%.</b>",
       "k": "key",
       "why": "Look at the kidneys before contrast and gentamicin.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rule",
     "q": "Right drug, right dose, and still 39.6 °C on day five. What does it mean?",
     "sec": "glance",
     "teach": "A simple kidney infection improves within 72 hours. If not: picture. Ask: pus? blocked kidney? gas?",
     "options": [
      {
       "t": "Somewhere there is pus, or a blockage: take a picture today",
       "ok": true,
       "why": "The 72-hour rule was broken two days ago.",
       "ref": "Renal abscess chapter, glance, ddx and pearls"
      },
      {
       "t": "The antibiotic is wrong: change it",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The germ is sensitive to it, so it is not wrong."
      },
      {
       "t": "She is not taking it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It goes into her vein every morning."
      },
      {
       "t": "Some people take two weeks",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Not with a drug that works."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How large",
     "q": "CT shows 6 cm of pus behind the kidney. What next?",
     "sec": "manage",
     "teach": "Under 3 cm: antibiotic, new picture after some days. Over 3 cm, outside the kidney, or no improvement: drain through the skin by ultrasound/CT.",
     "options": [
      {
       "t": "Drain it through the skin, guided by ultrasound, and send the pus to the laboratory",
       "ok": true,
       "why": "Over 3 cm drugs alone seldom succeed.",
       "ref": "Renal abscess chapter, glance and manage"
      },
      {
       "t": "Antibiotics alone for six weeks",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Pus of 6 cm would go on burning."
      },
      {
       "t": "Remove the kidney today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is healthy beside the pus, and can be saved."
      },
      {
       "t": "A needle without a picture",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Bowel and great vessels lie close."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Gas",
     "q": "In another patient with diabetes the picture shows GAS in the kidney, BP 80/40. What does it change?",
     "sec": "scenarios",
     "teach": "Emphysematous infection: life in danger within hours. Shock treatment, broad drug (meropenem/piperacillin-tazobactam), drain at once, urologist, insulin.",
     "options": [
      {
       "t": "It is a matter of hours: treat shock, give a broad antibiotic, and drain or operate today",
       "ok": true,
       "why": "Gas means that the tissue is dying.",
       "ref": "Renal abscess chapter, ddx and scenarios"
      },
      {
       "t": "Nothing: gas is common",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In the kidney it is never harmless."
      },
      {
       "t": "Tablets, and look again in three days",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She would be dead by then."
      },
      {
       "t": "A drug against wind",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It treats the bowel, not a dying kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What feeds it",
     "multi": true,
     "q": "What else belongs to her treatment? Select all.",
     "sec": "manage",
     "teach": "Insulin: 140–180 mg/dL (STANDARD), antibiotic for 2–4 weeks and more by picture, stone treated later, drain flushed, new picture after 5–7 days (STANDARD).",
     "options": [
      {
       "t": "Insulin now, and a real diabetes plan",
       "ok": true,
       "why": "Sugar of 312 feeds the germ, and holds back healing.",
       "ref": "Renal abscess chapter, manage and pearls; target STANDARD"
      },
      {
       "t": "Antibiotics for several weeks, guided by pictures",
       "ok": true,
       "why": "If stopped early, the pus comes back.",
       "ref": "Renal abscess chapter, manage"
      },
      {
       "t": "Later, remove the stone",
       "ok": true,
       "why": "It is the hiding place of the germs.",
       "ref": "Renal abscess chapter, manage; timing STANDARD"
      },
      {
       "t": "Gentamicin for four weeks",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would destroy kidneys and hearing."
      },
      {
       "t": "Stop insulin when the fever is gone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The next abscess would be waiting."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clean urine",
     "q": "A man of 30 has fever and pain in his side. Two weeks ago he had a boil. His urine is perfectly clean. May it still be an abscess?",
     "sec": "pearls",
     "teach": "Yes: Staphylococcus travels from the skin by the blood. Urine clean. Blood cultures, picture, cloxacillin.",
     "options": [
      {
       "t": "Yes: germs from the boil came through the blood. Blood cultures, a picture and cloxacillin",
       "ok": true,
       "why": "The urine stays clean, as the pus lies in the kidney's outer part.",
       "ref": "Renal abscess chapter, presentation, drugs and pearls"
      },
      {
       "t": "No: clean urine excludes the kidney",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It misled many before you."
      },
      {
       "t": "Muscle pain",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Fever does not fit with a muscle pain."
      },
      {
       "t": "Treat the boil with cream",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It healed long ago. The germ has moved on."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Kidney infection, no better after 72 hours: a picture, not another antibiotic.</b></li><li>Under 3 cm: drugs. Over 3 cm or not better: drain.</li><li>Gas in the kidney: hours.</li><li>Control the sugar. Clean urine excludes nothing.</li></ul>"
  });

  add({
   "id": "cannot-pass-cannot-sit-55m",
   "chapter": "prostatitis",
   "chapterTitle": "Prostatitis — Acute, Chronic Bacterial and Chronic Pelvic Pain",
   "title": "He cannot sit",
   "teaser": "A 55-year-old man shivers, and cannot sit for pain. He has not passed urine since last night. A five-day packet of tablets and a catheter are ready. Both would be a mistake.",
   "specialty": "Urology",
   "hue": 216,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Gentle Finger, Long Course",
   "diagnosis": "Acute infection of the prostate with blocked urine",
   "patient": "Man, 55 years, 66 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "116",
    "BP": "104/64",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Rough hands or a short course can turn it into blood poisoning, or a lifelong illness."
   },
   "objectives": [
    {
     "t": "Examine gently",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Empty the bladder the right way",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat long enough",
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
   "intro": "<p>Since yesterday he has <b>shaking chills and a deep pain between the legs</b>. He has <b>passed no urine for 14 hours</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, stream before, fever, side pain, testicles, discharge, partners, catheter or biopsy, stool, tendon trouble, TB signs, tablets",
       "a": "<b>Pain behind the scrotum; weak stream for a year; no side pain; testicles fine; no discharge; no procedure; no cough or weight loss.</b>",
       "k": "key",
       "min": 1,
       "why": "No cough or weight loss: important before weeks of ciprofloxacin, as it hides TB.",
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
       "t": "Lower belly, sides, testicles, ONE gentle finger examination",
       "a": "<b>Bladder up to the navel; sides free; testicles normal; prostate swollen, hot, very tender, no soft spot.</b>",
       "k": "key",
       "min": 1,
       "why": "Never massage: it presses germs into the blood. A soft spot would mean pus.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine test and culture, blood cultures",
       "tier": 1,
       "tat": 15,
       "a": "<b>White cells and nitrite; E. coli grows.</b>",
       "k": "key",
       "why": "Both before the first dose, if they cause no delay.",
       "sec": "invest"
      },
      {
       "t": "Bladder ultrasound",
       "tier": 1,
       "tat": 5,
       "a": "<b>820 mL.</b>",
       "k": "key",
       "why": "It must be emptied within the hour.",
       "sec": "invest"
      },
      {
       "t": "Creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.9 mg/dL.</b>",
       "k": "key",
       "why": "Back-pressure harms the kidneys.",
       "sec": "invest"
      },
      {
       "t": "PSA",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not now.</b>",
       "k": "key",
       "why": "It is falsely high for weeks, and only frightens.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Shaking chills, pain between the legs, blocked urine. What is it?",
     "sec": "glance",
     "teach": "Acute prostatitis: fever + deep pain + urinary trouble + tender prostate. Side pain: kidney. Testicle: epididymis.",
     "options": [
      {
       "t": "Acute bacterial infection of the prostate",
       "ok": true,
       "why": "Place, fever and finding fit together.",
       "ref": "Prostatitis chapter, glance and presentation"
      },
      {
       "t": "Piles",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They do not cause chills or a full bladder."
      },
      {
       "t": "A bladder infection as in women",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "In men with fever the prostate is almost always involved."
      },
      {
       "t": "Cancer",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Cancer does not begin overnight with chills."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bladder",
     "q": "There are 820 mL in his bladder. Which way out?",
     "sec": "manage",
     "teach": "Through the belly wall (suprapubic) is preferred: the tube through the penis scrapes the infected gland. If it cannot be done: one gentle try with a thin catheter by an expert (STANDARD).",
     "options": [
      {
       "t": "A thin tube through the belly wall into the bladder",
       "ok": true,
       "why": "It leaves the inflamed gland in peace.",
       "ref": "Prostatitis chapter, manage and scenarios"
      },
      {
       "t": "A thick catheter with force through the penis",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It injures the gland, and germs flood the blood."
      },
      {
       "t": "Wait until he can pass it",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "His kidneys are already suffering."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It fills the bladder even more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "He gets ceftriaxone IV, and is better on day three. How long does he need treatment altogether?",
     "sec": "pearls",
     "teach": "2–4 weeks: then ciprofloxacin 500 mg twice daily by culture (or cotrimoxazole). Five days: relapse, chronic infection. Warn: tendon pain, QT.",
     "options": [
      {
       "t": "Two to four weeks in all, with ciprofloxacin tablets if the germ is sensitive",
       "ok": true,
       "why": "Drugs enter the prostate slowly.",
       "ref": "Prostatitis chapter, glance, manage and pearls"
      },
      {
       "t": "Five days are enough",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would come back, and stay."
      },
      {
       "t": "A year",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is far too long after a first attack."
      },
      {
       "t": "Until the fever is gone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Germs are still sitting deep in the gland."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not better",
     "q": "Another man still has 39 °C after 72 hours of the right drug. What do you look for?",
     "sec": "scenarios",
     "teach": "Pus in the prostate: ultrasound through the bowel or CT, drain. More often in diabetes, HIV, catheter.",
     "options": [
      {
       "t": "Pus in the prostate: a picture, and drainage",
       "ok": true,
       "why": "The same rule as for kidneys: no better means look.",
       "ref": "Prostatitis chapter, ddx and scenarios"
      },
      {
       "t": "A stronger tablet",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "No tablet, however strong, reaches pus."
      },
      {
       "t": "Massage of the prostate",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could cause deadly blood poisoning."
      },
      {
       "t": "A psychologist",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "39 °C comes from no sorrow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The third packet",
     "multi": true,
     "q": "A man of 38 has had pelvic pain for a year. Third antibiotic, all cultures negative. What helps him? Select all.",
     "sec": "scenarios",
     "teach": "Chronic pelvic pain syndrome: no germ. Stop antibiotics, explain, tamsulosin for urinary trouble, pelvic floor physiotherapy, warmth, pain tablet, talk about stress and sex.",
     "options": [
      {
       "t": "Stop antibiotics, and explain why",
       "ok": true,
       "why": "There is no germ, and each packet only harms.",
       "ref": "Prostatitis chapter, scenarios and pearls"
      },
      {
       "t": "Physiotherapy for the pelvic floor",
       "ok": true,
       "why": "Tight muscles keep the pain alive.",
       "ref": "Prostatitis chapter, manage"
      },
      {
       "t": "Take his worry seriously: 'It is real, it is not cancer, and it can improve'",
       "ok": true,
       "why": "Fear makes pain louder, and calm lowers it.",
       "ref": "Prostatitis chapter, manage; wording STANDARD"
      },
      {
       "t": "A fourth antibiotic for three months",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It has failed three times."
      },
      {
       "t": "Remove the prostate",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not cure the pain, and can cost potency and control."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Man with fever and deep pelvic pain: one gentle finger, never massage.</b></li><li>Blocked: drain through the belly wall.</li><li>Two to four weeks, not five days.</li><li>No better in 72 hours: pus. Long pain without germs: no antibiotics.</li></ul>"
  });

  add({
   "id": "sneezed-and-her-back-broke-73f",
   "chapter": "osteoporotic-vertebral-fracture",
   "chapterTitle": "Osteoporotic vertebral compression fractures",
   "title": "She only sneezed",
   "teaser": "A 73-year-old woman sneezed, and has not been able to stand up straight since. In ten years she has become seven centimetres shorter. She is given pain tablets, and four weeks in bed.",
   "specialty": "Orthopaedics / Endocrinology",
   "hue": 40,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The First Break Warns",
   "diagnosis": "Broken vertebra from weak bones",
   "patient": "Woman, 73 years, 45 kg",
   "setting": "District hospital",
   "vitals": {
    "BP": "142/82",
    "Pulse": "86",
    "Temp": "36.6 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Who breaks one vertebra soon breaks the next, or the hip."
   },
   "objectives": [
    {
     "t": "Exclude what looks the same",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get her up, not down",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the bone, not only the pain",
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
   "intro": "<p>After <b>a strong sneeze</b> she felt a <b>sharp pain in the middle of her back</b>. Now she can hardly turn over.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, night pain, cancer, fever, TB contact, weight, legs, bladder, steroid, falls, periods, earlier breaks, height, smoking, sun",
       "a": "<b>Worse on moving, better lying; no fever, cancer or TB contact; legs and bladder normal; prednisolone for asthma for years; wrist broken at 66; periods ended at 42; hardly goes out.</b>",
       "k": "key",
       "min": 1,
       "why": "Steroid, early end of periods, a broken wrist: three warnings nobody heard.",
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
       "t": "Height, back, tapping the spine, power, feeling, reflexes, groin feeling, breasts, nodes, walk",
       "a": "<b>7 cm shorter than in her papers; round back; sharp pain on tapping one vertebra; legs normal; breasts normal.</b>",
       "k": "key",
       "min": 1,
       "why": "More than 4 cm lost suggests older silent breaks (STANDARD).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of chest and lower spine from the side",
       "tier": 1,
       "tat": 15,
       "a": "<b>Wedge-shaped break of T12, old break of L2.</b>",
       "k": "key",
       "why": "L2 broke unnoticed. She has had two already.",
       "sec": "invest"
      },
      {
       "t": "Blood count, ESR, calcium, ALP, creatinine, protein electrophoresis, vitamin D, TSH",
       "tier": 1,
       "tat": 40,
       "a": "<b>All normal, but vitamin D 9 ng/mL.</b>",
       "k": "key",
       "why": "It excludes myeloma and others as far as possible.",
       "sec": "invest"
      },
      {
       "t": "Bone density",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed to begin treatment.</b>",
       "k": "key",
       "why": "A break from a sneeze proves weak bones.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Imitators",
     "multi": true,
     "q": "Which signs would make you doubt that it is 'only' weak bones? Select all.",
     "sec": "ddx",
     "teach": "Under 60, above T7 (T5), pain at night/lying, weight loss, fever, high ESR/calcium, anaemia, weak legs: myeloma, spread, TB.",
     "options": [
      {
       "t": "Fever and weight loss",
       "ok": true,
       "why": "Think of TB of the spine.",
       "ref": "Vertebral fracture chapter, ddx and Bhutan note"
      },
      {
       "t": "Anaemia with high calcium",
       "ok": true,
       "why": "These two together make you think of myeloma.",
       "ref": "Vertebral fracture chapter, ddx and invest"
      },
      {
       "t": "A break high up, at T3",
       "ok": true,
       "why": "Weak bones break there seldom: think of cancer.",
       "ref": "Vertebral fracture chapter, scenarios"
      },
      {
       "t": "Pain on moving",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is usual for a fresh break."
      },
      {
       "t": "Age 73",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It rather fits weak bones."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bed?",
     "q": "Four weeks in bed have been ordered. What do you say?",
     "sec": "pearls",
     "teach": "No: out of bed within days. Each week costs muscle and bone. Good pain relief so that she CAN move, physiotherapy.",
     "options": [
      {
       "t": "No: good pain relief, and up again within a few days, with physiotherapy",
       "ok": true,
       "why": "Bed weakens exactly what is already weak.",
       "ref": "Vertebral fracture chapter, manage and pearls"
      },
      {
       "t": "Yes, even six weeks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Clots, pneumonia and more bone loss would follow."
      },
      {
       "t": "Yes, with a plaster corset",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not help here, and hinders breathing."
      },
      {
       "t": "Up at once, without pain relief",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She could not breathe or walk."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pain",
     "q": "What do you give against pain, at 45 kg, with prednisolone?",
     "sec": "drugs",
     "teach": "Paracetamol 500–650 mg every 6 h (under 50 kg: at most 15 mg/kg, STANDARD), for some days tramadol 50 mg or low-dose morphine + laxative. No NSAID: steroid + 73 years = bleeding.",
     "options": [
      {
       "t": "Paracetamol regularly, and for some days a small dose of tramadol with a laxative",
       "ok": true,
       "why": "Enough to breathe and walk. The laxative spares her straining.",
       "ref": "Vertebral fracture chapter, manage and drugs; doses STANDARD"
      },
      {
       "t": "Diclofenac together with prednisolone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Stomach bleeding is a real danger."
      },
      {
       "t": "Morphine 50 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times a careful dose could stop her breathing."
      },
      {
       "t": "Nothing, as pain belongs to age",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would lie still, and lose strength."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat the bone",
     "q": "When do you begin treatment for her bones?",
     "sec": "glance",
     "teach": "Now, without a density test: vitamin D + calcium first, then alendronate 70 mg weekly (upright 30 min, empty stomach, water; kidneys over 35 mL/min; swallowing and teeth fine: STANDARD). Lower prednisolone, inhaler instead.",
     "options": [
      {
       "t": "Now: vitamin D and calcium, then alendronate once a week, and look for a way to less prednisolone",
       "ok": true,
       "why": "Without it one in five breaks again within a year (STANDARD).",
       "ref": "Vertebral fracture chapter, glance, manage and pearls; details STANDARD"
      },
      {
       "t": "After the third break",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The next break could be her hip."
      },
      {
       "t": "Only after a density test in a year",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The break is proof enough."
      },
      {
       "t": "Never: she is too old",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At 73 she gains more than younger people."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Later",
     "q": "Three weeks later her legs become weak, and she cannot hold her urine. What now?",
     "sec": "scenarios",
     "teach": "Bone or something else presses on the cord: MRI and surgeon today. Severe pain for weeks despite good treatment: talk about cement (vertebroplasty) in a team.",
     "options": [
      {
       "t": "An emergency: MRI and the spine surgeon today",
       "ok": true,
       "why": "Hours decide whether she walks again.",
       "ref": "Vertebral fracture chapter, scenarios"
      },
      {
       "t": "More vitamin D",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not free a spinal cord."
      },
      {
       "t": "It is weakness from lying",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The bladder says that it is the cord."
      },
      {
       "t": "An appointment in two weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then she would be paralysed for life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Back pain after a sneeze, and a shorter body: X-ray, and look for imitators.</b></li><li>Up soon, with good pain relief.</li><li>Treat the bone now: vitamin D, calcium, alendronate.</li><li>Weak legs or bladder: today.</li></ul>"
  });

  add({
   "id": "he-hits-his-own-head-28m",
   "chapter": "intellectual-disability-adult",
   "chapterTitle": "Health care for adults with intellectual disability",
   "title": "He cannot tell you",
   "teaser": "A 28-year-old man who does not speak has been hitting his head for ten days. 'It is his disability,' says the note, and asks for a stronger calming drug. His mother says, 'He is not like this.'",
   "specialty": "General medicine",
   "hue": 144,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Behaviour Is a Message",
   "diagnosis": "Tooth abscess and severe constipation in a man who cannot speak",
   "patient": "Man, 28 years, 50 kg, with intellectual disability",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "104",
    "BP": "122/78",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "People like him die decades too early, because someone said: 'That is how he is.'"
   },
   "objectives": [
    {
     "t": "Read behaviour as a symptom",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Examine in a way he can bear",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the cause, not the noise",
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
   "intro": "<p>For ten days he has <b>been hitting his head on the left side, not eating, and not sleeping</b>. He <b>cannot speak</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ask his mother: what is new, what he does when in pain, food, drink, stool, teeth, fits, tablets, falls, who cares for him, what calms him",
       "a": "<b>Holds his left cheek; throws food away, drinks cold milk; no stool for nine days; no fits for a year; risperidone and valproate for years; no fall; calm with his drum and his mother.</b>",
       "k": "key",
       "min": 1,
       "why": "She knows his language. She is your best test.",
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
       "t": "His way: quiet room, mother beside him, show on yourself first, step by step: mouth, ears, belly, skin, joints, bones, bruises",
       "a": "<b>Lets you look after the drum has been played: left lower molar broken, gum swollen with pus; hard lumps in the belly on the left; ears, skin and bones normal; no bruises.</b>",
       "k": "key",
       "min": 1,
       "why": "Ten patient minutes have solved ten days.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, glucose, sodium; valproate level if available",
       "tier": 1,
       "tat": 20,
       "a": "<b>White cells 15,800; the others normal.</b>",
       "k": "key",
       "why": "With numbing cream on the skin, his mother and his drum, it works.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the belly: needed?",
       "tier": 3,
       "tat": 15,
       "a": "<b>Not needed. The hand has found it.</b>",
       "k": "key",
       "why": "Every test costs him fear. Choose with care.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'That's how he is'",
     "q": "'It is his disability,' says the note. What is wrong with this sentence?",
     "sec": "pearls",
     "teach": "New behaviour = new cause. Look for: pain (tooth, ear, belly, bone), constipation, infection, side effects, fits, fear, violence.",
     "options": [
      {
       "t": "The behaviour is NEW, so something new hurts him",
       "ok": true,
       "why": "The disability has been there for 28 years, the hitting for ten days.",
       "ref": "Intellectual disability chapter, glance, presentation and pearls"
      },
      {
       "t": "Nothing: such people do that",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This thought has cost many lives."
      },
      {
       "t": "He wants attention",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He has a toothache, and cannot say so."
      },
      {
       "t": "His mother spoils him",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She is the only one who heard him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The calming drug",
     "q": "A higher dose of risperidone has been asked for. What do you say?",
     "sec": "glance",
     "teach": "No: it would silence the pain signal, and worsen constipation. Behaviour drugs only after the cause is found, short, with review.",
     "options": [
      {
       "t": "No: first find and treat the cause",
       "ok": true,
       "why": "A quiet man with an abscess is in greater danger than a loud one.",
       "ref": "Intellectual disability chapter, glance, manage and pearls"
      },
      {
       "t": "Yes, double it",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Constipation and sleepiness would get worse."
      },
      {
       "t": "Yes, by injection, with four helpers",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He would never trust a hospital again."
      },
      {
       "t": "Yes, and see in three months",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The pus would spread long before that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What does he need today? Select all.",
     "sec": "manage",
     "teach": "Pain relief now (paracetamol 15 mg/kg = 750 mg), dentist: open/pull the tooth, amoxicillin/metronidazole if it spreads or fever (STANDARD). Macrogol/lactulose + senna, enema if needed.",
     "options": [
      {
       "t": "Paracetamol 750 mg now, and regularly",
       "ok": true,
       "why": "Pain relief is also a test: if he calms down, it was pain. 15 × 50.",
       "ref": "Intellectual disability chapter, scenarios; dose STANDARD"
      },
      {
       "t": "The dentist today, with his mother beside him",
       "ok": true,
       "why": "Pus must come out, or the fever will go on.",
       "ref": "Intellectual disability chapter, scenarios; STANDARD"
      },
      {
       "t": "Treatment for his constipation",
       "ok": true,
       "why": "It is one of the avoidable causes of death in his group.",
       "ref": "Intellectual disability chapter, glance and drugs"
      },
      {
       "t": "Tie him to the bed",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He is in pain, not dangerous."
      },
      {
       "t": "Send him home, as he does not cooperate",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He did, after ten patient minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Talk to whom",
     "q": "You explain the treatment. Whom do you speak to?",
     "sec": "pearls",
     "teach": "To HIM first: eye contact, simple words, show, picture, time. Then to his mother. Understanding is often greater than speech.",
     "options": [
      {
       "t": "To him first, with simple words and by showing, and then to his mother",
       "ok": true,
       "why": "He may understand far more than he can say.",
       "ref": "Intellectual disability chapter, pearls and manage"
      },
      {
       "t": "Only to his mother",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He is the patient, and he is sitting there."
      },
      {
       "t": "To nobody: it is urgent",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A minute of explanation saves twenty of fear."
      },
      {
       "t": "To the note",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It was wrong once already."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next year",
     "q": "What prevents the next ten days like these?",
     "sec": "glance",
     "teach": "A check once a year: teeth, weight, bowels, fits, swallowing, eyes, ears, tablets, vaccines, mood; 'health passport': how he shows pain. Support for the mother.",
     "options": [
      {
       "t": "A full check every year, a page that says how he shows pain, and help for his mother",
       "ok": true,
       "why": "The next doctor will then understand him at once.",
       "ref": "Intellectual disability chapter, glance and Bhutan note; passport STANDARD"
      },
      {
       "t": "Come again if he hits himself",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Then he would already have been in pain for days."
      },
      {
       "t": "Put him in a home",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He has a home, and someone who understands him."
      },
      {
       "t": "Pull all his teeth as a precaution",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is cruel, and takes away his chewing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>New behaviour in someone who cannot speak = pain, until proved otherwise.</b></li><li>Teeth, ears, belly, bowels, bones, fits, tablets.</li><li>The mother's 'He is not like this' is a finding.</li><li>No calming drug before the cause is found. A check every year.</li></ul>"
  });

  add({
   "id": "jerks-on-morphine-59m",
   "chapter": "cancer-pain",
   "chapterTitle": "Cancer pain",
   "title": "Afraid of the word morphine",
   "teaser": "A 59-year-old man screams with pain in his bones. His family refuses morphine: 'Then he will die.' Three weeks later it helps. But now he jerks, and sees children in the room.",
   "specialty": "Palliative care",
   "hue": 62,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "By the Clock",
   "diagnosis": "Cancer pain, and later too much morphine from failing kidneys",
   "patient": "Man, 59 years, 56 kg",
   "setting": "District hospital and home",
   "vitals": {
    "RR": "18",
    "Pulse": "108",
    "BP": "138/84",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pain takes his last months away, and it does not have to."
   },
   "objectives": [
    {
     "t": "Take the fear away from the word",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give it by the clock, with a laxative",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise when it is too much",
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
   "intro": "<p>He has <b>prostate cancer in his bones</b>. He <b>has not slept for four nights</b>. Two paracetamol tablets a day are all he gets.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Where, what kind, how strong from 0 to 10, at night, on moving, legs, bladder, stool, kidneys, what the family fears, what he wants",
       "a": "<b>Pelvis and thigh; dull, stabbing on moving; 9 of 10; legs and bladder normal; stool every three days; family fears addiction and death; he wants to sit in the sun, and sleep.</b>",
       "k": "key",
       "min": 1,
       "why": "Legs and bladder must be asked each time: the cord could be in danger.",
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
       "t": "Spine, thigh, legs, belly, bladder, mind, pupils",
       "a": "<b>Pelvis tender; thigh can be moved, not shortened; legs strong; clear mind.</b>",
       "k": "key",
       "min": 1,
       "why": "A shortened, turned leg would be a broken bone.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine, calcium",
       "tier": 1,
       "tat": 20,
       "a": "<b>Creatinine 0.9 mg/dL; calcium normal.</b>",
       "k": "key",
       "why": "Kidneys decide which opioid, and how much.",
       "sec": "invest"
      },
      {
       "t": "X-ray of pelvis and thigh",
       "tier": 1,
       "tat": 15,
       "a": "<b>Spots in the pelvis, thigh bone still solid.</b>",
       "k": "key",
       "why": "A bone about to break needs a nail, not only morphine.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fear",
     "q": "The family says, 'Morphine means the end.' What do you answer?",
     "sec": "glance",
     "teach": "'It treats pain, not life. At the right dose it does not shorten life. Addiction is rare in cancer pain. He will sleep and sit in the sun.' Ask what they have seen.",
     "options": [
      {
       "t": "'It takes away the pain, not his life. Addiction is rare in cancer pain. May I tell you how we give it?'",
       "ok": true,
       "why": "Fear is the greatest barrier, and words can remove it.",
       "ref": "Cancer pain chapter, Bhutan note; wording STANDARD"
      },
      {
       "t": "'You are right: we will wait'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He would scream for weeks more."
      },
      {
       "t": "'I will give it secretly'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "When they notice, all trust is gone."
      },
      {
       "t": "'You have no say in this'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "You need them: they will give each dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The start",
     "multi": true,
     "q": "9 of 10, kidneys healthy. What do you prescribe? Select all.",
     "sec": "manage",
     "teach": "Morphine 5 mg by mouth every 4 hours BY THE CLOCK (= 30 mg a day) + for sudden pain 1/6 of the day's dose = 5 mg + senna daily + paracetamol 1 g × 3–4 (56 kg: at most 3 g, STANDARD) + anti-sickness for the first days.",
     "options": [
      {
       "t": "Morphine 5 mg by mouth every four hours, by the clock",
       "ok": true,
       "why": "Pain must not come back before the next dose.",
       "ref": "Cancer pain chapter, manage"
      },
      {
       "t": "An extra 5 mg for sudden pain",
       "ok": true,
       "why": "One sixth of 30 mg a day makes 5 mg.",
       "ref": "Cancer pain chapter, glance and manage"
      },
      {
       "t": "A laxative from the very first day",
       "ok": true,
       "why": "Constipation always comes, and does not pass by itself.",
       "ref": "Cancer pain chapter, glance and pearls"
      },
      {
       "t": "Morphine only when he screams",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Then he screams every day."
      },
      {
       "t": "Morphine 50 mg every four hours",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the dose would stop his breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bone",
     "q": "The pain in his pelvis is better, but moving still hurts. What helps bone pain in addition?",
     "sec": "glance",
     "teach": "Radiotherapy: often one single session (abroad). Ibuprofen for a short time if kidneys and stomach allow. Bone drug. Dose 20–30 minutes before washing.",
     "options": [
      {
       "t": "Radiotherapy, often a single session, and an extra dose before moving him",
       "ok": true,
       "why": "It is the best treatment for pain in one bone.",
       "ref": "Cancer pain chapter, glance and Bhutan note; single session STANDARD"
      },
      {
       "t": "Forbid him to move",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then he loses the sun he wished for."
      },
      {
       "t": "Massage with force",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The weakened bone could break."
      },
      {
       "t": "Double morphine each day without looking",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It must follow his pain, not the calendar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The children in the room",
     "q": "Three weeks later he has vomited for days. He jerks, is sleepy, and sees children. Creatinine 3.2. What has happened?",
     "sec": "scenarios",
     "teach": "Morphine builds up when kidneys fail: jerks, visions, sleepiness, small pupils. Less dose/longer gaps, fluid, change to fentanyl or buprenorphine. Naloxone only if breathing under 8, in tiny steps (STANDARD).",
     "options": [
      {
       "t": "Morphine has built up in his failing kidneys: lower it, give fluid, and change to fentanyl or buprenorphine",
       "ok": true,
       "why": "The pain stays treated, and the poison leaves.",
       "ref": "Cancer pain chapter, manage, scenarios and pearls"
      },
      {
       "t": "More morphine, as he is restless",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The jerks would turn into fits."
      },
      {
       "t": "Stop all pain treatment",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The pain would return with full force."
      },
      {
       "t": "He sees the dead: nothing can be done",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It can be reversed within two days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cannot swallow",
     "q": "In his last weeks he can no longer swallow. He took 60 mg of morphine a day by mouth, kidneys healthy again. How much under the skin in 24 hours?",
     "sec": "scenarios",
     "teach": "Half: 60 ÷ 2 = 30 mg in 24 h by syringe driver (or 5 mg every 4 h). For sudden pain: a sixth = 5 mg.",
     "options": [
      {
       "t": "30 mg in 24 hours, by a small pump under the skin",
       "ok": true,
       "why": "Under the skin it is twice as strong as by mouth.",
       "ref": "Cancer pain chapter, scenarios"
      },
      {
       "t": "60 mg, the same as before",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would be double the effect."
      },
      {
       "t": "6 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "His pain would return at once."
      },
      {
       "t": "Nothing, as he cannot swallow",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would die in pain that can be treated."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Severe cancer pain: morphine by mouth, by the clock, with a laxative.</b></li><li>Extra dose = one sixth of the day's dose.</li><li>Jerks and visions: look at the kidneys, reduce or change.</li><li>Under the skin: half the mouth dose. Talk about the fear first.</li></ul>"
  });
})();
