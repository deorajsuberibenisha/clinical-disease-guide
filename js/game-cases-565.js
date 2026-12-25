/* Clinical Quest cases, set 565 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "nine-months-of-bandages-63f",
   "chapter": "leg-ulcer-approach",
   "chapterTitle": "Chronic leg ulcer — approach (venous, arterial, neuropathic and others)",
   "title": "Nine months of bandages",
   "teaser": "She has had seven courses of antibiotics, honey, turmeric, a purple dye and a different bandage from every nurse. The wound above her ankle is as large as a hand and hasn't grown a millimetre smaller. Nobody has ever measured the one number that decides everything.",
   "specialty": "Skin and vessels",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measures Before Wrapping",
   "diagnosis": "Venous leg ulcer without compression",
   "patient": "Woman, 63 years, 81 kg",
   "setting": "Outpatient department, District hospital Trashigang",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "78",
    "BP": "138/84",
    "SpO2": "96%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The wound isn't the illness. The illness is the pressure in the veins. No ointment and no antibiotic heals it, only pressure from outside does. But pressure on the wrong leg can cost that leg."
   },
   "objectives": [
    {
     "t": "Tell a venous from an arterial and a numb ulcer",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure the ankle pressure before compressing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Compress properly, and know when to take a sample",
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
   "intro": "<p><b>Open leg above the inner ankle for nine months, wet, 7 × 6 cm.</b> <b>Hurts less with the leg up.</b> Has stood in her shop all her life. Four children.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when; pain: better with the leg UP (vein) or hanging DOWN (artery)?; pain on walking, at night; earlier CLOT, varicose veins, pregnancies; diabetes, numb feet; smoking, heart; injury; fever; what has been put on it?; standing, sleeping in a chair; pale patches, numb skin (LEPROSY)",
       "a": "<b>Better with the leg up; no pain on walking; clot in that leg after the third birth; no diabetes; no numb patches; itching from the ointments.</b>",
       "k": "key",
       "min": 1,
       "why": "An old clot has broken the valves in the veins. The pressure has been standing on her ankle for thirty years.",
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
       "t": "Place, size (measure!), edge, bottom, smell; skin around: brown, hard, eczema, varicose veins; swelling; warm or cold, PULSES on the foot, refill; feeling with a thin thread; thick NERVES; groin nodes; the other leg",
       "a": "<b>Above the inner ankle; flat edge, red bottom, much fluid; skin brown and hard; varicose veins; foot warm, pulses felt; feeling normal; edge not heaped.</b>",
       "k": "key",
       "min": 1,
       "why": "Place, brown skin, flat edge: vein. A toe, a punched-out edge and a cold foot would be artery.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ankle pressure ÷ arm pressure with a hand-held Doppler",
       "tier": 1,
       "tat": 15,
       "a": "<b>Ankle 134, arm 138: 134 ÷ 138 = 0.97.</b>",
       "k": "key",
       "why": "0.8 to 1.3: strong compression is allowed. This is the number that was missing.",
       "sec": "invest"
      },
      {
       "t": "Sugar (HbA1c), blood count, albumin, kidney",
       "tier": 1,
       "tat": 60,
       "a": "<b>5.8%; Hb 11.2; albumin 3.4; normal.</b>",
       "k": "key",
       "why": "Diabetes and hunger prevent healing. Both looked for.",
       "sec": "invest"
      },
      {
       "t": "Swab of the wound",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Not taken.</b>",
       "k": "key",
       "why": "Every open wound has germs. A swab only helps when the skin around is hot, red and spreading.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the leg veins",
       "tier": 2,
       "tat": 60,
       "a": "<b>Deep veins open again, valves broken; large surface vein also leaking.</b>",
       "k": "key",
       "why": "Closing the surface vein speeds healing and halves relapses.",
       "sec": "invest"
      },
      {
       "t": "Tissue sample from the edge",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Not yet.</b>",
       "k": "key",
       "why": "If it doesn't shrink within 12 weeks of correct compression, or the edge heaps up: then a must.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which ulcer?",
     "q": "Above the inner ankle, wet, flat edge, brown skin, warm foot. Which kind is it?",
     "sec": "presentation",
     "teach": "VEIN: inner ankle, FLAT, wet, brown skin, better UP. ARTERY: toes, heel, shin; PUNCHED out, dry, pale; cold foot, worse UP and at NIGHT. NERVE: sole, painless, hard rim: diabetes, LEPROSY. ODD: painful purple edge (pyoderma), heaped edge (CANCER), many small (vasculitis), child/forest (leishmania, Buruli).",
     "options": [
      {
       "t": "Venous: the valves in the veins are broken",
       "ok": true,
       "why": "Two thirds and more of all leg ulcers are like this.",
       "ref": "Leg ulcer chapter, presentation (table by type), overview"
      },
      {
       "t": "Arterial",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The foot is warm, pulses are felt, 0.97."
      },
      {
       "t": "Leprosy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Feeling is normal, no thick nerves. Good that you looked."
      },
      {
       "t": "Diabetes foot",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "HbA1c 5.8%, and the place is wrong."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The number",
     "q": "0.97. What does this number allow you to do, and what would 0.5 have meant?",
     "sec": "invest",
     "teach": "ANKLE ÷ ARM (higher arm): 0.8–1.3 = FULL compression (about 40 mmHg at the ankle). 0.5–0.8 = mixed: only light, by specialist. < 0.5 = NONE, artery surgeon at once. > 1.3 = hard arteries (diabetes, kidneys): value LIES: toe pressure. NO Doppler: both foot pulses strong and foot warm, otherwise refer FIRST.",
     "options": [
      {
       "t": "Strong compression is allowed. At 0.5 it would have been forbidden: the leg could have died",
       "ok": true,
       "why": "The same bandage heals one leg and kills the other.",
       "ref": "Leg ulcer chapter, glance (ABPI 0.8–1.3), manage, qbank"
      },
      {
       "t": "It means high pressure in the arm",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It compares the two, it doesn't measure high pressure."
      },
      {
       "t": "It means she needs an artery operation",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "At 0.97 the arteries are open."
      },
      {
       "t": "Nothing: compression is good for every ulcer",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's how legs are lost."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bandage",
     "q": "How do you treat her from today?",
     "sec": "manage",
     "teach": "COMPRESSION is the TREATMENT: several layers or short-stretch, from the toe joints to the knee, HEEL included, foot at a right angle; pad the shin; changed 1–2 times a week. PAIN, blue or numb toes: OFF at once. Crepe alone doesn't press. WASH with drinking water, simple dressing, moisturiser. LEGS up, WALK, calf pump. No ointment mixtures.",
     "options": [
      {
       "t": "Compression in several layers from the toes to the knee, a simple dressing beneath, legs up, walk a lot",
       "ok": true,
       "why": "About seven in ten heal within six months this way.",
       "ref": "Leg ulcer chapter, manage (graduated multilayer ~40 mmHg), bt note (crepe not therapeutic)"
      },
      {
       "t": "An eighth antibiotic, for four weeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No spreading redness, no fever: antibiotics heal no vein."
      },
      {
       "t": "Neomycin ointment twice a day",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The most common allergy in ulcers. She's already itching."
      },
      {
       "t": "Leave it open to dry in the sun",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Wounds heal moist. And the pressure stays."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week fourteen",
     "multi": true,
     "q": "Two other ulcers are coming in today. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "EDGE HEAPED up, bleeds, years old, scar from a burn: CANCER (Marjolin): sample from the EDGE. NOT smaller after 12 weeks: sample. VERY painful, purple undermined edge, grows after cutting: PYODERMA: no knife, cortisone. SPREADING redness + fever: antibiotic (cloxacillin 500 mg × 4). TOE black, night pain: artery, NOW.",
     "options": [
      {
       "t": "Man, 70, open burn scar for years, edge now heaped up: sample from the edge",
       "ok": true,
       "why": "In old wounds cancer can grow.",
       "ref": "Leg ulcer chapter, scenarios (heaped edge, 1-year ulcer: SCC), ddx (Marjolin)"
      },
      {
       "t": "Man, 66, smoker, black toe, pain at night, foot cold, 0.4: no compression, vascular surgeon today",
       "ok": true,
       "why": "The leg is dying of hunger.",
       "ref": "Leg ulcer chapter, manage (arterial: no compression, urgent referral)"
      },
      {
       "t": "Woman, 40, painless hole in the sole, numb foot, thick nerve at the knee: test for leprosy, take off the load",
       "ok": true,
       "why": "Painless doesn't mean harmless.",
       "ref": "Leg ulcer chapter, bt note (leprosy check), manage (off-loading)"
      },
      {
       "t": "All three get compression, because most ulcers are venous",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In the second the leg would be lost."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Healed",
     "q": "After five months it's closed. She throws the bandage away and laughs. What do you say?",
     "sec": "followup",
     "teach": "WITHOUT stockings HALF come back within a year. STOCKING on every morning BEFORE getting up, for LIFE, new every 6 months; ankle pressure once a year. SURFACE vein: have it closed. SKIN: cream daily. WEIGHT, walk, legs up at noon. SMALL wound: come within a WEEK, not nine months.",
     "options": [
      {
       "t": "'Now the most important part begins: a stocking every morning before you get up. And we'll have the leaking vein closed'",
       "ok": true,
       "why": "The wound is closed, the veins aren't.",
       "ref": "Leg ulcer chapter, followup (lifelong hosiery), overview (recur often)"
      },
      {
       "t": "'Healed is healed'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In a year she's sitting here again."
      },
      {
       "t": "'Best stay in bed a lot from now on'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Without a calf pump the pressure rises."
      },
      {
       "t": "'Antibiotics for one week each month as prevention'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It prevents no ulcer, only makes germs resistant."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Measures before wrapping.</b></li><li>Ankle divided by arm: from 0.8 to 1.3 strong compression. Below that it can cost the leg.</li><li>The compression heals, not the ointment. Antibiotics only for spreading redness.</li><li>Not smaller after 12 weeks, or a heaped edge: tissue sample.</li><li>After healing a stocking for life. Otherwise it comes back.</li></ul>"
  });

  add({
   "id": "the-melon-behind-the-stomach-44m",
   "chapter": "pancreatic-fluid-collections",
   "chapterTitle": "Pancreatic pseudocyst and walled-off necrosis (pancreatic fluid collections)",
   "title": "The melon behind the stomach",
   "teaser": "Six weeks ago he nearly died of his pancreas. He hasn't touched ara since. Now he's full after three spoons, vomits in the evening what he ate at noon, and there's a bulge under his ribs. The young surgeon is holding a needle: 'It's only water. I'll drain it here and now.'",
   "specialty": "Belly",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Waits for the Wall",
   "diagnosis": "Walled-off pancreatic collection pressing on the stomach, with an artery bulge",
   "patient": "Man, 44 years, 58 kg",
   "setting": "Surgical ward, JDWNRH",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "92",
    "BP": "116/72",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In the first weeks after pancreatitis it's right to do nothing, even when the picture looks terrible. Only when a wall has grown, and only when there's a reason, is it opened, inwards into the stomach. And before that somebody has to look at the arteries."
   },
   "objectives": [
    {
     "t": "Name the collection by time and content",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the few reasons for draining",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the bleeding that announces itself",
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
   "intro": "<p><b>Full after a few bites for two weeks, vomits old food, 9 kg lost.</b> <b>Severe pancreatitis from alcohol six weeks ago.</b> A firm bulge in the upper belly.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHEN was the pancreatitis (weeks count!), how severe, cause; full, vomiting (old food, bile?); pain; FEVER, chills; yellow; black stool, blood, dizzy; weight, greasy stool, thirst (diabetes); alcohol today; before the pancreatitis already a cyst (tumour!)?; blood thinners",
       "a": "<b>Six weeks and three days; no fever; not yellow; once dark stool last week, not reported; stools greasy; no alcohol since.</b>",
       "k": "key",
       "min": 1,
       "why": "The dark stool is the most important sentence. Ask it always.",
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
       "t": "Pulse, pressure lying and standing; dry; pale; belly: bulge, splashing, murmur over it?; peritonitis; yellow; legs; finger in the rectum: colour",
       "a": "<b>Firm round bulge above the navel, slightly tender; splashing three hours after food; a soft hum over it; rectum brown.</b>",
       "k": "key",
       "min": 1,
       "why": "A hum over a cyst: think of an artery that has a hole into it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast, also in the ARTERIAL phase",
       "tier": 2,
       "tat": 60,
       "a": "<b>11 × 9 cm, thick finished wall, inside fluid with lumps; stomach pressed flat; 14 mm bulge of the spleen artery at the edge.</b>",
       "k": "key",
       "why": "Whoever drains without the arterial phase can open an artery.",
       "sec": "invest"
      },
      {
       "t": "Blood count, group",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 9.6 (12.8 four weeks ago); white cells 8,900.</b>",
       "k": "key",
       "why": "He has already bled a little. Blood group and matched blood now.",
       "sec": "invest"
      },
      {
       "t": "Potassium, chloride, bicarbonate, creatinine, sugar",
       "tier": 1,
       "tat": 60,
       "a": "<b>2.9; 88; 36; 1.3; 214 mg/dL.</b>",
       "k": "key",
       "why": "Vomited stomach acid, dry, and the first sign of diabetes.",
       "sec": "invest"
      },
      {
       "t": "CRP, bilirubin",
       "tier": 1,
       "tat": 60,
       "a": "<b>12; normal.</b>",
       "k": "key",
       "why": "No sign of infection, bile duct free.",
       "sec": "invest"
      },
      {
       "t": "MRI or ultrasound from inside",
       "tier": 3,
       "tat": 1440,
       "a": "<b>A third of the content is solid.</b>",
       "k": "key",
       "why": "So it's not a pure cyst but dead tissue with fluid: a thin drain would block.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it called?",
     "q": "Six and a half weeks, finished wall, fluid AND solid lumps. What do you call it, and why does it matter?",
     "sec": "patho",
     "teach": "TIME + CONTENT. < 4 WEEKS no wall: only fluid = acute fluid; with dead tissue = acute necrosis. ≥ 4 WEEKS wall: only fluid = PSEUDOCYST; with lumps = WALLED-OFF NECROSIS. WALL holds a stent, soft tissue doesn't. LUMPS: wide stent + clearing out. A cyst WITHOUT pancreatitis before: TUMOUR until disproved.",
     "options": [
      {
       "t": "Walled-off necrosis: it has a wall, so it can be drained, but the lumps need a wide opening",
       "ok": true,
       "why": "The name decides the tool.",
       "ref": "Pancreatic collections chapter, patho (revised Atlanta), invest (solid debris)"
      },
      {
       "t": "A pseudocyst: a thin tube will do",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The lumps block it, and then it gets infected."
      },
      {
       "t": "A tumour: remove the pancreas",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It was born of the pancreatitis six weeks ago."
      },
      {
       "t": "An abscess",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No fever, CRP 12, no gas."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "The surgeon wants to push the needle through the skin. What do you say?",
     "sec": "manage",
     "teach": "REASONS to drain: INFECTED, presses (STOMACH, bile duct), pain that stays, organ failure. NOT: size alone, a picture. HOW: from INSIDE, through the stomach wall with ultrasound, wide stent (abroad). THROUGH THE SKIN: only for infected + unstable, or before the wall is ready. BEFORE each one: ARTERIES.",
     "options": [
      {
       "t": "'He has a reason: the stomach is blocked. But first the artery bulge must be closed, then it's drained from inside through the stomach'",
       "ok": true,
       "why": "A needle now could end in a bleed that nobody can stop here.",
       "ref": "Pancreatic collections chapter, glance, manage (EUS-guided transmural), complications (pseudoaneurysm)"
      },
      {
       "t": "'Go ahead, it's only water'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's lumps, blood and an artery."
      },
      {
       "t": "'Leave it alone, collections always go away'",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "Most do. But he's starving, and his stomach is closed."
      },
      {
       "t": "'Open the belly and scrape it out'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's the way with the most deaths. Only if everything else fails."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "What does he need while the artery team and the transfer are being organised? Select all that apply.",
     "sec": "drugs",
     "teach": "STOMACH TUBE: empty it. FLUID: saline + POTASSIUM 40 mmol per litre (chloride too: heals the bicarbonate). FEEDING tube past the blockage; THIAMINE before sugar. BLOOD: 2–4 units ready. PANTOPRAZOLE. NO antibiotic without infection. ENOXAPARIN: pause (artery bulge). ENZYMES with food later; sugar.",
     "options": [
      {
       "t": "Stomach tube, saline with potassium 40 mmol per litre",
       "ok": true,
       "why": "He's losing acid, salt and potassium through his mouth.",
       "ref": "Pancreatic collections chapter, presentation (gastric outlet compression); replacement STANDARD"
      },
      {
       "t": "Feeding tube beyond the stomach, thiamine first",
       "ok": true,
       "why": "9 kg in six weeks, and he used to drink.",
       "ref": "Pancreatic collections chapter, manage (enteral nutrition); thiamine STANDARD"
      },
      {
       "t": "Four units of matched blood ready, and enoxaparin paused",
       "ok": true,
       "why": "The artery bulge can burst at any moment.",
       "ref": "Pancreatic collections chapter, complications (haemorrhage); preparation STANDARD"
      },
      {
       "t": "Meropenem for two weeks as prevention",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Without infection it doesn't prevent anything."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "04:10",
     "q": "He screams, cold sweat, 78/44, pulse 136, blood from the stomach tube, the bulge is bigger. What do you do?",
     "sec": "scenarios",
     "teach": "ARTERY has burst INTO the cavity. SMALL bleeds go before the big one. BLOOD in equal parts (red cells : plasma : platelets), tranexamic acid 1 g, calcium; pressure 80–90 is enough. CATHETER through the groin: PLUG the artery: succeeds in about 9 of 10. NOT stable enough for it: operate. GASTROSCOPY usually doesn't help.",
     "options": [
      {
       "t": "Blood at once, catheter team out of bed: plug the artery, operation if that isn't possible",
       "ok": true,
       "why": "It's not an ulcer. The camera would lose time.",
       "ref": "Pancreatic collections chapter, scenarios (pseudoaneurysm: embolisation), complications"
      },
      {
       "t": "Pantoprazole and gastroscopy in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By morning he has bled to death."
      },
      {
       "t": "Needle into the bulge, to relieve the pressure",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's the only thing still holding the blood back."
      },
      {
       "t": "Adrenaline drip",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It's blood that's missing, not adrenaline."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three months later",
     "q": "The cavity is empty, the stent out. He asks, 'What stays?' What do you check, and what do you tell him?",
     "sec": "followup",
     "teach": "PANCREAS after dead tissue: ENZYMES missing in about 1 of 4 (greasy stool, thin): 25,000–50,000 units with each meal. DIABETES in about 1 of 4: HbA1c after 3 months, then yearly. ALCOHOL and TOBACCO: every sip can start it again. GALLBLADDER stones: out. PICTURE after 3 months: come back? Duct torn: stays a risk.",
     "options": [
      {
       "t": "Enzymes with every meal, HbA1c 7.4%: treat the diabetes, no alcohol, no tobacco, one more picture",
       "ok": true,
       "why": "Half the illness begins after the drainage.",
       "ref": "Pancreatic collections chapter, followup (diabetes, exocrine insufficiency), complications"
      },
      {
       "t": "Everything healed, a beer now and then is all right",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The next one can be fatal."
      },
      {
       "t": "Low-fat for life, without enzymes",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He'd stay thin. With enzymes he may eat fat."
      },
      {
       "t": "Greasy stool: metronidazole",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It's juice that's missing, no worm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Waits for the wall.</b></li><li>Under four weeks: hands off if possible. Then a wall has grown.</li><li>Drain only for infection, a blocked stomach or bile duct, or lasting pain. Not because of the size.</li><li>From inside, not through the skin. And look at the arteries first.</li><li>Dark stool, falling haemoglobin, a hum: an artery. Plug it before it bursts.</li></ul>"
  });

  add({
   "id": "the-smallest-in-class-eight-13m",
   "chapter": "short-stature",
   "chapterTitle": "Short stature in children",
   "title": "The smallest in class eight",
   "teaser": "On the class photo he stands in the front row, beside the teacher, and he hates it. His voice is high, his friends shave. The father has found an advertisement: 'Growth injections, 12 cm guaranteed.' He has already asked what the field would fetch.",
   "specialty": "Children and growth",
   "hue": 88,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads the Curve",
   "diagnosis": "Late grower (constitutional delay of growth and puberty)",
   "patient": "Boy, 13 years 9 months, 33 kg, 140 cm",
   "setting": "Children's outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "102/62",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "One number says he's too short. Three other things say he's healthy: how fast he grows, how old his bones are, and when his father started shaving. Whoever reads the curve saves the field."
   },
   "objectives": [
    {
     "t": "Judge the speed, not only the height",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Work out the target height, and read bone age",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the few children who are really ill",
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
   "intro": "<p><b>Always the smallest, now a head shorter than his friends.</b> <b>No sign of puberty.</b> Healthy, eats well, plays football. Father 171 cm, mother 157 cm. He's being teased.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth weight; HEIGHT values from the vaccination book, school; appetite, stool, belly, cough; headache, SEEING, thirst (brain tumour); tired, cold; cortisone, inhalers; worms; parents' HEIGHTS, and WHEN did they grow and mature?; siblings; smell (missing sense of smell!); teasing, sad?",
       "a": "<b>At 9: 119, at 11: 128.5, at 13: 136.5, now 140.2 cm. Father: 'I grew until I was 20, I shaved at 19.' No headache, smells well; no longer goes to football practice, out of shame.</b>",
       "k": "key",
       "min": 1,
       "why": "9.5 cm in two years, then 8 cm: 4.8 and 4 a year, the normal dip before puberty. Now 3.7 cm in 9 months: about 5 a year.",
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
       "t": "Measure YOURSELF: no shoes, heels to the wall, three times; sitting height, arm span; weight; TESTICLES with beads (≥ 4 ml = puberty begun); hair, penis; thyroid; face, neck, hands; heart; belly; teeth; fields of vision, back of the eye; alone: how are you?",
       "a": "<b>140.2 cm; in proportion; testicles 4 ml on both sides; no hair yet; everything else healthy; eyes healthy; 'I sometimes don't want to go to school.'</b>",
       "k": "key",
       "min": 1,
       "why": "4 ml: puberty has begun, and he doesn't know it. That's the best news of the day.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Target height: (father + mother + 13) ÷ 2",
       "tier": 1,
       "tat": 2,
       "a": "<b>(171 + 157 + 13) ÷ 2 = 170.5 cm, give or take 8.</b>",
       "k": "key",
       "why": "For girls minus 13. That's where his genes want to go.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the left hand (bone age)",
       "tier": 1,
       "tat": 60,
       "a": "<b>11 years 6 months: more than two years behind.</b>",
       "k": "key",
       "why": "His bones are 11 and a half. For them 140 cm is normal. He has two extra years to grow.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, kidney, liver, thyroid, coeliac antibodies, stool for worms",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All normal, no worms.</b>",
       "k": "key",
       "why": "These are the quiet illnesses that show only as short height.",
       "sec": "invest"
      },
      {
       "t": "Growth hormone test",
       "tier": 3,
       "tat": 2880,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "Speed and pattern fit. In late growers it's often falsely low.",
       "sec": "invest"
      },
      {
       "t": "MRI of the head",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "With headache, visual disturbance or stopped growth: at once.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The curve",
     "q": "140 cm, bone age 11 and a half, father shaved at 19, testicles 4 ml. What does he have?",
     "sec": "ddx",
     "teach": "LATE GROWER: grows steadily though low, BONES young, father/mother late, puberty late, FINAL height normal. FAMILY short: bones = age, parents short. ILL: curve FALLS across lines. THIN and falling: gut, hunger, worms, kidney. ROUND and falling: THYROID, growth hormone, cortisone. GIRL: TURNER.",
     "options": [
      {
       "t": "Late grower like his father: his clock runs two years slow",
       "ok": true,
       "why": "It isn't an illness. The growth is still to come.",
       "ref": "Short stature chapter, ddx clues (constitutional delay), scenarios (boy, 13)"
      },
      {
       "t": "Missing growth hormone",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then he'd fall away from his line and be a little round."
      },
      {
       "t": "Too little food",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Weight fits height, and the tests are normal."
      },
      {
       "t": "He'll stay this short",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "His bones have two more years than those of his friends."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The advertisement",
     "q": "Father: 'The injections promise 12 cm. I'd sell the field.' What do you say?",
     "sec": "conflicts",
     "teach": "GROWTH HORMONE helps with: real lack, TURNER, kidney failure, born small and stayed small. LATE GROWER: brings hardly anything for the final height, costs a fortune, daily injections, risks (sugar, hip slips, pressure in the head). BEWARE: 'height tablets', calcium cures, ANABOLIC steroids: close the growth plates.",
     "options": [
      {
       "t": "'Keep the field. He'll grow by himself, probably to about your height. The injections wouldn't make him taller in the end'",
       "ok": true,
       "why": "170 give or take 8: you can show him the sum.",
       "ref": "Short stature chapter, conflicts (GH in idiopathic short stature), manage (reassure)"
      },
      {
       "t": "'Yes, the sooner the better'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A field for almost nothing."
      },
      {
       "t": "'Take a tablet from the fitness shop instead'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Anabolic steroids close the growth plates: he'd stay short for ever."
      },
      {
       "t": "'I don't want to hear about it'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then the father will buy it on the internet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Alone",
     "q": "Alone with you he says, 'I sometimes don't want to go to school.' What do you do with this sentence?",
     "sec": "complications",
     "teach": "TAKE IT SERIOUSLY: ask openly about sadness, sleep, violence, SUICIDE. TELL him: 'Puberty has BEGUN, I've measured it. The spurt comes in about a year to a year and a half.' TEACHER: stop teasing. SPORT: by size, not age. If he suffers a lot from 14: low-dose TESTOSTERONE for 3–6 months as a starter, by specialist.",
     "options": [
      {
       "t": "Ask further, also about thoughts of dying, tell him that puberty has begun, and speak with the teacher if he agrees",
       "ok": true,
       "why": "He doesn't suffer from centimetres but from being laughed at.",
       "ref": "Short stature chapter, complications (psychosocial effects); adolescent care STANDARD"
      },
      {
       "t": "'Others have it worse'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then he never says it again."
      },
      {
       "t": "Fluoxetine at once",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "First understand, protect, explain."
      },
      {
       "t": "Tell the father everything straight away",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "First ask him, unless his life is in danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In six months",
     "q": "What do you do at the next appointments, and what would make you worry after all?",
     "sec": "followup",
     "teach": "EVERY 6 MONTHS on the same scale, by the same hand. BEFORE puberty about 5 cm a year (dip to 4 shortly before), in the SPURT 8–10. WORRY: < 4 cm in a year, curve falls, HEADACHE, vision, thirst, tired and round, no puberty at 14 (boy) or 13 (girl). Then: thyroid, cortisone?, hormones, MRI.",
     "options": [
      {
       "t": "Measure every six months. Less than 4 cm in a year, headache, visual trouble or puberty stopping: investigate",
       "ok": true,
       "why": "The curve is the cheapest and best test.",
       "ref": "Short stature chapter, followup, glance (velocity matters more), pearls (single measurement)"
      },
      {
       "t": "No more checks, everything's normal",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Even a late grower can become ill."
      },
      {
       "t": "X-ray of the hand every month",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Bones don't change that fast."
      },
      {
       "t": "MRI of the head every year",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Without a sign there's no reason."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other short ones",
     "multi": true,
     "q": "Three more short children in the same week. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "GIRL, short, no other reason: CHROMOSOMES, even without a wide neck: TURNER (heart: aorta!, kidneys, hormones). CURVE falls + weight rises + tired: TSH. CURVE falls + belly + pale + loose stools: COELIAC. SHORT limbs, big head: bones. SMALL < 5 years in a village: hunger, worms, infections. CORTISONE cream or inhaler: ask.",
     "options": [
      {
       "t": "Girl, 9, very short, no other reason found: chromosome test",
       "ok": true,
       "why": "A normal neck doesn't exclude Turner.",
       "ref": "Short stature chapter, scenarios (girl, 9: karyotype), pearls (no karyotype)"
      },
      {
       "t": "Boy, 6, used to be on the middle line, now the lowest, rounder and tired: TSH",
       "ok": true,
       "why": "A thyroid that's asleep stops growth first.",
       "ref": "Short stature chapter, scenarios (boy, 6: hypothyroidism)"
      },
      {
       "t": "Boy, 7, always on the third line, grows 5 cm a year, parents 155 and 148, bones as old as he is: reassure",
       "ok": true,
       "why": "Short parents, short child, healthy child.",
       "ref": "Short stature chapter, ddx clues (familial)"
      },
      {
       "t": "Girl, 12, stopped growing a year ago, headache in the morning, bumps into doors: come again in six months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Think of a tumour at the pituitary: eyes and MRI this week."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads the curve.</b></li><li>Speed counts more than height. Measure every six months.</li><li>Target height: father plus mother plus 13 for a boy, minus 13 for a girl, then half.</li><li>Young bones and a late father: he'll catch up. Growth injections bring nothing here.</li><li>The curve falls, headache or a short girl without a reason: that's when you search.</li></ul>"
  });

  add({
   "id": "what-did-you-say-38m",
   "chapter": "noise-induced-hearing-loss",
   "chapterTitle": "Noise-induced hearing loss",
   "title": "'What did you say?'",
   "teaser": "'He doesn't listen to me any more,' says his wife. 'He only nods.' In the quiet examination room he hears you well. Then someone turns on the fan, and he looks at your lips. He has been drilling in the hydropower tunnel for eleven years. The earplugs? 'In my trouser pocket.'",
   "specialty": "Ear and work",
   "hue": 266,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Turns It Down",
   "diagnosis": "Hearing loss from noise at work",
   "patient": "Man, 38 years, 70 kg",
   "setting": "Ear clinic, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "134/84",
    "SpO2": "96%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Hair cells in the ear are born once and never again. Every loud shift kills a few, painlessly. Nobody can give him back what's gone. But the rest, and the ears of his 40 colleagues, you can save with a piece of foam and a sum."
   },
   "objectives": [
    {
     "t": "Recognise noise damage from the pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Work out how long noise is safe",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not overlook tumour and sudden deafness",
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
   "intro": "<p><b>Understands speech badly when others are talking or a machine is running.</b> <b>Whistling in both ears every evening for three years.</b> Tunnel driller, eight hours a day.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, BOTH sides?, sudden or creeping; whistling, dizzy, ear runs; where is it hard: many voices, telephone; WORK: machine, hours, years, protection worn?; after the shift muffled ears?; shooting, music, headphones; medicines: gentamicin, TB injections, furosemide; family; children's voices; accidents at work",
       "a": "<b>Creeping, both sides alike; muffled for hours after every shift; protection 'disturbs when talking'; no injections, no shooting; last month didn't hear a warning shout.</b>",
       "k": "key",
       "min": 1,
       "why": "Muffled after the shift: each evening cells that recover or die.",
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
       "t": "Both ears: WAX, hole, fluid; whisper test at 60 cm; TUNING FORK 512 Hz: on the forehead (which side?), before and behind the ear; facial nerve, balance; pressure",
       "a": "<b>Eardrums healthy, no wax; whispering heard badly on both sides; fork heard in the middle, louder in front of the ear than behind on both sides.</b>",
       "k": "key",
       "min": 1,
       "why": "In the middle and louder in front: the inner ear on both sides, not wax and not the drum.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Hearing test in the booth (at least 14 hours after noise)",
       "tier": 2,
       "tat": 30,
       "a": "<b>Both sides alike: to 2,000 Hz almost normal, at 4,000 Hz 55 dB loss, at 8,000 Hz better again (30 dB).</b>",
       "k": "key",
       "why": "A notch at 4,000 is the handwriting of noise. In old age there's no recovery at 8,000.",
       "sec": "invest"
      },
      {
       "t": "Loudness at the drill, measured by the safety officer",
       "tier": 1,
       "tat": 60,
       "a": "<b>100 decibels.</b>",
       "k": "key",
       "why": "85 for 8 hours; every 3 more halves the time: 88: 4 h, 91: 2 h, 94: 1 h, 97: 30 min, 100: 15 MINUTES.",
       "sec": "invest"
      },
      {
       "t": "First hearing test on entering the job",
       "tier": 1,
       "tat": 5,
       "a": "<b>None exists.</b>",
       "k": "key",
       "why": "Without a beginning no one can prove how much the work has taken.",
       "sec": "invest"
      },
      {
       "t": "MRI of the ear nerve",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Both sides alike. If ONE ear is clearly worse: a must.",
       "sec": "invest"
      },
      {
       "t": "Sugar, thyroid, fats",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Not a must. They rarely explain anything here.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The notch",
     "q": "Notch at 4,000 Hz on both sides, eardrums healthy. Why does he hear the doctor but not his wife at the table?",
     "sec": "presentation",
     "teach": "HIGH tones carry S, F, T, K, SH: without them words are mumbling, above all in NOISE. VOWELS are deep: he hears THAT someone speaks but not WHAT. NOTCH 3–6 kHz + better at 8 = NOISE. SLOPE without recovery = age. ONE side = tumour until MRI. DEEP tones worse = Ménière, bone.",
     "options": [
      {
       "t": "He's missing the high sounds: he hears that she speaks, but not what. Noise has taken them",
       "ok": true,
       "why": "He isn't inattentive. Tell that to his wife.",
       "ref": "Noise chapter, glance (4 kHz notch), presentation, subtitle"
      },
      {
       "t": "He doesn't want to listen",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The test shows 55 decibels missing."
      },
      {
       "t": "Wax: rinse",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The eardrums are clean and healthy."
      },
      {
       "t": "He's depressed",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It could follow. But the cause can be measured."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fifteen minutes",
     "q": "100 decibels at the drill. How long may he stand there without protection, and how long does he?",
     "sec": "glance",
     "teach": "LIMIT 85 dB for 8 HOURS. +3 dB = HALF the time. 100 dB = 15 MIN; he stands 480: THIRTY-TWO times too long. HEADPHONES at full power: also 100. WEDDING loudspeakers: 105 = under 5 min. RULE of thumb: if you must SHOUT at arm's length, it's over 85.",
     "options": [
      {
       "t": "15 minutes. In eight hours he gets thirty-two times the safe dose",
       "ok": true,
       "why": "This sum convinces every foreman.",
       "ref": "Noise chapter, subtitle (NIOSH 85 dBA, 3-dB exchange), qbank"
      },
      {
       "t": "8 hours, that's the legal working day",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 85. At 100 it's a quarter of an hour."
      },
      {
       "t": "He's used to it, his ears are trained",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Ears don't train. They die quietly."
      },
      {
       "t": "One hour a day is fine",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "At 100 dB even that is four times too much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tunnel",
     "multi": true,
     "q": "You're allowed to talk to the site manager. What do you propose? Select all that apply.",
     "sec": "manage",
     "teach": "ORDER: 1 QUIETER machine, silencer, rubber; 2 DISTANCE, wall, booth; 3 fewer HOURS at the drill, change; 4 PLUGS + MUFFS (above 100 both): plug ROLLED thin, ear pulled up, held 30 seconds. LABEL value halves in real life. HEARING TEST on entry and YEARLY. Warning by LIGHT, not only by shouting.",
     "options": [
      {
       "t": "Silencers on the drills, and change places every hour",
       "ok": true,
       "why": "The best protection is the one nobody has to put in.",
       "ref": "Noise chapter, subtitle (engineering and administrative controls)"
      },
      {
       "t": "Plugs AND ear muffs, fitting practised, foreman wears them first",
       "ok": true,
       "why": "At 100 decibels one alone isn't enough.",
       "ref": "Noise chapter, pearls (poorly fitted plugs), manage (workplace programme)"
      },
      {
       "t": "Hearing test for all 40 now and every year, warning lights in the tunnel",
       "ok": true,
       "why": "Whoever loses 10 decibels is noticed before he misses words.",
       "ref": "Noise chapter, subtitle (baseline and annual audiometry), followup"
      },
      {
       "t": "Cotton wool is enough, it's cheaper",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It takes away hardly 5 decibels."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Injection?",
     "q": "'In town they offer vitamin and ginkgo injections for the ears.' What do you tell him, and what really helps?",
     "sec": "drugs",
     "teach": "NO medicine brings hair cells back: vitamins, ginkgo, betahistine, cortisone after YEARS: nothing. HELPS: PROTECTION from today; HEARING AID for both ears (brings back the high tones, often quietens the whistling); WHISTLING: soft sound at night, no silence, talk therapy, sleep. FAMILY: face him, light, no fan. GENTAMICIN: avoid.",
     "options": [
      {
       "t": "'Save the money. Hearing aids for both sides, and protection every day so that the rest stays'",
       "ok": true,
       "why": "It's the truth, and it helps from the first week.",
       "ref": "Noise chapter, manage (hearing aids, tinnitus care), drugs (no drug reverses)"
      },
      {
       "t": "'Try them, they can't hurt'",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They cost him a month's wages."
      },
      {
       "t": "'Prednisolone 60 mg for four weeks'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It helps only right after sudden loss. After three years it only harms."
      },
      {
       "t": "'Learn sign language, nothing can be done'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "With hearing aids he'll understand his wife again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three workmates",
     "q": "Three men from the same site. Who must be seen by the ear doctor TODAY?",
     "sec": "scenarios",
     "teach": "SUDDEN (within 3 days), blast, shot: EMERGENCY: prednisolone 1 mg/kg (max 60 mg) within days, latest 2 weeks; look for a hole in the drum. ONE SIDE worse for a long time: MRI, not today but soon. BOTH notch: protection. EAR RUNS + dizzy + face hangs: also today.",
     "options": [
      {
       "t": "The one who has heard nothing in his right ear since a blasting accident yesterday",
       "ok": true,
       "why": "Within days cortisone can still save something.",
       "ref": "Noise chapter, scenarios (sudden loss after blast), manage; steroid window: SSNHL chapter"
      },
      {
       "t": "The one with a small notch on both sides, unchanged for a year",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "He needs muffs, not an emergency."
      },
      {
       "t": "The one whose left ear has slowly become worse than the right",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "He needs an MRI in the next weeks, not today."
      },
      {
       "t": "None: noise is always slow",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Slow noise is, but a blast isn't."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Turns it down.</b></li><li>Notch at 4,000 hertz on both sides: noise. He hears that you speak, but not what.</li><li>85 decibels for 8 hours. Every 3 more halve the time. At 100 it's 15 minutes.</li><li>Quieter machines first, then plugs with muffs, and a hearing test every year.</li><li>Nothing brings it back. One ear worse: MRI. Sudden: cortisone today.</li></ul>"
  });

  add({
   "id": "three-courses-of-vitamin-d-3m",
   "chapter": "x-linked-hypophosphataemia",
   "chapterTitle": "X-linked hypophosphataemia (XLH)",
   "title": "Three courses of vitamin D",
   "teaser": "His legs stand like brackets. Three times he has been given high-dose vitamin D, and three times the X-ray stayed the same. The mother, herself hardly taller than the counter, says, 'It was the same with me. I also had bad teeth.' That's the sentence nobody wrote down.",
   "specialty": "Children and bones",
   "hue": 168,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Finds the Leak",
   "diagnosis": "Inherited phosphate loss through the kidney (X-linked hypophosphataemia)",
   "patient": "Boy, 3 years, 12 kg, 86 cm",
   "setting": "Children's clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "106",
    "BP": "90/54",
    "SpO2": "97%",
    "RR": "24"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Bones need vitamin D, calcium and phosphate. Everyone thinks of the first two. In him the third runs out through the kidney, day and night. He can swallow as much vitamin D as he likes: the bucket has a hole."
   },
   "objectives": [
    {
     "t": "Think of phosphate when vitamin D fails",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove the leak in the kidney",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give phosphate and calcitriol without harming the kidney",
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
   "intro": "<p><b>Bow legs since he learned to walk, waddles, short.</b> <b>Three courses of vitamin D without improvement.</b> Eats eggs, drinks milk, plays outside. An abscess at a tooth without decay.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Legs since when, worse?; pain, falls; cramps, fits (calcium); sun, food, milk; vitamin D: which, how much, really taken?; TEETH: abscess without decay; diarrhoea, kidneys, tenofovir in the house; FAMILY: height, legs, teeth, hearing, early joint pain; which side; siblings",
       "a": "<b>Vitamin D taken under supervision; no cramps; mother 146 cm, bow legs, four tooth abscesses, stiff hips at 31; grandmother alike; mother's brother healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "From mother to son, without cramps: it's in the family, and it isn't calcium.",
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
       "t": "Standing: gap between the KNEES in cm; walk; wrists thick, ribs beads, forehead; height, sitting height; TEETH; Chvostek; muscles strong or weak; skin, hair (falling out: another form); belly",
       "a": "<b>7 cm between the knees; waddles; wrists thick; muscles strong; gum bubble at a clean front tooth; no cramps.</b>",
       "k": "key",
       "min": 1,
       "why": "Strong muscles: with a lack of vitamin D children are usually floppy.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Phosphate, calcium, alkaline phosphatase",
       "tier": 1,
       "tat": 120,
       "a": "<b>2.3 mg/dL (at 3 years 3.8–6.5); 9.5 normal; 820 U/L.</b>",
       "k": "key",
       "why": "Compare with the values for his AGE: 2.3 would hardly be noticed in an adult.",
       "sec": "invest"
      },
      {
       "t": "Vitamin D and PTH",
       "tier": 2,
       "tat": 1440,
       "a": "<b>38 ng/mL; 58 pg/mL (slightly raised at most).</b>",
       "k": "key",
       "why": "Vitamin D is full. So that isn't it.",
       "sec": "invest"
      },
      {
       "t": "Phosphate and creatinine in urine and blood, taken together",
       "tier": 2,
       "tat": 240,
       "a": "<b>The kidney lets far too much phosphate through (TmP/GFR low).</b>",
       "k": "key",
       "why": "At 2.3 a healthy kidney would keep every drop.",
       "sec": "invest"
      },
      {
       "t": "Sugar, protein, bicarbonate (urine, blood), ultrasound of the kidneys",
       "tier": 1,
       "tat": 120,
       "a": "<b>All normal, no chalk.</b>",
       "k": "key",
       "why": "So no Fanconi syndrome, which loses everything. And a starting picture for later.",
       "sec": "invest"
      },
      {
       "t": "X-ray of knee and wrist; blood for the PHEX gene or FGF23",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Growth plates wide and frayed; PHEX changed (laboratory abroad).</b>",
       "k": "key",
       "why": "It confirms. The treatment can begin before that.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A fourth course?",
     "q": "The nurse is drawing up the fourth high dose of vitamin D. What do you say?",
     "sec": "pearls",
     "teach": "RICKETS doesn't heal after 1 COURSE taken properly (12 weeks): think again. PHOSPHATE by AGE! CALCIUM low + PTH high: lack of calcium/vitamin D, or vitamin D that can't work. PHOSPHATE low + CALCIUM normal + vitamin D normal: LEAK in the KIDNEY. BICARBONATE low/sugar in urine: Fanconi, tubular acidosis.",
     "options": [
      {
       "t": "'Stop. His vitamin D is full. It's the phosphate that's missing, and it's running out through the kidney'",
       "ok": true,
       "why": "More vitamin D would only harden his kidneys.",
       "ref": "XLH chapter, pearls (giving vitamin D only), scenarios (unresponsive to vitamin D)"
      },
      {
       "t": "'Double the dose this time'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Calcium up, chalk in the kidney, legs unchanged."
      },
      {
       "t": "'The mother isn't giving it'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It was given under supervision. Don't blame her."
      },
      {
       "t": "'Many toddlers have bow legs, wait'",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Only up to 2 years, and without frayed growth plates."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hole",
     "q": "The mother wants to understand it. How do you explain to her why vitamin D didn't help?",
     "sec": "patho",
     "teach": "PHEX gene broken → hormone FGF23 too HIGH → 1 kidney throws PHOSPHATE away, 2 makes too little ACTIVE vitamin D (calcitriol). So bone stays soft, teeth hollow inside. TREATMENT: refill phosphate + give the ACTIVE form. BUROSUMAB catches FGF23: best, injection every 2 weeks, not available here.",
     "options": [
      {
       "t": "'His kidney has a hole for phosphate. We'll have to refill it several times a day, and add the active form of vitamin D'",
       "ok": true,
       "why": "She knows now that it wasn't her cooking.",
       "ref": "XLH chapter, patho (FGF23 excess), subtitle"
      },
      {
       "t": "'His gut doesn't absorb anything'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "His vitamin D is full, so it does."
      },
      {
       "t": "'He gets too little milk'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He drinks enough. Calcium is normal."
      },
      {
       "t": "'It's a curse on the family'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It's a gene, and there's a treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much?",
     "q": "12 kg. How do you begin phosphate and calcitriol?",
     "sec": "drugs",
     "teach": "PHOSPHATE (elemental) 20–60 mg/kg/day in 4–6 DOSES: 40 × 12 = 480 mg = 120 mg × 4, also late evening. ONCE a day = gone within 3 hours. CALCITRIOL 20–30 ng/kg/day: 12 × 20 = 240 ng ≈ 0.25 µg once. Slowly up: DIARRHOEA. NOT with milk. NEVER phosphate alone: PTH shoots up. AIM: ALP down, legs straighter, NOT normal phosphate.",
     "options": [
      {
       "t": "Phosphate 120 mg four times a day, and calcitriol 0.25 µg once a day",
       "ok": true,
       "why": "Both together, from the first day.",
       "ref": "XLH chapter, drugs, pearls (once-daily phosphate); doses STANDARD (consensus 2019)"
      },
      {
       "t": "Phosphate 480 mg once in the morning",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "After three hours the bucket is empty, and he has diarrhoea."
      },
      {
       "t": "Phosphate alone, he's had enough vitamin D",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Without calcitriol the parathyroid glands go wild."
      },
      {
       "t": "Calcitriol 25 µg a day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A hundred times too much: calcium poisoning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too much of a good thing",
     "q": "A colleague raises the dose until phosphate is normal. After a year: calcium 10.9, a lot of calcium in the urine, bright kidneys on ultrasound. What has happened?",
     "sec": "complications",
     "teach": "AIM isn't a NORMAL phosphate! TOO MUCH: chalk in the KIDNEY, high PTH, weak kidney. CHECK every 3–6 MONTHS: calcium, phosphate, ALP, PTH, creatinine, calcium in URINE; kidney ULTRASOUND yearly. CALCIUM up: calcitriol DOWN. PTH up: phosphate down or calcitriol up. DRINK a lot.",
     "options": [
      {
       "t": "Overtreated: chalk in the kidneys. Lower calcitriol and phosphate, check every three months",
       "ok": true,
       "why": "Guide yourself by alkaline phosphatase, legs and growth.",
       "ref": "XLH chapter, complications (nephrocalcinosis, hyperparathyroidism), scenarios, followup"
      },
      {
       "t": "Phosphate is normal at last, so it's all right",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The price for that value is his kidney."
      },
      {
       "t": "Kidney stones run in the family: hydrochlorothiazide and carry on",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "First take the cause down."
      },
      {
       "t": "Stop everything for good",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then his bones become soft again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "multi": true,
     "q": "The mother is pregnant again. What do you discuss with her? Select all that apply.",
     "sec": "populations",
     "teach": "INHERITED on the X: MOTHER ill: EVERY child 50%, boy or girl. FATHER ill: ALL daughters, NO son. NEWBORN: phosphate, ALP at 1–3 months: treated EARLY legs stay straight. MOTHER herself: bone pain, cracks: treat too. TEETH: seal, every 6 months. LEGS: guide growth with small plates if not straight by itself; big operation only after good treatment.",
     "options": [
      {
       "t": "Test phosphate and alkaline phosphatase of the baby in the first months",
       "ok": true,
       "why": "If treatment begins before walking, the legs often stay straight.",
       "ref": "XLH chapter, subtitle (X-linked), presentation; early testing STANDARD"
      },
      {
       "t": "Have the dentist seal the teeth, for both, every six months",
       "ok": true,
       "why": "The abscesses come through tiny cracks in clean teeth.",
       "ref": "XLH chapter, subtitle (dental abscesses, dental care)"
      },
      {
       "t": "Examine and picture her own stiff, painful hips: MRI without contrast while she's pregnant; an X-ray only if there's no MRI and it can't wait",
       "ok": true,
       "why": "She may have cracks in the bone, and those can be treated.",
       "ref": "XLH chapter, scenarios (adult with pseudofractures), subtitle (adults)"
      },
      {
       "t": "Reassure: only boys can get it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Girls just as well: half of all her children."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Finds the leak.</b></li><li>Rickets that doesn't heal with vitamin D: look at phosphate, with the values for the child's age.</li><li>Vitamin D full, calcium normal, phosphate low: it's running out through the kidney.</li><li>Phosphate in at least four doses, always with calcitriol. Never aim for a normal value.</li><li>The kidneys by ultrasound every year. Test the next baby early.</li></ul>"
  });
})();
