/* Clinical Quest cases, set 450 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: chest, bladder and prostate.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "torsion-14y-belly-pain-embarrassed-doppler-flow",
   "chapter": "testicular-torsion",
   "chapterTitle": "Testicular Torsion",
   "title": "It is my stomach, doctor",
   "teaser": "A 14-year-old boy at a boarding school in Trashigang woke at 4 am with lower belly pain and vomiting. He tells the nurse that it is his stomach. At 7 am a doctor plans to watch him for appendicitis. He is holding his trousers and looking down.",
   "specialty": "Surgery / Urology",
   "hue": 220,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Under the Blanket",
   "diagnosis": "Testicular torsion presenting as belly pain",
   "patient": "Boy, 14 (48 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "37.2 °C",
    "Pulse": "104",
    "BP": "118/72",
    "Hours": "3 since start"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "After about 6 hours the testis starts to die."
   },
   "objectives": [
    {
     "t": "Examine every boy",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Go to theatre fast",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not be fooled",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Sudden <b>lower belly pain and vomiting</b> in an embarrassed boy of 14.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone: where it started, exact time, past short attacks, urine, sexual activity, injury, last meal",
       "a": "<b>Alone he says: 'It is my left testicle; I was ashamed'; woke at 4 am; two short attacks last year; no burning urine; never had sex; ate at 7 pm.</b>",
       "k": "key",
       "min": 1,
       "why": "Sudden onset with past short attacks is torsion that untwisted itself; shame hides the site.",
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
       "t": "Belly, both groins, testis position, touch, inner-thigh reflex, chaperone",
       "a": "<b>Belly soft; left testis high, lying sideways, hard and very tender; inner-thigh reflex absent on the left.</b>",
       "k": "key",
       "min": 1,
       "why": "A high, sideways testis with no reflex is torsion; a soft belly argues against appendicitis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TWIST score",
       "tier": 1,
       "tat": 2,
       "a": "<b>Swelling 2 + hard 2 + no reflex 1 + vomiting 1 + high 1 = 7 of 7.</b>",
       "k": "key",
       "why": "5 or more: go straight to theatre without a scan.",
       "sec": "invest"
      },
      {
       "t": "Urine dipstick",
       "tier": 1,
       "tat": 2,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It takes one minute; white cells would not exclude torsion anyway.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Boy with belly pain: always examine the testes. Sudden severe pain, vomiting, high horizontal testis, absent cremasteric reflex.",
     "options": [
      {
       "t": "Torsion of the left testis",
       "ok": true,
       "why": "TWIST 7 with a sudden start.",
       "ref": "Testicular torsion chapter, presentation"
      },
      {
       "t": "Appendicitis; observe",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The belly is soft, and the testis is the problem."
      },
      {
       "t": "Infection of the testis",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "That is gradual, with burning urine and fever."
      },
      {
       "t": "Gastritis from school food",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Gastritis does not lift a testis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Scan?",
     "q": "It is 7:15 am. The scan room opens at 9 am. What do you do?",
     "sec": "invest",
     "teach": "Clear picture (TWIST ≥ 5): explore at once, no imaging. Salvage is highest within 6 h, near zero at 12 h.",
     "options": [
      {
       "t": "Theatre now, without a scan",
       "ok": true,
       "why": "At 9 am he would be at five hours before surgery even begins.",
       "ref": "Testicular torsion chapter, management"
      },
      {
       "t": "Wait for the Doppler at 9 am",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It costs hours, and early flow can look normal."
      },
      {
       "t": "Antibiotics, and review at noon",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The testis would be dead."
      },
      {
       "t": "Drive 12 hours to Thimphu",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The surgeon here can do it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "By hand",
     "q": "Theatre needs 40 minutes to open. Can you do something now?",
     "sec": "manage",
     "teach": "Manual detorsion: 'open the book': rotate outwards (left testis clockwise seen from the front), with analgesia; may need more than one turn. Relief = success, but surgery still needed.",
     "options": [
      {
       "t": "Give pain relief and turn the testis outwards, like opening a book, up to relief",
       "ok": true,
       "why": "It can restore blood flow while theatre is being prepared.",
       "ref": "Testicular torsion chapter, manual detorsion"
      },
      {
       "t": "Turn it inwards hard",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This usually tightens the twist."
      },
      {
       "t": "Ice and a tight bandage",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It does not untwist the cord."
      },
      {
       "t": "Nothing can be done",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Minutes of blood flow can be won."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Relief",
     "multi": true,
     "q": "The pain vanishes after one and a half turns. He wants to go back to school. What now? Select all.",
     "sec": "manage",
     "teach": "Surgery still: residual twist in about a third (STANDARD); fix BOTH testes. If dead: remove, consent includes this.",
     "options": [
      {
       "t": "Still go to theatre, and fix this testis",
       "ok": true,
       "why": "Some twist often remains, and it can turn again tonight.",
       "ref": "Testicular torsion chapter, management"
      },
      {
       "t": "Fix the other side too",
       "ok": true,
       "why": "The same loose anchoring is usually on both sides.",
       "ref": "Testicular torsion chapter, management and complications"
      },
      {
       "t": "Explain to him and his guardian, including possible removal if it is dead",
       "ok": true,
       "why": "He must hear it before surgery.",
       "ref": "STANDARD (not in chapter): consent for scrotal exploration"
      },
      {
       "t": "Discharge, as he is cured",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could lose it within hours."
      },
      {
       "t": "Fix it next school holiday",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It may twist again before then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next boy",
     "scene": "<p>Next: a <b>10-year-old</b>. Pain grew over 2 days. The testis lies normally with the reflex present, and there is a small <b>blue dot</b> at the top.</p>",
     "q": "What is it?",
     "sec": "ddx",
     "teach": "Torsion of the appendix testis: local upper-pole pain, blue dot, reflex present: rest and pain relief. If any doubt, explore.",
     "options": [
      {
       "t": "Twisted appendix of the testis: pain relief, but explore if there is any doubt",
       "ok": true,
       "why": "Small tender dot with a normal testis and reflex.",
       "ref": "Testicular torsion chapter, differential"
      },
      {
       "t": "Torsion of the testis for certain",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Position and reflex are normal, and the pain was gradual."
      },
      {
       "t": "Antibiotics for 14 days",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "No infection has been found here."
      },
      {
       "t": "Cancer: remove it",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "A two-day tender dot is not cancer."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Boy with belly pain and vomiting: look at the testes, alone and kindly.</b></li><li>TWIST 5 or more: theatre without a scan. 6 hours.</li><li>Untwist outwards like a book, then still operate, <b>both sides</b>.</li><li>Teach schools: sudden pain there is an emergency.</li></ul>"
  });

  add({
   "id": "bph-painless-retention-bedwetting-creat-6-diuresis",
   "chapter": "bph-adult",
   "chapterTitle": "Benign Prostatic Hyperplasia & Urinary Retention — Men",
   "title": "He wets the bed at seventy",
   "teaser": "A 70-year-old man from Mongar wets the bed at night. He was given a tablet for 'overactive bladder'. He has no pain. His belly is big, 'from good food'. His creatinine is 6.1, and the ward has started to arrange dialysis.",
   "specialty": "Urology / Medicine",
   "hue": 205,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Full, Not Leaking",
   "diagnosis": "Chronic high-pressure retention from prostate enlargement, with kidney failure",
   "patient": "Man, 70 (62 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Creatinine": "6.1 mg/dL",
    "K": "5.9",
    "BP": "164/92",
    "Belly": "dull to the navel"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His kidneys are being crushed from below."
   },
   "objectives": [
    {
     "t": "Find the full bladder",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain and watch the flood",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Fix the cause",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Night wetting</b> without pain, a belly dull up to the <b>navel</b>, and creatinine <b>6.1</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stream, night wetting, pain, blood, tablets, cold remedies, diabetes, back pain, leg weakness",
       "a": "<b>Weak stream for 2 years; bed wet for 2 months; oxybutynin for 3 weeks; cold tablets last week; no back pain or leg weakness.</b>",
       "k": "key",
       "min": 1,
       "why": "Night wetting in an old man is overflow; oxybutynin and cold tablets stop the bladder further.",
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
       "t": "Belly percussion, prostate, anal tone and feeling between the legs, legs, lungs, swelling",
       "a": "<b>Smooth dull lump to the navel; prostate large, smooth, rubbery; tone and feeling normal; ankles swollen; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "The lump is bladder; a smooth prostate makes cancer less likely; normal tone excludes cord compression.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bladder and kidney ultrasound",
       "tier": 1,
       "tat": 10,
       "a": "<b>Bladder holds 1,900 mL; both kidneys are swollen with urine.</b>",
       "k": "key",
       "why": "Swollen kidneys mean that the kidney failure comes from the blockage, and can improve.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, bicarbonate, ECG, urine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Creatinine 6.1; K 5.9; bicarbonate 17; ECG normal; no infection.</b>",
       "k": "key",
       "why": "Potassium with a normal ECG allows draining first; dialysis is only for failure to improve.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why wet",
     "q": "Why does he wet the bed?",
     "sec": "presentation",
     "teach": "Painless chronic retention with overflow: weak stream, nocturnal wetting, palpable bladder, raised creatinine. Anticholinergics and decongestants precipitate it.",
     "options": [
      {
       "t": "His bladder never empties, and it overflows",
       "ok": true,
       "why": "1,900 mL in the bladder, and night wetting.",
       "ref": "BPH chapter, presentation"
      },
      {
       "t": "Overactive bladder",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "An overactive bladder is empty most of the time."
      },
      {
       "t": "Old age",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Age does not fill a bladder to the navel."
      },
      {
       "t": "Dementia",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "His problem is in the outlet, not the mind."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dialysis?",
     "q": "The ward is arranging dialysis. What do you do first?",
     "sec": "manage",
     "teach": "Catheter first: obstruction is reversible. Dialysis only for refractory K, acidosis, fluid or no recovery. Stop oxybutynin and decongestants. Do NOT pull the catheter early.",
     "options": [
      {
       "t": "Catheter now; stop oxybutynin and cold tablets; repeat potassium in 4 hours",
       "ok": true,
       "why": "Remove the block, and the kidneys can recover.",
       "ref": "BPH chapter, chronic retention"
      },
      {
       "t": "Dialysis first",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "It cleans the blood, but leaves the kidneys crushed."
      },
      {
       "t": "Tamsulosin and review in a week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "His kidneys cannot wait a week."
      },
      {
       "t": "A higher oxybutynin dose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would close the bladder completely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The flood",
     "multi": true,
     "q": "After the catheter he passes 600 mL each hour for 5 hours. What do you do? Select all.",
     "sec": "manage",
     "teach": "Post-obstructive diuresis (> 200 mL/h for 2 h; STANDARD): hourly urine, weight, lying/standing BP; replace about half of the previous hours' output (300 mL/h) if dry; K, Na, Mg 6–12-hourly. Avoid matching mL for mL.",
     "options": [
      {
       "t": "Measure urine hourly, weight, and BP lying and standing",
       "ok": true,
       "why": "He can lose litres of water and salt.",
       "ref": "BPH chapter, chronic retention; steps STANDARD"
      },
      {
       "t": "Replace about half of the urine with IV saline if he cannot drink enough, and check potassium twice daily",
       "ok": true,
       "why": "600 mL/hour means about 300 mL/hour in.",
       "ref": "STANDARD (not in chapter): post-obstructive diuresis"
      },
      {
       "t": "Clamp the catheter to slow it",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This raises the pressure on the kidneys again."
      },
      {
       "t": "Give 1 litre in for each litre out",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "This drives more and more urine."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It adds to his water losses."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Remove it?",
     "q": "On day 3 creatinine is 2.2. A junior wants to remove the catheter 'to try'. What do you say?",
     "sec": "manage",
     "teach": "Chronic retention with kidney damage: keep the catheter until surgery (TURP). Trial without catheter at 2–3 days is for ACUTE retention with tamsulosin.",
     "options": [
      {
       "t": "No: high-pressure retention keeps its catheter until prostate surgery",
       "ok": true,
       "why": "The kidneys would swell again within days.",
       "ref": "BPH chapter, chronic retention and surgery"
      },
      {
       "t": "Yes: 3 days is the rule",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That rule is for sudden, painful retention."
      },
      {
       "t": "Yes, with a diaper",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The kidneys would fail again."
      },
      {
       "t": "Yes, as creatinine is better",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is better because of the catheter."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "PSA",
     "q": "His PSA is 9 today, taken two days after the catheter. What do you do?",
     "sec": "drugs",
     "teach": "Retention, catheter and infection raise PSA: repeat at about 6 weeks (STANDARD). Finasteride halves PSA: double the value. Hard nodule = refer now.",
     "options": [
      {
       "t": "Repeat it in about 6 weeks; the retention and catheter can raise it",
       "ok": true,
       "why": "His prostate feels smooth.",
       "ref": "BPH chapter, tests; repeat interval STANDARD"
      },
      {
       "t": "Tell him that he has cancer",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A raised PSA in retention is often not cancer."
      },
      {
       "t": "Never test again",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It may still turn out to be cancer."
      },
      {
       "t": "Start anti-hormone injections",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "No cancer has been proved."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Old man who wets the bed: percuss the belly.</b> Overflow, not overactive.</li><li>Kidney failure in a man: ultrasound before dialysis.</li><li>Catheter, then watch the flood: replace about half.</li><li>High-pressure retention: the catheter stays until surgery.</li></ul>"
  });

  add({
   "id": "haematuria-woman-61-five-cystitis-smoker-clots",
   "chapter": "haematuria-adult",
   "chapterTitle": "Haematuria in adults (blood in urine)",
   "title": "The sixth bladder infection",
   "teaser": "A 61-year-old woman from Phuentsholing has red urine. It is her sixth 'bladder infection' this year, and each was treated with antibiotics. She has no burning and no fever. No one ever sent a urine culture. Today she cannot pass urine at all.",
   "specialty": "Urology",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Six Infections, No Germ",
   "diagnosis": "Bladder cancer with clot retention, misdiagnosed as cystitis",
   "patient": "Woman, 61 (57 kg)",
   "setting": "Hospital, Phuentsholing",
   "vitals": {
    "BP": "146/84",
    "Pulse": "104",
    "Hb": "8.6 g/dL",
    "Creatinine": "1.0"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A cancer has had a year to grow."
   },
   "objectives": [
    {
     "t": "Do not repeat the mistake",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Clear the clots",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Complete the search",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Painless red urine</b> for a year, called infection, and now <b>clot retention</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, clots, smoking, doma, work, blood thinners, periods, radiation, weight, past cultures",
       "a": "<b>Never burning; clots like worms; smoked 30 a day for 30 years (45 pack-years); worked with cloth dyes; no blood thinners; menopause at 50; never cultured.</b>",
       "k": "key",
       "min": 1,
       "why": "30 ÷ 20 × 30 = 45 pack-years; smoking and dyes are the main causes of bladder cancer.",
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
       "t": "Belly, urethra and vagina, kidneys, swelling, BP, skin",
       "a": "<b>Tender full bladder; blood from the urethra, vagina normal; no kidney lump; no swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "The blood is from the urinary tract and not the womb; no swelling argues against glomerular disease.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine microscopy and culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Many normal-shaped red cells; no casts; no growth.</b>",
       "k": "key",
       "why": "No growth proves that this is not infection; normal red cells point to the bladder, not the kidney filters.",
       "sec": "invest"
      },
      {
       "t": "Hb, creatinine, clotting, group",
       "tier": 1,
       "tat": 40,
       "a": "<b>Hb 8.6; creatinine 1.0; clotting normal.</b>",
       "k": "key",
       "why": "She has lost much blood; kidneys are safe for contrast.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What now",
     "q": "She cannot pass urine because of clots. What do you do?",
     "sec": "manage",
     "teach": "Clot retention: large three-way catheter (22–24 F), manual bladder washout, continuous irrigation, urology. Not a thin catheter.",
     "options": [
      {
       "t": "Wide three-way catheter, wash out the clots by hand, then continuous irrigation",
       "ok": true,
       "why": "A thin catheter blocks at once.",
       "ref": "Haematuria chapter, management; size STANDARD"
      },
      {
       "t": "A thin catheter and wait",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Clots will block a thin catheter."
      },
      {
       "t": "Tranexamic acid only",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It hardens clots and leaves her blocked."
      },
      {
       "t": "Drink 5 litres",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She has no way to empty it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Mistake",
     "q": "What was wrong with six courses of antibiotics?",
     "sec": "populations",
     "teach": "Women with recurrent 'UTI' and haematuria: bladder cancer is missed. Confirm with culture; repeat urinalysis after treatment; persistent blood → investigate.",
     "options": [
      {
       "t": "Blood without a proven germ was never investigated",
       "ok": true,
       "why": "Red urine must clear after treatment; if not, look for a cause.",
       "ref": "Haematuria chapter, populations"
      },
      {
       "t": "The antibiotic was too weak",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "There was never an infection to treat."
      },
      {
       "t": "She should have had longer courses",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Longer treatment delays the diagnosis further."
      },
      {
       "t": "Nothing: women often have this",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "This belief is why women are diagnosed late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tests",
     "multi": true,
     "q": "What tests does she need now? Select all.",
     "sec": "invest",
     "teach": "High risk (visible, > 60, smoker > 30 pack-years): cystoscopy + CT urography, both. Cytology does not replace them.",
     "options": [
      {
       "t": "Cystoscopy",
       "ok": true,
       "why": "Most bladder tumours are seen only from inside.",
       "ref": "Haematuria chapter, tests"
      },
      {
       "t": "CT urography",
       "ok": true,
       "why": "It also shows the kidneys and ureters.",
       "ref": "Haematuria chapter, tests"
      },
      {
       "t": "Ultrasound only; stop if normal",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Ultrasound misses small and flat tumours."
      },
      {
       "t": "Wait 6 months and repeat the urine",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She has already lost a year."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Result",
     "q": "Cystoscopy shows a 3 cm solid tumour. What is the next step?",
     "sec": "complications",
     "teach": "Transurethral resection including muscle: stage and depth; then: non-muscle-invasive → bladder drugs; muscle-invasive → chemo + removal or radiotherapy (India referral). STANDARD.",
     "options": [
      {
       "t": "Remove it through the urethra with muscle in the sample, stage it, stop smoking, then cancer team",
       "ok": true,
       "why": "Depth into muscle decides everything that follows.",
       "ref": "STANDARD (not in chapter): bladder cancer staging"
      },
      {
       "t": "Remove the bladder this week without a biopsy",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Depth and type must be known first."
      },
      {
       "t": "A seventh antibiotic",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "No infection has been found here."
      },
      {
       "t": "Nothing can be done",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Many are treatable, even now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next",
     "scene": "<p>Next: an <b>18-year-old</b> has <b>cola-coloured</b> urine, swollen eyelids and BP 158/98, two weeks after skin sores.</p>",
     "q": "Does he need cystoscopy?",
     "sec": "presentation",
     "teach": "Glomerular: brown, casts, protein, oedema, BP → nephritis work-up, nephrology. No cystoscopy.",
     "options": [
      {
       "t": "No: this is kidney inflammation; check urine casts, protein, creatinine and C3, and treat pressure",
       "ok": true,
       "why": "Brown urine with swelling and high pressure is glomerular.",
       "ref": "Haematuria chapter, presentation and management"
      },
      {
       "t": "Yes, at once",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "The bladder is not the source."
      },
      {
       "t": "Antibiotics for a bladder infection",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "This misses kidney inflammation."
      },
      {
       "t": "Beetroot; reassure",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Beetroot does not raise blood pressure."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Painless visible blood in urine over 45 = cancer until excluded</b>, in women too.</li><li>'Infection' needs a culture. Blood after treatment needs a cystoscope.</li><li>Clots: wide three-way catheter and washout.</li><li>Brown urine + swelling + high pressure = kidney filters.</li></ul>"
  });

  add({
   "id": "haemoptysis-massive-left-cavity-wrong-side-down",
   "chapter": "haemoptysis-adult",
   "chapterTitle": "Haemoptysis (Coughing Blood): Approach",
   "title": "Which side is down?",
   "teaser": "A 45-year-old man from Samdrup Jongkhar, treated for TB ten years ago, is coughing up cups of bright blood. He is lying on his right side because it is 'comfortable'. His X-ray shows an old cavity on the left. The nurse has given diazepam to calm him.",
   "specialty": "Chest medicine / Emergency",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Bad Side Down",
   "diagnosis": "Massive haemoptysis from an old TB cavity on the left",
   "patient": "Man, 45 (56 kg)",
   "setting": "District hospital",
   "vitals": {
    "SpO2": "86%",
    "RR": "34",
    "BP": "104/62",
    "Loss": "about 400 mL in 2 hours"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "People drown in this blood; they do not bleed to death."
   },
   "objectives": [
    {
     "t": "Protect the good lung",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop the bleed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the cause",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>400 mL</b> of blood in two hours, <b>left</b> cavity, lying on his <b>right</b> side.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Coughed or vomited, amount, side of gurgling, TB treatment, smoking, blood thinners, weight, leg swelling",
       "a": "<b>Coughed, bright and frothy; feels it bubble on the left; full TB treatment 10 years ago; no blood thinners; small bleeds for 3 months; no leg swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "Bubbling tells the side; small warning bleeds from a cavity often come before a large one.",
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
       "t": "Nose, mouth, chest both sides, clubbing, heart, legs, alertness",
       "a": "<b>Nose clean; coarse crackles at the left top; right lung clear so far; mild clubbing; drowsy.</b>",
       "k": "key",
       "min": 1,
       "why": "The right lung is still clean and must be protected; drowsiness is a danger after diazepam.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 8,
       "a": "<b>Left upper cavity with a ball inside it and a crescent of air.</b>",
       "k": "key",
       "why": "A ball in an old cavity is a fungal ball, a well-known cause of large bleeds.",
       "sec": "invest"
      },
      {
       "t": "Hb, clotting, cross-match; sputum Xpert",
       "tier": 1,
       "tat": 40,
       "a": "<b>Hb 10.1; clotting normal; Xpert negative.</b>",
       "k": "key",
       "why": "Clotting that can be corrected must be found; TB again is tested in every such case.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Position",
     "q": "What do you change in the first ten seconds?",
     "sec": "manage",
     "teach": "Bleeding side DOWN (left): keeps blood out of the good lung. Oxygen, suction, two large cannulas.",
     "options": [
      {
       "t": "Turn him onto his left side, give oxygen and suction",
       "ok": true,
       "why": "The good lung stays up and dry.",
       "ref": "Haemoptysis chapter, massive"
      },
      {
       "t": "Leave him on the right",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Blood runs into his only good lung."
      },
      {
       "t": "Lie him flat on his back",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Both lungs can flood with blood."
      },
      {
       "t": "Make him walk to X-ray",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He could drown on the way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sedation",
     "q": "He is drowsy after the diazepam. What is the problem?",
     "sec": "manage",
     "teach": "No sedatives or strong cough suppressants in massive haemoptysis: he must clear blood. Consider reversal/airway. If he cannot clear: intubate with a large tube, right lung (good) if possible.",
     "options": [
      {
       "t": "He cannot cough blood out; prepare for a large tube into the good lung if he tires",
       "ok": true,
       "why": "Cough is what keeps him alive.",
       "ref": "Haemoptysis chapter, airway"
      },
      {
       "t": "Good: he is resting",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He is losing his protective cough."
      },
      {
       "t": "More diazepam",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would stop his cough and breath."
      },
      {
       "t": "Codeine every hour",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It holds the blood inside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "Which drug do you give now?",
     "sec": "drugs",
     "teach": "Tranexamic acid 1 g IV slowly over 10 min, repeat 8-hourly. Blood for shock; correct clotting. Aim to transfer.",
     "options": [
      {
       "t": "Tranexamic acid 1 g IV slowly, repeated every 8 hours, with blood ready",
       "ok": true,
       "why": "It slows the bleeding while transfer is arranged.",
       "ref": "Haemoptysis chapter, drugs"
      },
      {
       "t": "Tranexamic acid 10 g fast",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is ten times the dose, and can cause seizures."
      },
      {
       "t": "Heparin",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would make him bleed more."
      },
      {
       "t": "Vitamin C",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It does not stop an artery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Definitive",
     "multi": true,
     "q": "What is the plan to stop the next bleed? Select all.",
     "sec": "manage",
     "teach": "Transfer with doctor, suction and airway kit to JDWNRH: bronchoscopy; bronchial artery embolisation or surgery referral. TXA is a bridge.",
     "options": [
      {
       "t": "Transfer to JDWNRH with an escort who can manage the airway, left side down",
       "ok": true,
       "why": "A second bleed on the road could kill him.",
       "ref": "Haemoptysis chapter, massive"
      },
      {
       "t": "Bronchoscopy and CT, then embolisation or surgery",
       "ok": true,
       "why": "Only closing the vessel or removing the cavity cures it.",
       "ref": "Haemoptysis chapter, massive"
      },
      {
       "t": "TB treatment again, as he had TB",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Xpert is negative, and it does not stop this bleed."
      },
      {
       "t": "Discharge once dry for a day",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Large bleeds return within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Small bleed",
     "scene": "<p>Next: a <b>52-year-old</b> smoker has had <b>streaks</b> of blood for 3 weeks. Chest X-ray is normal, and Xpert is negative.</p>",
     "q": "What now?",
     "sec": "manage",
     "teach": "Smoker > 40 with recurrent haemoptysis: CT and bronchoscopy even if X-ray is normal.",
     "options": [
      {
       "t": "CT of the chest and bronchoscopy",
       "ok": true,
       "why": "A normal X-ray can hide a central cancer.",
       "ref": "Haemoptysis chapter, non-massive"
      },
      {
       "t": "Reassure: the X-ray is normal",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "This is how lung cancer is missed."
      },
      {
       "t": "Cough syrup for a month",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It delays the diagnosis by a month."
      },
      {
       "t": "TB drugs just in case",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "TB is not proved, and cancer would be missed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Bleeding lung down, good lung up.</b></li><li>No sedatives: his cough is his airway.</li><li>Tranexamic acid 1 g slowly, blood ready, then transfer with airway skills.</li><li>Streaks in a smoker over 40: CT and bronchoscopy, even with a normal X-ray.</li></ul>"
  });

  add({
   "id": "effusion-empyema-ph-7-05-drain-3-litres-cough",
   "chapter": "pleural-effusion-adult",
   "chapterTitle": "Pleural Effusion & Empyema — Adults",
   "title": "The pneumonia that will not leave",
   "teaser": "A 50-year-old man with diabetes from Sarpang has had ten days of ceftriaxone for pneumonia. He still has fever, and the bottom of his right chest is dull. The team wants to change to a third antibiotic. The first needle draws cloudy fluid.",
   "specialty": "Chest medicine",
   "hue": 55,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never Let the Sun Set",
   "diagnosis": "Empyema (infected pleural effusion)",
   "patient": "Man, 50 (64 kg)",
   "setting": "Hospital, Gelephu",
   "vitals": {
    "Temp": "38.9 °C",
    "SpO2": "92%",
    "RR": "28",
    "Glucose": "284 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pus is turning into a thick peel around his lung."
   },
   "objectives": [
    {
     "t": "Sample the fluid",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Read other fluids right",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Fever after <b>10 days</b> of good antibiotics, with a <b>dull right base</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever pattern, sputum smell, teeth, choking, TB contact, weight, drinking, tablets",
       "a": "<b>Fever each evening; bad teeth; choked while drunk 3 weeks ago; lost 5 kg; no TB contact.</b>",
       "k": "key",
       "min": 1,
       "why": "Bad teeth and choking bring mouth germs, so anaerobes are likely.",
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
       "t": "Percussion, breath sounds, voice, trachea, teeth, clubbing",
       "a": "<b>Stony dull to mid-chest on the right; no breath sounds; trachea slightly to the left; rotten teeth.</b>",
       "k": "key",
       "min": 1,
       "why": "Stony dull with the trachea pushed away means fluid, not collapse.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest ultrasound",
       "tier": 1,
       "tat": 10,
       "a": "<b>Large collection with thin walls inside it.</b>",
       "k": "key",
       "why": "It confirms fluid and shows the safe place; walls inside mean infection.",
       "sec": "invest"
      },
      {
       "t": "Fluid: look, smell, pH, glucose, LDH, protein, Gram, culture, Xpert, ADA, cells",
       "tier": 1,
       "tat": 20,
       "a": "<b>Cloudy, foul; pH 7.05; glucose 22; LDH 2,400; Gram positive chains; ADA 38; Xpert negative.</b>",
       "k": "key",
       "why": "pH of 7.2 or below, with bacteria: antibiotics alone will fail.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What now",
     "q": "pH is 7.05 with bacteria. What does he need?",
     "sec": "manage",
     "teach": "Drain if pus, pH ≤ 7.2, or 7.2–7.4 with LDH > 900 + other features. Small drain (≤ 14 F) under ultrasound, flushed regularly.",
     "options": [
      {
       "t": "A chest drain today under ultrasound",
       "ok": true,
       "why": "Infected fluid must come out; drugs cannot enter it well.",
       "ref": "Pleural effusion chapter, manage 3"
      },
      {
       "t": "A third antibiotic only",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The antibiotic is not the problem."
      },
      {
       "t": "Needle taps every week",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It refills and forms walls."
      },
      {
       "t": "Wait for culture",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "pH and Gram stain are enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "Which antibiotics fit him?",
     "sec": "manage",
     "teach": "Ceftriaxone 2 g IV daily + metronidazole 500 mg 8-hourly, or co-amoxiclav 1.2 g 8-hourly; total 3–6 weeks. He lacked anaerobic cover. Not gentamicin (inactive in acid pus).",
     "options": [
      {
       "t": "Ceftriaxone 2 g daily with metronidazole 500 mg 8-hourly, for several weeks",
       "ok": true,
       "why": "Foul fluid and bad teeth mean anaerobes.",
       "ref": "Pleural effusion chapter, manage 3 and drugs"
      },
      {
       "t": "Gentamicin alone",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It does not work in acid pus, and it misses these germs."
      },
      {
       "t": "Five more days, then stop",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Empyema needs about 3–6 weeks."
      },
      {
       "t": "TB drugs for all effusions",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "ADA is 38, with bacteria and few lymphocytes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too fast",
     "q": "The drain gives 1.5 litres in 20 minutes. He starts to cough with chest tightness. What do you do?",
     "sec": "manage",
     "teach": "Clamp: re-expansion oedema risk. Stop at about 1.5 L or with cough, tightness, pain; resume slowly after 1–2 h (STANDARD).",
     "options": [
      {
       "t": "Clamp it now, give oxygen, and restart slowly later",
       "ok": true,
       "why": "The lung swells if it opens too quickly.",
       "ref": "Pleural effusion chapter, manage 1"
      },
      {
       "t": "Leave it open, as empty is best",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "He could develop lung swelling."
      },
      {
       "t": "Suction at high pressure",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Suction increases the danger of lung swelling."
      },
      {
       "t": "Pull out the drain",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "The pus still has to come out."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 5",
     "multi": true,
     "q": "On day 5 he still has fever, and ultrasound shows walled pockets. The drain is working. What next? Select all.",
     "sec": "manage",
     "teach": "Residual collection: tPA + DNase in the drain, or VATS/decortication. Also: glucose control, food, teeth, clot prevention.",
     "options": [
      {
       "t": "Refer for clot-dissolving drugs through the drain, or keyhole surgery",
       "ok": true,
       "why": "Walls stop the pus from draining.",
       "ref": "Pleural effusion chapter, manage 3"
      },
      {
       "t": "Control glucose, feed him well, and treat his teeth",
       "ok": true,
       "why": "High sugar and poor food slow healing; the teeth are the source.",
       "ref": "STANDARD (not in chapter): empyema supportive care"
      },
      {
       "t": "Remove the drain and send home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The pus is still inside his chest."
      },
      {
       "t": "Four more weeks of waiting",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "A thick peel would trap his lung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other fluid",
     "scene": "<p>Next: a <b>24-year-old</b> with 6 weeks of fever has straw-coloured fluid: protein ratio 0.7, <b>95% lymphocytes, ADA 78</b>. Xpert on fluid is negative.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "TB pleurisy: lymphocytic exudate + ADA > 40; Xpert on fluid is insensitive. 2HRZE/4HR, HIV test, contacts, sputum Xpert. No routine steroid.",
     "options": [
      {
       "t": "Treat for TB, test for HIV, send sputum, and screen the household",
       "ok": true,
       "why": "Lymphocytes with a high ADA in a young person are TB here.",
       "ref": "Pleural effusion chapter, manage 4 and differential"
      },
      {
       "t": "Not TB, as Xpert is negative",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Xpert misses most pleural TB."
      },
      {
       "t": "Drain and ceftriaxone",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is not a bacterial empyema."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is an exudate, not heart failure."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pneumonia not better after some days: look for fluid and put a needle in it.</b></li><li>pH 7.2 or below, pus or bacteria: drain the same day.</li><li>Clamp at 1.5 L or at cough and tightness.</li><li>Lymphocytes + ADA over 40 = TB, even with a negative Xpert.</li></ul>"
  });
})();
