/* Clinical Quest cases, set 529 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: look beyond the first answer.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "always-at-five-in-the-morning-46f",
   "chapter": "inoca-minoca",
   "chapterTitle": "Angina and infarction with non-obstructive coronary arteries (INOCA/ANOCA, MINOCA)",
   "title": "Always at five in the morning",
   "teaser": "The arteries of her heart are 'clean as a whistle'. The report ends with: 'No heart disease, reassure.' But every morning at five a fist presses on her chest. She now takes propranolol for the fear. Since then it has been worse.",
   "specialty": "Cardiology",
   "hue": 344,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Clean Pipes, Real Pain",
   "diagnosis": "Vasospastic angina with open coronary arteries",
   "patient": "Woman, 46 years, 59 kg",
   "setting": "National referral hospital clinic",
   "vitals": {
    "Pulse": "64",
    "BP": "118/74",
    "SpO2": "98%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "A spasm can shut an open artery completely for minutes. The heart starves just as with a clot."
   },
   "objectives": [
    {
     "t": "Believe a pain in spite of a clean picture",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Catch the ECG at the right moment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the drug that opens, not the one that closes",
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
   "intro": "<p><b>Pressure behind the breast bone around five in the morning, ten minutes, sweating.</b> By day <b>she climbs stairs without any trouble</b>. She smokes.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When: rest, night, cold, effort?; how long; nitrate: how quickly helps?; migraine, white fingers; smoking, cocaine, triptans, ergotamine, cold remedies; fainting; new drugs; pregnancy lately; meals, lying (reflux)",
       "a": "<b>Only at rest, 4–6 am, almost daily; a relative's nitro spray helps in two minutes; migraine, takes a triptan twice a week; white fingers in the cold; 15 cigarettes.</b>",
       "k": "key",
       "min": 1,
       "why": "Night, migraine, white fingers, smoke: vessels that cramp.",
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
       "t": "Between attacks everything; pressing on the chest wall; murmur; thyroid; hands in cold water",
       "a": "<b>Normal; pain cannot be set off by pressing; fingers turn white in the cold.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal examination by day is exactly what is to be expected.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG at rest, by day",
       "tier": 1,
       "tat": 5,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "At ten in the morning she sleeps no longer, and neither does the spasm.",
       "sec": "invest"
      },
      {
       "t": "24–48-hour ECG with 12 leads or an ECG during an attack",
       "tier": 1,
       "tat": 15,
       "a": "<b>5:07 am: ST goes up 3 mm in the lower leads, eight minutes, then normal; three pauses.</b>",
       "k": "key",
       "why": "The proof lies in these eight minutes.",
       "sec": "invest"
      },
      {
       "t": "Look at the heart catheter pictures again",
       "tier": 2,
       "tat": 20,
       "a": "<b>No narrowing over 50%.</b>",
       "k": "key",
       "why": "'Not blocked' is not the same as 'healthy'.",
       "sec": "invest"
      },
      {
       "t": "In a specialised centre: test with acetylcholine",
       "tier": 3,
       "tat": 60,
       "a": "<b>Artery closes to a thread, with her typical pain; opens with nitrate.</b>",
       "k": "key",
       "why": "It is needed if the ECG has not caught it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Reassure?",
     "q": "The arteries are open. 'Not the heart.' What do you say?",
     "sec": "glance",
     "teach": "Chest pain + open arteries = INOCA: small vessels (effort) or SPASM (rest, 4–6 am). Real angina, real risk: infarct, rhythm. Not 'nerves'.",
     "options": [
      {
       "t": "Open by day does not mean open at five in the morning. It can be a spasm, and it can be treated",
       "ok": true,
       "why": "The camera came at the wrong time of day.",
       "ref": "INOCA chapter, glance, presentation and pearls"
      },
      {
       "t": "Right: reassure and discharge",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "So she would live on with a dangerous spasm."
      },
      {
       "t": "Reflux: omeprazole, done",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Nitrate in two minutes and ST at 5:07 say otherwise."
      },
      {
       "t": "A stent as a precaution",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "There is no narrowing which it could open."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Worse since",
     "q": "Since propranolol it has been worse. Why?",
     "sec": "pearls",
     "teach": "Non-selective beta-blocker (propranolol): closes the opening receptors, the narrowing ones win → spasm. Also stop: triptans, ergotamine, nasal decongestants, cocaine, nicotine.",
     "options": [
      {
       "t": "Propranolol removes the brake on the narrowing: stop it, and the triptan as well",
       "ok": true,
       "why": "Her own medicine cabinet makes the spasm.",
       "ref": "INOCA chapter, manage, populations and pearls"
      },
      {
       "t": "By chance",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The timing fits only too well."
      },
      {
       "t": "The dose is too low: double it",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The spasm would come more often and last longer."
      },
      {
       "t": "Because of the fear",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Fear does not lift the ST line."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The right one",
     "q": "What do you prescribe?",
     "sec": "manage",
     "teach": "Calcium blocker in a HIGH dose, in the EVENING: amlodipine 5 → 10 mg, or diltiazem 120–360 mg; + long nitrate at night if needed; nitro under the tongue. Statin. No smoking = half the treatment. No sudden stopping.",
     "options": [
      {
       "t": "Amlodipine or diltiazem in the evening, nitro spray at the bedside, a statin, and no more cigarettes",
       "ok": true,
       "why": "They let the vessel go, just at the time it cramps.",
       "ref": "INOCA chapter, glance, manage and drugs; doses and timing STANDARD"
      },
      {
       "t": "Bisoprolol alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not help against spasm, and can harm."
      },
      {
       "t": "Diazepam at night",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She would sleep through the danger."
      },
      {
       "t": "Aspirin 500 mg every morning",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "In large doses it can even promote spasm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another woman",
     "q": "Next: 34 years, three weeks after a birth, crushing pain, troponin high. In the catheter one artery is narrow like a smooth thread. What do you think of?",
     "sec": "scenarios",
     "teach": "SCAD: tear in the wall, blood presses the channel shut. Young woman, after birth, stress. Usually heals by itself: beta-blocker, aspirin, observe 3–5 days. NO stent if she is stable (tears on), no clot-dissolving.",
     "options": [
      {
       "t": "A tear in the artery wall: observe, beta-blocker, and no stent as long as she is stable",
       "ok": true,
       "why": "It heals by itself in most within weeks.",
       "ref": "INOCA chapter, presentation, manage, populations and scenarios; observation STANDARD"
      },
      {
       "t": "A clot: dissolve it",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could tear the wall further."
      },
      {
       "t": "Fat deposit: stent at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The stent can lengthen the tear."
      },
      {
       "t": "Tired from the baby",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Not with a high troponin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "High troponin",
     "multi": true,
     "q": "A man with a heart attack picture, but open arteries. What belongs to the search? Select all.",
     "sec": "invest",
     "teach": "MINOCA is a working title, not a diagnosis: heart MRI within ~2 weeks (inflammation, infarct, takotsubo); camera inside the vessel; clot from elsewhere (AF, PFO); clot in the LUNG; aorta. Treat the cause.",
     "options": [
      {
       "t": "A heart MRI soon: it separates inflammation, infarct and stress heart",
       "ok": true,
       "why": "It changes the treatment in many.",
       "ref": "INOCA chapter, invest and scenarios; timing STANDARD"
      },
      {
       "t": "Also think of a clot in the lung, and of the aorta",
       "ok": true,
       "why": "Both raise troponin with open arteries.",
       "ref": "INOCA chapter, ddx"
      },
      {
       "t": "A closer look inside the vessel for a torn plaque",
       "ok": true,
       "why": "Then he does need aspirin and a statin.",
       "ref": "INOCA chapter, invest and manage"
      },
      {
       "t": "Discharge with 'no heart attack'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He has had one, only the reason is missing."
      },
      {
       "t": "The same five drugs for everyone",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Against inflammation and spasm they are partly wrong."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Open arteries do not exclude heart pain.</b></li><li>At rest, 4–6 am, nitrate helps quickly: spasm. ECG in the attack.</li><li>Calcium blocker, no propranolol, no triptan, no smoke.</li><li>Young woman after a birth: torn artery wall, no stent if stable.</li></ul>"
  });

  add({
   "id": "healthy-every-festival-34m",
   "chapter": "occupational-asthma",
   "chapterTitle": "Occupational and work-related asthma",
   "title": "Healthy at every festival",
   "teaser": "His asthma obeys the calendar. During the festival week he sings and dances. On Monday, at four in the morning, he coughs again. Three sprays. Nobody has asked what stands on his table at four in the morning.",
   "specialty": "Chest medicine / Work health",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About Monday",
   "diagnosis": "Occupational asthma from flour",
   "patient": "Man, 34 years, 68 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "SpO2": "96%",
    "RR": "20",
    "Pulse": "88",
    "BP": "124/78"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The longer he stays in the flour dust, the surer it stays for life. But whoever takes him away too soon destroys the proof, and his living."
   },
   "objectives": [
    {
     "t": "Ask two questions of every adult with asthma",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it BEFORE he leaves the bakery",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save lungs and livelihood",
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
   "intro": "<p>Baker for six years. <b>First his nose ran, for a year he has had a cough and a wheeze, worst in the evening and at night.</b> <b>On holidays he needs no spray.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "'Better on days off? Better on holidays?'; job, tasks, dust; since when; nose, eyes; when after the start of work; colleagues; masks; earlier asthma; smoking; hobbies; how does he live on it, whom does he feed",
       "a": "<b>Twice 'yes'; sieves and tips flour from sacks; nose for two years; one colleague has 'left because of his lungs'; owns half of the bakery.</b>",
       "k": "key",
       "min": 1,
       "why": "The nose often comes first, months before the lungs.",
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
       "t": "Nose, lungs on a work-day evening; peak flow; skin of the hands",
       "a": "<b>Pale swollen nose; wheeze; peak flow 380 (his best 560).</b>",
       "k": "key",
       "min": 1,
       "why": "On a day off he may sound entirely normal.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lung function before and after the spray",
       "tier": 1,
       "tat": 15,
       "a": "<b>FEV₁ 71%, after the spray +16%.</b>",
       "k": "key",
       "why": "It is asthma. But from what?",
       "sec": "invest"
      },
      {
       "t": "Peak flow diary: at least 4 × a day, 3–4 weeks, WITH working days and days off",
       "tier": 1,
       "tat": 10,
       "a": "<b>Zigzag: falls each work week, climbs each weekend.</b>",
       "k": "key",
       "why": "A pencil and a cheap device prove what a hospital cannot.",
       "sec": "invest"
      },
      {
       "t": "Prick test or IgE for wheat, rye flour, amylase",
       "tier": 2,
       "tat": 20,
       "a": "<b>Wheat and amylase strongly positive.</b>",
       "k": "key",
       "why": "It supports it, alone it proves nothing: many healthy bakers are positive.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two questions",
     "q": "Which two questions belong to every adult with new asthma?",
     "sec": "glance",
     "teach": "'Better on days off? Better on holidays?' Yes → work-related until disproved. About 1 in 6 cases of adult asthma. Flour, paint spray (isocyanates), wood, latex, animals, cleaning sprays, solder.",
     "options": [
      {
       "t": "'Is it better on your days off? And on holidays?'",
       "ok": true,
       "why": "Ten seconds which can spare years.",
       "ref": "Occupational asthma chapter, glance and pearls; share STANDARD"
      },
      {
       "t": "'Do you have a cat at home?'",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A good question, but not the first with a baker."
      },
      {
       "t": "'Do you take your spray?'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Important, but it does not find the cause."
      },
      {
       "t": "None: asthma is asthma",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The cause would go on standing on his table."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not yet",
     "q": "He is worried: 'Should I stop work today?' What do you answer?",
     "sec": "pearls",
     "teach": "Mild–moderate: FIRST 3–4 weeks of diary AT work with good treatment, then decide. Off work already = proof hardly possible (compensation!). SEVERE attack/very low values: off at once, safety first.",
     "options": [
      {
       "t": "'Work for three more weeks with good treatment, and write down your peak flow four times a day. Then we have proof'",
       "ok": true,
       "why": "Without the proof neither office nor insurance will help him.",
       "ref": "Occupational asthma chapter, glance, scenarios and pearls; severity exception STANDARD"
      },
      {
       "t": "'Yes, hand in your notice today'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "No proof, no money, and perhaps the wrong diagnosis."
      },
      {
       "t": "'No, never, take more spray'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His lungs would pay for it all his life."
      },
      {
       "t": "'It is your decision', and next, please",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He needs a plan, not a shrug."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now it is proven",
     "q": "The diary shows the zigzag. What is the actual treatment?",
     "sec": "manage",
     "teach": "AWAY from the substance, completely, best within 12 months of the first symptoms: then a third heals, two thirds keep something. Mask alone: not enough. Sprays: as with any asthma (steroid + formoterol).",
     "options": [
      {
       "t": "He must get away from the flour dust altogether, as soon as possible. Sprays only accompany this",
       "ok": true,
       "why": "No spray is stronger than twelve hours of dust.",
       "ref": "Occupational asthma chapter, glance, manage and pearls"
      },
      {
       "t": "A paper mask, and carry on",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Thousandths of a gram are enough for him."
      },
      {
       "t": "Prednisolone every day",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It covers it up while the lung is remodelled."
      },
      {
       "t": "Antihistamine before every shift",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It dries the nose, not the bronchi."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His living",
     "q": "'I have three children and half a bakery.' What do you do with this sentence?",
     "sec": "scenarios",
     "teach": "A diagnosis without a plan drives him back. Change the task: sales, books, delivery; partner does flour. Dust-free: extraction, liquid dough, pour slowly, wet cleaning. Letter for office/labour ministry, compensation.",
     "options": [
      {
       "t": "Look for a way with him: he takes over sales and books, his partner the flour, extraction and wet cleaning. And a letter to the authorities",
       "ok": true,
       "why": "He stays a father and a baker, only not at the trough.",
       "ref": "Occupational asthma chapter, manage and scenarios; dust control STANDARD"
      },
      {
       "t": "'Health comes first', and close the file",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He will be back at the trough on Monday."
      },
      {
       "t": "Write 'bronchitis' so that he keeps his job",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It hides the danger, for others too."
      },
      {
       "t": "Ring his partner without asking him",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is his secret and his decision."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "multi": true,
     "q": "What do you do for the people who are still standing in the dust? Select all.",
     "sec": "manage",
     "teach": "One case = a sentinel: check colleagues (questions, peak flow), inspect the workplace, first remove the dust, then masks (P2/P3). New apprentices: baseline + every 3–6 months in the first 2 years. Hospital: powder-free gloves, disinfectant wipes rather than sprays.",
     "options": [
      {
       "t": "Question and test the colleagues, one had already left",
       "ok": true,
       "why": "He was the first witness.",
       "ref": "Occupational asthma chapter, manage (co-worker screening)"
      },
      {
       "t": "Remove the dust at the source, before one distributes masks",
       "ok": true,
       "why": "The best mask is air without dust.",
       "ref": "Occupational asthma chapter, glance and pearls; hierarchy STANDARD"
      },
      {
       "t": "Check new apprentices in the first two years",
       "ok": true,
       "why": "Most fall ill at the beginning.",
       "ref": "Occupational asthma chapter, populations; schedule STANDARD"
      },
      {
       "t": "Only employ people without allergies",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is unjust, and predicts little."
      },
      {
       "t": "Keep it quiet, so that the bakery doesn't suffer",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The next one is already coughing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Every adult with asthma: better on days off? On holidays?</b></li><li>Diary four times a day for three weeks, BEFORE he leaves the job.</li><li>Treatment = away from the substance, within a year. A mask is not enough.</li><li>Plan for his living, and check his colleagues.</li></ul>"
  });

  add({
   "id": "the-strongest-man-in-town-27m",
   "chapter": "anabolic-steroid-misuse",
   "chapterTitle": "Anabolic–androgenic steroid misuse",
   "title": "The strongest man in town",
   "teaser": "They have been trying for a child for two years. She has had seven examinations, he none: 'With me everything's fine, look at me!' He lifts 180 kilos. His testicles are as small as hazelnuts.",
   "specialty": "General practice / Hormones",
   "hue": 220,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Big Arms, Empty Sample",
   "diagnosis": "Anabolic steroid misuse with infertility and thick blood",
   "patient": "Man, 27 years, 98 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "BP": "162/98",
    "Pulse": "92",
    "SpO2": "97%",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His blood is as thick as syrup, his heart is growing in the wrong way. And the most dangerous weeks come after stopping."
   },
   "objectives": [
    {
     "t": "Ask without judging",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the damage he cannot see",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Accompany him safely through stopping",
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
   "intro": "<p>Trainer in a gym. <b>Headache, bad skin on his back, easily irritated.</b> They come <b>because she does not get pregnant</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone. 'Many in the gym take something. You too? I ask in order to help': what, injection or tablet, how much, cycle, how long, whose needles; other things (diuretics, thyroid, clenbuterol, insulin!); chest pain, breath, clots; mood, anger, sleep; erection; plans",
       "a": "<b>Testosterone 500 mg/week plus tablets, in cycles for four years; shares ampoules; anger; between the cycles 'as if switched off'.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal replacement is about 100 mg a week. Insulin among bodybuilders kills through low sugar.",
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
       "t": "Pressure, muscles, skin, breasts (tender lump), testicles (volume), hair, liver, injection sites, heart, calves",
       "a": "<b>162/98; acne on the back; tender lump behind both nipples; testicles 6 mL each (normal over 15); one hot, hard spot on his buttock.</b>",
       "k": "key",
       "min": 1,
       "why": "The brain sees so much testosterone that it switches the testicles off.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>Haematocrit 0.58; Hb 19.4.</b>",
       "k": "key",
       "why": "Over 0.54: danger of clot and stroke.",
       "sec": "invest"
      },
      {
       "t": "Fats, liver, CK",
       "tier": 1,
       "tat": 10,
       "a": "<b>HDL 14 mg/dL; ALT 88, GGT normal; CK 900.</b>",
       "k": "key",
       "why": "ALT also comes from muscles: GGT normal speaks for this.",
       "sec": "invest"
      },
      {
       "t": "LH, FSH, testosterone; semen",
       "tier": 1,
       "tat": 15,
       "a": "<b>LH, FSH practically zero; testosterone very high; NO sperm.</b>",
       "k": "key",
       "why": "LH zero + high testosterone: it comes from outside.",
       "sec": "invest"
      },
      {
       "t": "ECG, heart ultrasound; hepatitis B, C, HIV",
       "tier": 1,
       "tat": 30,
       "a": "<b>Thick left heart, pump 50%; all negative.</b>",
       "k": "key",
       "why": "27 years, and the heart of a sixty-year-old.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How to ask",
     "q": "How do you ask so that he tells the truth?",
     "sec": "pearls",
     "teach": "Normalise, reason, confidential, no moral: 'Many here take something. I ask so that I can look after you.' Otherwise he won't return. Ask every muscular man with infertility, acne, breast, high pressure.",
     "options": [
      {
       "t": "'Many who train take something. I am not asking to tell you off, but to look after you. What about you?'",
       "ok": true,
       "why": "He looks at the floor, then he tells all.",
       "ref": "Anabolic steroid chapter, glance and pearls; wording STANDARD"
      },
      {
       "t": "'You're surely taking drugs?'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would get up and leave."
      },
      {
       "t": "Don't ask, it is embarrassing",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then she goes to her eighth examination."
      },
      {
       "t": "Ask in front of his wife",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would protect himself, not her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why no child",
     "q": "So much testosterone, and no sperm. Why?",
     "sec": "glance",
     "teach": "Testosterone from outside → pituitary stops LH/FSH → testicles sleep, shrink, no sperm. After stopping: usually back in 6–12 (up to 24) months. NEVER give testosterone for infertility!",
     "options": [
      {
       "t": "His brain sees enough, and switches the testicles off. After stopping it usually returns, but it can take a year or more",
       "ok": true,
       "why": "More of it from outside, nothing from inside.",
       "ref": "Anabolic steroid chapter, glance and scenarios; recovery time STANDARD"
      },
      {
       "t": "He needs even more testosterone",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would seal the shutdown."
      },
      {
       "t": "It must be her",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Seven examinations say no."
      },
      {
       "t": "Too tight trousers",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "They do not make LH zero."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Haematocrit 0.58",
     "q": "Haematocrit 0.58 and headache. What do you do?",
     "sec": "scenarios",
     "teach": "Stop testosterone, drink, bloodletting 450 mL (repeat to under 0.50–0.54). Pressure: amlodipine 5 mg/ACE blocker. Stroke, chest, calf signs: ambulance. No diuretic, no EPO.",
     "options": [
      {
       "t": "Stop testosterone, let 450 mL of blood, and lower the pressure",
       "ok": true,
       "why": "His blood must flow again.",
       "ref": "Anabolic steroid chapter, glance and scenarios; volume and target STANDARD"
      },
      {
       "t": "Iron tablets, to stay strong",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They would thicken it further."
      },
      {
       "t": "Water tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They make it still thicker."
      },
      {
       "t": "Observe it for a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "A stroke does not wait so long."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stopping",
     "q": "He says: 'Then I'll stop today.' What do you warn him about?",
     "sec": "pearls",
     "teach": "Weeks 2–12: low: no drive, no desire, weak, DEPRESSION, SUICIDE. Appointment in 2, 4, 8, 12 weeks, ask directly; someone who knows; endocrinologist (hCG/clomifene in selected). Do not 'treat' himself with internet drugs.",
     "options": [
      {
       "t": "'In the next weeks you may fall into a hole: no strength, no desire, dark thoughts. It passes. We'll meet every two weeks, and your wife should know'",
       "ok": true,
       "why": "Whoever knows of the hole does not fall so deep.",
       "ref": "Anabolic steroid chapter, scenarios and pearls; schedule STANDARD"
      },
      {
       "t": "Nothing: stopping is healthy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Some have taken their lives in these weeks."
      },
      {
       "t": "'Start the next cycle if you feel bad'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That's how it has been going for four years."
      },
      {
       "t": "Antidepressants for all as a precaution",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Only if depression shows itself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If he can't stop",
     "multi": true,
     "q": "His friend does not want to stop. What do you offer him in spite of that? Select all.",
     "sec": "manage",
     "teach": "Harm reduction: own sterile needles, never share, hepatitis B vaccine, no tablets of the 17-alkyl type (liver), no insulin/diuretics; blood, pressure, ECG every 3–6 months. Hot hard injection spot + fever: pus. Women: deep voice, hair STAY. Young people: growth stops.",
     "options": [
      {
       "t": "Clean needles of his own, hepatitis B vaccine, and tests every few months",
       "ok": true,
       "why": "Whoever comes back can still decide differently.",
       "ref": "Anabolic steroid chapter, manage, drugs and pearls; harm-reduction details STANDARD"
      },
      {
       "t": "A clear warning about insulin and water tablets",
       "ok": true,
       "why": "These two kill within hours.",
       "ref": "Anabolic steroid chapter, manage; STANDARD"
      },
      {
       "t": "Look at a hot, hard injection spot: it can be full of pus",
       "ok": true,
       "why": "Oil from an unknown kitchen is not sterile.",
       "ref": "Anabolic steroid chapter; abscess STANDARD"
      },
      {
       "t": "Come back only when you have stopped",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would never come back."
      },
      {
       "t": "Write him a prescription for testosterone, then it's at least clean",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "One does not prescribe harm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Muscular man, no child, acne, small testicles: ask kindly.</b></li><li>LH zero and high testosterone: it comes from outside. Never treat infertility with testosterone.</li><li>Haematocrit over 0.54: stop, bloodletting.</li><li>After stopping: depression. See him every two weeks.</li></ul>"
  });

  add({
   "id": "the-boy-in-the-last-row-8m",
   "chapter": "chronic-suppurative-otitis-media",
   "chapterTitle": "Chronic suppurative otitis media (CSOM)",
   "title": "The boy in the last row",
   "teaser": "'He doesn't listen, he's lazy,' writes the teacher. He sits in the last row, because the others say he smells. For seven months his ear has been running. It doesn't hurt, so nobody has worried.",
   "specialty": "Ear, nose and throat / School health",
   "hue": 64,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "First Row, Dry Ear",
   "diagnosis": "Chronic suppurative otitis media",
   "patient": "Boy, 8 years, 22 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "92",
    "RR": "20",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every wet week costs hearing. And the drops from the shop can destroy the inner ear through the hole."
   },
   "objectives": [
    {
     "t": "Know what heals: dry, not swallow",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Leave out the wrong drops",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the dangerous ear",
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
   "intro": "<p><b>For seven months pus from his right ear, without pain, without fever.</b> He has had <b>four courses of amoxicillin, and drops from the shop</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, painless?; smell, blood; hearing, school; swimming in the river; what drops (gentamicin/neomycin?), what tablets; dizziness, headache, fever, face; TB, HIV; brothers and sisters; cotton wool, oil in the ear",
       "a": "<b>After an earache in spring; bathes in the river; drops contain GENTAMICIN; no dizziness; a grandmother with a cough.</b>",
       "k": "key",
       "min": 1,
       "why": "Painless and long: chronic. Pain or fever would be new, and an alarm.",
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
       "t": "Mop the ear dry with a cotton wick, THEN look: hole: middle or upper edge? white crumbs?; smile, close eyes; behind the ear; walk straight; whisper from 60 cm on each side",
       "a": "<b>Hole in the MIDDLE; pus without a stench; no crumbs; face equal; whisper on the right not heard.</b>",
       "k": "key",
       "min": 1,
       "why": "Hole at the upper edge + stench + white crumbs = cholesteatoma: surgeon.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Hearing test",
       "tier": 1,
       "tat": 15,
       "a": "<b>Right 40 dB loss, conductive type; left normal.</b>",
       "k": "key",
       "why": "In the last row he hears half of the lesson.",
       "sec": "invest"
      },
      {
       "t": "Swab, only if it goes on running in spite of proper care",
       "tier": 2,
       "tat": 5,
       "a": "<b>Not needed at the start.</b>",
       "k": "key",
       "why": "Mostly Pseudomonas: amoxicillin never reaches it.",
       "sec": "invest"
      },
      {
       "t": "TB test if several holes, pale tissue or a cough at home",
       "tier": 1,
       "tat": 10,
       "a": "<b>Grandmother: Xpert negative.</b>",
       "k": "key",
       "why": "We asked, and could calm the family.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why did it fail",
     "q": "Four courses of amoxicillin have not helped. Why?",
     "sec": "pearls",
     "teach": "Germs (Pseudomonas, Staph.) sit in the pus outside: tablets hardly reach them, and amoxicillin does not act on Pseudomonas. Heals: CLEAN + DRY + quinolone DROPS.",
     "options": [
      {
       "t": "The drug does not reach the place, and does not hit the germ. The ear must be cleaned and treated locally",
       "ok": true,
       "why": "One does not wash a floor by swallowing soap.",
       "ref": "CSOM chapter, glance and pearls; germ data STANDARD"
      },
      {
       "t": "The dose was too small",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "More of the wrong stays wrong."
      },
      {
       "t": "The boy has no defence",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He has a wet ear, not a weak body."
      },
      {
       "t": "It must run until everything is out",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It runs until hearing is gone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "What do you do and prescribe today?",
     "sec": "manage",
     "teach": "Dry mopping: twist clean tissue/cotton wick, 1 min in, change until dry, 3–4 × a day; then ciprofloxacin drops 0.3% 3–5 drops × 2, press on the tragus, lie 3–5 min; 10–14 days. Nothing left in the ear. No oil, no water.",
     "options": [
      {
       "t": "Show the mother how to mop the ear dry with a wick, then ciprofloxacin drops twice daily for 10–14 days",
       "ok": true,
       "why": "Mopping is half of the treatment, and free.",
       "ref": "CSOM chapter, glance, manage and drugs; technique STANDARD"
      },
      {
       "t": "Drops into the pus, without cleaning",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They float on top, and run out again."
      },
      {
       "t": "Ceftriaxone into the muscle for a week",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It hurts, and does not dry the ear."
      },
      {
       "t": "Warm oil with garlic",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Oil and garlic feed the fungi."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drops from the shop",
     "q": "The drops from the shop contain gentamicin. What do you say?",
     "sec": "pearls",
     "teach": "With a HOLE: no gentamicin/neomycin/framycetin drops: can run into the inner ear: deaf, dizzy, for ever. Quinolone drops are safe. Also no alcohol/vinegar.",
     "options": [
      {
       "t": "Throw them away: through the hole they can damage the inner ear for ever",
       "ok": true,
       "why": "A gap in the drum changes the rules.",
       "ref": "CSOM chapter, glance and pearls"
      },
      {
       "t": "Use them up first",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Every further day is a risk."
      },
      {
       "t": "Take twice as much",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would be twice the danger."
      },
      {
       "t": "Swallow them instead",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They do not work like that, and are not harmless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The dangerous ear",
     "q": "Which ear must go to the surgeon, some of them today?",
     "sec": "presentation",
     "teach": "SOON: hole at the upper edge, stench, white crumbs, tissue (polyp); running > 3 months in spite of care; hearing loss. TODAY: fever, headache, vomiting, drowsy; crooked face; dizziness with vomiting; swelling behind the ear: IV ceftriaxone + metronidazole, CT.",
     "options": [
      {
       "t": "Stench with white crumbs at the upper edge: soon. Crooked face, dizziness, fever with headache, or swelling behind the ear: today",
       "ok": true,
       "why": "Behind this thin bone lies the brain.",
       "ref": "CSOM chapter, glance, presentation, scenarios and pearls"
      },
      {
       "t": "None, it's only an ear",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "People still die of ears."
      },
      {
       "t": "Every running ear today",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Most heal with a wick and drops."
      },
      {
       "t": "Only when both ears run",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One is enough for danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The last row",
     "multi": true,
     "q": "The ear is dry after two weeks. What does the boy still need? Select all.",
     "sec": "manage",
     "teach": "Dry: cotton with vaseline when washing, no river until closed. Letter to the teacher: FRONT row, good ear to the class. Hearing again in 3 months; hole > 3 months dry: tympanoplasty (from ~8–10 years). Each running again: mop the same day. HIV test if often/severe. Smoke out.",
     "options": [
      {
       "t": "A letter to the teacher: first row, with the good ear towards the class. He is not lazy, he did not hear",
       "ok": true,
       "why": "This letter is perhaps the best medicine.",
       "ref": "CSOM chapter, populations (school support); seating STANDARD"
      },
      {
       "t": "Keep it dry: cotton with vaseline for washing, no bathing in the river",
       "ok": true,
       "why": "Water brings the germs back in.",
       "ref": "CSOM chapter, glance; method STANDARD"
      },
      {
       "t": "Hearing test again in three months, and closing the hole by operation if it stays",
       "ok": true,
       "why": "A closed drum stays dry by itself.",
       "ref": "CSOM chapter, glance and manage; timing STANDARD"
      },
      {
       "t": "Antibiotic tablets every month as a precaution",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They breed resistant germs, and do not keep it dry."
      },
      {
       "t": "Plug the ear with cotton day and night",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Damp and warm: germs love it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Ear runs without pain for weeks: mop dry and ciprofloxacin drops, not tablets.</b></li><li>No gentamicin drops with a hole in the drum.</li><li>Stench, crumbs, crooked face, dizziness, headache: surgeon.</li><li>Hearing test, first row, keep it dry.</li></ul>"
  });

  add({
   "id": "too-young-for-hot-flushes-31f",
   "chapter": "premature-ovarian-insufficiency",
   "chapterTitle": "Premature ovarian insufficiency",
   "title": "Too young for hot flushes",
   "teaser": "Eight months without a period. 'Stress,' says the first. 'The pill, then it'll come back,' says the second. She is 31, and throws off the blanket at night. Her mother says: 'I had that too, but I was fifty.'",
   "specialty": "Women's health / Hormones",
   "hue": 316,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not Just Stress",
   "diagnosis": "Premature ovarian insufficiency",
   "patient": "Woman, 31 years, 52 kg",
   "setting": "Regional hospital clinic",
   "vitals": {
    "BP": "114/70",
    "Pulse": "78",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It is not only about children. Without oestrogen, bones and heart age by decades within a few years."
   },
   "objectives": [
    {
     "t": "Not call a missing period 'stress' without a test",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the cause, also for the family",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Replace what is missing, until fifty",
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
   "intro": "<p><b>No period for eight months, night sweats, sleeps badly, closeness hurts.</b> <b>She has been married for one year, and wants children.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Period from the beginning; pregnancy?; hot, dry, sleep, mood; weight, sport, eating; milk from the breast, headache; chemotherapy, radiation, operation, mumps; thyroid, adrenal, vitiligo, sugar; mother/sisters: menopause when? Learning difficulties in boys of the family (FMR1); height, heart",
       "a": "<b>Regular until last year; no weight loss, no sport; an operation for a cyst at 24; mother at 50; HER BROTHER'S SON: 'slow at school, flaps his hands'.</b>",
       "k": "key",
       "min": 1,
       "why": "The nephew can be the key to the aunt.",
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
       "t": "Height, skin (brown, white patches), neck (thyroid, webbed), breasts, belly scars, pressure; gentle: vagina dry?",
       "a": "<b>1.58 m; white patches on the hands; thyroid slightly enlarged; vagina dry.</b>",
       "k": "key",
       "min": 1,
       "why": "White patches + thyroid: think of an immune attack, also on the adrenal.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test",
       "tier": 1,
       "tat": 3,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It is ALWAYS the first test.",
       "sec": "invest"
      },
      {
       "t": "FSH, oestradiol, prolactin, TSH",
       "tier": 1,
       "tat": 15,
       "a": "<b>FSH 68 IU/L; oestradiol very low; prolactin normal; TSH 7.</b>",
       "k": "key",
       "why": "FSH over 25 once is enough today, with the story. High FSH: the brain shouts, the ovary is silent.",
       "sec": "invest"
      },
      {
       "t": "Chromosomes, FMR1, antibodies (21-hydroxylase, TPO)",
       "tier": 2,
       "tat": 20,
       "a": "<b>46,XX; FMR1 premutation; 21-hydroxylase negative; TPO positive.</b>",
       "k": "key",
       "why": "Everyone under 40 should have them.",
       "sec": "invest"
      },
      {
       "t": "Bone density",
       "tier": 1,
       "tat": 20,
       "a": "<b>Already below what is expected for her age.</b>",
       "k": "key",
       "why": "Eight months without oestrogen, perhaps longer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stress?",
     "q": "Eight months without a period at 31. What do you do before saying 'stress'?",
     "sec": "invest",
     "teach": "Pregnancy test → FSH, oestradiol, prolactin, TSH. FSH HIGH = ovary. FSH LOW + thin/sport = brain (hypothalamus). Prolactin high = pituitary. Normal + hair/acne = PCOS. From 3 months on: examine.",
     "options": [
      {
       "t": "Pregnancy test, then FSH, oestradiol, prolactin and TSH",
       "ok": true,
       "why": "One tube separates four causes.",
       "ref": "POI chapter, glance, ddx and invest"
      },
      {
       "t": "Nothing: wait one more year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Her bones would not wait with her."
      },
      {
       "t": "The pill, so that it bleeds",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It bleeds, and hides the diagnosis."
      },
      {
       "t": "A holiday",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Hot flushes do not come from too much work."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How do you say it",
     "q": "FSH 68. She asks: 'Will I never have children?' What do you say?",
     "sec": "pearls",
     "teach": "Not 'menopause', not 'infertile': 'Your ovaries work only now and then.' About 5% become pregnant by themselves (also: if NOT wanted: contraception!). Egg donation: best chance. Time, a second talk, support.",
     "options": [
      {
       "t": "'Your ovaries work very little, much too early. About five in a hundred still get pregnant naturally. And there are other ways. You are not alone with this'",
       "ok": true,
       "why": "Honest, and the door stays open.",
       "ref": "POI chapter, scenarios and pearls; wording STANDARD"
      },
      {
       "t": "'You are infertile'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is hard, and not even true."
      },
      {
       "t": "'You are in menopause, that is natural'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At 31 it is not natural, and must be treated."
      },
      {
       "t": "'It will come back, don't worry'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "False hope costs her the time for other ways."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hormones",
     "q": "'Hormones? They cause breast cancer!' What do you answer?",
     "sec": "manage",
     "teach": "That study: women over 60 (average 63). She only gets back what others her age have: until ~50. Estradiol patch 50–100 µg/day or tablet 2–4 mg + progestogen (womb!), or the pill. Without: bone, heart, brain. Not after breast cancer.",
     "options": [
      {
       "t": "'You only get back what every other 31-year-old has. Up to about fifty this protects bones and heart, and does not raise the risk above that of others'",
       "ok": true,
       "why": "It is not an extra, it is a replacement.",
       "ref": "POI chapter, glance, manage, scenarios and pearls; doses STANDARD"
      },
      {
       "t": "'You are right, better none'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would give her the bones of an old woman at 45."
      },
      {
       "t": "Oestrogen alone, without a second hormone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With a womb this can cause cancer of the lining."
      },
      {
       "t": "Only for six months",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The gap lasts nineteen years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The nephew",
     "q": "She has an FMR1 premutation. What does it mean for the family?",
     "sec": "glance",
     "teach": "Carrier: ovaries fail early (about 1 in 5), tremor/unsteady gait in old men. In her children it can grow to the full mutation: fragile X (learning difficulty, autism). Genetic advice: brother, sisters, nephew: test.",
     "options": [
      {
       "t": "The nephew may have fragile X syndrome, and sisters may be carriers. Offer genetic counselling to the family",
       "ok": true,
       "why": "Two riddles in one family, one answer.",
       "ref": "POI chapter, glance, invest and pearls; details STANDARD"
      },
      {
       "t": "Nothing, it only concerns her",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her sister wants children next year."
      },
      {
       "t": "That all women in the family will be infertile",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Most carriers have children."
      },
      {
       "t": "Tell the brother on the telephone, without her",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "First she decides, then she tells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "multi": true,
     "q": "What do you plan with her? Select all.",
     "sec": "manage",
     "teach": "DXA now and every 2–5 years; weight-bearing exercise, calcium 1,000 mg, vitamin D. Pressure, fats. TSH yearly, adrenal: if antibodies positive. Vagina: local oestrogen. Mood, partner. BEFORE chemotherapy in others: freeze eggs. Turner: heart ultrasound.",
     "options": [
      {
       "t": "Bone density, exercise, calcium and vitamin D, and check pressure and fats every year",
       "ok": true,
       "why": "So she stays upright at seventy.",
       "ref": "POI chapter, invest and manage; intervals STANDARD"
      },
      {
       "t": "Treat the thyroid, and look for other immune diseases in the years to come",
       "ok": true,
       "why": "An immune system that errs often errs twice.",
       "ref": "POI chapter, invest and manage"
      },
      {
       "t": "Ask how she and her husband are doing, and offer a talk",
       "ok": true,
       "why": "A small lab value has changed a whole plan of life.",
       "ref": "POI chapter, manage (psychological support)"
      },
      {
       "t": "No contraception needed for women who do not want a child",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Five in a hundred do become pregnant."
      },
      {
       "t": "Stop the hormones as soon as the flushes are gone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is not about the flushes."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>No period for over three months under 40: pregnancy test, then FSH.</b></li><li>FSH over 25 with the story: ovarian insufficiency.</li><li>Oestrogen WITH progestogen until about 50: replacement, not an extra.</li><li>Chromosomes, FMR1, thyroid, adrenal. Not 'infertile': about 5% conceive.</li></ul>"
  });
})();
