/* Clinical Quest cases, set 494 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: rare, but not to be missed.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "bruises-after-the-baby-33f",
   "chapter": "acquired-haemophilia-a",
   "chapterTitle": "Acquired haemophilia A",
   "title": "She never bled before",
   "teaser": "Ten weeks after a birth a 33-year-old woman has blue-black patches as big as plates. Her thigh is hard. Her husband has already been questioned. One laboratory value has been ignored.",
   "specialty": "Haematology",
   "hue": 348,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Lonely APTT",
   "diagnosis": "Antibodies against her own clotting factor VIII (acquired haemophilia A)",
   "patient": "Woman, 33 years, 53 kg, 10 weeks after birth",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "112",
    "BP": "104/64",
    "Temp": "36.8 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One injection into the muscle, one small cut, and she may bleed to death."
   },
   "objectives": [
    {
     "t": "Notice the one abnormal value",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect her from needles and knives",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the bleeding AND the antibody",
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
   "intro": "<p>For two weeks <b>huge bruises</b> have come <b>without a blow</b>. Since yesterday her <b>thigh is hard, tight and very painful</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Bleeding earlier, at teeth, periods, births, operations; family; tablets, rat poison, blood thinner; joints; breastfeeding; violence, alone; autoimmune disease",
       "a": "<b>Never bled, not at two births or a tooth; nobody in the family; no tablets; breastfeeding; alone: 'He never hurt me'; joints fine.</b>",
       "k": "key",
       "min": 1,
       "why": "New in an adult: acquired, not inherited. Violence must always be asked about, alone and kindly.",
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
       "t": "Skin, mouth, joints, thigh, foot: pulse, movement, feeling; belly, urine",
       "a": "<b>Large flat bruises on trunk and arms; joints free; thigh tight, stretching the toes hurts terribly; foot pulse there; urine red.</b>",
       "k": "key",
       "min": 1,
       "why": "Joints free and skin full: typical of the acquired form. Tight thigh: the muscle may be dying.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Platelets, INR, APTT",
       "tier": 1,
       "tat": 20,
       "a": "<b>Platelets 260,000; INR 1.0; APTT 84 seconds (normal to 36).</b>",
       "k": "key",
       "why": "Only the APTT is long. This lonely value is the diagnosis' door.",
       "sec": "invest"
      },
      {
       "t": "Mixing test: her plasma with normal plasma, after 2 hours",
       "tier": 1,
       "tat": 45,
       "a": "<b>APTT stays long.</b>",
       "k": "key",
       "why": "A missing factor would be corrected. So something blocks it.",
       "sec": "invest"
      },
      {
       "t": "Factor VIII and Bethesda titre; lupus anticoagulant",
       "tier": 2,
       "tat": 60,
       "a": "<b>Factor VIII 2%; inhibitor 28 units; no lupus anticoagulant.</b>",
       "k": "key",
       "why": "Proof. It may have to go abroad: do not wait for it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The lonely value",
     "q": "Big bruises, platelets and INR normal, APTT 84. What do you think of first?",
     "sec": "glance",
     "teach": "Long APTT alone + new bleeding: antibody against factor VIII. Long APTT without bleeding, with clots: lupus anticoagulant.",
     "options": [
      {
       "t": "Acquired haemophilia: antibodies against factor VIII",
       "ok": true,
       "why": "After a birth and in old age it is well known.",
       "ref": "Acquired haemophilia chapter, glance and scenarios"
      },
      {
       "t": "A laboratory mistake",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With these bruises nobody may say that."
      },
      {
       "t": "Violence, and nothing else",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Asked and denied, and it does not lengthen an APTT."
      },
      {
       "t": "Vitamin K deficiency",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then the INR would be long first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hands off",
     "multi": true,
     "q": "What is forbidden from now on? Select all.",
     "sec": "pearls",
     "teach": "No IM injection, no arterial puncture, no central line, no biopsy, no opening of a bruise without factor cover. No aspirin/ibuprofen. Sign over the bed.",
     "options": [
      {
       "t": "Injections into the muscle",
       "ok": true,
       "why": "Each one makes a new deep bleed.",
       "ref": "Acquired haemophilia chapter, Bhutan note and pearls"
      },
      {
       "t": "Opening the bruise without clotting treatment",
       "ok": true,
       "why": "She could bleed to death on the table.",
       "ref": "Acquired haemophilia chapter, scenarios and pearls"
      },
      {
       "t": "Ibuprofen and aspirin",
       "ok": true,
       "why": "They paralyse the platelets as well.",
       "ref": "Acquired haemophilia chapter; STANDARD"
      },
      {
       "t": "Breastfeeding",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is safe. It must only be considered in choosing drugs."
      },
      {
       "t": "A blood sample from the vein",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "With long pressure afterwards it is possible."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop the bleeding",
     "q": "The thigh is bleeding. What stops it?",
     "sec": "glance",
     "teach": "Go around factor VIII: rFVIIa 90 µg/kg = about 4.8 mg every 2–3 h or aPCC (STANDARD). None here: tranexamic acid 1 g × 3 (not with blood in the urine, clots block the ureter; not with aPCC: STANDARD), plasma of little use, referral at once. Watch the thigh hourly.",
     "options": [
      {
       "t": "An agent that bypasses factor VIII (rFVIIa or aPCC), and if there is none, refer her at once",
       "ok": true,
       "why": "The antibody destroys normal factor VIII immediately.",
       "ref": "Acquired haemophilia chapter, glance, scenarios and Bhutan note; dose STANDARD"
      },
      {
       "t": "Vitamin K",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Her INR is normal, so vitamin K brings nothing."
      },
      {
       "t": "Platelets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She has enough platelets. A factor is blocked."
      },
      {
       "t": "Heparin, as the APTT is abnormal",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Long does not mean clotting. It would kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop the antibody",
     "q": "What must begin at the same time?",
     "sec": "glance",
     "teach": "Prednisolone 1 mg/kg = about 50 mg daily at once. Cyclophosphamide or rituximab if very low factor/high titre; while breastfeeding no cyclophosphamide. Search for cancer/autoimmune disease in old people.",
     "options": [
      {
       "t": "Prednisolone about 50 mg daily, today",
       "ok": true,
       "why": "As long as the antibody is there, each day can be deadly. 1 × 53.",
       "ref": "Acquired haemophilia chapter, glance, drugs and populations; dose STANDARD"
      },
      {
       "t": "Nothing: it goes away after birth",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Often yes, but perhaps only after months of bleeding."
      },
      {
       "t": "Cyclophosphamide, while she goes on breastfeeding",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It passes into the milk, and harms the child."
      },
      {
       "t": "Antibiotics",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No germ is involved in this bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "After six weeks factor VIII is 80%. What must she know?",
     "sec": "populations",
     "teach": "Relapse possible: APTT weekly at first, later monthly (STANDARD). Lower steroid slowly. Card. The next pregnancy: plan with a haematologist, check the newborn. Apologise to the husband.",
     "options": [
      {
       "t": "Come back at the first new bruise, carry a card, and plan another pregnancy with a specialist",
       "ok": true,
       "why": "It can return, and the antibody can pass to the baby.",
       "ref": "Acquired haemophilia chapter, populations; follow-up STANDARD"
      },
      {
       "t": "Healed for ever, no checks",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "One in five relapses (STANDARD)."
      },
      {
       "t": "Factor VIII every week for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She now makes it herself again."
      },
      {
       "t": "Never have her teeth treated",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "With a card and planning she can."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Big new bruises + only the APTT long: acquired haemophilia.</b></li><li>No needles into muscle, no knife.</li><li>Bypass factor VIII, and begin steroid the same day.</li><li>Tight thigh: hourly look at foot and muscle.</li></ul>"
  });

  add({
   "id": "shivers-when-the-line-is-flushed-57f",
   "chapter": "central-line-infection",
   "chapterTitle": "Central line (catheter-related) bloodstream infection",
   "title": "Shivers after the flush",
   "teaser": "Each time the line in her neck is flushed, a 57-year-old woman shakes half an hour later. The skin around it looks perfect. 'So it is not the line,' they say.",
   "specialty": "Intensive care / Infectious disease",
   "hue": 168,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Bottles, One Clock",
   "diagnosis": "Blood infection from a line in a large vein",
   "patient": "Woman, 57 years, 49 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "39.1 °C",
    "Pulse": "118",
    "BP": "98/56",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The line that feeds her now feeds the germs as well."
   },
   "objectives": [
    {
     "t": "Prove the source by the clock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know when the line must go",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next one",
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
   "intro": "<p>After bowel surgery she is <b>fed through a line in the neck</b>. She has had it for 14 days. <b>Chills follow each flush</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day of insertion, what for, chills and flush, other sources: wound, lung, urine, belly; valve, allergy, how the line is cared for",
       "a": "<b>Day 14; feeding through it, could eat for three days; cough, urine and wound fine; dressing last changed eight days ago; no valve; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "She has been able to eat for three days. Nobody asked whether she still needs it.",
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
       "t": "Skin around the line, tunnel, neck and arm swelling, heart, wound, belly, lungs, eyes",
       "a": "<b>Skin clean; arm not swollen; no murmur; belly soft; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "A clean skin excludes nothing: in most, the skin looks normal.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Two blood cultures at the SAME time: from the line AND from an arm vein, same amount",
       "tier": 1,
       "tat": 20,
       "a": "<b>Line positive after 9 h, arm after 13 h. Both Staphylococcus aureus.</b>",
       "k": "key",
       "why": "Two hours or more earlier in the line: the line is the source.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine, blood count",
       "tier": 1,
       "tat": 15,
       "a": "<b>Lactate 3.1; creatinine 1.3; white cells 17,000.</b>",
       "k": "key",
       "why": "She is on the way to shock.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 2,
       "tat": 30,
       "a": "<b>Valves clean.</b>",
       "k": "key",
       "why": "With this germ everyone needs one.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clean skin",
     "q": "The skin around the line is perfect. Does this exclude the line?",
     "sec": "presentation",
     "teach": "No. Redness/pus only in few. Chills with the flush is the strongest hint.",
     "options": [
      {
       "t": "No: chills after the flush point to the line",
       "ok": true,
       "why": "Germs sit inside the tube, not on the skin.",
       "ref": "Central line infection chapter, presentation"
      },
      {
       "t": "Yes, look elsewhere",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She would get worse with each flush."
      },
      {
       "t": "Yes, it is a reaction to food",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The chills come with every flush, even without feeding."
      },
      {
       "t": "Only an X-ray can tell",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It shows where the line lies, not germs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two bottles",
     "q": "How do you prove that the line is the source?",
     "sec": "glance",
     "teach": "Same time, same volume, label place + time, BEFORE antibiotics. Line at least 2 h earlier: source. Tip only after removal.",
     "options": [
      {
       "t": "Cultures from the line and from an arm vein at the same time, and compare the hours",
       "ok": true,
       "why": "Where there are more germs, the bottle turns positive earlier.",
       "ref": "Central line infection chapter, glance and invest"
      },
      {
       "t": "One culture from the line only",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It cannot tell a dirty tap from ill blood."
      },
      {
       "t": "A swab of the healthy skin",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It finds skin germs, and confuses."
      },
      {
       "t": "Cultures after three days of antibiotics",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Then nothing would grow any more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "q": "Lactate 3.1, BP 98/56. Which antibiotic before the result?",
     "sec": "manage",
     "teach": "Vancomycin 25 mg/kg = about 1.2 g (STANDARD) + piperacillin-tazobactam 4.5 g. Fungus drug as well: feeding by vein + very ill + Candida found. Fluid 30 mL/kg = about 1.5 L.",
     "options": [
      {
       "t": "Vancomycin plus piperacillin-tazobactam, within the hour, and fluid",
       "ok": true,
       "why": "She is very ill, and skin and bowel germs are both possible.",
       "ref": "Central line infection chapter, glance and manage; dose STANDARD"
      },
      {
       "t": "Wait for the germ's name",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "In shock each hour costs lives."
      },
      {
       "t": "Amoxicillin by mouth",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is too weak, and not absorbed safely."
      },
      {
       "t": "Vancomycin 12 g",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Does the line go?",
     "multi": true,
     "q": "In which situations must the line come out? Select all.",
     "sec": "glance",
     "teach": "Out: S. aureus, Pseudomonas, Candida, shock, pus along the tunnel, still positive after 72 h, valve/clot infected, no longer needed. Can sometimes stay (long-term line + harmless skin germ): antibiotic lock.",
     "options": [
      {
       "t": "Staphylococcus aureus in both cultures",
       "ok": true,
       "why": "If it stays, relapse and a valve infection follow.",
       "ref": "Central line infection chapter, glance, scenarios and pearls"
      },
      {
       "t": "Candida, a yeast",
       "ok": true,
       "why": "It clings to the plastic. Also look into the eyes.",
       "ref": "Central line infection chapter, manage and scenarios"
      },
      {
       "t": "She no longer needs it",
       "ok": true,
       "why": "The best line is the one that is out.",
       "ref": "Central line infection chapter; STANDARD"
      },
      {
       "t": "One of four bottles with a harmless skin germ, and she is well",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is probably a dirty sample: repeat it."
      },
      {
       "t": "Always after 7 days, even without a sign",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Changing by the calendar prevents nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "Now S. aureus is known: cloxacillin IV for at least 14 days. What prevents the next case on the ward?",
     "sec": "glance",
     "teach": "Bundle: hands, full cover, chlorhexidine skin wash, best place, dressing every 7 days or when loose, scrub the tap 15 seconds, and ask EVERY DAY 'does she still need it?'",
     "options": [
      {
       "t": "A checklist for insertion, a clean tap each time, and the daily question, 'Is it still needed?'",
       "ok": true,
       "why": "Wards with it have hardly any such infection left.",
       "ref": "Central line infection chapter, glance and Bhutan note; items STANDARD"
      },
      {
       "t": "Antibiotics for everyone with a line",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It breeds resistant germs, and prevents little."
      },
      {
       "t": "Touch the line only with one hand",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is the washing that counts."
      },
      {
       "t": "Tell the nurse off",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "People hide what is punished. Systems prevent."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Chills after the flush: the line, even if the skin is clean.</b></li><li>Culture from line and arm together: 2 hours earlier = source.</li><li>Out with S. aureus, Candida, shock, or no longer needed.</li><li>Ask every day: is it still needed?</li></ul>"
  });

  add({
   "id": "breathes-better-lying-down-51m",
   "chapter": "hepatopulmonary-syndrome",
   "chapterTitle": "Hepatopulmonary syndrome and portopulmonary hypertension",
   "title": "He lies down to breathe",
   "teaser": "Most breathless people sit up. This 51-year-old man lies down to breathe. His belly water was drained, his lungs are clear on X-ray, and his oxygen is still low.",
   "specialty": "Hepatology / Respiratory",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measure Him Standing",
   "diagnosis": "Widened lung vessels from liver disease (hepatopulmonary syndrome)",
   "patient": "Man, 51 years, 57 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "93% lying, 84% standing",
    "RR": "22",
    "Pulse": "92",
    "BP": "106/62"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It is overlooked for years, although a finger clip can find it."
   },
   "objectives": [
    {
     "t": "Measure in two positions",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it with a simple bubble test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know which lung problem allows a new liver",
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
   "intro": "<p>He has <b>scarred liver</b>. For months he has been <b>breathless when he sits or stands</b>, and better lying flat.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Position, belly water, cough, smoking, heart, clots, liver cause, alcohol, bleeding, tablets, TB",
       "a": "<b>Better lying; belly drained, no better; no cough; never smoked; hepatitis B, treated; no alcohol; takes propranolol; no TB.</b>",
       "k": "key",
       "min": 1,
       "why": "Draining did not help. So the belly is not the reason.",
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
       "t": "Fingers, lips, skin, chest, heart, legs, belly, awareness; oxygen lying and after 2 minutes standing",
       "a": "<b>Clubbed fingers; blue lips on standing; many spider veins; lungs clear; heart quiet; little belly water; 93% to 84%.</b>",
       "k": "key",
       "min": 1,
       "why": "Clubbing + spider veins + a fall on standing: almost certain.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas sitting, room air",
       "tier": 1,
       "tat": 15,
       "a": "<b>pO₂ 56; gap between air sac and blood 45 mmHg (normal under 15).</b>",
       "k": "key",
       "why": "It shows how severe it is: under 60 is severe.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound with shaken salt water",
       "tier": 1,
       "tat": 30,
       "a": "<b>Bubbles on the left after 4–5 heartbeats.</b>",
       "k": "key",
       "why": "Within 3 beats: a hole in the heart. Later: through wide lung vessels.",
       "sec": "invest"
      },
      {
       "t": "The same ultrasound: pressure in the lung artery",
       "tier": 1,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "High pressure would be the other liver-lung disease, with other rules.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, lung function",
       "tier": 2,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It excludes the common lung diseases.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The position",
     "q": "Oxygen falls from 93 to 84% on standing. What does it tell you?",
     "sec": "presentation",
     "teach": "Vessels at the bottom of the lung are too wide. Standing: more blood runs there, too fast to pick up oxygen.",
     "options": [
      {
       "t": "Blood runs through widened vessels at the bottom of the lung without taking up oxygen",
       "ok": true,
       "why": "Lying down spreads the blood more evenly.",
       "ref": "Hepatopulmonary chapter, glance, scenarios and presentation"
      },
      {
       "t": "Heart failure",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It would be worse lying down."
      },
      {
       "t": "The clip is loose",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is the same every time, on every finger."
      },
      {
       "t": "Fear",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Fear does not make lips blue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The belly",
     "q": "'It is the belly water,' says the ward round. What do you answer?",
     "sec": "pearls",
     "teach": "Check: after draining no better + falls on standing = look further. Belly water, water around the lung, clot, infection: exclude first.",
     "options": [
      {
       "t": "'It was drained, and he is no better. Let us do the bubble test'",
       "ok": true,
       "why": "The ready explanation has already failed.",
       "ref": "Hepatopulmonary chapter, ddx and pearls"
      },
      {
       "t": "'Then drain more'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would not help his lungs, and could harm his kidneys."
      },
      {
       "t": "'Then a higher dose of furosemide'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He would become dry, and still breathless."
      },
      {
       "t": "'He must learn to live with it'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A new liver could heal him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Read the bubbles",
     "q": "Bubbles appear in the left heart after 4–5 beats. What would it mean if they came within 2 beats?",
     "sec": "scenarios",
     "teach": "Within 3 beats: hole between the atria. After 3–6: lung vessels (HPS). None: normal.",
     "options": [
      {
       "t": "A hole in the heart wall",
       "ok": true,
       "why": "They would take the short cut in the heart, not the way through the lung.",
       "ref": "Hepatopulmonary chapter, ddx and scenarios"
      },
      {
       "t": "A clot in the lung",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The bubbles would not get through at all."
      },
      {
       "t": "A normal finding",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Bubbles never belong in the left heart."
      },
      {
       "t": "A worse liver",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The time does not measure the liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cure",
     "q": "What can heal him, and what helps until then?",
     "sec": "glance",
     "teach": "Oxygen day and night if under 88–90% / pO₂ under 60; new liver (abroad): lungs usually recover in 6–12 months (STANDARD). Severe low oxygen moves him up the list.",
     "options": [
      {
       "t": "Oxygen now, and early referral for a new liver",
       "ok": true,
       "why": "With the new liver the vessels narrow again.",
       "ref": "Hepatopulmonary chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Asthma sprays",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "His airways are not narrow."
      },
      {
       "t": "Blood thinners",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "There is no clot, and he bleeds easily."
      },
      {
       "t": "A new lung",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The lung is not the cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other one",
     "multi": true,
     "q": "In the bed beside him: liver disease, breathless, pressure in the LUNG ARTERY 60 mmHg. What is true for this man? Select all.",
     "sec": "manage",
     "teach": "Portopulmonary hypertension: vessels too narrow. Right heart catheter, stop beta-blocker, sildenafil etc. High pressure can make a new liver deadly: treat first.",
     "options": [
      {
       "t": "A heart catheter must confirm it before a new liver",
       "ok": true,
       "why": "He could die on the table.",
       "ref": "Hepatopulmonary chapter, scenarios, manage and pearls"
      },
      {
       "t": "His beta-blocker should be stopped",
       "ok": true,
       "why": "It weakens a heart that must push against pressure.",
       "ref": "Hepatopulmonary chapter, manage and pearls"
      },
      {
       "t": "Drugs that lower lung pressure, such as sildenafil",
       "ok": true,
       "why": "They can make a new liver possible at all.",
       "ref": "Hepatopulmonary chapter, manage and drugs"
      },
      {
       "t": "It is the same disease",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "One has vessels too wide, the other too narrow."
      },
      {
       "t": "A new liver tomorrow, without tests",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This is exactly the mistake that kills."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Liver disease and breathless: oxygen lying AND standing.</b></li><li>It falls on standing: bubble test. Late bubbles prove it.</li><li>Oxygen and referral for a new liver.</li><li>High pressure in the lung artery is the other disease: stop the beta-blocker, catheter.</li></ul>"
  });

  add({
   "id": "stone-pain-without-a-stone-66m",
   "chapter": "renal-infarction",
   "chapterTitle": "Acute renal infarction",
   "title": "Stone pain, but no stone",
   "teaser": "A 66-year-old man has had sudden pain in his left side for five hours. Ultrasound shows no stone. 'Then it has passed,' says the doctor. In his bag lie blood thinners he stopped a month ago.",
   "specialty": "Emergency / Nephrology",
   "hue": 264,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Stone, Think Clot",
   "diagnosis": "Clot in the kidney artery (renal infarction)",
   "patient": "Man, 66 years, 62 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "178/102",
    "Pulse": "108, irregular",
    "Temp": "37.7 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A kidney without blood dies within hours. The next clot may go to the brain."
   },
   "objectives": [
    {
     "t": "Doubt the 'passed' stone",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask for the right scan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the kidney and the source",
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
   "intro": "<p><b>Sudden, steady pain in the left side</b> since morning, with vomiting. <b>Painkillers hardly help.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, waves or steady, earlier stones, heartbeat, blood thinner and why stopped, fever, legs, bowel, chest and back pain, one or two kidneys",
       "a": "<b>From one second to the next; steady; never a stone; irregular heartbeat for four years; stopped apixaban a month ago, as he felt well; two kidneys; chest and back free.</b>",
       "k": "key",
       "min": 1,
       "why": "Irregular pulse without a blood thinner: this is the source of the clot.",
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
       "t": "Pulse, heart sounds, belly, side, all leg pulses, both arms, nerves",
       "a": "<b>Irregular; soft belly; side only a little sore; leg pulses there; arms equal; speech and strength normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Strong pain, little finding: typical of a blocked vessel. Arms equal: against a torn aorta.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "LDH",
       "tier": 1,
       "tat": 20,
       "a": "<b>1,340 U/L (normal under 250).</b>",
       "k": "key",
       "why": "A cheap test: with a stone it is normal.",
       "sec": "invest"
      },
      {
       "t": "Urine, creatinine",
       "tier": 1,
       "tat": 15,
       "a": "<b>Some blood; creatinine 1.5 mg/dL.</b>",
       "k": "key",
       "why": "Blood in the urine does NOT prove a stone.",
       "sec": "invest"
      },
      {
       "t": "CT WITH contrast",
       "tier": 1,
       "tat": 30,
       "a": "<b>Large wedge without blood in the left kidney, clot in one branch.</b>",
       "k": "key",
       "why": "CT for stones, without contrast, would look normal.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 3,
       "a": "<b>Atrial fibrillation.</b>",
       "k": "key",
       "why": "It shows where the clot came from.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'It has passed'",
     "q": "No stone is seen, but the pain goes on for five hours. What do you think?",
     "sec": "pearls",
     "teach": "No stone + pain goes on + irregular pulse: kidney or bowel clot, torn aorta. LDH, contrast CT.",
     "options": [
      {
       "t": "A stone that has passed no longer hurts: look for a clot",
       "ok": true,
       "why": "And his heart is a source of clots.",
       "ref": "Renal infarction chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "It passed, so home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would lose the kidney at home."
      },
      {
       "t": "A small stone, more painkillers",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "LDH of 1,340 does not come from a stone."
      },
      {
       "t": "A muscle strain",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not begin within a second, with vomiting."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which CT",
     "q": "You order a CT. What must be on the form?",
     "sec": "invest",
     "teach": "'With contrast: clot in the kidney artery? Bowel? Aorta?' Creatinine 1.5 is no reason to wait.",
     "options": [
      {
       "t": "'With contrast. Question: clot in the kidney artery'",
       "ok": true,
       "why": "Without contrast a dead kidney looks normal.",
       "ref": "Renal infarction chapter, glance, invest and pearls"
      },
      {
       "t": "'Without contrast: stone?'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would be reported as normal, and falsely calm you."
      },
      {
       "t": "'In two weeks'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The kidney has only hours, not weeks."
      },
      {
       "t": "'Not possible, creatinine 1.5'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The danger of the clot is far greater."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "The CT shows the clot in one branch. What does he get now? Select all.",
     "sec": "manage",
     "teach": "Heparin at once: enoxaparin 1 mg/kg = 60 mg every 12 h, or unfractionated 80 units/kg (STANDARD). Morphine. Pressure down gently. Main artery/only kidney within hours: remove the clot by catheter.",
     "options": [
      {
       "t": "Heparin in full dose, now",
       "ok": true,
       "why": "It stops the clot growing, and the next one coming.",
       "ref": "Renal infarction chapter, manage; dose STANDARD"
      },
      {
       "t": "Morphine in small doses against pain",
       "ok": true,
       "why": "He needs relief, and ibuprofen would harm the kidney.",
       "ref": "Renal infarction chapter, drugs"
      },
      {
       "t": "A call to the vessel specialist",
       "ok": true,
       "why": "Early, a clot can sometimes be pulled out.",
       "ref": "Renal infarction chapter, glance and manage"
      },
      {
       "t": "Remove the kidney today",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The other part is alive, and may recover."
      },
      {
       "t": "Two litres of water to flush the stone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "There is no stone that could be flushed out."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The only kidney",
     "q": "Another man has only ONE kidney, the same pain, and has passed no urine for four hours. What is different?",
     "sec": "scenarios",
     "teach": "One kidney or both sides + no urine: catheter/surgery within the hour, helicopter. Heparin on the way.",
     "options": [
      {
       "t": "Everything: open the artery at once, by catheter or surgery",
       "ok": true,
       "why": "It decides about dialysis for life.",
       "ref": "Renal infarction chapter, manage, populations and scenarios"
      },
      {
       "t": "Nothing: heparin is enough",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It keeps clots from growing, but opens too slowly."
      },
      {
       "t": "A bladder catheter, and wait",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The bladder is empty, as no urine is made."
      },
      {
       "t": "Furosemide in high dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Without blood no drug reaches the kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "q": "He recovers. He asks, 'I feel no palpitations. Why tablets?' What do you say?",
     "sec": "manage",
     "teach": "Atrial fibrillation + clot: blood thinner for life (apixaban 5 mg × 2, dose by age, weight, kidney). Pressure, pulse. Look for other causes if no fibrillation: aorta, APS, vessel disease.",
     "options": [
      {
       "t": "'Your heartbeat makes clots without a sound. One went to the kidney. The next could go to the brain. The tablet prevents it, for life'",
       "ok": true,
       "why": "He can now imagine it, and will take it.",
       "ref": "Renal infarction chapter, manage and pearls; wording STANDARD"
      },
      {
       "t": "'For three months, then you are free'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The heartbeat stays, and so does the danger."
      },
      {
       "t": "'Aspirin is enough'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It protects badly against such clots."
      },
      {
       "t": "'Only when you feel your heart'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He never feels it, and clots come silently."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Side pain, no stone, irregular pulse: a clot in the kidney.</b></li><li>LDH high. CT WITH contrast.</li><li>Heparin at once. One kidney or no urine: open the artery.</li><li>Blood thinner for life.</li></ul>"
  });

  add({
   "id": "pain-before-the-skin-turns-black-58f",
   "chapter": "calciphylaxis",
   "chapterTitle": "Calciphylaxis (calcific uraemic arteriolopathy)",
   "title": "Her thighs burn like fire",
   "teaser": "A 58-year-old woman on dialysis screams when the sheet touches her thighs. The skin is only marbled purple. She has had two courses of antibiotics for 'skin infection'.",
   "specialty": "Nephrology / Palliative care",
   "hue": 288,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stop the Warfarin",
   "diagnosis": "Calcium in the skin vessels of a dialysis patient (calciphylaxis)",
   "patient": "Woman, 58 years, 74 kg, on dialysis for six years",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "98",
    "BP": "132/76",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Half of these patients die within a year, mostly of infected wounds."
   },
   "objectives": [
    {
     "t": "Recognise pain that is too great",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Remove what feeds it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat pain and speak honestly",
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
   "intro": "<p>For three weeks she has had <b>hard, purple, terribly painful patches</b> on both thighs. One is <b>turning black</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, antibiotics and effect, warfarin and why, calcium tablets, vitamin D, dialysis missed, injections into the skin, fever, weight, diabetes",
       "a": "<b>Pain 10 of 10 before the skin changed; two antibiotics without effect; warfarin for irregular heartbeat; calcium carbonate and active vitamin D for years; insulin into the thighs.</b>",
       "k": "key",
       "min": 1,
       "why": "Warfarin, calcium, vitamin D: three things that feed it.",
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
       "t": "Skin, hardness, warmth, both sides, foot pulses, toes, crackling",
       "a": "<b>Net-like purple pattern, hard like wood; black star-shaped centre of 4 cm on the left; both sides; not hot; foot pulses strong; no crackling.</b>",
       "k": "key",
       "min": 1,
       "why": "Infection is warm and on one side. Foot pulses strong: not the large arteries.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium, phosphate, PTH, ALP, albumin, INR",
       "tier": 1,
       "tat": 20,
       "a": "<b>Calcium 10.6; phosphate 8.1 mg/dL; PTH 980 pg/mL; INR 2.6.</b>",
       "k": "key",
       "why": "Each one is a screw that you can turn.",
       "sec": "invest"
      },
      {
       "t": "CRP, blood culture, wound swab",
       "tier": 1,
       "tat": 20,
       "a": "<b>CRP 48; no germ in the blood.</b>",
       "k": "key",
       "why": "An infected wound is what kills. Look each day.",
       "sec": "invest"
      },
      {
       "t": "Skin sample",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not done: the picture is clear.</b>",
       "k": "key",
       "why": "The cut might never heal.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not an infection",
     "q": "What speaks against 'skin infection'?",
     "sec": "pearls",
     "teach": "Pain far greater than the look, both sides, hard, net-like, dialysis, no effect of two antibiotics.",
     "options": [
      {
       "t": "Pain out of all proportion, on both sides, hard and net-like, in a woman on dialysis",
       "ok": true,
       "why": "The skin is dying for lack of blood.",
       "ref": "Calciphylaxis chapter, glance, presentation and pearls"
      },
      {
       "t": "Nothing: give a third antibiotic",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Two have failed, and the time is lost."
      },
      {
       "t": "She is sensitive to pain",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It hurts because tissue is dying."
      },
      {
       "t": "The purple colour proves a blow",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "No blow makes such a pattern."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Take away",
     "multi": true,
     "q": "What do you stop or change today? Select all.",
     "sec": "manage",
     "teach": "Warfarin out: other thinner (apixaban with care, heparin). Calcium tablets out: sevelamer. Vitamin D out. No injections into thighs/belly: other places. Iron/steroid only if needed (STANDARD).",
     "options": [
      {
       "t": "Warfarin: change to another blood thinner",
       "ok": true,
       "why": "It takes away the protection against calcium in vessels.",
       "ref": "Calciphylaxis chapter, glance, manage and pearls"
      },
      {
       "t": "Calcium tablets: change to sevelamer",
       "ok": true,
       "why": "They carry the calcium that settles in the vessels.",
       "ref": "Calciphylaxis chapter, manage and drugs"
      },
      {
       "t": "Active vitamin D",
       "ok": true,
       "why": "It raises calcium and phosphate.",
       "ref": "Calciphylaxis chapter, manage"
      },
      {
       "t": "Insulin",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She needs it. Only inject it elsewhere."
      },
      {
       "t": "Dialysis",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She needs more of it, not less."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pain",
     "q": "She has pain 10 of 10, and no kidney function. Which strong painkiller?",
     "sec": "manage",
     "teach": "Fentanyl or hydromorphone (no build-up). Morphine builds up: jerks, breathing stops. Before each dressing an extra dose 20 minutes ahead. Nerve drug: gabapentin 100 mg after dialysis (STANDARD).",
     "options": [
      {
       "t": "Fentanyl or hydromorphone, and an extra dose before each dressing",
       "ok": true,
       "why": "They do not build up without kidneys.",
       "ref": "Calciphylaxis chapter, manage; gabapentin dose STANDARD"
      },
      {
       "t": "Morphine slow-release in high doses",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Its products build up, and could stop her breathing."
      },
      {
       "t": "Ibuprofen",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It raises bleeding, and is far too weak."
      },
      {
       "t": "Paracetamol only",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For 10 of 10 this is no treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More",
     "q": "What else may slow the disease?",
     "sec": "manage",
     "teach": "Longer/more dialysis, phosphate down, PTH down (cinacalcet, surgery), sodium thiosulfate IV after dialysis 12.5–25 g (STANDARD; weak proof), good food, gentle wound care, remove only dead and wet tissue.",
     "options": [
      {
       "t": "More dialysis, lower phosphate and PTH, good wound care, and sodium thiosulfate if available",
       "ok": true,
       "why": "No single drug heals. Many small steps can.",
       "ref": "Calciphylaxis chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Cut out all purple skin at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "New wounds would not heal."
      },
      {
       "t": "High-dose steroid",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It feeds infection, and does not remove calcium."
      },
      {
       "t": "Ice on the thighs",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It narrows the last open vessels."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The honest talk",
     "q": "She asks, 'Will it get better?' What do you say?",
     "sec": "glance",
     "teach": "Honest + accompany: 'It is serious. Some wounds heal, many people die within a year. We will treat pain at once. What matters most to you?' Palliative team from the beginning, not at the end.",
     "options": [
      {
       "t": "'It is a serious illness. We will do what slows it, and treat your pain today. What matters most to you?'",
       "ok": true,
       "why": "Truth, a plan and a question: that is respect.",
       "ref": "Calciphylaxis chapter, glance, Bhutan note and scenarios; wording STANDARD"
      },
      {
       "t": "'It will be fine'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She would lose the time to decide things."
      },
      {
       "t": "'Ask at the next dialysis'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She asked today, and deserves an answer today."
      },
      {
       "t": "Speak only with her son",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is her life, and she asked you herself."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Dialysis + hard, net-like, terribly painful skin = calciphylaxis, not infection.</b></li><li>Stop warfarin, calcium and vitamin D.</li><li>Fentanyl, not morphine. More dialysis.</li><li>Palliative care from the first day.</li></ul>"
  });
})();
