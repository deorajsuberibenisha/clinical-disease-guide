/* Clinical Quest cases, set 574 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-bride-who-forgot-the-date-27f",
   "chapter": "susac-syndrome",
   "chapterTitle": "Susac syndrome",
   "title": "The bride who forgot the date",
   "teaser": "She asks for the third time what day it is. Her fiancé says, 'She's nervous because of the wedding.' The psychiatrist writes 'stress reaction', the MRI 'typical of multiple sclerosis'. Only the little sister is annoyed: 'She never listens to me any more! But only when Dad's talking. Me she hears.'",
   "specialty": "Brain, eye and ear",
   "hue": 268,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Joins Brain, Eye and Ear",
   "diagnosis": "Susac syndrome",
   "patient": "Woman, 27 years, 55 kg",
   "setting": "Neurology ward, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "80",
    "BP": "118/74",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Father's voice is deep, sister's is high. She only loses the deep notes. That's rare, and it's the key: three organs with the finest little vessels of all: brain, back of the eye, inner ear. If all three complain within weeks, they have one common enemy."
   },
   "objectives": [
    {
     "t": "Collect three organs from three specialties",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell the picture from multiple sclerosis",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat hard and early, before sight and hearing are gone",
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
   "intro": "<p><b>Headache for five weeks, for two weeks forgetful and changed.</b> <b>'A piece is missing' in the left eye since Monday.</b> Hums in the right ear.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HEADACHE new?; memory, character, walking, urine; EYE: a dark piece, flicker, one or both; EAR: deep tones, humming, spinning; since when each?; fits, weakness, numbness; rash, joints, mouth sores (lupus, Behçet); clots, miscarriages; contraceptive pill; fever; drugs; pregnant?; earlier depression",
       "a": "<b>Headache first, then humming, then forgetting, then the eye; no rash, no joints; no pill; not pregnant; never mentally ill before.</b>",
       "k": "key",
       "min": 1,
       "why": "Everything in five weeks, in one direction. Stress doesn't keep such order.",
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
       "t": "Day, place, three words after 5 minutes, clock; WALK heel to toe; EACH eye alone: fields, sharpness; back of the eye with wide pupil; tuning fork, whisper DEEP and high; reflexes; skin, mouth, joints, pressure, heart murmur",
       "a": "<b>One of three words; walks unsteadily; left eye: lower corner missing; right ear: hears whispers, but not a deep hum; reflexes lively.</b>",
       "k": "key",
       "min": 1,
       "why": "A missing corner with sharp sight: a small branch of the artery at the back of the eye is closed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the brain, with side view through the middle",
       "tier": 2,
       "tat": 60,
       "a": "<b>Several round 'snowballs' in the MIDDLE of the bridge between the halves of the brain; spots in the deep.</b>",
       "k": "key",
       "why": "Multiple sclerosis eats at the EDGE of the bridge from below. In the middle: Susac.",
       "sec": "invest"
      },
      {
       "t": "Dye pictures of the back of the eye, BOTH eyes",
       "tier": 2,
       "tat": 60,
       "a": "<b>Left: two small arteries closed; right, too, a leaking spot in a wall, without complaints.</b>",
       "k": "key",
       "why": "It sees what the patient hasn't noticed yet. Repeat it, it's the best measure.",
       "sec": "invest"
      },
      {
       "t": "Hearing test",
       "tier": 1,
       "tat": 30,
       "a": "<b>Right: deep and middle tones −45 decibels; left normal.</b>",
       "k": "key",
       "why": "Age and noise take the high notes. Here the deep ones are missing.",
       "sec": "invest"
      },
      {
       "t": "Spinal fluid",
       "tier": 2,
       "tat": 120,
       "a": "<b>Protein 1.6 g/L; 9 cells; no oligoclonal bands.</b>",
       "k": "key",
       "why": "High protein without bands speaks against multiple sclerosis.",
       "sec": "invest"
      },
      {
       "t": "ANA, clotting antibodies, HIV, syphilis, echo",
       "tier": 1,
       "tat": 2880,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Lupus, clots, syphilis and heart valves can imitate the picture.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One name",
     "q": "Headache with forgetting, a missing corner in the eye, deep tones gone. What connects this?",
     "sec": "glance",
     "teach": "BRAIN + EYE + EAR = SUSAC. ALL three at the beginning only in 13–30%: with TWO look for the third YOURSELF: hearing test + dye pictures of BOTH eyes. WOMEN 20–40. ALSO: lupus, clotting antibodies, SYPHILIS (always test!), Behçet, Cogan, MS, vessel inflammation. 'PSYCHIATRIC' with headache, new: MRI first.",
     "options": [
      {
       "t": "An inflammation of the smallest vessels in brain, eye and ear: Susac syndrome",
       "ok": true,
       "why": "The little sister had made the ear diagnosis.",
       "ref": "Susac chapter, glance (triad), subtitle (only 13–30% have full triad)"
      },
      {
       "t": "Wedding stress",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Stress doesn't close an artery in the eye."
      },
      {
       "t": "Multiple sclerosis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The spots are in the middle of the bridge, and the ear doesn't fit."
      },
      {
       "t": "Migraine with aura",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "An aura goes after an hour. The corner has been missing since Monday."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How hard?",
     "q": "What do you begin, and when?",
     "sec": "manage",
     "teach": "TODAY, don't wait for the third organ: METHYLPREDNISOLONE 1 g i.v. × 3–5 DAYS, then PREDNISOLONE 1 mg/kg = 55 mg. + IVIG 2 g/kg = 110 g over 2–5 days. SEVERE (as here: brain + eye): + CYCLOPHOSPHAMIDE or RITUXIMAB early. LATER mycophenolate. + ASPIRIN 75–100 mg. BEFORE: TB, hepatitis B, worms (ivermectin). STOMACH, bones, Pneumocystis.",
     "options": [
      {
       "t": "Methylprednisolone 1 g daily today, immunoglobulin with it, and a stronger medicine this week",
       "ok": true,
       "why": "Whoever begins gently loses sight, hearing or memory.",
       "ref": "Susac chapter, glance (early aggressive immunosuppression), manage, bt note; doses STANDARD"
      },
      {
       "t": "Prednisolone 20 mg and check in four weeks",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In four weeks she may be deaf."
      },
      {
       "t": "Interferon for multiple sclerosis",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The wrong illness, it can get worse."
      },
      {
       "t": "Only aspirin, since arteries are closed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The clot is the consequence, not the cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before cyclophosphamide",
     "multi": true,
     "q": "She's to receive cyclophosphamide. She wants children. What do you do before? Select all that apply.",
     "sec": "drugs",
     "teach": "CYCLOPHOSPHAMIDE can take the FERTILITY: talk BEFORE; injection to rest the ovaries (GnRH), eggs (if time), or RITUXIMAB instead. PREGNANCY TEST; contraception: NO oestrogen (vessels!): coil/implant. BLADDER: drink, mesna. PNEUMOCYSTIS: cotrimoxazole. HEPATITIS B, HIV, TB. BLOOD count day 10–14. Fever = come.",
     "options": [
      {
       "t": "Pregnancy test, and an open talk about fertility; ask whether rituximab would be possible instead",
       "ok": true,
       "why": "She's a bride. Nobody may skip that question.",
       "ref": "Susac chapter, manage (cyclophosphamide or rituximab); fertility STANDARD (EULAR)"
      },
      {
       "t": "Test for hepatitis B, HIV and tuberculosis, and treat worms",
       "ok": true,
       "why": "What's asleep mustn't be woken.",
       "ref": "Immunosuppression screening STANDARD; Eosinophilia chapter (ivermectin before steroids)"
      },
      {
       "t": "Contraception without oestrogen: hormone coil or implant",
       "ok": true,
       "why": "Oestrogen makes clots, and arteries are already closed.",
       "ref": "Contraception STANDARD (WHO MEC); Susac chapter, populations"
      },
      {
       "t": "The combined pill, that's the simplest",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Simple, and dangerous for these vessels."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day twelve",
     "q": "She knows the date again. But the ear: since this morning the left one hums as well. MRI better. What do you do?",
     "sec": "complications",
     "teach": "THREE organs run at DIFFERENT speeds: MRI better ≠ all better. NEW ear/eye = ACTIVE: raise treatment AT ONCE: methylprednisolone again + next step; EAR: injection of cortisone through the eardrum in addition. HEARING lost rarely returns: DAYS. HEARING TEST weekly at first, dye pictures every 4 weeks at first.",
     "options": [
      {
       "t": "Hearing test today, methylprednisolone again, and strengthen the treatment",
       "ok": true,
       "why": "The brain has healed and the ear is burning. Both count.",
       "ref": "Susac chapter, subtitle (delay risks irreversible deafness), manage; escalation STANDARD (expert consensus)"
      },
      {
       "t": "Nothing, the MRI is better",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The MRI can't hear. The hearing test can."
      },
      {
       "t": "Ear drops",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The inflammation is in the inner ear."
      },
      {
       "t": "Reduce the cortisone, it causes the humming",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Then the second ear falls silent."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The wedding",
     "q": "Eight months later. She's marrying on Saturday, wears a small hearing aid under her hair. What's the plan for the coming years?",
     "sec": "followup",
     "teach": "TREATMENT ≥ 2 YEARS, reduce SLOWLY, one medicine at a time, checking EYE pictures + hearing before every step. MOST quieten down in 1–4 years; relapse possible for a long time, also in PREGNANCY: plan together, mycophenolate off ≥ 6 WEEKS before. HEARING aid, later cochlear implant works well. MOOD, memory training, work. CARD.",
     "options": [
      {
       "t": "At least two years of treatment, before each reduction eye pictures and a hearing test, and plan a pregnancy together",
       "ok": true,
       "why": "She came with a list. In her own handwriting.",
       "ref": "Susac chapter, followup, populations (pregnancy flares), manage (maintenance)"
      },
      {
       "t": "Stop everything, she's well",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Well THANKS to the medicines."
      },
      {
       "t": "Never children",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With planning, it's possible for many."
      },
      {
       "t": "MRI once a year is enough",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It sees one of three organs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Joins brain, eye and ear.</b></li><li>New headache with forgetfulness, a missing piece of vision, deep tones gone: Susac.</li><li>The full trio is rare at first. With two, look for the third yourself.</li><li>Snowballs in the middle of the bridge of the brain, not at the edge.</li><li>High-dose cortisone, immunoglobulin and a stronger medicine at once. The ear won't wait.</li></ul>"
  });

  add({
   "id": "the-sore-throat-that-never-ended-13f",
   "chapter": "c3-glomerulopathy",
   "chapterTitle": "C3 glomerulopathy (C3 glomerulonephritis and dense deposit disease)",
   "title": "The sore throat that never ended",
   "teaser": "In June she had a sore throat, then cola-coloured urine and a swollen face. 'After streptococci, it heals by itself,' everyone said, and usually they'd be right. It's December. The face is slim again. But in the laboratory, one single number hasn't gone home.",
   "specialty": "Children and kidney",
   "hue": 192,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counts Twelve Weeks",
   "diagnosis": "C3 glomerulopathy (the defence attacks its own kidney filter)",
   "patient": "Girl, 13 years, 42 kg, 154 cm",
   "setting": "Children's clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "82",
    "BP": "136/88",
    "SpO2": "99%",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "After a sore throat the body uses up a protein called C3, and after eight weeks, at the latest twelve, the store is full again. If it's still empty after half a year, someone has left the tap running. The sore throat wasn't the cause. It only opened the door to a room in which it had long been burning."
   },
   "objectives": [
    {
     "t": "Know the timetable after a streptococcal kidney",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Name the reason for a sample, before the kidney scars",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the filter with cheap means, and know the expensive ones",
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
   "intro": "<p><b>Feels well. Routine check six months after 'kidney inflammation following a sore throat'.</b> <b>Urine still foams; C3 still low.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHEN did what heal: swelling (1–2 weeks), red urine (weeks), pressure, C3 (8–12 WEEKS), protein (6 months), microscopic blood (1–2 years); again red with colds?; FACE getting thin (fat missing: dense deposits!); seeing; rash, joints (lupus); hepatitis; growth, tired; FAMILY: kidney, dialysis; medicines; vaccines",
       "a": "<b>With every cold the urine goes red again, three times since June; cheeks 'so thin' although she eats; an uncle on dialysis at 30.</b>",
       "k": "key",
       "min": 1,
       "why": "Red with each cold: the fire flares up. The uncle belongs in the letter.",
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
       "t": "PRESSURE against the table for AGE and height; swelling, weight; face and arms: fat missing?; rash, joints; back of the eye (yellow dots, pressure); heart; throat",
       "a": "<b>136/88: far above the limit for 13; no swelling; cheeks hollow, arms thin, legs normal; eyes: tiny yellow spots.</b>",
       "k": "key",
       "min": 1,
       "why": "Fat gone above, normal below, dots in the eye: the same protein is running wild there, too.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "C3 and C4",
       "tier": 1,
       "tat": 1440,
       "a": "<b>C3 0.22 (normal 0.9–1.8); C4 normal. In June: 0.25.</b>",
       "k": "key",
       "why": "Only C3 low, for 6 months: the side entrance of the defence is stuck open. Lupus lowers both.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, albumin, urine protein",
       "tier": 1,
       "tat": 1440,
       "a": "<b>0.9 (0.6 in July); 3.1; 2.4 g per gram.</b>",
       "k": "key",
       "why": "The kidney is losing slowly. Feeling well means nothing.",
       "sec": "invest"
      },
      {
       "t": "Kidney sample with glowing stain",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Glows almost only for C3, hardly for antibodies; young crescents in 1 of 10.</b>",
       "k": "key",
       "why": "This sample is the diagnosis. Without the glowing stain it's missed.",
       "sec": "invest"
      },
      {
       "t": "ANA, hepatitis B and C, HIV, streptococcal antibodies",
       "tier": 1,
       "tat": 2880,
       "a": "<b>All negative or normal.</b>",
       "k": "key",
       "why": "No other illness is using up the C3.",
       "sec": "invest"
      },
      {
       "t": "Complement tests, antibody C3NeF, genes (abroad)",
       "tier": 3,
       "tat": 43200,
       "a": "<b>C3NeF positive.</b>",
       "k": "key",
       "why": "An antibody holds the tap open. For planning, not for beginning.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Is waiting enough?",
     "q": "Six months after the sore throat: C3 low, protein 2.4 g, pressure high. The nurse: 'It heals by itself.' What do you say?",
     "sec": "presentation",
     "teach": "AFTER STREPTOCOCCI: C3 normal in ≤ 8–12 WEEKS. SAMPLE of the kidney if: C3 low > 12 WEEKS; protein > 1 g after 6 months; creatinine RISES (at once!); NO sore throat before; C4 low too (lupus); red again and again. C3 + C4 low: lupus, heart valve infection, shunt, cryoglobulins. ONLY C3: streptococci, C3 illness.",
     "options": [
      {
       "t": "'Usually yes. But C3 should have been normal by week twelve. She needs a kidney sample'",
       "ok": true,
       "why": "The calendar is a laboratory value.",
       "ref": "C3G chapter, glance (low C3 beyond 8–12 weeks), scenarios (low C3 at 4 months: biopsy), populations"
      },
      {
       "t": "Look again in a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Half of these kidneys fail within ten years."
      },
      {
       "t": "Penicillin for ten years",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The sore throat is long gone."
      },
      {
       "t": "It's lupus, cortisone",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "C4 is normal, ANA negative."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cheap and strong",
     "q": "While the sample is on its way: what do you begin today?",
     "sec": "manage",
     "teach": "ENALAPRIL 2.5–5 mg (0.1 mg/kg = about 4 → start 2.5–5 mg) once a day, raise: lowers PRESSURE and PROTEIN: goal < 50th percentile. POTASSIUM + CREATININE after 1–2 weeks (≤ 30% rise is OK). GIRL: contraception talk later: harms the BABY. VOMITING: pause. SALT little. NO ibuprofen. SAMPLE only when pressure is controlled.",
     "options": [
      {
       "t": "Enalapril 5 mg once daily, less salt, no ibuprofen, creatinine and potassium in one to two weeks",
       "ok": true,
       "why": "The cheapest tablet of all protects the filter every day.",
       "ref": "C3G chapter, subtitle (ACEi/ARB for proteinuria), manage, bt note; dose STANDARD"
      },
      {
       "t": "Furosemide, although she isn't swollen",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "There's no water to drive out."
      },
      {
       "t": "Enalapril 50 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much for a girl: collapse, kidney failure."
      },
      {
       "t": "Nothing until the sample's back",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "136/88 is hammering on the filter every day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sample glows",
     "q": "Only C3 glows, inflammation active, creatinine rising. What next?",
     "sec": "drugs",
     "teach": "MILD (protein < 0.5–1 g, stable): only enalapril. MIDDLING/SEVERE: MYCOPHENOLATE 600 mg/m² × 2: √(154 × 42 ÷ 3,600) = 1.34 m² → about 750 mg × 2 + PREDNISOLONE 1 mg/kg (max 60) = 40 mg, reduce over months. NEW: PEGCETACOPLAN (from 12 years), IPTACOPAN (adults only so far) close the tap: BEFORE that VACCINES: meningococci, pneumococci, Haemophilus. FAST crescents: methylprednisolone.",
     "options": [
      {
       "t": "Mycophenolate 750 mg twice daily with prednisolone 40 mg, and ask about a tap closer such as pegcetacoplan through the referral committee",
       "ok": true,
       "why": "First what's there, and at the same time a letter for what isn't there yet.",
       "ref": "C3G chapter, subtitle (MMF plus glucocorticoids; iptacopan, pegcetacoplan), manage, bt note"
      },
      {
       "t": "Only wait, she's still well",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "A kidney only complains when three quarters are gone."
      },
      {
       "t": "Pegcetacoplan at once, vaccinate later",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Meningococci can kill within hours."
      },
      {
       "t": "Penicillin and bed rest",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That would be half a year too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three others",
     "multi": true,
     "q": "Three others with kidney inflammation and a low C3. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "CHILD, 3 weeks after sore throat/skin infection, creatinine stable: WAIT, C3 at 8–12 weeks. MAN 61, C3 illness: PROTEIN electrophoresis + light chains: a small PLASMA CELL clone holds the tap: treat THAT. WOMAN 24, C3 + C4 low, joints: LUPUS. FEVER + murmur + C3 low: heart valve. NEW kidney: comes back in > half: plan.",
     "options": [
      {
       "t": "Boy, 7, three weeks after scabies with pus, C3 low, creatinine normal: wait, check in week eight to twelve",
       "ok": true,
       "why": "That's the healthy rule. She is the exception.",
       "ref": "C3G chapter, ddx (post-infectious GN), glance"
      },
      {
       "t": "Man, 61, same sample as hers: electrophoresis and light chains",
       "ok": true,
       "why": "Over 50 a small blood illness is often behind it.",
       "ref": "C3G chapter, subtitle (exclude monoclonal gammopathy), scenarios (C3G + paraprotein: MGRS)"
      },
      {
       "t": "Woman, 24, C3 and C4 low, sore joints: ANA and DNA antibodies",
       "ok": true,
       "why": "Both low: think of lupus.",
       "ref": "C3G chapter, ddx (lupus nephritis)"
      },
      {
       "t": "Man, 40, fever for four weeks, new murmur, C3 low: cortisone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The heart valve is infected. Cortisone would be a disaster."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'But I feel well'",
     "q": "She's 14, wants to leave out the tablets because of her round cheeks. What do you say?",
     "sec": "followup",
     "teach": "TEENAGERS stop secretly: ASK without blame. CORTISONE down as soon as possible: that's what makes cheeks. MYCOPHENOLATE: BABY: malformations: contraception from the first boyfriend. GOAL together: protein < 0.5–1 g, HER number on the fridge. FEVER: call. PRESSURE at home. SCHOOL informed. NEW KIDNEY one day: possible, may come back. UNCLE + siblings: urine.",
     "options": [
      {
       "t": "'I believe you. The cheeks come from the cortisone, we'll reduce it soon. The other two you need. Look: your protein was 2.4 and is now 0.6'",
       "ok": true,
       "why": "A number that she's earned herself persuades more than ten doctors.",
       "ref": "C3G chapter, followup; adolescent adherence STANDARD"
      },
      {
       "t": "'Then you'll end up on dialysis!'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Fear makes people silent, not faithful."
      },
      {
       "t": "'All right, stop everything'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The tap would be open again."
      },
      {
       "t": "Tell only the mother",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She's 14. It's her kidney."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Counts twelve weeks.</b></li><li>After a streptococcal kidney C3 returns within eight to twelve weeks. If not: kidney sample.</li><li>Only C3 low: C3 illness or streptococci. C3 and C4 low: lupus, heart valve.</li><li>Enalapril for pressure and protein, mycophenolate with cortisone if active.</li><li>Over 50: look for a protein from a blood illness. Vaccinate before tap closers.</li></ul>"
  });

  add({
   "id": "afraid-of-the-spoon-29f",
   "chapter": "median-arcuate-ligament-syndrome",
   "chapterTitle": "Median arcuate ligament syndrome (coeliac artery compression)",
   "title": "Afraid of the spoon",
   "teaser": "'Eating disorder' is written in red on the folder. She weighs 41 kilos and pushes the plate away. But look at her eyes: she's looking at the rice like someone who's hungry and is standing in front of a dog that bites. Twenty minutes after every meal it bites.",
   "specialty": "Stomach and vessels",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Tells Hunger From Fear",
   "diagnosis": "Median arcuate ligament syndrome (a band of the diaphragm squeezes the artery of the stomach)",
   "patient": "Woman, 29 years, 41 kg, 162 cm",
   "setting": "Stomach and bowel clinic, JDWNRH",
   "vitals": {
    "Temp": "36.4 °C",
    "Pulse": "62",
    "BP": "100/62",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "There are people who don't want to eat, and people who can't. Both are thin. It's easy to mix them up, and it's an insult. In her a band sits too low and presses on the artery with each breath out. After eating the stomach calls for blood, and it doesn't come. But beware: the same narrow picture is found in many healthy people."
   },
   "objectives": [
    {
     "t": "Separate 'doesn't want to' from 'can't'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Rule out the common things first, and prove the band with a breath",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Feed safely before anyone operates",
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
   "intro": "<p><b>Cramping pain in the upper belly 20 minutes after eating, for two years; 11 kg lost.</b> <b>'I'd love to eat.'</b> Three gastroscopies normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "DOES SHE WANT to eat?, afraid of WEIGHT or of PAIN?; how long after eating, how long does it last, amount, position (better squatting/bent forward?); vomiting, diarrhoea, fat stool, black stool; EXERCISE; PERIOD; body image, vomiting on purpose, laxatives; diabetes, opioids; TB, worms; ibuprofen; gallstones; mood; smoker?",
       "a": "<b>Loves cooking, dreams of ema datshi; pain 20–60 minutes; better squatting; also after running; no vomiting on purpose; no period for five months; finds herself 'horribly thin'.</b>",
       "k": "key",
       "min": 1,
       "why": "'Horribly thin': the sentence speaks against anorexia.",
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
       "t": "Weight, BMI, temperature, pulse, pressure lying/standing; teeth, knuckles (vomiting); belly: lump, tender; LISTEN over the upper belly: breathe OUT, breathe IN: does the murmur change?; pulses; swelling, hair; thyroid; nodes",
       "a": "<b>BMI 15.6; murmur in the upper belly, loud on breathing out, almost gone on breathing in; pulses good; teeth normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A murmur that breathes along. A stethoscope and ten seconds.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Doppler of the coeliac artery, breathing OUT and IN",
       "tier": 2,
       "tat": 30,
       "a": "<b>Out: 310 cm/s; in: 150 cm/s.</b>",
       "k": "key",
       "why": "Over 200 when breathing out, and falling when breathing in: the band moves.",
       "sec": "invest"
      },
      {
       "t": "CT of the arteries, when breathing out",
       "tier": 2,
       "tat": 60,
       "a": "<b>Hook-shaped narrow place (70%), wide behind it; other arteries smooth.</b>",
       "k": "key",
       "why": "Hook: pressed from outside. Hardened artery: rough, lime, other places too.",
       "sec": "invest"
      },
      {
       "t": "Gastroscopy, Helicobacter, ultrasound of the gallbladder",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal; negative; no stones.</b>",
       "k": "key",
       "why": "First the common things. That was right, only it stopped there.",
       "sec": "invest"
      },
      {
       "t": "Emptying of the stomach; coeliac disease antibodies; thyroid",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Normal; negative; normal.</b>",
       "k": "key",
       "why": "A lazy stomach would need a different treatment.",
       "sec": "invest"
      },
      {
       "t": "Potassium, phosphate, magnesium, sugar, ECG",
       "tier": 1,
       "tat": 60,
       "a": "<b>3.4; 2.4 (low); 1.7; 68; slow pulse, QT normal.</b>",
       "k": "key",
       "why": "Low phosphate before feeding: danger. Refeeding can kill.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Doesn't want, or can't?",
     "q": "BMI 15.6, pushes the plate away. What tells the two apart?",
     "sec": "ddx",
     "teach": "ANOREXIA: afraid of WEIGHT, feels fat, hides, exercises. FEAR OF PAIN: wants to, hungry, cooks, pain at a FIXED time after eating. BOTH can exist. ALWAYS check: coeliac disease, Crohn, TB, diabetes, thyroid, Addison (dark skin), TUMOUR. ARTERIES: old + smoker + all pulses weak = hardened gut arteries: CT SOON: gut dies.",
     "options": [
      {
       "t": "'Would you like to eat if it didn't hurt?' and 'Are you afraid of the weight or of the pain?'",
       "ok": true,
       "why": "She wept. For two years nobody had asked it like that.",
       "ref": "MALS chapter, ddx (eating disorders), populations (careful assessment), presentation (food fear)"
      },
      {
       "t": "The weight alone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "41 kilos looks the same on every scale."
      },
      {
       "t": "Her age and that she's a woman",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's a prejudice, not a finding."
      },
      {
       "t": "A normal gastroscopy proves anorexia",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It only shows that the stomach lining is healthy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The band",
     "q": "The artery is narrow on the CT. Is that enough for the diagnosis?",
     "sec": "pearls",
     "teach": "NO: 10–25% of HEALTHY people have a narrow place. NEEDED: 1. pain AFTER eating + weight; 2. narrow with a HOOK, speed > 200 when breathing OUT, less when breathing in; 3. the COMMON things excluded; 4. perhaps a TEST injection to the nerve net: pain gone for hours = good sign for the operation. CHANCE finding without complaints: leave alone.",
     "options": [
      {
       "t": "No: it needs matching complaints, the change with the breath, and everything common ruled out",
       "ok": true,
       "why": "Many carry the band and never feel it.",
       "ref": "MALS chapter, subtitle (compression common in asymptomatic people; exclusion), glance, scenarios (incidental)"
      },
      {
       "t": "Yes, operate at once",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "And the pain might still be there afterwards."
      },
      {
       "t": "Yes, and put a stent in",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The band crushes the stent like a straw."
      },
      {
       "t": "The CT is irrelevant, it's the psyche",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A hook, 310 cm/s and a murmur that breathes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First feed",
     "q": "She's to be operated on in six weeks. Phosphate 2.4, BMI 15.6. How do you feed her until then?",
     "sec": "manage",
     "teach": "REFEEDING danger: BMI < 16, 11 kg lost, phosphate low. BEFORE the first meal: THIAMINE 200–300 mg. BEGIN 10–15 kcal/kg = 41 × 10–15 = 400–600 kcal, up every 1–2 days, goal in 7–10 days. PHOSPHATE, POTASSIUM, MAGNESIUM daily: replace. SMALL liquid portions every 2 h, or thin tube PAST the stomach. SWELLING, breathless: slow down.",
     "options": [
      {
       "t": "Thiamine first, about 500 kcal on the first day in many small liquid portions, phosphate, potassium and magnesium daily",
       "ok": true,
       "why": "Slow is safe. The hungry heart can't stand a feast.",
       "ref": "Refeeding STANDARD (NICE CG32, ASPEN); MALS chapter, drugs (nutritional support)"
      },
      {
       "t": "2,500 kcal from today, she has to gain weight",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The phosphate would crash and the heart stop."
      },
      {
       "t": "Glucose 25% by drip, the more the better",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The same danger, even faster, without vitamin B1: brain."
      },
      {
       "t": "Feed her after the operation",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "At BMI 15 no wound heals."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which operation?",
     "q": "47 kg, potassium and phosphate normal. What does the surgeon do?",
     "sec": "complications",
     "teach": "KEYHOLE: CUT the band, clear away the nerve net. THEN Doppler: still narrow + complaints: NOW a stent/bypass (never BEFORE). RESULTS: about 7–8 of 10 better; best with pain after eating + weight loss; not all, not at once. RISKS: bleeding of the aorta, diarrhoea for a while, air by the lung. EXPERIENCED centre: abroad. TELL before.",
     "options": [
      {
       "t": "Cut the band by keyhole in an experienced centre; a stent only later if it's still narrow",
       "ok": true,
       "why": "First the noose off, then see whether the hose is still dented.",
       "ref": "MALS chapter, glance (laparoscopic release with neurolysis; stent only for residual), manage"
      },
      {
       "t": "Only a stent",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The band is still pressing."
      },
      {
       "t": "Take out the gallbladder, just in case",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It's healthy. A second operation for nothing."
      },
      {
       "t": "Morphine tablets for good",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The gut gets slow and the pain louder."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first plate",
     "multi": true,
     "q": "Three months after the operation, 51 kg. What still belongs to the treatment? Select all that apply.",
     "sec": "followup",
     "teach": "FEAR of eating stays, even when the pain is gone: train with dietician + psychologist: SMALL steps. WEIGHT monthly, PERIOD, bones (vitamin D, calcium). DOPPLER at 3–6 months, or with complaints. PAIN back: narrow again? other cause? CROSS OUT the wrong label in the folder. SMALL meals. WORK. NO opioids.",
     "options": [
      {
       "t": "Practise eating again in small steps with someone at her side",
       "ok": true,
       "why": "Two years of fear don't vanish with a band.",
       "ref": "MALS chapter, followup, populations; behavioural support STANDARD"
      },
      {
       "t": "Cross out 'eating disorder' in red on the folder and write down the true diagnosis",
       "ok": true,
       "why": "Otherwise the next doctor begins there again.",
       "ref": "Correct records STANDARD; MALS chapter, ddx"
      },
      {
       "t": "Weight and period every month, vitamin D, Doppler after three to six months",
       "ok": true,
       "why": "The body reports back in that order.",
       "ref": "MALS chapter, followup; bone protection STANDARD"
      },
      {
       "t": "A strict diet without fat, so that nothing hurts",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She's far too thin and needs every calorie."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tells hunger from fear.</b></li><li>Pain at a fixed time after eating, and she'd love to eat: that isn't anorexia.</li><li>A murmur in the upper belly, louder when breathing out: think of the band.</li><li>A narrow picture alone isn't enough: many healthy people have it.</li><li>Feed slowly with thiamine first. Then cut the band; a stent only afterwards.</li></ul>"
  });

  add({
   "id": "the-asthma-that-barks-61m",
   "chapter": "tracheobronchomalacia-adult",
   "chapterTitle": "Tracheobronchomalacia and excessive dynamic airway collapse (adults)",
   "title": "The asthma that barks",
   "teaser": "Four inhalers, prednisolone five times this year, and he still coughs like a seal. Last week he coughed so hard at the wheel that everything went black. 'Severe asthma,' says the letter. In the spirometer the curve has a little step that nobody's commented on.",
   "specialty": "Lung",
   "hue": 170,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hears the Seal",
   "diagnosis": "Collapsing windpipe on breathing out (tracheobronchomalacia)",
   "patient": "Man, 61 years, 88 kg, 168 cm",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "88",
    "BP": "138/84",
    "SpO2": "94%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The windpipe is a vacuum cleaner hose: rings keep it open. If the rings get soft, it works for breathing in and folds together when breathing out, most of all when coughing. The harder he tries, the tighter it closes. No spray in the world makes a soft ring hard."
   },
   "objectives": [
    {
     "t": "Doubt an asthma that nothing helps",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the windpipe while it's moving",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Step the treatment, and get rid of useless cortisone",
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
   "intro": "<p><b>Barking cough and breathlessness for two years; phlegm won't come up.</b> <b>Began after four weeks on the breathing machine for pneumonia.</b> Inhalers 'do nothing'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since WHEN, after what (breathing MACHINE, tracheostomy, goitre)?; cough: BARKING, phlegm stuck, fainting; worse lying, bending, exertion; better leaning, blowing against lips; infections per year; CHILDHOOD allergies, wheeze changing day by day (true asthma)?; smoking; burning stomach; snoring; EARS/nose red, painful (cartilage!); INHALER technique; ACE tablets; driving!",
       "a": "<b>Never asthma as a child; four infections this year; fainted while coughing twice; snores; ears never red; technique correct; drives a truck.</b>",
       "k": "key",
       "min": 1,
       "why": "Began after the machine, no change from day to day, fainting: that isn't asthma. And he mustn't drive for now.",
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
       "t": "Oxygen; listen OVER THE NECK and chest, breathing out hard and COUGHING; in = above, out = below; goitre, scar; barrel chest; crackles; nose/ears; weight; heart, legs; sleepy",
       "a": "<b>Rough sound over the windpipe, only on forced breathing out; quiet lungs with gentle breathing; no scar, no goitre; BMI 31.</b>",
       "k": "key",
       "min": 1,
       "why": "Quiet with gentle breathing, loud when forced: the hose is folding.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blow test before and after salbutamol",
       "tier": 1,
       "tat": 30,
       "a": "<b>FEV1 62%, plus 2% after spray; curve with a step and a flat end.</b>",
       "k": "key",
       "why": "Asthma improves by ≥ 12%. The step is the fold.",
       "sec": "invest"
      },
      {
       "t": "CT breathing IN, then while breathing OUT hard",
       "tier": 2,
       "tat": 30,
       "a": "<b>Windpipe out: only 12% of the width left (88% closed), like a crescent.</b>",
       "k": "key",
       "why": "An ordinary CT is taken when breathing in. There everything looks healthy.",
       "sec": "invest"
      },
      {
       "t": "Camera into the windpipe, awake, 'cough please'",
       "tier": 3,
       "tat": 60,
       "a": "<b>Back wall bulges forwards, front and back touch; no tumour, no narrow scar.</b>",
       "k": "key",
       "why": "A scar after the tube would be fixed narrow. That would need another treatment.",
       "sec": "invest"
      },
      {
       "t": "Phlegm: germs, TB",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Haemophilus; no TB.</b>",
       "k": "key",
       "why": "Phlegm that can't come up becomes a pond.",
       "sec": "invest"
      },
      {
       "t": "Blood count; IgE; heart ultrasound",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Eosinophils 0.1; normal; normal.</b>",
       "k": "key",
       "why": "Nothing speaks for allergic asthma.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Severe asthma?",
     "q": "Four inhalers, no benefit. What do you ask before a fifth?",
     "sec": "ddx",
     "teach": "'ASTHMA' that nothing helps: 1. TECHNIQUE, taken? 2. IS it asthma? (≥ 12% + 200 ml better?). 3. IMITATORS: soft/narrow WINDPIPE (after tube, goitre, tumour), VOCAL CORDS closing (young, noise when breathing in), HEART, COPD, reflux, foreign body, EGPA, ABPA, clots. NOISE over the neck, curve FLAT: look at the large airways.",
     "options": [
      {
       "t": "Is it asthma at all? The cough barks, sprays do nothing, and it began after the breathing machine",
       "ok": true,
       "why": "The most expensive medicine is the one for the wrong illness.",
       "ref": "TBM chapter, glance (difficult asthma, after intubation), scenarios ('asthma' failing triple therapy: dynamic CT)"
      },
      {
       "t": "A biological for 'severe asthma'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A fortune against an illness he hasn't got."
      },
      {
       "t": "Prednisolone every day",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It makes muscle and cartilage even weaker."
      },
      {
       "t": "Antibiotics as a precaution all year round",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The pond isn't the cause, the fold is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "88 percent",
     "q": "The windpipe closes to 88% on breathing out. How do you value that?",
     "sec": "staging",
     "teach": "HEALTHY people also: up to 50–70% on HARD breathing out. SO: number + COMPLAINTS. 70–80 mild, 81–90 middling, ≥ 91% severe. TWO kinds: RINGS soft (malacia: tube, inflammation of cartilage, pressure) or BACK WALL slack (COPD, overweight). LOOK for TREATABLE: goitre, vessel ring, cartilage inflammation (ears!): cortisone.",
     "options": [
      {
       "t": "Middling to severe, and it matches his complaints: that's the illness. Look for a treatable cause",
       "ok": true,
       "why": "The number and the seal say the same.",
       "ref": "TBM chapter, subtitle (severity grades; not on threshold alone), glance"
      },
      {
       "t": "Normal, it happens to everyone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "50% yes. 88% with fainting no."
      },
      {
       "t": "Operate at once",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "First there are gentler steps."
      },
      {
       "t": "A cancer that presses from outside",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "CT and camera show no lump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The steps",
     "multi": true,
     "q": "What do you begin with? Select all that apply.",
     "sec": "manage",
     "teach": "1. AIR as a splint: CPAP at night (+ in the day during attacks): holds the hose open. 2. PHLEGM: blowing against resistance (PEP), 'huff' instead of hard coughing, salt-water mist, physiotherapy. 3. AROUND it: weight, reflux, smoking, vaccines, sleep apnoea. 4. CORTISONE slowly out: ≥ 3 weeks taken: ADRENAL! 5. DRIVING: no, until no fainting.",
     "options": [
      {
       "t": "CPAP at night, and a small device during attacks",
       "ok": true,
       "why": "Air is the ring that he's missing.",
       "ref": "TBM chapter, subtitle (positive airway pressure), manage"
      },
      {
       "t": "Physiotherapy: huffing and blowing against resistance instead of hard coughing",
       "ok": true,
       "why": "The hard cough closes exactly what it wants to clear.",
       "ref": "TBM chapter, subtitle (airway clearance), bt note"
      },
      {
       "t": "Take away the useless inhalers one by one and the cortisone slowly, lose weight, vaccinate",
       "ok": true,
       "why": "Every medicine that goes is a side effect that goes.",
       "ref": "TBM chapter, manage (comorbidity control); steroid taper STANDARD"
      },
      {
       "t": "Double the salbutamol",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It makes the wall softer still, and the heart race."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In theatre",
     "q": "Before a hernia operation the anaesthetist asks you about him. What do you tell him?",
     "sec": "complications",
     "teach": "DANGER is AFTER the tube: windpipe collapses: 'like asthma', oxygen falls: NOT more salbutamol: CPAP mask, sit up, calm; tube again if necessary. BETTER: spinal/local anaesthetic. AWAKE when the tube comes out, sitting, CPAP READY. HARD breathing + fear = folds more. SAME for each lung infection: come EARLY.",
     "options": [
      {
       "t": "'If possible, spinal. Otherwise extubate wide awake, sitting up, with CPAP ready: his windpipe folds'",
       "ok": true,
       "why": "One phone call saves a night in intensive care.",
       "ref": "TBM chapter, manage (positive airway pressure), complications (respiratory failure); anaesthesia STANDARD"
      },
      {
       "t": "'He has asthma, give plenty of salbutamol'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's the mistake with which everything began."
      },
      {
       "t": "'Nothing special'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "With a windpipe that closes by 88%?"
      },
      {
       "t": "'Leave him on the machine for a week, to be safe'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's what made his rings soft."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it isn't enough",
     "q": "A year later: CPAP helps, but he can't walk to the temple any more. What next?",
     "sec": "followup",
     "teach": "SEVERE + everything tried: centre. STENT TRIAL 1–2 WEEKS: better? THEN OPERATION: back wall reinforced with a net (tracheobronchoplasty): lasting. STENT for good: phlegm, scars, wanders: only if no operation's possible. MEASURE before/after: 6 minutes walking, questionnaire. NO improvement with the stent: NO operation: look for heart, COPD.",
     "options": [
      {
       "t": "Refer to a centre: a stent on trial for one to two weeks, and if he's clearly better, reinforcement of the back wall",
       "ok": true,
       "why": "First try it on, then sew it in.",
       "ref": "TBM chapter, glance (stent trial then tracheobronchoplasty), scenarios (severe EDAC failing CPAP)"
      },
      {
       "t": "A metal stent for ever, right here",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It grows in, breaks, and is hardly ever got out again."
      },
      {
       "t": "Tracheostomy, so that he gets air",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The soft place is lower down."
      },
      {
       "t": "Nothing more can be done",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Two steps are still open."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hears the seal.</b></li><li>Asthma that nothing helps, with a barking cough after a breathing machine: think of the windpipe.</li><li>The CT must be taken while breathing out. Breathing in, everything looks healthy.</li><li>CPAP, clearing phlegm gently, weight, and slowly out with useless cortisone.</li><li>Tell the anaesthetist. A stent only as a trial before the operation.</li></ul>"
  });

  add({
   "id": "fifteen-point-six-51m",
   "chapter": "parathyroid-carcinoma",
   "chapterTitle": "Parathyroid carcinoma",
   "title": "Fifteen point six",
   "teaser": "The laboratory rings twice, because it doesn't believe its own number: calcium 15.6. The man sits on the bed, stares at the window and answers a question from ten minutes ago. On his neck is a lump you can see from the door. On the trolley the needle for the biopsy lies ready.",
   "specialty": "Hormones",
   "hue": 46,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Leaves the Lump Alone",
   "diagnosis": "Parathyroid cancer with a calcium crisis",
   "patient": "Man, 51 years, 66 kg",
   "setting": "Medical ward, JDWNRH",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "98",
    "BP": "104/62",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Four grains of rice in the neck watch over the calcium. In one in a hundred such patients a grain isn't just overeager, but malignant. Then the number doesn't climb a little, but like a rocket. The lump has a thin skin. Whoever pricks or tears it scatters seed. You've got one chance: whole, and the first time."
   },
   "objectives": [
    {
     "t": "Bring down a dangerous calcium in the right order",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise when a parathyroid lump is more than an adenoma",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the one good operation, and the family",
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
   "intro": "<p><b>Confused for three days, vomits, passes litres of urine.</b> <b>Bone pain for a year, kidney stones twice, broke his arm lifting a bucket.</b> A hard lump on the neck.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "CONFUSED, sleepy, weak, thirsty, vomiting, constipated; URINE; stones; BONES: pain, breaks; since when; medicines: LITHIUM, thiazide, vitamin D, calcium, antacids; cough, weight (lung cancer); TB, sarcoid; back pain (myeloma); FAMILY: calcium, neck operation, JAW lump, kidney cysts, womb; hoarse; heart tablets: DIGOXIN",
       "a": "<b>No tablets; hoarse for two months; brother had 'a lump in the jaw' cut out at 24; father died of 'kidneys'; no digoxin.</b>",
       "k": "key",
       "min": 1,
       "why": "Hoarse and a jaw lump in the family: two flags for the malignant form.",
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
       "t": "Clear?, count down; DRY; pressure; NECK lump: size, hard, fixed, nodes; VOICE; bones: tapping pain, jaw; arm; belly; reflexes; breasts/lungs/nodes (other cancer)",
       "a": "<b>Muddled; very dry; lump 3.5 cm, hard, barely movable; hoarse; tapping pain on shins and ribs.</b>",
       "k": "key",
       "min": 1,
       "why": "Harmless parathyroid lumps are almost never felt. This one you can see from the door.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium again, with albumin, phosphate",
       "tier": 1,
       "tat": 30,
       "a": "<b>15.6 mg/dL (3.9 mmol/L); albumin 3.9; phosphate 1.9.</b>",
       "k": "key",
       "why": "Over 14: emergency, even without the confusion.",
       "sec": "invest"
      },
      {
       "t": "Parathyroid hormone",
       "tier": 1,
       "tat": 1440,
       "a": "<b>1,420 pg/mL (normal 15–65).</b>",
       "k": "key",
       "why": "With other cancers it's almost zero. Over 10 times: think malignant.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, magnesium",
       "tier": 1,
       "tat": 60,
       "a": "<b>2.3; 3.1; 1.5.</b>",
       "k": "key",
       "why": "Calcium dries up the kidney, and the dry kidney keeps calcium back: a vicious circle.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 98, short QT interval.</b>",
       "k": "key",
       "why": "High calcium shortens it. NEVER quick potassium or digoxin into this heart.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound/CT of the neck; X-ray of the hands",
       "tier": 2,
       "tat": 60,
       "a": "<b>Uneven lump behind the left thyroid, grows into it; finger bones gnawed.</b>",
       "k": "key",
       "why": "Growing into the neighbour: adenomas don't do that.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first hour",
     "multi": true,
     "q": "Calcium 15.6, muddled, dry, creatinine 2.3. What do you begin? Select all that apply.",
     "sec": "manage",
     "teach": "1. SALINE 1 litre in the 1st hour, then 200–300 ml/h, goal URINE 100–150 ml/h; listen to the lungs. 2. CALCITONIN 4 units/kg = 264 units under the skin × 2: works in HOURS, 48 h only. 3. ZOLEDRONATE 4 mg over ≥ 15 min AFTER fluid: works in 2–4 DAYS; KIDNEY < 30–35: DENOSUMAB. 4. K, Mg. NO thiazide; furosemide only if overfilled. > 18/anuria: DIALYSIS.",
     "options": [
      {
       "t": "Saline, a litre in the first hour, then steered by the urine and the lungs",
       "ok": true,
       "why": "He's lacking about four litres. That's the first medicine.",
       "ref": "Parathyroid carcinoma chapter, bt note (IV fluids), drugs; steps STANDARD (Endocrine Society 2023)"
      },
      {
       "t": "Calcitonin 264 units under the skin twice daily for two days",
       "ok": true,
       "why": "The bridge until the slow medicine works.",
       "ref": "Hypercalcaemia STANDARD (Endocrine Society 2023); Parathyroid carcinoma chapter, manage (calcium control)"
      },
      {
       "t": "After the fluid a medicine for the bones: denosumab, or zoledronate when the kidney recovers",
       "ok": true,
       "why": "It holds the calcium in the bone.",
       "ref": "Parathyroid carcinoma chapter, subtitle (IV bisphosphonates; denosumab), bt note"
      },
      {
       "t": "Hydrochlorothiazide to flush it out",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It keeps calcium in the body."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "The houseman already has the needle in his hand: 'Quickly a sample from the lump.' What do you say?",
     "sec": "pearls",
     "teach": "SUSPECT MALIGNANT: calcium > 14 (3.5 mmol), hormone > 5–10 ×, lump FELT, hoarse, KIDNEY + BONES ill at the same time, grows into the neighbour. NO NEEDLE: seeds cells along the channel, tears the capsule; under the microscope hardly distinguishable anyway. DIAGNOSIS: after the operation, from the whole piece.",
     "options": [
      {
       "t": "'Stop. No needle: it can scatter cancer cells, and the answer wouldn't even be certain'",
       "ok": true,
       "why": "He laid it down. That was perhaps the most important action of the day.",
       "ref": "Parathyroid carcinoma chapter, glance (avoid FNA), subtitle (seeding), pearls"
      },
      {
       "t": "'Yes, without tissue no operation'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That goes for almost all lumps. Not for this one."
      },
      {
       "t": "'Yes, but a very thin one'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Seed is small too, and it still grows."
      },
      {
       "t": "'It's only an adenoma'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 1,420, hoarse and as big as a walnut?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which operation?",
     "q": "Calcium 11.8 after four days, clear in the head. The surgeon plans 'quickly out through a small cut, home tomorrow'. What do you say?",
     "sec": "scenarios",
     "teach": "ONCE and WHOLE: lump + LEFT THYROID lobe + tissue around it in ONE piece, capsule never opened; nodes only if ill. EXPERIENCED surgeon: referral. FIRST operation decides over survival. AFTER: 'hungry BONES': calcium CRASHES: hours to days: tingling, cramps: CALCIUM + CALCITRIOL ready, check every 6–12 h for ≥ 3–5 days.",
     "options": [
      {
       "t": "'Please in one piece with the thyroid lobe, by the most experienced surgeon. And afterwards calcium every six hours, his bones are hungry'",
       "ok": true,
       "why": "A slow operation is the fast way.",
       "ref": "Parathyroid carcinoma chapter, subtitle (en bloc with ipsilateral thyroid lobe, avoid capsular rupture), scenarios"
      },
      {
       "t": "'Very good, the smaller the better'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "If the capsule tears, it comes back everywhere."
      },
      {
       "t": "'First radiation'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It hardly helps in this tumour."
      },
      {
       "t": "'Tablets are enough, no operation'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They hide the number. The tumour grows."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day two",
     "q": "Calcium 6.4, his fingers cramp, his lips tingle. On the monitor the QT gets long. What do you do?",
     "sec": "complications",
     "teach": "HUNGRY BONES. CALCIUM GLUCONATE 10% 10–20 ml in 50–100 ml GLUCOSE over 10–20 MIN with ECG; then DRIP: 100 ml of 10% in 1 litre, 50 ml/h. + CALCITRIOL 0.5–1 microgram × 2 + calcium 1–2 g × 3 by mouth. MAGNESIUM: otherwise nothing holds. Not with bicarbonate/ceftriaxone in one line. PHOSPHATE: don't give without need. WEEKS to months.",
     "options": [
      {
       "t": "Calcium gluconate 10%, 20 ml over 15 minutes with ECG, then a drip, calcitriol, calcium tablets and magnesium",
       "ok": true,
       "why": "The bones are drinking what they've missed for a year.",
       "ref": "Hungry bone STANDARD; Parathyroid carcinoma chapter, followup (calcium monitoring)"
      },
      {
       "t": "Great, the calcium is finally low!",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At 6.4 fits and a stopped heart threaten."
      },
      {
       "t": "Calcium gluconate 20 ml in ten seconds",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Given that fast, it can stop the heart."
      },
      {
       "t": "Another zoledronate",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would lock the bones completely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next year, next generation",
     "q": "Report: cancer, capsule whole. What's the plan for him and for his family?",
     "sec": "followup",
     "teach": "CALCIUM + hormone every 3–6 MONTHS for LIFE: returns in about HALF, often after 2–5 years. RISES: search (scan), operate AGAIN: lowers calcium for years. NOT operable: CINACALCET 30 mg × 2 up to × 4 of 90, denosumab. DEATH comes from calcium, not from the tumour. GENE CDC73: 1 in 4: children: calcium yearly, JAW X-ray, kidney, womb ultrasound.",
     "options": [
      {
       "t": "Calcium and hormone every three to six months for life, and offer him and his brother the gene test CDC73",
       "ok": true,
       "why": "The brother's jaw lump was the first letter of this story.",
       "ref": "Parathyroid carcinoma chapter, followup, subtitle (CDC73: hyperparathyroidism-jaw tumour syndrome), populations"
      },
      {
       "t": "Healed, check-up in five years",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It comes back often, and the number rises first."
      },
      {
       "t": "A CT with contrast every month",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The blood tells it earlier, cheaper and without radiation."
      },
      {
       "t": "The family has nothing to do with it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Jaw lump, father's kidneys: yes, it has."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Leaves the lump alone.</b></li><li>Calcium over 14 mg/dL: fluid, calcitonin, then a medicine for the bones.</li><li>Very high hormone, a lump you can feel, hoarse, bones and kidneys ill: think of cancer.</li><li>No needle. One operation, in one piece with the thyroid lobe.</li><li>Afterwards the bones are hungry: watch the calcium. For life, and look at the family.</li></ul>"
  });
})();
