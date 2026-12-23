/* Clinical Quest cases, set 437 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: surgery.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "appendix-pregnant-30w-pain-higher-ultrasound",
   "chapter": "appendicitis-adult",
   "chapterTitle": "Acute Appendicitis — Adults",
   "title": "The pain is too high for an appendix",
   "teaser": "A 26-year-old woman, 30 weeks pregnant, from Tsirang has had pain for 20 hours. It began around the navel and moved to the right flank, above the usual place. She vomited after the pain. The plan reads 'UTI, white cells raised in pregnancy, no painkiller until diagnosed'.",
   "specialty": "Surgery / Obstetrics",
   "hue": 25,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Appendix Moves Up",
   "diagnosis": "Acute appendicitis in the third trimester",
   "patient": "Woman, 26, 30 weeks pregnant (62 kg)",
   "setting": "District hospital with surgeon",
   "vitals": {
    "Temp": "38.1 °C",
    "Pulse": "108",
    "BP": "110/68",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Perforation raises fetal loss to about 20–35%."
   },
   "objectives": [
    {
     "t": "Think of it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat mother and baby",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Operate in time",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Pain that <b>moved</b> from the navel to the right flank at <b>30 weeks</b>, then vomiting.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Order of symptoms, urine, bleeding, tightenings, fetal movements, stones",
       "a": "<b>Pain first, then vomiting; no burning urine; no bleeding; baby moving; no tightenings; no past stones.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain before vomiting favours appendicitis; bleeding would suggest abruption.",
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
       "t": "Point of tenderness, guarding, uterus, renal angle, fetal heart",
       "a": "<b>Tender with guarding in the right flank, above the usual point; uterus soft; renal angle not tender; fetal heart 146.</b>",
       "k": "key",
       "min": 1,
       "why": "The uterus pushes the appendix up; a soft uterus and clear renal angle exclude abruption and pyelonephritis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine, FBC, CRP, group and save",
       "tier": 1,
       "tat": 25,
       "a": "<b>Urine: a few pus cells, nitrite negative; WBC 17,800, neutrophils 88%; CRP 84.</b>",
       "k": "key",
       "why": "Mild pyuria is common with an inflamed appendix; CRP helps because white cells rise in pregnancy.",
       "sec": "invest"
      },
      {
       "t": "Graded-compression ultrasound",
       "tier": 1,
       "tat": 30,
       "a": "<b>Non-compressible 11 mm tubular structure in the right flank; ovaries normal; fetus normal.</b>",
       "k": "key",
       "why": "Ultrasound is the first image in pregnancy; MRI follows if unclear.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is the diagnosis?",
     "sec": "populations",
     "teach": "In late pregnancy the appendix is pushed upwards, so pain may be higher. White cells rise normally; mild pyuria is common.",
     "options": [
      {
       "t": "Acute appendicitis, displaced upwards by the uterus",
       "ok": true,
       "why": "Migrating pain, guarding, CRP and the scan agree.",
       "ref": "Appendicitis chapter, pregnancy"
      },
      {
       "t": "Urinary infection",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Nitrite is negative, the renal angle is clear, and a few pus cells are common."
      },
      {
       "t": "Round ligament pain",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "That does not cause fever, guarding or CRP 84."
      },
      {
       "t": "Placental abruption",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "The uterus is soft, and there is no bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pain relief",
     "q": "The plan says no painkiller until diagnosed. Your view?",
     "sec": "manage",
     "teach": "Give analgesia early: paracetamol 1 g and titrated morphine 2.5–5 mg IV with an antiemetic. It does not mask signs. Avoid NSAIDs in the third trimester (STANDARD).",
     "options": [
      {
       "t": "Paracetamol 1 g IV with morphine 2.5–5 mg titrated and an antiemetic",
       "ok": true,
       "why": "Analgesia does not mask signs or delay diagnosis.",
       "ref": "Appendicitis chapter, section A [12]"
      },
      {
       "t": "Wait for the surgeon",
       "ok": false,
       "harm": 20,
       "pit": "delay",
       "why": "This leaves her suffering with no benefit."
      },
      {
       "t": "Diclofenac 75 mg IM",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "NSAIDs in the third trimester can close the baby's ductus."
      },
      {
       "t": "Morphine 50 mg IV",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "This is ten times the upper dose and stops breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Definitive",
     "q": "The family asks to wait until after the birth. What do you advise?",
     "sec": "manage",
     "teach": "Appendicectomy (laparoscopic is safe in all trimesters), ideally within 24 hours of admission. Delay is what harms.",
     "options": [
      {
       "t": "Appendicectomy now; delay is the greater danger to the baby",
       "ok": true,
       "why": "Perforation raises fetal loss to about 20–35%.",
       "ref": "Appendicitis chapter, pregnancy"
      },
      {
       "t": "Antibiotics and wait 10 weeks",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Failure could mean perforation in late pregnancy."
      },
      {
       "t": "Deliver the baby first",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Preterm birth is not needed to treat an appendix."
      },
      {
       "t": "Percutaneous drainage",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "There is no abscess to drain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Theatre",
     "multi": true,
     "q": "What belongs in preparation for theatre? Select all.",
     "sec": "manage",
     "teach": "Nil by mouth, fluids, one pre-operative antibiotic dose (ceftriaxone 2 g + metronidazole 500 mg), left tilt, fetal check before and after, VTE prevention.",
     "options": [
      {
       "t": "Ceftriaxone 2 g and metronidazole 500 mg IV before incision",
       "ok": true,
       "why": "Both are used in pregnancy and cover the bowel bacteria.",
       "ref": "Appendicitis chapter, sections A and B"
      },
      {
       "t": "Left tilt on the table, and fetal heart check before and after",
       "ok": true,
       "why": "The uterus compresses the vena cava when she lies flat.",
       "ref": "STANDARD (not in chapter): surgery in pregnancy"
      },
      {
       "t": "Obstetric team informed; plan if labour starts",
       "ok": true,
       "why": "Surgery and inflammation can trigger contractions.",
       "ref": "STANDARD (not in chapter): surgery in pregnancy"
      },
      {
       "t": "Ciprofloxacin as routine cover",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Fluoroquinolones are avoided in pregnancy."
      },
      {
       "t": "CT scan to be certain first",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Ultrasound is positive, and CT is avoided where possible."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "scene": "<p>A <b>54-year-old</b> man has had 7 days of right-sided pain, a tender <b>mass</b>, and CT showing inflamed tissue with no abscess. He is stable.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Phlegmon without abscess: non-operative IV antibiotics, fluids, analgesia; operate if not improving. Over 40: exclude tumour (CT, then colonoscopy after recovery).",
     "options": [
      {
       "t": "IV antibiotics and close review; colonoscopy after recovery",
       "ok": true,
       "why": "Surgery into a mass is hazardous, and a tumour must be excluded at 54.",
       "ref": "Appendicitis chapter, section C"
      },
      {
       "t": "Emergency surgery tonight",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "A stable phlegmon settles in most patients, and early surgery injures bowel."
      },
      {
       "t": "Antibiotics, and no follow-up",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "A caecal cancer could be missed."
      },
      {
       "t": "Reassure him that it is a strain",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A tender mass after 7 days of pain is not a strain."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pain that moves, then vomiting</b> = appendicitis, even in late pregnancy, when it sits higher.</li><li>Give analgesia early. No NSAIDs in the third trimester.</li><li>Ultrasound first. Operate within 24 h: <b>delay harms the baby</b>.</li><li>Mass without abscess: IV antibiotics first; over 40, exclude cancer.</li></ul>"
  });

  add({
   "id": "piles-52-anaemia-blood-mixed-not-piles",
   "chapter": "haemorrhoids-adult",
   "chapterTitle": "Haemorrhoids & Anal Fissure",
   "title": "Ten years of piles",
   "teaser": "A 52-year-old driver from Phuentsholing has 'had piles for ten years'. For three months the blood has been darker and mixed with his stool, and he has lost 5 kg. He was given ointment four times. His Hb is 8.4 g/dL. Nobody has examined his rectum.",
   "specialty": "Surgery",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not Everything Is Piles",
   "diagnosis": "Rectal cancer hidden behind known haemorrhoids",
   "patient": "Man, 52",
   "setting": "Surgical OPD",
   "vitals": {
    "Pulse": "92",
    "BP": "124/78",
    "Hb": "8.4 g/dL",
    "Weight": "−5 kg in 3 months"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each month of ointment lets a curable cancer grow."
   },
   "objectives": [
    {
     "t": "See the alarm signs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Investigate",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat real anal disease",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Known piles, but now <b>blood mixed with stool</b>, <b>weight loss</b> and <b>anaemia</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Blood pattern, bowel habit, tenesmus, weight, family, pain",
       "a": "<b>Dark blood mixed in; needs to go 5 times, never feels empty; 5 kg lost; brother had bowel cancer at 50; no pain.</b>",
       "k": "key",
       "min": 1,
       "why": "Changed blood, tenesmus and family history point to the rectum, not to piles.",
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
       "t": "Abdomen, nodes, inspection, finger in the rectum, proctoscopy",
       "a": "<b>Small piles; hard irregular ulcer felt 6 cm up on the back wall; blood on the glove; liver normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The finger finds many rectal cancers in seconds; piles do not exclude cancer.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Hb, MCV, ferritin",
       "tier": 1,
       "tat": 30,
       "a": "<b>Hb 8.4; MCV 70; ferritin 6.</b>",
       "k": "key",
       "why": "Iron deficiency in a man over 50 needs a bowel explanation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Alarm",
     "multi": true,
     "q": "Which features say that this is not just piles? Select all.",
     "sec": "ddx",
     "teach": "Alarm: age, weight loss, anaemia, blood mixed with stool, changed bowel habit, family history, mass.",
     "options": [
      {
       "t": "Blood mixed with the stool",
       "ok": true,
       "why": "Piles give bright blood on paper or in the pan.",
       "ref": "Haemorrhoids chapter, differential"
      },
      {
       "t": "Weight loss with iron-deficiency anaemia",
       "ok": true,
       "why": "Neither is explained by small piles.",
       "ref": "Haemorrhoids chapter, differential"
      },
      {
       "t": "Tenesmus and a brother with bowel cancer at 50",
       "ok": true,
       "why": "Both raise the risk of rectal cancer sharply.",
       "ref": "STANDARD (not in chapter): colorectal alarm features"
      },
      {
       "t": "A history of piles for ten years",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "Old piles are common, and do not explain the new symptoms."
      },
      {
       "t": "No anal pain",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Painless bleeding is usual in both piles and cancer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next test",
     "q": "What next?",
     "sec": "invest",
     "teach": "Colonoscopy with biopsy when alarm features are present. A mass on finger examination needs urgent referral.",
     "options": [
      {
       "t": "Urgent colonoscopy with biopsy",
       "ok": true,
       "why": "It gives tissue and checks the rest of the colon.",
       "ref": "Haemorrhoids chapter, tests"
      },
      {
       "t": "Band the piles and review",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Banding hides the real cause."
      },
      {
       "t": "Stool test for occult blood",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "He has visible blood and a mass; the result changes nothing."
      },
      {
       "t": "A fifth tube of ointment",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Four tubes have already delayed the diagnosis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Result",
     "q": "Biopsy shows adenocarcinoma. What comes before surgery is planned?",
     "sec": "ddx",
     "teach": "Staging (STANDARD): MRI pelvis, CT chest, abdomen and pelvis, CEA; multidisciplinary plan; correct the anaemia.",
     "options": [
      {
       "t": "Stage with MRI pelvis and CT, discuss at a cancer meeting, correct iron",
       "ok": true,
       "why": "Stage decides whether treatment before surgery is needed.",
       "ref": "STANDARD (not in chapter): rectal cancer staging"
      },
      {
       "t": "Operate this week without imaging",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Unstaged surgery risks incomplete removal."
      },
      {
       "t": "Palliative care only",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "This may still be curable, so stage it first."
      },
      {
       "t": "Haemorrhoidectomy first",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "This delays cancer care for no benefit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Family",
     "q": "His brother had it at 50. What about his 40-year-old sister?",
     "sec": "ddx",
     "teach": "First-degree relatives: colonoscopy from 40, or 10 years before the youngest case (STANDARD).",
     "options": [
      {
       "t": "Refer her for colonoscopy now",
       "ok": true,
       "why": "Two brothers are affected, one at 50; she is 40.",
       "ref": "STANDARD (not in chapter): family screening"
      },
      {
       "t": "Wait until she has symptoms",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Screening finds curable polyps before symptoms."
      },
      {
       "t": "No risk, as she is a woman",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Women in the family share the risk."
      },
      {
       "t": "Give her fibre and reassurance",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Fibre does not replace screening."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True anal pain",
     "scene": "<p>Next: a <b>30-year-old</b> woman has sharp pain with each hard stool for 3 weeks and a streak of blood. You see a small tear in the <b>posterior midline</b>.</p>",
     "q": "Treatment?",
     "sec": "manage",
     "teach": "Acute fissure: fibre 25–30 g/day, fluids, senna 15 mg at night or lactulose, lignocaine gel, sitz baths. No finger examination during acute pain. Over 6–8 weeks: refer.",
     "options": [
      {
       "t": "Fibre, fluids, laxative, lignocaine gel and sitz baths; review at 6–8 weeks",
       "ok": true,
       "why": "This is acute, midline and typical, with no alarm features.",
       "ref": "Haemorrhoids chapter, management"
      },
      {
       "t": "Force a finger examination now",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It is very painful and unnecessary when the tear is seen."
      },
      {
       "t": "Sphincterotomy tomorrow",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Surgery is for a chronic fissure that has failed treatment."
      },
      {
       "t": "Colonoscopy this week",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "She is young with a visible cause and no alarm signs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Piles never explain weight loss, anaemia or mixed blood.</b></li><li>Put a finger in: many rectal cancers are within reach.</li><li>Alarm features: colonoscopy, not ointment.</li><li>A midline fissure: fibre, laxative, lignocaine. Not midline or not healing: think again.</li></ul>"
  });

  add({
   "id": "hernia-72f-vomiting-groin-unlooked-femoral",
   "chapter": "hernia-adult",
   "chapterTitle": "Inguinal & Other Hernias",
   "title": "Vomiting, and nobody looked at her groin",
   "teaser": "A 72-year-old woman from Trashigang has vomited for 30 hours. She was treated for gastritis at two clinics. Her belly is swollen, and she has passed no wind since yesterday. Only when asked does she mention a small lump in her groin, 'the size of a walnut'.",
   "specialty": "Surgery",
   "hue": 285,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Undress the Groin",
   "diagnosis": "Strangulated femoral hernia with small bowel obstruction",
   "patient": "Woman, 72 (48 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "38.0 °C",
    "Pulse": "122",
    "BP": "94/56",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Trapped bowel dies within hours."
   },
   "objectives": [
    {
     "t": "Find the cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prepare and operate",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid the traps",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Vomiting and distension</b> for 30 hours, treated as gastritis; a small <b>groin lump</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Vomit, wind, stool, pain, lump, drugs, heart disease, last meal",
       "a": "<b>Green then brown vomit; no wind for 24 hours; colic now constant; lump for 2 years, painful since yesterday; amlodipine.</b>",
       "k": "key",
       "min": 1,
       "why": "Colic that becomes constant suggests dying bowel.",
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
       "t": "Groins standing and lying, below and lateral to the pubic tubercle, scars, abdomen, rectum",
       "a": "<b>Tense, tender 3 cm lump below and lateral to the pubic tubercle; no cough impulse; not reducible; dusky skin; no scars; rectum empty.</b>",
       "k": "key",
       "min": 1,
       "why": "Below and lateral is femoral; tense, tender and irreducible means strangulation.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Abdominal X-ray, lactate, electrolytes, creatinine, ECG",
       "tier": 1,
       "tat": 25,
       "a": "<b>Dilated small bowel loops; lactate 4.1; K 3.0; creatinine 1.6; ECG sinus.</b>",
       "k": "key",
       "why": "Obstruction with raised lactate supports ischaemia; low potassium must be corrected.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Strangulation: painful tense irreducible lump, vomiting, distension, red skin, systemic upset. Femoral hernias are commoner in older women and strangulate easily.",
     "options": [
      {
       "t": "Strangulated femoral hernia causing bowel obstruction",
       "ok": true,
       "why": "Position, tension, tenderness and raised lactate fit.",
       "ref": "Hernia chapter, typical patient"
      },
      {
       "t": "A swollen lymph node",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A node does not cause obstruction."
      },
      {
       "t": "Gastritis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Two clinics have made this mistake; distension without wind is obstruction."
      },
      {
       "t": "A saphena varix",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "A varix empties on lying down and is not tense."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Resuscitate",
     "multi": true,
     "q": "What do you start at once? Select all.",
     "sec": "manage",
     "teach": "Nil by mouth, NG tube, IV fluids with potassium, catheter, analgesia, ceftriaxone 2 g + metronidazole.",
     "options": [
      {
       "t": "Nasogastric tube, IV fluids with potassium, urinary catheter",
       "ok": true,
       "why": "She is dry, hypokalaemic and at risk of aspiration.",
       "ref": "Hernia and bowel obstruction chapters"
      },
      {
       "t": "Ceftriaxone 2 g with metronidazole 500 mg IV",
       "ok": true,
       "why": "Bowel is ischaemic, and bacteria cross its wall.",
       "ref": "Hernia chapter, drugs"
      },
      {
       "t": "Titrated opioid analgesia",
       "ok": true,
       "why": "It does not mask the signs.",
       "ref": "Bowel obstruction chapter"
      },
      {
       "t": "A strong laxative",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It would push against a closed loop."
      },
      {
       "t": "Oral contrast and wait 72 hours",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "This is for adhesive obstruction without danger signs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Push it back?",
     "q": "A colleague offers to push the lump back firmly under sedation.",
     "sec": "manage",
     "teach": "Do not reduce a strangulated hernia: dead bowel would return to the abdomen. Emergency repair, with resection if needed.",
     "options": [
      {
       "t": "No: emergency surgery, with bowel resection if needed",
       "ok": true,
       "why": "Reducing dead bowel hides it and causes peritonitis.",
       "ref": "Hernia chapter, management"
      },
      {
       "t": "Yes; it avoids an operation",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Dead bowel would perforate inside."
      },
      {
       "t": "Try ice and wait 12 hours",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The bowel would not survive 12 hours."
      },
      {
       "t": "Needle the lump",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This would puncture the bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No surgeon",
     "q": "Suppose that your hospital has no surgeon tonight. What do you do?",
     "sec": "manage",
     "teach": "Resuscitate and transfer immediately with NG tube open, fluids, antibiotics and escort. Do not wait for daylight.",
     "options": [
      {
       "t": "Transfer now with the NG tube draining, fluids and antibiotics running, and an escort",
       "ok": true,
       "why": "Time to theatre decides whether bowel is saved.",
       "ref": "Bowel obstruction chapter; transfer STANDARD"
      },
      {
       "t": "Transfer in the morning",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Every hour increases dead bowel and death."
      },
      {
       "t": "Clamp the NG tube for the journey",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "She could vomit and aspirate."
      },
      {
       "t": "Wait for the potassium to be normal",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Start correcting it and go; correction continues on the way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clinic hernia",
     "scene": "<p>Next: a well <b>65-year-old</b> man with a painless inguinal hernia that reduces. He has a chronic cough and strains to pass urine.</p>",
     "q": "What do you plan?",
     "sec": "manage",
     "teach": "Elective mesh repair. First treat cough, constipation and prostate symptoms; stop smoking. Teach the strangulation signs. Cefazolin 2 g with mesh.",
     "options": [
      {
       "t": "Treat cough and prostate symptoms, stop smoking, then elective mesh repair; teach danger signs",
       "ok": true,
       "why": "Straining and coughing would break down the repair.",
       "ref": "Hernia chapter, management"
      },
      {
       "t": "Emergency surgery tonight",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It is painless and reducible."
      },
      {
       "t": "A truss for life",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "A truss does not cure it, and can injure the skin."
      },
      {
       "t": "Ignore it; only painful ones matter",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "He needs a plan and the danger signs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Every vomiting patient: look at the groins.</b></li><li>Below and lateral to the pubic tubercle = femoral: high risk of strangulation.</li><li>Never push back a strangulated hernia. Fluids, NG, antibiotics, <b>theatre</b>.</li><li>No surgeon: transfer tonight, with the NG tube open.</li></ul>"
  });

  add({
   "id": "sbo-adhesion-72h-turned-strangulated",
   "chapter": "bowel-obstruction-adult",
   "chapterTitle": "Bowel Obstruction — Adults",
   "title": "The third morning on a drip",
   "teaser": "A 45-year-old woman who had a hysterectomy 6 years ago has colicky pain and vomiting. X-ray shows small bowel obstruction. She has been on 'drip and suck' for 36 hours. Tonight the pain is constant, her abdomen has gone quiet and her pulse is 128. The note says 'continue, review at 72 hours'.",
   "specialty": "Surgery",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Belly Went Quiet",
   "diagnosis": "Adhesive small bowel obstruction that has strangulated",
   "patient": "Woman, 45 (55 kg)",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "128",
    "BP": "98/60",
    "Urine": "18 mL/h"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Strangulated bowel kills within hours if not removed."
   },
   "objectives": [
    {
     "t": "Start correctly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See it change",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Operate in time",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Adhesive obstruction under trial; now <b>constant pain</b>, <b>silent belly</b>, fever and fast pulse.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day 1 pain, vomiting, wind, operations, hernias, drugs; tonight's pain",
       "a": "<b>Day 1: colic, green vomit, no wind; one operation, no hernia. Tonight: steady severe pain, no more colic.</b>",
       "k": "key",
       "min": 1,
       "why": "Previous surgery makes adhesions likely; steady pain suggests ischaemia.",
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
       "t": "Abdomen, hernia sites, bowel sounds, peritonism, hydration",
       "a": "<b>Distended; now silent, with guarding in the left flank; no hernia; dry mouth.</b>",
       "k": "key",
       "min": 1,
       "why": "Silence and guarding are new; examination is only about half sensitive, so any change matters.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, FBC, electrolytes, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Lactate 5.2 (was 1.4); WBC 21,000; K 2.9; creatinine 1.8.</b>",
       "k": "key",
       "why": "Rising lactate and white count point to dying bowel.",
       "sec": "invest"
      },
      {
       "t": "CT abdomen",
       "tier": 2,
       "tat": 30,
       "a": "<b>Closed loop with poor wall enhancement and free fluid; no free air.</b>",
       "k": "key",
       "why": "CT is about 90% accurate for strangulation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 1 was right?",
     "q": "Was 'drip and suck' right on day 1?",
     "sec": "manage",
     "teach": "Adhesive SBO without danger signs: non-operative trial up to 72 h, with NG tube, fluids, potassium and water-soluble contrast. Contrast in the colon within 24 h predicts recovery.",
     "options": [
      {
       "t": "Yes: stable adhesive obstruction with no danger signs",
       "ok": true,
       "why": "A trial of up to 72 hours is standard, if watched closely.",
       "ref": "Bowel obstruction chapter (Bologna)"
      },
      {
       "t": "No: every obstruction needs surgery on day 1",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Many adhesive obstructions settle without surgery."
      },
      {
       "t": "Yes, and nothing can change until 72 hours",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Danger signs end the trial at any hour."
      },
      {
       "t": "No: she should have had a laxative",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Laxatives worsen a mechanical block."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "What do tonight's changes mean?",
     "sec": "presentation",
     "teach": "Strangulation: severe steady pain, tenderness, silent abdomen, fever, tachycardia, oliguria. Examination is only about 48% sensitive.",
     "options": [
      {
       "t": "Strangulation: the trial has failed",
       "ok": true,
       "why": "Five danger signs and lactate 5.2 all agree.",
       "ref": "Bowel obstruction chapter, presentation"
      },
      {
       "t": "Ileus, as the belly is quiet",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Ileus does not cause guarding, fever and lactate 5.2."
      },
      {
       "t": "The pain is constant because the block is opening",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Steady severe pain is a sign of dying bowel."
      },
      {
       "t": "Drug fever; continue",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This ignores a surgical emergency."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next hour",
     "multi": true,
     "q": "What do you do in the next hour? Select all.",
     "sec": "manage",
     "teach": "Surgery now for strangulation, peritonitis or closed loop. Fluids, potassium, ceftriaxone + metronidazole, NG tube, consent.",
     "options": [
      {
       "t": "Theatre now: laparotomy and resection if the bowel is dead",
       "ok": true,
       "why": "A closed loop with poor enhancement will not recover alone.",
       "ref": "Bowel obstruction chapter, decide"
      },
      {
       "t": "Fluids with potassium, and ceftriaxone with metronidazole IV",
       "ok": true,
       "why": "She is septic, dry and hypokalaemic.",
       "ref": "Bowel obstruction chapter, everyone"
      },
      {
       "t": "Keep the NG tube on free drainage",
       "ok": true,
       "why": "It prevents aspiration at induction.",
       "ref": "Bowel obstruction chapter, everyone"
      },
      {
       "t": "Water-soluble contrast and an X-ray at 24 hours",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The trial is over, and this wastes a day."
      },
      {
       "t": "Remove the NG tube to make her comfortable",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "She could aspirate at induction."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Old man, huge belly",
     "scene": "<p>A <b>78-year-old</b> man has a huge belly and no stool for 2 days. X-ray shows a <b>coffee-bean</b> loop from the pelvis. He is stable, not tender, lactate 1.1.</p>",
     "q": "What is the first treatment?",
     "sec": "manage",
     "teach": "Sigmoid volvulus without gangrene: decompress with a sigmoidoscope or rectal tube, then elective resection, because recurrence is almost certain.",
     "options": [
      {
       "t": "Sigmoidoscopic or rectal tube decompression, then planned resection",
       "ok": true,
       "why": "He is stable, and decompression works without gangrene.",
       "ref": "Bowel obstruction chapter (Merck)"
      },
      {
       "t": "Decompress and discharge for good",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Recurrence is almost certain without resection."
      },
      {
       "t": "Emergency subtotal colectomy",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "He has no gangrene, and it is a high-risk operation at 78."
      },
      {
       "t": "Phosphate enema",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It will not untwist the loop, and can perforate it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Caecum",
     "q": "If the X-ray had shown a caecal volvulus instead, what changes?",
     "sec": "manage",
     "teach": "Caecal volvulus is an indication for surgery now.",
     "options": [
      {
       "t": "Surgery now, as endoscopic untwisting is unreliable",
       "ok": true,
       "why": "Caecal volvulus is on the immediate surgery list.",
       "ref": "Bowel obstruction chapter, decide"
      },
      {
       "t": "Same treatment: a rectal tube",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "The caecum is beyond the reach of a tube."
      },
      {
       "t": "Wait 72 hours",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It can become gangrenous quickly."
      },
      {
       "t": "Prokinetic drugs",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Prokinetics against a twist can perforate the bowel."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Adhesive SBO: up to 72 h of NG tube and fluids, <b>only while there are no danger signs</b>.</li><li><b>Colic becoming constant, a silent belly, fever, fast pulse, rising lactate</b> = strangulation: theatre now.</li><li>Sigmoid volvulus: decompress, then resect electively. Caecal: surgery.</li><li>Examination misses half of strangulations, so recheck lactate and scan early.</li></ul>"
  });

  add({
   "id": "perianal-diabetic-black-skin-crackle-fournier",
   "chapter": "perianal-abscess",
   "chapterTitle": "Perianal Abscess & Fistula-in-Ano",
   "title": "Antibiotics for an abscess",
   "teaser": "A 50-year-old monk with untreated diabetes has had a painful swelling beside the anus for 6 days. He has taken two courses of antibiotics. Now he is shivering. The skin toward his scrotum is dusky and feels like bubble wrap. The clinic plans 'one more antibiotic, review Monday'.",
   "specialty": "Surgery / Emergency",
   "hue": 320,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Bubble Wrap Skin",
   "diagnosis": "Fournier gangrene arising from a perianal abscess in diabetes",
   "patient": "Man, 50 (70 kg)",
   "setting": "Emergency department, JDWNRH",
   "vitals": {
    "Temp": "39.2 °C",
    "Pulse": "132",
    "BP": "88/52",
    "Glucose": "430 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The dead tissue spreads by the hour, and mortality rises with it."
   },
   "objectives": [
    {
     "t": "Recognise gangrene",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Resuscitate and debride",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do the simple abscess right",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Perianal abscess treated only with antibiotics; now <b>crackling dusky skin</b> and shock.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Diabetes, HIV, steroids, urine, pain, previous abscesses, weight, cough",
       "a": "<b>Diabetes for 8 years, no treatment; pain now less, 'numb'; passing urine; no cough or weight loss; no steroids.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain that fades to numbness means nerves have died; diabetes feeds the infection.",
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
       "t": "Perineum, scrotum, skin colour, crepitus, extent marked, rectum",
       "a": "<b>4 cm perianal swelling; black patch; crackling to the base of the scrotum; edge marked with a pen.</b>",
       "k": "key",
       "min": 1,
       "why": "Black skin and crepitus are signs of necrotising infection; marking shows spread.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, creatinine, CBC, ketones, blood culture, cross-match",
       "tier": 1,
       "tat": 15,
       "a": "<b>Lactate 5.8; creatinine 2.1; WBC 28,000; ketones 1.0; cultures sent.</b>",
       "k": "key",
       "why": "This is septic shock with organ failure; imaging must not delay surgery.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Look for black skin or crepitus: Fournier gangrene. Pain may fade as nerves die.",
     "options": [
      {
       "t": "Fournier gangrene",
       "ok": true,
       "why": "Crepitus, black skin, shock and fading pain.",
       "ref": "Perianal abscess chapter, examination"
      },
      {
       "t": "A simple perianal abscess",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A simple abscess does not crackle or cause shock."
      },
      {
       "t": "A thrombosed pile",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A pile is a bluish lump without fever or crepitus."
      },
      {
       "t": "A fungal rash",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Fungal rash does not turn black or crackle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "multi": true,
     "q": "What do you do in the first hour? Select all.",
     "sec": "manage",
     "teach": "Resuscitation, broad IV antibiotics and immediate radical debridement. Insulin for glucose.",
     "options": [
      {
       "t": "Immediate radical debridement in theatre",
       "ok": true,
       "why": "Dead tissue cannot be reached by antibiotics.",
       "ref": "Perianal abscess chapter, section 3"
      },
      {
       "t": "Broad IV antibiotics now: piperacillin–tazobactam 4.5 g plus clindamycin",
       "ok": true,
       "why": "This covers mixed bacteria, and clindamycin cuts toxin.",
       "ref": "Perianal abscess chapter; drugs STANDARD"
      },
      {
       "t": "Fluids, vasopressor if needed, and insulin",
       "ok": true,
       "why": "He is in septic shock with glucose 430.",
       "ref": "Perianal abscess chapter, section 3; insulin STANDARD"
      },
      {
       "t": "MRI to define the extent first",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Imaging must not delay surgery when crepitus is present."
      },
      {
       "t": "A small drain under local anaesthetic",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "This leaves dead tissue behind."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After theatre",
     "q": "The next morning he is better. What now?",
     "sec": "manage",
     "teach": "Planned second look within 24–48 hours, repeated debridement (STANDARD); diversion or suprapubic catheter if needed; tight glucose control; nutrition.",
     "options": [
      {
       "t": "Return to theatre within 24–48 hours for a second look",
       "ok": true,
       "why": "Dead tissue left behind restarts the infection.",
       "ref": "STANDARD (not in chapter): necrotising infection"
      },
      {
       "t": "Close the wound now",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Closing over infection traps it."
      },
      {
       "t": "Stop antibiotics, as the tissue is out",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Infection may remain at the edges."
      },
      {
       "t": "Discharge with dressings",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He needs intensive care and repeat surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What should have happened",
     "q": "On day 1 he had only a 2 cm tender fluctuant swelling. What was right then?",
     "sec": "manage",
     "teach": "Drain promptly, close to the anal verge. Add antibiotics in diabetes, cellulitis, systemic infection or immune suppression: co-amoxiclav, or ciprofloxacin with metronidazole. Check glucose. Review in 48 h.",
     "options": [
      {
       "t": "Incision and drainage near the anal verge, antibiotics because of diabetes, glucose control, review at 48 hours",
       "ok": true,
       "why": "Pus needs a knife; diabetes adds antibiotics.",
       "ref": "Perianal abscess chapter, section 1"
      },
      {
       "t": "Antibiotics alone",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "This is what allowed it to spread."
      },
      {
       "t": "Drain, but far from the anus",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "A distant cut makes a later fistula longer."
      },
      {
       "t": "Hot baths until it bursts",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Waiting in diabetes is dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Discharge that never stops",
     "scene": "<p>Six months later another patient, a <b>33-year-old</b> with a cough and weight loss, has three openings that discharge near the anus after two drainages.</p>",
     "q": "What must be excluded?",
     "sec": "invest",
     "teach": "Recurrent or multiple fistulas: tissue histology and Xpert/culture for TB; Crohn's disease; HIV test.",
     "options": [
      {
       "t": "Tuberculosis, Crohn's disease and HIV: tissue for histology and Xpert, chest X-ray",
       "ok": true,
       "why": "Multiple openings with cough and weight loss suggest TB.",
       "ref": "Perianal abscess chapter, tests"
      },
      {
       "t": "Nothing; drain it a third time",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The cause would be missed again."
      },
      {
       "t": "Cut open every track today",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This risks incontinence before the cause is known."
      },
      {
       "t": "Long-term ciprofloxacin",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It can mask TB and select resistance."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Black or crackling skin near the anus = Fournier gangrene.</b> Theatre now, not Monday.</li><li>Fluids, broad IV antibiotics, insulin and radical debridement; look again within 24–48 h.</li><li>A simple abscess needs <b>drainage</b>; add antibiotics in diabetes.</li><li>Recurrent or multiple fistulas: TB, Crohn's, HIV.</li></ul>"
  });
})();
