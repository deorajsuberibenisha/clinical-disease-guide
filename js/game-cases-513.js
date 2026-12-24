/* Clinical Quest cases, set 513 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the clue that does not fit.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "first-the-foot-then-the-hand-44m",
   "chapter": "polyarteritis-nodosa",
   "chapterTitle": "Polyarteritis nodosa",
   "title": "First the foot, then the hand",
   "teaser": "A 44-year-old driver's left foot suddenly drops. Three weeks later his right hand goes. He is losing weight, and his blood pressure is suddenly high. 'Slipped disc, and stress.' One blood test must be done before any steroid.",
   "specialty": "Rheumatology / Neurology",
   "hue": 330,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Check Before the Steroid",
   "diagnosis": "Polyarteritis nodosa caused by hepatitis B",
   "patient": "Man, 44 years, 61 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "172/108",
    "Pulse": "98",
    "Temp": "38.1 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His middle-sized arteries are inflamed. Next in line are bowel, kidney and heart."
   },
   "objectives": [
    {
     "t": "Connect nerve, skin, belly and pressure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the virus behind it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat both, in the right order",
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
   "intro": "<p>In two months he has <b>lost seven kilos</b>. After meals <b>his belly hurts</b>. One testicle <b>has been sore for a week</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Foot and hand: sudden, pain; weight, fever; skin; belly after food, black stool; testicle; pressure before; hepatitis, vaccines, needles, tattoos; amphetamines; sinus, cough, blood in sputum; heart murmur",
       "a": "<b>Foot dropped overnight with burning pain; pressure normal half a year ago; tattoo last year; hepatitis B never tested; no cough, no sinus trouble.</b>",
       "k": "key",
       "min": 1,
       "why": "Single nerves dying one after another: their small arteries are blocked.",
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
       "t": "Nerves one by one, skin of the legs, fingertips, belly, testicles, heart, pulses, back of the eye",
       "a": "<b>Left foot cannot be lifted, right hand drops; net-like purple pattern and two sore lumps on the shins; belly sore but soft; no murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "A disc in the back cannot make a hand drop.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "HBsAg, HBV DNA, hepatitis C, HIV",
       "tier": 1,
       "tat": 15,
       "a": "<b>HBsAg POSITIVE, very much virus; hepatitis C and HIV negative.</b>",
       "k": "key",
       "why": "This one line decides the whole treatment.",
       "sec": "invest"
      },
      {
       "t": "ANCA, urine sediment, creatinine",
       "tier": 1,
       "tat": 15,
       "a": "<b>ANCA negative; no cells, no casts; creatinine 1.2.</b>",
       "k": "key",
       "why": "The kidney filter is healthy: that speaks against ANCA vasculitis.",
       "sec": "invest"
      },
      {
       "t": "CT angiography of the belly",
       "tier": 1,
       "tat": 30,
       "a": "<b>Small bulges like beads on kidney and bowel arteries.</b>",
       "k": "key",
       "why": "They are typical, and dangerous: do not needle this kidney.",
       "sec": "invest"
      },
      {
       "t": "Skin or nerve sample; blood cultures",
       "tier": 1,
       "tat": 30,
       "a": "<b>Inflamed middle-sized artery with a dead wall; cultures sterile.</b>",
       "k": "key",
       "why": "Infected heart valve is excluded, too.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two nerves",
     "q": "Left foot, then right hand, weight loss, new high pressure. What is the common thread?",
     "sec": "presentation",
     "teach": "Mononeuritis multiplex + skin net + belly pain + new pressure + testicle = inflamed middle-sized arteries (PAN). Kidney filter clean, ANCA negative.",
     "options": [
      {
       "t": "Inflamed arteries: they starve nerves, skin, bowel and kidneys",
       "ok": true,
       "why": "One illness explains what looks like five.",
       "ref": "PAN chapter, glance and presentation"
      },
      {
       "t": "Slipped disc in the back",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It cannot drop a hand, or raise the pressure."
      },
      {
       "t": "Diabetic nerves",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They fail evenly in both feet, and slowly."
      },
      {
       "t": "Overwork",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Work does not make beads on arteries."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the steroid",
     "q": "'Prednisolone at once!' Which result do you want in your hand first?",
     "sec": "pearls",
     "teach": "Hepatitis B in EVERY suspected PAN. Steroid alone lets the virus multiply: liver failure. Result within an hour with a quick test.",
     "options": [
      {
       "t": "HBsAg, as a quick test within the hour",
       "ok": true,
       "why": "Here hepatitis B is frequent, and it is the cause and the danger at once.",
       "ref": "PAN chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Vitamin B12",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not change today's treatment."
      },
      {
       "t": "None: every hour counts",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The quick test takes 15 minutes."
      },
      {
       "t": "Cholesterol",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It has nothing to do with this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Both together",
     "q": "HBsAg positive, nerves are failing. What do you start?",
     "sec": "manage",
     "teach": "Tenofovir 300 mg (or entecavir 0.5 mg) daily FIRST/at the same time + prednisolone 1 mg/kg = 60 mg, only about 2 weeks, then quickly down. Possibly plasma exchange. NOT long cyclophosphamide.",
     "options": [
      {
       "t": "Tenofovir or entecavir against the virus, plus a SHORT course of prednisolone",
       "ok": true,
       "why": "The virus feeds the inflammation. If it goes, the arteries heal.",
       "ref": "PAN chapter, manage and scenarios; doses and duration STANDARD"
      },
      {
       "t": "Prednisolone for a year, without an antiviral",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The virus would flood the liver."
      },
      {
       "t": "Cyclophosphamide for 18 months",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "That is for PAN without the virus."
      },
      {
       "t": "Only the antiviral, and painkillers",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "His nerves and bowel cannot wait for weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The belly",
     "q": "On day three: sudden terrible belly pain, rigid belly, 84/50. What has happened?",
     "sec": "scenarios",
     "teach": "Bowel dead or torn, or a bead burst: resuscitate, surgeon, CT angiography at once; antibiotics. Steroid can hide the rigid belly.",
     "options": [
      {
       "t": "A piece of bowel has died or torn, or an artery has burst: surgeon and CT at once",
       "ok": true,
       "why": "It is the most frequent way to die of this illness.",
       "ref": "PAN chapter, presentation and scenarios"
      },
      {
       "t": "Stomach ache from prednisolone: a tablet",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "84/50 is no stomach ache."
      },
      {
       "t": "Constipation: an enema",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It could tear the bowel altogether."
      },
      {
       "t": "Wait for the evening round",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He would not live to see it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Months later",
     "multi": true,
     "q": "He survives. What do you see to in the following months? Select all.",
     "sec": "manage",
     "teach": "HBV DNA and ALT every 3 months; do NOT stop the antiviral by himself. Pressure (enalapril: watch creatinine). Foot splint, hand exercise. Family: test + vaccinate. Hepatitis B vaccine prevents it.",
     "options": [
      {
       "t": "Go on with the antiviral, and follow virus and liver",
       "ok": true,
       "why": "If he stops it alone, the liver can flare.",
       "ref": "PAN chapter, manage; follow-up STANDARD"
      },
      {
       "t": "Splint for the foot, exercise for the hand, and good pressure control",
       "ok": true,
       "why": "Nerves recover over months.",
       "ref": "PAN chapter, manage; aids STANDARD"
      },
      {
       "t": "Test his wife and children for hepatitis B, and vaccinate",
       "ok": true,
       "why": "So nobody else gets the virus.",
       "ref": "PAN chapter, Bhutan note; family testing STANDARD"
      },
      {
       "t": "Another tattoo over the old one",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The needle may have been the way in."
      },
      {
       "t": "Long prednisolone, to be safe",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It helps the virus, not him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Single nerves fail one by one, weight falls, new high pressure: think of inflamed arteries.</b></li><li>Test hepatitis B BEFORE any steroid.</li><li>With the virus: antiviral + short steroid.</li><li>Sudden belly pain is an emergency.</li></ul>"
  });

  add({
   "id": "rinsed-with-stream-water-23f",
   "chapter": "contact-lens-complications",
   "chapterTitle": "Contact lens complications (keratitis and red eye in lens wearers)",
   "title": "The pain does not match the eye",
   "teaser": "A 23-year-old trekker has rinsed her contact lenses with stream water for a week. Now one eye hurts so much that she cries, but it only looks a little red. 'Conjunctivitis.' That is the trap.",
   "specialty": "Ophthalmology",
   "hue": 190,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "More Pain Than Red",
   "diagnosis": "Acanthamoeba infection of the cornea from contact lenses",
   "patient": "Woman, 23 years",
   "setting": "District hospital, then eye clinic",
   "vitals": {
    "Sight right": "6/36",
    "Sight left": "6/6",
    "Temp": "36.7 °C",
    "Pain": "9 of 10"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The germ eats into the clear window of the eye. Missed for weeks it costs the sight."
   },
   "objectives": [
    {
     "t": "Never call it conjunctivitis too soon",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do the right thing in the first hour",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the evidence",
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
   "intro": "<p>She has had <b>pain, light sensitivity and a veil</b> before the right eye for five days. She <b>slept with the lenses in the tent</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Lenses: which, nights in, water, case, how old; swimming; begin; pain, light, sight; discharge; injury, plant; herpes on the lip; drops already used, steroid",
       "a": "<b>Two-week lenses worn for two months; stream water; case never changed; chloramphenicol for three days without effect; no steroid; no injury.</b>",
       "k": "key",
       "min": 1,
       "why": "Water and lenses: here lives an animal that ordinary drops do not kill.",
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
       "t": "Sight of each eye; light on the cornea, dye (fluorescein) with blue light; feeling of the cornea; pupil; upper lid",
       "a": "<b>Little discharge; cloudy ring-shaped patch, fine dye spots; pupil round and reacts; pain far greater than what one sees.</b>",
       "k": "key",
       "min": 1,
       "why": "Conjunctivitis: sticky, clear sight, little pain. Here all three are wrong.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Scrape of the cornea by the eye doctor BEFORE new drops, if this does not delay",
       "tier": 1,
       "tat": 20,
       "a": "<b>Cysts of Acanthamoeba; no bacteria.</b>",
       "k": "key",
       "why": "Tell the laboratory what you are looking for: they need a special plate.",
       "sec": "invest"
      },
      {
       "t": "Culture of the lenses, the case and its fluid",
       "tier": 1,
       "tat": 10,
       "a": "<b>Acanthamoeba and Pseudomonas in the case.</b>",
       "k": "key",
       "why": "The case is a gold mine. Do not let her throw it away.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Red eye",
     "q": "Red eye in somebody who wears contact lenses. What do you assume until the opposite is proved?",
     "sec": "glance",
     "teach": "Lens wearer + pain + light sensitivity + blurred = infection of the cornea. Eye clinic the SAME day. Test the sight, always.",
     "options": [
      {
       "t": "An infection of the cornea: to an eye doctor the same day",
       "ok": true,
       "why": "A white spot can melt the cornea within a day.",
       "ref": "Contact lens chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Conjunctivitis: drops for a week",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Conjunctivitis leaves the sight clear."
      },
      {
       "t": "Dry air at altitude",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not make a cloudy ring."
      },
      {
       "t": "A broken blood vessel",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not hurt, and does not blur."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "q": "What do you do right now in the district hospital?",
     "sec": "manage",
     "teach": "Both lenses OUT, keep them + case. Levofloxacin/moxifloxacin (or ciprofloxacin) drops each hour, day and night, painkiller, sunglasses. NO patch, NO steroid. Call the eye doctor, drive today.",
     "options": [
      {
       "t": "Lenses out and keep them, antibiotic drops every hour, pain relief, and drive today",
       "ok": true,
       "why": "Bacteria such as Pseudomonas must be covered until they are excluded.",
       "ref": "Contact lens chapter, glance, manage and drugs"
      },
      {
       "t": "Cover the eye with a tight bandage",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Under it Pseudomonas grows in the warmth."
      },
      {
       "t": "Steroid drops against the redness",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "They would open the cornea to the germ."
      },
      {
       "t": "Rinse with stream water once more",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would bring the next animals in."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The case",
     "q": "She wants to throw lens and case away in disgust. What do you say?",
     "sec": "pearls",
     "teach": "Bring all: lens, case, fluid. The germ is sometimes found only there. Clean bag, name on it.",
     "options": [
      {
       "t": "'Please keep both and take them along: they may tell us which germ it is'",
       "ok": true,
       "why": "The scrape is tiny, the case is full of evidence.",
       "ref": "Contact lens chapter, glance, invest and pearls"
      },
      {
       "t": "'Yes, away with them'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The evidence would lie in the bin."
      },
      {
       "t": "'Boil them, and then wear them'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She must not wear any lens now."
      },
      {
       "t": "'Give them to your friend'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Lenses must never be shared."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Acanthamoeba",
     "q": "The eye doctor finds Acanthamoeba. What treatment awaits her?",
     "sec": "glance",
     "teach": "Biguanide drops (chlorhexidine 0.02% or PHMB 0.02%), often + propamidine: every hour day and night at first, then for MONTHS, as cysts sleep. Real pain relief. Early (under 3–4 weeks) = good outlook.",
     "options": [
      {
       "t": "Special drops such as chlorhexidine 0.02%, hourly at first and then for months, guided by the eye doctor",
       "ok": true,
       "why": "The cysts are tough and wake up again if one stops early.",
       "ref": "Contact lens chapter, glance; drug and duration STANDARD"
      },
      {
       "t": "Chloramphenicol for five days more",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It does not touch this animal."
      },
      {
       "t": "Aciclovir ointment",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "This is the most frequent wrong diagnosis: herpes."
      },
      {
       "t": "Remove the eye",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Caught early most keep good sight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "What do you tell all lens wearers and trekking guides? Select all.",
     "sec": "pearls",
     "teach": "Hands with soap, dry. Only lens solution, fresh each day. New case every 3 months. Out before sleep, swimming, shower. On trek: glasses or day lenses. Red + pain: out + same day.",
     "options": [
      {
       "t": "No water on lenses or case, neither tap nor stream",
       "ok": true,
       "why": "The animal lives in every water.",
       "ref": "Contact lens chapter, glance and Bhutan note"
      },
      {
       "t": "Take them out before sleeping and swimming",
       "ok": true,
       "why": "A sleeping eye under a lens gets too little oxygen and more germs.",
       "ref": "Contact lens chapter, glance"
      },
      {
       "t": "On a trek glasses are safer, or lenses for one day",
       "ok": true,
       "why": "In a tent nobody can keep a case clean.",
       "ref": "Contact lens chapter; STANDARD"
      },
      {
       "t": "Wet them with spit when nothing else is there",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The mouth is full of germs."
      },
      {
       "t": "If the eye hurts, keep the lens in as a bandage",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It holds the germ on the cornea."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Contact lens + painful red eye: cornea in danger. Eye doctor the same day.</b></li><li>Lens out, keep the case, drops every hour.</li><li>No patch, no steroid.</li><li>No water on lenses. More pain than redness: think of the amoeba.</li></ul>"
  });

  add({
   "id": "the-children-in-the-curtain-74m",
   "chapter": "lewy-body-dementia",
   "chapterTitle": "Dementia with Lewy bodies",
   "title": "Children who sit in the curtain",
   "teaser": "A 74-year-old retired monk sees small children sitting silently in the curtain every evening. They do not bother him. In hospital he is 'agitated' for one night, and gets haloperidol. By morning he is stiff as a board.",
   "specialty": "Geriatrics / Neurology",
   "hue": 248,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Drug He Must Never Get",
   "diagnosis": "Lewy body dementia with a severe haloperidol reaction",
   "patient": "Man, 74 years, 55 kg",
   "setting": "Regional hospital ward",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "104",
    "BP": "132/78 lying, 96/60 standing",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In this illness a single injection can kill. The real cause of the restless night has not been looked for."
   },
   "objectives": [
    {
     "t": "Recognise the illness from its odd signs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Deal with the reaction",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Calm him without dangerous drugs",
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
   "intro": "<p>He came <b>because of a fall</b>. This morning he <b>cannot swallow, hardly speaks, and is rigid</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Nephew, who shares his room: memory; good and bad hours; seeing things; sleep: kicks, shouts?; slowness, tremor, steps; falls, dizzy; constipation, bladder; medicines; since when, how fast",
       "a": "<b>For two years some days clear, some days 'switched off'; for ten years he has shouted and hit out in dreams; small steps for a year; reads scriptures well on good days; oxybutynin for four weeks.</b>",
       "k": "key",
       "min": 1,
       "why": "Acting out dreams can come ten years before the dementia.",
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
       "t": "Awareness, stiffness, temperature, swallowing, tremor, pressure lying and standing, bladder, chest, hips after the fall",
       "a": "<b>Stiff all over, slow; awake but slow to answer; pressure falls by 36; bladder full to the navel; lungs free; hips fine.</b>",
       "k": "key",
       "min": 1,
       "why": "A full bladder: perhaps that was all the 'agitation' was.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK, creatinine, potassium",
       "tier": 1,
       "tat": 15,
       "a": "<b>CK 860; creatinine 1.2.</b>",
       "k": "key",
       "why": "Raised by stiffness. Over a few thousand + high fever: malignant syndrome.",
       "sec": "invest"
      },
      {
       "t": "Glucose, sodium, calcium, urine, chest X-ray, ECG",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal; pulse in the ECG regular, 104.</b>",
       "k": "key",
       "why": "Before a donepezil-type tablet one must know the ECG.",
       "sec": "invest"
      },
      {
       "t": "B12, TSH, CT of the head",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal; no bleeding.</b>",
       "k": "key",
       "why": "A fall in an old man: bleeding under the skull must be excluded.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The children",
     "q": "Clear images of children in the evening, good and bad days, small steps, hits out in dreams. What is it?",
     "sec": "glance",
     "teach": "Two or more of: ups and downs, vivid seeing, acting out dreams, Parkinson signs + dementia = Lewy body. Memory for long quite good; space, attention bad.",
     "options": [
      {
       "t": "Lewy body dementia",
       "ok": true,
       "why": "The four signs together have hardly any other name.",
       "ref": "Lewy body dementia chapter, glance and presentation"
      },
      {
       "t": "Schizophrenia at 74",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He sees, more than he hears, and he is not afraid."
      },
      {
       "t": "Spirits, and nothing for a hospital",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "One may respect his belief, and still treat him."
      },
      {
       "t": "Alzheimer's, as every dementia",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The dreams, the steps and the images do not fit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stiff as a board",
     "q": "Twelve hours after haloperidol he is rigid and cannot swallow. What do you do?",
     "sec": "pearls",
     "teach": "STOP all dopamine blockers (haloperidol, metoclopramide, prochlorperazine), nothing by mouth, fluid IV, cool, CK every 12 h, ICU if fever/CK climb. Never again. Red label. No procyclidine blindly: confuses.",
     "options": [
      {
       "t": "No more haloperidol ever, fluid by drip, nothing by mouth, watch temperature and CK, and mark it in red",
       "ok": true,
       "why": "Half of them react badly, and some die.",
       "ref": "Lewy body dementia chapter, glance, populations and pearls; monitoring STANDARD"
      },
      {
       "t": "Another half dose, as he is still confused",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could be his last injection."
      },
      {
       "t": "Metoclopramide, so that he can swallow",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It blocks the same place."
      },
      {
       "t": "Feed him with a spoon",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would run into his lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why restless",
     "q": "Why was he so restless that night? What do you look for?",
     "sec": "scenarios",
     "teach": "Pain, full bladder (oxybutynin!), constipation, infection, hunger, no glasses/hearing aid, strange room. Bladder scan → catheter once, stop oxybutynin.",
     "options": [
      {
       "t": "A bodily cause: his bladder was full to the navel because of oxybutynin. Empty it, and stop the tablet",
       "ok": true,
       "why": "He could not say it, only show it.",
       "ref": "Lewy body dementia chapter, ddx and scenarios; causes STANDARD"
      },
      {
       "t": "He is evil by nature",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He has been a friendly man for 74 years."
      },
      {
       "t": "Nothing: that is part of dementia",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "This sentence hides treatable pain."
      },
      {
       "t": "He wants attention",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He only wanted to pass urine, and could not."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next night",
     "q": "It is evening again, he sees the children and is restless. What do you do?",
     "sec": "manage",
     "teach": "Do not argue: 'Do they disturb you?' Light on, curtain away, familiar person, glasses, toilet, prayer beads. Only at real danger: quetiapine 12.5 mg. Sleep: melatonin.",
     "options": [
      {
       "t": "Light, a familiar voice, move the curtain, go to the toilet, and do not argue about the children",
       "ok": true,
       "why": "If they do not frighten him, they need no drug.",
       "ref": "Lewy body dementia chapter, manage and scenarios; steps STANDARD"
      },
      {
       "t": "Tie him to the bed",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It makes fear, and causes sores and clots."
      },
      {
       "t": "Explain loudly that nobody is there",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "For him the children are really there."
      },
      {
       "t": "Diazepam 10 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He would fall, or become much more confused."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At home",
     "multi": true,
     "q": "What helps him and his nephew for the next years? Select all.",
     "sec": "manage",
     "teach": "Rivastigmine 1.5 mg × 2 or donepezil 5 mg (pulse!, ECG) help here often better than in Alzheimer's. Levodopa small, only if needed. Dizzy: rise slowly, drink, salt. Bed low, soft floor. Card. Nephew: rest.",
     "options": [
      {
       "t": "Donepezil or rivastigmine, after an ECG",
       "ok": true,
       "why": "They often clear thinking and images here.",
       "ref": "Lewy body dementia chapter, glance, manage and scenarios"
      },
      {
       "t": "A card: 'Lewy body. No haloperidol, no metoclopramide'",
       "ok": true,
       "why": "The next emergency room does not know him.",
       "ref": "Lewy body dementia chapter, Bhutan note and populations"
      },
      {
       "t": "Rise slowly, a low bed with soft floor beside it, and rest for the nephew",
       "ok": true,
       "why": "So neither of them breaks.",
       "ref": "Lewy body dementia chapter, manage; details STANDARD"
      },
      {
       "t": "Much levodopa, until he walks quickly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The images would become frightening."
      },
      {
       "t": "Oxybutynin again for the bladder",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It makes thinking worse, and blocks the bladder."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sees things clearly, good and bad days, small steps, hits out in dreams: Lewy body.</b></li><li>NEVER haloperidol or metoclopramide.</li><li>Restless? Look for pain, bladder, infection.</li><li>Light, calm, familiar people. Donepezil often helps.</li></ul>"
  });

  add({
   "id": "the-more-he-drinks-the-drier-36m",
   "chapter": "short-bowel-syndrome",
   "chapterTitle": "Short bowel syndrome and intestinal failure",
   "title": "The more he drinks, the drier he gets",
   "teaser": "A 36-year-old man lost most of his bowel. Three litres a day run from his stoma. 'Drink lots of water!' everyone tells him. He drinks four litres and becomes drier and drier. The advice itself is the poison.",
   "specialty": "Surgery / Nutrition",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Water Makes It Worse",
   "diagnosis": "Short bowel with a high-output stoma",
   "patient": "Man, 36 years, 46 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "88/56 standing",
    "Pulse": "122",
    "Temp": "36.6 °C",
    "Urine": "300 mL a day"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His kidneys are failing for want of salt, and his heart is short of magnesium."
   },
   "objectives": [
    {
     "t": "Understand why water harms",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Slow the flow, step by step",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan nutrition and the way back",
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
   "intro": "<p>Two months ago <b>a twisted bowel was removed, only 90 cm are left, ending in a stoma</b>. He <b>has cramps in his calves</b> and <b>is always thirsty</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Operation note: how much bowel left, colon left?; stoma litres a day; what he drinks; food; tablets; urine; cramps, tingling; weight; fever; how he manages at home",
       "a": "<b>90 cm small bowel, colon still inside but not connected; 3.2 L from the stoma; 4 L of water and tea; weight before 61 kg; loperamide one tablet a day.</b>",
       "k": "key",
       "min": 1,
       "why": "Under 200 cm is called short, ending in a stoma is the hardest form.",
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
       "t": "Tongue, skin, pressure lying and standing, weight, stoma and skin round it, calves, reflexes, belly",
       "a": "<b>Dry; falls to 88 standing; stoma pink, skin sore; muscles twitch.</b>",
       "k": "key",
       "min": 1,
       "why": "Twitching: magnesium and calcium are low.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium in the URINE",
       "tier": 1,
       "tat": 10,
       "a": "<b>6 mmol/L.</b>",
       "k": "key",
       "why": "Under 20: the body lacks salt, whatever the blood sodium is.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, MAGNESIUM, sodium",
       "tier": 1,
       "tat": 15,
       "a": "<b>Creatinine 2.4; potassium 2.8; magnesium 0.32 mmol/L; sodium 131.</b>",
       "k": "key",
       "why": "Potassium will not rise as long as magnesium is missing.",
       "sec": "invest"
      },
      {
       "t": "B12, vitamins, iron, zinc",
       "tier": 2,
       "tat": 15,
       "a": "<b>B12 low.</b>",
       "k": "key",
       "why": "B12 is taken up only in the last part of the small bowel, and that is gone.",
       "sec": "invest"
      },
      {
       "t": "Stool C. difficile, blood count, CT if fever",
       "tier": 2,
       "tat": 15,
       "a": "<b>Negative; no pocket of pus.</b>",
       "k": "key",
       "why": "Infection or a half-block can also raise the output.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Water",
     "q": "Why does he get drier, the more water he drinks?",
     "sec": "glance",
     "teach": "In the upper bowel salt is DRAWN OUT into plain water: he loses more than he drank. Limit to under 1 L of water/tea/juice a day.",
     "options": [
      {
       "t": "Plain water pulls salt out of his bowel wall, and the salt pulls more water with it",
       "ok": true,
       "why": "He pours out more than he has drunk.",
       "ref": "Short bowel chapter, glance, manage and pearls; mechanism STANDARD"
      },
      {
       "t": "He drinks too little still",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With four litres it becomes worse each day."
      },
      {
       "t": "His kidneys waste the water",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He passes only 300 mL of urine."
      },
      {
       "t": "He is lying about the amount",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The stoma bag has been measured."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What to drink",
     "q": "What should he drink instead?",
     "sec": "manage",
     "teach": "Salt-glucose solution with at least 90 mmol/L sodium: WHO-ORS has 75: + ⅓–½ tsp salt per litre; or 1 L water + 20 g glucose + 3.5 g salt + 2.5 g bicarbonate. 1–1.5 L in sips. Today first saline IV 2–4 L by urine + magnesium.",
     "options": [
      {
       "t": "Salty rehydration solution with at least 90 mmol/L sodium, in sips, and all other drinks below one litre",
       "ok": true,
       "why": "Salt and glucose together open the door for water.",
       "ref": "Short bowel chapter, glance, Bhutan note and manage; recipe STANDARD"
      },
      {
       "t": "Cola and fruit juice",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Sugar without salt pulls in even more."
      },
      {
       "t": "Nothing at all, for good",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would dry out within days."
      },
      {
       "t": "Sweet tea, five litres",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is the same mistake with sugar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Slow it",
     "q": "Which tablets slow the flow?",
     "sec": "drugs",
     "teach": "Loperamide 4 mg 30–60 min BEFORE each meal and at night, may rise to 8–16 mg × 4 with ECG checks; omeprazole 40 mg × 2; codeine 30–60 mg. Then octreotide. Not metoclopramide.",
     "options": [
      {
       "t": "Loperamide 4 mg before each meal and at night, raised by effect, plus omeprazole",
       "ok": true,
       "why": "After losing bowel the stomach makes far too much acid juice.",
       "ref": "Short bowel chapter, glance, manage and pearls; doses STANDARD"
      },
      {
       "t": "Loperamide once a day after eating",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It arrives too late, and too little."
      },
      {
       "t": "Metoclopramide",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It pushes everything through even faster."
      },
      {
       "t": "A laxative, to clean it",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would empty him completely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Potassium",
     "q": "Potassium stays at 2.8, in spite of all the potassium. What is missing?",
     "sec": "pearls",
     "teach": "Magnesium 0.32: replace first: magnesium sulfate 4–5 g (16–20 mmol) in 1 L saline over several hours, ECG. Salt loss too: aldosterone throws potassium out.",
     "options": [
      {
       "t": "Magnesium by drip, and enough salt. Then potassium will stay",
       "ok": true,
       "why": "Without magnesium the kidney lets potassium run away.",
       "ref": "Short bowel chapter, manage and pearls; dose STANDARD"
      },
      {
       "t": "Potassium pushed into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Pushed in quickly it could stop his heart."
      },
      {
       "t": "A magnesium tablet in a high dose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would only make the stoma run more."
      },
      {
       "t": "Ten bananas a day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They cannot hold what the kidney throws away."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The way back",
     "multi": true,
     "q": "How does his life go on? Select all.",
     "sec": "manage",
     "teach": "Small meals, salty, much energy, 6 a day. B12 1 mg IM every 3 months. Weight, urine sodium over 20 = enough. Colon is there: reconnect after 3–6 months: saves water. Fever + feeding line = blood infection.",
     "options": [
      {
       "t": "Plan to reconnect the colon",
       "ok": true,
       "why": "It takes up water and energy, and may free him of drips.",
       "ref": "Short bowel chapter, manage; timing STANDARD"
      },
      {
       "t": "Six small, salty, energy-rich meals, and B12 by injection",
       "ok": true,
       "why": "The rest of the bowel learns to do more over one to two years.",
       "ref": "Short bowel chapter, manage and drugs; adaptation STANDARD"
      },
      {
       "t": "He measures bag, weight and urine himself, and knows when to come",
       "ok": true,
       "why": "He becomes the best expert on his bowel.",
       "ref": "Short bowel chapter, invest; STANDARD"
      },
      {
       "t": "Low-salt diet for his pressure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Salt is exactly what his body lacks."
      },
      {
       "t": "Vitamin tablets in place of B12 injections",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The place where it is taken up is gone."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Much stoma output: plain water makes it worse.</b></li><li>Salty rehydration solution, other drinks under one litre.</li><li>Loperamide before meals, omeprazole. Magnesium before potassium.</li><li>Reconnect the colon when it is possible.</li></ul>"
  });

  add({
   "id": "stones-ulcers-and-a-brother-29m",
   "chapter": "multiple-endocrine-neoplasia",
   "chapterTitle": "Multiple endocrine neoplasia (MEN1, MEN2)",
   "title": "Stones, ulcers, and a brother",
   "teaser": "A 29-year-old man has had his third stomach ulcer, without Helicobacter, without painkillers. Two kidney stones as well. Three doctors have treated three illnesses. It is one, and his brother has it too.",
   "specialty": "Endocrinology / Surgery",
   "hue": 66,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three Doctors, One Illness",
   "diagnosis": "MEN1: parathyroid, pancreas and pituitary tumours",
   "patient": "Man, 29 years, 57 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "118/74",
    "Pulse": "92",
    "Calcium": "11.9 mg/dL",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "An ulcer can break through at any time. And who treats only one place overlooks two."
   },
   "objectives": [
    {
     "t": "Put the pieces together",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look in the three places",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat in the right order, for him and the family",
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
   "intro": "<p>He has <b>stomach pain and watery diarrhoea for a year</b>. Lately <b>his sex drive is gone, and he bumps into door frames</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ulcers: how many, tablets, Helicobacter; diarrhoea better with omeprazole?; stones; fasting: sweating, confused; headache, sight, sex drive, milk from breasts; tumours in the family; spells of high pressure, neck lump",
       "a": "<b>Three ulcers in two years, Helicobacter negative, no NSAID; diarrhoea stops with omeprazole; brother: kidney stones at 26; father died of 'a pancreas illness' at 48.</b>",
       "k": "key",
       "min": 1,
       "why": "Diarrhoea that stops with omeprazole: far too much acid.",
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
       "t": "Belly, neck, outer field of sight on both sides, skin lumps on the face, pressure, testicles, breasts",
       "a": "<b>Belly sore above; outer fields of sight missing on both sides; three small firm bumps on the nose; pressure normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Outer fields gone on both sides: something presses where the optic nerves cross.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium and PTH TOGETHER",
       "tier": 1,
       "tat": 15,
       "a": "<b>Calcium 11.9 mg/dL, PTH 142 (15–65).</b>",
       "k": "key",
       "why": "PTH should be low with high calcium. The glands themselves are ill.",
       "sec": "invest"
      },
      {
       "t": "Fasting gastrin (omeprazole paused only under supervision), stomach acid",
       "tier": 1,
       "tat": 20,
       "a": "<b>Gastrin 14 times normal, stomach very sour.</b>",
       "k": "key",
       "why": "Never pause omeprazole on his own: the ulcer can break through.",
       "sec": "invest"
      },
      {
       "t": "Prolactin, IGF-1, cortisol, thyroid, testosterone",
       "tier": 1,
       "tat": 15,
       "a": "<b>Prolactin 3,900 mIU/L, testosterone low.</b>",
       "k": "key",
       "why": "It explains the lost sex drive.",
       "sec": "invest"
      },
      {
       "t": "MRI of pituitary and pancreas",
       "tier": 1,
       "tat": 40,
       "a": "<b>14 mm tumour at the optic crossing; two small knots at the duodenum and pancreas.</b>",
       "k": "key",
       "why": "With this the third P is found.",
       "sec": "invest"
      },
      {
       "t": "MEN1 gene (sent abroad)",
       "tier": 2,
       "tat": 15,
       "a": "<b>Changed.</b>",
       "k": "key",
       "why": "Now his relatives can be tested with one tube.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One illness",
     "q": "Ulcers, stones, lost sex drive, at 29, with a brother who has stones. What do you think of?",
     "sec": "presentation",
     "teach": "3 P: Parathyroid (calcium, stones), Pancreas/duodenum (gastrin: ulcers; insulin: lows), Pituitary (prolactin). High calcium under 40: always think of MEN1.",
     "options": [
      {
       "t": "MEN1: tumours of parathyroid, pancreas and pituitary, handed down in the family",
       "ok": true,
       "why": "The three P in one man, and in his brother.",
       "ref": "MEN chapter, glance and presentation"
      },
      {
       "t": "Bad luck, three times",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 29, three rare things are seldom chance."
      },
      {
       "t": "Spicy food",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Chilli makes neither stones nor prolactin."
      },
      {
       "t": "Stress",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Stress does not lift gastrin 14 times."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The acid",
     "q": "What protects his life today?",
     "sec": "manage",
     "teach": "High-dose omeprazole/pantoprazole: 40–80 mg twice a day, never stop suddenly. Camera of the stomach. Black stool, belly rigid = emergency.",
     "options": [
      {
       "t": "Omeprazole in a high dose, without a gap",
       "ok": true,
       "why": "The gastrin tumour whips up the acid day and night.",
       "ref": "MEN chapter, manage and drugs; dose STANDARD"
      },
      {
       "t": "Antacid when it hurts",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is like a cup of water on a house fire."
      },
      {
       "t": "Pause omeprazole for four weeks at home for an exact test",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The ulcer could break through."
      },
      {
       "t": "Helicobacter treatment again",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He has none, it was negative."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The glands",
     "q": "The surgeon wants to remove 'the one big gland'. What do you say?",
     "sec": "pearls",
     "teach": "MEN1: ALL four glands are ill. Remove 3–3½ + thymus. One only = back again. High calcium also drives gastrin: this operation comes EARLY. After it: calcium low: check.",
     "options": [
      {
       "t": "In MEN1 all glands are ill: three and a half and the thymus must go, by an experienced surgeon",
       "ok": true,
       "why": "With just one the calcium would soon rise again.",
       "ref": "MEN chapter, manage and pearls"
      },
      {
       "t": "Agreed, one is enough",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That holds for people without this gene."
      },
      {
       "t": "No operation: he should drink less milk",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The glands are the cause, not milk."
      },
      {
       "t": "All four out, and nothing in return",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would have cramps for life for want of calcium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pituitary",
     "q": "14 mm, prolactin 3,900, fields of sight missing. Must he have brain surgery?",
     "sec": "drugs",
     "teach": "Prolactin tumour: cabergoline 0.25–0.5 mg twice a WEEK: shrinks in weeks. Fields + prolactin checked. Surgery only if it does not work. Sudden headache + sight gone = bleeding.",
     "options": [
      {
       "t": "First cabergoline twice a week, with checks of sight and prolactin",
       "ok": true,
       "why": "It is one of the few tumours that melt with a tablet.",
       "ref": "MEN chapter, drugs; dose and plan STANDARD"
      },
      {
       "t": "Operation tomorrow",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Most prolactin tumours need no operation."
      },
      {
       "t": "Testosterone injections, and nothing else",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The tumour would go on pressing on the sight."
      },
      {
       "t": "Haloperidol for the stress",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It drives prolactin even higher."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "multi": true,
     "q": "What comes in the next years, for him and for his family? Select all.",
     "sec": "manage",
     "teach": "Yearly calcium, PTH, prolactin, gastrin, glucose; MRI every 1–3 years. Brother + children: gene test, 1 in 2, from about 5–10 years. MEN2 is another: RET gene, medullary thyroid cancer + phaeo: metanephrines BEFORE any operation.",
     "options": [
      {
       "t": "Test his brother now, and later his children",
       "ok": true,
       "why": "Each has a chance of one in two.",
       "ref": "MEN chapter, manage and pearls"
      },
      {
       "t": "Blood tests every year, and pictures at intervals, for life",
       "ok": true,
       "why": "New tumours appear in the same places.",
       "ref": "MEN chapter, manage; intervals STANDARD"
      },
      {
       "t": "Know the sister illness: with medullary thyroid cancer first exclude a tumour of the adrenal gland",
       "ok": true,
       "why": "Otherwise the anaesthetic can kill.",
       "ref": "MEN chapter, manage, scenarios and pearls"
      },
      {
       "t": "No more checks after the operation",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His father died because nobody looked further."
      },
      {
       "t": "Remove his thyroid, to be safe",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That belongs to MEN2, not to him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young, high calcium, stones, ulcers without a reason: think of MEN1, the three P.</b></li><li>High-dose omeprazole, never stopped suddenly.</li><li>All parathyroid glands are ill, not one.</li><li>Test brothers, sisters, children. Check for life.</li></ul>"
  });
})();
