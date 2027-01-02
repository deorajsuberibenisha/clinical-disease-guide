/* Clinical Quest cases, set 553 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "always-the-left-nostril-14m",
   "chapter": "juvenile-nasopharyngeal-angiofibroma",
   "chapterTitle": "Juvenile nasopharyngeal angiofibroma (JNA)",
   "title": "Always the left nostril",
   "teaser": "Burnt with silver nitrate four times, bleeding for the fifth. Always left, always a bowlful. He breathes through his mouth, his voice sounds as if he had a peg on his nose. You see something smooth and red at the back. 'Let's quickly take a piece of it,' says the registrar, and is already holding the forceps.",
   "specialty": "Ear, nose and throat",
   "hue": 2,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Put the Forceps Down",
   "diagnosis": "Juvenile nasopharyngeal angiofibroma",
   "patient": "Boy, 14 years, 45 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "98",
    "BP": "104/64",
    "SpO2": "98%",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "What's sitting back there consists almost entirely of blood vessels that can't squeeze shut. A small piece out of it here, without preparation, and there's not enough blood in the building."
   },
   "objectives": [
    {
     "t": "Recognise the pattern: boy, one side, blocked, bleeding",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take a picture, not a sample",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prepare the operation so that he hardly bleeds",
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
   "intro": "<p><b>Nosebleeds on the left only for seven months, heavy ones.</b> <b>Left nostril blocked all the time.</b> <b>Cauterised four times.</b> Hb <b>8.9</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which side, always?; how much (bowl, clots), how long; BLOCKED one side, since when; voice, snoring, mouth breathing; hearing dull on the same side; cheek swollen, eye pushed forward, double vision, headache; smell, pus; weight, neck lumps; bruises, bleeding after teeth, family; painkillers; how often burnt",
       "a": "<b>Always left; blocked for eight months; hears dully on the left; cheek a little fuller; no bruises, tooth extraction without trouble.</b>",
       "k": "key",
       "min": 1,
       "why": "Ordinary nosebleeds change sides and don't block.",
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
       "t": "Pulse, pressure, pale; nose with light from the front and with the scope: ONLY LOOK; palate: bulging?; cheek, eye (movement, vision); eardrum; neck nodes; skin: bruises, small red spots on the lips",
       "a": "<b>Smooth, red-blue lump at the back left; palate bulges slightly; eye good; fluid behind the left eardrum; no nodes, no spots.</b>",
       "k": "key",
       "min": 1,
       "why": "Fluid behind only ONE eardrum: something's blocking the tube from the nose side.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast, and MRI",
       "tier": 1,
       "tat": 30,
       "a": "<b>Strongly enhancing mass at the back left, hole beside the palate widened, front wall pushed forward; not in the skull, not in the eye.</b>",
       "k": "key",
       "why": "The widened gap + bright contrast + boy = diagnosis, without a sample.",
       "sec": "invest"
      },
      {
       "t": "Blood count, INR, group and cross-match",
       "tier": 1,
       "tat": 10,
       "a": "<b>8.9; 1.0; four bags ready.</b>",
       "k": "key",
       "why": "Ready before anybody touches the nose.",
       "sec": "invest"
      },
      {
       "t": "Sample in the clinic",
       "tier": 3,
       "tat": 5,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "The one test here that kills.",
       "sec": "invest"
      },
      {
       "t": "Angiography with closing of the vessels",
       "tier": 2,
       "tat": 60,
       "a": "<b>Planned, one to two days before the operation.</b>",
       "k": "key",
       "why": "It shows the feeding artery and shuts it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The forceps",
     "q": "The registrar wants to 'quickly take a piece'. What do you say?",
     "sec": "glance",
     "teach": "TEEN BOY + ONE side blocked + ONE side bleeding = ANGIOFIBROMA until disproved. NO clinic biopsy (vessels without muscle: don't close). CT/MRI with contrast. GIRL, node, pus, growing fast, foreign body: other diagnosis (rhabdomyosarcoma, lymphoma, rhinosporidiosis: a sample in theatre).",
     "options": [
      {
       "t": "'Put the forceps down. Fourteen, a boy, one side blocked and bleeding: first the picture'",
       "ok": true,
       "why": "The forceps click back into the dish. Nobody speaks.",
       "ref": "Nasopharyngeal angiofibroma chapter, glance, ddx and pearls (clinic biopsy: massive haemorrhage)"
      },
      {
       "t": "'Yes, but only a small piece'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It isn't the piece but the hole that's the trouble."
      },
      {
       "t": "'Pull it out with a snare, it's a polyp'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Polyps are pale like grapes. This one's red."
      },
      {
       "t": "'Burn it a fifth time'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The place that's bleeding isn't at the front."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight it's pouring",
     "q": "In the evening it pours, from the front and down his throat: 124/min, 88/50. What do you do?",
     "sec": "scenarios",
     "teach": "SIT up, lean forward, spit (faint: on his side); oxygen; 2 big veins; BLOOD (O if need be) 10–20 mL/kg = 450–900 mL; TRANEXAMIC ACID 15 mg/kg ≈ 675 mg over 10 min; PACK: balloon catheter through the nose to the back, fill 10 mL, pull, front packing; airway early (theatre). Then embolise. Watch SpO₂ with back packing.",
     "options": [
      {
       "t": "Blood, tranexamic acid 675 mg, and pack the nose from behind and in front with a balloon. Anaesthetist beside him, then close the vessel",
       "ok": true,
       "why": "It stops at the second bag.",
       "ref": "Nasopharyngeal angiofibroma chapter, scenarios (torrential bleed: pack, resuscitate, IR), drugs; volumes and doses STANDARD"
      },
      {
       "t": "Lay him flat on his back so that the pressure rises",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The blood would run into his lungs."
      },
      {
       "t": "Small cotton pad with drops in front",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It's bleeding eight centimetres further back."
      },
      {
       "t": "Two litres of saline and wait",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Thinned blood doesn't clot any better."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The operation",
     "q": "How's he healed, and in which order?",
     "sec": "manage",
     "teach": "STAGE (Radkowski: nose → side → skull) → EMBOLISE 24–72 h before → ENDOSCOPIC removal by a skull base/ENT team; cell saver, blood ready. Bhutan: refer abroad through the hospital's patient referral. Skull/eye: larger team, partly leave rest + radiation. Iron before.",
     "options": [
      {
       "t": "Close the feeding vessels first, one to three days later remove it through the nose in a centre that does this often",
       "ok": true,
       "why": "Blood lost: one glass instead of three litres.",
       "ref": "Nasopharyngeal angiofibroma chapter, glance, manage; interval STANDARD"
      },
      {
       "t": "Radiation at once for everybody",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 14, a new cancer at 40."
      },
      {
       "t": "Wait, it goes back after puberty",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "A few perhaps. But he's bleeding now."
      },
      {
       "t": "Operate here on Monday with two bags",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Too few hands, too little blood, no closed vessel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another child",
     "q": "A girl of seven: one side blocked, foul-smelling yellow-bloody discharge for three weeks. What's most likely?",
     "sec": "ddx",
     "teach": "SMALL child + ONE side + STINKS = FOREIGN BODY (button BATTERY: out within hours: hole in the septum!). GIRL with a mass: not angiofibroma: rhabdomyosarcoma, lymphoma. Raspberry-like, bathed in ponds, South Asia: rhinosporidiosis. Cystic fibrosis: polyps both sides.",
     "options": [
      {
       "t": "Something stuck in there. Look at once, because it could be a button battery",
       "ok": true,
       "why": "A blue bead, since the birthday. The mother laughs with relief.",
       "ref": "Nasopharyngeal angiofibroma chapter, ddx, populations (girls: other diagnoses); foreign body features STANDARD"
      },
      {
       "t": "Angiofibroma as well",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Hardly ever in girls, and it doesn't stink."
      },
      {
       "t": "A cold",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "On one side for three weeks and stinking?"
      },
      {
       "t": "An allergy",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "An allergy runs clear, on both sides."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "He's well again. What do you plan? Select all.",
     "sec": "pearls",
     "teach": "MRI at 3–6 months, then 6–12-monthly for ≥ 3–5 years: returns/rest ~1 in 5 (more if in the skull). Rest without trouble: watch. IRON: Hb 8.9: 3 mg/kg would be 135 mg, so stop at 60 mg/day (1 tablet), 3 months + stool colour. HEARING again. Nose: saline rinse, no blowing 2 weeks. Bleeds: lean forward, pinch 10–15 min, come. School.",
     "options": [
      {
       "t": "An MRI after some months and then regularly for years",
       "ok": true,
       "why": "What's left behind grows quietly at first.",
       "ref": "Nasopharyngeal angiofibroma chapter, scenarios (residual), pearls (no post-op MRI); intervals STANDARD"
      },
      {
       "t": "Iron for three months: his stores have been emptied for seven",
       "ok": true,
       "why": "Now he's keeping up on the stairs.",
       "ref": "Nasopharyngeal angiofibroma chapter, presentation (recurrent epistaxis); iron dose STANDARD"
      },
      {
       "t": "Check his hearing again",
       "ok": true,
       "why": "The fluid behind the eardrum should be gone too.",
       "ref": "Nasopharyngeal angiofibroma chapter, presentation (obstruction); hearing check STANDARD"
      },
      {
       "t": "Aspirin against the headache after the operation",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Of all painkillers the one that makes him bleed."
      },
      {
       "t": "No check any more, it was benign",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Benign, but it likes to come back."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Teenage boy, one side blocked, one side bleeding: angiofibroma until disproved. Never a sample in the clinic.</b></li><li>CT/MRI with contrast makes the diagnosis.</li><li>Close the vessels first, then operate, in a centre.</li><li>Small child, one side, foul smell: foreign body. Battery = emergency.</li></ul>"
  });

  add({
   "id": "day-six-64m",
   "chapter": "postoperative-fever",
   "chapterTitle": "Postoperative fever",
   "title": "Day six",
   "teaser": "Yesterday he was still joking, tomorrow he was to go home. Today he's quiet. 38.1, pulse 118. 'That's just the lungs, breathe deeply!' is in the notes. The wound's fine, the belly 'a bit bloated'. An old surgeon once said: 'On day six the pulse is right, and all of us are wrong.'",
   "specialty": "Surgery",
   "hue": 10,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Pulse Is Right",
   "diagnosis": "Leak at the bowel join on day six",
   "patient": "Man, 64 years, 62 kg",
   "setting": "National referral hospital, surgical ward",
   "vitals": {
    "Temp": "38.1 °C",
    "Pulse": "118",
    "BP": "104/62",
    "RR": "24",
    "SpO2": "94%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A leak seldom starts with a scream. It starts with a pulse nobody can explain. Each hour until it's sealed off or drained makes the way back longer."
   },
   "objectives": [
    {
     "t": "Read fever by the day",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Explain an unexplained pulse",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Antibiotic within the hour, and close the source",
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
   "intro": "<p><b>Six days after part of his large bowel was removed for cancer.</b> <b>Since last night a fast pulse, belly tight, shoulder pain, no more wind.</b> Has <b>stopped eating</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which day, which operation, how did the join go; bowel: wind, stool, sick; pain: worse, shoulder; breath, cough, calf; water: burning, how much; cannulas; DRUGS: new, steroid, painkillers, blood; diabetes; what did he look like YESTERDAY?; nurse and wife: 'different?'",
       "a": "<b>Low join; since the night pain, hiccups, no wind; 250 mL of urine in 12 h; the wife: 'That's not him'.</b>",
       "k": "key",
       "min": 1,
       "why": "250 mL in 12 hours at 62 kg: 0.34 mL/kg/h. The kidney's already noticed.",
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
       "t": "Look, touch, hear: breath rate, warm/cold hands, awake; BELLY: tight, guards, shaking the bed; WOUND open the dressing; drain: colour, smell; lungs; calves; cannulas; catheter; back: pressure sores",
       "a": "<b>Belly tight, guards on the lower left, shaking hurts; drain cloudy brown; wound dry; calves slim; cannula sites clean.</b>",
       "k": "key",
       "min": 1,
       "why": "Cloudy brown in the drain: that hardly needs a picture.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, blood gas, blood count, CRP, creatinine, cultures",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.4; 17.8; CRP 268 (day 3: 140, day 4: 190); 1.6.</b>",
       "k": "key",
       "why": "CRP over 150 on day 3–4 and rising: a warning that one could've heard two days ago.",
       "sec": "invest"
      },
      {
       "t": "CT of the belly with contrast, also from below",
       "tier": 1,
       "tat": 30,
       "a": "<b>Air and fluid beside the join, contrast runs out.</b>",
       "k": "key",
       "why": "Today, not tomorrow. A clean CT doesn't exclude it if he looks like that.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 2,
       "tat": 10,
       "a": "<b>Slightly raised diaphragm, no pneumonia.</b>",
       "k": "key",
       "why": "Air under the diaphragm may still be normal on day six after an open operation.",
       "sec": "invest"
      },
      {
       "t": "ECG, troponin",
       "tier": 2,
       "tat": 10,
       "a": "<b>Fast, otherwise normal.</b>",
       "k": "key",
       "why": "New atrial fibrillation after bowel surgery: also look for a leak.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "By the day",
     "q": "'It's from the lungs collapsing a bit, as always after operations.' What do you say to that?",
     "sec": "glance",
     "teach": "DAY 0–2: mostly the body's reaction: LOOK, no tests if well. (Exceptions day 0–2: wound streptococci/clostridia: severe pain; malignant hyperthermia; blood reaction.) DAY 3–5: urine, chest. 5–7: WOUND, ABSCESS, LEAK. Later: line, DRUG, CLOT. 'Atelectasis' = no proof that it causes fever.",
     "options": [
      {
       "t": "On day six, after a bowel join, with a pulse of 118, it's a leak until we've disproved it",
       "ok": true,
       "why": "The word's written down. From now on everybody's quicker.",
       "ref": "Postoperative fever chapter, glance (no evidence for atelectasis), ddx and pearls"
      },
      {
       "t": "Breathing exercises and paracetamol, look again tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Tomorrow would be day seven, and he'd be in intensive care."
      },
      {
       "t": "A change of antibiotic as a precaution",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Without searching it covers the traces."
      },
      {
       "t": "Fever's normal in the first week",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In the first two days often. Not on day six."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "This hour",
     "q": "104/62, 118/min, lactate 3.4, urine little. What happens in the next 60 minutes?",
     "sec": "manage",
     "teach": "SEPSIS: cultures, then antibiotic ≤ 1 h: PIPERACILLIN-TAZOBACTAM 4.5 g × 3–4 (or ceftriaxone 2 g + metronidazole 500 mg × 3; fungal if on steroid/late). FLUID up to 30 mL/kg = 1,860 mL balanced in portions of 500; pressure < 65 mean: NORADRENALINE. O₂, catheter, nothing by mouth, stomach tube, lactate again 2 h. Ring the surgeon NOW.",
     "options": [
      {
       "t": "Cultures, broad antibiotic at once, fluid in portions up to about 1.9 litres, nothing by mouth, and the senior surgeon at the bedside",
       "ok": true,
       "why": "Everything runs at the same time, and somebody's writing down the times.",
       "ref": "Postoperative fever chapter, manage (sepsis: cultures and antibiotics within 1 hour); drugs and volumes STANDARD"
      },
      {
       "t": "Wait for the CT first, then antibiotic",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The CT takes an hour, the antibiotic five minutes."
      },
      {
       "t": "A diuretic because he's passing little",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The barrel's empty, not the tap stuck."
      },
      {
       "t": "Ibuprofen for fever and pain",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Kidney and bowel join would both suffer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The source",
     "q": "CT: contrast runs out beside the join, guards, lactate 3.4. What closes the source?",
     "sec": "manage",
     "teach": "PERITONITIS/septic: THEATRE today: wash, bowel out as a STOMA, drain. SMALL, walled off, stable: antibiotic + CT-guided DRAIN ± stoma above. Never antibiotics alone in spreading peritonitis. Explain the stoma first; mark. Goals talk with the wife.",
     "options": [
      {
       "t": "To theatre today: wash out the belly, and bring the bowel out through the belly wall, so that nothing runs in any more",
       "ok": true,
       "why": "'A bag?' 'For the time being. For your life.'",
       "ref": "Postoperative fever chapter, manage (treat the cause; drain collections), scenarios (urgent surgical review); operation STANDARD"
      },
      {
       "t": "Antibiotic for a week, then decide",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It'd be running in all week."
      },
      {
       "t": "A colonoscopy to look at it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Air into a bowel with a hole."
      },
      {
       "t": "Just open the wound",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The wound's innocent, it lies deeper."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others on the ward",
     "q": "Which of the other four with fever needs NO tests and no antibiotic for now?",
     "sec": "scenarios",
     "teach": "A day 1 hernia, 38.2, well, normal examination: OBSERVE, paracetamol. B day 4, catheter, cloudy: culture, catheter OUT. C day 7 knee, breathless, 92%: CLOT: CT. D day 1, wound: pain far too strong, grey, bubbles: necrotising: THEATRE at once.",
     "options": [
      {
       "t": "The man on day 1 after a hernia operation: 38.2 °C, well, everything normal on examination",
       "ok": true,
       "why": "He gets a look this evening, and his pudding.",
       "ref": "Postoperative fever chapter, glance, invest, scenarios and pearls (antibiotics for day-1 fever)"
      },
      {
       "t": "The woman on day 7 after a knee operation, breathless, 92%",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A clot in the lung doesn't wait until the ward round."
      },
      {
       "t": "The man on day 1 with a grey, terribly painful wound",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The one early fever that kills in hours."
      },
      {
       "t": "The woman on day 4 with cloudy urine in the catheter",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Culture, and take the catheter out."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Learning from it",
     "multi": true,
     "q": "He survives. What do you take along for the ward? Select all.",
     "sec": "pearls",
     "teach": "CRP day 3–4 > 150 or rising: LOOK/CT. Pulse > 100 unexplained = leak, clot, bleeding, infection: find out. ASK wife + nurse. STOMA: nurse, back in ~3–12 months after check. CLOTS: enoxaparin 40 mg, 4 weeks after cancer surgery. CANCER plan not forgotten: chemo date. NSAIDs with bowel joins: sparing. Talk openly with the family.",
     "options": [
      {
       "t": "A pulse over 100 without a reason isn't noted down but explained",
       "ok": true,
       "why": "The sentence hangs over the desk by now.",
       "ref": "Postoperative fever chapter, ddx (tachycardia, leak), pearls (low threshold for CT); pulse rule STANDARD"
      },
      {
       "t": "If CRP goes on rising on day three to five: look, and think of CT",
       "ok": true,
       "why": "The curve was speaking before the belly did.",
       "ref": "Postoperative fever chapter, invest (CRP); trend rule STANDARD"
      },
      {
       "t": "'That's not him' from the wife belongs in the notes as a finding",
       "ok": true,
       "why": "She's known his normal for forty years.",
       "ref": "Postoperative fever chapter, presentation; family concern STANDARD"
      },
      {
       "t": "From now on antibiotic for everybody for ten days after surgery",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It doesn't make joins tight, but germs hard."
      },
      {
       "t": "Nobody's operated on over 60",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He's coming to say thank you in May."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever in the first two days, well, normal examination: observe. From day five: wound, abscess, leak.</b></li><li>Fast pulse on day six after bowel surgery = leak until disproved. CT today.</li><li>Antibiotic within the hour, close the source the same day.</li><li>'Collapsed lung' doesn't explain fever.</li></ul>"
  });

  add({
   "id": "where-the-monkeys-were-dying-36m",
   "chapter": "kyasanur-forest-disease",
   "chapterTitle": "Kyasanur forest disease (monkey fever)",
   "title": "Where the monkeys were dying",
   "teaser": "'Dengue,' it says on the sheet: fever, headache, red eyes, platelets 58. It would fit. But in January, at 1,700 metres? He came back from work in India five days ago. 'From where exactly?' 'Cashew plantation, near Shivamogga.' And then, because you ask: 'Yes, dead monkeys. We buried three.'",
   "specialty": "Infectious diseases / Public health",
   "hue": 118,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "From Where Exactly?",
   "diagnosis": "Kyasanur forest disease brought back from south-west India",
   "patient": "Man, 36 years, 60 kg",
   "setting": "District hospital, January",
   "vitals": {
    "Temp": "39.6 °C",
    "Pulse": "72",
    "BP": "102/64",
    "RR": "18",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Three questions decide: where, when, what did you touch. Without them it's called dengue, he goes home on day eight, and in week three he comes back confused, and nobody's been waiting for it."
   },
   "objectives": [
    {
     "t": "Ask for place, season and animals",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat what can be treated until the result is there",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Warn of the second wave",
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
   "intro": "<p><b>Sudden high fever, terrible headache and muscle pains for four days.</b> <b>Eyes red, gums bleed when brushing.</b> <b>Back from south India for five days.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE exactly, until when, what work; TICKS, bites; dead MONKEYS; season (December–May); others ill there?; mosquito net; rats, water, mites (scrub typhus); raw milk; injections, tattoo, sex; bleeding: gums, stool, urine; confusion, stiff neck; painkillers taken: DICLOFENAC?; vaccination; contacts here",
       "a": "<b>Cleared undergrowth, picked off ticks; three dead monkeys; two workmates ill; diclofenac daily from the shop; no vaccination.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever begins 3–8 days after the tick. Counting back you're standing in the forest.",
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
       "t": "Awake, neck stiff; eyes; gums, skin, petechiae; whole skin: black scab (scrub typhus): groin, armpit, belt; liver, spleen, nodes; pressure, warm hands; pulse against fever",
       "a": "<b>Awake; eyes blood-red; a few petechiae; no scab; nodes in the armpit; pulse 72 at 39.6.</b>",
       "k": "key",
       "min": 1,
       "why": "Slow pulse with a high fever: with some viruses, typhoid and scrub typhus.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Malaria smear + quick test, at once",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative; repeated after 12 h: negative.</b>",
       "k": "key",
       "why": "From India with fever: never without it.",
       "sec": "invest"
      },
      {
       "t": "Blood count, ALT, creatinine, CK",
       "tier": 1,
       "tat": 10,
       "a": "<b>White cells 1.9; platelets 58; ALT 210; 1.1; 940.</b>",
       "k": "key",
       "why": "White cells low + platelets low + muscles: virus, but which?",
       "sec": "invest"
      },
      {
       "t": "Dengue NS1/IgM, scrub typhus, leptospirosis, blood culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative; pending; pending; pending.</b>",
       "k": "key",
       "why": "Two of these are curable with one tablet.",
       "sec": "invest"
      },
      {
       "t": "Sample for PCR and IgM for Kyasanur forest disease, to the reference laboratory",
       "tier": 1,
       "tat": 20,
       "a": "<b>PCR positive on day 4.</b>",
       "k": "key",
       "why": "Ring first! Triple packing, labelled. Virus in the first week in the blood, IgM later.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "From where exactly?",
     "q": "Fever, low platelets, dengue negative, dead monkeys in Shivamogga in December. What do you think of?",
     "sec": "glance",
     "teach": "KYASANUR FOREST DISEASE: tick-borne virus; KARNATAKA + neighbours (Kerala, Goa, Maharashtra, Tamil Nadu); Dec–May; forest, monkeys dying; no spread person to person so far. Also CRIMEAN-CONGO (tick + cattle; infectious!): protect until excluded. DD dengue, scrub typhus, leptospirosis, malaria.",
     "options": [
      {
       "t": "Kyasanur forest disease: a virus that forest ticks carry, and the dead monkeys are its sign",
       "ok": true,
       "why": "The laboratory technician writes the word down for the first time in her life.",
       "ref": "Kyasanur forest disease chapter, glance, ddx and pearls (labelled dengue: ask location); states and incubation STANDARD"
      },
      {
       "t": "Dengue, the test's just wrong",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "January, ticks and monkeys tell another story."
      },
      {
       "t": "Monkeypox",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It has blisters, and despite the name another road."
      },
      {
       "t": "Flu",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Flu doesn't push platelets down to 58."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until the result's there",
     "q": "What does he get today, before you know what it is?",
     "sec": "drugs",
     "teach": "PARACETAMOL 1 g × 3 (liver ALT 210: ≤ 2–3 g/day); STOP DICLOFENAC (bleeding, kidney). DOXYCYCLINE 100 mg × 2 for possible scrub typhus/lepto. Drink/vein by need. PLATELETS only if bleeding or < 10. No aspirin, no IM injections, no steroid routinely. Gloves, gown, eye protection until CCHF excluded.",
     "options": [
      {
       "t": "Paracetamol, enough fluid, doxycycline 100 mg twice daily until scrub typhus is excluded, and stop diclofenac",
       "ok": true,
       "why": "On two of four suspicions the tablet already works.",
       "ref": "Kyasanur forest disease chapter, manage, drugs and pearls (NSAIDs: bleeding); doses STANDARD"
      },
      {
       "t": "Diclofenac injection against the pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A needle hole in the muscle with 58 platelets, plus the wrong drug."
      },
      {
       "t": "Six platelet bags at once",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He's hardly bleeding. It'd bring risk without benefit."
      },
      {
       "t": "Wait for the laboratory, then treat",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Scrub typhus doesn't wait for the post."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The phone call",
     "q": "Who do you ring, and what do you tell the staff?",
     "sec": "scenarios",
     "teach": "NOTIFY at once: district health officer + Royal Centre for Disease Control (they arrange the sample + India). STAFF: standard + contact + drops until CCHF excluded; needles! KFD itself: no person-to-person. LAB: warn before sending (dangerous germ). Workmates: names. Family: no panic, no isolation needed for KFD.",
     "options": [
      {
       "t": "Report it the same day, announce the sample to the laboratory beforehand, and wear gloves, gown and eye protection until it's clear",
       "ok": true,
       "why": "An hour later a colleague in Karnataka knows about it.",
       "ref": "Kyasanur forest disease chapter, invest (reference lab), scenarios (monkey deaths: alert public health); precautions STANDARD"
      },
      {
       "t": "Nobody, or there'll be a panic",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A rumour makes panic. A clear message doesn't."
      },
      {
       "t": "Send the sample by ordinary bus without a word",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Someone who doesn't know what he's opening."
      },
      {
       "t": "Close the whole hospital",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It doesn't jump from bed to bed, as far as is known."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day ten",
     "q": "Fever gone since day 8, platelets 140. 'Can I go?' What do you say?",
     "sec": "pearls",
     "teach": "TWO WAVES: after 1–2 fever-free weeks ~10–20% get a SECOND: headache, fever, stiff neck, trembling, confusion, vision. Death ~3–5% in all. WARN in writing + family; visit weekly to week 4; weakness for months is common. No alcohol, liver recovers.",
     "options": [
      {
       "t": "'Yes. But this illness sometimes comes back after one to two weeks: fever, headache, trembling, confusion. Then come at once, by day or night'",
       "ok": true,
       "why": "His wife repeats the four words. Twice.",
       "ref": "Kyasanur forest disease chapter, glance, scenarios (confusion 2 weeks later) and pearls (discharge without warning); proportions STANDARD"
      },
      {
       "t": "'Yes, it's over, you're immune'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That's what they'd told his workmate too."
      },
      {
       "t": "'No, four weeks in the ward for safety'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "With a good warning he can be at home."
      },
      {
       "t": "'Go back to work, you'll be fit in three days'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The tiredness lasts weeks to months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next season",
     "multi": true,
     "q": "Four men from his village are going there again in December. What do you teach? Select all.",
     "sec": "populations",
     "teach": "TICKS: long, light clothes, trousers in socks, repellent (DEET) on skin, check whole body evenings, pull off with tweezers straight, don't crush. No sitting on the forest floor, don't touch DEAD MONKEYS: report. Vaccine: ask in Karnataka (protection limited, supply changes). FEVER within 2 weeks after: say where one's been. Travel advice also malaria net, rabies.",
     "options": [
      {
       "t": "Long clothes, trousers in the socks, repellent, and look over the whole body for ticks each evening",
       "ok": true,
       "why": "Five minutes by torchlight.",
       "ref": "Kyasanur forest disease chapter, glance, populations (forest workers); tick routine STANDARD"
      },
      {
       "t": "Don't touch dead monkeys, but report them",
       "ok": true,
       "why": "The monkeys fall ill before the people do.",
       "ref": "Kyasanur forest disease chapter, scenarios (village monkey deaths: alert public health)"
      },
      {
       "t": "Fever in the two weeks after coming home: go and say 'I was in the forest in Karnataka'",
       "ok": true,
       "why": "That sentence shortens the way by four days.",
       "ref": "Kyasanur forest disease chapter, pearls (ask location); time window STANDARD"
      },
      {
       "t": "Antibiotic as a precaution for the whole season",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It doesn't work against viruses."
      },
      {
       "t": "Kill monkeys",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They're the alarm, not the arsonist."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + low white cells + low platelets after forest work in south-west India, monkeys dying: Kyasanur forest disease.</b></li><li>Always exclude malaria. Doxycycline until scrub typhus is excluded. No NSAIDs.</li><li>Report it, announce the sample to the laboratory.</li><li>Second wave after 1–2 weeks: warn in writing.</li></ul>"
  });

  add({
   "id": "the-bone-like-a-honeycomb-28f",
   "chapter": "giant-cell-tumour-of-bone",
   "chapterTitle": "Giant cell tumour of bone (GCTB)",
   "title": "The bone like a honeycomb",
   "teaser": "Knee pain for five months, 'from carrying the baby'. The X-ray shows a hole at the end of the thigh bone, off to one side, reaching right up to the joint, full of fine chambers. The surgeon wants to scrape it out next week. Two things are missing: a sample, and a simple blood test that could save her the operation.",
   "specialty": "Orthopaedics / Oncology",
   "hue": 36,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Cheapest Test",
   "diagnosis": "Giant cell tumour of bone at the knee",
   "patient": "Woman, 28 years, 52 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "78",
    "BP": "112/70"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There's a gland in the neck that can make exactly the same hole in the bone. Under the microscope the two look like twins. Whoever doesn't measure calcium scrapes out the wrong illness."
   },
   "objectives": [
    {
     "t": "Read the hole: age, place, edge",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude its twin with one tube of blood",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the joint, and look for years afterwards",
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
   "intro": "<p><b>Pain at the inner side of the right knee for five months</b>, <b>lately at night as well</b>. Swelling. Painkillers help less and less. <b>Eight months after a birth.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, at NIGHT, on standing; swelling, warm; fall, sudden worse (break!); fever, weight, sweat; cancer earlier; pregnancy: worse then?; stones, thirst, constipation, mood (calcium); other bones; who carries wood, water; pregnant now?; breastfeeding",
       "a": "<b>Began three months after the birth; no fever, weight steady; no stones, no thirst; still breastfeeding; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "Pregnancy can make this one grow faster.",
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
       "t": "Knee: swelling, warm, tender where, movement, fluid; stands on one leg?; pulses, feeling, foot lift; groin nodes; lungs; neck: lump",
       "a": "<b>Firm tender swelling inner side, bends to 100°; foot good; nodes none.</b>",
       "k": "key",
       "min": 1,
       "why": "Until the picture's seen by experts: crutches. The wall's as thin as an eggshell.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the knee in two planes, looked at with four questions",
       "tier": 1,
       "tat": 10,
       "a": "<b>End of the bone, off centre, reaches the joint, no hard rim; growth plates closed; no soft-tissue cloud.</b>",
       "k": "key",
       "why": "20–40 years + closed growth plate + right up to the joint: that's its address.",
       "sec": "invest"
      },
      {
       "t": "Calcium, phosphate, ALP, parathormone",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.31 mmol/L; 1.1; slightly high; normal.</b>",
       "k": "key",
       "why": "Normal: not the gland's twin (brown tumour).",
       "sec": "invest"
      },
      {
       "t": "MRI of the whole thigh, CT of the chest",
       "tier": 1,
       "tat": 40,
       "a": "<b>Fluid chambers, joint surface still whole; lungs clear.</b>",
       "k": "key",
       "why": "Benign, and yet in a few out of a hundred it settles in the lung.",
       "sec": "invest"
      },
      {
       "t": "Needle sample in the centre that'll operate",
       "tier": 1,
       "tat": 30,
       "a": "<b>Many giant cells among even cells, no cancer.</b>",
       "k": "key",
       "why": "The needle's path has to lie where the cut will be later.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The address",
     "q": "28 years, end of the bone, off centre, right up to the joint. What do you think of, and what do you still have to exclude?",
     "sec": "glance",
     "teach": "GIANT CELL TUMOUR: 20–40 y, growth plate closed, knee/wrist end, eccentric, to the joint. EXCLUDE: BROWN TUMOUR (hyperparathyroidism: calcium, PTH), osteosarcoma (cloud, < 25), ANEURYSMAL cyst, metastasis (> 40), infection/TB, chondroblastoma (< 20).",
     "options": [
      {
       "t": "Most likely a giant cell tumour, but first calcium and parathormone, picture and sample",
       "ok": true,
       "why": "A tube of blood between her and the wrong operation.",
       "ref": "Giant cell tumour chapter, glance, ddx, invest and pearls (calcium check missed: brown tumour)"
      },
      {
       "t": "A torn meniscus from carrying",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A meniscus doesn't make a hole in the bone."
      },
      {
       "t": "Certainly bone cancer: amputate",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "For something benign one doesn't take a leg."
      },
      {
       "t": "Harmless, look again in a year",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In a year it'd have broken through into the joint."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next week",
     "q": "The surgeon: 'I'll scrape it out next week, then we'll see what it was.' What do you say?",
     "sec": "pearls",
     "teach": "NEVER scrape before a SAMPLE: a cancer would be spread, the leg lost. Bone tumour = CENTRE (Bhutan: national referral hospital, partly abroad): pictures + sample + plan together. Until then: no weight (crutches), paracetamol; sudden pain = broken.",
     "options": [
      {
       "t": "'First the sample, from the team that's going to operate. If it were a cancer, we'd have spread it'",
       "ok": true,
       "why": "He thinks. Then he picks up the phone himself.",
       "ref": "Giant cell tumour chapter, glance (sarcoma centre), scenarios and pearls (curettage without biopsy)"
      },
      {
       "t": "'Good, the earlier the better'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Quick, and in the worst case into every corner."
      },
      {
       "t": "'First radiate'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Radiation can turn something benign into cancer."
      },
      {
       "t": "'Knee brace and strengthening exercises'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "On an eggshell one doesn't exercise."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The operation",
     "q": "Giant cell tumour proved, joint surface whole. What's done?",
     "sec": "manage",
     "teach": "EXTENDED CURETTAGE: big window, burr, phenol/peroxide/cold, CEMENT (holds at once, warms, shows relapse as a dark rim). Returns ~10–25%, without additional measures up to half. RESECTION + joint: only destroyed joint/break/relapse. DENOSUMAB before scraping: MORE returns: only if inoperable (sacrum, spine).",
     "options": [
      {
       "t": "Scrape it out thoroughly through a big window, treat the walls as well, fill with cement. The joint stays hers",
       "ok": true,
       "why": "Six weeks later she carries the baby up the stairs.",
       "ref": "Giant cell tumour chapter, glance, manage; recurrence figures STANDARD"
      },
      {
       "t": "Denosumab for a year first, then scrape",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It hardens the edge, and tumour stays hidden inside."
      },
      {
       "t": "Take out the knee and put in a metal one straight away",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 28 the first of four artificial knees."
      },
      {
       "t": "Just spoon it out quickly",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Nearly every second one comes back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other patient",
     "q": "Another: 52, hole in the same place, kidney stones twice, calcium 3.1, parathormone very high. What does she need?",
     "sec": "ddx",
     "teach": "BROWN TUMOUR = bone eaten by the PARATHYROID: remove the GLAND, the hole fills itself in months. Calcium 3.1: fluid, no thiazide, vitamin D check; watch for low calcium afterwards (hungry bone). Don't scrape. Also with weak kidneys (dialysis).",
     "options": [
      {
       "t": "An operation at the neck, not at the knee: take out the overactive gland and the bone heals by itself",
       "ok": true,
       "why": "Two holes, two illnesses, one blood test.",
       "ref": "Giant cell tumour chapter, ddx and pearls (brown tumour: PTH); treatment STANDARD"
      },
      {
       "t": "The same operation as the first",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The hole would fill, and three new ones arise."
      },
      {
       "t": "Calcium tablets for her brittle bones",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "She's got too much of it in her blood."
      },
      {
       "t": "Denosumab and vitamin D in high doses",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "First the cause, else the calcium goes up and down dangerously."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For years",
     "multi": true,
     "q": "What do you agree with her for afterwards? Select all.",
     "sec": "populations",
     "teach": "X-ray knee + chest: every 3–4 months × 2 years, 6-monthly to 5 y, then yearly: returns mostly in 2–3 y. NIGHT pain/swelling: come. PREGNANCY: plan, best after ~2 quiet years; tell the clinic. On DENOSUMAB: contraception, dentist, calcium. Physio, cartilage: later arthritis. 'Benign, but stubborn.'",
     "options": [
      {
       "t": "Pictures of knee and lung every few months at first, then more seldom, for many years",
       "ok": true,
       "why": "If it comes back, small and early.",
       "ref": "Giant cell tumour chapter, glance (recurrence, lung); schedule STANDARD"
      },
      {
       "t": "If the pain comes back at night: come, not wait for the date",
       "ok": true,
       "why": "The night reported it the first time too.",
       "ref": "Giant cell tumour chapter, presentation; safety net STANDARD"
      },
      {
       "t": "Talk about the next pregnancy beforehand",
       "ok": true,
       "why": "In it the tumour can grow faster.",
       "ref": "Giant cell tumour chapter, populations (pregnancy)"
      },
      {
       "t": "Never have a child again",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's about planning, not about forbidding."
      },
      {
       "t": "No more checks after six months",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most relapses come in the first two to three years."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>20–40 years, hole at the end of the bone right up to the joint: giant cell tumour. First calcium and parathormone.</b></li><li>No scraping without a sample, and in a centre.</li><li>Thorough curettage with cement saves the joint. No denosumab beforehand.</li><li>Look at knee and lung for years.</li></ul>"
  });

  add({
   "id": "since-the-momo-9f",
   "chapter": "arfid",
   "chapterTitle": "Avoidant/restrictive food intake disorder (ARFID)",
   "title": "Since the momo",
   "teaser": "At Losar a piece of momo stuck, her uncle thumped her on the back, it came out, everyone laughed. Since then she's been living on soup, sweet tea and biscuits dunked soft. Four months. 'Just spoilt,' says Grandmother. Five kilos lighter, her gums bleed, and at night her pulse is 48.",
   "specialty": "Child mental health / Nutrition",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Everyone Laughed",
   "diagnosis": "ARFID: food avoidance from fear of choking, with scurvy",
   "patient": "Girl, 9 years, 19 kg (was 24 kg)",
   "setting": "Regional hospital children's ward",
   "vitals": {
    "Pulse": "54 (night 48)",
    "BP": "84/50",
    "Temp": "35.8 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There are three ways of getting this wrong: calling it 'spoilt', pushing food into her by force, or feeding her up too fast. The last one can stop the heart."
   },
   "objectives": [
    {
     "t": "Tell it from anorexia and from a narrow gullet",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise deficiency and danger",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Bring food back in brave little steps",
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
   "intro": "<p><b>Eats nothing solid any more since choking four months ago.</b> <b>Five kilos lighter.</b> <b>Gums bleed, legs hurt.</b> She'd <b>like</b> to eat, she says, 'but then it gets stuck'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When, what exactly happened; what does she eat (list of ALL foods), what not, why: fear, texture, no appetite?; does she want to get THINNER? (alone, without mirror words); does food really STICK, vomits, pain, cough while eating; weight before; hair, periods no; dizzy, fainted; stool; bleeding, leg pain; mood, school, bullying; autism; forced?",
       "a": "<b>Five things: soup, tea, biscuits, white rice porridge, bananas mashed until two months ago; 'I want to be strong like my brother'; drinks without coughing; nobody asks her any more, they push.</b>",
       "k": "key",
       "min": 1,
       "why": "'Strong like my brother': that isn't anorexia.",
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
       "t": "Weight, height, curve; pulse, pressure lying/standing, temperature, hands; mouth: teeth, tonsils, GUMS; skin: tiny bleeds round hairs, corkscrew hairs, bruises; legs: tender; eyes (vitamin A); swelling; watch her drinking and eating",
       "a": "<b>Lost 21% of her weight; cold hands; gums purple and swollen; dots round the hairs on her shins; swallows water and porridge without trouble; tonsils normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Gums + dots round the hairs + sore legs: scurvy. In 2026, at nine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Potassium, phosphate, magnesium, sugar, creatinine: today and DAILY while refeeding",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.3; 0.9; 0.7; 62; 0.3.</b>",
       "k": "key",
       "why": "Phosphate drops when food comes back. That's the quiet danger.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Pulse 50, QTc 440.</b>",
       "k": "key",
       "why": "Under 50 by day, QTc long or fainting: monitor.",
       "sec": "invest"
      },
      {
       "t": "Blood count, ferritin, B12, folate, vitamin D, coeliac test, TSH, stool",
       "tier": 1,
       "tat": 10,
       "a": "<b>9.8; 8; normal; low; 9 (low); negative; normal; no worms.</b>",
       "k": "key",
       "why": "Five foods, five deficiencies.",
       "sec": "invest"
      },
      {
       "t": "Barium swallow or endoscopy",
       "tier": 2,
       "tat": 30,
       "a": "<b>Swallow: smooth, wide.</b>",
       "k": "key",
       "why": "If food really sticks: allergy of the gullet (eosinophils) needs endoscopy.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the knee if in doubt about scurvy",
       "tier": 2,
       "tat": 10,
       "a": "<b>White line at the growth zone, thin bone.</b>",
       "k": "key",
       "why": "Vitamin C in the blood is hardly measurable here. The picture and the healing are enough.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Spoilt'",
     "q": "Grandmother says 'spoilt', the nurse says 'anorexia'. What do you say?",
     "sec": "glance",
     "teach": "ARFID: too little/too narrow + weight ↓/deficiency/impairment, NOT about weight or shape. THREE roads: FEAR (choking, vomiting), SENSORY (texture; autism), NO INTEREST. ANOREXIA: fears getting fat. PICKY: grows normally. EXCLUDE: narrow gullet, coeliac, tumour, depression.",
     "options": [
      {
       "t": "Neither. She wants to eat and is afraid of choking. It's an illness that has a name and can be treated",
       "ok": true,
       "why": "Grandmother puts the bowl down. 'Afraid? Of my momos?'",
       "ref": "ARFID chapter, glance, ddx and pearls (labelled picky eater)"
      },
      {
       "t": "Anorexia: she must learn to like her body",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She likes it. She'd like more of it."
      },
      {
       "t": "Spoilt: she'll eat when she's hungry",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She's been hungry for four months."
      },
      {
       "t": "Worms: albendazole and home",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The stool was clean, and worms aren't afraid of momos."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "Pulse 54, at night 48, 35.8 °C, 21% of her weight lost, phosphate 0.9. Ward or home?",
     "sec": "scenarios",
     "teach": "ADMIT: pulse < 50 by day/< 45 night, ≥ 15–20% lost quickly, pressure low/falls, < 35.5–36 °C, K/PO₄ ↓, QTc ↑, eats nothing. REFEEDING: THIAMINE 100 mg before, start low, raise every 1–2 days; PO₄, K, Mg DAILY × 7, replace; swelling, breathless, confused: slow down. She eats what she DARES + drink supplement; tube only if that isn't enough.",
     "options": [
      {
       "t": "Ward. Thiamine first, then slowly more with things she dares to eat, and phosphate, potassium and magnesium daily",
       "ok": true,
       "why": "On day three phosphate falls to 0.7. One had been waiting for it.",
       "ref": "ARFID chapter, glance, scenarios (bradycardia: admit, refeeding protocol); thresholds and thiamine STANDARD"
      },
      {
       "t": "Home with a diet sheet",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With this pulse the next flu could be too much."
      },
      {
       "t": "As many calories as possible from the first day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Phosphate would plunge, and the heart needs it."
      },
      {
       "t": "A litre of 10% glucose quickly, she's weak",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Sugar without thiamine and phosphate is the most dangerous gift."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Purple gums",
     "q": "Bleeding gums, dots round the hairs, sore legs. What does she get?",
     "sec": "pearls",
     "teach": "SCURVY: vitamin C 100 mg × 3 daily 1 week, then 100 mg/day 1–3 months: pain better in 1–3 DAYS, gums in 1–2 weeks. Also IRON 3 mg/kg = 57 mg/day (vit C helps), vitamin D 2,000 IU/day 6–12 weeks, folic acid, multivitamin. Not leukaemia: but look at the film. Orange juice, guava, chilli, amla.",
     "options": [
      {
       "t": "Vitamin C 100 mg three times daily, plus iron, vitamin D and folic acid",
       "ok": true,
       "why": "Two days later she's walking to the window without crying.",
       "ref": "ARFID chapter, drugs, invest and pearls (missing scurvy: check vitamin C); doses STANDARD"
      },
      {
       "t": "Antibiotic mouthwash",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The gums aren't infected, they're falling apart."
      },
      {
       "t": "Vitamin C 10 g a day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A hundredfold: stones and diarrhoea."
      },
      {
       "t": "Dentist: pull the loose teeth",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With vitamin C they get firm again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first bite",
     "q": "How does she learn to eat again?",
     "sec": "manage",
     "teach": "CBT-AR + family: EXPLAIN (draw the gullet: 'as wide as your thumb, and it stretches'), show the swallow picture; LADDER: smooth → lumpy → soft → biscuit dry → bread → momo filling → momo; one step until boring; she decides WHEN, chew slowly, drink. NO forcing, bribing, mixing in secretly. Severe anxiety: fluoxetine in addition. Autism: occupational therapist.",
     "options": [
      {
       "t": "With a ladder: from smooth to lumpy to soft to firm, each step until it gets boring. She chooses, nobody pushes",
       "ok": true,
       "why": "On rung nine lies a quarter of a momo.",
       "ref": "ARFID chapter, glance, manage (CBT-AR), scenarios (exposure therapy); ladder STANDARD"
      },
      {
       "t": "Two hold her, one feeds her",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Then food would be dangerous for good."
      },
      {
       "t": "Hide meat in her soup",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "If she finds one piece the soup's gone as well."
      },
      {
       "t": "No soup until she eats rice",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She'd eat nothing at all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At home",
     "multi": true,
     "q": "What do parents and school need to know? Select all.",
     "sec": "populations",
     "teach": "MEALS: 3 + 2–3 small, all together, 20–30 min, calm talk, no comments on food; praise courage not amount. WEIGH weekly at the BHU; growth. CHOKING first aid for the family (back blows, thrusts), so that THEY aren't afraid. SCHOOL: time, own food allowed, no laughing. Relapse at infection. Warn: faints, weight falls, no drinks.",
     "options": [
      {
       "t": "Eat together calmly, don't comment, and praise the courage, not the amount",
       "ok": true,
       "why": "Losar's coming round again, and this time nobody's laughing.",
       "ref": "ARFID chapter, pearls (forced feeding worsens aversion); mealtime advice STANDARD"
      },
      {
       "t": "Weigh once a week at the health unit and look at the curve",
       "ok": true,
       "why": "The scale sees the relapse before the family does.",
       "ref": "ARFID chapter, glance (growth), invest; interval STANDARD"
      },
      {
       "t": "Show the family what one does if somebody chokes",
       "ok": true,
       "why": "Whoever knows it sits at table more calmly.",
       "ref": "ARFID chapter, populations (post-choking); first-aid teaching STANDARD"
      },
      {
       "t": "Watch her on the toilet after every meal",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She isn't vomiting. That'd only be shameful."
      },
      {
       "t": "Photograph her plate and send it to all the relatives",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Many eyes on one plate make no appetite."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Eats little or only a few things and loses weight, but not in order to be thin: ARFID.</b></li><li>Slow pulse, cold, weight lost quickly: ward. Thiamine first, raise food slowly, phosphate daily.</li><li>Bleeding gums, dots round hairs, sore legs: vitamin C.</li><li>Never by force. A ladder of brave steps.</li></ul>"
  });
})();
