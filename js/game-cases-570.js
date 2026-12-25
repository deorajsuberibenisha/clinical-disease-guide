/* Clinical Quest cases, set 570 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-old-goitre-that-woke-up-72f",
   "chapter": "anaplastic-thyroid-cancer",
   "chapterTitle": "Anaplastic thyroid cancer (ATC)",
   "title": "The old goitre that woke up",
   "teaser": "She's had it for forty years, it belongs to her like her necklace. Since the harvest it's been growing: every week another centimetre, hard as stone. Now she sleeps sitting up, and with each breath you hear a sound like a saw. The surgeon has an operation slot in three weeks.",
   "specialty": "Neck and airway",
   "hue": 10,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counts in Days",
   "diagnosis": "Anaplastic thyroid cancer threatening the airway",
   "patient": "Woman, 72 years, 49 kg",
   "setting": "Ear, nose and throat ward, JDWNRH",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "104",
    "BP": "146/84",
    "SpO2": "94%",
    "RR": "26"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Most thyroid cancers are the kindest of all cancers. This one is the other. It counts in days, not months. Two things have to happen today, at the same time: secure the air, and take a proper sample. Because there's a twin that looks the same and can be healed."
   },
   "objectives": [
    {
     "t": "Recognise the fast neck lump as an emergency",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Plan the airway before it closes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look for the two treatable possibilities, and speak honestly",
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
   "intro": "<p><b>Neck lump doubled in five weeks, voice gone for two weeks, can only swallow soup.</b> <b>Noise on breathing in, worse lying down.</b> Goitre for forty years.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How long, how FAST (weeks!)?; noise on breathing, lying, at night; voice, swallowing, choking, ear pain; weight; bleeding; earlier thyroid, radiation; blood thinners; night sweats, fever (lymphoma); other lumps, cough, bones; what is IMPORTANT to her, who should be there?",
       "a": "<b>Five weeks; sleeps sitting for four nights; 6 kg; no fever; no thinners; 'I want to be able to breathe and I want to be at home at Losar.'</b>",
       "k": "key",
       "min": 1,
       "why": "Her two sentences are the treatment goal. Write them on the first page.",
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
       "t": "Noise: IN = above the chest; oxygen, muscles working?; can she lie down (don't try long!); lump: hard, fixed, skin red?; windpipe pushed aside; nodes; VOICE cords by camera, sitting; arms up for 1 minute: face blue (big vein squeezed)?; mouth opening",
       "a": "<b>12 cm, hard as stone, fixed, windpipe to the left; nodes on both sides; left vocal cord still; arms up: face turns dark after 30 seconds.</b>",
       "k": "key",
       "min": 1,
       "why": "A vocal cord that stands still means: the nerve is being eaten. It isn't a harmless goitre.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Core needle sample with ultrasound (thick needle, several cores)",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Large wild cells, no thyroid pattern left; not a lymphoma.</b>",
       "k": "key",
       "why": "A thin needle often says only 'dead cells'. The thick one decides between two worlds.",
       "sec": "invest"
      },
      {
       "t": "Gene test BRAF V600E from the same sample",
       "tier": 3,
       "tat": 4320,
       "a": "<b>PRESENT.</b>",
       "k": "key",
       "why": "In about 4 of 10. For it there are two tablets which can shrink it within days.",
       "sec": "invest"
      },
      {
       "t": "CT neck to pelvis, sitting up as far as possible",
       "tier": 2,
       "tat": 60,
       "a": "<b>Windpipe narrowed to 6 mm over 4 cm; big neck vein closed; small lumps in both lungs.</b>",
       "k": "key",
       "why": "At 6 mm breathing at rest becomes work. From 4–5 mm it closes.",
       "sec": "invest"
      },
      {
       "t": "TSH, calcium, blood count, kidney",
       "tier": 1,
       "tat": 60,
       "a": "<b>0.9; 9.4; white cells 15,200; normal.</b>",
       "k": "key",
       "why": "High white cells are common in this tumour and don't mean infection.",
       "sec": "invest"
      },
      {
       "t": "Thin needle, done in September",
       "tier": 1,
       "tat": 2880,
       "a": "<b>'Bloody, no verdict.'</b>",
       "k": "key",
       "why": "No verdict isn't a good verdict.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three weeks?",
     "q": "Doubled in five weeks, voice gone, noise when breathing in. The appointment is in three weeks. What do you do?",
     "sec": "overview",
     "teach": "NECK lump that doubles in WEEKS + > 60 = ANAPLASTIC cancer or LYMPHOMA until proven otherwise: SAME day: airway, core sample, CT. OTHERS: BLEED into a cyst (hours, painful, then stops); painful inflammation after a cold (tender, fever). SLOW, soft, moves on swallowing: weeks are fine. VOICE gone + lump = always cancer.",
     "options": [
      {
       "t": "Admit today: airway team, core sample and CT within 24 hours",
       "ok": true,
       "why": "In three weeks this windpipe would be shut.",
       "ref": "Anaplastic thyroid chapter, glance, pearls (waiting weeks for results)"
      },
      {
       "t": "Keep the appointment, she's had it for forty years",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The goitre has been there for forty years. The cancer for five weeks."
      },
      {
       "t": "Levothyroxine so that it shrinks",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It hasn't helped goitres, and never cancer."
      },
      {
       "t": "Radio-iodine",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "These cells no longer take up iodine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The airway",
     "q": "94%, noise at rest, windpipe 6 mm. How is the airway secured?",
     "sec": "scenarios",
     "teach": "SITTING! OXYGEN (high flow), DEXAMETHASONE 8–16 mg i.v., adrenaline mist 5 mg buys time. NO sedation, NO lying flat. PLAN with the best anaesthetist + ENT in THEATRE: AWAKE through a camera with a thin tube. EMERGENCY cut through the tumour in the ward: bleeds, misses. STENT in the windpipe. AND: does she WANT it? Ask now.",
     "options": [
      {
       "t": "Sitting, oxygen, dexamethasone 8 mg, then awake with a camera in theatre, if she wants it",
       "ok": true,
       "why": "The calmest route is the safest.",
       "ref": "Anaplastic thyroid chapter, scenarios (stridor at rest: awake intubation/stent), drugs (dexamethasone)"
      },
      {
       "t": "Put her to sleep with propofol and then look",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "When the muscles relax, the last gap closes."
      },
      {
       "t": "Tracheostomy at the bedside now",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Through a stone-hard tumour full of vessels: she'd bleed to death."
      },
      {
       "t": "Diazepam against the fear",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The fear is the air hunger. Diazepam takes the last breath."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The twin",
     "q": "Why is the thick needle so important, when 'it's surely cancer anyway'?",
     "sec": "ddx",
     "teach": "TWIN = thyroid LYMPHOMA: also fast, also old women, often HASHIMOTO before: melts with chemo/cortisone, most are HEALED. SAMPLE before much cortisone if the air allows. GENE BRAF: ~40%: DABRAFENIB 150 mg × 2 + TRAMETINIB 2 mg × 1: shrinks in more than half, some can then be operated. THIN needle isn't enough.",
     "options": [
      {
       "t": "Because a lymphoma looks the same and can be healed, and because a gene decides about the tablets",
       "ok": true,
       "why": "Two doors that only this sample opens.",
       "ref": "Anaplastic thyroid chapter, populations (lymphoma mimic: very treatable), pearls (FNA only), qbank (BRAF)"
      },
      {
       "t": "For the statistics",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It changes her treatment tomorrow."
      },
      {
       "t": "It isn't, it only costs time",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It costs a day and can give years."
      },
      {
       "t": "To cut the tumour down a little",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A needle takes away a few cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The conversation",
     "q": "Gene present, lumps in the lungs. She asks, 'How long?' What do you say?",
     "sec": "manage",
     "teach": "BEFORE: who should be there, how much does she want to know? WITHOUT treatment: median 3–5 MONTHS. WITH tablets (gene): about half live a year and more; not a cure as a rule. BEGIN within days. OPERATION only if everything can go. PALLIATIVE team from DAY 1, not at the end. PLAN: what if the air gets short: morphine, midazolam ready.",
     "options": [
      {
       "t": "'It's a serious cancer. Healing is unlikely. There are tablets that can shrink it quickly and give you time. And we'll make sure you never suffocate'",
       "ok": true,
       "why": "Truth, hope and a promise that can be kept.",
       "ref": "Anaplastic thyroid chapter, manage (mutation-directed, palliative focus), scenarios (BRAF-mutant IVC)"
      },
      {
       "t": "'Nobody can know, don't worry'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She asked because she wants to plan Losar."
      },
      {
       "t": "Tell the sons outside the door",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It's her neck, her breath and her question."
      },
      {
       "t": "'We'll beat it'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A promise that may break within weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At home at Losar",
     "multi": true,
     "q": "The lump has halved after three weeks of tablets. She's going home. What does she take along? Select all that apply.",
     "sec": "followup",
     "teach": "FEVER from the tablets is common: pause, paracetamol, restart; heart (ultrasound), pressure, skin, EYES. EMERGENCY BOX: MORPHINE 2.5–5 mg + MIDAZOLAM 2.5–5 mg under the skin, dark towels (bleeding), telephone number, ONE page: what she wants. FOOD soft, dietician. FAMILY practised. VISIT weekly. CT after 8 weeks.",
     "options": [
      {
       "t": "A box with morphine and midazolam, and a family that has practised using it",
       "ok": true,
       "why": "Whoever knows what to do is less afraid.",
       "ref": "Anaplastic thyroid chapter, scenarios (palliative care; airway plan); doses STANDARD (palliative care)"
      },
      {
       "t": "One page in her own words: what she wants and what she doesn't",
       "ok": true,
       "why": "So that nobody has to guess at night.",
       "ref": "Anaplastic thyroid chapter, manage (early palliative care)"
      },
      {
       "t": "'If you have fever from the tablets, call, we'll pause for a day or two'",
       "ok": true,
       "why": "The most common reason for wrongly giving them up.",
       "ref": "Dabrafenib + trametinib safety STANDARD (label); chapter, followup"
      },
      {
       "t": "The promise that it will never come back",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "In most it wakes up again. She's allowed to know."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Counts in days.</b></li><li>A neck lump that doubles in weeks: admit the same day.</li><li>Sitting, oxygen, dexamethasone, awake with a camera. No sedative, no cut through the tumour on the ward.</li><li>Thick needle: a lymphoma can be healed, and a BRAF gene opens the way to tablets.</li><li>Speak honestly early, and have a plan against suffocation in the house.</li></ul>"
  });

  add({
   "id": "the-fever-that-comes-back-every-season-19f",
   "chapter": "caroli-disease",
   "chapterTitle": "Caroli disease and Caroli syndrome",
   "title": "The fever that comes back every season",
   "teaser": "Spring, monsoon, autumn: three times a year she shivers, turns yellow, gets antibiotics, and is healthy again. Gallbladder removed at 16, 'now it'll be over'. It wasn't. On the ultrasound it says each time 'ducts somewhat wide'. Nobody asks why.",
   "specialty": "Liver",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Doesn't Accept 'Again'",
   "diagnosis": "Caroli disease (sac-like bile ducts in the left half of the liver)",
   "patient": "Woman, 19 years, 46 kg",
   "setting": "Surgical ward, JDWNRH",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "116",
    "BP": "102/60",
    "SpO2": "96%",
    "RR": "22"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Bile has to flow like a stream. Some people are born with ponds in their liver. In ponds the water stands, stones form, germs live. One can empty the pond again and again. Or one day ask whether the ponds are only on one side."
   },
   "objectives": [
    {
     "t": "Treat bile duct infection within the first hours",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask why it keeps coming back in the young",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know which half of the liver, and look at the kidneys",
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
   "intro": "<p><b>Shivering, pain under the right ribs, yellow eyes since yesterday.</b> <b>Eighth time in three years.</b> Gallbladder removed three years ago.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How often, each time the same?; SHIVERING, dark urine, pale stool; confused, weak (sepsis); operation, stones; weight; blood vomited (varices); KIDNEYS: high pressure, cysts, siblings who died as babies; worms, raw fish; gut inflammation with bloody diarrhoea (PSC); alcohol; pregnant?",
       "a": "<b>Always the same; a brother died shortly after birth 'because of the kidneys'; never vomited blood; no diarrhoea; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "The dead brother with ill kidneys belongs to the same gene.",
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
       "t": "Clear?, pressure, refill; yellow; right upper belly; liver: hard?, SPLEEN; spider veins; both flanks: lumps (kidney cysts); scars; urine colour",
       "a": "<b>Clear; refill 3 seconds; yellow; tender under the ribs on the right and in the middle; spleen not felt; flanks free.</b>",
       "k": "key",
       "min": 1,
       "why": "No large spleen: probably no scarred liver alongside. Good news for later.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, bilirubin, ALP, clotting, creatinine",
       "tier": 1,
       "tat": 60,
       "a": "<b>White cells 18,900; bilirubin 5.2; ALP 480; INR 1.3; 0.8.</b>",
       "k": "key",
       "why": "Fever + yellow + pain: infection in the bile ducts. A real emergency.",
       "sec": "invest"
      },
      {
       "t": "Two blood cultures before the antibiotic",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Escherichia coli, sensitive to ceftriaxone.</b>",
       "k": "key",
       "why": "After eight courses you have to KNOW what helps.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of liver AND kidneys",
       "tier": 1,
       "tat": 20,
       "a": "<b>Left liver: many round sacs with stones; right normal; a few small cysts in both kidneys.</b>",
       "k": "key",
       "why": "The kidneys belong to it. They are forgotten in every report.",
       "sec": "invest"
      },
      {
       "t": "MRI of the bile ducts",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Sacs connected with the ducts, only in the left half of the liver; main duct normal.</b>",
       "k": "key",
       "why": "Connected with the duct: Caroli. Not connected: simple cysts. ONLY left: that can be healed.",
       "sec": "invest"
      },
      {
       "t": "CT",
       "tier": 2,
       "tat": 60,
       "a": "<b>A bright dot in the middle of each sac.</b>",
       "k": "key",
       "why": "That's the small vessel the sac has grown around. Almost proof.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "39.4 °C, yellow, 102/60. What does she need in the next hours?",
     "sec": "manage",
     "teach": "BILE duct infection: CULTURES, ANTIBIOTIC within 1 h (shock) to 4 h: CEFTRIAXONE 2 g + METRONIDAZOLE 500 mg × 3. FLUID: 46 × 20 = about 900 ml. PAIN. EMPTY the duct (camera ERCP or needle through the liver): confused/shock/no better: AT ONCE; middling: 24–48 h. ANTIBIOTIC alone doesn't drain pus. CREATININE, clotting (vitamin K).",
     "options": [
      {
       "t": "Cultures, ceftriaxone 2 g and metronidazole 500 mg, fluid, and check in 24 hours whether the duct must be drained",
       "ok": true,
       "why": "First stop the fire, then ask who lights it.",
       "ref": "Caroli chapter, manage (antibiotics, drainage), drugs; Tokyo guideline STANDARD"
      },
      {
       "t": "Ibuprofen and wait, she knows it",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "An infected bile duct can kill within hours."
      },
      {
       "t": "Take out the gallbladder",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's been out for three years."
      },
      {
       "t": "Ciprofloxacin tablets and home, as always",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "As always: that's exactly the problem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why again?",
     "q": "Eight times in three years, 19 years old, gallbladder out. What do you order now?",
     "sec": "presentation",
     "teach": "≥ 2 bile duct infections or liver stones in the YOUNG: MRI of the ducts ALWAYS. CAROLI: sacs, connected, born with it. PSC: beads + gut inflammation. WORMS/liver flukes, pus stones (East Asia). SCAR after the gallbladder operation. CYST of the main duct. IgG4. TUMOUR. ULTRASOUND 'somewhat wide' isn't a diagnosis.",
     "options": [
      {
       "t": "MRI of the bile ducts: something in there isn't draining",
       "ok": true,
       "why": "Eight times the same isn't coincidence. It's anatomy.",
       "ref": "Caroli chapter, glance (recurrent cholangitis in a young patient), bt note (MRCP), flows"
      },
      {
       "t": "A stronger antibiotic for the ninth time",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Then there'll be a tenth."
      },
      {
       "t": "Nothing, some people are prone to it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Nobody is 'prone' to pus in the liver."
      },
      {
       "t": "Worm treatment and that's it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Worth considering, but it needs a picture."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which half?",
     "q": "Sacs and stones only in the left half of the liver, the right is healthy. What does that mean for her?",
     "sec": "scenarios",
     "teach": "ONE side: remove that HALF: HEALED, and the cancer risk goes too. The liver grows back in weeks. BOTH sides: antibiotics in turns, wash out stones, ursodeoxycholic acid; often infected/liver failing: TRANSPLANT. SCARRED liver + big spleen (Caroli SYNDROME): varices; bleeding. ERCP again and again = new germs.",
     "options": [
      {
       "t": "The left half can be removed. Then she's healed, and the cancer risk is gone too",
       "ok": true,
       "why": "This sentence is worth more than eight courses of antibiotics.",
       "ref": "Caroli chapter, scenarios (left lobe: left hepatectomy), subtitle (localised disease: resection curative)"
      },
      {
       "t": "She needs a new liver",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The right half is healthy and is enough."
      },
      {
       "t": "Flush the stones out once a year",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The ponds remain, and every rinse brings germs."
      },
      {
       "t": "Nothing can be done, it's inborn",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Inborn doesn't mean incurable."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until the operation",
     "multi": true,
     "q": "The operation abroad is in four months. What do you organise? Select all that apply.",
     "sec": "followup",
     "teach": "LETTER in her bag: diagnosis, last germ, what helped, 'FEVER + shivering = hospital within hours'. OFTEN infected: antibiotic daily in turns, if it's necessary. URSODEOXYCHOLIC ACID 10–15 mg/kg = 46 × 10 = 460 → 250 mg × 2. VACCINES: hepatitis A + B. KIDNEY: creatinine, pressure, urine. CA 19-9, LIVER picture. PREGNANCY: talk first.",
     "options": [
      {
       "t": "A letter in her bag: 'Caroli disease: with fever and shivering antibiotics at once'",
       "ok": true,
       "why": "So that the ninth night doctor doesn't start from zero.",
       "ref": "Caroli chapter, manage; emergency letter STANDARD"
      },
      {
       "t": "Pressure, creatinine and urine, because kidney cysts belong to it",
       "ok": true,
       "why": "The same gene, another organ.",
       "ref": "Caroli chapter, pearls (missing renal disease: kidney US), subtitle (PKHD1)"
      },
      {
       "t": "Vaccinate against hepatitis A and B",
       "ok": true,
       "why": "A liver that has to give half away needs protection.",
       "ref": "Liver care STANDARD (AASLD); Caroli chapter, followup"
      },
      {
       "t": "Ibuprofen for the pain in between",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Bad for exactly these kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sister",
     "q": "Two years after the operation: no fever since. Her sister, 14, healthy, asks whether she has it too. What do you say?",
     "sec": "complications",
     "teach": "INHERITED recessively with the KIDNEY gene (PKHD1): each sibling 25%. ULTRASOUND of liver + kidneys + spleen once, pressure, creatinine: cheap and enough. SHE herself: liver values, picture yearly; cancer risk ~7% as long as sacs are there. OWN children: carriers, ill only if the partner carries it too.",
     "options": [
      {
       "t": "'The chance is about one in four. An ultrasound of liver and kidneys tells us, and it doesn't hurt'",
       "ok": true,
       "why": "A cheap answer to a big fear.",
       "ref": "Caroli chapter, subtitle (ARPKD, PKHD1), pearls, followup; recessive risk STANDARD"
      },
      {
       "t": "'You're healthy, so no'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The older one was healthy at 14 too."
      },
      {
       "t": "'Then we'll take out half your liver as well'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "First look. Perhaps there's nothing there."
      },
      {
       "t": "'It's contagious, sleep in another room'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Genes don't jump from bed to bed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Doesn't accept 'again'.</b></li><li>Fever, yellow, pain: cultures, ceftriaxone with metronidazole, and drain if it doesn't improve.</li><li>A young person with a second bile duct infection: MRI of the ducts.</li><li>Sacs in only one half of the liver: removing it heals and prevents cancer.</li><li>Always look at the kidneys, and scan the siblings.</li></ul>"
  });

  add({
   "id": "the-strip-says-no-protein-68m",
   "chapter": "myeloma-cast-nephropathy",
   "chapterTitle": "Myeloma cast nephropathy (myeloma kidney)",
   "title": "The strip says no protein",
   "teaser": "Creatinine 5.1 and nobody knows why. The urine strip is clean: no protein, no blood. 'So it isn't the kidney itself,' says the intern, 'he's just dry.' But the laboratory, asked to measure protein properly, finds four grams. One of the two is lying.",
   "specialty": "Kidney and blood",
   "hue": 286,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Trusts Neither Strip Nor Haste",
   "diagnosis": "Kidney failure from myeloma light chains (cast nephropathy)",
   "patient": "Man, 68 years, 62 kg",
   "setting": "Medical ward, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "92",
    "BP": "108/66",
    "SpO2": "96%",
    "RR": "20"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "The strip smells only one kind of protein: albumin. Myeloma makes another: light chains. They're small, slip through the filter and stick together in the pipes like glue. The pipe is still rescuable. But only if the glue tap is turned off this week, not next month."
   },
   "objectives": [
    {
     "t": "Use the difference between strip and laboratory",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Begin the first treatment on suspicion",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove everything that makes the glue set",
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
   "intro": "<p><b>Weak, thirsty, constipated for three weeks, hardly any urine for two days.</b> <b>Back pain since summer, diclofenac every day for it.</b> Pale.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "BONE pain: since when, at night, turning over?; tired, breathless; THIRST, constipation, confused (calcium); urine: how much, foam; infections; weight; LEGS weak, numb, bladder (spinal cord!); MEDICINES: diclofenac, water tablets, enalapril, CONTRAST CT in the last weeks; vomiting, drinking; numb fingers, big tongue (amyloid)",
       "a": "<b>Pain when turning in bed; pneumonia twice this year; diclofenac 150 mg daily for five months; CT with contrast eight days ago because of the back; legs strong.</b>",
       "k": "key",
       "min": 1,
       "why": "Dry, calcium, diclofenac, contrast: four helpers for the glue.",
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
       "t": "Dry? (tongue, skin fold, pressure standing); pale; knock on spine and ribs; LEGS: strength, feeling, reflexes, anus; bladder; clear in the head?; lungs; swelling; tongue, bruises around the eyes; rash",
       "a": "<b>Dry, pale; twelfth back vertebra very painful when tapped; legs strong, reflexes normal; no swelling; a little slow in thinking.</b>",
       "k": "key",
       "min": 1,
       "why": "Strong legs: that can wait until tomorrow. Weak legs: MRI and cortisone tonight.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine, calcium, potassium, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>5.1 (1.0 in spring); 12.8; 5.3; Hb 7.9.</b>",
       "k": "key",
       "why": "Calcium, kidney, blood, bones: four letters, one illness.",
       "sec": "invest"
      },
      {
       "t": "Urine STRIP against protein measured in the LAB",
       "tier": 1,
       "tat": 120,
       "a": "<b>Strip: trace. Lab: 4.1 g per gram of creatinine.</b>",
       "k": "key",
       "why": "The gap IS the diagnosis: protein that isn't albumin: light chains.",
       "sec": "invest"
      },
      {
       "t": "Protein electrophoresis; light chains in blood",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Sharp peak; kappa 6,800 mg/L, lambda 12: ratio 567.</b>",
       "k": "key",
       "why": "Over 500 mg/L with kidney failure: cast kidney is likely. The biopsy can then often be left out.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm, short QT interval.</b>",
       "k": "key",
       "why": "High calcium shortens it. It warns you before the rhythm derails.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the kidneys; CT of the bones without contrast",
       "tier": 1,
       "tat": 60,
       "a": "<b>Two normal-sized kidneys, no blockage; many punched-out holes, twelfth vertebra collapsed.</b>",
       "k": "key",
       "why": "No blockage. And no more contrast!",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who's lying?",
     "q": "Strip: trace. Laboratory: 4.1 g. How does that fit together?",
     "sec": "pearls",
     "teach": "STRIP sees only ALBUMIN. LAB measures ALL proteins. GAP = LIGHT CHAINS (Bence Jones). THEREFORE in every > 50 with kidney failure + anaemia, bone pain, high calcium or 'dry' that doesn't recover: LIGHT CHAINS in blood + electrophoresis. LOW anion gap: another hint. FOAM without a strip result: the same.",
     "options": [
      {
       "t": "The strip sees only albumin. The rest are light chains: think of myeloma",
       "ok": true,
       "why": "The gap between the two tests is the diagnosis.",
       "ref": "Cast nephropathy chapter, subtitle (dipstick negative, high urine protein), qbank (dipstick detects light chains? No)"
      },
      {
       "t": "The laboratory was wrong, repeat it next week",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In a week the kidney is lost."
      },
      {
       "t": "The strip was too old",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Good thought, but the anaemia, the calcium and the back are still there."
      },
      {
       "t": "It's a normal finding in the dry",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Dryness doesn't make four grams."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "Light chains will take three days, calcium 12.8, urine 200 ml a day. What do you begin tonight? Select all that apply.",
     "sec": "manage",
     "teach": "STOP: diclofenac, enalapril, water tablets, contrast, gentamicin. SALINE: 200 ml/h, goal 3 LITRES of urine a day; listen to the lungs, stop if nothing comes. DEXAMETHASONE 40 mg daily × 4 days on SUSPICION (over 75: 20 mg). CALCIUM: fluid, calcitonin, then DENOSUMAB (watch for LOW calcium afterwards); NO ZOLEDRONATE under 30 ml/min (slow, reduced PAMIDRONATE only if there's no denosumab). PAIN: no MORPHINE. POTASSIUM. DIALYSIS if needed.",
     "options": [
      {
       "t": "Saline by drip with an hourly check of urine and lungs",
       "ok": true,
       "why": "It thins the glue and lowers the calcium.",
       "ref": "Cast nephropathy chapter, manage (IV fluids, urine output over 3 L/day if not overloaded)"
      },
      {
       "t": "Dexamethasone 40 mg today, without waiting for the light chains",
       "ok": true,
       "why": "It turns off the tap within days. Each week costs kidney.",
       "ref": "Cast nephropathy chapter, glance (dexamethasone at once), bt note, pearls (delay in steroids)"
      },
      {
       "t": "Stop diclofenac for ever, paracetamol and small, watched doses of fentanyl or buprenorphine instead, not morphine",
       "ok": true,
       "why": "Diclofenac narrows the vessels exactly where the glue sits. And morphine's waste piles up when the kidney's failing.",
       "ref": "Cast nephropathy chapter, pearls (NSAIDs for bone pain), subtitle"
      },
      {
       "t": "Furosemide 200 mg so that urine comes",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It dries him out and makes the glue set."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Kappa 6,800",
     "q": "The result is here. Creatinine still 4.8. The son has heard, 'With kidneys like that no chemotherapy.' What do you say?",
     "sec": "drugs",
     "teach": "The OTHER way round: KIDNEY failure is the reason to begin NOW. BORTEZOMIB under the skin weekly: isn't cleared by the kidney, FULL dose; + dexamethasone (+ daratumumab). GOAL: light chains −50 to 60% within 3 WEEKS: then most kidneys recover, also from DIALYSIS. BLOOD WASHING with special filters: no clear benefit. ACICLOVIR as prevention.",
     "options": [
      {
       "t": "'It's exactly the other way round: because of the kidneys we must begin this week. Bortezomib doesn't burden them'",
       "ok": true,
       "why": "The fastest route back from dialysis leads through chemotherapy.",
       "ref": "Cast nephropathy chapter, drugs (bortezomib not renally cleared), manage, populations (dialysis-dependent: still treat)"
      },
      {
       "t": "'Right, first the kidney, then the chemo'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Without chemo the kidney doesn't recover."
      },
      {
       "t": "'At 68 one doesn't do anything any more'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Many live well for five, ten years."
      },
      {
       "t": "'Blood washing takes the light chains out'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "For a few hours. They're made anew every day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Morning, day five",
     "q": "The nurse calls: 'He can't stand up any more, his legs are like rubber, and he hasn't passed urine, although his bladder is full.' What now?",
     "sec": "complications",
     "teach": "SPINAL CORD squeezed: MINUTES matter: whoever walks into treatment walks out. LIE flat, DEXAMETHASONE 16 mg (he already gets 40: continue), MRI of the WHOLE spine TODAY, RADIATION within 24 h (myeloma melts), operation if bone presses/unstable. CATHETER. Differs: potassium, calcium, Guillain-Barré.",
     "options": [
      {
       "t": "Spinal cord squeezed: MRI of the whole spine today, catheter, radiation or operation within 24 hours",
       "ok": true,
       "why": "If you wait, he'll never walk again.",
       "ref": "Myeloma cord compression STANDARD (NICE NG234); Cast nephropathy chapter, presentation (bone pain)"
      },
      {
       "t": "Physiotherapy, he's been lying down too long",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Rubber legs AND a full bladder: that's the spinal cord."
      },
      {
       "t": "It's from bortezomib",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That makes feet tingle, over weeks."
      },
      {
       "t": "Wait for the ward round on Monday",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It's Friday. By Monday his legs would be lost."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four months later",
     "q": "Light chains 80, creatinine 1.7, off dialysis for two months, walks with a stick. What protects him in future?",
     "sec": "followup",
     "teach": "KIDNEY rule for life: 2–3 LITRES of water, NO diclofenac/ibuprofen, contrast only if vital, treat vomiting at once. LIGHT CHAINS monthly: they rise before the kidney feels it. BONES: denosumab or zoledronate by kidney; DENTIST first. INFECTIONS: vaccines, fever = hospital same day. PAIN: no NSAID.",
     "options": [
      {
       "t": "Drink two to three litres, never diclofenac again, light chains every month, vaccines, come at once with fever",
       "ok": true,
       "why": "With this he guards the kidney himself.",
       "ref": "Cast nephropathy chapter, followup (FLC response, kidney function), subtitle (precipitants)"
      },
      {
       "t": "Drink little, to spare the kidney",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then the glue sets again."
      },
      {
       "t": "Celecoxib instead of diclofenac",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The same family, the same danger."
      },
      {
       "t": "Healed: come back if something hurts",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Myeloma sleeps, it doesn't leave."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Trusts neither strip nor haste.</b></li><li>Strip clean, laboratory finds a lot of protein: light chains.</li><li>Over 50, kidney failure and anaemia, bone pain or high calcium: electrophoresis and light chains.</li><li>Tonight: saline, dexamethasone, away with diclofenac. Then bortezomib within days.</li><li>Weak legs and a full bladder: spinal cord, today.</li></ul>"
  });

  add({
   "id": "three-tablets-and-a-father-dead-at-forty-24m",
   "chapter": "monogenic-hypertension",
   "chapterTitle": "Monogenic hypertension (Liddle, AME, Gordon, GRA)",
   "title": "Three tablets and a father dead at forty",
   "teaser": "He's 24, thin, runs every morning, and his pressure is 184/116. Four doctors have increased the tablets, a fifth has said, 'You're secretly eating salt.' His father died of a stroke at forty, his uncle at thirty-eight. On the wall of the clinic hangs a poster: 'Avoid stress.'",
   "specialty": "Heart and vessels",
   "hue": 354,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks About the Father",
   "diagnosis": "Inherited high blood pressure from a sodium channel that stays open (Liddle syndrome)",
   "patient": "Man, 24 years, 60 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "184/116",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Usually high pressure has a hundred small causes. Rarely it has one, a single wrong letter in the family. Then a hundred tablets don't help, but one does: the one that closes exactly this tap. Two cheap blood values show which one."
   },
   "objectives": [
    {
     "t": "Know when to search for a single cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read potassium, renin and aldosterone together",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the one tablet, and the family",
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
   "intro": "<p><b>High pressure since 17, in spite of amlodipine, losartan and hydrochlorothiazide.</b> <b>Cramps in the calves, tired legs.</b> Father and uncle: strokes before 41.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since what age; family: STROKE, high pressure, sudden death < 50; potassium: cramps, weak, passes urine at night; attacks: headache + sweat + racing; snoring; urine: blood, foam; LIQUORICE, herbs; ibuprofen, cold medicine, gym injections; tablets taken? (count!); salt; legs cold when running (narrow aorta)",
       "a": "<b>All tablets taken, box counted; no liquorice, no injections; sister, 20, 'also has pressure'; two litres of urine at night; no attacks.</b>",
       "k": "key",
       "min": 1,
       "why": "Two generations in the same way, brother and sister alike, none skipped. That's the signature of ONE gene.",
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
       "t": "Pressure in BOTH arms and a LEG; pulse groin and wrist at the same time; belly murmur; face, skin (Cushing), body hair, genitals; back of the eye; heart; thyroid; strength of the legs",
       "a": "<b>Arms and leg fit; pulses simultaneous; no murmur; slim, normal puberty; eyes: vessels narrowed, no bleeding.</b>",
       "k": "key",
       "min": 1,
       "why": "No narrow aorta, no narrow kidney artery, no Cushing. The hand has already crossed out three causes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Potassium, bicarbonate, creatinine",
       "tier": 1,
       "tat": 60,
       "a": "<b>2.8; 33; 0.9.</b>",
       "k": "key",
       "why": "Low potassium with high pressure: something is holding salt back. But it could be hydrochlorothiazide: repeat without it.",
       "sec": "invest"
      },
      {
       "t": "Again after three weeks without hydrochlorothiazide and losartan (amlodipine stays)",
       "tier": 1,
       "tat": 30240,
       "a": "<b>Potassium 3.0.</b>",
       "k": "key",
       "why": "Still low. So it isn't the water tablet.",
       "sec": "invest"
      },
      {
       "t": "Renin and aldosterone in the blood, in the morning, sitting",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Renin almost ZERO; aldosterone also almost ZERO.</b>",
       "k": "key",
       "why": "BOTH low: salt is being held back WITHOUT the hormone. The tap itself is broken.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Flat T waves with a U wave behind them.</b>",
       "k": "key",
       "why": "The heart already shows the missing potassium.",
       "sec": "invest"
      },
      {
       "t": "Gene test of the sodium channel",
       "tier": 3,
       "tat": 43200,
       "a": "<b>Change found (laboratory abroad).</b>",
       "k": "key",
       "why": "Confirms. But treatment needn't wait for it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Search or increase?",
     "q": "24 years, three tablets, 184/116, father dead at 40. What do you do instead of a fourth tablet?",
     "sec": "glance",
     "teach": "SEARCH for ONE cause if: < 30–40 YEARS; ≥ 3 tablets incl. water tablet; POTASSIUM low; family strokes < 50; sudden onset. ORDER: tablets taken? ibuprofen, liquorice? leg pulses, urine, creatinine, potassium; RENIN + ALDOSTERONE; kidney ultrasound with arteries; snoring; metanephrines if attacks.",
     "options": [
      {
       "t": "Look for a single cause: potassium, renin and aldosterone, kidneys, leg pulse, and the family tree",
       "ok": true,
       "why": "Four doctors have increased, no one has asked.",
       "ref": "Monogenic hypertension chapter, glance (suspect: young, family, resistant, potassium)"
      },
      {
       "t": "A fourth and a fifth tablet",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Without the right tap, tablets run past it."
      },
      {
       "t": "Relaxation exercises",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The poster is nice. His gene can't read."
      },
      {
       "t": "'You're eating salt in secret'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He isn't. It's his kidney that's keeping it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two values",
     "q": "Renin almost zero, aldosterone almost zero, potassium 3.0. What does that combination say?",
     "sec": "ddx",
     "teach": "RENIN ↓ + ALDOSTERONE ↑ = adrenal gland (Conn; young + family strokes: GRA). RENIN ↓ + ALDO ↓ = something ELSE keeps salt: LIDDLE (tap open), LIQUORICE, AME (child), cortisol excess, CAH. RENIN ↑ + ALDO ↑ = narrow KIDNEY artery, water tablets. POTASSIUM HIGH + acid + pressure = GORDON.",
     "options": [
      {
       "t": "Salt is held back without any hormone: the sodium tap in the kidney is stuck open",
       "ok": true,
       "why": "Two zeros are also an answer.",
       "ref": "Monogenic hypertension chapter, subtitle (Liddle: low renin and low aldosterone), flows"
      },
      {
       "t": "Everything's normal, both are low",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With 184 and potassium 3.0 nothing is normal."
      },
      {
       "t": "A tumour of the adrenal gland",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then aldosterone would be high."
      },
      {
       "t": "The kidney artery is narrow",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then renin would be high."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The one tablet",
     "q": "Which tablet closes this tap?",
     "sec": "drugs",
     "teach": "LIDDLE: AMILORIDE 5–10 mg (or triamterene) closes the TAP itself; + less salt. SPIRONOLACTONE: does NOTHING: it blocks a hormone he doesn't have. GORDON: hydrochlorothiazide. GRA: tiny dose of dexamethasone or spironolactone. LIQUORICE: leave it out. POTASSIUM rises: check after 1 week, stop losartan + potassium tablets first!",
     "options": [
      {
       "t": "Amiloride 5 mg daily, less salt, potassium after one week",
       "ok": true,
       "why": "The first tablet to be aimed at the right place.",
       "ref": "Monogenic hypertension chapter, manage, drugs (amiloride), qbank"
      },
      {
       "t": "Spironolactone 50 mg",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Its target is a hormone that he hardly has at all."
      },
      {
       "t": "Amiloride together with losartan, and potassium tablets three times a day",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Potassium shoots up: cardiac arrest."
      },
      {
       "t": "Hydrochlorothiazide at double dose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It lowers his potassium even further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two weeks later",
     "q": "132/82, potassium 4.4, no more cramps. He's crying. 'And my sister?' What do you do?",
     "sec": "followup",
     "teach": "EACH child of an affected person 50%. SISTER, cousins, his children later: PRESSURE + POTASSIUM, then renin/gene. TREATED early: normal life. WOMAN with it: PREGNANCY plan; amiloride is possible, no losartan. HE: pressure, potassium every 3–6 months; vomiting/diarrhoea: pause. HEART + kidney ultrasound. CARD.",
     "options": [
      {
       "t": "Invite the sister and all cousins: pressure, potassium, then the gene",
       "ok": true,
       "why": "Perhaps this is the first generation in which nobody dies at forty.",
       "ref": "Monogenic hypertension chapter, followup (family screening), pearls (ignoring family)"
      },
      {
       "t": "'It's only his illness'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It has already killed two in this family."
      },
      {
       "t": "Give the sister amiloride straight away, without measuring",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "With normal potassium and without need it can be dangerous."
      },
      {
       "t": "Advise the whole family not to have children",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "One tablet a day, and they live as long as others."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four young pressures",
     "multi": true,
     "q": "Four others under 40 with high pressure. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "POTASSIUM HIGH 5.9 + acid + healthy kidney: GORDON: hydrochlorothiazide 12.5–25. LIQUORICE sweets/tea daily: stop, weeks until gone. LEG pressure 40 lower, late pulse: narrow AORTA: CT/ultrasound. ATTACKS: headache, sweat, racing: PHAEO: metanephrines; NO beta-blocker first! BLOOD in the urine: kidney inflammation.",
     "options": [
      {
       "t": "Woman, 22, 158/98, potassium 5.9, kidneys healthy, father the same: hydrochlorothiazide",
       "ok": true,
       "why": "The mirror image: here exactly this tablet is the key.",
       "ref": "Monogenic hypertension chapter, scenarios (hyperkalaemia, normal GFR: Gordon), drugs"
      },
      {
       "t": "Man, 35, potassium 2.9, eats half a bag of liquorice sweets every day: stop, check in some weeks",
       "ok": true,
       "why": "A sweet that imitates a hormone.",
       "ref": "Monogenic hypertension chapter, scenarios (liquorice use), ddx"
      },
      {
       "t": "Boy, 15, 170/100 in the arm, 110 in the leg: ultrasound of the aorta",
       "ok": true,
       "why": "The hand on the groin finds it for free.",
       "ref": "Monogenic hypertension chapter, ddx (coarctation)"
      },
      {
       "t": "Woman, 31, attacks with headache, sweating and racing heart, 210/120: begin with propranolol",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "If it's an adrenaline tumour, that drives the pressure even higher."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks about the father.</b></li><li>High pressure under 40, three tablets, low potassium or early strokes in the family: search for ONE cause.</li><li>Renin low, aldosterone high: adrenal gland. Both low: Liddle, liquorice. Both high: kidney artery.</li><li>Liddle: amiloride. Spironolactone does nothing here.</li><li>Measure the pressure of brothers, sisters and children.</li></ul>"
  });

  add({
   "id": "deaf-sweet-and-small-34f",
   "chapter": "mitochondrial-disease",
   "chapterTitle": "Primary mitochondrial disease (MELAS, MERRF, Leigh, CPEO and others)",
   "title": "Deaf, sweet and small",
   "teaser": "Ear clinic: hearing aids. Diabetes clinic: metformin. Neurology: 'stroke' at 34, with vessels like glass. Three clinics, three folders, three correct diagnoses. Nobody has yet laid the three folders next to each other on one table.",
   "specialty": "Nerves and metabolism",
   "hue": 122,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lays the Folders Together",
   "diagnosis": "Mitochondrial disease with stroke-like attacks (MELAS)",
   "patient": "Woman, 34 years, 44 kg, 148 cm",
   "setting": "Neurology ward, JDWNRH",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "96",
    "BP": "112/70",
    "SpO2": "97%",
    "RR": "22"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In every cell sit small power stations. They come only from the mother. If they're weak, what needs the most current fails first: ear, brain, eye, heart, muscle, pancreas. Whoever sees three unrelated organs falling ill in one young person should think of the electricity."
   },
   "objectives": [
    {
     "t": "Recognise the pattern across organs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the attack differently from a stroke",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the medicines that are dangerous here",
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
   "intro": "<p><b>Severe headache, vomiting, sees nothing on the right since this morning; then a fit.</b> <b>Hearing aids since 26, diabetes since 29, thin.</b> Mother also deaf and diabetic.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which organs, since when: ear, sugar, eyes, lids, muscles (tired quickly), heart, gut, migraine, fits; growth, school; MOTHER, siblings, mother's family (father doesn't matter); medicines: VALPROATE, METFORMIN, gentamicin, linezolid, statin; fasting, fever before the attack; pregnancies",
       "a": "<b>Fasted for a blood test yesterday; metformin 2 g daily; always the slowest at running; mother deaf at 40, diabetic, heart block; uncle on the mother's side with fits.</b>",
       "k": "key",
       "min": 1,
       "why": "Everything through the mother's line. And the fasting pulled the plug.",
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
       "t": "Height; lids, eye movements; fields of vision; hearing; strength, tiring; heart; walking; skin; feeling; breathing deep and fast (acid)?",
       "a": "<b>148 cm; blind to the right; lids a little low; thighs weak; breathes deeply; the rest normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Deep breathing at 97%: she's breathing off acid.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, pH, sugar, ketones",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lactate 6.8; pH 7.29; sugar 248; ketones low.</b>",
       "k": "key",
       "why": "Acid without shock and without ketones: the power stations are stalling, and metformin is pushing.",
       "sec": "invest"
      },
      {
       "t": "MRI of the brain, arteries, veins",
       "tier": 2,
       "tat": 60,
       "a": "<b>Bright cortex at the back on the left, across the borders of TWO arteries; all vessels open.</b>",
       "k": "key",
       "why": "A stroke keeps to the territory of its artery. This doesn't.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 30,
       "a": "<b>Sinus rhythm 96, normal.</b>",
       "k": "key",
       "why": "The heart falls ill in many: her ultrasound already shows a slightly firm wall. ECG yearly, because a block can come silently.",
       "sec": "invest"
      },
      {
       "t": "CK, liver, kidney",
       "tier": 1,
       "tat": 60,
       "a": "<b>310; normal; 0.7.</b>",
       "k": "key",
       "why": "Slightly raised muscle value fits.",
       "sec": "invest"
      },
      {
       "t": "Gene test m.3243A>G in blood AND urine",
       "tier": 3,
       "tat": 30240,
       "a": "<b>Found: 22% in blood, 71% in urine.</b>",
       "k": "key",
       "why": "With age it disappears from the blood. The urine is more honest.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three folders",
     "q": "Deaf at 26, diabetes at 29 though thin, 'stroke' at 34 with open vessels, mother the same. What connects this?",
     "sec": "glance",
     "teach": "THINK of the power stations: ≥ 2–3 UNRELATED organs in a young person: DEAF + DIABETES (thin), LIDS/eye muscles, FITS, MIGRAINE, 'STROKES' < 40 across borders, muscle weak, heart block, short. ONLY from the MOTHER. LACTATE often up, normal doesn't exclude. TEST: gene in blood + URINE/muscle.",
     "options": [
      {
       "t": "A disease of the mitochondria, the power stations of the cells, passed on by the mother",
       "ok": true,
       "why": "Three correct diagnoses, one illness.",
       "ref": "Mitochondrial chapter, glance (diabetes with deafness), subtitle (red flags), qbank"
      },
      {
       "t": "Coincidence, some have bad luck",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Three times, and the mother the same?"
      },
      {
       "t": "Diabetes has harmed ear and brain",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Not in five years at an age of 34, and she was deaf first."
      },
      {
       "t": "Multiple sclerosis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It makes neither diabetes nor deafness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stroke?",
     "q": "Four hours since the beginning. The stroke team asks about clot-dissolving. What do you say?",
     "sec": "presentation",
     "teach": "STROKE-LIKE attack: HEADACHE + vomiting + FIT, cortex, crosses artery borders, vessels OPEN: NO alteplase, no stent. GIVE: ARGININE i.v. in the first 3 h or as soon as possible: 10 g/m²: √(148 × 44 ÷ 3,600) = 1.35 → 13.5 g over 60–90 min; WATER + GLUCOSE, treat FITS, fever. IF in doubt whether it's a clot: vessel picture.",
     "options": [
      {
       "t": "'No clot: the vessels are open and it crosses the borders. She needs arginine, glucose, fluid and medicine against fits'",
       "ok": true,
       "why": "It isn't the pipe that's blocked, it's the current that's missing.",
       "ref": "Mitochondrial chapter, scenarios (known MELAS with new hemianopia: IV arginine; MRI), manage; dose STANDARD (MMS)"
      },
      {
       "t": "'Alteplase, there's still time'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Dissolves no clot because there is none. It can only bleed."
      },
      {
       "t": "'Wait and see until tomorrow'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The attack spreads for days if nobody treats it."
      },
      {
       "t": "'Aspirin and clopidogrel for life'",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "No artery is ill, so they'd protect nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fit",
     "q": "She has a second fit. The nurse draws up valproate, 'as always'. What do you say?",
     "sec": "drugs",
     "teach": "VALPROATE: poison for these power stations: LIVER failure, more fits: FORBIDDEN. INSTEAD: LORAZEPAM 4 mg OR DIAZEPAM 10 mg slowly i.v., then LEVETIRACETAM 60 mg/kg = 44 × 60 = 2,640 mg over 10 min. ALSO AVOID: METFORMIN (acid!), long FASTING, propofol for days, LINEZOLID, GENTAMICIN (ear), Ringer's LACTATE. ANAESTHESIA: announce.",
     "options": [
      {
       "t": "'Not valproate! Levetiracetam 2,600 mg into the vein, after diazepam 10 mg'",
       "ok": true,
       "why": "The one bottle in the cupboard that could cost her the liver.",
       "ref": "Mitochondrial chapter, drugs (levetiracetam preferred; avoid valproate), pearls; dose STANDARD (60 mg/kg)"
      },
      {
       "t": "'Yes, 40 mg per kilo'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The right dose of the wrong medicine."
      },
      {
       "t": "'Phenytoin 5 g'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "About five times too much: cardiac arrest."
      },
      {
       "t": "'Two fits are nothing, wait'",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Every fit eats up current that she doesn't have."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other tablets",
     "multi": true,
     "q": "You go through her list. What do you change? Select all that apply.",
     "sec": "manage",
     "teach": "METFORMIN: OUT (lactate). DIABETES here: too little insulin: INSULIN early, or gliptin. NEVER fast > 8–10 h: glucose drip with every operation/vomiting. FEVER: treat early. HEART: ECG + ultrasound yearly; HEARING: implant works well. ARGININE by mouth as prevention: maybe. COQ10: uncertain, harmless. EXERCISE gently: good.",
     "options": [
      {
       "t": "Stop metformin, begin insulin",
       "ok": true,
       "why": "It holds up the very chain that's already limping.",
       "ref": "Mitochondrial chapter, subtitle; metformin and lactate STANDARD; diabetes care STANDARD"
      },
      {
       "t": "An emergency letter: no valproate, no fasting, glucose drip when vomiting, lactate",
       "ok": true,
       "why": "So that the next doctor doesn't need three folders.",
       "ref": "Mitochondrial chapter, bt note (written emergency plan), scenarios (surgery planned)"
      },
      {
       "t": "ECG and heart ultrasound every year, eyes and hearing too",
       "ok": true,
       "why": "Her mother's heart block came without warning.",
       "ref": "Mitochondrial chapter, followup (annual ECG/echo, HbA1c, audiology, ophthalmology)"
      },
      {
       "t": "Strict fasting two days a week for the sugar",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Yesterday's fasting triggered this attack."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "'We'd like a child,' she says. 'Will it get it?' What do you answer?",
     "sec": "populations",
     "teach": "FROM THE MOTHER to ALL children, but in different AMOUNTS: from nothing to severe: can't be predicted exactly. A FATHER doesn't pass it on. OPTIONS: genetic counselling, donor egg, tests before implantation, mitochondrial donation (few countries). PREGNANCY: diabetes, pre-eclampsia, heart: together with specialists. NO blame on her mother.",
     "options": [
      {
       "t": "'Every child can inherit it from you, but how strongly nobody can say. There are ways, and I'd like to introduce you to a genetic counsellor'",
       "ok": true,
       "why": "Open, without fear and without false peace.",
       "ref": "Mitochondrial chapter, populations (genetic counselling, mitochondrial donation), qbank (maternal)"
      },
      {
       "t": "'Half of them'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That applies to other genes. This one goes to all, in varying amounts."
      },
      {
       "t": "'Only boys'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Sons and daughters alike. But only daughters pass it on."
      },
      {
       "t": "'You must not have children'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That isn't your decision."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lays the folders together.</b></li><li>Deafness, diabetes in a thin person and 'strokes' before 40, through the mother's line: mitochondria.</li><li>The attack crosses artery borders, and the vessels are open. No clot-dissolving: arginine, glucose, fluid.</li><li>Never valproate, no metformin, no long fasting.</li><li>Heart, sugar, eyes and ears every year, and an emergency letter in her bag.</li></ul>"
  });
})();
