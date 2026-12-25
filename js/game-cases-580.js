/* Clinical Quest cases, set 580 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-acid-nobody-can-name-81f",
   "chapter": "pyroglutamic-acidosis",
   "chapterTitle": "Pyroglutamic (5-oxoproline) acidosis",
   "title": "The acid nobody can name",
   "teaser": "She's breathing as if she'd run up to Taktsang, but she's been in bed for three weeks. The wound's better, the fever gone. Lactate normal. Ketones normal. Kidney passable. The houseman crosses out one line after the other on his list until there's nothing left. 'Then she's got nothing,' he says. The blood says otherwise.",
   "specialty": "Internal medicine",
   "hue": 24,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads the Drug Chart Again",
   "diagnosis": "Pyroglutamic acidosis from paracetamol with flucloxacillin",
   "patient": "Woman, 81 years, 39 kg",
   "setting": "Orthopaedic ward, JDWNRH",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "102",
    "BP": "108/60",
    "SpO2": "98%",
    "RR": "32"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The body has a small store of protection, called glutathione, which makes paracetamol harmless. Three weeks of illness, three weeks of hardly eating, three weeks of four grams: the store's empty. Then an acid forms that no normal laboratory measures. Its name is on no result slip. But both culprits are on her drug chart, one below the other."
   },
   "objectives": [
    {
     "t": "Calculate the gap, and correct it for low albumin",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Go through the list of acids and know the forgotten one",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove the culprits without leaving the infection untreated",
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
   "intro": "<p><b>Fast deep breathing and confused since yesterday; lungs clear.</b> <b>Flucloxacillin into the vein for three weeks for an infected bone; paracetamol 1 g four times a day.</b> Eats almost nothing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when breathing, confused; EATS what, weight; MEDICINES with dose and duration: PARACETAMOL (also in cold tablets!), FLUCLOXACILLIN, METFORMIN, SGLT2 tablet, aspirin, topiramate; strange drinks (methanol, antifreeze); DIARRHOEA; urine; vomiting; sugar; ara; infection where; clots",
       "a": "<b>4 g a day for 21 days = 84 g; 'a spoon of rice and tea'; no metformin, no aspirin, no ara; no diarrhoea.</b>",
       "k": "key",
       "min": 1,
       "why": "4 g for 39 kg: 103 mg per kilo each day. For her it's far too much, although the chart calls it 'normal'.",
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
       "t": "BREATHING: deep, regular, lungs CLEAR = acid; smell; clear in the head?; shock: hands, refill; dry; wound: red, pus?; belly; bladder; fundus (methanol); weight, muscles",
       "a": "<b>30–34 deep breaths, lungs clear; hands warm, refill 2 seconds; wound dry; drowsy, knows her name.</b>",
       "k": "key",
       "min": 1,
       "why": "Deep breathing with clear lungs isn't a lung illness. The lungs are blowing off acid.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>pH 7.26, CO2 23, bicarbonate 10.</b>",
       "k": "key",
       "why": "Expected CO2: 1.5 × 10 + 8 = 23. The lungs are answering just right: pure metabolic acid.",
       "sec": "invest"
      },
      {
       "t": "Sodium 138, chloride 102: the gap",
       "tier": 1,
       "tat": 30,
       "a": "<b>138 − 102 − 10 = 26; albumin 2.0: + 5 = 31 (normal up to 12).</b>",
       "k": "key",
       "why": "For each gram of albumin below 4, add 2.5. Almost 20 units of an unknown acid.",
       "sec": "invest"
      },
      {
       "t": "Lactate, ketones, sugar, creatinine",
       "tier": 1,
       "tat": 30,
       "a": "<b>1.1; 0.4; 98; 0.9.</b>",
       "k": "key",
       "why": "None of the four common ones. Now most people stop searching.",
       "sec": "invest"
      },
      {
       "t": "Osmolar gap, salicylate",
       "tier": 1,
       "tat": 60,
       "a": "<b>4; none.</b>",
       "k": "key",
       "why": "No alcohol poison, no aspirin.",
       "sec": "invest"
      },
      {
       "t": "Organic acids in the urine (abroad)",
       "tier": 3,
       "tat": 23040,
       "a": "<b>5-oxoproline very high (answer after 16 days).</b>",
       "k": "key",
       "why": "Send it, but don't wait for it. It'll only prove you right.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which acid?",
     "q": "Gap 31, lactate, ketones, kidney and poisons all empty. What remains?",
     "sec": "glance",
     "teach": "GAP big: LACTATE, KETONES, KIDNEY, poisons (methanol, glycol, aspirin). ALL empty → ask 4 more: PYROGLUTAMIC (paracetamol + thin/old/ill, + FLUCLOXACILLIN), D-LACTATE (short gut), SGLT2 with normal sugar, alcohol ketones (strip misses). WOMAN, old, thin, blood infection, kidney/liver, vegetarian: typical. ALBUMIN: corrected gap!",
     "options": [
      {
       "t": "5-oxoproline (pyroglutamic acid): paracetamol plus flucloxacillin in a starving old woman",
       "ok": true,
       "why": "The culprits are lying in the drug trolley.",
       "ref": "Pyroglutamic acidosis chapter, glance, subtitle (paracetamol with flucloxacillin; frail, malnourished, women)"
      },
      {
       "t": "Laboratory mistake, repeat it next week",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "She's breathing 32 times a minute. That's no mistake."
      },
      {
       "t": "Pulmonary embolism",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Then the oxygen would be low and the blood not sour."
      },
      {
       "t": "Anxiety",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Anxiety makes the blood alkaline, not acid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you change?",
     "multi": true,
     "q": "What do you do today? Select all that apply.",
     "sec": "manage",
     "teach": "PARACETAMOL STOP. FLUCLOXACILLIN → something else that fits the germ: CEFAZOLIN (kidney ~30 ml/min: 2 g every 12 h). N-ACETYLCYSTEINE (refills store; evidence small, safe): 150 mg/kg in 1 h = 5.9 g, 50 mg/kg in 4 h = 2 g, 100 mg/kg in 16 h = 3.9 g. FEED slowly (refeeding: PHOSPHATE, THIAMINE). GAS every 6–12 h. BICARBONATE only pH < 7.1. PAIN: morphine 1–2 mg.",
     "options": [
      {
       "t": "Stop paracetamol, today, everywhere on the chart, also 'as needed'",
       "ok": true,
       "why": "It's the source of the acid.",
       "ref": "Pyroglutamic acidosis chapter, glance (stop paracetamol), manage (stop culprit drugs)"
      },
      {
       "t": "Replace flucloxacillin with cefazolin, dose adapted to her kidney, after talking to the lab about the germ",
       "ok": true,
       "why": "The bone still needs three weeks of protection.",
       "ref": "Pyroglutamic acidosis chapter, scenarios (switch to a non-flucloxacillin agent); renal dose STANDARD"
      },
      {
       "t": "Acetylcysteine into the vein, and begin to feed her, carefully",
       "ok": true,
       "why": "The store fills from both sides.",
       "ref": "Pyroglutamic acidosis chapter, manage, drugs (acetylcysteine: adjunct, limited evidence); refeeding STANDARD"
      },
      {
       "t": "Bicarbonate 100 ml as a push and otherwise carry on",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The number looks better, and the acid keeps flowing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The young colleague",
     "q": "'But 4 g is the normal dose!' What do you explain?",
     "sec": "populations",
     "teach": "MAX 4 g is for ≥ 50 kg, well fed. < 50 kg: 15 mg/kg per dose = 39 × 15 = 585 → 500 mg, max 4 × (60 mg/kg/day = 2.3 g); OLD, thin, liver, alcohol, starving: MAX 2–3 g/day. CHECK: hidden paracetamol in combination tablets. WEIGH every patient. LONGER than a few days: 'Does she still need it?' AFTER this acid: none now, it can come back; later only if she's well fed, low and short, if at all.",
     "options": [
      {
       "t": "'For someone who's well fed and weighs over 50 kilos. She's 39 and starving: 500 mg, at most 2 g a day, would have been right. After this acid she gets none'",
       "ok": true,
       "why": "The chart needs a line for the weight.",
       "ref": "Pyroglutamic acidosis chapter, populations (low body weight: dose-reduce), pearls (full-dose paracetamol in the frail)"
      },
      {
       "t": "'Yes, it was just bad luck'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It was arithmetic, and it can be avoided."
      },
      {
       "t": "'Then paracetamol is forbidden for everybody from now on'",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It's a good medicine, in the right dose."
      },
      {
       "t": "'Then diclofenac instead'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "At 81, with a kidney at 30 ml/min."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "pH 7.38, gap 14, clear in the head. Now phosphate 1.3, potassium 2.9. What's happened?",
     "sec": "complications",
     "teach": "REFEEDING: starved + food → insulin pushes PHOSPHATE, POTASSIUM, MAGNESIUM into the cells: heart, breathing, fits. AT RISK: < 16 BMI, nothing for > 10 days. START 10 kcal/kg = 390 kcal, rise over 4–7 days; THIAMINE 200–300 mg BEFORE. REPLACE: phosphate, potassium 40 mmol/day, magnesium. DAILY blood for a week. SWELLING, pulse. DON'T stop food: slow down.",
     "options": [
      {
       "t": "Refeeding: slow down the food, replace phosphate, potassium and magnesium, thiamine, blood daily",
       "ok": true,
       "why": "The empty cells are grabbing everything at once.",
       "ref": "Refeeding syndrome STANDARD (NICE CG32); Pyroglutamic acidosis chapter, followup"
      },
      {
       "t": "A new acid",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The gap is almost closed."
      },
      {
       "t": "Kidney failure: dialysis",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then phosphate and potassium would be high."
      },
      {
       "t": "Stop feeding altogether",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She was starving. Slowly, but on."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For the whole ward",
     "q": "What do you put on the ward's wall so that the next one doesn't happen?",
     "sec": "pearls",
     "teach": "POSTER, 4 lines: 1. WEIGHT on every chart. 2. < 50 kg or not eating: paracetamol MAX 2 g. 3. FLUCLOXACILLIN + paracetamol > 7 days: blood gas/bicarbonate TWICE a week. 4. BREATHES fast, lungs clear: GAS + gap + albumin. PLUS: food chart. BICARBONATE low on a normal blood test = the first sign, days earlier. SHARE the case, without blame.",
     "options": [
      {
       "t": "'Weight on every chart. Under 50 kg: 2 g at most. Long flucloxacillin plus paracetamol: check bicarbonate twice a week'",
       "ok": true,
       "why": "Her bicarbonate had been 16 five days earlier. Nobody had noticed.",
       "ref": "Pyroglutamic acidosis chapter, pearls (review the combination; weight-adjust; unexplained gap: think 5-oxoproline)"
      },
      {
       "t": "'Who was that?' with the name of the houseman",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Next time nobody would tell."
      },
      {
       "t": "'Attention, acidosis!'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "And what exactly should people do?"
      },
      {
       "t": "Nothing, it's so rare",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's rarely recognised. That's something else."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads the drug chart again.</b></li><li>Deep fast breathing with clear lungs: blood gas, gap, and correct it for albumin.</li><li>Lactate, ketones, kidney and poisons normal: think of paracetamol, above all with flucloxacillin in thin, ill old women.</li><li>Stop both, replace the antibiotic, acetylcysteine, feed slowly.</li><li>Under 50 kilos or starving: at most 2 g of paracetamol a day. Write the weight on every chart.</li></ul>"
  });

  add({
   "id": "eczema-where-the-sun-never-shines-52m",
   "chapter": "cutaneous-t-cell-lymphoma",
   "chapterTitle": "Cutaneous T-cell lymphoma (mycosis fungoides and Sézary syndrome)",
   "title": "Eczema where the sun never shines",
   "teaser": "Eight years, eleven tubes, five doctors. 'Eczema' on the buttocks, the hips, the inside of the thighs: always there where his gho covers it. In summer, when he swims in the river, it fades. He's brought all the tubes in a bag. You lay them in a row on the table. It becomes a rather long row for an illness that's supposed to be harmless.",
   "specialty": "Skin and blood",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Takes the Second Sample",
   "diagnosis": "Mycosis fungoides (skin lymphoma), early stage",
   "patient": "Man, 52 years, 66 kg",
   "setting": "Skin clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "128/80",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Eczema moves about, weeps, calms down. This one stays. If something on the skin stays in the same place for years, where no sun reaches, then sometimes it isn't an inflammation that's sitting there but a small, slow, homeless tribe of defence cells. It isn't in a hurry. Most people grow old with it. If you call it by its right name, and don't treat it with too much."
   },
   "objectives": [
    {
     "t": "Recognise an 'eczema' that isn't one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take samples in the right way, and don't believe a single empty one",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat with as little as is needed, and know the alarm signs",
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
   "intro": "<p><b>Patches for eight years, itchy, slightly scaly, thin like cigarette paper.</b> <b>Creams help, but it always comes back at the same places.</b> Otherwise healthy.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when, SAME places?, better in the SUN?; ITCH (sleep); which creams, how strong, how long before today; TABLETS (new before it began?); eczema/asthma as a child; psoriasis in the family; LUMPS, ulcers; nodes; fever, sweat, weight; HAIR loss in patches; whole skin red?; feet, nails (fungus); HIV, HTLV; family with the same itch (scabies)",
       "a": "<b>Always the same places; fades in the summer; no eczema before; strong cream until five days ago; no lumps, no weight loss; nobody else itches.</b>",
       "k": "key",
       "min": 1,
       "why": "New 'eczema' beginning at 44, faithful to its places: two sentences that don't fit eczema.",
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
       "t": "UNDRESS completely; map with AREA (palm + fingers = 1%); flat/raised/lump?; thin + wrinkled; COLOUR: also LIGHT patches; scale, edges; hair; palms/soles; NODES in neck, armpits, groin; liver, spleen; mouth; scrape for fungus",
       "a": "<b>Seven patches on buttocks, hips, inner thighs, together 6%; thin, fine wrinkles; two slightly raised; nodes not felt.</b>",
       "k": "key",
       "min": 1,
       "why": "Under 10% and flat: stage 1A, if it's what you think it is.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Skin scraping under the microscope",
       "tier": 1,
       "tat": 10,
       "a": "<b>No fungus.</b>",
       "k": "key",
       "why": "A minute's work that spares many people years.",
       "sec": "invest"
      },
      {
       "t": "First sample, one place, five years ago (old letter)",
       "tier": 1,
       "tat": 5,
       "a": "<b>'Chronic eczema.'</b>",
       "k": "key",
       "why": "At the start the sample looks like eczema in half the cases. An empty sample isn't a no.",
       "sec": "invest"
      },
      {
       "t": "New: 3 samples from 3 places, 4 weeks WITHOUT cream",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Dark cells lined up along the lower edge of the skin, small nests above it.</b>",
       "k": "key",
       "why": "The cream had hidden them. Without it they show themselves.",
       "sec": "invest"
      },
      {
       "t": "Test whether all cells come from one mother (clone), abroad",
       "tier": 3,
       "tat": 20160,
       "a": "<b>The same clone in all three.</b>",
       "k": "key",
       "why": "The same clone in three places: that clinches it.",
       "sec": "invest"
      },
      {
       "t": "Blood count, film, LDH, HIV",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal; negative.</b>",
       "k": "key",
       "why": "No tribe in the blood. CT isn't needed for flat patches under 10%.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tube number twelve?",
     "q": "Eight years, same places, no sun, thin and wrinkled. What do you do instead of a twelfth tube?",
     "sec": "glance",
     "teach": "'ECZEMA' in an ADULT that: > 6 months, SAME place, covered skin (BATHING trunk), better in the sun, thin/wrinkled, different colours = SAMPLE. MISTAKEN for: eczema, psoriasis, fungus, leprosy (light + NUMB!), tablets. SAMPLE: ≥ 2 places, thickest + newest, WITHOUT cortisone 2–4 weeks, deep/broad; write the SUSPICION on it. EMPTY: repeat 3–6 months.",
     "options": [
      {
       "t": "Stop the cream for four weeks, then samples from two or three places, with 'skin lymphoma?' on the form",
       "ok": true,
       "why": "The pathologist sees what you ask about.",
       "ref": "CTCL chapter, glance (repeated biopsies), scenarios ('eczema' on buttocks for 5 years: biopsy off steroids), pearls"
      },
      {
       "t": "The strongest cream there is",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "It'd only hide it for the twelfth time."
      },
      {
       "t": "Prednisolone tablets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They'd smooth over everything, also the sample."
      },
      {
       "t": "The old sample was clear, so finished",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Five years ago, one place, under cream."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The word cancer",
     "q": "'Mycosis fungoides, a lymphoma of the skin.' He turns pale. What do you say next?",
     "sec": "overview",
     "teach": "NAME: neither fungus nor catching. STAGE 1A (< 10%, flat): LIVES as long as others; 9 of 10 NEVER get further. NOT curable for certain, but controllable, like high pressure. AIM: calm skin, little itch, few side effects. NOT chemo. WORSE stages exist: tumours, red all over, nodes: we watch for that. PHOTOS. WRITTEN down.",
     "options": [
      {
       "t": "'It's a very slow kind. At your stage people live just as long as everybody else. We'll keep it calm, with creams and light, not with chemotherapy'",
       "ok": true,
       "why": "He asked: 'And the river?' You may. With pleasure.",
       "ref": "CTCL chapter, overview (indolent lymphoma), manage (stage-based); prognosis STANDARD (EORTC)"
      },
      {
       "t": "'It's cancer, we'll have to see how long you've got'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Probably another thirty years."
      },
      {
       "t": "'It's a kind of eczema, don't worry'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then he won't come to the checks."
      },
      {
       "t": "'It's a fungus, as the name says'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The name's 200 years old and wrong."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much treatment?",
     "q": "Stage 1A. What do you start with?",
     "sec": "manage",
     "teach": "FLAT < 10%: CLOBETASOL 0.05% 1–2 × daily ~8–12 weeks (1 fingertip = 0.5 g = 2 palms: 6% ≈ 6 palms = 3 fingertips = 1.5 g per go), pauses; MOISTURISE; or watch. > 10%/thicker: NARROW UV-B light 3 × a week. LUMP: RADIATION small dose. ADVANCED: METHOTREXATE low ONCE a WEEK, interferon, bexarotene. NOT early chemo: no longer life, more infection. THIN skin: check.",
     "options": [
      {
       "t": "Clobetasol cream once or twice a day for a few weeks, about three fingertips each time, then review; light treatment if it isn't enough",
       "ok": true,
       "why": "As much as needed, as little as possible.",
       "ref": "CTCL chapter, glance (early stage: skin-directed therapy), drugs (potent topical steroid)"
      },
      {
       "t": "Chemotherapy, the sooner the better",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It doesn't lengthen life here, only makes it harder."
      },
      {
       "t": "Cut out all seven",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The tribe wanders about in the skin."
      },
      {
       "t": "Clobetasol for life without a check",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Skin like paper, and nobody notices the lump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Alarm",
     "multi": true,
     "q": "With what should he come at once, and not only to the next check? Select all that apply.",
     "sec": "complications",
     "teach": "ALARM: LUMP growing/ulcer (> 1 cm), RED all over + unbearable itch + palms cracked (SÉZARY), NODES > 1.5 cm, FEVER/pus (staph: most frequent cause of DEATH in advanced stage), WEIGHT. CHECK: 6–12-monthly, whole skin, PHOTO, nodes. SÉZARY: cells in the BLOOD: flow test. ITCH: gabapentin, moisturise, short lukewarm shower.",
     "options": [
      {
       "t": "A patch becomes a lump or breaks open",
       "ok": true,
       "why": "The tribe is changing. Small radiation often helps at once.",
       "ref": "CTCL chapter, presentation (tumours), scenarios (ulcerated tumour: local radiotherapy), complications (transformation)"
      },
      {
       "t": "The whole skin becomes red and itches unbearably",
       "ok": true,
       "why": "Then look for the cells in the blood.",
       "ref": "CTCL chapter, scenarios (erythroderma + nodes: Sézary flow cytometry)"
      },
      {
       "t": "Fever, pus, or a node that stays",
       "ok": true,
       "why": "Germs through sore skin are the greatest danger.",
       "ref": "CTCL chapter, complications (infection S. aureus)"
      },
      {
       "t": "A patch fades in the summer",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "That's allowed. Enjoy it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Light patches in a child",
     "q": "A girl of 11 has had light patches on her buttocks and thighs for three years, treated as 'pityriasis alba' and 'fungus'. What do you examine?",
     "sec": "populations",
     "teach": "LIGHT patches: 1. FEELING tested (cotton, warm/cold) + thick nerves: LEPROSY! 2. SCRAPING: fungus (tinea versicolor). 3. WOOD's lamp: milk-white = vitiligo. 4. FACE, dry, eczema child: pityriasis alba. 5. BUTTOCKS, years, fine wrinkles: LIGHT mycosis fungoides (commonest form in CHILDREN + darker skin): SAMPLE. TREAT: UV light; course good.",
     "options": [
      {
       "t": "Feeling and nerves (leprosy), scraping, lamp, and a sample if it stays",
       "ok": true,
       "why": "Four quick questions to four patches.",
       "ref": "CTCL chapter, populations (children: often hypopigmented MF), ddx; leprosy check STANDARD (WHO)"
      },
      {
       "t": "Cancer doesn't exist in children's skin",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Rare, but this is precisely the form in which it comes."
      },
      {
       "t": "Leprosy tablets at once",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "First test the feeling in the patches."
      },
      {
       "t": "Vitamins and wait",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "Three years are long enough."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Takes the second sample.</b></li><li>'Eczema' in an adult, for years in the same place where the sun never reaches: take a sample.</li><li>No cortisone for four weeks beforehand, several places, and repeat it if it's empty.</li><li>Early stage: normal lifespan. Creams and light, no chemotherapy.</li><li>Lump, redness all over, nodes, fever: come at once. And test the feeling in light patches.</li></ul>"
  });

  add({
   "id": "the-chin-that-trembles-48m",
   "chapter": "spinal-bulbar-muscular-atrophy",
   "chapterTitle": "Spinal and bulbar muscular atrophy (Kennedy disease)",
   "title": "The chin that trembles",
   "teaser": "Ten years ago he was given two years. ALS, said the professor abroad, put your affairs in order. He did: sold the cows, said goodbye, planted a tree. The tree now gives shade. He's sitting under it, a little weaker each year, a little embarrassed about still being alive. When he whistles, his chin trembles.",
   "specialty": "Nerves and genes",
   "hue": 82,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Doubts the Death Sentence",
   "diagnosis": "Kennedy disease (spinal and bulbar muscular atrophy)",
   "patient": "Man, 48 years, 74 kg",
   "setting": "Neurology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "136/86",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "There are diagnoses that disprove themselves, simply because the patient goes on living. Whoever's still walking ten years after an ALS verdict deserves that somebody opens the file again. Four things are in it that nobody put together: the chin, the breasts, the uncle, and reflexes that are too quiet. The illness that fits has a gene, a slow pace, and one forbidden medicine."
   },
   "objectives": [
    {
     "t": "Reopen a deadly diagnosis when the course contradicts it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the small signs beyond the muscles",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat what can be treated, and never give testosterone",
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
   "intro": "<p><b>Weak thighs and shoulders for eleven years, cramps, trembling hands.</b> <b>'ALS' diagnosed ten years ago.</b> Swallowing slightly harder for a year; can still walk.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "COURSE: year by year; weak where first; CRAMPS (often 10 years before), trembling; swallowing, voice; spasm of the THROAT (suddenly no air, seconds); feeling in feet; BREAST swelling, sexual function, CHILDREN; SUGAR; FAMILY on the mother's side: uncles, cousins with weak legs; laughing/crying involuntarily (ALS); memory; statins; breath lying down",
       "a": "<b>Cramps since 27; breasts bigger since 35, was ashamed; one daughter, then none; mother's brother 'weak in the legs, died at 78'.</b>",
       "k": "key",
       "min": 1,
       "why": "An uncle on the mother's side who lived to 78. ALS doesn't do that.",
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
       "t": "STRENGTH near the trunk/far away; wasting; CHIN when whistling: trembles?; TONGUE: furrow in the middle; REFLEXES: quiet or BRISK, toes; stiff?; FEELING: vibration in the big toe; hands stretched out: trembling; BREASTS; testicles; neck; breathing lying; jaw jerk",
       "a": "<b>Thighs and shoulders 4/5; chin flutters when whistling; tongue furrowed; reflexes absent, toes down; vibration in the toes weaker; both breasts enlarged.</b>",
       "k": "key",
       "min": 1,
       "why": "No single brisk reflex in eleven years: without a sign from above it isn't classical ALS.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK",
       "tier": 1,
       "tat": 60,
       "a": "<b>1,240.</b>",
       "k": "key",
       "why": "In ALS usually below that. Often led people astray towards 'muscle inflammation'.",
       "sec": "invest"
      },
      {
       "t": "Nerve and muscle test",
       "tier": 2,
       "tat": 60,
       "a": "<b>Old, slow loss of nerve cells everywhere; feeling signals small.</b>",
       "k": "key",
       "why": "Feeling involved: that isn't part of ALS. The needle needs a thoughtful reader.",
       "sec": "invest"
      },
      {
       "t": "Gene test: androgen receptor, CAG repeats (abroad)",
       "tier": 3,
       "tat": 20160,
       "a": "<b>46 repeats (ill from 38).</b>",
       "k": "key",
       "why": "One blood sample ends ten years of a death sentence.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, fats, liver, ultrasound",
       "tier": 1,
       "tat": 1440,
       "a": "<b>7.1%; triglycerides 310; fatty liver.</b>",
       "k": "key",
       "why": "It isn't just nerves. Sugar and fat belong to it, and can be treated.",
       "sec": "invest"
      },
      {
       "t": "Swallowing test and breathing power (FVC)",
       "tier": 1,
       "tat": 60,
       "a": "<b>Coughs with thin water; 78%.</b>",
       "k": "key",
       "why": "The two that decide his lifespan. Measure yearly.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Open the file",
     "q": "'ALS', ten years, still walking, no brisk reflexes. What do you think?",
     "sec": "scenarios",
     "teach": "ALS average 2–4 YEARS; signs from ABOVE (brisk, stiff) + below. DOUBT if: > 5 years slow, NO brisk reflexes, FEELING affected, family, breasts, only one arm. THINK: KENNEDY (man, X), late SMA, MMN (hand, blocks: IMMUNOGLOBULIN helps, again and again!), inclusion body myositis, neck spinal cord, B12. EVERY 'ALS' deserves a second look at 12 months.",
     "options": [
      {
       "t": "Reopen it: man, slow, chin, breasts, mother's brother: Kennedy disease, gene test",
       "ok": true,
       "why": "The tree had long known it.",
       "ref": "SBMA chapter, scenarios (labelled ALS, 10 years stable: test AR CAG repeat), glance, pearls"
      },
      {
       "t": "ALS remains ALS, he's just lucky",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Look before you call it luck."
      },
      {
       "t": "Muscle inflammation because of the CK: cortisone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It worsens his sugar and his muscles."
      },
      {
       "t": "Don't stir it up, it only makes him anxious",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He's been waiting for death for ten years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'What does that mean?'",
     "q": "The gene's found. What do you say in the first minute?",
     "sec": "glance",
     "teach": "FIRST: 'You WON'T die of it soon: near-normal lifespan.' SLOW: handrail on the stairs ~50, stick ~60, wheelchair for some after 60. NO medicine against the cause yet. MUCH helps: swallowing, exercise, sugar. TEN YEARS lost: listen, say sorry on behalf of medicine; mourning + joy at once. LETTER to the earlier hospital. MONEY, work, plans: new.",
     "options": [
      {
       "t": "'It was the wrong illness. This one's slow. You'll most likely grow old with it'",
       "ok": true,
       "why": "He was silent for a long time. Then: 'I sold my cows.'",
       "ref": "SBMA chapter, glance (slow progression, survival near normal), subtitle"
      },
      {
       "t": "'Congratulations!'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He has lost ten years to a wrong word."
      },
      {
       "t": "'It's incurable, unfortunately'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "True, and the wrong first sentence."
      },
      {
       "t": "'The professor was an idiot'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That gives him back nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The forbidden medicine",
     "q": "A clinic abroad has offered him testosterone 'for muscles and manliness'. What do you say?",
     "sec": "drugs",
     "teach": "The faulty RECEPTOR becomes POISONOUS only when testosterone docks on: NEVER TESTOSTERONE/anabolics. That's also why WOMEN with the gene hardly get ill. INSTEAD: gentle strength + endurance (not to exhaustion), protein, SILDENAFIL if wished (no nitrate), breasts: surgery if they bother him; CRAMPS: magnesium, mexiletine (ECG). STATIN: carefully with CK. LEUPRORELIN: Japan only.",
     "options": [
      {
       "t": "'Under no circumstances: in your illness exactly this hormone makes the nerve cells ill'",
       "ok": true,
       "why": "The key that breaks the lock.",
       "ref": "SBMA chapter, scenarios (wants testosterone: avoid, may worsen), patho (androgen binding), pearls"
      },
      {
       "t": "'Try it for three months'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Three months of poison for the nerve cells."
      },
      {
       "t": "'Only as a cream'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The receptor doesn't ask how it got in."
      },
      {
       "t": "'Better a growth hormone'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It raises the sugar and doesn't help."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What he can use",
     "multi": true,
     "q": "What makes a real difference to him in the next ten years? Select all that apply.",
     "sec": "manage",
     "teach": "SWALLOWING: therapist, chin down, thicken, upright; lung infection = main danger. THROAT cramp: calm, breathe in through the nose, passes in a minute; reflux treated. BREATHING yearly FVC. EXERCISE. SUGAR (metformin), fats, liver. FALLS: stick, splint, bathroom. HEART: ECG once. ANAESTHETIC: careful with relaxants. VACCINES. ID card.",
     "options": [
      {
       "t": "Swallowing training: chin to the chest, small sips, thickened drinks",
       "ok": true,
       "why": "Most of those who die of it die of pneumonia.",
       "ref": "SBMA chapter, populations (dysphagia: SLT, aspiration precautions), complications"
      },
      {
       "t": "Treat sugar, fats and liver like in anybody else",
       "ok": true,
       "why": "Part of the illness that has tablets.",
       "ref": "SBMA chapter, drugs (treat diabetes, dyslipidaemia), subtitle (metabolic)"
      },
      {
       "t": "Gentle regular exercise, without going to the limit",
       "ok": true,
       "why": "Rusting is worse than walking.",
       "ref": "SBMA chapter, manage, bt note (physiotherapy); exercise STANDARD"
      },
      {
       "t": "Riluzole",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It's meant for ALS. That was the wrong file."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The daughter",
     "q": "His daughter is 21 and engaged. 'Will I get it too?' What do you say?",
     "sec": "populations",
     "teach": "ON the X: FATHER ill → ALL DAUGHTERS carry it, NO SON gets it from him. DAUGHTER: stays healthy, perhaps cramps. HER children: SONS 50% ill (from 30–50 years), daughters 50% carriers. SHE decides: test?, when?, whom to tell? TESTS of healthy CHILDREN: no (adult illness). MOTHER's sisters: tell them.",
     "options": [
      {
       "t": "'You carry it, but you'll most likely stay healthy. Each son would have a one in two risk of getting it at forty. There's advice for that, and time'",
       "ok": true,
       "why": "Her fiancé came along to the next talk.",
       "ref": "SBMA chapter, subtitle (daughters are obligate carriers; carrier women usually mildly affected or unaffected), populations"
      },
      {
       "t": "'No, only men have it'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "And her sons would find out at forty."
      },
      {
       "t": "'You mustn't have children'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's not for a doctor to say."
      },
      {
       "t": "'One in two that you've got it'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She has it for certain: he only has one X to give."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Doubts the death sentence.</b></li><li>'ALS' for longer than five years, without brisk reflexes: reopen the file.</li><li>Trembling chin, enlarged breasts, high CK, ill uncle on the mother's side: Kennedy disease, gene test.</li><li>Never testosterone. Swallowing, sugar and gentle exercise matter.</li><li>All his daughters carry it, no son. Explain it before the wedding, not after.</li></ul>"
  });

  add({
   "id": "the-eye-that-pushes-forward-43f",
   "chapter": "idiopathic-orbital-inflammation",
   "chapterTitle": "Idiopathic orbital inflammation (orbital pseudotumour)",
   "title": "The eye that pushes forward",
   "teaser": "The day before yesterday she looked tired. Yesterday the lid was swollen. This morning her husband dropped his cup: her right eye's further forward than the left, red, and doesn't want to look up. No fever, no cold. 'Cortisone,' says one colleague, 'then it's gone tomorrow.' He's right. That's exactly the problem.",
   "specialty": "Eye",
   "hue": 216,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "First the Sample, Then the Cortisone",
   "diagnosis": "Inflammation of the eye socket without a known cause (idiopathic orbital inflammation)",
   "patient": "Woman, 43 years, 60 kg",
   "setting": "Eye clinic, JDWNRH",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "84",
    "BP": "122/76",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Behind the eye there's little room. Whatever swells there pushes it forward: pus, thyroid, a tumour, a vessel, or simply an inflammation without a reason. The last can only be claimed when the other four have been asked. Cortisone makes all of them look better for a while, even the lymphoma. Then it has a false alibi."
   },
   "objectives": [
    {
     "t": "Rule out what costs the eye or life today",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use the picture and the sample before the cortisone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Reduce slowly, and doubt the diagnosis if it returns",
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
   "intro": "<p><b>Right eye painful, pushed forward, double vision for three days.</b> <b>Pain above all when moving the eye.</b> No cold, no injury, no fever.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HOW fast (hours: bleeding/pus; days: inflammation; months: tumour/thyroid); PAIN when moving; FEVER, cold, sinus, tooth; injury, insect; SIGHT, colours; double; THYROID, smoking; SUGAR; cancer (BREAST!); nose crusts, blood, hearing (GPA); dry mouth, swollen glands (IgG4, Sjögren); cough, skin (sarcoid, TB); earlier the same; lumps; weight",
       "a": "<b>Three days; sight good; no fever, no sinus; no thyroid, no cancer; same eye three years ago, for a week, healed after 'an injection'.</b>",
       "k": "key",
       "min": 1,
       "why": "'An injection' three years ago: it'll have been cortisone. A second time means: more likely now to need a sample.",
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
       "t": "SIGHT each eye, COLOUR red, PUPIL swinging light: nerve in danger?; how far forward (from above); movements, PAIN; lid: S-shape at the outside?; upper lid pulled up (thyroid)?; feel: lump; feeling of the forehead; hum/pulse; eye pressure; fundus; nose, glands, nodes, breast",
       "a": "<b>Sight 6/6, red colour the same on both sides, pupils normal; 4 mm forward; looking up hurts; lid swollen like an S, firm at the outer top; nothing else.</b>",
       "k": "key",
       "min": 1,
       "why": "The nerve's safe: we've got days, not hours. The S-shape points to the tear gland.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, CRP, sugar",
       "tier": 1,
       "tat": 60,
       "a": "<b>White cells 8,900; CRP 14; sugar 92.</b>",
       "k": "key",
       "why": "With pus in the socket they'd be clearly higher. And no diabetes: no black mould.",
       "sec": "invest"
      },
      {
       "t": "CT/MRI of the eye sockets with contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>Tear gland and the muscle beside it thick up to its tendon, blurred edge; sinuses clear; no bone eaten.</b>",
       "k": "key",
       "why": "TENDON thick too: inflammation. In thyroid eye disease the tendon stays thin.",
       "sec": "invest"
      },
      {
       "t": "Thyroid with antibodies",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "The most common cause of a bulging eye. In 1 of 10 even with normal blood values.",
       "sec": "invest"
      },
      {
       "t": "IgG4, ANCA, ACE, syphilis, TB test, chest X-ray",
       "tier": 2,
       "tat": 7200,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Five names that hide behind 'no cause'.",
       "sec": "invest"
      },
      {
       "t": "Sample from the tear gland, small cut in the lid",
       "tier": 2,
       "tat": 7200,
       "a": "<b>Mixed inflammatory cells, no lymphoma, few IgG4 cells.</b>",
       "k": "key",
       "why": "The gland is easy to reach. Fifteen minutes that make the word 'idiopathic' honest.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pus or not?",
     "q": "A bulging, painful eye. How do you decide whether antibiotics are needed within the hour?",
     "sec": "ddx",
     "teach": "PUS (orbital cellulitis): FEVER, ILL, cold/SINUS, child, white cells: CEFTRIAXONE + metronidazole ± flucloxacillin, CT, ENT TODAY. BLACK crust + SUGAR: MUCOR: amphotericin + theatre. HUM, pulse, after a fall: FISTULA. BLEEDING after a blow: cut the lid corner NOW. NERVE (sight, colour, pupil): TODAY. DOUBT: antibiotic 24–48 h FIRST, don't give cortisone.",
     "options": [
      {
       "t": "No fever, sinuses clear, blood calm, sight good: no pus. If in doubt, antibiotics first for a day or two",
       "ok": true,
       "why": "The order protects: germs first, then inflammation.",
       "ref": "Orbital inflammation chapter, scenarios (fever, sinusitis: cellulitis), glance, bt note (exclude infection before steroids)"
      },
      {
       "t": "Cortisone straight away, then one sees",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With pus, one would see it in the brain."
      },
      {
       "t": "Eye drops for conjunctivitis",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Conjunctivitis doesn't push an eye forward."
      },
      {
       "t": "Cold compresses, a week",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Behind the eye there's no week's worth of room."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Then it's gone tomorrow'",
     "q": "The colleague already has the prednisolone in his hand. Why do you ask for a day?",
     "sec": "pearls",
     "teach": "CORTISONE calms EVERYTHING: also LYMPHOMA, IgG4, sarcoid: 'improves' is NO proof. TEAR GLAND: easy to reach: SAMPLE first (days). MUSCLE only/deep at the tip: risky: cortisone trial allowed, IF picture typical, then watch closely. SECOND time / no better after 1–2 weeks / both sides: sample IN ANY CASE. NERVE pressed: don't wait.",
     "options": [
      {
       "t": "'Because a lymphoma would also be gone tomorrow, and back in half a year. The gland's just under the skin: sample first, cortisone in the evening'",
       "ok": true,
       "why": "Fifteen minutes against a false alibi.",
       "ref": "Orbital inflammation chapter, pearls (steroids before biopsy mask lymphoma), glance, conflicts"
      },
      {
       "t": "'You're right, she's in pain'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Painkillers can bridge a day."
      },
      {
       "t": "'No sample, there might be a scar'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "A small one, in the fold of the lid."
      },
      {
       "t": "'First radiation'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Against an illness without a name?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much, how long?",
     "q": "The sample is clean. 60 kg, sugar normal. How do you treat?",
     "sec": "drugs",
     "teach": "PREDNISOLONE 1 mg/kg = 60 mg in the MORNING, ~2 weeks, then −10 mg/1–2 weeks, below 20 slower: 8–12 WEEKS. BETTER within 24–72 h. BEFORE: TB, hepatitis B, SUGAR, WORMS (ivermectin). WITH: vitamin D/calcium, stomach if NSAID, sugar in the afternoon. NEVER stop abruptly. RELAPSE: METHOTREXATE 15 mg ONCE A WEEK + folic acid; rituximab. MILD: indometacin.",
     "options": [
      {
       "t": "Prednisolone 60 mg in the morning, reduce slowly over two to three months, after checking TB, hepatitis B and worms",
       "ok": true,
       "why": "After two days her husband could drink his tea again.",
       "ref": "Orbital inflammation chapter, glance (systemic corticosteroids), drugs, manage"
      },
      {
       "t": "Prednisolone 60 mg for five days, then stop",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "After ten days the eye's out again."
      },
      {
       "t": "Prednisolone 5 mg for half a year",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Too little for the eye, enough for the bones."
      },
      {
       "t": "Antibiotics for four weeks",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "There's no germ here to fight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Under 15 mg",
     "q": "In the tenth week, at 15 mg, the eye swells again. What do you do?",
     "sec": "scenarios",
     "teach": "RELAPSE ~half. 1. AGAIN: SIGHT, colour, pupil. 2. DOUBT: sample again/old one re-examined (IgG4, lymphoma), CT chest/belly, glands. 3. RAISE to the last dose that worked + STEROID-SPARING: METHOTREXATE weekly (contraception! liver, blood). 4. SCLEROSING (hard, little pain): cortisone hardly helps: early combined. 5. SIDE effects count: bones, sugar.",
     "options": [
      {
       "t": "Check the sight, raise the dose for a while, have the sample looked at again, and add methotrexate once a week",
       "ok": true,
       "why": "Relapse is a question, not just a dose.",
       "ref": "Orbital inflammation chapter, scenarios (relapse on steroid taper: biopsy; steroid-sparing agent), pearls"
      },
      {
       "t": "60 mg for ever",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Bones, sugar, eye pressure."
      },
      {
       "t": "Methotrexate 15 mg every day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "ONCE A WEEK. Daily it kills."
      },
      {
       "t": "Take out the gland, then there's quiet",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She'd have a dry eye for life."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four other bulging eyes",
     "multi": true,
     "q": "What do you decide for these four? Select all the correct ones.",
     "sec": "ddx",
     "teach": "CHILD + fever + sinus: ORBITAL CELLULITIS: today, drip. BOTH, lids pulled up, sweating, smoker: THYROID: stop smoking, SELENIUM, sight. OLD, painless, slowly, salmon-pink: LYMPHOMA: sample. BREAST cancer: eye forward OR sunk in: metastasis. DIABETIC + sour blood + black: MUCOR: hours. AFTER a blow + sight falls: cut the lid corner within the hour.",
     "options": [
      {
       "t": "Boy, 7, cold, 39.4 °C, eye shut and forward: admit at once, antibiotics into the vein, CT",
       "ok": true,
       "why": "He could lose the eye tonight.",
       "ref": "Orbital inflammation chapter, scenarios (orbital cellulitis: antibiotics)"
      },
      {
       "t": "Woman, 38, both eyes big, lids pulled up, trembles, smokes: thyroid blood tests, stop smoking",
       "ok": true,
       "why": "Smoking makes the eyes worse than any hormone.",
       "ref": "Orbital inflammation chapter, ddx (thyroid eye disease); EUGOGO STANDARD"
      },
      {
       "t": "Man, 72, painless pink lump under the lid for months: sample",
       "ok": true,
       "why": "Slow and painless: that's how lymphoma walks in.",
       "ref": "Orbital inflammation chapter, ddx (lymphoma); STANDARD"
      },
      {
       "t": "Man, 58, diabetes, sugar 480, black crust in the nose, eye forward: prednisolone 60 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That's mould. Cortisone would feed it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>First the sample, then the cortisone.</b></li><li>A bulging painful eye: check sight, colour and pupil, and rule out pus, thyroid, vessel and tumour.</li><li>Thick muscle including the tendon and a swollen tear gland: inflammation.</li><li>Cortisone also calms a lymphoma. So take a sample first if the place can be reached.</li><li>60 mg, then reduce over two to three months. If it returns, doubt the diagnosis again.</li></ul>"
  });

  add({
   "id": "the-patient-beside-the-patient-46f",
   "chapter": "caregiver-burden",
   "chapterTitle": "Caregiver (carer) burden",
   "title": "The patient beside the patient",
   "teaser": "She's brought her mother-in-law: washed, combed, in clean clothes. She answers every question about her: tablets, stools, nights. For six years she's been doing it. When you ask, 'And how are you?' she looks behind her, to see whom you mean. Then she notices that there's nobody else there.",
   "specialty": "Family medicine",
   "hue": 306,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks the Second Chair",
   "diagnosis": "Exhausted carer with depression",
   "patient": "Woman, 46 years, 47 kg",
   "setting": "BHU, Trongsa",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "88",
    "BP": "158/96",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There's always a second patient in the room, without a file, without a number. She holds the bag. If she falls ill, two people fall. We talk a great deal about the love in our families, and rightly. But love doesn't replace sleep. The most important medicine this afternoon is a question, asked in private, and a brother-in-law who learns to cook porridge."
   },
   "objectives": [
    {
     "t": "See the second patient, and ask alone",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure the load, and ask about the dangerous thoughts",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Organise relief that begins this week",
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
   "intro": "<p><b>Cares alone for her mother-in-law with dementia, day and night, for six years.</b> <b>Thin, tired; hasn't taken her own pressure tablets for months.</b> Husband works in Phuentsholing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE, door closed: 'How are YOU?'; hours a day, NIGHTS; since when; who helps, who could?; sleep, weight, own illnesses, TABLETS; mood, joy, hopeless; 'Have you thought of dying?' 'Of harming HER or yourself?'; ever shouted, tied, hit? (without blame); money, work, field; children; ara; periods, pain; what gives strength?",
       "a": "<b>'I sleep three hours. Last week I pushed her on to the bed. Then I sat outside and cried. Sometimes I think, if I don't wake up tomorrow, it'd be quiet.' No plan. A brother-in-law lives in the village.</b>",
       "k": "key",
       "min": 1,
       "why": "She'd never have said that with the family there. It took a closed door and four minutes.",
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
       "t": "HER: weight, pressure, sugar, back, hands, thyroid, pale; HER own bruises? THE MOTHER-IN-LAW: bruises, sores, weight, clean, afraid?, bladder full, constipated, pain (= restless at night!), medicines",
       "a": "<b>7 kg lost in a year; back stiff; hands raw. Mother-in-law: clean, no sores, one bruise on the arm; full bladder, hard stool.</b>",
       "k": "key",
       "min": 1,
       "why": "Six years, and no pressure sore: that's top-class nursing. Tell her so.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Twelve questions about the load (Zarit short form, 0–48)",
       "tier": 1,
       "tat": 8,
       "a": "<b>34.</b>",
       "k": "key",
       "why": "From about 17: high. She isn't weak. The load's too heavy.",
       "sec": "invest"
      },
      {
       "t": "Nine questions about mood (PHQ-9)",
       "tier": 1,
       "tat": 5,
       "a": "<b>17; question nine: 'on some days'.</b>",
       "k": "key",
       "why": "Moderately severe depression, with thoughts of death. That's an illness, not a character.",
       "sec": "invest"
      },
      {
       "t": "Blood count, sugar, TSH, kidney",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Hb 9.8; ferritin 7; rest normal.</b>",
       "k": "key",
       "why": "Lack of iron makes her even more tired. Easy to treat.",
       "sec": "invest"
      },
      {
       "t": "Mother-in-law: urine, bladder, stool, pain",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bladder 500 ml, impacted stool.</b>",
       "k": "key",
       "why": "That's why she wanders at night. Whoever treats this gives two women sleep.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The second chair",
     "q": "She says: 'Oh, me? I'm fine. It's my duty.' What do you do?",
     "sec": "glance",
     "teach": "EVERY visit with dementia, stroke, cancer, disability: 'WHO cares?' + ask ALONE. SENTENCE: 'Many who care for years are exhausted. How's it with you?' PRAISE concretely. MEASURE: Zarit, PHQ-9. OWN FILE + number: she's a patient from today. HIDDEN: men, CHILDREN who care (school!), old spouses. DON'T: 'You're so strong.'",
     "options": [
      {
       "t": "Ask the nurse to sit with the mother-in-law, close the door and say: 'Many people in your place can't go on. How are your nights?'",
       "ok": true,
       "why": "She began to speak at the word 'nights'.",
       "ref": "Caregiver chapter, glance (ask the carer privately), pearls (asking in front of patient: not honest)"
      },
      {
       "t": "'Good, then see you in three months'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She'd have carried on until she dropped."
      },
      {
       "t": "'You're a wonderful daughter-in-law, keep it up!'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Praise that locks the door."
      },
      {
       "t": "'You should think about yourself more'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She doesn't have a single free hour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The dark sentence",
     "q": "'If I don't wake up tomorrow, it'd be quiet.' And: 'I pushed her.' How do you respond?",
     "sec": "scenarios",
     "teach": "DON'T be shocked. THANK. ASK clearly: 'Do you think of killing yourself? How? When? What holds you back?' + 'Are you afraid of doing something to her?' NO plan, bonds, help coming: safe PLAN, someone sleeps there TONIGHT, pesticides/tablets locked, NUMBER 112, visit in 1–3 DAYS. PLAN/despair: hospital TODAY with mother-in-law cared for. PUSHED: exhaustion ≠ cruelty; but protect both.",
     "options": [
      {
       "t": "'Thank you for telling me. Do you have a plan to kill yourself?' No plan: tonight somebody else sleeps there, pesticides get locked away, and we'll see each other the day after tomorrow",
       "ok": true,
       "why": "The question doesn't put the thought there. It takes the loneliness out of it.",
       "ref": "Caregiver chapter, scenarios (carer suicidal thoughts: urgent mental health assessment; signs of abuse: safeguarding)"
      },
      {
       "t": "'You mustn't say such things'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Then she'll never say them again. To anyone."
      },
      {
       "t": "Report her to the police because of the push",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She needs sleep, not a court."
      },
      {
       "t": "Write it down and carry on with the mother-in-law",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "You've heard the most important sentence of the day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who helps?",
     "multi": true,
     "q": "What's arranged this week? Select all that apply.",
     "sec": "manage",
     "teach": "FAMILY meeting (phone with husband): who takes which NIGHT? List of tasks; money. RESPITE: 1–2 nights a week, one free day; ward bed for 1–2 weeks in a crisis. MOTHER-in-law better: bladder, STOOL, pain, day light, no nap, risky medicines out. SKILLS: turning, bathing, answering without arguing. NEIGHBOURS, village health worker, Desuung, temple. YOUNG carers: school.",
     "options": [
      {
       "t": "A family talk: the brother-in-law takes over three nights a week, the husband pays for help and rings every day",
       "ok": true,
       "why": "The brother-in-law said, 'She never told us anything.' Nobody had asked, either.",
       "ref": "Caregiver chapter, glance (respite and community support), manage, bt note"
      },
      {
       "t": "Treat the mother-in-law's bladder and constipation, so that the nights become quieter",
       "ok": true,
       "why": "The best sleeping tablet for both was a tube and a laxative.",
       "ref": "Caregiver chapter, manage (care coordination); dementia care STANDARD"
      },
      {
       "t": "The village health worker comes every week and shows her tricks for lifting and washing",
       "ok": true,
       "why": "Skill spares the back and the temper.",
       "ref": "Caregiver chapter, subtitle (skills training), bt note (village health workers)"
      },
      {
       "t": "Haloperidol for the mother-in-law, so that she lies still",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Stroke, falls, stiffness. And the bladder's still full."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her own illness",
     "q": "PHQ-9 17, ferritin 7, 158/96 without tablets. What does she get?",
     "sec": "drugs",
     "teach": "DEPRESSION moderate–severe: TALKING (weekly) + FLUOXETINE 20 mg in the MORNING; works in 2–4 weeks, 6–12 months; first weeks: restless/thoughts: see her after 1 week. IRON 60 mg 1 × daily/every other day, 3 months. PRESSURE: AMLODIPINE 5 mg again. SLEEP: through relief, NOT DIAZEPAM. NOT: NSAID with it unprotected. HER review: diary, own appointment.",
     "options": [
      {
       "t": "Fluoxetine 20 mg in the morning with weekly talks, iron, her pressure tablet, and an appointment in her own name",
       "ok": true,
       "why": "The first file in six years with her name on it.",
       "ref": "Caregiver chapter, drugs (treat carer's depression on its merits, e.g. fluoxetine), presentation (neglect of own health)"
      },
      {
       "t": "Diazepam 10 mg at night",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Who then hears the mother-in-law fall? And in six weeks she can't do without."
      },
      {
       "t": "Vitamins, she's only tired",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "17 points aren't only tired."
      },
      {
       "t": "Fluoxetine 80 mg, so that it works faster",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It doesn't work faster, only makes her restless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One year later",
     "q": "The mother-in-law has died at home, in her arms. Everyone looks after the funeral. What do you do for her?",
     "sec": "followup",
     "teach": "VISIT/ring in the first 1–2 weeks + after 7 weeks (49th day) + 6 months. SENTENCE: 'You nursed her so that she never had a sore.' GUILT + RELIEF together are normal. EMPTY day: who's she without this task? DEPRESSION again? NOT stop fluoxetine now. LONG grief > 6–12 months, can't live: help. WORK, own health. ASK her to help others: group.",
     "options": [
      {
       "t": "Visit her: 'You looked after her for seven years, and she never had a single sore. How are you, now that it's quiet?' and come again",
       "ok": true,
       "why": "She said: 'I'm relieved. Am I bad?' No. Tired and human.",
       "ref": "Caregiver chapter, followup (at transitions), subtitle (end-of-life support); bereavement care STANDARD"
      },
      {
       "t": "Nothing, the task is finished",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For her it's only starting."
      },
      {
       "t": "Stop the fluoxetine, now there's no reason any more",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The most dangerous months are just coming."
      },
      {
       "t": "'Be glad that it's over'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She is, and that's just what's tormenting her."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks the second chair.</b></li><li>Where someone's being nursed, there's a second patient. Ask in private: 'How are your nights?'</li><li>Ask clearly about thoughts of death, and about hands that lost their patience, without blame.</li><li>Relief this week: nights shared, bladder and bowels treated, village health worker.</li><li>Her own file, her own treatment, her own appointment. And visit her after the funeral.</li></ul>"
  });
})();
