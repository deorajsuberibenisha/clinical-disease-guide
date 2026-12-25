/* Clinical Quest cases, set 590 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-string-of-pearls-4f",
   "chapter": "linear-iga-disease",
   "chapterTitle": "Linear IgA bullous dermatosis (chronic bullous disease of childhood)",
   "title": "The string of pearls",
   "teaser": "The blisters sit round her mouth and on her bottom, in rings, like pearls on a thread, and in the middle of each ring there's already a crust. 'Impetigo,' said the health centre, three times. 'Chickenpox,' said the neighbour, twice. Nobody else in the house has it. She's four, and at night she scratches until there are spots on the sheet.",
   "specialty": "Skin",
   "hue": 336,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads the Ring",
   "diagnosis": "Linear IgA disease of childhood",
   "patient": "Girl, 4 years, 16 kg",
   "setting": "Skin clinic, Mongar",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "104",
    "BP": "92/56",
    "SpO2": "98%",
    "RR": "24"
   },
   "start": 55,
   "target": 128,
   "decay": {
    "grace": 128,
    "every": 5,
    "drop": 3,
    "why": "The two layers of the skin are held together by rivets. In this illness the body makes antibodies of a kind called IgA, and they settle along the rivets in one fine line. White cells follow them and open the seam. Clear blisters appear, and the new ones always at the edge of the old one: a ring of pearls. It isn't catching, it isn't dirt, and it isn't the mother's fault. Most children grow out of it within a few years. Until then they need somebody who recognises the pattern, and a small tablet that can itself be dangerous."
   },
   "objectives": [
    {
     "t": "Recognise the ring of pearls and stop the fourth course of antibiotics",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it with two small pieces of skin from the right places",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give dapsone safely, and know the fever of week five",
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
   "intro": "<p><b>Tense blisters in rings round the mouth, on belly, bottom and thighs for seven weeks.</b> <b>Three courses of antibiotics without success; no fever.</b> She eats and plays, but she scratches.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when; new ones at the edge of old ones?; itch; BEFORE it: antibiotic, other medicine, infection, vaccine; MOUTH; EYES red, sticky, light hurts; fever; others at home (impetigo, scabies)?; chickenpox had, vaccinated?; blisters since birth or where she knocks herself (inherited)?; diarrhoea, thin (coeliac); family; yellow after broad beans or tablets (G6PD)",
       "a": "<b>Seven weeks, always new ones at the edge; itches; left eye red for a week; her brother sleeps in the same bed and has nothing; no medicine before the first blister.</b>",
       "k": "key",
       "min": 1,
       "why": "Seven weeks is too long for chickenpox, and impetigo would have visited her brother.",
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
       "t": "BLISTER: tense or slack; RINGS; crusts honey-yellow?; rub healthy skin: does it slip?; MOUTH; EYES: lids stuck to the eyeball?; genitals; lymph nodes; weight, belly; hands and wrists (scabies)",
       "a": "<b>Tense clear blisters round crusted centres at the corners of the mouth, lower belly and bottom; the skin doesn't slip; two small sores in the mouth; left eye red, lids free.</b>",
       "k": "key",
       "min": 1,
       "why": "Tense and in rings: the split lies deep. And the eye's the place where this illness can leave scars.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Two pieces of skin: the edge of a fresh blister, and healthy-looking skin beside it",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Blister below the upper skin, full of neutrophils. Beside it: IgA in one fine line.</b>",
       "k": "key",
       "why": "The line is the name of the illness. Inside the blister it's washed away: that's why you also take the skin beside it.",
       "sec": "invest"
      },
      {
       "t": "Swab from a blister: Gram stain, culture",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Only normal skin germs.</b>",
       "k": "key",
       "why": "Clear content, no pus. Three courses of antibiotics have proved the same thing.",
       "sec": "invest"
      },
      {
       "t": "G6PD",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Without this test no dapsone: her red cells could burst within days.",
       "sec": "invest"
      },
      {
       "t": "Blood count, reticulocytes, liver values",
       "tier": 1,
       "tat": 120,
       "a": "<b>Hb 11.9; white cells 8.4; liver normal.</b>",
       "k": "key",
       "why": "The starting point. In four weeks every change will be measured against it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fourth antibiotic?",
     "q": "Three courses of antibiotics, seven weeks, blisters in rings. The health centre suggests a fourth. What do you think?",
     "sec": "glance",
     "teach": "TENSE BLISTERS in a RING round an old one, mouth + groin + bottom, small child, well, itches = LINEAR IgA. IMPETIGO: slack, honey-yellow crust, days, brothers and sisters too. CHICKENPOX: 1–2 weeks, once. SCABIES: fingers, whole family. HERPES: in groups, painful. COELIAC skin: elbows, knees, scratched open. SKIN SLIPS + fever = EMERGENCY. SINCE birth where she knocks herself: inherited. RULE: three treatments for the same name and no better = the NAME's wrong.",
     "options": [
      {
       "t": "No. Tense blisters in rings aren't impetigo any more: a skin sample, in two pieces",
       "ok": true,
       "why": "The mother had drawn the rings in her notebook. She'd seen it before all of us.",
       "ref": "Linear IgA disease chapter, glance (string of pearls round mouth or groin), ddx (bullous impetigo, varicella)"
      },
      {
       "t": "Yes, a stronger one this time",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The fourth key for the wrong lock."
      },
      {
       "t": "Chickenpox: keep her at home",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "For seven weeks? And for the third time?"
      },
      {
       "t": "Somebody's burning her: call the police",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Burns don't grow new rings by themselves. Here looking closely protects child and family."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where do you cut?",
     "q": "Two small pieces of skin. From where, and into which jar?",
     "sec": "invest",
     "teach": "PIECE 1: edge of a FRESH small blister (1–2 days old): FORMALIN: where's the split, which cells? PIECE 2: healthy-looking skin about 1 cm beside it: IMMUNOFLUORESCENCE, NEVER formalin: Michel's fluid, or saline-wet gauze for less than a day. IgA in a LINE = this; IgA in DOTS = coeliac skin; IgG in a line = pemphigoid; a NET = pemphigus. NUMB: cream first, lidocaine at most 3 mg/kg = 48 mg = 4.8 ml of 1%. 4 mm punch. LABEL both jars.",
     "options": [
      {
       "t": "One from the edge of a fresh blister into formalin, one from healthy skin beside it into the special fluid",
       "ok": true,
       "why": "Four millimetres each. The second jar carries the answer.",
       "ref": "Linear IgA disease chapter, glance (biopsy for direct immunofluorescence), invest (lesional histology plus perilesional immunofluorescence); fluids STANDARD"
      },
      {
       "t": "Both into formalin, that's simpler",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Formalin glues the antibodies shut. The line would never be seen."
      },
      {
       "t": "The roof of the oldest crust",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Old crusts all look alike."
      },
      {
       "t": "No sample, just try dapsone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It helps against several illnesses. Then nobody would know for years which one she has."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The small tablet",
     "multi": true,
     "q": "IgA in a line. Dapsone's planned. What belongs to it, before and with it? Select all that apply.",
     "sec": "drugs",
     "teach": "DAPSONE for children: begin with 0.5 mg/kg a day = 8 mg, then 1–2 mg/kg = 16–32 mg (tablets are 50 mg: have powders made). ADULTS 50–100 mg. BEFORE: G6PD, blood count, liver. BLOOD COUNT + reticulocytes every week for a month, then monthly, later every 3 months. LIPS BLUE, SpO2 about 88% although she's well: METHAEMOGLOBIN. ITCH gone within days: it's working. NOT enough or not tolerated: prednisolone for a short time, sulfasalazine. Doxycycline only from 8 years.",
     "options": [
      {
       "t": "G6PD before the first tablet",
       "ok": true,
       "why": "The test costs a day. Without it she might lose half her blood.",
       "ref": "Linear IgA disease chapter, glance (check G6PD and start dapsone)"
      },
      {
       "t": "Blood count and reticulocytes every week in the first month",
       "ok": true,
       "why": "Dapsone always costs a little blood. You want to see how much.",
       "ref": "Linear IgA disease chapter, subtitle (monitor for haemolysis and methaemoglobinaemia); rhythm STANDARD"
      },
      {
       "t": "An eye doctor for the red eye",
       "ok": true,
       "why": "Scars on the eye don't hurt until they're there.",
       "ref": "Linear IgA disease chapter, glance (refer eye involvement promptly)"
      },
      {
       "t": "Dapsone 100 mg a day, as for adults",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "More than six milligrams per kilo: blue lips by evening."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week five",
     "q": "The blisters are gone. On day 33: 39.6 °C, a red rash everywhere, thick nodes in the neck, yellow eyes. Her mother's given the tablet every day. What do you do?",
     "sec": "complications",
     "teach": "DAPSONE ALLERGY of the whole body: week 2–8: FEVER + RASH + thick NODES + LIVER, also lung and kidney; up to 1 in 10 die. A gene (HLA-B*13:01) raises the risk greatly, also proven in Nepal. AT ONCE: STOP, hospital, liver, clotting, eosinophils, kidney; PREDNISOLONE 1 mg/kg = 16 mg, reduced slowly over weeks. NEVER dapsone again, and no co-trimoxazole; card. TEST as well for: scrub typhus, hepatitis, measles. But the tablet's stopped first.",
     "options": [
      {
       "t": "Stop dapsone today, hospital, liver values, prednisolone, and never dapsone again",
       "ok": true,
       "why": "Without the mother's calendar nobody would've counted to 33.",
       "ref": "Dapsone hypersensitivity STANDARD (Nepal study 2026, PLoS Negl Trop Dis: weeks 2–8, about 10% deaths, HLA-B*13:01); Linear IgA disease chapter, drugs"
      },
      {
       "t": "Scrub typhus: doxycycline, and go on with dapsone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "You may test for scrub typhus. But the tablet's stopped first."
      },
      {
       "t": "Measles: vitamin A and wait",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Thick nodes, yellow eyes and five weeks of dapsone: that isn't measles."
      },
      {
       "t": "Halve the dose",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With an allergy half's too much as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The man with the drip",
     "q": "Man, 68, vancomycin for nine days because of an infected hip. Suddenly tense blisters in rings on trunk and palms, mouth sore. What do you do?",
     "sec": "scenarios",
     "teach": "IN ADULTS linear IgA is often caused by a MEDICINE: VANCOMYCIN above all (on average day 9, nearly always within 3 weeks), also amiodarone, cephalosporins, water tablets. STOP it: heals within weeks; cortisone cream, rarely dapsone. It can look like TEN: does the skin slip, over how much? Then burns or intensive care. THE HIP still needs an antibiotic: another one, chosen by the culture. TWO samples. ALLERGY entry. NOT the red flush during a fast drip: that comes within minutes and has no blisters.",
     "options": [
      {
       "t": "Stop vancomycin, treat the hip with another antibiotic chosen by the culture, take two skin samples",
       "ok": true,
       "why": "Two weeks later the last ring had dried up.",
       "ref": "Linear IgA disease chapter, glance (new blisters in an adult on vancomycin; stop any culprit drug), subtitle (may be TEN-like)"
      },
      {
       "t": "Go on, the hip's more important",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The hip needs an antibiotic. It doesn't have to be this one."
      },
      {
       "t": "Let the drip run more slowly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "That helps against the red flush, not against blisters."
      },
      {
       "t": "Dapsone 100 mg today, vancomycin goes on",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "First take the match away, then think about the fire."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads the ring.</b></li><li>Tense blisters like pearls round an old crust, small child: not impetigo, but linear IgA.</li><li>Two pieces of skin: the edge into formalin, healthy skin beside it into the special fluid.</li><li>Dapsone only after G6PD, by weight, with blood counts. Fever and rash in weeks 2 to 8: stop.</li><li>Rings in an adult: ask about vancomycin.</li></ul>"
  });

  add({
   "id": "the-dancer-who-can-do-everything-22f",
   "chapter": "hypermobility-spectrum-disorder",
   "chapterTitle": "Joint hypermobility, HSD and hypermobile EDS",
   "title": "The dancer who can do everything",
   "teaser": "She can put her palms flat on the floor, lay her thumb against her forearm and stand with knees that bend backwards. On stage people hold their breath. Behind the stage she tapes up her shoulder so that it won't slip out again. Five doctors, five normal X-rays, five times: 'There's nothing wrong with you.' She's begun to believe that she's imagining it.",
   "specialty": "Joints",
   "hue": 152,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Believes Bendy Joints",
   "diagnosis": "Hypermobility spectrum disorder",
   "patient": "Woman, 22 years, 49 kg",
   "setting": "Rheumatology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "78",
    "BP": "108/66",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every joint's held by two things: ropes and muscles. The ropes are the ligaments, spun from a yarn called collagen. In some people the yarn's a little softer. That isn't an illness, it's a gift, and many dancers have it. But ropes that are too long leave the work to the muscles, and muscles that hold on all day get tired and hurt. An X-ray shows bones, not yarn. That's why it says 'nothing'. The way out isn't a tighter rope. It's a stronger muscle that knows where the joint is."
   },
   "objectives": [
    {
     "t": "Measure how bendy she is, with nine points",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the rare ones whose yarn is dangerous: artery, eye, bowel",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Strengthen instead of stretching, and take the pain seriously",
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
   "intro": "<p><b>Pain in shoulders, knees and ankles for three years, worse in the evening and after training.</b> <b>The left shoulder has slipped half out six times.</b> Exhausted, sleeps badly; blood tests and X-rays normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "JOINTS: which slip out; bendy as a child?; pain in the evening after effort, or MORNING stiffness over 30 min?; swollen?; BRUISES without a knock, wounds that heal badly, hernia, prolapse; dizzy or heart racing on standing; bowel; sleep, mood; EYES: lens, very short-sighted; FAMILY: ARTERY or bowel BURST, sudden death under 40, very tall; numbing at the dentist weak?; painkillers",
       "a": "<b>Bendy since childhood; worst in the evening, no morning stiffness, never swollen; heart beats fast when she gets up; no unexplained bruises; no burst artery in the family.</b>",
       "k": "key",
       "min": 1,
       "why": "Evening instead of morning, and never swollen: the joint isn't inflamed, it's overworked.",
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
       "t": "BEIGHTON, 9 points: little finger > 90° (2), thumb to the forearm (2), elbow > 10° beyond straight (2), knee > 10° (2), palms flat on the floor (1); SHOULDER: slides when pulled down?; SKIN: stretchy, thin, veins shining through, wide scars; arm span, thumb, wrist (Marfan); heart murmur; swollen joints; stand on ONE LEG; pulse lying and after 10 min standing",
       "a": "<b>Beighton 8 of 9; shoulder slides; skin normal, no veins shining through; arm span ÷ height 1.00; no swelling; sways on one leg; pulse 70 lying, 92 standing.</b>",
       "k": "key",
       "min": 1,
       "why": "Eight of nine. And the swaying on one leg shows where treatment begins.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ESR, CRP, blood count, TSH, ferritin",
       "tier": 1,
       "tat": 1440,
       "a": "<b>ESR 8; CRP under 3; Hb 12.9; TSH 1.9; ferritin 34.</b>",
       "k": "key",
       "why": "No inflammation. That isn't 'nothing': it's half of the answer.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 40,
       "a": "<b>Valves tight; root of the main artery normal.</b>",
       "k": "key",
       "why": "Not everybody who's bendy needs it. She does: fast heartbeat, and she wants to go on dancing hard.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the shoulder",
       "tier": 1,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It shows bones. The ropes that are too long stay invisible.",
       "sec": "invest"
      },
      {
       "t": "Gene test",
       "tier": 3,
       "tat": 43200,
       "a": "<b>Not ordered.</b>",
       "k": "key",
       "why": "There's none for this form. For the dangerous relatives there is one: when their signs are there.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nothing wrong?",
     "q": "Five times 'nothing wrong'. Beighton 8 of 9, no inflammation, the shoulder slides. What do you say to her?",
     "sec": "glance",
     "teach": "BEIGHTON: adults up to 50: from 5 of 9; over 50: from 4; children before puberty: from 6. BENDY alone isn't an illness. BENDY + pain, slipping, exhaustion = hypermobility spectrum disorder. INFLAMED would be: morning stiffness, swelling, CRP. SAY the name: it isn't in her head, it isn't dangerous, it can be treated. ASK as well: heartbeat on standing, bowel, sleep, mood, pelvic floor.",
     "options": [
      {
       "t": "'Your joints have too much play, and your muscles have been holding on for three years. That has a name, and something can be done'",
       "ok": true,
       "why": "She cried. For the first time from relief.",
       "ref": "Hypermobility spectrum disorder chapter, glance (Beighton 5 or more up to 50 years; symptomatic people have HSD), subtitle (validation)"
      },
      {
       "t": "'Be glad, the X-ray's normal'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The sixth time. After that she'd never have gone to a doctor again."
      },
      {
       "t": "'Rheumatism: methotrexate'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "No inflammation, no swelling: it would only bring side effects."
      },
      {
       "t": "'Give up dancing for good'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Without muscles it gets worse. And without dancing she'd fall ill in another way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The dangerous relatives",
     "multi": true,
     "q": "Most bendy people are only bendy. Which signs make you look for soft arteries, eyes or bowel? Select all that apply.",
     "sec": "ddx",
     "teach": "VASCULAR Ehlers–Danlos (gene COL3A1): thin skin with VEINS shining through, bruises from nothing; ARTERY, bowel or womb BURSTS, often before 40; often only the small joints are bendy. MARFAN: tall, arm span > 1.05 × height, slipped LENS, wide AORTA. CLASSICAL form: skin like rubber, wide paper-thin scars. BRITTLE BONES: many fractures, blue whites of the eyes. THEN: heart ultrasound, genetics, no contact sport until it's clear.",
     "options": [
      {
       "t": "A parent or brother whose artery or bowel burst, or who died suddenly young",
       "ok": true,
       "why": "The one question that saves lives here.",
       "ref": "Hypermobility spectrum disorder chapter, subtitle (vascular EDS: arterial, bowel or uterine rupture), glance (exclude Marfan and vascular EDS)"
      },
      {
       "t": "Thin skin with veins shining through, bruises without a knock",
       "ok": true,
       "why": "The yarn in the skin's the same as in the artery.",
       "ref": "Hypermobility spectrum disorder chapter, subtitle (thin translucent skin, easy bruising)"
      },
      {
       "t": "Very tall with long arms, or a slipped eye lens",
       "ok": true,
       "why": "Marfan: measure the main artery.",
       "ref": "Hypermobility spectrum disorder chapter, subtitle (Marfan: tall, lens dislocation, aortic root)"
      },
      {
       "t": "She can do the splits",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "So can half her dancing class. Bendy alone is a gift."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What helps?",
     "q": "She asks: 'And now? More stretching?' What's the core of the treatment?",
     "sec": "manage",
     "teach": "STRENGTH, not stretching: physiotherapy 2–3 times a week for months: shoulder blades, trunk, hips, always in the MIDDLE of the range; BALANCE: one leg, eyes closed. START small, add little by little; no heroic days (PACING). SLEEP. TAPE only for the stage. PAIN: heat, PARACETAMOL 15 mg/kg = 735 → 500 mg per dose, up to 4 a day; NO opioids. HEART racing on standing: plenty to drink, salt, stockings. DENTIST: numbing may work less.",
     "options": [
      {
       "t": "'Stronger, not longer: hold the joint in the middle, train balance, add a little each week'",
       "ok": true,
       "why": "After four months she danced without tape.",
       "ref": "Hypermobility spectrum disorder chapter, glance (strengthening physiotherapy, pacing, pain care; avoid opioids), subtitle (strength, proprioception, core)"
      },
      {
       "t": "'Stretch every joint to its end, every day'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's already too long there."
      },
      {
       "t": "'Tramadol, so that you can rehearse'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The pain's a warning lamp, not the illness."
      },
      {
       "t": "'Six weeks of plaster for the shoulder'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The muscles melt away, and then it slips all the more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The knife",
     "q": "A surgeon offers to tighten the shoulder next week. It's slipped six times, never fully out. What do you advise?",
     "sec": "scenarios",
     "teach": "SURGERY on soft yarn: stitches tear out more easily, scars go wide, results are worse. SO FIRST about 6 months of good strengthening. THEN perhaps, with: complete dislocations again and again, a damaged nerve, a torn socket rim on MRI. IF surgery (also for the appendix): tell surgeon and anaesthetist: numbing may be weaker, careful positioning, stitches stay in longer. PREGNANCY: more pain in the pelvis; tell the midwife.",
     "options": [
      {
       "t": "'Not now. First six months of training. If it still comes right out after that, we'll think again'",
       "ok": true,
       "why": "Since then it's slipped once. She caught it herself, with a muscle.",
       "ref": "Hypermobility spectrum disorder chapter, subtitle (surgery is less successful; local anaesthetics may be less effective), glance (expect poor surgical healing)"
      },
      {
       "t": "'Yes, then it'll be tight for ever'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's the same soft yarn that has to hold the stitches."
      },
      {
       "t": "'Never any operation, for anything'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "An appendix has to come out for her too. The surgeon only needs to know."
      },
      {
       "t": "'A cortisone injection into the shoulder every month'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It makes the yarn even softer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another yarn",
     "q": "Woman, 27, 30 weeks pregnant, bendy fingers, veins shining through the skin. Her mother died at 36: 'An artery burst.' For an hour terrible pain in the belly, pale, 88/50. What do you do?",
     "sec": "complications",
     "teach": "SOFT ARTERIES (vascular Ehlers–Danlos) until proved otherwise: ARTERY, bowel or WOMB can tear, most of all towards the end of pregnancy and at birth. AT ONCE: two wide drips, blood, group + cross-match, ULTRASOUND (blood in the belly? the baby?), surgeon AND obstetrician together; CT of the vessels only if she's stable. NO needle into an artery without need, no enema, no colonoscopy. LATER: gene test, family, CELIPROLOL by a specialist, emergency card.",
     "options": [
      {
       "t": "A torn vessel or womb: two drips, blood, ultrasound, surgeon and obstetrician at the same time",
       "ok": true,
       "why": "'Veins like a map,' the midwife had said. That sentence saved a quarter of an hour.",
       "ref": "Hypermobility spectrum disorder chapter, subtitle (vascular EDS: arterial, bowel or uterine rupture); emergency care STANDARD"
      },
      {
       "t": "Labour pains: wait and see",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Pale with 88/50 isn't labour."
      },
      {
       "t": "Constipation: an enema",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In somebody whose bowel can tear."
      },
      {
       "t": "The gene test first",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It takes weeks. She's got minutes."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Believes bendy joints.</b></li><li>Beighton from 5 of 9 plus pain and slipping: that has a name. The X-ray sees only bones.</li><li>Always ask: artery or bowel burst in the family, veins shining through, very tall, eye lens.</li><li>Strengthen, don't stretch. Balance, small steps, no opioids, surgery late.</li><li>Soft arteries and sudden pain: blood, ultrasound, surgeon, at once.</li></ul>"
  });

  add({
   "id": "the-hip-that-clacks-19m",
   "chapter": "snapping-hip-syndrome",
   "chapterTitle": "Snapping hip syndrome (coxa saltans)",
   "title": "The hip that clacks",
   "teaser": "You can hear it across the training hall: a clack, as if somebody had broken a stick. He lifts his leg for the kick, and it clacks. He lies on his side, and you can see something jump across the bone. 'Dislocated,' says the coach, 'he can do it on demand.' In six weeks the team's chosen. For two years it didn't hurt. Since the new training plan it does.",
   "specialty": "Joints and sport",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Listens to the Hip",
   "diagnosis": "Snapping hip: a tendon band jumps over the outer hip bone",
   "patient": "Man, 19 years, 63 kg",
   "setting": "Sports clinic, Thimphu",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "58",
    "BP": "116/70",
    "SpO2": "96%",
    "RR": "13"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "On the outside of the thigh runs a band, as wide as a belt and as tough as leather. At the hip it slides over a bony knob, forwards and backwards with every step. If it's tight, it doesn't slide, it gets stuck and then jumps. That's the clack: no bone, no joint, just a belt on an edge. Many people have it and never notice. It only hurts when the belt jumps a thousand times a day and the cushion underneath becomes sore. Then the question isn't how to stop the noise. It's why the thousand became two thousand."
   },
   "objectives": [
    {
     "t": "Tell the three clacks apart: outside, groin, inside the joint",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the pain, not the noise",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the hips that don't clack harmlessly",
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
   "intro": "<p><b>Clack at the outer left hip for two years, painful for five weeks.</b> <b>Taekwondo; training doubled in October.</b> No fall. Lying on that side hurts.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE: outside, groin, deep inside (put a finger on it); can he make it happen?; since when does it HURT; lying on that side; CATCHES, LOCKS, gives way (something INSIDE!); fall; training: how much more; NIGHT pain, fever, limp; cortisone, much ara (dead hip bone); hip trouble as a baby; lump in the groin; back; under 16 (growth plate)?",
       "a": "<b>Outside, he shows it with one finger; no catching, no locking; no fever, no night pain apart from lying on it; no cortisone, no ara.</b>",
       "k": "key",
       "min": 1,
       "why": "It clacked for two years without pain. The noise isn't new. The amount is.",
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
       "t": "LIE on the good side, bend and stretch the leg, your hand on the outer bone: does it JUMP?; press: does it stop?; band tight (the leg doesn't sink down)?; GROIN: lower the bent leg to straight: does it clunk?; turn the hip INWARDS: limited, painful?; stand on one leg: does the pelvis drop?; leg length, walk, knee",
       "a": "<b>The band jumps visibly and stops when you press; it's tight; outer bone tender; turning inwards free and painless; the pelvis drops a little on one leg.</b>",
       "k": "key",
       "min": 1,
       "why": "If your hand stops the clack, you've found the culprit. If turning inwards is free, the joint's innocent.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the pelvis, front and frog position",
       "tier": 1,
       "tat": 30,
       "a": "<b>Normal; both heads round and in place.</b>",
       "k": "key",
       "why": "Once, to be sure: growth plate, dead bone, loose piece, shallow socket.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound WHILE he moves",
       "tier": 1,
       "tat": 30,
       "a": "<b>The band jumps over the outer bone; a little fluid in the cushion beneath.</b>",
       "k": "key",
       "why": "The only picture that can see a clack. A still picture hears nothing.",
       "sec": "invest"
      },
      {
       "t": "MRI",
       "tier": 3,
       "tat": 2880,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "For catching, groin pain, night pain, or if nothing helps for months.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dislocated?",
     "q": "He makes it clack, you see it jump. The coach says: 'Dislocated.' What is it?",
     "sec": "glance",
     "teach": "OUTSIDE, visible = tendon BAND over the outer hip bone (the commonest). GROIN, more heard than seen, when the bent leg's lowered = ILIOPSOAS tendon (about half have something in the joint as well). DEEP, catches, locks = INSIDE: torn rim, loose piece. TRULY dislocated = a big accident, terrible pain, leg fixed. AGE 9–16 + limp + groin or KNEE pain: slipped growth plate: X-ray today, not one more step.",
     "options": [
      {
       "t": "A tendon band that jumps over the bone. The hip's in its place",
       "ok": true,
       "why": "The coach put his own hand on it. Then he believed it.",
       "ref": "Snapping hip syndrome chapter, glance (lateral: iliotibial band over the trochanter, visible), subtitle (types)"
      },
      {
       "t": "A dislocated hip: pull",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nobody walks into the clinic on a dislocated hip."
      },
      {
       "t": "Worn-out joint, at nineteen",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He turns it inwards freely and without pain. A worn joint can't do that."
      },
      {
       "t": "Only a noise: carry on as before",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The noise, yes. The pain since the double training, no."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look inside?",
     "multi": true,
     "q": "Which signs tell you that the trouble's INSIDE the joint or the bone, and needs a picture soon? Select all that apply.",
     "sec": "ddx",
     "teach": "INSIDE the joint: CATCHES, LOCKS, gives way; pain in the GROIN; turning INWARDS limited or painful: torn rim, loose piece, bone that knocks: X-ray, then MRI (with contrast in the joint). BONE: NIGHT pain, limp, runner with little food: stress fracture; cortisone or much ARA: dead hip head: MRI. FEVER + won't move = pus in the joint: today. CHILD who limps: X-ray in two directions. LUMP in the groin: hernia.",
     "options": [
      {
       "t": "It catches or locks",
       "ok": true,
       "why": "A belt jumps. A loose piece gets stuck.",
       "ref": "Snapping hip syndrome chapter, subtitle (intra-articular: labral tear, loose body), invest (MR arthrography)"
      },
      {
       "t": "Turning the leg inwards is limited or hurts in the groin",
       "ok": true,
       "why": "That's the joint's own language.",
       "ref": "Snapping hip syndrome chapter, ddx (femoroacetabular impingement, labral tear, dysplasia)"
      },
      {
       "t": "Night pain, a limp, or cortisone and much ara in the history",
       "ok": true,
       "why": "Then it's about the bone, not about the noise.",
       "ref": "Snapping hip syndrome chapter, ddx; warning signs STANDARD"
      },
      {
       "t": "The clack can be heard across the hall",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Loud isn't dangerous. How it feels counts, not how it sounds."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six weeks",
     "q": "Six weeks until the team's chosen. It hurts when he kicks and when he lies on it. What's the plan?",
     "sec": "manage",
     "teach": "NO PAIN: explain, no treatment. PAIN: training down to HALF for 4–6 weeks (no kicks with that leg, no hills); STRENGTHEN the outer seat muscle (side plank, sideways steps with a rubber band) every other day; STRETCH band and hip flexor 3 × 30 seconds, twice a day; ice; IBUPROFEN 400 mg × 3 with food for 5–7 days only. BACK in small steps; pain up to 3 of 10 is allowed. TIME: weeks to months; surgery's discussed after 6 months at the earliest.",
     "options": [
      {
       "t": "Halve the training, strengthen the outer hip, stretch, and come back in small steps",
       "ok": true,
       "why": "After five weeks it still clacked. It just didn't hurt any more.",
       "ref": "Snapping hip syndrome chapter, manage (conservative first), subtitle (activity modification, stretching, NSAIDs)"
      },
      {
       "t": "Three months without any sport",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then the muscle that has to hold the band is weaker too."
      },
      {
       "t": "Ibuprofen before every training so that he can keep up",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Switch off the warning lamp and drive on: stomach, kidneys, and a sorer cushion."
      },
      {
       "t": "Surgery before the team's chosen",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Afterwards six weeks to six months until he's back, and a weaker kick to begin with."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four months later",
     "q": "Four months later it still hurts, although he says he does the exercises. What's the next step?",
     "sec": "followup",
     "teach": "FIRST CHECK: have the exercises shown; look at the training diary; is the diagnosis still right (turn inwards, X-ray)? THEN ONE injection of cortisone + numbing under ultrasound into the CUSHION, never into the tendon: it calms, and proves the place. PHYSIOTHERAPY goes on. SURGERY after ≥ 6 months without success: lengthening the band by camera: it helps most; back to sport after 6 weeks to 6 months. INNER type: cutting the tendon can weaken lifting the leg for a long time.",
     "options": [
      {
       "t": "Have him show the exercises, then one injection into the cushion under ultrasound",
       "ok": true,
       "why": "He'd only been stretching. The strengthening he'd found 'boring'.",
       "ref": "Snapping hip syndrome chapter, glance (at least 6 months of stretching, activity modification and injection before release)"
      },
      {
       "t": "An injection every two weeks until it's quiet",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Cortisone makes tendons brittle."
      },
      {
       "t": "Cut the band now",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It's too early, and nobody's looked whether he's training properly."
      },
      {
       "t": "'You're too soft for this sport'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A sore cushion doesn't know what courage is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other clack",
     "q": "Dancer, 25: a dull clunk in the groin when she lowers her leg. For three months it catches as well, and turning inwards hurts. What do you do?",
     "sec": "scenarios",
     "teach": "GROIN + CATCHES + turning inwards hurts = tendon of the hip flexor AND perhaps a torn RIM of the socket (about half of the inner type have something in the joint). X-RAY pelvis (shallow socket, bone that knocks), ULTRASOUND while moving, MRI with contrast in the joint. TREAT: no deep bending, strengthen trunk and hip, one injection to find the place; keyhole surgery on the joint when it catches and training doesn't help. DON'T just cut the tendon.",
     "options": [
      {
       "t": "Not only a tendon: X-ray, ultrasound while moving, and an MRI of the joint",
       "ok": true,
       "why": "The rim of the socket was torn, over two centimetres.",
       "ref": "Snapping hip syndrome chapter, glance (anterior: iliopsoas, often with an intra-articular lesion), invest"
      },
      {
       "t": "The same as with him: outer band, side planks, done",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Same noise, other side of the hip."
      },
      {
       "t": "Cut the tendon in the groin",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then she can hardly lift the leg, and the rim's still torn."
      },
      {
       "t": "'It's normal for dancers'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The clunk, perhaps. The catching isn't."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Listens to the hip.</b></li><li>Outside and visible: the band. Groin: the tendon of the hip flexor. Catches: inside the joint.</li><li>No pain: explain, don't treat. Pain: halve the training, strengthen, come back in small steps.</li><li>One injection at most, into the cushion. Surgery after six months at the earliest.</li><li>Night pain, fever, limp, a child, or cortisone: that's another hip. Picture today.</li></ul>"
  });

  add({
   "id": "the-sore-nostril-47f",
   "chapter": "nasal-vestibulitis",
   "chapterTitle": "Nasal vestibulitis and nasal furunculosis",
   "title": "The sore nostril",
   "teaser": "A crust in the nose. She picks it off, it bleeds, it comes back. For a year. 'A trifle,' she says, and is ashamed to be sitting here. Now the tip of her nose is red and fat and throbs, and in the mirror she's seen a yellow head. Tomorrow's her niece's wedding. Her sister's offered to squeeze it out. She's good at that.",
   "specialty": "Ear, nose and throat",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Leaves the Pimple Alone",
   "diagnosis": "Inflamed nostril with a boil (nasal vestibulitis and furuncle, Staphylococcus aureus)",
   "patient": "Woman, 47 years, 62 kg",
   "setting": "Primary Health Centre, Ura",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "82",
    "BP": "124/78",
    "SpO2": "96%",
    "RR": "14"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "The entrance of the nose is skin, with hairs, and at every hair there lives a germ that waits for a scratch. A fingernail's enough. Usually a crust comes of it, sometimes a boil. That would be a trifle if it weren't sitting just there. The veins of the nose and the upper lip have hardly any valves. Blood can flow backwards, past the eye, into a lake at the base of the brain. If you squeeze, you decide which way the pus goes. That's why there's no brave way of treating this pimple. Only a patient one."
   },
   "objectives": [
    {
     "t": "Treat a sore nostril properly, and never squeeze",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the signs that mean hospital tonight",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop it from coming back, and distrust the crust that never heals",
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
   "intro": "<p><b>Crusts in the right nostril for a year; for three days red, swollen, painful.</b> <b>A small yellow head just inside.</b> She picks at it. Sees normally, no headache.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when, one side or both; PICKS, plucks hairs, blows a lot (hay fever), nose ring, nose spray, oxygen tube; SUGAR, immune weak, cancer medicine; boils elsewhere, at home?; squeezed already?; FEVER, HEADACHE, double vision, eye swollen (EMERGENCY!); BLOCKED both sides (pus in the middle wall); nosebleeds, bad smell, hole in the palate, numb; leprosy, TB contact; allergy to antibiotics",
       "a": "<b>Only the right side; picks at it while watching television; two boils on the thigh this year; nobody's squeezed yet; no headache, sees normally; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Three staphylococcus stories in one year. The nose is their home address.",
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
       "t": "NOSE with a light: crust, crack, boil, soft swelling of the MIDDLE wall?; tip red, how far (lip, cheek)?; press gently; EYES: lid, pushed forward, movement in all directions, pupils, SEES?; forehead numb?; neck stiff; nodes; skin elsewhere; temperature",
       "a": "<b>Boil 6 mm just inside the right nostril; tip red, cheek and lip free; middle wall straight; eyes move freely, sight good; neck supple.</b>",
       "k": "key",
       "min": 1,
       "why": "Red up to the tip and no further. Draw round it with a pen: tomorrow you'll see which way it's going.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Finger-prick sugar",
       "tier": 1,
       "tat": 5,
       "a": "<b>9.8 mmol/L (176 mg/dL), three hours after eating.</b>",
       "k": "key",
       "why": "Not a diagnosis yet. But whoever keeps getting boils should have her HbA1c measured.",
       "sec": "invest"
      },
      {
       "t": "Swab from the nose or from pus",
       "tier": 1,
       "tat": 4320,
       "a": "<b>Staphylococcus aureus; cloxacillin works.</b>",
       "k": "key",
       "why": "With boils that keep coming back it pays: MRSA needs other tablets.",
       "sec": "invest"
      },
      {
       "t": "HbA1c",
       "tier": 1,
       "tat": 1440,
       "a": "<b>6.9%.</b>",
       "k": "key",
       "why": "Diabetes, if a second test confirms it. The nose has found it.",
       "sec": "invest"
      },
      {
       "t": "CT",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed today.</b>",
       "k": "key",
       "why": "At once, with contrast and veins, if the eye swells or fever and headache come.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Squeeze?",
     "q": "A yellow head, a wedding tomorrow, a sister with clever fingers. What do you say?",
     "sec": "glance",
     "teach": "NEVER SQUEEZE, never prick, never pluck: triangle from the bridge of the nose to the corners of the mouth: its veins lead past the EYE into the BRAIN. WARM damp cloth 10–15 min, 3–4 × a day: opens by itself. MARK the redness with a pen. CUT only if it's soft and full of pus, by somebody experienced, under antibiotic cover. MAKE-UP and picking: no. HANDS washed. PARACETAMOL.",
     "options": [
      {
       "t": "'Nobody squeezes. Warm cloths, medicine, and tomorrow you go with a red nose'",
       "ok": true,
       "why": "She went. In the photos she's laughing, half turned to the left.",
       "ref": "Nasal vestibulitis chapter, glance (never squeeze; warm compresses), subtitle (danger triangle)"
      },
      {
       "t": "'Quickly, with clean fingers'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Clean fingers press just as hard backwards."
      },
      {
       "t": "A small cut with a needle, then it's over",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "As long as it's hard, there's nothing to let out. Only something to push in."
      },
      {
       "t": "'It'll go by itself, off you go'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Red and throbbing up to the tip: a cream isn't enough any more, nothing even less."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you prescribe?",
     "q": "Boil, tip of the nose red, 37.4 °C, no allergy. What does she get?",
     "sec": "manage",
     "teach": "ONLY CRUST: MUPIROCIN 2% (or fusidic acid) 2–3 × a day for 5–7 days, then petroleum jelly. BOIL or red skin around it: + TABLETS against staphylococcus for 5–7 days: CLOXACILLIN 500 mg × 4 (or CEFALEXIN 500 mg × 3–4). MRSA likely (boils in the family, no better): co-trimoxazole 960 mg × 2 or doxycycline 100 mg × 2. PENICILLIN allergy: clindamycin 300 mg × 4. LOOK AGAIN after 24–48 h. Amoxicillin alone: most staphylococci laugh at it.",
     "options": [
      {
       "t": "Cloxacillin 500 mg four times a day for a week, mupirocin into the nose, and look again tomorrow",
       "ok": true,
       "why": "The pen line held. The day after, the redness had moved in from it.",
       "ref": "Nasal vestibulitis chapter, subtitle (topical mupirocin; oral anti-staphylococcal antibiotic for a furuncle), glance"
      },
      {
       "t": "Amoxicillin 500 mg three times a day",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Most staphylococci open that lock without trying."
      },
      {
       "t": "Cortisone cream, it's so swollen",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It feeds the germs and hides them."
      },
      {
       "t": "Only a nose spray for a blocked nose",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It dries out the skin and leaves the boil in peace."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight to hospital",
     "multi": true,
     "q": "What do you write on her slip under 'then come at once, even in the night'? Select all that apply.",
     "sec": "complications",
     "teach": "CLOT in the BRAIN VEIN (cavernous sinus): FEVER + HEADACHE, lid swollen, eye PUSHED FORWARD, DOUBLE vision, then the OTHER eye. ORBIT: pain on moving the eye. MIDDLE WALL: both nostrils blocked by a soft red swelling: pus eats the cartilage within days: open it today. THEN: cultures, CLOXACILLIN 2 g × 6 i.v. (MRSA: vancomycin) + CEFTRIAXONE 2 g × 2 + METRONIDAZOLE 500 mg × 3, CT/MRI with veins, transfer. Even treated 1–3 of 10 die.",
     "options": [
      {
       "t": "Fever with headache, or a swollen eyelid",
       "ok": true,
       "why": "The way past the eye is short.",
       "ref": "Nasal vestibulitis chapter, glance (admit urgently: fever with facial spread, eye signs or headache)"
      },
      {
       "t": "She sees double, or one eye stands out",
       "ok": true,
       "why": "The nerves of the eye run through that very lake.",
       "ref": "Nasal vestibulitis chapter, subtitle (cavernous sinus thrombosis: proptosis, ophthalmoplegia)"
      },
      {
       "t": "Both nostrils suddenly blocked, with something soft in the middle",
       "ok": true,
       "why": "Pus in the middle wall: without draining, the nose falls in.",
       "ref": "Nasal vestibulitis chapter, subtitle (septal abscess needs drainage)"
      },
      {
       "t": "The crust bleeds a little when it comes off",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "That's allowed. Jelly on it, fingers away."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why always me?",
     "q": "The boil's healed. 'This is the third this year. Why always me?' What do you do now?",
     "sec": "followup",
     "teach": "RECURRENT: 1. CAUSE: HbA1c (hers: 6.9%: repeat it, treat it), eczema, HIV if there's a reason, picking. 2. CLEAR THE HOME: MUPIROCIN into BOTH nostrils 2 × a day + CHLORHEXIDINE 4% wash daily, hair too, for 5 days, everybody with boils in the house at the SAME time. 3. OWN towel, sheets hot, nails short. 4. JELLY in the evening; spray for hay fever aimed outwards, not at the middle wall. NOT: tablets for months.",
     "options": [
      {
       "t": "Repeat the sugar test and treat it, five days of mupirocin into both nostrils with chlorhexidine washing, own towel, short nails",
       "ok": true,
       "why": "'And in front of the television I knit now,' she said.",
       "ref": "Nasal vestibulitis chapter, glance (decolonise recurrent cases), subtitle (nasal mupirocin, chlorhexidine body wash, check glucose)"
      },
      {
       "t": "Cloxacillin all year round as a precaution",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The germs learn. And the diabetes stays undiscovered."
      },
      {
       "t": "'Bad luck'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Three boils and 6.9% aren't bad luck."
      },
      {
       "t": "Pluck the nose hairs, then there's nothing left to infect",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Every plucked hair leaves an open door."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The crust that stays",
     "q": "Man, 52: for four months a crust on ONE side, foul smell, bleeding, half the nose numb. Four courses of antibiotics. Now there's a hole in the palate. What do you do?",
     "sec": "scenarios",
     "teach": "ONE-SIDED + longer than 4–6 weeks + smells, bleeds, numb, HOLE = not a crust any more: LYMPHOMA (NK/T, commoner in Asia), skin CANCER, TB, LEPROSY, vasculitis (GPA: kidneys, lungs, ANCA), fungus (diabetes: hours!), leishmaniasis, cocaine. CAMERA + SEVERAL DEEP samples from the living edge: dead crust shows nothing; tell the lab 'lymphoma?'; a sample for TB and fungus as well. NEGATIVE and it grows: AGAIN. NO cortisone before.",
     "options": [
      {
       "t": "Look with a camera and take several deep samples from the living edge, more than once if necessary",
       "ok": true,
       "why": "The first sample was 'dead tissue'. The second had the name.",
       "ref": "Nasal vestibulitis chapter, ddx; NK/T-cell lymphoma mistaken for infection: BMJ Case Reports 2021 and 2025; biopsy advice STANDARD"
      },
      {
       "t": "A fifth course, broader",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Four have shown that it isn't a germ of that kind."
      },
      {
       "t": "Close the hole in the palate with a flap",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "On living tumour nothing grows."
      },
      {
       "t": "Mupirocin and petroleum jelly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "For a crust, yes. This is a hole."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Leaves the pimple alone.</b></li><li>Nose and upper lip: never squeeze. The veins lead past the eye into the brain.</li><li>Crust: mupirocin. Boil or redness: tablets against staphylococcus as well, and look again tomorrow.</li><li>Headache, swollen lid, double vision, both sides blocked: hospital tonight.</li><li>It keeps coming back: sugar, five days of clearing the home. One-sided for months: deep sample.</li></ul>"
  });

  add({
   "id": "six-metres-in-the-dark-58m",
   "chapter": "small-bowel-tumours",
   "chapterTitle": "Small bowel tumours",
   "title": "Six metres in the dark",
   "teaser": "Three times in two years his blood's run low, and three times iron has filled it up again. The camera from above: fine. The camera from below: fine. 'Worms,' said the first doctor. 'Diet,' said the second. 'Piles,' said the third. Nobody's asked what lies between the two cameras. It's about six metres. And two hours after eating it rumbles there like a cart on a bad road.",
   "specialty": "Gut and blood",
   "hue": 186,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks Between the Cameras",
   "diagnosis": "Cancer of the upper small bowel (jejunal adenocarcinoma)",
   "patient": "Man, 58 years, 60 kg",
   "setting": "Medical ward, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "96",
    "BP": "118/70",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Between the last corner that the camera reaches from above and the first it reaches from below lie several metres of bowel that hardly anyone looks at. Tumours are rare there: fewer than one in twenty of all bowel tumours. But when one sits there, it sits quietly. The food's still liquid and squeezes past for a long time. It bleeds in drops that nobody sees. The blood knows it first: the iron keeps running out. Whoever only refills the iron silences the only witness."
   },
   "objectives": [
    {
     "t": "Recognise when iron deficiency means: look further",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the right picture, and don't let a capsule get stuck",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the find: surgery, sample, family",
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
   "intro": "<p><b>Lack of iron for the third time; stomach and large bowel examined with the camera: normal.</b> <b>Cramps and loud rumbling two hours after meals for five months, 5 kg lost.</b> No black stools seen, no painkillers.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "IRON: how often, did it rise on tablets, how fast did it fall again; STOOL black, red; CRAMPS after eating, how long after, vomiting, rumbling, wind stuck (NARROW!); weight; diarrhoea, flushing (hormone tumour); PAINKILLERS (ibuprofen!), blood thinner; blood in the urine; meat, tea; donor; stomach operation; Crohn, COELIAC; polyps or bowel/womb cancer in the FAMILY; radiation; skin melanoma earlier; TB contact",
       "a": "<b>Iron works, and three months after stopping it's gone again; cramps, sometimes vomiting in the evening; no ibuprofen; his mother had cancer 'of the womb' at 49.</b>",
       "k": "key",
       "min": 1,
       "why": "Iron goes in and disappears again: it's bleeding somewhere. And keep the mother's cancer at 49 in mind.",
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
       "t": "PALE; belly: loops stand out, high-pitched rumbling, lump, liver; dark spots on LIPS and fingers (polyps); rash on the elbows (coeliac); finger in the back passage; nodes above the left collarbone; scars (melanoma cut out?); swelling of the legs; weight",
       "a": "<b>Pale; one loop stands out for a moment and rumbles loudly, then calm; no lump; no spots on the lips; no nodes; stool brown.</b>",
       "k": "key",
       "min": 1,
       "why": "A loop that stands out is fighting against something narrow. That decides which test must NOT come first.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, ferritin",
       "tier": 1,
       "tat": 120,
       "a": "<b>Hb 7.9; MCV 66; ferritin 6.</b>",
       "k": "key",
       "why": "Empty for the third time. In a man that's bleeding until the opposite's proved.",
       "sec": "invest"
      },
      {
       "t": "Were the cameras complete? Read the reports",
       "tier": 1,
       "tat": 30,
       "a": "<b>Stomach: duodenum with samples, no coeliac, no Helicobacter. Large bowel: seen as far as the last part of the small bowel, clean.</b>",
       "k": "key",
       "why": "A normal finding is only as good as its report. These two are good.",
       "sec": "invest"
      },
      {
       "t": "Coeliac blood test, urine for blood, stool for worms",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "Three cheap questions before an expensive one.",
       "sec": "invest"
      },
      {
       "t": "CT of the small bowel with contrast drunk beforehand",
       "tier": 2,
       "tat": 120,
       "a": "<b>Narrow ring 4 cm long in the upper small bowel, loop wide before it; two thick nodes; liver clean.</b>",
       "k": "key",
       "why": "That's where the cart gets stuck.",
       "sec": "invest"
      },
      {
       "t": "Lungs in the same CT; tumour marker CEA",
       "tier": 2,
       "tat": 120,
       "a": "<b>Lungs clean; CEA 7.</b>",
       "k": "key",
       "why": "The marker doesn't make the diagnosis. It's for later, for comparison.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Piles?",
     "q": "Hb 7.9 for the third time, both cameras normal, no ibuprofen. The third doctor said 'piles'. What do you say?",
     "sec": "glance",
     "teach": "IRON gone AGAIN after it was refilled, or not rising: SMALL BOWEL. CAUSES: vessel knots (old, heart valve, kidney), IBUPROFEN sores, Crohn, COELIAC, hookworm, TUMOUR. BEFORE: were the cameras complete, duodenum sampled? urine for blood? AGE > 50 + weight + cramps: soon. FEWER than 1 in 20 bowel tumours are here: hormone cells (commonest), adenocarcinoma, lymphoma, GIST. PILES drip red; they hardly ever empty the iron stores.",
     "options": [
      {
       "t": "'Between the two cameras lie six metres. That's where we look now'",
       "ok": true,
       "why": "'I've been telling them it rumbles there,' he said. For five months.",
       "ref": "Small bowel tumours chapter, glance (iron deficiency after normal gastroscopy and colonoscopy), subtitle; BSG guideline 2021 (small bowel when iron deficiency returns)"
      },
      {
       "t": "Iron for a year, then we'll see",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The iron rises, the tumour grows, and everybody's satisfied."
      },
      {
       "t": "Operate on the piles",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They're there and they're innocent."
      },
      {
       "t": "Both cameras again in a year",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "The same corners, with the same light."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The capsule",
     "q": "The colleague wants to order a capsule with a camera. But he has cramps, and a loop stood out. What do you do first?",
     "sec": "invest",
     "teach": "CAPSULE sees the inside best, but it gets STUCK where it's NARROW: about 2 in 100 overall, with tumours up to 10 × more often. CRAMPS after meals, vomiting, wide loop, Crohn, radiation, much ibuprofen: FIRST CT or MR with contrast drunk beforehand, or a test capsule that dissolves. BLEEDING without cramps: capsule is the first choice. THEN enteroscopy: sample, ink mark. IT'S STUCK: watch, no MRI!, fetch it with a scope or by surgery.",
     "options": [
      {
       "t": "CT of the small bowel first: a capsule could get stuck in the narrow place",
       "ok": true,
       "why": "It'd have been stuck there. Four centimetres long, a finger wide.",
       "ref": "Small bowel tumours chapter, glance (CT or MR enterography, or capsule if no stricture); retention figures: narrative review 2024 (PMC10813471)"
      },
      {
       "t": "The capsule tomorrow, it's modern",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Modern, and then it's stuck in front of the tumour."
      },
      {
       "t": "A barium enema",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It looks into the wrong end."
      },
      {
       "t": "Open the belly and look",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "With a picture you know beforehand where to cut."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the knife",
     "multi": true,
     "q": "Narrow ring, two thick nodes, liver and lungs clean. What belongs to a good operation? Select all that apply.",
     "sec": "manage",
     "teach": "BEFORE: iron into the VEIN or blood (Hb 7.9 + surgery): one unit, then look; feed him, potassium, clot prevention; surgeon who does bowel cancer. OPERATION: the piece with a margin AND its fan of vessels: ≥ 8 lymph nodes; feel the WHOLE bowel from end to end, look at the liver. DUODENUM: a bigger operation (Whipple), abroad. AFTER: MMR test of the tumour; nodes hit: chemotherapy about 6 months (the proof is thin: decide with him). NOT possible: bypass, stent.",
     "options": [
      {
       "t": "Remove the piece together with its lymph nodes, and feel the whole bowel",
       "ok": true,
       "why": "Eleven nodes, two of them hit. Whoever doesn't take them doesn't know.",
       "ref": "Small bowel tumours chapter, glance (surgery for localised disease); number of nodes STANDARD (NCCN: at least 8)"
      },
      {
       "t": "Fill up his blood before the operation",
       "ok": true,
       "why": "With 7.9 there's no reserve left on the table.",
       "ref": "Small bowel tumours chapter, manage; blood management STANDARD"
      },
      {
       "t": "Have the tumour tested for a repair fault (MMR)",
       "ok": true,
       "why": "His mother, 49, 'womb'. The test asks the family question.",
       "ref": "Small bowel tumours chapter, subtitle (inherited syndromes); test STANDARD (NCCN)"
      },
      {
       "t": "Only make a hole, take a sample, close again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then he's got a scar, a tumour, and a narrow place."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mother's cancer",
     "q": "The tumour lacks a repair protein (MSH2). His mother had womb cancer at 49. He's got two daughters, 30 and 27. What does that mean?",
     "sec": "populations",
     "teach": "REPAIR FAULT (MMR) + family = LYNCH: gene test for HIM, then for brothers, sisters and CHILDREN (each 1 in 2). CARRIERS: large-bowel camera every 1–2 years (Europe: 2–3) from 25, for some genes from 35; women: bleeding = sample from the womb at once, talk about removing womb and ovaries after the family's complete; ASPIRIN after advice. TREATMENT: such tumours answer to IMMUNE therapy. TALK first, then test: nobody has to. OTHERS: polyps + spots on the lips = Peutz–Jeghers; hundreds of polyps = FAP.",
     "options": [
      {
       "t": "Offer him a gene test with a talk, then his daughters: carriers get a camera every one to two years",
       "ok": true,
       "why": "The elder daughter had a polyp. It's out.",
       "ref": "Small bowel tumours chapter, subtitle (FAP and other syndromes), populations; Lynch care STANDARD (US guidance: every 1–2 years for MSH2; EHTG/ESCP 2021: every 2–3 years, from 25)"
      },
      {
       "t": "'Bad luck, it doesn't concern the children'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It concerns each of them, one to two."
      },
      {
       "t": "Operate on both daughters as a precaution",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "First the test. Half of them have nothing at all."
      },
      {
       "t": "Don't mention it, he's got enough worries",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The worry's a camera date. Silence is a tumour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The telescope",
     "q": "Woman, 63: cramps, vomiting, CT: one piece of small bowel has slipped into the next, like a telescope. Four years ago a melanoma was cut from her leg. The houseman: 'With children we blow air in from below.' And now?",
     "sec": "scenarios",
     "teach": "ADULT + bowel slipped into itself: in most there's a LEAD POINT: tumour, polyp, METASTASIS (MELANOMA loves the small bowel), lymphoma. So: SURGERY, remove the piece, don't blow or push. CHILD 3 months–3 years: mostly without a tumour: air or water enema. SHORT slipping seen by chance on a CT, no wide loop, no lump: often harmless: repeat the picture. BEFORE: drip, stomach tube, potassium, ceftriaxone + metronidazole if it's strangled. MELANOMA: brain and lung pictures, BRAF, immune therapy.",
     "options": [
      {
       "t": "Operate and remove the piece: in adults there's usually a lump at the tip",
       "ok": true,
       "why": "At the tip sat a black nodule. The leg had sent it, four years late.",
       "ref": "Small bowel tumours chapter, glance (adult intussusception), ddx (metastases); adult rule STANDARD"
      },
      {
       "t": "Air enema as with children",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It presses on a tumour that has to come out."
      },
      {
       "t": "Wait: it often slips back by itself",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In children sometimes. With vomiting and a wide loop, no."
      },
      {
       "t": "Laxative",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Against a telescope with a lump in it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks between the cameras.</b></li><li>Iron keeps running out, both cameras normal: the small bowel's turn. Don't just refill.</li><li>Cramps after eating or a wide loop: CT first. A capsule gets stuck where it's narrow.</li><li>Surgery with lymph nodes, test for the repair fault, and ask about the family.</li><li>Adult with bowel slipped into itself: there's a lump at the tip. Surgery, not air.</li></ul>"
  });
})();
