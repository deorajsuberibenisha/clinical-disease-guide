/* Clinical Quest cases, set 536 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "he-sleeps-in-the-armchair-59m",
   "chapter": "diaphragm-paralysis",
   "chapterTitle": "Diaphragm paralysis and weakness",
   "title": "He sleeps in the armchair",
   "teaser": "He hasn't lain in bed for five months. 'Heart,' says everybody, and gives water tablets. The heart ultrasound is perfect. He gets no air in the bath either, as soon as the water reaches his belly. Lay him down, and look at his belly.",
   "specialty": "Chest medicine / Neurology",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watch the Belly Breathe",
   "diagnosis": "Weakness of both diaphragms (inflammation of the arm and phrenic nerves)",
   "patient": "Man, 59 years, 78 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "94% sitting",
    "RR": "24",
    "Pulse": "92",
    "BP": "132/80"
   },
   "start": 55,
   "target": 70,
   "decay": {
    "grace": 70,
    "every": 5,
    "drop": 3,
    "why": "He stops breathing properly night after night. A small sleeping tablet or too much oxygen could be the last push."
   },
   "objectives": [
    {
     "t": "Think of the muscle when heart and lungs are clear",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it with a simple change of position",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Help his nights, and look for the cause",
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
   "intro": "<p><b>Breathless as soon as he lies down, within a minute.</b> Mornings <b>headache, by day he falls asleep over his tea</b>. Lungs clear, <b>legs slim</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How quickly after lying down; water, bending over; morning headache, sleepy, muddled; how it began: PAIN in neck/shoulder?; weak arms, swallowing, speech, twitching muscles; operation on heart/neck, chest tube, injection into the neck; accident; diabetes; family; sleeping tablets",
       "a": "<b>Began with ten days of terrible pain in both shoulders, afterwards thin upper arms; no operation; swallows and speaks well; takes diazepam to sleep.</b>",
       "k": "key",
       "min": 1,
       "why": "Terrible shoulder pain, then weakness: inflammation of the nerve plexus. The breathing nerve can be hit too.",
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
       "t": "Lay him FLAT for one minute (someone beside him): belly out or IN when breathing in?; neck muscles; count in one breath; cough; shoulder blades, arms, tongue, twitching; heart, legs",
       "a": "<b>When breathing in, his belly sinks IN; SpO₂ lying 85%; counts to 14; right shoulder blade sticks out; tongue calm.</b>",
       "k": "key",
       "min": 1,
       "why": "Belly in when breathing in: the diaphragm doesn't pull, it's being pulled.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound, BNP",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both normal.</b>",
       "k": "key",
       "why": "So the heart isn't guilty, and the water tablets are superfluous.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>Both halves stand high, 'poorly breathed in'.</b>",
       "k": "key",
       "why": "If BOTH are high it's easily taken for a poor picture.",
       "sec": "invest"
      },
      {
       "t": "Lung capacity sitting AND lying",
       "tier": 1,
       "tat": 15,
       "a": "<b>Sitting 58%, lying 27% of normal.</b>",
       "k": "key",
       "why": "A fall of over 30% on lying down: both sides weak.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the diaphragm while sniffing",
       "tier": 1,
       "tat": 15,
       "a": "<b>Thin, hardly moves, right upwards.</b>",
       "k": "key",
       "why": "At the bedside, without radiation.",
       "sec": "invest"
      },
      {
       "t": "Blood gas in the morning",
       "tier": 1,
       "tat": 5,
       "a": "<b>CO₂ 58, bicarbonate 33.</b>",
       "k": "key",
       "why": "For months he's breathed too little at night: headache and sleepiness.",
       "sec": "invest"
      },
      {
       "t": "Nerve test of the arms and the breathing nerve; CT of neck and chest",
       "tier": 2,
       "tat": 60,
       "a": "<b>Fits an inflammation; no tumour; no motor neurone disease.</b>",
       "k": "key",
       "why": "The cause decides on the outlook.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why lying down",
     "q": "Breathless as soon as he lies down, but heart and lungs are clear. What do you do next?",
     "sec": "pearls",
     "teach": "Orthopnoea: heart, COPD, belly water, OBESITY, DIAPHRAGM. Within a minute + in water + belly sinks in = diaphragm. Test: lung capacity sitting/lying, ultrasound. A normal-looking X-ray excludes nothing if BOTH.",
     "options": [
      {
       "t": "Lay him flat, look at his belly as he breathes in, and measure the lung capacity sitting and lying",
       "ok": true,
       "why": "One minute, and everybody on the ward round falls silent.",
       "ref": "Diaphragm paralysis chapter, glance, presentation, scenarios and pearls"
      },
      {
       "t": "Double the water tablet",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "There's no water in his lungs to drive out."
      },
      {
       "t": "It's his nerves",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It was indeed nerves, only the breathing ones."
      },
      {
       "t": "Inhaler and see",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Bronchi don't care about bath water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His tablet at night",
     "q": "He takes diazepam to sleep, and the nurse wants to give 10 litres of oxygen. What do you say?",
     "sec": "manage",
     "teach": "CO₂ 58 = pump failure, not lung. Sedatives/opioids: STOP (diazepam: taper over 1–2 weeks if long). Oxygen: only to 88–92%, together with BREATHING HELP. High oxygen alone: CO₂ rises, unconscious.",
     "options": [
      {
       "t": "No sedative, just enough oxygen for 88–92%, and a breathing mask machine tonight, for it's the pump that is failing",
       "ok": true,
       "why": "Air must be moved, not only enriched.",
       "ref": "Diaphragm paralysis chapter, glance, manage and pearls (hypoventilation); oxygen target STANDARD"
      },
      {
       "t": "Both good: he should finally sleep",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could be his last sleep."
      },
      {
       "t": "Morphine against the breathlessness",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It'd slow what's too slow."
      },
      {
       "t": "Neither, let him sit until he's better",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "His CO₂ would keep rising."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which cause",
     "q": "Terrible shoulder pain, then thin arms, then breathless. What caused it?",
     "sec": "presentation",
     "teach": "Neuralgic amyotrophy: pain days–weeks → weakness of shoulder/arm ± phrenic nerve. Others: heart operation (cold, vein graft), neck tumour/lung tip, neck injury, block injection, MOTOR NEURONE (twitching, tongue), muscle disease (Pompe), Guillain–Barré, lupus. Sudden + swallowing: ward today.",
     "options": [
      {
       "t": "An inflammation of the arm nerves, which also hit the breathing nerves. A tumour and motor neurone disease have been excluded",
       "ok": true,
       "why": "First pain, then weakness: this order betrays it.",
       "ref": "Diaphragm paralysis chapter, glance, ddx and invest; cause pattern STANDARD"
      },
      {
       "t": "Too much work in the fields",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No spade paralyses a diaphragm."
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 59 one breathes lying down."
      },
      {
       "t": "Asthma since childhood",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then he'd whistle, not sink in."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Will it return",
     "q": "He asks: 'Will I ever sleep in bed again?' What do you say?",
     "sec": "manage",
     "teach": "With the mask: from the first weeks. Nerve: 1–2(–3) years, often in part. Night ventilation in the meantime. One side + still breathless after 1–2 years: operation (plication: folds it tight). Breathing training, weight. After a heart operation: mostly months.",
     "options": [
      {
       "t": "'With the mask probably this very week. The nerve itself needs one to two years, often it recovers in part'",
       "ok": true,
       "why": "On the third night he sends a photo of his bed.",
       "ref": "Diaphragm paralysis chapter, glance, manage, populations and scenarios; recovery time STANDARD"
      },
      {
       "t": "'No, never'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For many the nerve does recover, at least in part."
      },
      {
       "t": "'In a week everything's gone'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Nerves grow a millimetre a day."
      },
      {
       "t": "'Only with an operation tomorrow'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "One waits a year or more with it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At home",
     "multi": true,
     "q": "What does he need for home, and when must he come? Select all.",
     "sec": "manage",
     "teach": "Mask every night, reserve battery (power cuts!), family trained. Vaccines (flu, pneumococcus, COVID): cough is weak. Each cold: earlier. Card: 'No sedative, no muscle relaxant without ventilation.' Alarm: muddled, CO₂ headache returns, can't speak a sentence. Capacity every 3 months.",
     "options": [
      {
       "t": "Mask every night, a plan for power cuts, and his wife knows how to use it",
       "ok": true,
       "why": "In his valley the power fails twice a week.",
       "ref": "Diaphragm paralysis chapter, glance and manage (NIV); home plan STANDARD"
      },
      {
       "t": "Vaccinations, and come early with any cold: his cough is weak",
       "ok": true,
       "why": "He can't bring the phlegm up.",
       "ref": "Diaphragm paralysis chapter, complications; vaccines STANDARD"
      },
      {
       "t": "A card for every anaesthetist and dentist: no sedative without breathing help",
       "ok": true,
       "why": "A small injection could stop his breathing.",
       "ref": "Diaphragm paralysis chapter, pearls; card STANDARD"
      },
      {
       "t": "Swim every day",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In water he gets no air at all."
      },
      {
       "t": "Water tablets for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It was never the heart that failed him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Breathless within a minute of lying down, in water too, heart normal: diaphragm.</b></li><li>Belly sinks in on breathing in. Lung capacity sitting and lying.</li><li>Night mask. No sedatives, oxygen only to 88–92%.</li><li>Terrible shoulder pain, then weak: nerve inflammation. Exclude tumour and motor neurone disease.</li></ul>"
  });

  add({
   "id": "ten-kilos-in-a-week-44f",
   "chapter": "minimal-change-disease",
   "chapterTitle": "Minimal change disease (adults)",
   "title": "Ten kilos in one week",
   "teaser": "On Sunday her ring wouldn't go on. On Wednesday her eyes wouldn't open. Ten kilos of water in one week, without pain. The biopsy under the microscope: 'normal'. That's no contradiction. It is the name.",
   "specialty": "Kidney medicine",
   "hue": 186,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Normal Under the Microscope",
   "diagnosis": "Minimal change disease set off by a painkiller",
   "patient": "Woman, 44 years, 60 kg (dry weight)",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "118/74",
    "Pulse": "96",
    "Temp": "36.8 °C",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "In this swollen body the blood is thin on protein and thick with clotting. A clot, or an infection in the belly, is the real danger of the next weeks."
   },
   "objectives": [
    {
     "t": "Recognise a sudden protein leak",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Remove the trigger, and look for a hidden one",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the steroid long enough, and safely",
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
   "intro": "<p><b>Face, legs and belly swollen within a week, urine froths like beer.</b> She has been taking <b>naproxen for her back for two months</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How fast; froth, amount, colour; ALL painkillers, lithium, herbs, skin-lightening CREAMS (mercury!); infections; nodes, night sweat, weight BEFORE; diabetes, lupus signs; allergy; breath, chest or flank pain; TB; pregnancy; childhood",
       "a": "<b>Within seven days; naproxen 500 mg twice daily; no cream; no nodes; no diabetes; little urine.</b>",
       "k": "key",
       "min": 1,
       "why": "Creeping over months: think rather of other forms. In a week: this one.",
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
       "t": "Weight, girth; pressure lying/standing; lungs (water), belly (tender = infection?); calves, flank; skin: red, warm places; NODES everywhere; joints, rash",
       "a": "<b>70 kg; soft, thick pitting up to the back; belly full, not tender; no nodes; calves equal.</b>",
       "k": "key",
       "min": 1,
       "why": "Nodes: Hodgkin's lymphoma likes to hide behind this.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Protein/creatinine in urine; microscope",
       "tier": 1,
       "tat": 10,
       "a": "<b>9.8 g/g; hardly any blood cells.</b>",
       "k": "key",
       "why": "Much protein, no blood: the filter has become a sieve, not inflamed.",
       "sec": "invest"
      },
      {
       "t": "Albumin, cholesterol, creatinine, potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.6 g/dL; 392; 1.5; 4.6.</b>",
       "k": "key",
       "why": "Under 2.5 (above all under 2): clot danger.",
       "sec": "invest"
      },
      {
       "t": "Sugar, hepatitis B/C, HIV, syphilis, ANA, complement; TB, strongyloides",
       "tier": 1,
       "tat": 20,
       "a": "<b>All good; strongyloides positive.</b>",
       "k": "key",
       "why": "A worm that kills under steroid. Treat BEFORE it.",
       "sec": "invest"
      },
      {
       "t": "Kidney biopsy",
       "tier": 3,
       "tat": 60,
       "a": "<b>Light microscope: normal. Electron microscope: the little feet of the cells are gone.</b>",
       "k": "key",
       "why": "Adults need it: from the outside five diseases look alike.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Ten kilos in a week, 9.8 g of protein, no blood, albumin 1.6. What's happening?",
     "sec": "glance",
     "teach": "NEPHROTIC: protein > 3.5 g + albumin < 3 + swelling. Abrupt = minimal change; 10–15% in adults. Triggers: NSAID, lymphoma (Hodgkin), lithium, infection, allergy. Membranous: slower. Diabetes: years + eyes.",
     "options": [
      {
       "t": "Within days the kidney filter has begun to leak protein, probably because of the painkiller",
       "ok": true,
       "why": "The water follows the protein that's missing.",
       "ref": "Minimal change chapter, glance, presentation and pearls; share in adults STANDARD"
      },
      {
       "t": "Heart failure",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Neck veins flat, urine full of protein."
      },
      {
       "t": "Allergy to food",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It doesn't last a week, and doesn't froth."
      },
      {
       "t": "She eats too much salt",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Salt adds to it, but makes no protein leak."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the steroid",
     "q": "Before the first prednisolone tablet: what must be done?",
     "sec": "pearls",
     "teach": "Strongyloides +: ivermectin 200 µg/kg = 12 mg day 1 + 2 (again after 2 weeks). Hepatitis B, TB: exclude/protect. Stop naproxen for ever. Sugar, bones (calcium/D), stomach, PJP protection from ≥ 20 mg for > 4 weeks.",
     "options": [
      {
       "t": "Stop naproxen, ivermectin against the worm, and exclude TB and hepatitis B",
       "ok": true,
       "why": "Otherwise the steroid would open the door for the worm.",
       "ref": "Minimal change chapter, pearls (infection screen) and presentation; ivermectin dose STANDARD"
      },
      {
       "t": "Nothing, start today",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The worm would travel through the whole body."
      },
      {
       "t": "First take out the painful tooth, in a month",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "In a month she'll have a clot."
      },
      {
       "t": "Swap naproxen for ibuprofen",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It's the same trigger under another name."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The steroid",
     "q": "60 kg. How much prednisolone, and for how long?",
     "sec": "manage",
     "teach": "1 mg/kg DRY = 60 mg each morning (max 80), at least 4 weeks and until 2 weeks after the protein has gone (up to 16 weeks), THEN slowly down: ~6 months in all. Adults answer more slowly than children: don't give up after 4 weeks.",
     "options": [
      {
       "t": "60 mg every morning until the protein has gone, then slowly less, about six months altogether",
       "ok": true,
       "why": "Adults need patience: often 8 to 16 weeks.",
       "ref": "Minimal change chapter, glance, manage and pearls; 2-week rule STANDARD"
      },
      {
       "t": "60 mg for five days",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The swelling would be back at once."
      },
      {
       "t": "600 mg daily",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: her mind and sugar would derail."
      },
      {
       "t": "After four weeks no better: stop, it's useless",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In adults it often comes only then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Meanwhile",
     "q": "Albumin 1.6. What protects her until the steroid works?",
     "sec": "manage",
     "teach": "Salt < 5 g; furosemide 40–80 mg IV/orally twice (swollen bowel absorbs badly), −0.5–1 kg/day, creatinine! Clot: albumin < 2–2.5: enoxaparin 40 mg preventive (kidney). Fever/belly pain: puncture, antibiotic at once. Vaccines (not live). Statin. No infusion of albumin by routine.",
     "options": [
      {
       "t": "Little salt, water tablets with a weight goal of half to one kilo a day, and preventive enoxaparin",
       "ok": true,
       "why": "Slowly, for her vessels are emptier than her legs.",
       "ref": "Minimal change chapter, manage and drugs; targets and dose STANDARD"
      },
      {
       "t": "Three kilos a day, so it goes quickly",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Kidneys and pressure would collapse."
      },
      {
       "t": "Drink much to rinse the kidney",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would all go into her legs."
      },
      {
       "t": "As much protein as possible, 200 g a day",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It only runs through, and strains the filter."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It returns",
     "multi": true,
     "q": "In two of three adults it comes back. What do you give her for this? Select all.",
     "sec": "scenarios",
     "teach": "Dipstick at home: 1–2 × a week, with a cold daily; ≥ 3+ on 3 days = come (relapse). 1st relapse: steroid again, shorter. ≥ 2 in 6 months/≥ 4 (3) a year/dependent: tacrolimus, rituximab, cyclophosphamide, mycophenolate. No answer > 16 weeks: biopsy again (FSGS). Leg/chest/flank pain, fever: at once.",
     "options": [
      {
       "t": "Test strips for home, and come after three days in a row with 3+",
       "ok": true,
       "why": "She'll notice it before her ring does.",
       "ref": "Minimal change chapter, glance (relapse), scenarios; home testing STANDARD"
      },
      {
       "t": "Come at once with one thick leg, chest or flank pain, fever or belly pain",
       "ok": true,
       "why": "A clot and infection don't wait for the appointment.",
       "ref": "Minimal change chapter, presentation; safety net STANDARD"
      },
      {
       "t": "If it returns often: another drug instead of steroid for years",
       "ok": true,
       "why": "For her bones and her eyes there are better ways.",
       "ref": "Minimal change chapter, glance, manage and scenarios"
      },
      {
       "t": "Prednisolone 60 mg for five years as a precaution",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The cure would become a disease."
      },
      {
       "t": "Naproxen is all right again, now that she's healthy",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could be back within a week."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Swollen within days, frothy urine without blood: sudden protein leak. Ask about painkillers.</b></li><li>Nodes? Think of lymphoma. Before the steroid: worm, TB, hepatitis B.</li><li>Prednisolone 1 mg/kg until free of protein, then taper: about 6 months.</li><li>Low albumin = clot and infection danger. Test strips at home.</li></ul>"
  });

  add({
   "id": "the-stone-that-leaned-66f",
   "chapter": "mirizzi-syndrome",
   "chapterTitle": "Mirizzi syndrome",
   "title": "The stone next door",
   "teaser": "'Gallbladder out, forty minutes, tomorrow at eight.' But she's yellow. And the ultrasound shows no stone in the bile duct. So why is she yellow? Whoever doesn't ask this question may cut the bile duct through tomorrow at half past eight.",
   "specialty": "Surgery",
   "hue": 100,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Why Is She Yellow?",
   "diagnosis": "Mirizzi syndrome",
   "patient": "Woman, 66 years, 58 kg",
   "setting": "National referral hospital surgical ward",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "88",
    "BP": "128/76",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In front of the surgeon tomorrow there'll be a wall of scar. Behind it, a millimetre away, runs the most important tube in the belly."
   },
   "objectives": [
    {
     "t": "Not operate on anybody yellow without a reason",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the picture: wide above, narrow below",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know how to stop in time",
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
   "intro": "<p><b>Gallstones for years, now pain under the right ribs, yellow eyes, dark urine for ten days.</b> <b>On the list for a keyhole operation.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Attacks since when; yellow: course, itch, stool, urine; shivers, fever; weight, appetite (cancer?); earlier pancreatitis, operations, ERCP; blood thinner; how fit",
       "a": "<b>Colic for nine years; no shivers; weight steady; aspirin.</b>",
       "k": "key",
       "min": 1,
       "why": "Many years of attacks = much scar.",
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
       "t": "Eyes, scratch marks; right upper belly: pain on breathing in, lump?; liver; fever; signs of sepsis; nodes above the collar bone",
       "a": "<b>Yellow; tender, no lump; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever + yellow + pain: bile duct infection: first drain, then everything else.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Liver values, clotting",
       "tier": 1,
       "tat": 10,
       "a": "<b>Bilirubin 6.4; ALP 4 × normal; INR 1.4.</b>",
       "k": "key",
       "why": "Yellow from damming up; vitamin K is missing.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>Large stone in the neck of the gall bladder; duct ABOVE it 13 mm, BELOW it normal.</b>",
       "k": "key",
       "why": "That is the signature: pressed shut from outside.",
       "sec": "invest"
      },
      {
       "t": "MRCP",
       "tier": 2,
       "tat": 30,
       "a": "<b>Stone presses on the main duct; suspicion of a hole between the two.</b>",
       "k": "key",
       "why": "The map for the surgeon. It must be there BEFORE the cut.",
       "sec": "invest"
      },
      {
       "t": "ERCP",
       "tier": 2,
       "tat": 60,
       "a": "<b>Narrow place seen, stent laid; samples without cancer cells.</b>",
       "k": "key",
       "why": "Treats the yellow and shows the hole.",
       "sec": "invest"
      },
      {
       "t": "CA 19-9 (after draining)",
       "tier": 2,
       "tat": 10,
       "a": "<b>From 210 to 28.</b>",
       "k": "key",
       "why": "High when dammed up, whatever the cause. Judge it only afterwards.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tomorrow at eight",
     "q": "She's yellow, and on tomorrow's list. What do you do?",
     "sec": "pearls",
     "teach": "Yellow + gallstones: reason BEFORE operating: stone in the duct (most common), Mirizzi (~1% of operations), cancer (gall bladder/duct), pancreas. Bilirubin, ultrasound, MRCP. Take off the list, explain.",
     "options": [
      {
       "t": "Take her off the list and find out why she's yellow: an MRI of the bile ducts",
       "ok": true,
       "why": "A postponed operation is a small harm. A cut bile duct is a big one.",
       "ref": "Mirizzi chapter, glance, invest and pearls"
      },
      {
       "t": "Operate, then she won't be yellow any more",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Perhaps never well again."
      },
      {
       "t": "Antibiotics and discharge",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The stone stays where it presses."
      },
      {
       "t": "Wait until the yellow goes by itself",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It has been rising for ten days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The signature",
     "q": "The duct is wide ABOVE and normal BELOW, and in the gallbladder's neck sits a large stone. What does it mean?",
     "sec": "glance",
     "teach": "Mirizzi: stone in the neck/cystic duct presses the main duct from outside. I: pressure only. II–IV: hole (fistula) < 1/3, 1/3–2/3, whole wall. V: also hole into the bowel. Looks similar: CANCER in the same place.",
     "options": [
      {
       "t": "The stone lies next door, and presses the main bile duct shut from outside. It may already have eaten a hole into it",
       "ok": true,
       "why": "It isn't in the tube, it's leaning against it.",
       "ref": "Mirizzi chapter, glance, ddx; classification details STANDARD"
      },
      {
       "t": "A stone in the main duct",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then it would be wide down to the bottom."
      },
      {
       "t": "Hepatitis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Hepatitis doesn't widen the bile ducts."
      },
      {
       "t": "It's normal at 66",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A duct of 13 mm and yellow aren't normal at any age."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the cut",
     "q": "What do you do before the operation?",
     "sec": "manage",
     "teach": "ERCP: stent → bile flows, samples. Vitamin K 10 mg IV (INR 1.4). Infection: ceftriaxone 2 g + metronidazole. Experienced surgeon + open instruments ready + consent: open, subtotal, new bile connection, cancer possible. Stay on aspirin/pause: decide.",
     "options": [
      {
       "t": "A stent so that the bile flows, vitamin K, an experienced surgeon, and explain to her that it may become a large operation",
       "ok": true,
       "why": "She signs for what may really come.",
       "ref": "Mirizzi chapter, glance, manage, drugs and pearls; vitamin K dose STANDARD"
      },
      {
       "t": "Nothing: the youngest may practise",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "On this gallbladder no one practises."
      },
      {
       "t": "Dissolve the stone with tablets",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Large and old, it won't budge."
      },
      {
       "t": "Water tablets because of the yellow",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They'd harm her kidney further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Half past eight",
     "q": "In the operation everything is one scar, nothing can be recognised. What's the best thing the surgeon can do?",
     "sec": "scenarios",
     "teach": "No 'critical view' = do not cut. Subtotal: open the gall bladder, take the stone out, leave the back wall/neck. Call a second surgeon, drain. Hole: patch with gall bladder flap/T-tube or bowel connection. Stopping is mastery.",
     "options": [
      {
       "t": "Not search on, but open the gallbladder, take out the stone, leave the dangerous part, and call a second pair of eyes",
       "ok": true,
       "why": "To know when to stop is the highest art here.",
       "ref": "Mirizzi chapter, scenarios and pearls (subtotal bail-out); second opinion STANDARD"
      },
      {
       "t": "Cut the tube that's most likely the right one",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "'Most likely' was the bile duct."
      },
      {
       "t": "Pull harder",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "So one tears duct and artery."
      },
      {
       "t": "Burn everything until it's visible",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Heat kills the duct quietly, it closes weeks later."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "What mustn't be forgotten? Select all.",
     "sec": "pearls",
     "teach": "HISTOLOGY always: gall bladder cancer more often in Mirizzi (some 5–25% reported). Stent out after 4–8(–12) weeks: DATE (forgotten: infection). Alarm: yellow, fever, bile in the drain, belly pain. Late narrowing: ALP after 3, 12 months.",
     "options": [
      {
       "t": "Send the gallbladder to the pathologist, and ring for the result",
       "ok": true,
       "why": "In this disease a cancer is found more often than usual.",
       "ref": "Mirizzi chapter, ddx and pearls (no histology); frequency STANDARD"
      },
      {
       "t": "Give the stent an end date, and put it on a list",
       "ok": true,
       "why": "A forgotten stent becomes a source of pus.",
       "ref": "Mirizzi chapter, manage; stent register STANDARD"
      },
      {
       "t": "Yellow again, fever, or bile from the drain: at once. Liver values after months too",
       "ok": true,
       "why": "A narrow scar comes quietly.",
       "ref": "Mirizzi chapter, complications; follow-up STANDARD"
      },
      {
       "t": "Throw the gallbladder away, it was only a stone",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With it goes the only chance of finding the cancer early."
      },
      {
       "t": "A lifelong diet without any fat",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "After healing she may eat normally."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Gallstones and yellow: no operation without a map of the bile ducts.</b></li><li>Wide above, normal below, stone in the neck: pressed from outside.</li><li>Stent, vitamin K, experienced surgeon. Nothing recognisable: subtotal, don't cut.</li><li>Always histology. Give every stent an end date.</li></ul>"
  });

  add({
   "id": "one-finger-on-the-pain-38m",
   "chapter": "epiploic-appendagitis",
   "chapterTitle": "Epiploic appendagitis and omental infarction",
   "title": "One finger on the pain",
   "teaser": "He can point to it with one finger. Exactly there, since yesterday, stabbing. He's hungry, has no fever, and has walked here. In his file it already says 'diverticulitis, admit, antibiotics'. A ring of fat in the picture tells another story.",
   "specialty": "Surgery / Emergency medicine",
   "hue": 112,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Finger, One Ring",
   "diagnosis": "Epiploic appendagitis",
   "patient": "Man, 38 years, 92 kg",
   "setting": "Regional hospital emergency",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "78",
    "BP": "128/80",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Too much medicine here harms a healthy man. But whoever becomes careless will one day send home a burst bowel with the same word."
   },
   "objectives": [
    {
     "t": "Recognise the well patient with pinpoint pain",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the CT for a ring",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do less, and still be safe",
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
   "intro": "<p><b>Sudden sharp pain at the bottom left since yesterday, worse on coughing.</b> <b>Appetite good, stool normal.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Sudden or creeping; wandered?; one point?; hunger, vomiting, stool, blood; fever, shivers; urine, testicle; heavy lifting; earlier; woman: period, pregnancy; blood thinner, heart rhythm; weight gained lately",
       "a": "<b>Sudden after chopping wood; always the same point; eats; everything else normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Appendicitis wanders, diverticulitis creeps, this one strikes and stays.",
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
       "t": "Temperature himself; walk, cough, hop on one leg; belly: one point or an area, guarding, lump; groins, TESTICLES; flanks",
       "a": "<b>One point, two fingers wide; no guarding; hops; testicles normal.</b>",
       "k": "key",
       "min": 1,
       "why": "In a man with belly pain: always look at the testicles too.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "White cells, CRP",
       "tier": 1,
       "tat": 10,
       "a": "<b>8.9; 9.</b>",
       "k": "key",
       "why": "Almost normal. Over 50–100, or fever: think again.",
       "sec": "invest"
      },
      {
       "t": "Urine (woman: pregnancy test)",
       "tier": 1,
       "tat": 3,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Makes a stone less likely (some show no blood). In a woman, a negative pregnancy test speaks against an ectopic.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound exactly where he points",
       "tier": 1,
       "tat": 10,
       "a": "<b>Oval, light fatty lump against the wall, no flow, not compressible.</b>",
       "k": "key",
       "why": "The skilled hand can spare him the CT.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast",
       "tier": 2,
       "tat": 20,
       "a": "<b>2.5 cm fat with a bright ring and a dot in the middle, beside a NORMAL bowel wall.</b>",
       "k": "key",
       "why": "Ring + normal wall: not a diverticulitis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "One point, well, CRP 9, fat with a bright ring. What has happened?",
     "sec": "glance",
     "teach": "Small fatty tags hang on the large bowel. One twists, its vein closes, it dies. Heals by itself in 3–14 days. More often left below, 30–50 years, overweight. Right side/children: omental infarct: the same principle.",
     "options": [
      {
       "t": "A small fatty tag on the bowel has twisted and is dying off. It heals by itself",
       "ok": true,
       "why": "A fallen fruit, not a fire.",
       "ref": "Epiploic appendagitis chapter, glance, presentation, populations; course STANDARD"
      },
      {
       "t": "Diverticulitis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "There the bowel wall is thick, and he'd be ill."
      },
      {
       "t": "A cancer",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It doesn't strike like a flash, and the wall is normal."
      },
      {
       "t": "Pulled muscle",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The muscle doesn't make a ring of fat inside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotics?",
     "q": "Antibiotics and a bed are already ordered. What do you do?",
     "sec": "manage",
     "teach": "Cancel both. Ibuprofen 400–600 mg × 3 with food 4–7 days (kidney/stomach/heart ok) + paracetamol 1 g × 3–4. Eat, walk, no diet. No antibiotic, no operation. Change the word in the file!",
     "options": [
      {
       "t": "Cancel both: ibuprofen with food for some days, paracetamol, and home. And correct the diagnosis in his file",
       "ok": true,
       "why": "The best treatment today is to stop one.",
       "ref": "Epiploic appendagitis chapter, glance, manage, drugs and pearls; doses STANDARD"
      },
      {
       "t": "Give antibiotics anyway, they do no harm",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Diarrhoea and resistance are harm."
      },
      {
       "t": "Take the appendix out, to be on the safe side",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It lies on the other side, and is healthy."
      },
      {
       "t": "Nothing by mouth for five days",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He's hungry, and may eat."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The opposite",
     "q": "Next door: 64, the same place, 38.9 °C, belly as hard as a board, CRP 280. The young doctor: 'Another fatty tag?' What do you say?",
     "sec": "scenarios",
     "teach": "Fever, CRP high, guarding, vomiting, no wind, pulse up, over 50: diverticulitis with a HOLE until disproved: fluid, pip-tazo/ceftriaxone + metronidazole, CT, surgeon now. Also: torsion of ovary/testicle, aorta (> 60!), ectopic.",
     "options": [
      {
       "t": "No: that is an open bowel until disproved. Fluid, antibiotics, CT and surgeon now",
       "ok": true,
       "why": "The same place, a different world.",
       "ref": "Epiploic appendagitis chapter, ddx and scenarios (reconsider); emergency care STANDARD"
      },
      {
       "t": "Yes, ibuprofen",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It'd hide it, and he'd die of it."
      },
      {
       "t": "Enema first",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could tear the hole further."
      },
      {
       "t": "See how it is tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The night costs him his kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His questions",
     "q": "'Will it come back? Must it be operated on? Can I go to work?' What do you answer?",
     "sec": "manage",
     "teach": "Better in 2–4 days, gone by 14. Comes back in few (up to a tenth or so): elsewhere usually. Work: when the pain allows, heavy lifting after ~1–2 weeks. Operation: only if it gets worse/returns often. CT scar may stay visible for months: harmless.",
     "options": [
      {
       "t": "'In a few days you'll be better, in two weeks it'll be over. It rarely returns. No operation. Work as soon as the pain allows'",
       "ok": true,
       "why": "He asks whether he can finish chopping the wood.",
       "ref": "Epiploic appendagitis chapter, glance and manage; time course STANDARD"
      },
      {
       "t": "'You need six weeks' rest'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The pain itself tells him what he can do."
      },
      {
       "t": "'It will burst if you move'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He'd be frightened without reason."
      },
      {
       "t": "'That's nothing'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It hurts, and has a name."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The safety net",
     "multi": true,
     "q": "With what does he come back, and what do you give him for the way? Select all.",
     "sec": "pearls",
     "teach": "Written: fever, worse instead of better, vomiting, hard belly, no wind, blood: AT ONCE. Not better after 7 days: picture again (abscess, other diagnosis). Copy of the CT report. Weight kindly. No colonoscopy because of this, only by age/other signs.",
     "options": [
      {
       "t": "Fever, vomiting, a hard belly or increasing pain: at once",
       "ok": true,
       "why": "The only thing which could turn around.",
       "ref": "Epiploic appendagitis chapter, scenarios and pearls (safety net); list STANDARD"
      },
      {
       "t": "Not better after a week: come, and there'll be a new picture",
       "ok": true,
       "why": "A harmless name has an expiry date.",
       "ref": "Epiploic appendagitis chapter, scenarios"
      },
      {
       "t": "Give him a copy of the CT report with the name",
       "ok": true,
       "why": "Otherwise the next one will write diverticulitis again.",
       "ref": "Epiploic appendagitis chapter, pearls; report copy STANDARD"
      },
      {
       "t": "A CT every month until the ring is gone",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Radiation for a scar that harms nobody."
      },
      {
       "t": "Colonoscopy tomorrow, for everyone with this",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It has nothing to do with it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Well, hungry, pain at one point, CRP almost normal: think of the fatty tag.</b></li><li>CT: ring of fat beside a NORMAL bowel wall.</li><li>Ibuprofen, eat, home. No antibiotic, no operation.</li><li>Fever, hard belly, high CRP: something else. Worse after a week: new picture.</li></ul>"
  });

  add({
   "id": "before-she-leaves-the-table-15f",
   "chapter": "rumination-syndrome",
   "chapterTitle": "Rumination syndrome",
   "title": "Before she leaves the table",
   "teaser": "Five drugs, two endoscopies, and next month an operation 'for severe reflux'. Nobody has ever eaten with her. If you do, you'll see it within ten minutes: no retching, no nausea. Her belly tightens briefly, and the food is there again.",
   "specialty": "Gastroenterology / Adolescents",
   "hue": 136,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Eat with Her",
   "diagnosis": "Rumination syndrome",
   "patient": "Girl, 15 years, 41 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "64",
    "BP": "100/62",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The operation would lock her in with it: the food would push, and the way would be sewn up. All she lacks is a breathing technique."
   },
   "objectives": [
    {
     "t": "Separate three things: vomiting, reflux, rumination",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude dangerous look-alikes without endless tests",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach her a technique at the table",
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
   "intro": "<p>For a year <b>food has come back up after every meal, within minutes, tasting as it did before. She chews it again or spits it out.</b> Minus <b>seven kilos</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Eat with her! how many minutes after; effort, nausea?; taste: fresh or sour; what does she do with it; at night? (no!); sticking, pain; weight, periods; ALONE: on purpose?, fear of getting fat, laxatives; began after what (gut infection, exam, loss); school; mood, self-harm",
       "a": "<b>2–15 minutes after; no nausea; tastes 'like lunch'; never at night; it began after a stomach infection; not on purpose; not afraid of weight; no longer eats at school.</b>",
       "k": "key",
       "min": 1,
       "why": "Never at night, never sour: it's not reflux. Not on purpose: it's not bulimia.",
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
       "t": "Watch a meal, with a hand on her belly; weight curve; teeth, back of the hand; belly; nerves; back of the eye; pressure lying/standing",
       "a": "<b>The belly wall tightens for a second, then the food comes; teeth slightly worn; back of the eye normal; BMI 16.9.</b>",
       "k": "key",
       "min": 1,
       "why": "This second is the whole diagnosis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test; potassium, magnesium, sugar, TSH, coeliac",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal, potassium 3.7.</b>",
       "k": "key",
       "why": "Potassium very low would mean: vomiting.",
       "sec": "invest"
      },
      {
       "t": "Endoscopy (already done twice) or swallow X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal; gullet not wide.</b>",
       "k": "key",
       "why": "Achalasia and blockage excluded. A third time brings nothing.",
       "sec": "invest"
      },
      {
       "t": "Pressure measurement in the gullet with a meal, only if unclear",
       "tier": 3,
       "tat": 60,
       "a": "<b>Pressure in the belly rises over 30 mmHg, at the same time the food comes.</b>",
       "k": "key",
       "why": "Proof for doubters. Needed before every reflux operation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which of three",
     "q": "Vomiting, reflux or something else? What decides?",
     "sec": "glance",
     "teach": "VOMITING: nausea, retching, effort. REFLUX: sour, burning, at night too, liquid. RUMINATION: minutes after eating, effortless, tastes fresh, chewed again/spat, stops when it turns sour, never asleep. Rome IV: > 2–3 months. Clinical!",
     "options": [
      {
       "t": "No nausea, no effort, within minutes, tasting fresh, never at night: this is rumination",
       "ok": true,
       "why": "It returns before it has turned sour.",
       "ref": "Rumination chapter, glance, presentation, ddx and pearls; distinguishing details STANDARD"
      },
      {
       "t": "Severe reflux: more acid blocker",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Five times tried, five times useless."
      },
      {
       "t": "Bulimia",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She doesn't do it on purpose, and isn't afraid of weight."
      },
      {
       "t": "Stomach paralysis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would come after hours, with nausea."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next month's operation",
     "q": "The reflux operation is booked. What do you do?",
     "sec": "scenarios",
     "teach": "CANCEL/postpone: a cuff around the gullet doesn't stop belly pressure: pain, retching, can't burp, worse. Ring the surgeon yourself. PPI: stop (taper 2–4 weeks); domperidone/metoclopramide: stop.",
     "options": [
      {
       "t": "Ring the surgeon and cancel it: the cuff would make her worse. And stop the useless tablets step by step",
       "ok": true,
       "why": "One telephone call has spared her a life with a cuff.",
       "ref": "Rumination chapter, glance, drugs, scenarios and pearls; tapering STANDARD"
      },
      {
       "t": "Let it go ahead, it's difficult to get an appointment",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "And even more difficult to undo."
      },
      {
       "t": "Another endoscopy first",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Two normal ones are enough."
      },
      {
       "t": "Double the acid blocker until then",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It isn't acid that's coming up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Explain",
     "q": "How do you explain it to her and her parents?",
     "sec": "manage",
     "teach": "'Real, common, treatable; you're not doing it on purpose. After the infection your belly muscles learned to press after eating, like a hiccup of the belly wall. What's been learned can be unlearned.' No blame at the table.",
     "options": [
      {
       "t": "'Your belly muscles have learned to press briefly after eating, without your noticing. You can teach them something else. Nobody is to blame'",
       "ok": true,
       "why": "Her father stops scolding at the table.",
       "ref": "Rumination chapter, glance and manage; wording STANDARD"
      },
      {
       "t": "'You're doing it on purpose, stop it!'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "If she could, she'd have done so."
      },
      {
       "t": "'Nothing was found'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Something was found: look, there!"
      },
      {
       "t": "'It's an incurable stomach disease'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's neither the stomach nor incurable."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The technique",
     "q": "What do you teach her at the table?",
     "sec": "manage",
     "teach": "BELLY BREATHING: hand on belly rises, hand on chest still; in 4 s, out 6 s, 6–8 per minute; practise lying first, 5–10 min × 3–4 a day; then during and 15–30 min AFTER each meal and at the first sign. You can't press and breathe with the belly at the same time. Refractory: + CBT, baclofen 10 mg × 3.",
     "options": [
      {
       "t": "Slow belly breathing during and for half an hour after every meal. Whoever breathes with the belly can't press at the same time",
       "ok": true,
       "why": "After ten minutes: nothing has come up. She stares at you.",
       "ref": "Rumination chapter, glance, manage and drugs; breathing pattern STANDARD"
      },
      {
       "t": "Lie down and hold your breath after eating",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The pressure in the belly would rise further."
      },
      {
       "t": "Swallow it all again quickly",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "So the circle would just go on."
      },
      {
       "t": "Baclofen 100 mg three times",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: coma and breathing stops."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Seven kilos",
     "multi": true,
     "q": "What else does she need? Select all.",
     "sec": "manage",
     "teach": "Dietitian: +0.5 kg/week, small nourishing meals; > 10–15% lost/salts: ward, maybe tube past the stomach. Refeeding check if little for long. School: letter: may breathe undisturbed, own room. Mood/eating disorder: ask again. Teeth: rinse, fluoride. See weekly at first, exercises on the phone.",
     "options": [
      {
       "t": "Dietitian, weigh weekly, small nourishing meals, and look at salts",
       "ok": true,
       "why": "Seven kilos are missing on a small body.",
       "ref": "Rumination chapter, presentation, manage and scenarios; targets STANDARD"
      },
      {
       "t": "A letter to school, so that she may eat and breathe there in peace",
       "ok": true,
       "why": "She's eaten in the toilet for months.",
       "ref": "Rumination chapter, manage; school plan STANDARD"
      },
      {
       "t": "Ask again, alone and kindly, about mood and eating, since both can come along",
       "ok": true,
       "why": "A second truth often needs a second question.",
       "ref": "Rumination chapter, ddx and populations (eating disorders)"
      },
      {
       "t": "Feeding tube through the belly wall at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "First she gets four weeks with the technique."
      },
      {
       "t": "Forbid her to leave the table until everything stays down",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Fear makes the belly press harder."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Food returns minutes after eating, effortlessly, tasting fresh, never at night: rumination.</b></li><li>Eat with her: the belly wall tightens, then it comes.</li><li>No reflux operation, no more acid blockers.</li><li>Belly breathing during and after each meal is the treatment.</li></ul>"
  });
})();
