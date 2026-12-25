/* Clinical Quest cases, set 539 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "two-years-one-fingertip-28f",
   "chapter": "abdominal-wall-pain",
   "chapterTitle": "Chronic abdominal wall pain (including ACNES)",
   "title": "Two years, one fingertip",
   "teaser": "Four ultrasounds, two CTs, two gastroscopies, an appendix taken out although it was healthy. The file weighs a kilo. The pain is as big as a fingertip. Nobody has yet asked her to lift her head from the couch while you press.",
   "specialty": "Surgery / Gastroenterology",
   "hue": 26,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Fingertip of Pain",
   "diagnosis": "Trapped abdominal wall nerve (ACNES)",
   "patient": "Woman, 28 years, 54 kg",
   "setting": "Regional hospital outpatient clinic",
   "vitals": {
    "BP": "112/70",
    "Pulse": "72",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One test costs three seconds. If nobody does it, her gall bladder will be next. But whoever does it badly may take a hernia for a nerve."
   },
   "objectives": [
    {
     "t": "Separate the wall from what lies behind it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove and treat in one step",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "End the search, without missing red flags",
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
   "intro": "<p>For two years <b>a stabbing pain at one point right of the navel, worse on turning, laughing and getting up</b>. <b>No link with food, stool or period.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "One finger or whole hand?; movement, lying on it, coughing, tight trousers; meals, stool, wind, period, urine; began after what: operation, pregnancy, coughing, lifting; shingles there?; back pain; weight, fever, blood, night; operations; pregnancy; what does she fear; mood; painkillers",
       "a": "<b>One fingertip; began after a hard cough; she can't lie on that side; weight steady; ate, slept normally before; afraid of cancer.</b>",
       "k": "key",
       "min": 1,
       "why": "Whoever can cover the pain with one fingertip points to the wall.",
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
       "t": "Look, standing and coughing: lump?; press the point; then CARNETT: arms crossed, lift the head (or both legs) while the finger stays; stroke with cotton, a cold swab, pinch the skin; spine; belly as a whole; groins",
       "a": "<b>Point at the outer edge of the straight muscle; with tense belly MUCH worse; skin over it numb to cold, but pinching hurts; no lump.</b>",
       "k": "key",
       "min": 1,
       "why": "Tense muscles protect the organs. If it hurts more, it's in the wall itself.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test, urine, blood count, CRP",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Short check for red flags, then stop.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the wall, if a lump, scar or coughing impulse",
       "tier": 2,
       "tat": 10,
       "a": "<b>No hernia, no blood.</b>",
       "k": "key",
       "why": "In a tensed state, exactly at the point.",
       "sec": "invest"
      },
      {
       "t": "The proof: numbing injection exactly there",
       "tier": 1,
       "tat": 10,
       "a": "<b>Pain from 7 to 0 within ten minutes.</b>",
       "k": "key",
       "why": "Test and treatment in one syringe. At least by half counts.",
       "sec": "manage"
      },
      {
       "t": "CT number three, laparoscopy",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not ordered.</b>",
       "k": "key",
       "why": "Wall pain + no red flags: the search is over.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three seconds",
     "q": "You press on the point, she lifts her head, and it hurts much more. What does it say?",
     "sec": "glance",
     "teach": "CARNETT +: pain stays or grows with a tense belly = WALL (nerve, muscle, hernia, blood). − (better) = organ inside. ACNES: skin nerve pinched at the edge of the rectus. Wrong + in: peritonitis, great fear. Commonest overlooked chronic belly pain.",
     "options": [
      {
       "t": "The pain is in the abdominal wall, not in an organ. Probably a small skin nerve is trapped at the edge of the muscle",
       "ok": true,
       "why": "Three seconds against a kilo of paper.",
       "ref": "Abdominal wall pain chapter, glance, presentation and pearls; mechanism STANDARD"
      },
      {
       "t": "Appendicitis coming back",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It was taken out, and was healthy."
      },
      {
       "t": "It's imagined",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It has a place, a test and a nerve."
      },
      {
       "t": "The gallbladder",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It'd be shielded by the tense muscles."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One syringe",
     "q": "How do you prove and treat it today?",
     "sec": "manage",
     "teach": "Clean, thin needle at the point of most pain, through the fascia (ultrasound helps), aspirate, lidocaine 1% 5–10 mL (= 50–100 mg; max 3 mg/kg = 160 mg) ± methylprednisolone 40 mg. Pain after 10–15 min: ≥ 50% less = proof. Repeat up to 3–4 ×. Fainting: lying down.",
     "options": [
      {
       "t": "Lidocaine 1%, 5 to 10 mL, exactly at the point, and measure the pain again after a quarter of an hour",
       "ok": true,
       "why": "She presses it herself, laughs, and presses again.",
       "ref": "Abdominal wall pain chapter, glance, manage, drugs and pearls; dose STANDARD"
      },
      {
       "t": "Lidocaine 2%, 50 mL",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "1,000 mg: fits, then the heart stops."
      },
      {
       "t": "Morphine tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They hide, and bring the next problem."
      },
      {
       "t": "Laparoscopy to have a look",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Inside there's nothing, as four times before."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It comes back",
     "q": "After three weeks it's back, half as strong. What now?",
     "sec": "manage",
     "teach": "Repeat injection (each round lasts longer; a good third or more stay well). Between: gel/lidocaine plaster, amitriptyline 10 mg/gabapentin, activity, no tight belt. After 3–4 fail: nerve cut (neurectomy, open, ~2/3 well). NOT: opioid, mesh, organ out.",
     "options": [
      {
       "t": "Inject again, up to three or four times. If it always returns: a small operation that cuts the nerve",
       "ok": true,
       "why": "The second injection lasts four months.",
       "ref": "Abdominal wall pain chapter, glance, manage and populations; success rates STANDARD"
      },
      {
       "t": "Then it wasn't the nerve",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It returned at the same point: precisely the nerve."
      },
      {
       "t": "Now take out the gallbladder",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would be the next healthy organ."
      },
      {
       "t": "She must live with it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Another two or three syringes, and mostly she needn't."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other lump",
     "q": "Man, 61, also a pain at one point, Carnett positive. But there's a hard lump there, he vomits, and there's been no wind since yesterday. What do you do?",
     "sec": "ddx",
     "teach": "INCARCERATED HERNIA (Spigelian/scar): Carnett + too! Surgeon now, nil by mouth, drip, no pushing back if red/fever. Lump + blood thinner + sudden: bleeding in the wall. Blisters: shingles. Weight, fever, night: search as usual.",
     "options": [
      {
       "t": "Surgeon at once: a trapped hernia is also in the wall, and bowel is dying in it",
       "ok": true,
       "why": "Carnett says 'wall'. He doesn't say 'harmless'.",
       "ref": "Abdominal wall pain chapter, ddx, scenarios and pearls (red flags); emergency care STANDARD"
      },
      {
       "t": "Lidocaine, as with her",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "One doesn't numb a dying bowel."
      },
      {
       "t": "Laxative because of no wind",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It'd tear at the trapped loop."
      },
      {
       "t": "Ultrasound in two weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In six hours the loop is dead."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "End the search",
     "multi": true,
     "q": "What do you say and write, so that it's over? Select all.",
     "sec": "pearls",
     "teach": "Show her the test: 'You see it yourself.' Apologise for two years. Letter: 'ACNES, Carnett +, injection +; no more scans without NEW signs.' Come: weight, fever, blood, vomiting, lump, night. Mood, work. Stop omeprazole, mebeverine.",
     "options": [
      {
       "t": "'Your organs are healthy. A small nerve hurts, and we can switch it off.' And let her feel the test herself",
       "ok": true,
       "why": "Fear needs a picture. This one she can press.",
       "ref": "Abdominal wall pain chapter, manage (reassure); wording STANDARD"
      },
      {
       "t": "Write in the letter: diagnosis proven, no further scans without new signs",
       "ok": true,
       "why": "It protects her from the next CT.",
       "ref": "Abdominal wall pain chapter, glance and pearls (over-investigation); letter STANDARD"
      },
      {
       "t": "Come with loss of weight, fever, blood, vomiting or a lump",
       "ok": true,
       "why": "Even with a nerve pain one can get ill.",
       "ref": "Abdominal wall pain chapter, scenarios and pearls"
      },
      {
       "t": "Go on with omeprazole, just in case",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It does nothing for a nerve."
      },
      {
       "t": "A CT every six months",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Radiation for a fingertip."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Belly pain at one fingertip for a long time: Carnett test. Worse with a tense belly = wall.</b></li><li>Lidocaine at the point: proof and treatment.</li><li>Lump, vomiting, no wind: trapped hernia, surgeon.</li><li>End the search, but keep the red flags.</li></ul>"
  });

  add({
   "id": "good-in-the-morning-58m",
   "chapter": "steroid-induced-hyperglycaemia",
   "chapterTitle": "Steroid-induced hyperglycaemia",
   "title": "Good in the morning",
   "teaser": "'Sugar 104, perfect,' says the nurse every morning at six. In the evening he drinks four litres and sees blurred. No one measures in the evening. Prednisolone was given to him at eight, and it does its work exactly when everyone else has gone home.",
   "specialty": "Diabetes / Chest medicine",
   "hue": 46,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measure at Five",
   "diagnosis": "High blood sugar from morning prednisolone",
   "patient": "Man, 58 years, 60 kg",
   "setting": "Regional hospital medical ward",
   "vitals": {
    "BP": "136/84",
    "Pulse": "88",
    "Temp": "36.8 °C",
    "SpO2": "92%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Whoever only measures in the morning sees nothing. Whoever sees it in the evening and gives long insulin at night finds him unconscious at four."
   },
   "objectives": [
    {
     "t": "Measure when the steroid is working",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the insulin at the same time as the steroid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take it back when the steroid goes",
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
   "intro": "<p><b>COPD attack, prednisolone 40 mg every morning since four days.</b> <b>Thirsty, passes much urine, tired towards evening.</b> Fasting sugar <b>good every morning</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Thirst, urine, vision, weight; diabetes known? mother/brother, sugar in pregnancy; steroid: which, how much, WHEN, how long, earlier courses; vomiting, belly pain, drowsy; infection; eats what, when; kidney; other drugs; can he measure/inject; how much doma",
       "a": "<b>No known diabetes, sister has it; third course this year; since day two very thirsty from the afternoon; no vomiting.</b>",
       "k": "key",
       "min": 1,
       "why": "From the afternoon: the clock of the steroid.",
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
       "t": "Fluid: tongue, pressure standing; breath (acetone), breathing deep?; awake; lungs; feet; weight; mouth (thrush)",
       "a": "<b>Dry, awake, no acetone, wheezing less; white patches on the palate.</b>",
       "k": "key",
       "min": 1,
       "why": "Drowsy + very dry + sugar over 600: another emergency.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sugar before lunch, before dinner, at bedtime, 3 o'clock",
       "tier": 1,
       "tat": 3,
       "a": "<b>198; 342; 286; 118. Fasting 104.</b>",
       "k": "key",
       "why": "A mountain in the evening, a valley in the morning.",
       "sec": "invest"
      },
      {
       "t": "Ketones, blood gas",
       "tier": 1,
       "tat": 5,
       "a": "<b>0.4; normal.</b>",
       "k": "key",
       "why": "Over 250 mg/dL and unwell: always look for ketones.",
       "sec": "invest"
      },
      {
       "t": "HbA1c",
       "tier": 1,
       "tat": 10,
       "a": "<b>6.2%.</b>",
       "k": "key",
       "why": "Prediabetes before the steroid. From 6.5%: diabetes already existed.",
       "sec": "invest"
      },
      {
       "t": "Sodium, potassium, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>136; 3.6; 1.0.</b>",
       "k": "key",
       "why": "Steroid, salbutamol AND insulin: all lower potassium.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to measure",
     "q": "Fasting sugar was 'perfect' for four days. What was wrong?",
     "sec": "pearls",
     "teach": "Prednisolone at 8: sugar peaks 14–20 h, falls at night. Measure before LUNCH/DINNER once daily with everyone on a moderate dose; > 216 mg/dL (12 mmol/L) twice: 4 × daily + treat. Goal 108–180 (up to 216).",
     "options": [
      {
       "t": "Measured at the wrong time: after morning prednisolone sugar rises in the afternoon and evening",
       "ok": true,
       "why": "At six in the morning the steroid is asleep.",
       "ref": "Steroid hyperglycaemia chapter, glance, presentation and pearls; conversion to mg/dL and peak times STANDARD"
      },
      {
       "t": "The meter is broken",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It has told the truth, only at the wrong hour."
      },
      {
       "t": "Nothing, 104 is normal",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He's drinking four litres."
      },
      {
       "t": "He secretly eats sweets",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Perhaps a biscuit. It doesn't make 342."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which insulin, when",
     "q": "342 before dinner, twice. 60 kg, prednisolone 40 mg. What do you order?",
     "sec": "manage",
     "teach": "NPH with the prednisolone, MORNING. Start 10 units (safe), or 0.1 units/kg per 10 mg: 0.1 × 60 × 4 = 24, max 0.4/kg = 24; lean/first time: begin low 10(–12). +10–20% daily by the pre-dinner value. Alternative: gliclazide 40 mg in the morning → max 240.",
     "options": [
      {
       "t": "NPH insulin 10 units in the MORNING together with prednisolone, and up by 10 to 20% daily",
       "ok": true,
       "why": "Both work for the same hours, and both sleep at night.",
       "ref": "Steroid hyperglycaemia chapter, glance, manage, scenarios and pearls"
      },
      {
       "t": "NPH 24 units at bedtime",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "At four in the morning he'd be unconscious."
      },
      {
       "t": "Insulin 100 units",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A tenfold slip: 'U' read as a zero."
      },
      {
       "t": "Stop prednisolone at once because of sugar",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "His lungs need it for this day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "This evening",
     "q": "And tonight? 342, awake, ketones 0.4, dry.",
     "sec": "invest",
     "teach": "Drink water/ORS without sugar or saline 1 L over 4–6 h; soluble insulin 4(–6) units s.c. ONCE with the meal (0.1 u/kg), measure after 2–4 h, NOT repeat every hour (stacking). Over 600/drowsy/ketones > 3: emergency protocol.",
     "options": [
      {
       "t": "Fluid, 4 to 6 units of soluble insulin with dinner, measure again after two to four hours, and at three at night",
       "ok": true,
       "why": "Calm: he's thirsty, not in a coma.",
       "ref": "Steroid hyperglycaemia chapter, ddx, invest and drugs (correction per protocol); amounts STANDARD"
      },
      {
       "t": "Soluble insulin 6 units every hour until normal",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The doses pile up, and all work at midnight."
      },
      {
       "t": "Nothing, by morning it'll be good",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It will, and tomorrow evening it'll be 400."
      },
      {
       "t": "No dinner for him",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Hunger at night plus insulin is a trap."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tail",
     "q": "The attack dragged on, so the course ran longer than the usual 5 days. On the sixth day of insulin prednisolone is reduced from 40 to 10 mg. NPH now stands at 18 units. What happens to it?",
     "sec": "scenarios",
     "teach": "IN PARALLEL: prednisolone −75% → NPH down by about as much: 18 → ~4–6, or stop if he's under 140 before dinner. A 5-day course: insulin ends WITH the last tablet. Write both in ONE line on the chart. Gliclazide: same.",
     "options": [
      {
       "t": "It goes down with the steroid, on the same day: to about 4 to 6 units, or off",
       "ok": true,
       "why": "Whoever forgets this line makes low sugar out of high.",
       "ref": "Steroid hyperglycaemia chapter, glance, manage, scenarios and pearls; reduction arithmetic STANDARD"
      },
      {
       "t": "It stays, the values are good at last",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tomorrow evening he'd have 38."
      },
      {
       "t": "Up, as he's now eating better",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The brake on his insulin is just being released."
      },
      {
       "t": "He decides it himself by feeling",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "One can't feel sugar reliably."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For next time",
     "multi": true,
     "q": "It was his third course this year. What do you arrange? Select all.",
     "sec": "pearls",
     "teach": "HbA1c after 3 months (prediabetes 6.2%): yearly. Note 'sugar rises on prednisolone': next time measure before dinner from day 1. COPD: ≥ 2 courses/year: LAMA + LABA (± ICS by eosinophils), stop smoking, technique, vaccines; steroid only 5 days. Thrush: nystatin, rinse. Bones, eyes.",
     "options": [
      {
       "t": "HbA1c again in three months, and then yearly",
       "ok": true,
       "why": "The steroid has only shown what was waiting.",
       "ref": "Steroid hyperglycaemia chapter, invest; recheck interval STANDARD"
      },
      {
       "t": "Red note: 'With prednisolone measure sugar before dinner from the first day'",
       "ok": true,
       "why": "A line that saves him four thirsty days.",
       "ref": "Steroid hyperglycaemia chapter, presentation and populations; alert STANDARD"
      },
      {
       "t": "Better treatment of COPD, so that the fourth course isn't needed",
       "ok": true,
       "why": "The best insulin is no prednisolone.",
       "ref": "Steroid hyperglycaemia chapter, manage; COPD prevention STANDARD"
      },
      {
       "t": "Never a steroid again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In the next attack it may save him."
      },
      {
       "t": "Insulin for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It was the drug, not yet the disease."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>On morning prednisolone: measure sugar before lunch or dinner, not fasting.</b></li><li>Over 12 mmol/L (216 mg/dL) twice: morning NPH 10 units or morning gliclazide.</li><li>Never evening long insulin for a morning steroid.</li><li>If the steroid goes down, insulin goes down the same day.</li></ul>"
  });

  add({
   "id": "the-lump-that-steals-the-beat-72f",
   "chapter": "subclinical-hyperthyroidism",
   "chapterTitle": "Subclinical hyperthyroidism",
   "title": "Normal, normal, and almost zero",
   "teaser": "T4 normal, T3 normal, TSH 0.03. 'Two of three are normal,' says the slip. Her heart has been stumbling since Tuesday, and last year her wrist broke from a harmless fall. The third number speaks more softly than the others. It's right.",
   "specialty": "Hormones",
   "hue": 310,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quiet Third Number",
   "diagnosis": "Subclinical hyperthyroidism from a nodular goitre, with atrial fibrillation",
   "patient": "Woman, 72 years, 46 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "142/76",
    "Pulse": "112 irregular",
    "Temp": "36.8 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "'Subclinical' sounds like 'unimportant'. At 72 with TSH under 0.1 it means stroke and broken hip. At 40 with 0.3 it really is mostly nothing."
   },
   "objectives": [
    {
     "t": "Weigh one number by age and size",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the source, including the tablet box",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the heart without waiting for the thyroid",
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
   "intro": "<p><b>Lump on the neck for thirty years.</b> Now <b>irregular heartbeat, minus three kilos, sleeps badly</b>. <b>Broken wrist last year.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Heartbeat since when; breath, chest; weight, heat, tremor, sleep, stool; fractures, bones; LEVOTHYROXINE or weight-loss pills, amiodarone, biotin, lithium; contrast/iodine lately; lump: grows, swallowing, voice; family; stroke, bleeding; pregnancy (younger women)",
       "a": "<b>Since Tuesday; no thyroid tablets; no iodine; no biotin; swallows well; no bleeding.</b>",
       "k": "key",
       "min": 1,
       "why": "Overdosed levothyroxine is the most common reason of all. She has none.",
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
       "t": "Pulse and heart for one minute; tremor, warm hands, eyes; neck: lumps, moves with swallowing, arms up (face red?); lungs, legs; height, back",
       "a": "<b>Irregular 112; several lumps, soft, movable; fine tremor; eyes normal; 4 cm shorter than she used to be.</b>",
       "k": "key",
       "min": 1,
       "why": "Shorter by 4 cm: perhaps vertebrae too have broken.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TSH, FT4, FT3; again after 6–12 weeks, here EARLIER because of the heart",
       "tier": 1,
       "tat": 10,
       "a": "<b>0.03; both high-normal. After 2 weeks: 0.02.</b>",
       "k": "key",
       "why": "Under 0.1 = grade 2. 0.1–0.39 = grade 1. Once isn't enough.",
       "sec": "invest"
      },
      {
       "t": "ECG, heart ultrasound",
       "tier": 1,
       "tat": 10,
       "a": "<b>Atrial fibrillation 112; atrium slightly large.</b>",
       "k": "key",
       "why": "The most common price of the quiet number.",
       "sec": "invest"
      },
      {
       "t": "TRAb; scan of the thyroid",
       "tier": 2,
       "tat": 40,
       "a": "<b>Negative; two hot lumps, the rest asleep.</b>",
       "k": "key",
       "why": "The lumps work without a boss. Not Graves' disease.",
       "sec": "invest"
      },
      {
       "t": "Bone density, vitamin D, calcium",
       "tier": 2,
       "tat": 20,
       "a": "<b>T −3.1; 14; normal.</b>",
       "k": "key",
       "why": "Too much hormone eats bone.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the neck",
       "tier": 2,
       "tat": 15,
       "a": "<b>No suspicious lump.</b>",
       "k": "key",
       "why": "Hot lumps are seldom cancer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whom to treat",
     "q": "TSH 0.03, T4 and T3 normal. To treat, or watch?",
     "sec": "glance",
     "teach": "GRADE 2 (< 0.1) + ≥ 65, or heart, bones, complaints: TREAT. Grade 1 (0.1–0.39) + ≥ 65: consider. Young, grade 1: every 6–12 months. First exclude: levothyroxine, severe illness, biotin, steroid, pregnancy (1st trimester: normal!), pituitary (T4 low).",
     "options": [
      {
       "t": "Treat: under 0.1 at 72, with atrial fibrillation and a broken bone",
       "ok": true,
       "why": "'Subclinical' describes the paper, not the patient.",
       "ref": "Subclinical hyperthyroidism chapter, glance, manage and scenarios"
      },
      {
       "t": "Watch, T4 is normal",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Her heart hasn't read the normal range."
      },
      {
       "t": "Test again in a year",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Until then a stroke or a hip."
      },
      {
       "t": "Levothyroxine, since TSH is low",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It's the wrong way round, and dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The heart today",
     "q": "112, irregular, 46 kg, creatinine 0.7. What does the heart need today?",
     "sec": "drugs",
     "teach": "Rate: bisoprolol 2.5 mg or propranolol 10–20 mg × 3 (no asthma). CHA₂DS₂-VASc: 65–74 = 1, (woman = 1), pressure treated? Thyroid AF: blood thinner: apixaban 5 mg × 2 (reduce only if TWO of: ≥ 80 y, ≤ 60 kg, creatinine ≥ 1.5: she has ONE). Cardioversion only after 3–4 months normal.",
     "options": [
      {
       "t": "A beta-blocker against the speed, and a blood thinner after weighing up the bleeding risk: apixaban 5 mg twice daily",
       "ok": true,
       "why": "Light, yes, but only one of three reasons to reduce it.",
       "ref": "Subclinical hyperthyroidism chapter, glance (AF) and drugs (propranolol); anticoagulation STANDARD"
      },
      {
       "t": "Apixaban 2.5 mg because she's so light",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Half the dose protects only half."
      },
      {
       "t": "Amiodarone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It's full of iodine, and she has hot lumps."
      },
      {
       "t": "Shock at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With a clot in the atrium it would cause a stroke."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The source",
     "q": "Two hot lumps. How is it treated for good?",
     "sec": "scenarios",
     "teach": "RADIOIODINE (abroad/India): once, best at her age. Or carbimazole 5–10 mg for life (lumps don't heal by themselves; warn: fever + sore throat = blood count). Operation: large, pressing, suspicion of cancer. No iodine contrast without protection.",
     "options": [
      {
       "t": "Radioiodine if obtainable, otherwise a low dose of carbimazole, 5 to 10 mg, long-term",
       "ok": true,
       "why": "The lumps never tire by themselves.",
       "ref": "Subclinical hyperthyroidism chapter, manage and scenarios; dose STANDARD"
      },
      {
       "t": "Carbimazole 60 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For a quiet number far too loud: she'd become underactive."
      },
      {
       "t": "Iodine drops",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would be petrol on two hot lumps."
      },
      {
       "t": "Propranolol alone for ever",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It slows the pulse, not the bone loss."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three others",
     "q": "Three slips with a low TSH lie on your desk. Who needs you today?",
     "sec": "scenarios",
     "teach": "A: levothyroxine 150 µg, TSH 0.02: dose DOWN (100–125), check in 6–8 weeks; except wanted after cancer. B: 9 weeks pregnant, 0.08, T4 normal: hCG: normal, NO tablet; repeat in 2nd trimester. C: 40 y, 0.3: 6–12 months.",
     "options": [
      {
       "t": "The man on levothyroxine 150 µg with TSH 0.02: reduce his dose",
       "ok": true,
       "why": "He has the most common cause of all: us.",
       "ref": "Subclinical hyperthyroidism chapter, glance, scenarios and pearls; new dose STANDARD"
      },
      {
       "t": "The woman 9 weeks pregnant with TSH 0.08: carbimazole today",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It's the pregnancy hormone. The tablet could harm the child."
      },
      {
       "t": "The 40-year-old with 0.3: radioiodine",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It mostly normalises by itself."
      },
      {
       "t": "None, all are 'subclinical'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That word has already cost one a wrist."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bones and later",
     "multi": true,
     "q": "What else belongs to her treatment? Select all.",
     "sec": "glance",
     "teach": "Fracture + T −3.1: vitamin D first, then alendronate 70 mg/week. TSH, FT4 after 4–6 weeks, then 3–6 monthly: may take months to wake up; after radioiodine: underactive possible for life. Falls. WHITE CELLS: fever, throat. FAST: speech, arm, face: at once.",
     "options": [
      {
       "t": "Treat osteoporosis: vitamin D and calcium, then alendronate",
       "ok": true,
       "why": "The wrist was the first letter, the hip would be the second.",
       "ref": "Subclinical hyperthyroidism chapter, glance (bone) and invest; treatment STANDARD"
      },
      {
       "t": "Check thyroid values after four to six weeks, and for years after radioiodine",
       "ok": true,
       "why": "Too much easily turns into too little.",
       "ref": "Subclinical hyperthyroidism chapter, manage; schedule STANDARD"
      },
      {
       "t": "Fever or sore throat on carbimazole: stop it and have the blood count checked the same day",
       "ok": true,
       "why": "Rarely it takes away all the white cells.",
       "ref": "Subclinical hyperthyroidism chapter, drugs (carbimazole); warning STANDARD"
      },
      {
       "t": "No beta-blocker any more as soon as she feels well",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "First the rhythm and TSH must say yes."
      },
      {
       "t": "Seaweed and iodine tonic for the thyroid",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Exactly the wrong food for hot lumps."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>TSH under 0.1 at 65 or more, or with heart or bone trouble: treat, although T4 is normal.</b></li><li>First look: levothyroxine, iodine, pregnancy, severe illness. Repeat.</li><li>Atrial fibrillation: slow down, thin the blood. No amiodarone.</li><li>Early pregnancy: low TSH is normal.</li></ul>"
  });

  add({
   "id": "one-tablet-for-the-toothache-36f",
   "chapter": "nasal-polyps",
   "chapterTitle": "Nasal polyps (chronic rhinosinusitis with nasal polyps)",
   "title": "One tablet for the toothache",
   "teaser": "She hasn't smelled anything for five years. Not the smoke, not her child. Yesterday she took ibuprofen for a tooth, and forty minutes later she was fighting for air. Nose, asthma, tablet: three doctors treated three things. It's one.",
   "specialty": "Ear, nose and throat / Chest medicine",
   "hue": 176,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three Make One",
   "diagnosis": "Nasal polyps with asthma and painkiller sensitivity (N-ERD)",
   "patient": "Woman, 36 years, 57 kg",
   "setting": "National referral hospital",
   "vitals": {
    "RR": "22",
    "SpO2": "95%",
    "Pulse": "96",
    "BP": "124/78"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next well-meant tablet could kill her. And four steroid courses a year eat her bones while the nose stays blocked."
   },
   "objectives": [
    {
     "t": "Join nose, lungs and tablet",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know which painkillers are allowed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Free the nose without steroid for ever",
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
   "intro": "<p><b>Blocked nose and no smell for years, asthma since thirty.</b> <b>Severe asthma attack yesterday after ibuprofen</b>, today better. <b>Fourth prednisolone course this year.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Smell, blocked: BOTH sides?; blood, pain, one side only (= tumour?); asthma: since when, nights, attacks; which painkillers earlier, what happened, after how long; wine, doma; operations; steroid: how many; family; dust, smoke; sprays: how does she use them?; sinusitis; eyes, headache; numb feet (vasculitis)",
       "a": "<b>Both sides; twice before 'worse after a cold tablet'; four steroid courses; sprays straight up with head back.</b>",
       "k": "key",
       "min": 1,
       "why": "With her head back the spray runs into the throat, not to the polyps.",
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
       "t": "Lungs; speech; nose with light: both sides; pale grey grapes, insensitive; touch: hurts/bleeds?; septum; eyes (bulging, double vision), teeth, ears; coffee test for smell",
       "a": "<b>Slight wheeze; pale smooth grapes on both sides, painless; smells no coffee; eyes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Pale, painless, both sides: polyps. One side, blood-stained: ENT within days.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Peak flow/lung function before and after salbutamol",
       "tier": 1,
       "tat": 10,
       "a": "<b>58% → 74%.</b>",
       "k": "key",
       "why": "The asthma has never been well controlled.",
       "sec": "invest"
      },
      {
       "t": "Eosinophils, IgE; ANCA if nerves, kidney or lungs join in",
       "tier": 1,
       "tat": 10,
       "a": "<b>9%; 180; not needed.</b>",
       "k": "key",
       "why": "Eosinophilic, as usual with this trio.",
       "sec": "invest"
      },
      {
       "t": "Endoscopy of the nose",
       "tier": 2,
       "tat": 15,
       "a": "<b>Polyps on both sides, large.</b>",
       "k": "key",
       "why": "Says how large, and that nothing suspicious is hidden behind.",
       "sec": "invest"
      },
      {
       "t": "CT of the sinuses, before an operation",
       "tier": 3,
       "tat": 20,
       "a": "<b>All sinuses full, bone intact.</b>",
       "k": "key",
       "why": "A map for the surgeon. Not for every blocked nose.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three make one",
     "q": "Polyps, asthma since thirty, attack 40 minutes after ibuprofen. What is it?",
     "sec": "populations",
     "teach": "N-ERD (Samter): asthma + polyps + reaction to COX-1 blockers within 30–180 min: nose runs, red, wheeze. Not a true allergy but a chemical: ALL are affected: aspirin, ibuprofen, diclofenac, naproxen, ketorolac, cold mixtures.",
     "options": [
      {
       "t": "One disease: polyps, asthma and sensitivity to a whole group of painkillers",
       "ok": true,
       "why": "Three doctors, one name for all of it.",
       "ref": "Nasal polyps chapter, ddx, populations and scenarios; mechanism STANDARD"
      },
      {
       "t": "Allergy to ibuprofen alone, so take diclofenac",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It'd hit her in the same way."
      },
      {
       "t": "Chance",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Twice before with a cold tablet."
      },
      {
       "t": "The tooth infected the lungs",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Not within forty minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tooth still hurts",
     "q": "What may she take for the tooth?",
     "sec": "manage",
     "teach": "PARACETAMOL 500 mg, up to 1 g × 3 (≥ 1 g at once: rarely mild reaction: begin with 500). Opioid short if needed. COX-2 (celecoxib/etoricoxib): mostly tolerated: first dose supervised. Dentist: the cause! NEVER ketorolac/diclofenac injection.",
     "options": [
      {
       "t": "Paracetamol 500 mg to begin with, and a dentist this week",
       "ok": true,
       "why": "The tooth itself can be treated too.",
       "ref": "Nasal polyps chapter, manage (avoid NSAIDs in N-ERD); allowed drugs STANDARD"
      },
      {
       "t": "A diclofenac injection, it doesn't pass the stomach",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It isn't the stomach that reacts but her lungs."
      },
      {
       "t": "Aspirin 75 mg, so little can't harm",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Little is enough for an attack."
      },
      {
       "t": "Nothing at all, she must bear it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "There's something safe, one must only know it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The nose",
     "q": "How do you treat the polyps from today on?",
     "sec": "glance",
     "teach": "EVERY DAY: rinse with salt water (240 mL boiled, 1 tsp per ½ L), then steroid spray 2 × each side: head FORWARD, away from the septum, sniff gently. Short prednisolone 25–30 mg for 1–2 weeks: ≤ 2 a year: used up. After 6–12 weeks not better: operation.",
     "options": [
      {
       "t": "Rinse with salt water every day, then steroid spray with the head bent forward. And show her how",
       "ok": true,
       "why": "For five years she's been spraying her throat.",
       "ref": "Nasal polyps chapter, glance, manage and pearls; recipe and technique STANDARD"
      },
      {
       "t": "Decongestant drops for months",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "After a week the nose swells because of the drops."
      },
      {
       "t": "Amoxicillin for a month",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It isn't pus but swollen lining."
      },
      {
       "t": "Pull the grapes out with forceps in the clinic",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It bleeds, and they come back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fourth course",
     "q": "The fourth prednisolone course this year. What does it mean?",
     "sec": "scenarios",
     "teach": "> 2 a year = steroid harms: ESCALATE: sinus operation (polyps out, spray gets in) + good asthma treatment (inhaled steroid + formoterol daily!). Return after op frequent (N-ERD): aspirin desensitisation (expert centre) or biologic (dupilumab…). Bones, sugar, eyes, adrenal.",
     "options": [
      {
       "t": "It's the signal for ENT: operation of the sinuses, and inhaled steroid plus formoterol every day for the lungs",
       "ok": true,
       "why": "Two courses a year are the limit, not the plan.",
       "ref": "Nasal polyps chapter, glance, manage, scenarios and pearls; asthma regimen STANDARD"
      },
      {
       "t": "A fifth, it has always helped",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It helps the nose for four weeks, and harms the bones for good."
      },
      {
       "t": "Prednisolone 5 mg every day for good",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It adds up to more than ten courses."
      },
      {
       "t": "Blue inhaler alone, that's enough",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Yesterday it wasn't enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So that nobody gives it to her",
     "multi": true,
     "q": "How do you protect her for life? Select all.",
     "sec": "pearls",
     "teach": "CARD + bracelet with NAMES: aspirin, ibuprofen, diclofenac, naproxen, ketorolac, mefenamic acid, cold tablets; allowed: paracetamol. Red field, dentist, shop. Asthma plan, reliever always there. No smell: gas/smoke detector, food date. CHILD with polyps: cystic fibrosis test. One-sided + blood: biopsy.",
     "options": [
      {
       "t": "A card with the names of all forbidden painkillers, and the one that's allowed",
       "ok": true,
       "why": "In the shop nobody says 'COX-1 blocker'.",
       "ref": "Nasal polyps chapter, manage and scenarios; card STANDARD"
      },
      {
       "t": "A written plan for the next asthma attack, with a reliever in her pocket",
       "ok": true,
       "why": "Forty minutes are short on a mountain road.",
       "ref": "Nasal polyps chapter, manage (treat asthma); action plan STANDARD"
      },
      {
       "t": "She can't smell smoke or spoiled food: a smoke detector, and look at the date",
       "ok": true,
       "why": "A nose that's silent warns nobody.",
       "ref": "Nasal polyps chapter, presentation (anosmia); safety advice STANDARD"
      },
      {
       "t": "Try a small ibuprofen at home once a year",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Never at home. That's an expert's business."
      },
      {
       "t": "Give up milk and eggs",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "They've nothing to do with it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Polyps + asthma + attack after a painkiller: one disease. All NSAIDs forbidden, paracetamol allowed.</b></li><li>Rinse and spray daily, head forward.</li><li>More than 2 steroid courses a year: operation, better asthma treatment.</li><li>One-sided or blood-stained: ENT and biopsy.</li></ul>"
  });

  add({
   "id": "cured-and-breathless-41m",
   "chapter": "post-tuberculosis-lung-disease",
   "chapterTitle": "Post-tuberculosis lung disease (PTLD)",
   "title": "Cured, and breathless",
   "teaser": "Two years ago they gave him a certificate: 'TB cured.' Now he coughs, breathes heavily, and the Xpert machine says 'TB detected'. The drugs already stand on the table. But the machine finds dead bacilli as well as living ones.",
   "specialty": "Chest medicine",
   "hue": 108,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Dead or Alive?",
   "diagnosis": "Lung damage after cured tuberculosis",
   "patient": "Man, 41 years, 52 kg",
   "setting": "Regional hospital chest clinic",
   "vitals": {
    "SpO2": "92%",
    "RR": "22",
    "Temp": "36.7 °C",
    "Pulse": "88"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Treated again for nothing: six months of poison for the liver. Not treated though it's alive: he infects his children. And between both stands a third thing, which nobody treats."
   },
   "objectives": [
    {
     "t": "Tell living bacilli from dead ones",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure the damage that's left",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the lung that has survived",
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
   "intro": "<p><b>TB two years ago, six months' treatment completed.</b> <b>Daily cough with phlegm, breathless on the slope</b>, weight <b>steady</b>. <b>Smokes.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever, night sweat, weight; cough course, colour, BLOOD: how much; breath: what's still possible; first treatment: which germ, resistance, tablets really taken; contacts; HIV, sugar; smoke, bukhari, dust; how often antibiotics; mood, work, is he shunned?",
       "a": "<b>No fever, no sweats, weight steady for a year; all tablets under observation; twice a little blood; nine infections in two years; lost his job.</b>",
       "k": "key",
       "min": 1,
       "why": "Weight and nights quiet: rather a scar than a fire.",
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
       "t": "Weight, fingers (clubbed), chest movement, windpipe; crackles, wheeze; heart: right side, legs; nodes; walk 6 minutes with oximeter",
       "a": "<b>Slight clubbing; windpipe pulled to the right; coarse crackles above right; walks 310 m, SpO₂ falls to 85%.</b>",
       "k": "key",
       "min": 1,
       "why": "The windpipe is pulled TOWARDS the shrunken lung.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray next to the OLD one",
       "tier": 1,
       "tat": 10,
       "a": "<b>Shrunken right upper lobe, cavity: unchanged for two years.</b>",
       "k": "key",
       "why": "The best test costs a walk to the archive.",
       "sec": "invest"
      },
      {
       "t": "Sputum: microscopy, Xpert, and CULTURE × 2",
       "tier": 1,
       "tat": 10,
       "a": "<b>Microscopy negative; Xpert 'very low'; culture after 6 weeks: no TB.</b>",
       "k": "key",
       "why": "Xpert finds genes, also of dead germs, for years. Only culture shows life.",
       "sec": "invest"
      },
      {
       "t": "Lung function, before and after salbutamol",
       "tier": 1,
       "tat": 15,
       "a": "<b>FEV₁ 45%, ratio 0.58, +14%.</b>",
       "k": "key",
       "why": "Obstruction after TB, without having to be COPD from smoke.",
       "sec": "invest"
      },
      {
       "t": "CT; Aspergillus antibodies",
       "tier": 2,
       "tat": 30,
       "a": "<b>Widened bronchi, empty cavity; antibodies negative.</b>",
       "k": "key",
       "why": "Bronchiectasis. No fungus ball yet.",
       "sec": "invest"
      },
      {
       "t": "HIV, HbA1c, blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative; 5.4%; Hb 13.</b>",
       "k": "key",
       "why": "Both would make a return more probable.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dead or alive",
     "q": "Xpert 'very low' positive, two years after the cure. Do you begin TB treatment?",
     "sec": "scenarios",
     "teach": "Xpert stays + for years (dead DNA), esp. trace/very low, < 5 years. Compare X-ray, weight, sweat, microscopy; CULTURE × 2 (+ resistance) → decides. Begin at once ONLY if: very ill, new shadows, fever, weight falling, microscopy +, HIV. Mask + window until clear.",
     "options": [
      {
       "t": "Not yet: he's stable, the picture is old. Send cultures, compare with the old X-ray, and wait for the answer",
       "ok": true,
       "why": "The machine recognises a corpse, but doesn't know it's one.",
       "ref": "Post-TB lung chapter, glance, scenarios and pearls; exceptions STANDARD"
      },
      {
       "t": "Yes, six months of all four drugs",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For dead bacilli, with a living liver."
      },
      {
       "t": "Yes, only isoniazid, for safety",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "If it is alive, that breeds resistance."
      },
      {
       "t": "Ignore the result",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It might be alive, so check it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What's left",
     "q": "Culture negative. What does he have, then?",
     "sec": "glance",
     "teach": "POST-TB lung disease: up to half of survivors: bronchiectasis, obstruction, scars, cavity, pressure in the lung vessels. At the END of each TB treatment: X-ray, lung function, 6-minute walk. Not 'smoker's COPD' alone. Aspergillus, other mycobacteria, cancer: exclude.",
     "options": [
      {
       "t": "The TB is cured, but it has left behind widened bronchi, scars and narrow airways: an illness in its own right",
       "ok": true,
       "why": "The certificate was right. It was only half the story.",
       "ref": "Post-TB lung chapter, glance, presentation, invest and pearls; frequency STANDARD"
      },
      {
       "t": "Nothing, he's cured",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He can't climb his own slope."
      },
      {
       "t": "Asthma since childhood",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It didn't exist before TB."
      },
      {
       "t": "He's just frightened",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "His oxygen falls to 85% while walking."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Help him breathe",
     "q": "FEV₁ 45%, phlegm daily, nine infections in two years. What does he get?",
     "sec": "manage",
     "teach": "1 Phlegm OUT: breathing cycle/huffing, positions 10–20 min × 2. 2 Inhaler: tiotropium/LAMA + salbutamol. 3 REHAB 6–8 weeks. 4 STOP smoking. 5 Vaccines: flu, pneumococcus, COVID. ≥ 3 infections/yr: azithromycin 250 mg × 3/week: ONLY after excluding NTM + ECG (QT). Inhaled steroid: raises TB/pneumonia: avoid.",
     "options": [
      {
       "t": "Show him how to clear the phlegm, a long-acting inhaler, walking training, stop smoking, vaccinations",
       "ok": true,
       "why": "After eight weeks 310 metres have become 390.",
       "ref": "Post-TB lung chapter, glance, manage, drugs and scenarios; details and gain STANDARD"
      },
      {
       "t": "High-dose inhaled steroid",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It'd raise the risk of pneumonia and TB."
      },
      {
       "t": "Ciprofloxacin at each cough",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "So TB hides, and germs become resistant."
      },
      {
       "t": "Rest and no exertion",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Muscles vanish, breathlessness grows."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Red",
     "q": "At night he rings: he's coughing up blood, already a cup and a half. What do you say and do?",
     "sec": "scenarios",
     "teach": "> 200 mL/24 h (or troubled breathing): EMERGENCY: ambulance; lie on the BAD side (RIGHT down) so the good lung stays free; oxygen, 2 veins, cross-match; tranexamic acid 1 g IV; no thinner; airway team; CT angiography → bronchial artery embolisation/surgery. Old cavity: ASPERGILLOMA, new TB.",
     "options": [
      {
       "t": "'Lie on your right side, the ill one. An ambulance is coming.' Then tranexamic acid, oxygen, blood ready, and CT for closing the vessel",
       "ok": true,
       "why": "The good lung must stay on top, and dry.",
       "ref": "Post-TB lung chapter, manage, drugs and scenarios (haemoptysis); emergency positioning and dose STANDARD"
      },
      {
       "t": "'Lie on your left side'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The blood would run into his good lung."
      },
      {
       "t": "'Come tomorrow to the clinic'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "One doesn't bleed to death here, one drowns."
      },
      {
       "t": "Cough syrup with codeine, and sleep",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He'd no longer cough out the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Life after TB",
     "multi": true,
     "q": "What else does he need? Select all.",
     "sec": "glance",
     "teach": "Every 3–6 months: weight, SpO₂, function yearly. New: fever, sweat, −weight, more blood: culture again. RECURRENCE risk ↑: contacts screened. Oxygen if PaO₂ < 55/SpO₂ ≤ 88% at rest. Smoke-free kitchen. Work: certificate 'not infectious', shame, mood, compensation.",
     "options": [
      {
       "t": "Come with fever, night sweat or loss of weight: then culture again, for TB can return",
       "ok": true,
       "why": "He's had it once, and knows its face.",
       "ref": "Post-TB lung chapter, ddx; relapse signs STANDARD"
      },
      {
       "t": "A paper: 'not infectious', for his employer and the village",
       "ok": true,
       "why": "He's been cured for two years and still eats alone.",
       "ref": "Post-TB lung chapter, glance (TB cure); stigma support STANDARD"
      },
      {
       "t": "A stove with a chimney, no smoking, and check breathing at least once a year",
       "ok": true,
       "why": "His lung has no reserves for smoke.",
       "ref": "Post-TB lung chapter, glance and manage; schedule STANDARD"
      },
      {
       "t": "Xpert every three months",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It'd frighten him again and again with dead germs."
      },
      {
       "t": "Isolate him from his family for good",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He's cured, and isn't infectious to anyone."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After cured TB: Xpert can stay positive for years. Culture decides, not the machine.</b></li><li>Compare with the old X-ray, weight, fever.</li><li>Cured but breathless is its own illness: clear phlegm, inhaler, training, no smoke.</li><li>Much blood: lie on the ill side, at once to hospital.</li></ul>"
  });
})();
