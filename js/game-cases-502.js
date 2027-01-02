/* Clinical Quest cases, set 502 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: do not take too much.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-sound-he-will-not-mention-34m",
   "chapter": "penile-fracture",
   "chapterTitle": "Penile fracture",
   "title": "The crack he is ashamed of",
   "teaser": "At three in the morning a 34-year-old man asks for 'something for a bruise'. He looks at the floor, and will not say where. If he leaves with a tablet, he may regret it all his life.",
   "specialty": "Urology / Emergency",
   "hue": 286,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Shame Here",
   "diagnosis": "Torn erectile tissue (fracture of the penis)",
   "patient": "Man, 34 years, 65 kg",
   "setting": "District hospital",
   "vitals": {
    "BP": "136/84",
    "Pulse": "98",
    "Temp": "36.8 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Repaired today, almost everything can be as before. Later it may stay bent and weak."
   },
   "objectives": [
    {
     "t": "Make it easy for him to speak",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for a torn urethra",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get him to surgery today",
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
   "intro": "<p>In a closed room he says: <b>'During sex there was a crack, a sharp pain, and it was over at once.'</b> Since then <b>it is swollen and dark</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Hour, crack, erection gone at once, bending, blood from the opening, passing urine since, medicines, earlier trouble, last meal, partner well",
       "a": "<b>Four hours ago; crack and pain; erection gone at once; ONE drop of blood at the opening; has not passed urine; no tablets; last ate at 8 pm.</b>",
       "k": "key",
       "min": 1,
       "why": "Crack + gone at once = torn. Blood at the opening: perhaps the urethra too.",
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
       "t": "With a chaperone he agrees to: swelling, colour, bend, gap to be felt, opening, scrotum, area behind, bladder",
       "a": "<b>Dark purple, bent to the left, swelling only within its own skin; a small gap on the right; dried blood at the opening; bladder a little full.</b>",
       "k": "key",
       "min": 1,
       "why": "It bends AWAY from the tear: so the tear is on the right.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine, as soon as he can",
       "tier": 1,
       "tat": 5,
       "a": "<b>He cannot.</b>",
       "k": "key",
       "why": "It adds to the suspicion.",
       "sec": "invest"
      },
      {
       "t": "Contrast picture of the urethra (urethrogram)",
       "tier": 1,
       "tat": 20,
       "a": "<b>A small leak.</b>",
       "k": "key",
       "why": "It must come BEFORE any catheter.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the tissue",
       "tier": 2,
       "tat": 15,
       "a": "<b>Tear of 1.5 cm on the right.</b>",
       "k": "key",
       "why": "Only if there is doubt. It must not delay the operation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Speak",
     "q": "He looks at the floor. How do you begin?",
     "sec": "glance",
     "teach": "Closed door, one calm person, no smile. 'This happens to many men, and we can repair it. I need three answers.'",
     "options": [
      {
       "t": "Close the door and say calmly, 'This happens, and it can be repaired. May I ask you three questions?'",
       "ok": true,
       "why": "Shame costs more time here than the road.",
       "ref": "Penile fracture chapter, Bhutan note and pearls; wording STANDARD"
      },
      {
       "t": "'Come back in the daytime'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "After that he would not come back."
      },
      {
       "t": "Call the whole team to look",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would leave, untreated."
      },
      {
       "t": "Write 'bruise', and give ibuprofen",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would bend and stay weak."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood drop",
     "q": "There is a drop of blood at the opening, and he cannot pass urine. Catheter?",
     "sec": "glance",
     "teach": "Blood, cannot pass urine, red urine = urethra torn? First the contrast picture. Bladder full: tube through the belly wall. Never blindly.",
     "options": [
      {
       "t": "Not blindly: first the contrast picture, and if the bladder is full a tube through the belly wall",
       "ok": true,
       "why": "A catheter could turn a small tear into a complete one.",
       "ref": "Penile fracture chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, at once, with much gel",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The gel does not find the right way."
      },
      {
       "t": "Yes, but a thicker one",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would tear still more."
      },
      {
       "t": "Never mind the drop",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is the most important sign beside the crack."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Operate?",
     "q": "A colleague says, 'Ice, a firm bandage, and it will heal.' What do you say?",
     "sec": "pearls",
     "teach": "Surgery within 24 h: evacuate the blood, sew the tear, urethra at the same time. Without: bent, painful, weak in up to half (STANDARD).",
     "options": [
      {
       "t": "No: he needs the operation, best within 24 hours",
       "ok": true,
       "why": "Waiting leaves a scar that bends and weakens.",
       "ref": "Penile fracture chapter, glance, manage and pearls"
      },
      {
       "t": "Yes, for six weeks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "After that it can hardly be repaired."
      },
      {
       "t": "Drain it with a needle",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The tear stays open, and germs get in."
      },
      {
       "t": "Only if he wants children",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It concerns his whole life, not only children."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three days",
     "q": "Another man comes only on the third day. Is it too late?",
     "sec": "populations",
     "teach": "No: still repair. Not the same thing: slow swelling, no crack, erection remained = vein: ultrasound, usually no surgery.",
     "options": [
      {
       "t": "No: repair it now, without reproach",
       "ok": true,
       "why": "Even late it brings more than waiting.",
       "ref": "Penile fracture chapter, populations and scenarios"
      },
      {
       "t": "Yes: nothing can be done",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A chance would be given away."
      },
      {
       "t": "Operate in six months",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "By then the scar has bent it."
      },
      {
       "t": "First a letter from his wife",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He alone decides about his body."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before he goes",
     "multi": true,
     "q": "The operation went well. What do you tell him? Select all.",
     "sec": "manage",
     "teach": "No sex for 4–6 weeks (STANDARD). Night erections are normal, pain relief. Come: fever, pus, cannot pass urine, new bend. Check after 6 weeks. His file: only those who must know.",
     "options": [
      {
       "t": "No sex for about six weeks, then slowly",
       "ok": true,
       "why": "The seam needs time to become firm.",
       "ref": "Penile fracture chapter; duration STANDARD"
      },
      {
       "t": "Come if there is fever, a weak stream or a new bend",
       "ok": true,
       "why": "So a narrowing of the urethra is found early.",
       "ref": "Penile fracture chapter; STANDARD"
      },
      {
       "t": "'What you have told me stays here'",
       "ok": true,
       "why": "He came because he trusted you.",
       "ref": "Penile fracture chapter, Bhutan note; STANDARD"
      },
      {
       "t": "'You will never be able to again'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Most can after early repair."
      },
      {
       "t": "A tablet for strength from tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would pull on the fresh seam."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Crack, pain, erection gone at once, dark swelling: torn. Surgery within 24 hours.</b></li><li>Blood at the opening: no blind catheter, first the picture.</li><li>Even after three days: repair it.</li><li>Close the door. Shame is the greatest delay.</li></ul>"
  });

  add({
   "id": "the-wrestlers-thick-ear-19m",
   "chapter": "auricular-haematoma",
   "chapterTitle": "Auricular (pinna) haematoma",
   "title": "His idol has ears like that",
   "teaser": "A 19-year-old wrestler has a tense purple bulge on his ear. He is proud: his idol looks like that. By next week it will be hard, and then no one can bring his ear back.",
   "specialty": "ENT",
   "hue": 328,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Drain, Then Press",
   "diagnosis": "Bleeding under the skin of the ear cartilage",
   "patient": "Man, 19 years, 74 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "72",
    "BP": "122/74",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Cartilage has no vessels of its own. Lifted off its skin, it starves."
   },
   "objectives": [
    {
     "t": "Do not let it wait",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain it well, and hold it flat",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look again tomorrow",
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
   "intro": "<p>Yesterday in training <b>an elbow hit his right ear</b>. The <b>front of the ear is swollen tight, soft and purple</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Hour, blow, knocked out, vomiting, hearing, dizziness, blood from the ear, earlier ears, bleeding tendency, blood thinners, tetanus",
       "a": "<b>20 hours ago; not knocked out; hears well; first time; no bleeding tendency; tetanus two years ago.</b>",
       "k": "key",
       "min": 1,
       "why": "Loss of hearing or blood from the canal would mean the skull.",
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
       "t": "Ear front and back, warmth, canal and drum, behind the ear, jaw, neck, head",
       "a": "<b>3 cm bulge, soft, folds gone; not hot; drum intact; no bruise behind the ear.</b>",
       "k": "key",
       "min": 1,
       "why": "A bruise behind the ear: base of the skull broken.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood tests or X-ray?",
       "tier": 3,
       "tat": 5,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Clotting only if it comes without a blow, or he bleeds easily.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Wait?",
     "q": "'It does not hurt much. Shall we wait a week?' What do you say?",
     "sec": "pearls",
     "teach": "Drain within 24–48 h, up to 7 days useful (STANDARD). Later hard: ENT/plastic surgeon.",
     "options": [
      {
       "t": "'No: today. In a week it would be hard, and the ear crumpled for good'",
       "ok": true,
       "why": "The clot turns into new, lumpy cartilage.",
       "ref": "Auricular haematoma chapter, glance, scenarios and pearls"
      },
      {
       "t": "'Yes, it will go by itself'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It goes, and takes the shape of the ear with it."
      },
      {
       "t": "'Rub it with ointment'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The blood lies too deep for an ointment."
      },
      {
       "t": "'It suits a wrestler'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "At 40 he may see it differently."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drain",
     "q": "How do you drain it best?",
     "sec": "glance",
     "teach": "Numb (block around the ear, plain lidocaine 3 mg/kg would be 220 mg, so stop at the 200 mg limit = 20 mL of 1%: far less needed; STANDARD), small cut in the fold, press out, wash. Needle only: comes back often.",
     "options": [
      {
       "t": "Numb it, make a small cut hidden in the fold, press everything out and rinse",
       "ok": true,
       "why": "A needle often leaves the clot behind.",
       "ref": "Auricular haematoma chapter, glance and scenarios; technique STANDARD"
      },
      {
       "t": "Cut right through the cartilage",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would harm what you want to save."
      },
      {
       "t": "Burn a hole with a hot paper clip",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That is for a fingernail: here it burns cartilage."
      },
      {
       "t": "Without numbing, as he is strong",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is needless pain, and he moves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "q": "The ear is flat again. Can he go?",
     "sec": "pearls",
     "teach": "Pressing dressing from both sides: rolls sewn through (bolster) 5–7 days, or moulded gauze + head bandage. Without it: full again tomorrow.",
     "options": [
      {
       "t": "Not yet: first a dressing that presses skin onto cartilage from both sides",
       "ok": true,
       "why": "Otherwise the hollow fills again tonight.",
       "ref": "Auricular haematoma chapter, glance, manage and pearls; days STANDARD"
      },
      {
       "t": "Yes, with a plaster",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not press at all."
      },
      {
       "t": "Yes, straight to training",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The next blow would fall on the open wound."
      },
      {
       "t": "Yes, with a drain for six weeks",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It opens the way for germs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next days",
     "multi": true,
     "q": "What do you agree on? Select all.",
     "sec": "manage",
     "teach": "Look after 24 h, then every 1–2 days. No contact sport for about 2 weeks. Red, hot, very painful INCLUDING the ear but NOT the lobe: cartilage infection: ciprofloxacin 500 mg × 2 (STANDARD), ENT.",
     "options": [
      {
       "t": "Look again after 24 hours",
       "ok": true,
       "why": "If it fills up, it is emptied again.",
       "ref": "Auricular haematoma chapter, glance and pearls"
      },
      {
       "t": "Come at once if it gets red, hot and very painful",
       "ok": true,
       "why": "Infected cartilage melts away within days.",
       "ref": "Auricular haematoma chapter, scenarios and drugs"
      },
      {
       "t": "Ear guards at each training",
       "ok": true,
       "why": "It is the cheapest treatment of all.",
       "ref": "Auricular haematoma chapter, glance"
      },
      {
       "t": "Take off the dressing tonight",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The hollow would fill again."
      },
      {
       "t": "Aspirin for the pain",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It makes it bleed further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A small child",
     "q": "The next day: a child of three with the same swelling on both ears. 'Fell off the bed.' What do you think of?",
     "sec": "populations",
     "teach": "Both ears, small child, story does not fit: beaten/pulled? Examine whole child, calmly, admit, call child protection. No accusations in front of the child.",
     "options": [
      {
       "t": "Violence: examine the whole child, keep the child safe, and call for help",
       "ok": true,
       "why": "A fall does not hit both ears.",
       "ref": "Auricular haematoma chapter, populations; steps STANDARD"
      },
      {
       "t": "A clumsy child",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could be the last chance to protect the child."
      },
      {
       "t": "A bleeding disease only, so home with tablets",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It must be asked too, but not in place of protection."
      },
      {
       "t": "Call the father, and shout at him",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It puts the child in more danger."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tense, soft bulge on the front of the ear after a blow: drain it today.</b></li><li>Then press from both sides for days. Look after 24 hours.</li><li>Red, hot, very painful: infected cartilage.</li><li>Both ears in a small child: think of violence.</li></ul>"
  });

  add({
   "id": "the-lump-on-the-scan-for-something-else-61m",
   "chapter": "renal-cell-carcinoma",
   "chapterTitle": "Renal cell carcinoma (kidney cancer)",
   "title": "A shadow by chance",
   "teaser": "An ultrasound for the gallbladder shows a shadow of 3.8 cm on the kidney of a 61-year-old man. 'Take out the kidney, then it is gone.' But he has only this one good kidney.",
   "specialty": "Urology / Oncology",
   "hue": 26,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Save the Rest",
   "diagnosis": "Small kidney cancer in a man with one weak kidney",
   "patient": "Man, 61 years, 73 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "152/92",
    "Pulse": "78",
    "SpO2": "97%",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Whoever takes too much here cures him of cancer, and sends him to dialysis."
   },
   "objectives": [
    {
     "t": "Find out what the shadow is",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take out only what is needed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the kidney's hidden signs",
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
   "intro": "<p>He has <b>no complaints from the kidney</b>. He <b>smokes and has had diabetes for years</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Red urine, side pain, weight, fever, night sweats, cough, bone pain, headache; smoking, stones, family with kidney or eye tumours; kidneys, painkillers",
       "a": "<b>No red urine; weight stable; 30 cigarettes a day for 35 years; uncle with 'something in the kidney'; creatinine 1.5 known.</b>",
       "k": "key",
       "min": 1,
       "why": "Smoking and high pressure are the greatest avoidable risks.",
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
       "t": "Belly, side, neck nodes, scrotum STANDING and LYING, legs, lungs, bones",
       "a": "<b>No lump felt; no varicose veins at the testicle; legs slim.</b>",
       "k": "key",
       "min": 1,
       "why": "A new varicose vein on the left that does not empty when lying: kidney vein blocked.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast, belly and chest",
       "tier": 1,
       "tat": 30,
       "a": "<b>3.8 cm in the lower pole of the LEFT, takes up contrast, NO fat; vein free; lungs clear.</b>",
       "k": "key",
       "why": "Fat inside would mean a harmless tumour.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood count, calcium, liver",
       "tier": 1,
       "tat": 15,
       "a": "<b>1.5, GFR about 52; Hb 14; calcium normal.</b>",
       "k": "key",
       "why": "Very high Hb or calcium can come from the tumour.",
       "sec": "invest"
      },
      {
       "t": "How much does each kidney do?",
       "tier": 2,
       "tat": 30,
       "a": "<b>Left 72%, right 28%.</b>",
       "k": "key",
       "why": "The tumour sits in the better one.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "A firm shadow in the ultrasound. What is the next step?",
     "sec": "glance",
     "teach": "CT with and without contrast: takes up contrast = suspicious; fat = harmless; water = cyst (Bosniak). Water before CT, metformin pause at GFR under 30 (STANDARD).",
     "options": [
      {
       "t": "CT with contrast of belly and chest",
       "ok": true,
       "why": "It shows what it is, and how far it has gone.",
       "ref": "Kidney cancer chapter, glance, Bhutan note, ddx and invest"
      },
      {
       "t": "Look again in two years",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "If it is cancer, it could be too late."
      },
      {
       "t": "Operate on the ultrasound alone",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One in five small tumours is harmless."
      },
      {
       "t": "Antibiotics",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He has no fever, no pain and clean urine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whole or part",
     "q": "The surgeon wants to remove the whole left kidney. What do you say?",
     "sec": "pearls",
     "teach": "Up to 7 cm, if feasible: only the tumour with a rim. Cancer is cured just as well, and kidney work stays. Whole left out: GFR about 15 left.",
     "options": [
      {
       "t": "Only the tumour with a rim: it heals just as well, and keeps him from dialysis",
       "ok": true,
       "why": "The left does 72 percent of the work.",
       "ref": "Kidney cancer chapter, glance, manage, populations and pearls"
      },
      {
       "t": "Yes, to be on the safe side",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would have a GFR of about 15."
      },
      {
       "t": "Take out both",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It means dialysis for life."
      },
      {
       "t": "Radiation of the whole belly",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would harm bowel and kidneys, without healing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The aunt of 84",
     "q": "A frail woman of 84 has a tumour of 2.5 cm. What do you suggest?",
     "sec": "scenarios",
     "teach": "Under 4 cm + frail: watch: picture after 3–6 months, then every 6–12 (STANDARD). Grows about 3 mm a year. Fast growth: ablation.",
     "options": [
      {
       "t": "Watch it with regular pictures",
       "ok": true,
       "why": "She will very probably never notice it.",
       "ref": "Kidney cancer chapter, glance, manage and scenarios; intervals STANDARD"
      },
      {
       "t": "Operate at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The operation is more dangerous than the tumour."
      },
      {
       "t": "Say nothing to her",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She has a right to know, and to decide."
      },
      {
       "t": "Chemotherapy",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It hardly works in kidney cancer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hidden signs",
     "multi": true,
     "q": "Behind which findings can a kidney tumour hide? Select all.",
     "sec": "presentation",
     "teach": "Red urine without pain: always look. Also fever for weeks, weight loss, broken bone, cough with round shadows.",
     "options": [
      {
       "t": "A new varicose vein at the left testicle that stays when lying",
       "ok": true,
       "why": "The tumour blocks the kidney vein.",
       "ref": "Kidney cancer chapter, presentation and scenarios"
      },
      {
       "t": "Haemoglobin of 19 without lung disease",
       "ok": true,
       "why": "The tumour makes the hormone for blood.",
       "ref": "Kidney cancer chapter, presentation and scenarios"
      },
      {
       "t": "High calcium with weight loss",
       "ok": true,
       "why": "Tumour substances release it from the bones.",
       "ref": "Kidney cancer chapter, presentation"
      },
      {
       "t": "Dandruff",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It has nothing to do with it."
      },
      {
       "t": "Dark urine only after beetroot",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The colour comes from the food."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "The tumour is out, the rim is clean. What matters most now?",
     "sec": "pearls",
     "teach": "Stop smoking today, pressure under 130/80, sugar, no ibuprofen, GFR twice a year. CT chest + belly by plan for 5 years (STANDARD). Uncle: family question, VHL if several tumours/young.",
     "options": [
      {
       "t": "Stop smoking, control pressure and sugar, protect the kidney, and have regular pictures",
       "ok": true,
       "why": "Smoking brings back this cancer, and others too.",
       "ref": "Kidney cancer chapter, Bhutan note, populations and pearls; plan STANDARD"
      },
      {
       "t": "Nothing: he is healed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In some it returns, even after years."
      },
      {
       "t": "Chemotherapy, to be safe",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It brings nothing after a small, clean removal."
      },
      {
       "t": "Ibuprofen for the scar",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It harms the rest of his kidney."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Firm shadow on the kidney: CT with contrast.</b></li><li>Up to 7 cm: take out the tumour, not the kidney, if possible.</li><li>Small in a frail person: watch.</li><li>New varicose vein, Hb of 19, high calcium: think of the kidney.</li></ul>"
  });

  add({
   "id": "a-sheet-of-expensive-tests-29f",
   "chapter": "inherited-thrombophilia",
   "chapterTitle": "Inherited thrombophilia",
   "title": "The list of expensive tests",
   "teaser": "A 29-year-old woman has a fresh clot in her leg. The intern has ticked eleven blood tests, to be sent abroad. Protein S comes back low. 'She has a hereditary disease,' they tell her.",
   "specialty": "Haematology",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask Before You Tick",
   "diagnosis": "Leg clot, with tests for inherited clotting done at the wrong time",
   "patient": "Woman, 29 years, 57 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "88",
    "BP": "112/70",
    "SpO2": "98%",
    "Temp": "36.9 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A wrong label stays in a file for life. A missed one can cost her sister's life."
   },
   "objectives": [
    {
     "t": "Ask what the test would change",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the right time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find what really counts",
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
   "intro": "<p>Three days ago she got <b>a clot in the left thigh vein</b>. She has <b>enoxaparin</b>. She cries: <b>'Will my children have it too?'</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before the clot: surgery, plaster, journey, pill, pregnancy; earlier clots, miscarriages; brothers, sisters, parents: clots, at what age; foam in urine, weight, bowel; warfarin and skin",
       "a": "<b>Pill with oestrogen for four months; 22 hours in a bus; two early miscarriages; MOTHER clot at 32, uncle died of a lung clot at 40; sister 22 wants the pill.</b>",
       "k": "key",
       "min": 1,
       "why": "Family: two under 45. Miscarriages: another disease must be asked.",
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
       "t": "Leg, other leg, skin net on the legs, belly, joints, lungs",
       "a": "<b>Left thigh swollen; a fine purple net on both knees; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "The net pattern on the skin fits the clot antibodies.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "The sheet: protein C, S and antithrombin, taken on day 1",
       "tier": 2,
       "tat": 10,
       "a": "<b>Protein S 38%, antithrombin 71%: 'low'.</b>",
       "k": "key",
       "why": "Fresh clot, heparin and the pill all lower them. The result means nothing.",
       "sec": "invest"
      },
      {
       "t": "Clot antibodies (lupus anticoagulant, anticardiolipin, beta-2)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Anticardiolipin strongly positive.</b>",
       "k": "key",
       "why": "Repeat after 12 weeks. It changes the drug.",
       "sec": "invest"
      },
      {
       "t": "Blood count, urine protein",
       "tier": 1,
       "tat": 10,
       "a": "<b>Platelets 118,000; no protein.</b>",
       "k": "key",
       "why": "Slightly low platelets fit as well.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Low protein S",
     "q": "'You have a hereditary disease.' Is it proved?",
     "sec": "pearls",
     "teach": "Low during: fresh clot, heparin (antithrombin), warfarin (C, S), pill, pregnancy (S), liver. Test: at least 3 months later, without drugs.",
     "options": [
      {
       "t": "No: at this time and on the pill the values are often low. Test again after three months",
       "ok": true,
       "why": "The word 'hereditary' must be taken back today.",
       "ref": "Thrombophilia chapter, glance, invest, scenarios and pearls"
      },
      {
       "t": "Yes, it says so on the sheet",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A number without its circumstances deceives."
      },
      {
       "t": "Yes, treat all her children",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "There is no proof, and no need."
      },
      {
       "t": "The test is wrong, throw it away",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is right, but taken at the wrong time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which test counts",
     "q": "Which of the eleven tests really changes her treatment today?",
     "sec": "glance",
     "teach": "Antiphospholipid antibodies: miscarriages, net on skin, low platelets, young. Positive twice 12 weeks apart: warfarin INR 2–3, NOT rivaroxaban/apixaban (STANDARD); pregnancy: heparin + aspirin.",
     "options": [
      {
       "t": "The clot antibodies: if positive she needs warfarin and not one of the new tablets",
       "ok": true,
       "why": "It is not inherited, but more important than all the others.",
       "ref": "Thrombophilia chapter, glance, Bhutan note and pearls; drug choice STANDARD"
      },
      {
       "t": "The gene for factor V",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is rare in Asia, and changes nothing today."
      },
      {
       "t": "All eleven alike",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They cost much, and most change nothing."
      },
      {
       "t": "None",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One of them decides about her drug."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Starting warfarin",
     "q": "She changes to warfarin. What must be observed?",
     "sec": "manage",
     "teach": "Heparin on for at least 5 days AND INR 2 or more for 24 h (STANDARD). Warfarin first lowers protein C: without heparin: black skin on breast, thigh, belly. Start 5 mg.",
     "options": [
      {
       "t": "Go on with heparin until the INR has been in range for a day, at least five days",
       "ok": true,
       "why": "At first warfarin makes the blood clot more.",
       "ref": "Thrombophilia chapter, presentation and manage; days STANDARD"
      },
      {
       "t": "Stop heparin on the first day",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Skin could die, and the clot grow."
      },
      {
       "t": "Begin with 50 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times the starting dose."
      },
      {
       "t": "Both for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "After INR is reached heparin goes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who else",
     "multi": true,
     "q": "In which people would you NOT test for inherited clotting? Select all.",
     "sec": "scenarios",
     "teach": "Test only if the answer changes something. Clot after surgery: length of treatment is clear. Negative test: does not protect.",
     "options": [
      {
       "t": "A man of 40 with a clot after a hip operation",
       "ok": true,
       "why": "The cause is known, and three months are enough.",
       "ref": "Thrombophilia chapter, glance and scenarios"
      },
      {
       "t": "Every woman who wants the pill, without clots in the family",
       "ok": true,
       "why": "It would find hardly anyone, and frighten many.",
       "ref": "Thrombophilia chapter, glance"
      },
      {
       "t": "A newborn with black patches on the skin and clots",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Without protein C the baby will die: test and treat at once."
      },
      {
       "t": "A woman of 25 with a clot in a brain vein, mother and aunt with clots",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Here it can change contraception and pregnancy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sister",
     "q": "The 22-year-old sister asks for the pill. What do you advise?",
     "sec": "scenarios",
     "teach": "Clots in mother + uncle under 45: no oestrogen, whatever the test says. Copper coil, progestogen implant, injection with caution (STANDARD). Pregnancy: plan early.",
     "options": [
      {
       "t": "No oestrogen: a coil or an implant, whatever a test may show",
       "ok": true,
       "why": "The family history counts for more than a normal test.",
       "ref": "Thrombophilia chapter, glance, manage and scenarios; methods STANDARD"
      },
      {
       "t": "The pill: she is healthy",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her sister was healthy as well, four months ago."
      },
      {
       "t": "The pill with aspirin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Aspirin does not protect enough here."
      },
      {
       "t": "No contraception at all",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A pregnancy brings a higher danger of clots than the coil."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fresh clot, heparin, pill, pregnancy: do not test protein C, S, antithrombin.</b></li><li>Test only if the answer changes something.</li><li>Miscarriages, skin net, low platelets: clot antibodies.</li><li>Clots in the family under 45: no oestrogen.</li></ul>"
  });

  add({
   "id": "platelets-of-eleven-hundred-63f",
   "chapter": "essential-thrombocythaemia",
   "chapterTitle": "Essential thrombocythaemia",
   "title": "Eleven hundred thousand",
   "teaser": "A 63-year-old woman's feet burn like fire. Only cold water helps. Her platelets are 1,120,000. 'Aspirin at once!' says one. 'Aspirin will make her bleed!' says the other. Both could be right.",
   "specialty": "Haematology",
   "hue": 194,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Too Many, Yet Bleeding",
   "diagnosis": "Essential thrombocythaemia (too many platelets from the marrow)",
   "patient": "Woman, 63 years, 52 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "146/86",
    "Pulse": "80",
    "Temp": "36.8 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next clot could stay in the brain. The wrong first tablet could make her bleed."
   },
   "objectives": [
    {
     "t": "First exclude simple reasons",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Check before aspirin",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the stroke that has announced itself",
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
   "intro": "<p>For months <b>the soles of her feet and her toes have burned, red and hot</b>. Two weeks ago <b>she could not see with one eye for ten minutes</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Feet: when, what helps; eye, speech, arm; clots, bleeding: gums, nose, stool; spleen removed; infection, TB, weight, iron, blood loss; smoking, sugar; family; tablets",
       "a": "<b>Burning at night, cold water helps; one eye dark for ten minutes; gums bleed at brushing for a month; no infection, no weight loss; spleen present; smokes at times.</b>",
       "k": "key",
       "min": 1,
       "why": "Clot signs AND bleeding gums: with very many platelets both are possible.",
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
       "t": "Feet, pulses, spleen, liver, gums, skin, nerves, eyes, nodes",
       "a": "<b>Toes red and hot, foot pulses GOOD; spleen just felt; small bruises; nerves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Good pulses: the large arteries are open. It is the smallest ones.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count again, smear",
       "tier": 1,
       "tat": 10,
       "a": "<b>Platelets 1,120,000; Hb 13.4; white cells 10.</b>",
       "k": "key",
       "why": "It is not a counting error.",
       "sec": "invest"
      },
      {
       "t": "Ferritin, CRP",
       "tier": 1,
       "tat": 15,
       "a": "<b>Both normal.</b>",
       "k": "key",
       "why": "Iron deficiency and infection are by far the most frequent causes.",
       "sec": "invest"
      },
      {
       "t": "JAK2, and BCR::ABL1",
       "tier": 1,
       "tat": 20,
       "a": "<b>JAK2 positive; BCR::ABL1 negative.</b>",
       "k": "key",
       "why": "BCR::ABL1 positive would be leukaemia with its own tablet.",
       "sec": "invest"
      },
      {
       "t": "Activity of von Willebrand factor",
       "tier": 1,
       "tat": 20,
       "a": "<b>21% (normal over 50).</b>",
       "k": "key",
       "why": "Too many platelets use it up. So she bleeds.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Most frequent",
     "q": "In a clinic in Bhutan: platelets of 650,000 in a woman of 30, ferritin 6. What is it most probably?",
     "sec": "scenarios",
     "teach": "Iron deficiency, infection, TB, inflammation, cancer, spleen removed. Treat, count again after 2–3 months. Only then genes.",
     "options": [
      {
       "t": "A reaction to iron deficiency: give iron, find the blood loss, and count again",
       "ok": true,
       "why": "Most high counts are reactions, not blood diseases.",
       "ref": "Thrombocythaemia chapter, glance, Bhutan note and scenarios"
      },
      {
       "t": "Blood cancer: chemotherapy",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The iron tablet would have healed her."
      },
      {
       "t": "Nothing: ignore it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The blood loss behind it would be missed."
      },
      {
       "t": "Take out the spleen",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The count would rise further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Aspirin now?",
     "q": "1,120,000 platelets, gums bleed, von Willebrand activity 21%. Aspirin today?",
     "sec": "pearls",
     "teach": "Over 1,000–1,500: check von Willebrand BEFORE aspirin. Under 30% or bleeding: no aspirin until the count has fallen. Then 75–100 mg.",
     "options": [
      {
       "t": "Not yet: first lower the platelets, then aspirin",
       "ok": true,
       "why": "With too little of this factor aspirin can cause severe bleeding.",
       "ref": "Thrombocythaemia chapter, manage, scenarios and pearls; limits STANDARD"
      },
      {
       "t": "Yes, 300 mg at once",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She is already bleeding from her gums."
      },
      {
       "t": "Yes, with warfarin as well",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The danger of bleeding would multiply."
      },
      {
       "t": "Never in her life",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "When the count has fallen it protects brain and feet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lower them",
     "q": "She is 63, JAK2 positive, and had a warning in her eye. What lowers the platelets?",
     "sec": "glance",
     "teach": "High risk (over 60 + JAK2, or clot): hydroxycarbamide 15 mg/kg = 780, so 500–1,000 mg daily (STANDARD). Goal under 400,000. Count weekly, then every 3 months. Ulcers on the leg, skin cancer: look.",
     "options": [
      {
       "t": "Hydroxycarbamide, with regular blood counts",
       "ok": true,
       "why": "It halves the danger of clots in those at high risk.",
       "ref": "Thrombocythaemia chapter, glance, manage and scenarios; dose STANDARD"
      },
      {
       "t": "Iron tablets",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Her ferritin is normal, so iron is not the reason."
      },
      {
       "t": "Take blood from her arm",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It lowers red cells, not platelets."
      },
      {
       "t": "Hydroxycarbamide 8 g a day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times her dose: the marrow would fail."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One eye dark",
     "q": "One eye was dark for ten minutes. What does it mean?",
     "sec": "presentation",
     "teach": "Small stroke of the eye: same day: neck arteries, ECG, pressure, sugar, fat. All stroke risks, not only platelets.",
     "options": [
      {
       "t": "A warning stroke: also check neck arteries, heart rhythm, pressure and sugar",
       "ok": true,
       "why": "Not everything comes from the platelets.",
       "ref": "Thrombocythaemia chapter, presentation and manage; stroke check STANDARD"
      },
      {
       "t": "Tired eyes",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In the next days the stroke could follow."
      },
      {
       "t": "New glasses",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Ten minutes of darkness is no question of glasses."
      },
      {
       "t": "It has passed, so nothing",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Passing is what makes it a warning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "With the years",
     "multi": true,
     "q": "What does she need to know for the years to come? Select all.",
     "sec": "manage",
     "teach": "Life expectancy nearly normal. Alarm: speech, arm, eye, chest, swollen belly (liver vein), black stool. Surgery: tell them. Rarely turns into scarred marrow/leukaemia.",
     "options": [
      {
       "t": "'With treatment most people live long with it'",
       "ok": true,
       "why": "The word 'marrow' frightens her more than it should.",
       "ref": "Thrombocythaemia chapter; STANDARD"
      },
      {
       "t": "No smoking, and good pressure and sugar",
       "ok": true,
       "why": "They add to the danger of clots.",
       "ref": "Thrombocythaemia chapter, manage"
      },
      {
       "t": "Sudden weakness, chest pain, a swollen belly or black stool: come at once",
       "ok": true,
       "why": "Clot and bleeding are both possible.",
       "ref": "Thrombocythaemia chapter, presentation"
      },
      {
       "t": "Stop the capsule when the count is normal",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is normal because of the capsule."
      },
      {
       "t": "Her children must all have marrow tests",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This disease is seldom passed on to children."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Many platelets: first iron, infection, TB, inflammation.</b></li><li>If they stay: JAK2 and BCR::ABL1.</li><li>Over a million: von Willebrand before aspirin.</li><li>Over 60 or after a clot: hydroxycarbamide and aspirin.</li></ul>"
  });
})();
