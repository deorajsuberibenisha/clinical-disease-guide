/* Clinical Quest cases, set 479 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: glands, vessels and hidden tumours.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "storms-that-come-and-go-34f",
   "chapter": "phaeochromocytoma",
   "chapterTitle": "Phaeochromocytoma and paraganglioma",
   "title": "The storm that comes and goes",
   "teaser": "Several times a week a 34-year-old weaver turns white, sweats, and feels her heart hammer. Between attacks she is well. She has been told for two years that it is 'nerves'.",
   "specialty": "Endocrinology",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Open Before You Slow",
   "diagnosis": "Phaeochromocytoma, a tumour that releases adrenaline",
   "patient": "Woman, 34 years, 52 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "214/118",
    "Pulse": "128",
    "Temp": "37.2 °C",
    "Glucose": "186 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The wrong tablet could bring a stroke within the hour."
   },
   "objectives": [
    {
     "t": "Recognise the three signs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test before anyone cuts",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give drugs in the right order",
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
   "intro": "<p>In attacks of 20 minutes she is <b>pale and drenched in sweat</b>, with a <b>pounding head and heart</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Attacks: what, how long, triggers, pressure during them; panic; weight; medicines; family; earlier anaesthetics",
       "a": "<b>Headache, sweating and palpitations together; 20 minutes; after bending or passing urine; no fear before it begins; lost 5 kg; one was set off by metoclopramide; an uncle died during a small operation.</b>",
       "k": "key",
       "min": 1,
       "why": "In panic, fear comes first. Here the body storms, and the fear follows.",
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
       "t": "Pressure lying and standing, skin, neck, heart, belly (gently), skin marks",
       "a": "<b>214/118 in the attack; an hour later 138/86, and 112/70 on standing; hands white; thyroid normal; no belly lump; no skin marks.</b>",
       "k": "key",
       "min": 1,
       "why": "High pressure that falls on standing is odd, and fits this tumour.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Metanephrines in blood or 24-hour urine",
       "tier": 1,
       "tat": 60,
       "a": "<b>Six times the upper limit.</b>",
       "k": "key",
       "why": "More than three times strongly suggests the tumour.",
       "sec": "invest"
      },
      {
       "t": "ECG, glucose, potassium, thyroid test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fast rhythm; glucose 186; potassium 4.0; thyroid normal.</b>",
       "k": "key",
       "why": "Adrenaline raises the sugar. A fast thyroid could look similar.",
       "sec": "invest"
      },
      {
       "t": "CT or MRI of the belly, only after the blood test",
       "tier": 2,
       "tat": 40,
       "a": "<b>A 4 cm tumour in the right adrenal gland.</b>",
       "k": "key",
       "why": "Chemistry first, picture second.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three signs",
     "q": "Which test do these attacks call for, with such high pressure?",
     "sec": "glance",
     "teach": "Headache + sweats + palpitations in attacks: metanephrines. Also test: high pressure in the young, any adrenal lump, pressure storms under anaesthesia.",
     "options": [
      {
       "t": "Metanephrines, in blood or a 24-hour urine",
       "ok": true,
       "why": "It is the one test that can end two years of doubt.",
       "ref": "Phaeochromocytoma chapter, glance"
      },
      {
       "t": "Nothing: it is nerves",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Nerves do not give 214/118 and white hands."
      },
      {
       "t": "A biopsy of the adrenal gland",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A needle can set off a deadly storm."
      },
      {
       "t": "An allergy test",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Allergy makes the skin red, and pressure low."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The trap",
     "q": "Her pulse is 128. A colleague reaches for propranolol. What happens if she takes it alone?",
     "sec": "pearls",
     "teach": "Beta-blocker alone removes the widening effect and leaves the squeezing (alpha): pressure explodes, lungs flood. Alpha-blocker first, beta only days later.",
     "options": [
      {
       "t": "Her pressure could explode, as the vessels can then only squeeze",
       "ok": true,
       "why": "Alpha before beta, always.",
       "ref": "Phaeochromocytoma chapter, glance and pearls"
      },
      {
       "t": "She will feel better",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "For some minutes, perhaps, and then disaster."
      },
      {
       "t": "Nothing will happen",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "People have died of this tablet."
      },
      {
       "t": "It cures the tumour",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "No tablet cures it. Surgery does."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prepare",
     "multi": true,
     "q": "How is she prepared for the operation? Select all.",
     "sec": "manage",
     "teach": "Alpha-blocker (doxazosin or phenoxybenzamine) for 7–14 days, plenty of salt and fluid, then a beta-blocker if the pulse stays fast. Experienced team, often abroad.",
     "options": [
      {
       "t": "An alpha-blocker for 7–14 days",
       "ok": true,
       "why": "It opens the vessels, and guards against the storm.",
       "ref": "Phaeochromocytoma chapter, manage"
      },
      {
       "t": "Plenty of fluid and salt",
       "ok": true,
       "why": "Her vessels have been squeezed empty for years.",
       "ref": "Phaeochromocytoma chapter, manage"
      },
      {
       "t": "A beta-blocker only after that, if the pulse is still fast",
       "ok": true,
       "why": "With the vessels open, it is now safe.",
       "ref": "Phaeochromocytoma chapter, manage"
      },
      {
       "t": "Operation tomorrow, without preparation",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Touching the tumour can kill her."
      },
      {
       "t": "A low-salt diet and water tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She would collapse when the tumour is out."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "On the table",
     "q": "Elsewhere, a man is put to sleep to remove an 'accidental' adrenal lump. His pressure shoots to 240/130. What do you do?",
     "sec": "scenarios",
     "teach": "Stop the operation. Phentolamine (or nitroprusside, magnesium: STANDARD). Then metanephrines and proper preparation. Every adrenal lump is tested BEFORE surgery.",
     "options": [
      {
       "t": "Stop, treat with phentolamine, wake him, and test metanephrines",
       "ok": true,
       "why": "Nobody had tested before cutting.",
       "ref": "Phaeochromocytoma chapter, scenarios and manage"
      },
      {
       "t": "Go on faster",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Each touch sends out more adrenaline."
      },
      {
       "t": "Propranolol IV",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would make the storm worse."
      },
      {
       "t": "Adrenaline",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is what floods him already."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "She is cured. What about the family?",
     "sec": "glance",
     "teach": "Genetic test for everyone with this tumour (about a third are inherited, STANDARD). Yearly metanephrines, as it can return. Watch pressure and sugar in the first days.",
     "options": [
      {
       "t": "Offer a gene test, tell close relatives, and check metanephrines every year",
       "ok": true,
       "why": "The uncle may have died of the same disease.",
       "ref": "Phaeochromocytoma chapter, glance and complications"
      },
      {
       "t": "Nothing: it never returns",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It can, even after ten years."
      },
      {
       "t": "Remove the other gland as well, to be safe",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She would then depend on hormones for life."
      },
      {
       "t": "Tell her not to have children",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is not needed. A test and a plan are."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Headache + sweating + palpitations in attacks: metanephrines.</b></li><li>Alpha-blocker first. Never a beta-blocker alone.</li><li>Test every adrenal lump before surgery or biopsy.</li><li>Offer a gene test.</li></ul>"
  });

  add({
   "id": "sinus-for-a-year-57f",
   "chapter": "anca-associated-vasculitis",
   "chapterTitle": "ANCA-associated vasculitis (GPA, MPA, EGPA)",
   "title": "A year of 'sinus trouble'",
   "teaser": "For a year a 57-year-old woman has had crusts and blood in her nose. Now her joints ache, and she coughs blood. Nobody has tested her urine.",
   "specialty": "Rheumatology / Nephrology",
   "hue": 335,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Strip of Paper",
   "diagnosis": "ANCA vasculitis (granulomatosis with polyangiitis)",
   "patient": "Woman, 57 years, 55 kg",
   "setting": "Regional hospital",
   "vitals": {
    "SpO2": "91%",
    "BP": "158/94",
    "Temp": "37.8 °C",
    "Pulse": "104"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Her kidneys can be lost within days, without any pain."
   },
   "objectives": [
    {
     "t": "Link nose, lung and kidney",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat before the biopsy report",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent infection during treatment",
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
   "intro": "<p>After a year of <b>bloody crusts in the nose</b> she now has <b>joint pain and coughs blood</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Nose, ears, eyes, skin, joints, breath, urine, numbness, weight, TB contact, medicines, antibiotics",
       "a": "<b>Crusts and nose bleeds for a year; hearing worse; lost 6 kg; foamy, dark urine for a week; numb right foot; six antibiotic courses; no TB contact.</b>",
       "k": "key",
       "min": 1,
       "why": "Six antibiotics without success is a message: it is not an infection.",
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
       "t": "Nose bridge, ears, eyes, skin, joints, chest, foot strength, pressure",
       "a": "<b>Nose bridge sunken; fluid behind an eardrum; purple raised spots on the shins; crackles on both sides; right foot weak.</b>",
       "k": "key",
       "min": 1,
       "why": "The spots, the weak foot, the lungs and the nose have one thing in common: small vessels.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine strip and microscope",
       "tier": 1,
       "tat": 3,
       "a": "<b>Blood +++, protein ++; red cell casts.</b>",
       "k": "key",
       "why": "It costs almost nothing, and shows that the kidneys are on fire.",
       "sec": "invest"
      },
      {
       "t": "Creatinine now, and compared with before",
       "tier": 1,
       "tat": 20,
       "a": "<b>3.4 mg/dL; it was 0.8 three months ago.</b>",
       "k": "key",
       "why": "So fast a rise is a kidney emergency.",
       "sec": "invest"
      },
      {
       "t": "ANCA, anti-GBM, blood cultures, sputum for TB",
       "tier": 1,
       "tat": 60,
       "a": "<b>PR3-ANCA strongly positive; the others negative.</b>",
       "k": "key",
       "why": "Heart valve infection and TB can look the same. Exclude them.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray or CT",
       "tier": 1,
       "tat": 25,
       "a": "<b>Several nodules, one with a hole; hazy patches on both sides.</b>",
       "k": "key",
       "why": "The haze is probably bleeding in the lung.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One disease",
     "q": "Nose, lungs, kidneys, skin and a nerve. What links them?",
     "sec": "glance",
     "teach": "Vasculitis of small vessels. PR3-ANCA: nose, ears, lungs (GPA). MPO-ANCA: mostly kidneys (MPA). Asthma + eosinophils: EGPA.",
     "options": [
      {
       "t": "Inflammation of small blood vessels (ANCA vasculitis)",
       "ok": true,
       "why": "Only vessels run through all five places.",
       "ref": "ANCA vasculitis chapter, glance"
      },
      {
       "t": "Five separate diseases",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is far less likely than one that explains all."
      },
      {
       "t": "Allergy of the nose",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not make holes in the lung or casts in the urine."
      },
      {
       "t": "Old age",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At 57, with creatinine 3.4, never."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Do not wait",
     "q": "The kidney biopsy can be done in five days. What do you do today?",
     "sec": "pearls",
     "teach": "Threatened organs: methylprednisolone IV 500–1,000 mg daily for 3 days (STANDARD), plus rituximab or cyclophosphamide. Biopsy meanwhile. Infection excluded.",
     "options": [
      {
       "t": "Start strong steroid IV today, and arrange cyclophosphamide or rituximab, with the biopsy in between",
       "ok": true,
       "why": "Five days could cost both kidneys.",
       "ref": "ANCA vasculitis chapter, manage and pearls; dose STANDARD"
      },
      {
       "t": "Wait for the biopsy report",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She could need dialysis for life by then."
      },
      {
       "t": "A seventh antibiotic",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Six have already failed. It is no infection."
      },
      {
       "t": "Ibuprofen for the joints",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It harms failing kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plasma exchange",
     "q": "Creatinine is 3.4 mg/dL (300 µmol/L). When is plasma exchange considered?",
     "sec": "glance",
     "teach": "Consider if creatinine is above 300 µmol/L (3.4 mg/dL) from active kidney inflammation. Not as a routine for lung bleeding. Also if anti-GBM is positive (STANDARD).",
     "options": [
      {
       "t": "When creatinine is above about 300 µmol/L from active disease: discuss it with the kidney specialist",
       "ok": true,
       "why": "She is exactly at the border.",
       "ref": "ANCA vasculitis chapter, glance and manage"
      },
      {
       "t": "For every patient with ANCA",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It brings infections without benefit."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Some with severe kidney disease may avoid dialysis."
      },
      {
       "t": "Instead of steroid and cyclophosphamide",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is only an addition to them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect",
     "multi": true,
     "q": "Strong treatment opens the door to infection. What do you add? Select all.",
     "sec": "manage",
     "teach": "Cotrimoxazole against Pneumocystis, blood counts, hepatitis B and TB tests, vaccines, bone protection, contraception if fertile, plenty of fluid with cyclophosphamide.",
     "options": [
      {
       "t": "Low-dose cotrimoxazole, adjusted to the kidneys",
       "ok": true,
       "why": "Pneumocystis pneumonia kills in this treatment.",
       "ref": "ANCA vasculitis chapter, manage and pearls"
      },
      {
       "t": "Regular blood counts",
       "ok": true,
       "why": "Cyclophosphamide can stop the bone marrow.",
       "ref": "ANCA vasculitis chapter, drugs; STANDARD"
      },
      {
       "t": "Tests for hepatitis B and TB before or at the start",
       "ok": true,
       "why": "Both can wake up during treatment.",
       "ref": "ANCA vasculitis chapter, ddx; screening STANDARD"
      },
      {
       "t": "Live vaccines during treatment",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They could cause the disease itself."
      },
      {
       "t": "Fever: wait three days at home",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Fever now means hospital today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The lesson",
     "q": "Which simple act would have found this months ago?",
     "sec": "pearls",
     "teach": "Urine strip in everyone with long 'sinus trouble', joint pain, weight loss, purple spots or cough with blood.",
     "options": [
      {
       "t": "A urine strip",
       "ok": true,
       "why": "It turns positive before the kidneys fail.",
       "ref": "ANCA vasculitis chapter, pearls and Bhutan note"
      },
      {
       "t": "A stronger antibiotic",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would have covered the signal again."
      },
      {
       "t": "A nose spray",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not reach the kidneys."
      },
      {
       "t": "A brain scan",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would have looked in the wrong place."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Long 'sinus trouble' + aching joints or bloody cough: test the urine today.</b></li><li>Rising creatinine with blood and protein = emergency.</li><li>Treat first, biopsy in between.</li><li>Cotrimoxazole protects during treatment.</li></ul>"
  });

  add({
   "id": "no-milk-after-birth-31f",
   "chapter": "hypopituitarism",
   "chapterTitle": "Hypopituitarism (adult)",
   "title": "The milk never came",
   "teaser": "Two years ago a 31-year-old woman almost bled to death at birth. The milk never came, and neither have her periods. Now a simple flu has made her collapse.",
   "specialty": "Endocrinology / Obstetrics",
   "hue": 305,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About the Birth",
   "diagnosis": "Pituitary failure after bleeding at birth (Sheehan syndrome) with adrenal crisis",
   "patient": "Woman, 31 years, 47 kg",
   "setting": "District hospital",
   "vitals": {
    "BP": "74/44",
    "Pulse": "108",
    "Glucose": "49 mg/dL",
    "Temp": "35.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her body cannot make cortisol, and stress is killing her."
   },
   "objectives": [
    {
     "t": "Hear the birth story",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give cortisol before thyroxine",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach the rules that save her",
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
   "intro": "<p>After <b>two days of flu</b> she is <b>cold, drowsy and nearly pulseless</b>. She has been tired for two years.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth, bleeding, milk, periods, hair, cold, tiredness, headache, vision, medicines, treatment so far",
       "a": "<b>Lost 'two buckets' of blood; six units given; no milk; no periods since; armpit hair gone; always cold; no headache; vision normal; a clinic began thyroxine ten days ago.</b>",
       "k": "key",
       "min": 1,
       "why": "Thyroxine without cortisol speeds up the body, and uses the last cortisol. It pushed her over.",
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
       "t": "Skin colour, gums, body hair, breasts, reflexes, vision fields, wetness",
       "a": "<b>Pale, NOT dark; no body hair; small breasts; slow reflexes; vision fields full; mildly dry.</b>",
       "k": "key",
       "min": 1,
       "why": "In adrenal gland disease (Addison) the skin is dark. In pituitary failure it is pale.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, sodium, potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>49 mg/dL; sodium 121; potassium 4.2.</b>",
       "k": "key",
       "why": "Normal potassium: the salt hormone still works, as it does not need the pituitary.",
       "sec": "invest"
      },
      {
       "t": "Cortisol before the injection, if it causes no delay; free T4 and TSH",
       "tier": 1,
       "tat": 30,
       "a": "<b>Cortisol 1.8 µg/dL; free T4 low; TSH 1.6, 'normal'.</b>",
       "k": "key",
       "why": "A normal TSH with a low T4 is NOT normal: the pituitary does not answer.",
       "sec": "invest"
      },
      {
       "t": "Pituitary MRI, later",
       "tier": 3,
       "tat": 45,
       "a": "<b>An almost empty hollow.</b>",
       "k": "key",
       "why": "The gland died when the pressure fell at birth.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One story",
     "q": "Great bleeding at birth, no milk, no periods, and collapse with flu. What is it?",
     "sec": "glance",
     "teach": "In pregnancy the pituitary grows, and lives on little blood. Severe bleeding kills it. Lost: milk, periods, thyroid, cortisol.",
     "options": [
      {
       "t": "Her pituitary gland died during the bleeding at birth",
       "ok": true,
       "why": "One gland explains every sign.",
       "ref": "Hypopituitarism chapter, Bhutan note and presentation"
      },
      {
       "t": "Depression after birth",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not give a sodium of 121."
      },
      {
       "t": "Severe flu",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It was only the last push."
      },
      {
       "t": "Early change of life",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not explain low sugar and shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "BP 74/44 and glucose 49. What do you give first?",
     "sec": "manage",
     "teach": "Hydrocortisone 100 mg IV or IM at once, saline, glucose. Then 200 mg over 24 hours (STANDARD). No test may delay it.",
     "options": [
      {
       "t": "Hydrocortisone 100 mg IV, with saline and glucose",
       "ok": true,
       "why": "It brings back pressure and sugar within hours.",
       "ref": "Hypopituitarism chapter, glance; follow-on dose STANDARD"
      },
      {
       "t": "More thyroxine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Without cortisol it could kill her."
      },
      {
       "t": "Hydrocortisone 10 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is a tenth of the crisis dose."
      },
      {
       "t": "Noradrenaline alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Vessels do not obey it without cortisol."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order",
     "q": "When may thyroxine be given again?",
     "sec": "glance",
     "teach": "Only after cortisol has been replaced. Then steer by free T4 (upper half of normal), never by TSH.",
     "options": [
      {
       "t": "After cortisol is replaced, and guided by free T4, not TSH",
       "ok": true,
       "why": "TSH comes from the dead gland, and tells you nothing.",
       "ref": "Hypopituitarism chapter, glance and pearls"
      },
      {
       "t": "Together with the first drip, at a high dose",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The body would burn the last cortisol."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She is short of it, and needs it later."
      },
      {
       "t": "As soon as TSH rises",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Her TSH will never rise again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rules for life",
     "multi": true,
     "q": "What must she and her family know before she goes home? Select all.",
     "sec": "manage",
     "teach": "Hydrocortisone 15–25 mg a day in parts. Fever: double or triple. Vomiting, accident, birth, operation: injection of 100 mg. Card and ampoule at home and at the BHU.",
     "options": [
      {
       "t": "Never stop hydrocortisone, and double or triple it with fever",
       "ok": true,
       "why": "Her body cannot raise it by itself.",
       "ref": "Hypopituitarism chapter, manage"
      },
      {
       "t": "With vomiting: inject 100 mg, and come to hospital",
       "ok": true,
       "why": "Tablets that come up do not help.",
       "ref": "Hypopituitarism chapter, scenarios and glance"
      },
      {
       "t": "Carry a steroid card, and keep an ampoule at home and at the BHU",
       "ok": true,
       "why": "The next helper has only minutes to understand.",
       "ref": "Hypopituitarism chapter, Bhutan note"
      },
      {
       "t": "Stop all tablets when she feels well",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She would collapse again within days."
      },
      {
       "t": "Take dexamethasone at bedtime as well",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Too much steroid harms bones and sugar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another child",
     "q": "She asks, 'Can I ever have another child?' What do you say?",
     "sec": "manage",
     "teach": "Yes, often: hormone replacement, and ovulation helped by injections with a specialist. Hydrocortisone is raised in late pregnancy, extra in labour.",
     "options": [
      {
       "t": "'Often yes, with a specialist's help. Your ovaries are healthy'",
       "ok": true,
       "why": "Only the signal is missing, and it can be given.",
       "ref": "Hypopituitarism chapter, manage and populations"
      },
      {
       "t": "'Never'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is wrong, and cruel to say."
      },
      {
       "t": "'Yes, stop your tablets first'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Stopping them could kill her."
      },
      {
       "t": "'Do not ask this now'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It is what she has carried for two years."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Severe bleeding at birth, no milk, no periods: think of the pituitary.</b></li><li>Hydrocortisone first, and thyroxine later.</li><li>A normal TSH with a low T4 is not normal.</li><li>Fever: more hydrocortisone. Vomiting: injection.</li></ul>"
  });

  add({
   "id": "kidneys-that-look-healthy-49m",
   "chapter": "hepatorenal-syndrome",
   "chapterTitle": "Hepatorenal syndrome (HRS-AKI)",
   "title": "The kidneys look perfect",
   "teaser": "A 49-year-old man with a scarred liver passes less and less urine. His kidneys look perfect on ultrasound. 'Give a stronger water tablet,' says the note.",
   "specialty": "Hepatology / Nephrology",
   "hue": 60,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Fill, Then Squeeze",
   "diagnosis": "Kidney failure caused by liver failure (hepatorenal syndrome)",
   "patient": "Man, 49 years, 66 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "BP": "92/54",
    "Pulse": "96",
    "Temp": "36.8 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without treatment, most die within weeks."
   },
   "objectives": [
    {
     "t": "Stop what harms",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test with albumin",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Tighten the vessels, and think of a new liver",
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
   "intro": "<p>His <b>belly is tight with fluid</b>, and for five days he has <b>passed almost no urine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Urine, water tablets, pain tablets, fluid taken from the belly, bleeding, fever, stools, alcohol, contrast",
       "a": "<b>Furosemide doubled a week ago; ibuprofen for back pain; six litres drained from the belly without albumin eight days ago; no bleeding; four stools a day on lactulose; no ara for seven months.</b>",
       "k": "key",
       "min": 1,
       "why": "Three hits in one week: more diuretic, ibuprofen, and a big drainage without albumin.",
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
       "t": "Mind, wetness, neck veins, belly, legs, skin",
       "a": "<b>Clear, slow; tongue dry; neck veins flat; belly tight, not tender; legs swollen; red spider marks.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen, and yet his vessels are empty: the water is in the wrong place.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine, sodium, potassium: today and before",
       "tier": 1,
       "tat": 20,
       "a": "<b>Creatinine 2.6 mg/dL (1.0 two weeks ago); sodium 126; potassium 5.1.</b>",
       "k": "key",
       "why": "A rise of 0.3 or of half is already kidney injury. Do not wait for 2.5.",
       "sec": "invest"
      },
      {
       "t": "Belly fluid: cells and culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Neutrophils 90 per µL.</b>",
       "k": "key",
       "why": "Under 250 (STANDARD): no infection now. It is the commonest trigger, so always test.",
       "sec": "invest"
      },
      {
       "t": "Urine strip and sediment, ultrasound of the kidneys",
       "tier": 1,
       "tat": 25,
       "a": "<b>No blood, no protein; kidneys normal, not blocked.</b>",
       "k": "key",
       "why": "The kidneys are healthy. They only get no blood.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop",
     "multi": true,
     "q": "What do you stop today? Select all.",
     "sec": "manage",
     "teach": "Diuretics, ibuprofen and other NSAIDs, kidney-harming drugs, ACE inhibitors, beta-blocker if the pressure is low. Lactulose down to 2–3 stools.",
     "options": [
      {
       "t": "Furosemide and spironolactone",
       "ok": true,
       "why": "They empty vessels that are already empty.",
       "ref": "HRS chapter, glance and manage"
      },
      {
       "t": "Ibuprofen",
       "ok": true,
       "why": "It closes the last open artery of the kidney.",
       "ref": "HRS chapter, manage and pearls"
      },
      {
       "t": "Extra lactulose, down to 2–3 soft stools",
       "ok": true,
       "why": "Diarrhoea dries him out further.",
       "ref": "HRS chapter, Bhutan note"
      },
      {
       "t": "Food and protein",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He needs them to survive."
      },
      {
       "t": "Nothing: double the water tablet",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would finish his kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Test and treat",
     "q": "What do you give for the next two days, at 66 kg?",
     "sec": "glance",
     "teach": "Albumin 1 g/kg/day (at most 100 g) for 2 days = 66 g a day. 20% albumin: 330 mL. Simple dryness improves. HRS does not.",
     "options": [
      {
       "t": "Albumin 66 g a day for two days, that is 330 mL of 20%",
       "ok": true,
       "why": "It fills the vessels, and shows whether he was only dry.",
       "ref": "HRS chapter, glance and manage"
      },
      {
       "t": "Six litres of saline a day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It runs straight into his belly and lungs."
      },
      {
       "t": "Albumin 6.6 g",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is a tenth of the dose."
      },
      {
       "t": "Furosemide by drip",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is the opposite of what he needs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No answer",
     "q": "After two days creatinine is 2.9, and BP 94/56. What now?",
     "sec": "scenarios",
     "teach": "HRS: terlipressin (1 mg every 4–6 hours, STANDARD) + albumin 20–40 g/day. None: noradrenaline + albumin in ICU. It tightens the gut vessels, so blood returns to the kidneys.",
     "options": [
      {
       "t": "Terlipressin with albumin, or noradrenaline with albumin in intensive care",
       "ok": true,
       "why": "The gut has stolen the blood, and these drugs give it back.",
       "ref": "HRS chapter, scenarios and Bhutan note; dose STANDARD"
      },
      {
       "t": "Repeat the same for two more weeks",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Each day lowers his chance."
      },
      {
       "t": "A kidney biopsy",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The kidneys are healthy, and he bleeds easily."
      },
      {
       "t": "A strong pressure tablet",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His pressure is far too low."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch it",
     "q": "On day 3 of terlipressin he is breathless, with 88% oxygen. What is the likely reason?",
     "sec": "scenarios",
     "teach": "Too much albumin and a tight circulation: water on the lungs. Reduce or stop albumin, a diuretic, look at the need for terlipressin. Also watch fingers, belly pain, chest pain.",
     "options": [
      {
       "t": "Too much fluid in his lungs: cut the albumin, give a diuretic, and review terlipressin",
       "ok": true,
       "why": "It is a known danger of this pair.",
       "ref": "HRS chapter, scenarios and complications"
      },
      {
       "t": "Anxiety",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "An oxygen of 88% is never just anxiety."
      },
      {
       "t": "He needs more albumin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would drown his flooded lungs."
      },
      {
       "t": "Double terlipressin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can cut the blood supply to heart and fingers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cure",
     "q": "What is the only lasting cure, and what prevents the next episode?",
     "sec": "glance",
     "teach": "Liver transplant (think of referral now). Prevention: 8 g albumin for each litre when more than 5 L is drained (limit STANDARD): 6 L = 48 g. Antibiotic after infected fluid. No NSAIDs.",
     "options": [
      {
       "t": "A new liver, and until then albumin with every large drainage: 8 g for each litre",
       "ok": true,
       "why": "6 litres would have needed 48 g.",
       "ref": "HRS chapter, glance and pearls"
      },
      {
       "t": "A new kidney",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "His own kidneys are healthy. The liver is not."
      },
      {
       "t": "Dialysis for ever",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is only a bridge to a new liver."
      },
      {
       "t": "No more drainage in his life",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It helps him, if albumin is given."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Liver disease with rising creatinine: stop diuretics and NSAIDs, tap the belly, give albumin.</b></li><li>1 g/kg a day for two days.</li><li>No answer: terlipressin or noradrenaline, with albumin.</li><li>Large drainage: 8 g albumin per litre.</li></ul>"
  });

  add({
   "id": "collar-too-tight-62m",
   "chapter": "superior-vena-cava-syndrome",
   "chapterTitle": "Superior vena cava obstruction (SVCO)",
   "title": "His collar no longer closes",
   "teaser": "A 62-year-old smoker's collar has become too tight in three weeks. His face is purple in the morning. Two clinics gave tablets for an allergy.",
   "specialty": "Oncology / Respiratory",
   "hue": 220,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sample Before Steroid",
   "diagnosis": "Blocked great vein of the chest by a lung tumour",
   "patient": "Man, 62 years, 61 kg",
   "setting": "Regional hospital",
   "vitals": {
    "SpO2": "93%",
    "RR": "22",
    "BP": "136/84",
    "Pulse": "92"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If the windpipe is pressed too, lying down could kill him."
   },
   "objectives": [
    {
     "t": "Tell a blocked vein from an allergy",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get the sample before the steroid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when it is an emergency",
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
   "intro": "<p>For three weeks his <b>face, neck and arms have been swelling</b>. It is worst on waking and when he <b>bends forward</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, itching, breath lying flat, noisy breathing, headache, confusion, cough with blood, weight, smoking, neck line, tablets",
       "a": "<b>Three weeks, growing; no itching; must sleep sitting; no noisy breathing; full head when he bends; blood in sputum twice; lost 7 kg; 40 years of smoking; no neck line; no enalapril.</b>",
       "k": "key",
       "min": 1,
       "why": "Growing for weeks without itching is not an allergy.",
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
       "t": "Face, neck veins, chest wall, arms, legs, nodes, voice, sound of breathing, awareness",
       "a": "<b>Purple swollen face; neck veins full and still; new veins across the chest; arms swollen, legs normal; hard node above the right collarbone; quiet breathing; clear mind.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen above and normal below: the block lies in the chest. In heart failure the legs swell.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray, then CT with contrast",
       "tier": 1,
       "tat": 35,
       "a": "<b>6 cm mass on the right presses the great vein; windpipe free; no clot.</b>",
       "k": "key",
       "why": "It shows the cause, the airway, and whether there is a clot.",
       "sec": "invest"
      },
      {
       "t": "Needle sample from the node in the neck",
       "tier": 1,
       "tat": 60,
       "a": "<b>Small cell lung cancer.</b>",
       "k": "key",
       "why": "The easiest and safest place, under local anaesthetic, sitting up.",
       "sec": "invest"
      },
      {
       "t": "Sodium, calcium, blood count",
       "tier": 2,
       "tat": 20,
       "a": "<b>Sodium 124; the others normal.</b>",
       "k": "key",
       "why": "This cancer often makes a hormone that lowers sodium.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not allergy",
     "q": "Swollen face and arms, normal legs, and veins across the chest. What is blocked?",
     "sec": "glance",
     "teach": "The great vein that carries blood from head and arms (SVC). Causes: lung cancer, lymphoma, and clots around neck lines.",
     "options": [
      {
       "t": "The great vein from the head and arms",
       "ok": true,
       "why": "Blood looks for a way round, through the chest wall.",
       "ref": "SVCO chapter, glance"
      },
      {
       "t": "Nothing: it is an allergy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It grows for weeks, without itching."
      },
      {
       "t": "The kidneys",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They would swell legs and eyelids, not one half of the body."
      },
      {
       "t": "The heart",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "In heart failure the legs would swell too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How bad",
     "q": "Which signs would make it an emergency within the hour?",
     "sec": "scenarios",
     "teach": "Noisy breathing (stridor), confusion or drowsiness, fainting. Then: airway team, stent, steroid even before a sample. Without them: time for a sample.",
     "options": [
      {
       "t": "Noisy breathing in, confusion or fainting",
       "ok": true,
       "why": "Airway or brain are then in danger.",
       "ref": "SVCO chapter, glance and scenarios"
      },
      {
       "t": "Veins on the chest",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "They show the body's detour. They are not an emergency."
      },
      {
       "t": "A tight collar",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is the reason why he came, and not a danger sign."
      },
      {
       "t": "Purple lips after cold",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It does not tell you about airway or brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sample",
     "q": "He is stable. A colleague wants dexamethasone today. What do you say?",
     "sec": "pearls",
     "teach": "Sample first: steroid can dissolve a lymphoma, and nobody can then name it. Exception: airway or brain in danger.",
     "options": [
      {
       "t": "First the sample from the node, today or tomorrow, and then the steroid if needed",
       "ok": true,
       "why": "The name of the cancer decides the treatment, and some are curable.",
       "ref": "SVCO chapter, glance and pearls"
      },
      {
       "t": "Yes, high dose at once",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It could hide a curable lymphoma."
      },
      {
       "t": "Yes, and no sample at all",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would be treated blindly."
      },
      {
       "t": "No treatment, as cancer is hopeless",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This cancer melts under chemotherapy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Care now",
     "multi": true,
     "q": "What helps him while tests go on? Select all.",
     "sec": "pearls",
     "teach": "Sit up, oxygen if low, no drips or cuffs in the arms (use the leg, STANDARD), no lying flat or sedation, no large fluid drips.",
     "options": [
      {
       "t": "Keep him sitting up, day and night",
       "ok": true,
       "why": "The blood runs down more easily, and his airway stays open.",
       "ref": "SVCO chapter, glance and pearls"
      },
      {
       "t": "Use leg veins for drips",
       "ok": true,
       "why": "In the arms the drugs would stand still.",
       "ref": "SVCO chapter; STANDARD"
      },
      {
       "t": "No sedation for the scan or the sample",
       "ok": true,
       "why": "Relaxed muscles can close the airway.",
       "ref": "SVCO chapter, populations and pearls"
      },
      {
       "t": "Lay him flat for two hours",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Lying flat, he could stop breathing."
      },
      {
       "t": "Three litres of saline through the arm",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would swell his head and brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause by cause",
     "q": "Another patient has the same swelling, with a dialysis line in the neck, and no mass. What is the treatment?",
     "sec": "scenarios",
     "teach": "Clot around the line: blood thinner, line out if not needed. Small cell cancer and lymphoma: chemotherapy. Others: radiotherapy or a stent.",
     "options": [
      {
       "t": "A blood thinner, and removal of the line if it is no longer needed",
       "ok": true,
       "why": "The line has caused a clot.",
       "ref": "SVCO chapter, scenarios and glance"
      },
      {
       "t": "Chemotherapy",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "There is no cancer here, only a clot."
      },
      {
       "t": "An allergy tablet",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not dissolve a clot."
      },
      {
       "t": "Leave the line, and wait",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The clot would grow while you wait."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Face and arms swell, legs do not: the great vein is blocked.</b></li><li>Sit up. CT. Sample.</li><li>Sample before steroid, unless airway or brain is in danger.</li><li>Neck line and swelling = clot: blood thinner.</li></ul>"
  });
})();
