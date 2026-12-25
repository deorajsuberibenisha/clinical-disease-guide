/* Clinical Quest cases, set 589 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-box-that-was-empty-46f",
   "chapter": "empty-sella-syndrome",
   "chapterTitle": "Empty sella (primary and secondary)",
   "title": "The box that was empty",
   "teaser": "'Empty sella', says the report from the scanner. She's looked it up: the saddle, that's where the most important gland sits. Empty. She's been crying for three days because she thinks there's nothing there any more. The houseman comforts her: 'Harmless, lots of people have it.' He's right. Mostly. Nobody has asked why she can't get out of bed before noon.",
   "specialty": "Hormones",
   "hue": 268,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks What 'Empty' Means",
   "diagnosis": "Primary empty sella with a gland that has stopped giving orders",
   "patient": "Woman, 46 years, 74 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.1 °C",
    "Pulse": "58",
    "BP": "96/60",
    "SpO2": "96%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The sella is a small bony box under the brain, and in it sits a gland as big as a pea that gives orders to the others. In some people the lid leaks. Brain water runs in and presses the gland flat against the floor, like a leaf under glass. On the picture the box looks empty. The gland's still there. Whether it's still giving orders, no picture can tell you. For that you need a tube of blood at nine in the morning."
   },
   "objectives": [
    {
     "t": "Explain what 'empty' means, without frightening and without waving it away",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test the gland once, properly, in the morning",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the missing hormones in the right order",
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
   "intro": "<p><b>MRI because of headaches: 'empty sella'.</b> <b>Tired for a year, always cold, periods gone since she was 44.</b> Three normal births without heavy bleeding, no operation, no radiation.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HEADACHE: worse lying or bending, whooshing in the ear, sight black for seconds (PRESSURE!); WATER from one nostril, salty; PERIODS since when, hot flushes?; milk; tired, cold, constipated, dizzy on standing, vomiting, appetite; births: heavy BLEEDING, did the milk come?; operation, radiation, blow to the head, sudden terrible headache once (bleed into the gland); cortisone tablets, injections, powders; family",
       "a": "<b>Dizzy when she gets up, no appetite, four times ill with vomiting this year; no hot flushes when the periods stopped; no cortisone, no water from the nose, sight fine.</b>",
       "k": "key",
       "min": 1,
       "why": "Periods gone at 44 without a single hot flush: perhaps it wasn't the ovaries that stopped, but the one who gives them orders.",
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
       "t": "Pressure LYING and STANDING; pulse; skin pale or brown (lines of the palm)?; dry, puffy; hair in the armpits; reflexes slow; EYES: sight, visual FIELD with the finger, look at the DISCS; bend forward for a minute: does the nose drip?; milk from the breast; thyroid",
       "a": "<b>Lying 96/60, standing 78/50; pale, not brown; hardly any armpit hair; ankle reflex slow to relax; visual field full, discs sharp; nose dry.</b>",
       "k": "key",
       "min": 1,
       "why": "Pale and not brown: the adrenals aren't ill, nobody's calling them. Sharp discs: no pressure on the optic nerves.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Cortisol at 9 in the morning",
       "tier": 1,
       "tat": 1440,
       "a": "<b>2.4 µg/dL (normal 7–25).</b>",
       "k": "key",
       "why": "Under 3 in the morning needs no further test. It's too little to get through the next infection.",
       "sec": "invest"
      },
      {
       "t": "TSH AND free T4",
       "tier": 1,
       "tat": 1440,
       "a": "<b>TSH 1.8 (normal); free T4 0.5 ng/dL (normal 0.8–1.8).</b>",
       "k": "key",
       "why": "TSH alone would've said 'thyroid fine'. But TSH is written by the pituitary, and that's the one who's ill.",
       "sec": "invest"
      },
      {
       "t": "FSH, LH, oestradiol, prolactin, IGF-1",
       "tier": 2,
       "tat": 2880,
       "a": "<b>FSH 2.3, LH 1.1, oestradiol low; prolactin 31 (slightly high); IGF-1 low.</b>",
       "k": "key",
       "why": "At the change of life FSH would be above 25. Low here means: no order's coming from above.",
       "sec": "invest"
      },
      {
       "t": "Sodium, potassium, sugar",
       "tier": 1,
       "tat": 60,
       "a": "<b>Sodium 130; potassium 4.1; sugar 68.</b>",
       "k": "key",
       "why": "Sodium low, potassium normal: the gland above is missing. If the adrenals were ill themselves, potassium would rise.",
       "sec": "invest"
      },
      {
       "t": "Look at the MRI once more",
       "tier": 2,
       "tat": 30,
       "a": "<b>Box full of water, gland 2 mm thin on the floor, stalk in the middle, no tumour.</b>",
       "k": "key",
       "why": "Not gone, just flat. And nothing that needs an operation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The word 'empty'",
     "q": "She asks: 'Have I got no pituitary left?' What do you say?",
     "sec": "glance",
     "teach": "EMPTY = the box is full of WATER, the gland pressed FLAT, not gone. COMMON: about 2–20 of 100 people. PRIMARY: no cause; often women, heavy, several births, high pressure. SECONDARY: after heavy bleeding at birth (SHEEHAN), operation, radiation, bleed into the gland. MOSTLY without trouble, BUT in hospital series something's missing in about HALF, the cortisol axis often. So: explain, and TEST EVERYBODY ONCE. Ask about headache, sight, water from the nose.",
     "options": [
      {
       "t": "'It's there, only pressed flat. Most people live well with it. Whether it's working, your blood will tell us tomorrow at nine'",
       "ok": true,
       "why": "She stopped crying. Then she asked whether that could be why she's so tired.",
       "ref": "Empty sella syndrome chapter, glance (check pituitary hormones at diagnosis), subtitle (how common); frequency of missing hormones: Auer 2018 (PMC5842341)"
      },
      {
       "t": "'Harmless, lots of people have it. Goodbye'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "True for most. For her it would've been dangerous."
      },
      {
       "t": "'Yes, the gland's gone. That needs an operation'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Nothing's gone, and there's nothing to cut out."
      },
      {
       "t": "'We'll repeat the MRI in three months'",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "A picture doesn't show hormones."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which tubes?",
     "multi": true,
     "q": "One morning, one needle. What has to be in it? Select all that apply.",
     "sec": "invest",
     "teach": "ONCE at diagnosis, 8–9 a.m.: CORTISOL (< 3 µg/dL: missing; > 15: enough; in between: stimulation test), TSH + FREE T4, LH/FSH + oestradiol or testosterone, PROLACTIN, IGF-1, SODIUM. ASK first: cortisone in any form makes cortisol low too; the PILL makes it look too high. LATER: with the primary kind 5 of 6 stay stable: repeat when complaints come; after an operation or Sheehan: every year.",
     "options": [
      {
       "t": "Cortisol at nine in the morning",
       "ok": true,
       "why": "It's the one that decides over life and death.",
       "ref": "Empty sella syndrome chapter, glance (9 am cortisol); limits STANDARD (Endocrine Society 2016)"
      },
      {
       "t": "TSH together with free T4",
       "ok": true,
       "why": "TSH alone has signed 'normal' here.",
       "ref": "Empty sella syndrome chapter, glance (thyroid function), invest (pituitary hormone panel)"
      },
      {
       "t": "FSH, LH, oestradiol and prolactin",
       "ok": true,
       "why": "They explain the periods, and the missing hot flushes.",
       "ref": "Empty sella syndrome chapter, glance (gonadotrophins with sex steroids, prolactin)"
      },
      {
       "t": "Only TSH, that's enough for tiredness",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The one who writes it is the one who's ill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In which order?",
     "q": "Cortisol 2.4, free T4 low. The houseman writes: 'Thyroxine 100 µg from today.' What do you do?",
     "sec": "drugs",
     "teach": "ALWAYS CORTISOL FIRST: thyroxine burns up the last of it → collapse. HYDROCORTISONE 10 mg on waking + 5 at noon + 5 at about 5 p.m. = 20 mg a day (range 15–20). None in stock: prednisolone 3–5 mg. ABOUT A WEEK later THYROXINE 50 µg, rising towards 1.6 µg/kg = 74 × 1.6 = ~118 µg; steer by FREE T4, never by TSH. NO fludrocortisone: potassium's normal. OESTROGEN + progesterone until about 50 if nothing speaks against it. VOMITING or shock: hydrocortisone 100 mg i.v. at once.",
     "options": [
      {
       "t": "Stop that for now: hydrocortisone first, thyroxine about a week later",
       "ok": true,
       "why": "Two tablets. The right way round they give her a life back, the wrong way round they throw her over.",
       "ref": "Empty sella syndrome chapter, glance (replace cortisol first), drugs (thyroxine after cortisol); doses STANDARD (Endocrine Society 2016)"
      },
      {
       "t": "Thyroxine 100 µg today, cortisol when she comes back",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The engine would race with an empty tank."
      },
      {
       "t": "Prednisolone 40 mg a day, so that it's certainly enough",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "About ten times what a body makes: sugar, bones, infections."
      },
      {
       "t": "Iron and vitamins, see her in a month",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "With a pressure of 78 when she stands up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The second box",
     "q": "The same week: woman, 29, 94 kg, also 'empty sella'. Headache worse lying down, whooshing in the ears, sight goes grey for seconds. What's more urgent here than hormones?",
     "sec": "scenarios",
     "teach": "PRESSURE in the head (IIH): the empty box is its FOOTPRINT. TODAY: look at the DISCS, visual FIELD, blood pressure. SWOLLEN: MRI with the VEINS (clot!), then lumbar puncture lying on her side: opening > 25 cm water, fluid normal. ASK: doxycycline, vitamin A, isotretinoin. TREAT: lose WEIGHT (up to 15 in 100 brings it to rest); ACETAZOLAMIDE from 250–500 mg × 2. SIGHT falling: surgeon within days. HORMONES as well, afterwards.",
     "options": [
      {
       "t": "Look at the back of her eyes today: swollen discs mean her sight's in danger",
       "ok": true,
       "why": "The picture had shown it. Only nobody had read it as a footprint.",
       "ref": "Empty sella syndrome chapter, glance (look for raised intracranial pressure), manage (treat IIH); IIH care STANDARD (consensus guideline, Mollan 2018)"
      },
      {
       "t": "The same hormone tubes, and an appointment in four weeks",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "In four weeks she may no longer be able to read the form."
      },
      {
       "t": "A lumbar puncture at once, without a picture",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "First the picture with the veins: a clot or a lump changes everything."
      },
      {
       "t": "Paracetamol, she's young",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Grey for seconds is the optic nerve calling for help."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Water from the nose",
     "q": "Eight months later the first woman's doing well. Then for three weeks a 'cold': only the left nostril, clear as water, it runs when she ties her shoes. Today 39.2 °C and a stiff neck. What do you do?",
     "sec": "complications",
     "teach": "CLEAR, ONE-SIDED, on bending = BRAIN WATER until proved otherwise (test: beta-2-transferrin; a sugar strip isn't reliable). FEVER + stiff neck = MENINGITIS: blood cultures, CEFTRIAXONE 2 g AT ONCE, don't wait for the picture; + DEXAMETHASONE by the meningitis rule. SHE lives on hydrocortisone: 100 mg i.v. AT ONCE, then 200 mg in 24 h. AFTERWARDS: CT of the skull base, close the leak, PNEUMOCOCCAL vaccine. SICK-DAY RULE: fever: double the tablets; vomiting: injection + hospital; card in the bag.",
     "options": [
      {
       "t": "Blood cultures, ceftriaxone 2 g and hydrocortisone 100 mg into the vein at once, then the pictures",
       "ok": true,
       "why": "'The water came out of the box,' she said later. She'd understood it better than anyone.",
       "ref": "Empty sella syndrome chapter, subtitle (CSF rhinorrhoea), drugs (hydrocortisone IV in crisis); meningitis care STANDARD (NICE NG240)"
      },
      {
       "t": "Cetirizine, it's the pollen",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Pollen doesn't run out of one nostril, and it doesn't stiffen a neck."
      },
      {
       "t": "First CT, then lumbar puncture, then the antibiotic",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Three good things in a deadly order."
      },
      {
       "t": "Ceftriaxone, and leave out her tablets while she's ill",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That's exactly when she needs more, not less."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks what 'empty' means.</b></li><li>Empty sella: the gland's flat, not gone. Common, mostly harmless, but test everybody once.</li><li>Cortisol at 9 a.m., TSH with free T4, FSH and LH, prolactin. TSH alone lies.</li><li>Cortisol first, thyroxine afterwards. Fever: double the tablets. Vomiting: injection.</li><li>Whooshing and grey sight: look at the discs today. Clear water from one nostril: brain water.</li></ul>"
  });

  add({
   "id": "the-apple-that-bites-24f",
   "chapter": "pollen-food-syndrome",
   "chapterTitle": "Pollen food syndrome (oral allergy syndrome)",
   "title": "The apple that bites back",
   "teaser": "Her family grows some of the best apples in Paro. For three autumns she hasn't been able to bite into one: lips, palate and ears itch as if she'd eaten ants. Half an hour later it's over. 'That's the spray,' says the father, and has stopped spraying. It still itches. Grandmother's apple cake, on the other hand, she eats by the tray.",
   "specialty": "Allergy",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Cooks the Apple",
   "diagnosis": "Pollen–food syndrome (birch-family pollen and raw apple)",
   "patient": "Woman, 24 years, 50 kg",
   "setting": "Paro Hospital, outpatient",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "74",
    "BP": "112/70",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The body learns to hate the pollen of a tree. Then an apple comes along, and in it sits a protein that looks like the pollen's twin. The body can't tell the twins apart and strikes where it meets the second one first: in the mouth. But this twin's fragile. Heat breaks it, and so does the stomach. That's why the cake's a friend, and why it rarely goes further than the throat. Rarely isn't never. Some foods carry a tougher twin."
   },
   "objectives": [
    {
     "t": "Recognise the pollen's twin from three questions",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Separate the harmless itch from the dangerous allergy",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take away as little food as possible",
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
   "intro": "<p><b>Itching lips, palate and ears within minutes of a raw apple, for three autumns.</b> <b>Cooked apple: nothing.</b> Every year a runny nose and itchy eyes when the alders on the slope are in flower.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHICH food, raw/cooked/peeled, HOW MUCH, how many minutes, how long; only the MOUTH, or also rash, vomiting, wheeze, hoarse, faint?; NUTS, peanut, SOY drink, celery, carrot, peach, kiwi; gloves, balloons (latex → banana, kiwi, avocado); with SPORT, ara, ibuprofen?; HAY FEVER: which months; ASTHMA; medicines (enalapril!); the spray: small pupils, sweating, others ill?",
       "a": "<b>Raw apple and pear, once a raw carrot; cake and jam fine; never a rash, never breathless; hay fever every autumn; no asthma, no medicines; nobody else ill.</b>",
       "k": "key",
       "min": 1,
       "why": "Raw yes, cooked no, and hay fever: three answers, and the case is almost solved.",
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
       "t": "SKIN: hives, eczema, swelling; NOSE: pale, swollen; eyes; MOUTH now; LUNGS: wheeze on hard breathing out; pulse, pressure; pupils",
       "a": "<b>Nose lining pale and swollen; lungs clear; mouth and skin normal; pupils normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Between two apples there's nothing to see. The story is the test.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Prick the apple, then the skin (adrenaline within reach)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Weal 6 mm with raw apple; 0 mm with cooked apple; 0 mm with salt water.</b>",
       "k": "key",
       "why": "The most honest test costs one apple. Bottled fruit extract often misses it, because the fragile protein's broken in it.",
       "sec": "invest"
      },
      {
       "t": "Skin prick with pollens",
       "tier": 2,
       "tat": 20,
       "a": "<b>Birch family (birch, alder, hazel) 8 mm; grass 1 mm; mugwort 0 mm.</b>",
       "k": "key",
       "why": "From 3 mm it counts. The alder's a cousin of the birch.",
       "sec": "invest"
      },
      {
       "t": "Peak flow, before and after running",
       "tier": 1,
       "tat": 20,
       "a": "<b>420 L/min, afterwards the same.</b>",
       "k": "key",
       "why": "No hidden asthma. With asthma every allergy's more dangerous.",
       "sec": "invest"
      },
      {
       "t": "Blood test for single proteins (sent abroad)",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Not needed for her.</b>",
       "k": "key",
       "why": "It's for the doubtful ones: reaction to cooked food too, to nuts, or beyond the mouth.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The spray?",
     "q": "Raw apple itches for half an hour, cooked apple doesn't. The father's afraid of his spray. What is it?",
     "sec": "glance",
     "teach": "POLLEN–FOOD: minutes after RAW fruit, vegetable or nut: itching LIPS, palate, throat, ears; gone within the hour; COOKED fine; HAY FEVER. SPRAY (organophosphate): small pupils, sweat, spit, tears, cramps, several people. REFLUX: burns, doesn't itch. TRUE food allergy: rash, vomiting, wheeze, cooked as well. SWELLING without itch: enalapril, or inherited.",
     "options": [
      {
       "t": "The apple's protein looks like the pollen's: pollen–food syndrome, not the spray",
       "ok": true,
       "why": "The father looked at his trees again as he used to. And she bakes.",
       "ref": "Pollen food syndrome chapter, glance (itchy mouth within minutes of raw apple in hay fever), patho (cross-reacting proteins)"
      },
      {
       "t": "Poisoning by spray: atropine ready",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Small pupils, sweat, several people ill: none of it's there."
      },
      {
       "t": "Anaphylaxis: never any fruit again",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Nothing went beyond the mouth. A life without fruit would be the greater harm."
      },
      {
       "t": "Stomach acid: omeprazole for eight weeks",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It begins in the mouth, after two minutes, and it itches."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Friend and enemy",
     "q": "She asks: 'How can the same apple be friend and enemy?' What do you explain?",
     "sec": "patho",
     "teach": "The apple protein (PR-10) resembles birch pollen: HEAT and stomach acid destroy it → only the mouth itches. BIRCH FAMILY (birch, ALDER, hazel): apple, pear, cherry, peach, carrot, celery, hazelnut, SOY. A few seconds in the microwave may not be enough. TOUGH twin (LTP): survives heat + acid, sits mostly in the PEEL of peach and apple, in nuts: RASH, wheeze, shock. LATEX: banana, avocado, kiwi.",
     "options": [
      {
       "t": "'Heat breaks the protein that looks like the pollen. What's broken isn't recognised any more'",
       "ok": true,
       "why": "She'd suspected it: 'Grandmother cooks the enemy soft.'",
       "ref": "Pollen food syndrome chapter, subtitle (PR-10 proteins are broken by heat and digestion), patho"
      },
      {
       "t": "'Cooking takes the poison out'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "There's no poison in it. And the father would go on worrying."
      },
      {
       "t": "'You're imagining it'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A weal of six millimetres doesn't imagine anything."
      },
      {
       "t": "'It's the wax on the peel'",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Their own apples have none. And peeled ones itch as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Harmless or not?",
     "multi": true,
     "q": "What tells you that a reaction to food is NOT just the harmless itch? Select all that apply.",
     "sec": "ddx",
     "teach": "RED FLAGS: beyond the mouth (HIVES, wheeze, hoarse, vomiting, faint); COOKED food too; NUTS, peanut, sesame; a big SOY DRINK or juice, drunk fast; ASTHMA; needs a HELPER: sport, ara, ibuprofen. THEN: specialist, single-protein test, ADRENALINE to take home. HOW OFTEN does it turn into shock? In older surveys about 2 of 100, in a Korean one 9 of 100. So everybody hears the alarm signs, once.",
     "options": [
      {
       "t": "Hives, wheeze, vomiting or faintness along with it",
       "ok": true,
       "why": "The reaction's left the mouth. From then on other rules apply.",
       "ref": "Pollen food syndrome chapter, glance (adrenaline if systemic symptoms), scenarios (throat tightness and hives)"
      },
      {
       "t": "It happens with cooked food too, with nuts, or with a big glass of soy drink",
       "ok": true,
       "why": "Tougher twins, which survive the pan and the stomach.",
       "ref": "Pollen food syndrome chapter, subtitle (LTP stable; soy milk), populations"
      },
      {
       "t": "It only happens when sport, alcohol or ibuprofen come on top",
       "ok": true,
       "why": "The helper turns a small reaction into a big one.",
       "ref": "Pollen food syndrome chapter, ddx; helpers (cofactors) STANDARD (review: Duke and Chan 2026)"
      },
      {
       "t": "It itches every single time she bites into a raw apple",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "That's the same harmless game each time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What does she get?",
     "q": "Only the mouth, only raw, no asthma. What's your plan?",
     "sec": "manage",
     "teach": "EAT everything she tolerates; the troublemakers COOKED, baked, as jam. Leave out only what itches, only raw; forbid nothing on suspicion. IT ITCHES: stop, rinse the mouth; CETIRIZINE 10 mg. HAY FEVER: steroid nose spray from two weeks before the season. NO adrenaline pen for the mouth itch alone. ALARM: hives, hoarse, wheeze, faint → hospital. No big glass of SOY drink. Pollen injections don't reliably help against the apple.",
     "options": [
      {
       "t": "Apples cooked, cetirizine for accidents, treat the hay fever, and know the alarm signs",
       "ok": true,
       "why": "She's lost one raw fruit, not the whole garden.",
       "ref": "Pollen food syndrome chapter, manage (avoid raw triggers; risk-based adrenaline), drugs (cetirizine); BSACI guideline 2022 (pollen injections not effective for the food symptoms)"
      },
      {
       "t": "An adrenaline pen to carry day and night",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "For an itch in the mouth it frightens more than it protects."
      },
      {
       "t": "No fruit, no nuts, no vegetables for a year",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That's how one makes healthy people ill."
      },
      {
       "t": "Prednisolone tablets every autumn",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Weeks of side effects against half an hour of itching."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The big glass",
     "q": "Her cousin (woman, 27, 58 kg, same hay fever) drinks half a litre of soy milk after running. Ten minutes later: face swollen, hives, wheeze, pressure 82/50. What now?",
     "sec": "scenarios",
     "teach": "ANAPHYLAXIS: ADRENALINE 0.5 mg = 0.5 ml of 1:1,000 into the outer THIGH at once, again after 5 minutes; LIE down, legs up (fighting for breath: sit); OXYGEN; saline 500–1,000 ml fast; salbutamol afterwards. Cetirizine and cortisone are never first. WATCH 6–12 h. WHY soy? Its protein (Gly m 4) is a tough twin of the birch; much, fast, + SPORT. AFTERWARDS: no soy drink; adrenaline to take home + practise; specialist.",
     "options": [
      {
       "t": "Adrenaline 0.5 mg into her thigh now, lie her down, fluid, and again after five minutes if needed",
       "ok": true,
       "why": "Five minutes later her pulse could be counted again.",
       "ref": "Pollen food syndrome chapter, scenarios (large soy drink: Gly m 4), drugs (adrenaline IM); dose STANDARD (WAO 2020; Resuscitation Council UK 2021)"
      },
      {
       "t": "Cetirizine and wait: it's only pollen–food",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It's left the mouth. That's the whole difference."
      },
      {
       "t": "Hydrocortisone into the vein first",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It takes hours to work. She's got minutes."
      },
      {
       "t": "Adrenaline 0.5 mg straight into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Into the muscle! In the vein this dose can stop the heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cooks the apple.</b></li><li>Raw itches, cooked doesn't, plus hay fever: pollen–food syndrome. Not the spray.</li><li>Only the mouth: cook it, cetirizine for accidents. Don't forbid whole food groups.</li><li>Beyond the mouth, with cooked food, with nuts or a big soy drink: that's another, dangerous allergy.</li><li>Anaphylaxis: adrenaline 0.5 mg into the thigh. First, not last.</li></ul>"
  });

  add({
   "id": "the-step-on-the-shoulder-27m",
   "chapter": "acromioclavicular-joint-injury",
   "chapterTitle": "Acromioclavicular (AC) joint injuries",
   "title": "The step on the shoulder",
   "teaser": "The motorbike slipped on wet leaves, and he landed on the point of his shoulder. Now there's a step where there used to be a slope, and the end of the bone can be pushed down like a piano key. Two friends have already got hold of his arm: 'Dislocated. We'll pull.' On Saturday he's supposed to shoot in the archery final.",
   "specialty": "Bones and joints",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Leaves the Step Alone",
   "diagnosis": "Torn joint between collarbone and shoulder blade (acromioclavicular, type III)",
   "patient": "Man, 27 years, 66 kg",
   "setting": "Emergency room, Wangdue Phodrang",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "88",
    "BP": "128/78",
    "SpO2": "96%",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The collarbone's tied to the roof of the shoulder by a small band, and held down to the shoulder blade by two strong ones. Whoever falls on the point of the shoulder drives the shoulder blade down; the collarbone stays up, and the bands tear one after the other. What looks like a bone that's jumped up is really an arm that hangs down. It looks terrible. But an arm doesn't need this spot to be flat. It needs strength, and that comes back, often sooner without a knife."
   },
   "objectives": [
    {
     "t": "Tell a step on top from a shoulder that's out of its socket",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the few who need an operation",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get the arm moving early, and be honest about the step",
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
   "intro": "<p><b>Fall from a motorbike on to the point of the shoulder, an hour ago.</b> <b>A step on top of the shoulder; it hurts when the arm's brought across the chest.</b> He wore a helmet and was awake all along.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "FALL on the point of the shoulder or on the hand?; HEAD, neck, unconscious, breathing, belly (motorbike!); numb or weak HAND; hoarse, trouble swallowing (INNER end of the collarbone!); earlier shoulder trouble; which hand; JOB: lifting, overhead; sport; blood thinner; tetanus if grazed",
       "a": "<b>On the point of the shoulder; neck free, no blackout; hand warm, feels everything; right-handed; carpenter; archer.</b>",
       "k": "key",
       "min": 1,
       "why": "The way he fell has already told you which joint it is.",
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
       "t": "UNDRESS both shoulders, sitting: step at the end of the collarbone, or an empty hollow under the roof (ball out)?; press: does it spring?; CROSS-BODY test; is the end pushed BACKWARDS?; SKIN over it white, tight?; the whole collarbone as far as the breastbone, shoulder blade, ribs, neck; ARM: pulse, spread the fingers, thumb up, feeling over the outer shoulder",
       "a": "<b>Shoulder round, arm turns freely when he relaxes; step of 2 cm that springs; skin fine; end not pushed back; pulse, strength, feeling normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Round shoulder and an arm that turns: the ball's in its socket. Nobody needs to pull.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of BOTH shoulders, aimed at the small joint (beam tilted 10–15° upwards)",
       "tier": 1,
       "tat": 30,
       "a": "<b>Collarbone a full width above the roof; distance to the bone below it 20 mm, on the other side 11 mm.</b>",
       "k": "key",
       "why": "(20 − 11) ÷ 11 = 82% more than on the healthy side. Between 25 and 100% is type III.",
       "sec": "invest"
      },
      {
       "t": "X-ray from the armpit",
       "tier": 1,
       "tat": 15,
       "a": "<b>Collarbone not shifted backwards; ball in its socket.</b>",
       "k": "key",
       "why": "Type IV looks harmless from the front. One more picture, one mistake fewer.",
       "sec": "invest"
      },
      {
       "t": "Chest: look, listen, X-ray if breathing hurts",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both lungs open, no broken rib.</b>",
       "k": "key",
       "why": "Motorbike and shoulder: ribs and lung belong to the same fall.",
       "sec": "invest"
      },
      {
       "t": "X-ray with weights in both hands",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "It hurts and no longer changes any plan.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pull?",
     "q": "Step on top, shoulder round, arm turns. The friends want to pull. What do you say?",
     "sec": "glance",
     "teach": "STEP on top + ROUND shoulder + arm turns = the joint at the OUTER END of the collarbone (AC). EMPTY hollow, arm stuck away from the body = DISLOCATED: X-ray, then put it back. Step in the MIDDLE = collarbone broken. INNER end pushed BACK (hoarse, short of breath, can't swallow) = EMERGENCY, CT. TYPES: I sprain; II small band torn; III all torn, 25–100% higher; IV backwards; V more than 100%; VI downwards.",
     "options": [
      {
       "t": "'Nobody pulls. The ball's in its place, this is the joint above it.' X-ray of both sides",
       "ok": true,
       "why": "The friends let go. One of them looks disappointed.",
       "ref": "Acromioclavicular joint injury chapter, subtitle (step deformity, cross-body test, Zanca view with comparison)"
      },
      {
       "t": "Pull, with a foot in the armpit",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "On a shoulder that isn't out, with a torn joint above it."
      },
      {
       "t": "Push the step down and stick it with tight plaster",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It springs back up, and the skin dies under the plaster."
      },
      {
       "t": "'A bruise, it'll go'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then he lifts beams tomorrow, and nobody looks for type IV."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which type?",
     "multi": true,
     "q": "What do you have to check so that you don't miss those who need an operation? Select all that apply.",
     "sec": "staging",
     "teach": "USUALLY SURGERY: IV (end sits BACKWARDS in the muscle: X-ray from the armpit, feel from behind), V (> 100%, skin tight), VI (downwards: pulse, nerves); open wound; vessel or nerve hurt; shoulder blade broken as well. SKIN white over the bone: within days. MOTORBIKE: head, neck, ribs, lung. In about 1 of 5 of the severe ones something INSIDE the shoulder's torn too: pain that stays → MRI.",
     "options": [
      {
       "t": "X-ray from the armpit: is the end pushed backwards?",
       "ok": true,
       "why": "From the front type IV looks harmless.",
       "ref": "Acromioclavicular joint injury chapter, invest (axillary view for type IV)"
      },
      {
       "t": "The skin above the end: white, tight, bluish?",
       "ok": true,
       "why": "A bone from inside's as sharp as a knife from outside.",
       "ref": "Acromioclavicular joint injury chapter, subtitle (type V: 100–300% displacement); skin danger STANDARD"
      },
      {
       "t": "The other side, in millimetres",
       "ok": true,
       "why": "Twenty against eleven. Without the eleven the twenty's worth nothing.",
       "ref": "Acromioclavicular joint injury chapter, invest (compare sides, CC distance)"
      },
      {
       "t": "An X-ray with ten kilos in each hand",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It hurts and no longer changes the plan."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Knife or sling?",
     "q": "Type III, carpenter, archer. He asks: 'Will you screw it down?' What do you advise?",
     "sec": "manage",
     "teach": "TYPE I–II: sling for comfort, move early, sport after 2–6 weeks. TYPE III: FIRST WITHOUT an operation: in the trials better at 6 weeks without a knife, after 1–2 years THE SAME; surgery: flatter, but longer off work, infection, metal that comes loose. SURGERY LATER stays possible: pain or weakness after ~3 months, heavy overhead work, top sport. IV–VI: refer in the first days (up to 3 weeks counts as fresh). THE STEP STAYS: say so beforehand.",
     "options": [
      {
       "t": "'No. With a sling and exercises you're fit sooner, and after a year it's the same. The step stays. If it still hurts after three months, we'll talk again'",
       "ok": true,
       "why": "He looked at the step. 'Then I'll call it my medal.'",
       "ref": "Acromioclavicular joint injury chapter, subtitle (Cochrane review: earlier recovery without surgery, no clear long-term benefit), manage"
      },
      {
       "t": "'Yes, today, otherwise you'll never lift again'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That frightens and isn't true. The strength comes back."
      },
      {
       "t": "'The arm strapped to the body for six weeks'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then the healthy joint below it gets stiff too."
      },
      {
       "t": "'No. And there's no need to come back'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Some do need it after three months. He has to know the door's open."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first weeks",
     "q": "What do you write on the paper for the first six weeks?",
     "sec": "followup",
     "teach": "SLING 1–2 weeks, only for the pain, off several times a day. HAND and elbow from day 1; PENDULUM from day 2–3; up to shoulder height as pain allows; STRENGTH for the shoulder blade from about week 3. NOTHING heavy, nothing overhead for 6 weeks; then carpentry and the bow step by step. PARACETAMOL 1 g up to × 4; IBUPROFEN 400 mg × 3 with food, a few days. SLEEP half-sitting. COME: numb hand, white skin, fever.",
     "options": [
      {
       "t": "A sling only for the pain, hand and elbow at once, pendulum after two days, nothing heavy for six weeks",
       "ok": true,
       "why": "On the fourth day he was holding his tea with that hand.",
       "ref": "Acromioclavicular joint injury chapter, manage (sling 1–2 weeks, analgesia, physiotherapy), drugs (paracetamol, ibuprofen); exercise steps STANDARD"
      },
      {
       "t": "Sling day and night until it's flat again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It'll never be flat. Only stiff."
      },
      {
       "t": "Back to the beams on Monday",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Fresh scars tear like wet paper."
      },
      {
       "t": "Tramadol for six weeks",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Paracetamol, ice and movement are enough. Tramadol brings new problems."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never fell",
     "q": "Man, 31, lifts weights every day. He never fell. For four months pain on top of the shoulder, worst at the bench press. X-ray: the end of the collarbone looks gnawed. What is it?",
     "sec": "complications",
     "teach": "WEIGHTLIFTER'S SHOULDER: tiny breaks dissolve the END of the collarbone (osteolysis); years after an AC tear it can be wear (ARTHROSIS). ALSO THINK OF: infection (fever), rheumatoid, a parathyroid gland that's too active (BOTH sides: calcium), myeloma or metastasis (night pain, > 50). TREAT: change the training for 3–6 months (no bench press, no dips), ibuprofen for a short time, perhaps ONE cortisone injection; if that fails, take off a small piece of the end.",
     "options": [
      {
       "t": "Tiny breaks from the weights: leave out the bench press, check calcium, look again in three months",
       "ok": true,
       "why": "After ten weeks without the bench he slept on that side again.",
       "ref": "Acromioclavicular joint injury chapter, subtitle (distal clavicle osteolysis in weightlifters), populations; treatment steps STANDARD"
      },
      {
       "t": "Bone cancer: straight to the tumour centre",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "First the history: two hundred presses a day."
      },
      {
       "t": "Carry on, bone gets harder with pressure",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Here it's dissolving under it."
      },
      {
       "t": "A cortisone injection every week",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "One can help. One a week eats tendon and bone."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Leaves the step alone.</b></li><li>Step on top and a round shoulder: not dislocated. Nobody pulls.</li><li>X-ray both sides, and from the armpit: type IV hides from the front.</li><li>Types I to III: sling for a short time, move early. The step stays, the strength comes back.</li><li>Types IV to VI, white skin, numb hand: surgeon, soon.</li></ul>"
  });

  add({
   "id": "the-boy-who-keeps-his-shirt-on-14m",
   "chapter": "pectus-excavatum",
   "chapterTitle": "Pectus excavatum and pectus carinatum (chest wall deformities)",
   "title": "The boy who keeps his shirt on",
   "teaser": "When the others jump into the river, he's got a stomach ache. At the school health check he refuses to undress. In sports he's got the worst mark. 'Lazy,' says the teacher, 'he gets out of breath on purpose.' You ask everybody to leave the room, close the door and hand him a gown. Then he lifts his shirt.",
   "specialty": "Children",
   "hue": 202,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks Under the Shirt",
   "diagnosis": "Funnel chest (pectus excavatum) that squeezes the heart",
   "patient": "Boy, 14 years, 46 kg, 170 cm",
   "setting": "Paediatric outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "92",
    "BP": "106/64",
    "SpO2": "97%",
    "RR": "18"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "The ribs are joined to the breastbone by cartilage. In some children this cartilage grows crooked and draws the breastbone inwards: hardly to be seen in a small child, then suddenly deep when he shoots up. Behind the breastbone lies the heart. It gives way to the left. At rest that's enough. On the hill, when it wants to fill faster, it hits a wall. But the heaviest thing about this hollow is often not the heart. It's the shirt he never takes off."
   },
   "objectives": [
    {
     "t": "See the hollow, and the boy behind it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure what it does to heart and lungs, and look for Marfan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Offer the right way at the right age",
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
   "intro": "<p><b>A hollow in the middle of the chest, much deeper since he shot up at twelve.</b> <b>On the hill he's out of breath before all the others, and his heart races.</b> He hasn't been swimming for two years and hasn't told anyone why.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when, faster with growing?; breathless where, compared with others; heart racing, chest pain, FAINT on exertion (stop sport!); treated as asthma?; SWIMMING, sport, changing room, teasing, sleep, sad, thoughts of dying (ask him ALONE); FAMILY: hollow chest, very tall, burst artery, sudden death, eye lens; very short-sighted; joints; eating",
       "a": "<b>Last in the race since he was 13; the inhaler didn't help; they call him 'soup bowl'; he sometimes cries, no thoughts of dying; an uncle had a hollow too and is well; no sudden deaths.</b>",
       "k": "key",
       "min": 1,
       "why": "'Soup bowl.' He's said the word aloud for the first time. Now it can be treated.",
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
       "t": "HOLLOW: depth lying down, symmetrical?, springy?; HEART: murmur, click, beat shifted; lungs; SPINE bending forward; shoulders hanging; MARFAN: arm SPAN ÷ height > 1.05, thumb out of the fist, thumb and little finger round the wrist, high palate, eyes, flat feet; breastbone FORWARDS instead (pigeon chest)?",
       "a": "<b>Hollow 4 cm, symmetrical, springy; soft murmur at the upper left; arm span 172 ÷ 170 = 1.01; thumb and wrist signs negative; spine straight.</b>",
       "k": "key",
       "min": 1,
       "why": "Tall and thin, but no sign of Marfan from outside. The ultrasound has the last word.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 40,
       "a": "<b>Right chamber pressed flat from the front; root of the main artery normal; valves tight.</b>",
       "k": "key",
       "why": "Two questions, one test: is the heart squeezed, and is the artery wide as in Marfan?",
       "sec": "invest"
      },
      {
       "t": "CT without contrast, or MRI",
       "tier": 2,
       "tat": 60,
       "a": "<b>Chest 25.2 cm wide, 6.0 cm from breastbone to spine: 25.2 ÷ 6.0 = 4.2.</b>",
       "k": "key",
       "why": "The Haller index. Normal's about 2.5; over 3.25 counts as marked.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 88, T waves down in V1–V2.</b>",
       "k": "key",
       "why": "Usual at his age, and the heart's also shifted. Keep the strip, so that nobody gets a fright later.",
       "sec": "invest"
      },
      {
       "t": "Breathing test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Vital capacity 78% of normal; not narrowed.</b>",
       "k": "key",
       "why": "A little small, not narrow. That's why the inhaler didn't help.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The shirt",
     "q": "He lifts his shirt and looks at the floor. What's your first sentence?",
     "sec": "presentation",
     "teach": "FIRST thank him. 'Many have this: about 1 in 300 to 1,000, mostly boys. You did nothing wrong, and something can be done about it.' ALONE: teasing, sport, sleep, sadness, self-harm. PARENTS: not posture, not a lack of milk. SCHOOL: a letter: he isn't lazy. DOCTORS often say 'only cosmetic', and the boy hears: 'Be quiet.'",
     "options": [
      {
       "t": "'Thank you for showing me. It's called a funnel chest, many boys have it, and we can do something'",
       "ok": true,
       "why": "He pulled the shirt down again. But slowly this time.",
       "ref": "Pectus excavatum chapter, subtitle (about 1 in 300–1000; body image, avoiding swimming or sport), glance"
      },
      {
       "t": "'Stand up straight, then it'll go'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's cartilage, not posture. And he's heard that sentence a hundred times."
      },
      {
       "t": "'It's only cosmetic'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The heart's squeezed and the boy's hiding. That isn't 'only'."
      },
      {
       "t": "Call the teacher in and show him",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then he'll never lift his shirt again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More than a hollow?",
     "multi": true,
     "q": "What do you look for besides the depth? Select all that apply.",
     "sec": "invest",
     "teach": "1. MARFAN and relatives: span > 1.05, thumb, wrist, lens, family; the AORTA by ultrasound (it can tear). 2. HEART squeezed, valve prolapse? Ultrasound, ECG. 3. LUNG: breathing test. 4. SPINE: scoliosis. 5. The SOUL. HALLER = width ÷ depth: normal ~2.5, > 3.25 marked. MILD and without complaints: no CT (radiation), just measure and photograph every year. 'ASTHMA' that no inhaler helps: undress the child.",
     "options": [
      {
       "t": "Signs of Marfan, and the width of the main artery by ultrasound",
       "ok": true,
       "why": "The hollow you can see. The artery kills.",
       "ref": "Pectus excavatum chapter, glance (screen for Marfan and connective tissue disease; echo)"
      },
      {
       "t": "Whether heart and lungs are squeezed",
       "ok": true,
       "why": "He isn't lazy: his right chamber can't fill on the hill.",
       "ref": "Pectus excavatum chapter, subtitle (severe excavatum compresses the right heart; ECG, echo, spirometry)"
      },
      {
       "t": "How he feels, alone with him, including thoughts of dying",
       "ok": true,
       "why": "The question takes a minute. He'd waited two years for it.",
       "ref": "Pectus excavatum chapter, subtitle (cosmetic and psychosocial burden), glance (psychological impact)"
      },
      {
       "t": "Vitamin D for six months, it must be rickets",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Rickets bends wrists and legs, and begins in small children."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What now?",
     "q": "Haller index 4.2, right chamber squeezed, breathless, unhappy, 14 years old. What do you propose?",
     "sec": "manage",
     "teach": "SURGERY if the index is > 3.25 PLUS complaints, squeezed heart or lung, getting worse, or great distress. NUSS: a curved steel bar under the breastbone through small cuts; best age ~12–18; bar out after 2–3 years. RAVITCH: open; older or crooked chests. ABROAD through the referral board. BEFORE: nickel allergy, PAIN plan (nerve freezing or block), school. MILD, or he doesn't want it: swimming, breathing and back exercises, VACUUM BELL (30 min × 2 daily or more, ≥ 12 months; best when young, shallow, symmetrical).",
     "options": [
      {
       "t": "Refer for the bar operation, with him deciding too, and start breathing and back exercises now",
       "ok": true,
       "why": "He asked only one thing: 'Can I go swimming afterwards?' Yes.",
       "ref": "Pectus excavatum chapter, glance (Nuss or Ravitch for significant physiological or psychological impact), subtitle (Haller over 3.25; best age about 12–18)"
      },
      {
       "t": "Wait until he's 25 and fully grown",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "By then the ribs are stiff, and ten summers are gone."
      },
      {
       "t": "A brace that presses on the chest",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's for the pigeon chest. Here it'd press the hollow deeper."
      },
      {
       "t": "Weight training, then the hollow fills with muscle",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The muscles grow beside it. As an extra it's fine, as a treatment it isn't."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three weeks with a bar",
     "q": "He's back from the operation abroad. While playing he falls. Sudden sharp pain, breathless, chest crooked. What do you do?",
     "sec": "complications",
     "teach": "AFTER THE BAR: collapsed LUNG (quiet on one side), bar TURNED or slipped, infection, water round heart or lung, rarely the heart itself. AT ONCE: oxygen, listen, ULTRASOUND, chest X-ray FRONT + SIDE, phone the surgeon. One side silent + pressure falling: needle, then drain. RESUSCITATION with a bar: press HARDER; shock pads front + BACK; card in the wallet. FIRST 3 MONTHS: no contact sport, nothing heavy.",
     "options": [
      {
       "t": "Oxygen, listen to both sides, X-ray from the front and the side at once, and phone the surgeon",
       "ok": true,
       "why": "A turned bar shows itself only from the side.",
       "ref": "Pectus excavatum chapter, subtitle (bar displacement, pneumothorax, infection, rarely cardiac injury)"
      },
      {
       "t": "Ibuprofen, and back to school tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A collapsed lung or a turned bar doesn't go to school."
      },
      {
       "t": "Pull the bar out here, in the minor theatre",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It lies in front of the heart."
      },
      {
       "t": "Press the chest back into shape by hand",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With a loose steel bar in front of the heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The little sister",
     "q": "His sister's 11. Her breastbone points forwards like a keel, springy, no complaints. The mother's afraid: 'Does she need a bar too?' What do you say?",
     "sec": "populations",
     "teach": "PIGEON CHEST (carinatum): FORWARDS, squeezes nothing, more with the growth spurt. A fitted BRACE that presses gently, many hours a day for months, while the chest's springy: first choice. SURGERY rarely. LOOK here too: Marfan, spine, heart. HOLLOW in a small child: look every year, measure when he shoots up. ONE-SIDED, chest muscle missing, short fingers: POLAND syndrome.",
     "options": [
      {
       "t": "'No bar. That's the opposite shape: if it gets more with growing, a brace helps, worn many hours a day'",
       "ok": true,
       "why": "'So we've got a valley and a mountain,' said the mother.",
       "ref": "Pectus excavatum chapter, subtitle (pectus carinatum: dynamic compression bracing first line; surgery rarely needed)"
      },
      {
       "t": "'The same operation, both at once'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The bar lifts a hollow. Here there's nothing to lift."
      },
      {
       "t": "'A belt round the chest at night, as tight as she can bear'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Without fitting it rubs the skin raw and takes her breath."
      },
      {
       "t": "'That'll certainly go by itself'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "At the growth spurt it usually gets more. She has to come back."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks under the shirt.</b></li><li>A boy who avoids swimming isn't always lazy. Close the door and ask.</li><li>Hollow chest: look for Marfan, ultrasound of heart and artery, breathing test.</li><li>Index over 3.25 with complaints or distress: bar operation, best between 12 and 18.</li><li>Breastbone forwards: brace. Hollow with a bar and sudden pain: X-ray from the side, today.</li></ul>"
  });

  add({
   "id": "lumps-that-come-and-go-61f",
   "chapter": "follicular-lymphoma",
   "chapterTitle": "Follicular lymphoma",
   "title": "The lumps that come and go",
   "teaser": "She's had them for two years: beans in the neck, beans in the groin. In spring they're big, in summer nearly gone. The first doctor gave antibiotics, the second six months of TB tablets, the third a thin needle: 'Reactive.' She isn't ill. She carries firewood. She only wants to know why the beans keep coming back.",
   "specialty": "Blood",
   "hue": 318,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Dares to Wait",
   "diagnosis": "Follicular lymphoma, widespread but quiet",
   "patient": "Woman, 61 years, 54 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "76",
    "BP": "126/78",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "A lymph node's a school for antibodies. In every school some pupils fail, and they're meant to die. In this illness one of them carries a pass that says: 'May not die.' So they gather. Slowly, without hurry, over years. That's why the lumps hurt nobody for so long, and that's why strong medicine, given early, wins nothing: it meets cells that hardly divide. The art is to know exactly what it is, and then to watch with open eyes until the day comes when treatment brings more than it costs."
   },
   "objectives": [
    {
     "t": "Take the whole node, not a thin needle",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Explain why waiting can be the best treatment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the signs that end the waiting",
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
   "intro": "<p><b>Painless lumps in the neck, armpits and groins for two years, sometimes bigger, sometimes smaller.</b> <b>No fever, no night sweat, weight the same.</b> Six months of TB tablets changed nothing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "LUMPS: since when, come and go, painful, how fast now; NIGHT SWEAT, fever, 10% weight in 6 months; full quickly (spleen); infections; TB contact, cough; HIV risk; earlier JAUNDICE, transfusions (hepatitis B!); medicines (phenytoin); leg swollen, less urine (something presses); lumps in skin, breast, mouth; family",
       "a": "<b>The beans come and go, nothing else; one blood transfusion after a birth in 1989.</b>",
       "k": "key",
       "min": 1,
       "why": "A transfusion in 1989. Keep that sentence: it becomes important when treatment begins.",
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
       "t": "ALL places: neck, above the collarbone, armpits, elbows, groins, behind the knees: size, hard or rubbery, movable; TONSILS; SPLEEN, liver; skin; breasts; legs swollen; pale, bruises; lungs (water)",
       "a": "<b>Neck both sides up to 2.5 cm, armpits 2 cm, groins 2.5 cm; rubbery, movable, painless; spleen not felt; otherwise healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "Rubbery, on both sides, for years: a quiet lodger. But which one?",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Whole node taken out, with stains",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Follicles packed side by side; CD20, CD10 and BCL2 positive; low grade. No TB.</b>",
       "k": "key",
       "why": "The thin needle had seen single pupils. One has to see the whole school.",
       "sec": "invest"
      },
      {
       "t": "CT from neck to pelvis (PET-CT abroad)",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Nodes above and below the diaphragm, the largest 3.2 cm; the others under 3 cm; spleen normal; kidneys free.</b>",
       "k": "key",
       "why": "Stage III. In many cancers a bad sign. Here it's the usual one.",
       "sec": "invest"
      },
      {
       "t": "Blood count, LDH, creatinine, uric acid",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 12.6; white cells 6.1; platelets 214; LDH 190 (normal); creatinine 0.7.</b>",
       "k": "key",
       "why": "The marrow's working, and nothing's in a hurry.",
       "sec": "invest"
      },
      {
       "t": "HBsAg, anti-HBc, hepatitis C, HIV",
       "tier": 1,
       "tat": 1440,
       "a": "<b>HBsAg negative; anti-HBc POSITIVE; the others negative.</b>",
       "k": "key",
       "why": "An old guest asleep in the liver. The wrong medicine would wake it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Reactive?",
     "q": "The thin needle says 'reactive', the TB tablets didn't help, the beans keep coming back. What next?",
     "sec": "invest",
     "teach": "A NODE > 2 cm, or longer than 4–6 weeks without a reason, or one that comes back: take a WHOLE node out, the BIGGEST, neck rather than groin; half in FORMALIN, half FRESH (TB test, culture). THE THIN NEEDLE sees cells, not the pattern: it misses this lymphoma. TB without a germ and no better after 2 months: DOUBT it. NO cortisone before the sample: it wipes the traces away. OTHERS: TB, HIV, CLL, Hodgkin, sarcoid, phenytoin.",
     "options": [
      {
       "t": "Take out a whole node and send it in two pots: formalin and fresh",
       "ok": true,
       "why": "Two years, three diagnoses, and now the first proof.",
       "ref": "Follicular lymphoma chapter, invest (excision biopsy, not FNA), ddx (TB lymphadenitis, Hodgkin, CLL); EHA guideline 2026"
      },
      {
       "t": "Another six months of TB tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They hadn't helped, because it wasn't TB."
      },
      {
       "t": "Prednisolone as a trial",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The lumps melt, and the proof melts with them."
      },
      {
       "t": "'Reactive' means healthy: go home",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Reactive to what? For two years?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nothing?",
     "q": "Stage III, no complaints, the largest node 3.2 cm. The son: 'Cancer in the whole body, and you want to do NOTHING?' What do you say?",
     "sec": "manage",
     "teach": "WATCHING is a treatment with rules: in the trials early treatment did NOT make life longer. Treatment's needed after about 3 years on average; after 15 years a THIRD had still needed none; some lumps shrink by themselves. EVERY 3 months at first, then every 3–6: nodes, weight, blood count, LDH; pictures only with a reason. ANOTHER WAY: RITUXIMAB alone (later chemotherapy, lifespan the same). ONLY ONE AREA (stage I–II): RADIATION 24 Gy, can heal. VACCINES now.",
     "options": [
      {
       "t": "'We're doing something: we watch closely. Tablets today wouldn't make her life longer, only harder. And we know the signs that change the plan'",
       "ok": true,
       "why": "The son wrote the signs on the calendar. That was his part of the treatment.",
       "ref": "Follicular lymphoma chapter, glance (observe low-burden asymptomatic disease), subtitle (rituximab an option); EHA guideline 2026; 15-year trial results: Lancet Haematology 2025"
      },
      {
       "t": "'You're right, chemotherapy starts on Monday'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Hair, infections, strength: for not one extra day."
      },
      {
       "t": "'It can't be cured. Go home'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Many live with it for 15, 20 years. Nobody's sent home."
      },
      {
       "t": "'We'll radiate every node'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That works for one area, not for the whole body."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The end of waiting",
     "multi": true,
     "q": "Which entries on the calendar mean: treat now? Select all that apply.",
     "sec": "staging",
     "teach": "TREAT when: one lump ≥ 7 cm; ≥ 3 areas each ≥ 3 cm; NIGHT SWEAT, fever, weight loss; big spleen with complaints; it PRESSES on ureter, gut, vessel or nerve; WATER in lung or belly; blood cells fall (neutrophils < 1, platelets < 100). NOT a reason by itself: 'stage III', fear, a lump that's grown from 2 to 2.5 cm. After every sign ask as well: is it still the same illness? (new sample).",
     "options": [
      {
       "t": "A lump of seven centimetres or more",
       "ok": true,
       "why": "Big ones press, and clear a way for themselves.",
       "ref": "Follicular lymphoma chapter, glance (treat when GELF-type high-burden features appear); limits: EHA guideline 2026, table 4"
      },
      {
       "t": "Night sweat, fever, ten per cent less weight",
       "ok": true,
       "why": "Then the quiet lodger's become a loud one.",
       "ref": "Follicular lymphoma chapter, subtitle (GELF criteria guide when to start)"
      },
      {
       "t": "Less urine, or one leg swelling",
       "ok": true,
       "why": "It's pressing on a ureter or a vein. That can't wait for the next appointment.",
       "ref": "Follicular lymphoma chapter, complications (compression)"
      },
      {
       "t": "The son's afraid",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "That needs an hour of talking, not a drip."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The guest in the liver",
     "q": "Three years later: 8 cm in the belly, the left ureter squeezed. Rituximab with bendamustine is planned. HBsAg negative, anti-HBc positive. What comes before the first drip?",
     "sec": "populations",
     "teach": "RITUXIMAB wakes HEPATITIS B, even with HBsAg NEGATIVE: liver failure, death. BEFORE every anti-CD20: HBsAg + ANTI-HBc. ONE positive: ENTECAVIR 0.5 mg or TENOFOVIR daily, begun BEFORE the first drip, continued at least 12–18 MONTHS after the last; liver values and virus DNA every 3 months. KIDNEY: tube past the squeeze first. ALLOPURINOL + plenty of water (cells fall apart). BENDAMUSTINE: aciclovir. FIRST drip slowly: shivers, pressure falls.",
     "options": [
      {
       "t": "Entecavir or tenofovir, begun before the first drip and continued for at least a year after the last",
       "ok": true,
       "why": "The transfusion of 1989 had been waiting for this day.",
       "ref": "Follicular lymphoma chapter, populations (HBV carriers: antiviral prophylaxis before anti-CD20), drugs (allopurinol, aciclovir); length STANDARD (AASLD 2018: at least 12 months; EASL 2017: at least 18)"
      },
      {
       "t": "HBsAg is negative: nothing to do",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's exactly how people die of a lymphoma that's been beaten."
      },
      {
       "t": "Check the liver once, after the sixth drip",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then it's burning already."
      },
      {
       "t": "A hepatitis B vaccine, then start",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "She's already had the virus. A vaccine doesn't keep it asleep."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One is in a hurry",
     "q": "Two quiet years after the treatment. Then one node doubles within five weeks, LDH 910, night sweat. The others are small. What do you do?",
     "sec": "complications",
     "teach": "ONE grows FAST + LDH high + sweat = TURNED into an aggressive lymphoma: about 2–3 of 100 a YEAR. SAMPLE from the FASTEST or brightest node, not from the easiest. THEN treat as aggressive at once (R-CHOP if no anthracycline before; HEART ultrasound first): it can be cured. BACK within 2 YEARS of the first treatment (1–2 in 10): bad sign, specialist centre. CORTISONE only after the sample, unless breath or spinal cord's in danger.",
     "options": [
      {
       "t": "A new sample from exactly this node, this week",
       "ok": true,
       "why": "A quiet lodger who suddenly slams the doors has become somebody else.",
       "ref": "Follicular lymphoma chapter, glance (re-biopsy any rapid progression to exclude transformation), scenarios (one node grows fast, LDH rises)"
      },
      {
       "t": "Go on watching, that's gone well so far",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "That was for the quiet one. This one isn't quiet any more."
      },
      {
       "t": "The same drips as last time, without a sample",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It may be a different illness by now."
      },
      {
       "t": "Antibiotics for two weeks",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "With LDH 910 and night sweat, two weeks are long."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Dares to wait.</b></li><li>Lumps that come and go: take the whole node, not the thin needle.</li><li>No complaints and small lumps: watching costs no lifetime. Only one area: radiation.</li><li>Seven centimetres, night sweat, pressure, falling blood cells: treat now.</li><li>Before rituximab: HBsAg AND anti-HBc. One lump in a hurry: new sample.</li></ul>"
  });
})();
