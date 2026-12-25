/* Clinical Quest cases, set 572 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-star-beside-the-number-52m",
   "chapter": "eosinophilia-approach",
   "chapterTitle": "Eosinophilia: approach in adults",
   "title": "The star beside the number",
   "teaser": "Tomorrow he starts high-dose cortisone for his kidneys. Everything is signed. On the blood count, far down, there's a small star beside a number that nobody looks at. The houseman holds the paper up to the light and says, 'Sir, may I ask something stupid?'",
   "specialty": "Infection and blood",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads the Last Line",
   "diagnosis": "Silent threadworm infection (Strongyloides) found before cortisone",
   "patient": "Man, 52 years, 60 kg",
   "setting": "Medical ward, Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "78",
    "BP": "138/86",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Most worms die some day and are gone. This one doesn't: it has children inside its host, for decades, quietly, a few at a time. The body's defence keeps it small. Cortisone sends the defence home. Then the few become millions, and they carry gut germs into the blood."
   },
   "objectives": [
    {
     "t": "Take a high eosinophil count seriously",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Sort the causes with four questions",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat before the cortisone, not after it",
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
   "intro": "<p><b>Swollen legs from a kidney illness; prednisolone 60 mg daily planned for months.</b> <b>Eosinophils 2.1 (normal under 0.5).</b> Rice farmer, feels well otherwise.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "MEDICINES of the last 8 weeks (antibiotic, allopurinol, phenytoin, carbamazepine); RASH + fever (DRESS); asthma, nose; BAREFOOT in fields, raw snails/fish/water plants; itchy wandering lines on the skin; belly, diarrhoea, cough; breathless, chest pain, numb feet (organs!); weight, night sweats, nodes; earlier blood counts; cortisone before?",
       "a": "<b>No new medicines; barefoot in the paddy all his life; now and then an itching red line on the buttock that 'moves' and is gone the next day; feels well.</b>",
       "k": "key",
       "min": 1,
       "why": "A line that wanders several centimetres in hours: only this worm does that.",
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
       "t": "Skin: moving line, rash, scratch marks; face swollen; lungs: wheeze; HEART: failure, murmur; nerves: foot drop; nodes, spleen; belly; swelling; temperature",
       "a": "<b>Swollen shins from the kidney illness; heart, lungs and nerves normal; no nodes; no line today.</b>",
       "k": "key",
       "min": 1,
       "why": "The heart is the organ that eosinophils destroy. Listen first there.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the old blood counts",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.6 two years ago, 1.9 last year, 2.1 now.</b>",
       "k": "key",
       "why": "It has been there for years, on three sheets of paper. Nobody asked.",
       "sec": "invest"
      },
      {
       "t": "Three stool samples on three days, concentrated",
       "tier": 1,
       "tat": 4320,
       "a": "<b>First two: nothing. Third: a few living larvae.</b>",
       "k": "key",
       "why": "One sample misses more than half. The worm gives few larvae.",
       "sec": "invest"
      },
      {
       "t": "Antibodies against Strongyloides",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Positive (sent to JDWNRH/abroad).</b>",
       "k": "key",
       "why": "It finds more than the stool. If it isn't obtainable: treat without it before cortisone.",
       "sec": "invest"
      },
      {
       "t": "Heart: troponin, ECG, ultrasound",
       "tier": 1,
       "tat": 120,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Over 1.5 for a long time: always look at the heart once.",
       "sec": "invest"
      },
      {
       "t": "Film, B12, IgE, chest X-ray",
       "tier": 1,
       "tat": 1440,
       "a": "<b>No young or strange cells; normal; IgE high; lungs clear.</b>",
       "k": "key",
       "why": "No sign of a blood cancer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A small star",
     "q": "Eosinophils 2.1, he feels well, cortisone is planned for tomorrow. Is the number important?",
     "sec": "glance",
     "teach": "EOSINOPHILS: 0.5–1.5 mild; > 1.5 marked. FOUR questions: WORMS? ALLERGY? MEDICINE? ILLNESS (vessels, blood, adrenal)? URGENT the same day: > 1.5 AND breathless, chest pain, foot drop, clot, fever + rash; or > 5–10, or young cells. BEFORE cortisone in ASIA: always think of STRONGYLOIDES, even with NORMAL eosinophils.",
     "options": [
      {
       "t": "Yes: worms are the most common cause, and one of them can kill him under cortisone",
       "ok": true,
       "why": "The 'stupid question' was the cleverest of the day.",
       "ref": "Eosinophilia chapter, glance (Strongyloides; ivermectin before steroids), pearls, bt note"
      },
      {
       "t": "No, many have that here",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Many have the worm here. That's exactly why."
      },
      {
       "t": "It's surely an allergy, cetirizine",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Three years, no asthma, no itching nose."
      },
      {
       "t": "Bone marrow sample at once",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "First the common things. The film shows no strange cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the cortisone",
     "q": "What do you give, and how does the cortisone fit in?",
     "sec": "manage",
     "teach": "IVERMECTIN 200 micrograms/kg: 60 × 0.2 = 12 mg once, repeat the next day, on an empty stomach; again after 2 WEEKS if defence is weakened. THEN cortisone. CAN'T WAIT: give ivermectin on the SAME day. ALBENDAZOLE 400 mg × 2 for 7 days: weaker. NOT in the first third of pregnancy if possible, not < 15 kg without a specialist.",
     "options": [
      {
       "t": "Ivermectin 12 mg today and tomorrow, then begin the prednisolone; repeat the ivermectin after two weeks",
       "ok": true,
       "why": "Four tablets of 3 mg. They separate him from intensive care.",
       "ref": "Eosinophilia chapter, manage (ivermectin cover before steroids), drugs; dose STANDARD (WHO/CDC)"
      },
      {
       "t": "Prednisolone first: it lowers the eosinophils",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The star vanishes, the worm rejoices."
      },
      {
       "t": "Ivermectin 120 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much: drowsy, unsteady, fits."
      },
      {
       "t": "One tablet of albendazole 400 mg, that's what everyone gets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It's enough for roundworm. Not for this one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other way round",
     "q": "The bed next door: 47 years, prednisolone for six weeks, now fever, belly pain, vomiting, cough with blood; Escherichia coli in the blood. Eosinophils: ZERO. What do you think of?",
     "sec": "complications",
     "teach": "HYPERINFECTION: cortisone + GUT GERMS in the blood + lung + belly; eosinophils often MISSING. LOOK for larvae in SPUTUM, stool, urine. IVERMECTIN DAILY until ≥ 2 weeks after the last larva (can't swallow: by tube, rectal). CEFTRIAXONE 2 g or stronger. LOWER cortisone, don't stop suddenly. HIV, HTLV-1. GLOVES + gown.",
     "options": [
      {
       "t": "Hyperinfection by the same worm: larvae in the sputum, ivermectin daily, antibiotic at once, lower the cortisone",
       "ok": true,
       "why": "No eosinophils doesn't mean no worm: the cortisone has hidden them.",
       "ref": "Eosinophilia chapter, complications (Strongyloides hyperinfection), pearls (steroids without ivermectin)"
      },
      {
       "t": "An ordinary blood infection, only ceftriaxone",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The germs keep coming, because the worms keep bringing them."
      },
      {
       "t": "No worm, the eosinophils are zero",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Under cortisone they disappear, and the worm doesn't."
      },
      {
       "t": "Double the prednisolone",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That's the fuel of this fire."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four more stars",
     "multi": true,
     "q": "Four other blood counts with high eosinophils. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "0.8 + asthma, well: NO more tests. 3.2 + BREATHLESS + troponin: HEART: same day: cortisone 1 mg/kg + IVERMECTIN together. NEW MEDICINE 2–8 weeks ago + FEVER + RASH + swollen face: DRESS: STOP, liver, kidney. ASTHMA late + FOOT DROP + nose polyps: EGPA. 2.0 for > 3 MONTHS, nothing found: marrow, gene FIP1L1-PDGFRA: imatinib works.",
     "options": [
      {
       "t": "Woman, 24, 0.8, known asthma, well: no further search",
       "ok": true,
       "why": "Not every star needs a telescope.",
       "ref": "Eosinophilia chapter, scenarios (0.8, asthma, well: no further tests)"
      },
      {
       "t": "Man, 38, 3.2, breathless, troponin high: treat today, cortisone and ivermectin together",
       "ok": true,
       "why": "Every hour costs heart muscle here.",
       "ref": "Eosinophilia chapter, scenarios (Eos 3.2, breathless), glance (organ damage urgent)"
      },
      {
       "t": "Man, 45, carbamazepine for five weeks, fever, rash, swollen face, 4.0: stop it for ever, liver and kidney today",
       "ok": true,
       "why": "The medicine is the enemy, not a germ.",
       "ref": "Eosinophilia chapter, subtitle (DRESS), pearls (ignoring drug history)"
      },
      {
       "t": "Man, 50, 2.0 for five months, everything negative: come back in a year",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It could be a blood illness for which there's a tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six months later",
     "q": "His kidneys are better, eosinophils 0.3 under a little prednisolone. What do you check, and what does the village need?",
     "sec": "followup",
     "teach": "BLOOD count 3–6 months after ivermectin (cortisone lowers too!); ANTIBODIES fall over 6–12 MONTHS; stool if there are complaints. RAINY season, new infection: SHOES in the field, LATRINE, no fresh human dung. FAMILY: same field: blood count/stool. LIST on the ward: every cortisone > 2 weeks, chemo, transplant: IVERMECTIN question.",
     "options": [
      {
       "t": "Repeat the stool and antibodies, rubber boots in the field, examine the family, and a line on the cortisone form: 'Worm treated?'",
       "ok": true,
       "why": "One line on a form protects all who come after him.",
       "ref": "Eosinophilia chapter, followup, bt note; prevention STANDARD (WHO)"
      },
      {
       "t": "Nothing, the number is normal",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Under cortisone it says little."
      },
      {
       "t": "Ivermectin every week for life",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "One proper course is enough, unless he's infected again."
      },
      {
       "t": "He must give up farming",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Boots cost less than a field."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads the last line.</b></li><li>High eosinophils: worms, allergy, medicine, other illness. With heart, lung or nerve signs: today.</li><li>Before every longer course of cortisone in our region: think of Strongyloides.</li><li>Ivermectin 0.2 mg per kilo, two days, then the cortisone. Repeat after two weeks.</li><li>Under cortisone the eosinophils vanish, the worm doesn't.</li></ul>"
  });

  add({
   "id": "the-tea-against-aching-knees-46f",
   "chapter": "sinusoidal-obstruction-syndrome",
   "chapterTitle": "Hepatic sinusoidal obstruction syndrome (veno-occlusive disease)",
   "title": "The tea against aching knees",
   "teaser": "In six weeks her skirt no longer closes. 'Cirrhosis,' says the ultrasound. She's never drunk a drop of ara. Hepatitis: negative. In her bag she has a thermos flask, and while you're talking she keeps taking a sip. 'For my knees,' she says. 'It's only a plant.'",
   "specialty": "Liver",
   "hue": 128,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks What's in the Flask",
   "diagnosis": "Blocked small liver vessels from a poisonous herbal tea (sinusoidal obstruction syndrome)",
   "patient": "Woman, 46 years, 58 kg (52 kg before)",
   "setting": "Medical ward, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "94",
    "BP": "108/68",
    "SpO2": "96%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The liver isn't scarred. It's jammed. Certain plants contain a substance which the liver itself turns into poison, and that glues up its finest vessels. The blood can get in, but not out. So it presses water through the surface like a wet cloth. The first medicine is an empty flask."
   },
   "objectives": [
    {
     "t": "Ask about plants and teas in a way that gets an answer",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell this illness apart from its relatives",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get the water out without harming the kidneys",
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
   "intro": "<p><b>Big belly, pain under the right ribs, 6 kg heavier in six weeks.</b> <b>Yellow eyes for a week.</b> No alcohol. Otherwise healthy.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Without blame: 'What do you take for your health: tea, powder, roots, oil?': since when, how much, who else; tablets: PARACETAMOL, TB, chemo; ARA honestly; hepatitis, transfusion, needles; PILL, pregnancy, clots (Budd-Chiari); TB, heart, breathless lying; fever; black stool, confused; weight; bone marrow transplant",
       "a": "<b>Tea from a yellow-flowering plant by the wayside, three cups a day for eight weeks; sister drinks it too; no pill, no clots; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "The sister must be called TODAY.",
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
       "t": "Yellow; clear, trembling hands; belly: water, LIVER large and TENDER (cirrhosis: small, hard); spleen; spider veins; NECK veins (heart!); lungs; legs; bruises; weigh",
       "a": "<b>Clear; tight belly with water; liver 4 cm below the ribs, painful; no spider veins; neck veins flat; ankles swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "Large, tender, FAST: that's congestion. Flat neck veins: not from the heart.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bilirubin, ALT, albumin, INR, platelets, kidney",
       "tier": 1,
       "tat": 60,
       "a": "<b>4.6; 210; 3.2; 1.5; 96,000; 0.8.</b>",
       "k": "key",
       "why": "Over 2 with a painful liver, weight and water: the pattern fits exactly.",
       "sec": "invest"
      },
      {
       "t": "Needle the belly water",
       "tier": 1,
       "tat": 60,
       "a": "<b>Clear, 120 white cells; albumin gap to the blood 1.6; protein 3.1.</b>",
       "k": "key",
       "why": "Gap ≥ 1.1: pressure in the liver vessels. Protein over 2.5: the dam is BEHIND the sinusoids or in the heart, not cirrhosis.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound with Doppler",
       "tier": 2,
       "tat": 30,
       "a": "<b>Three liver veins OPEN but narrow; blood in the portal vein flows BACKWARDS; heart normal.</b>",
       "k": "key",
       "why": "Open veins: not Budd-Chiari. The jam is in the finest vessels.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>Liver patchy like a map, best around the large veins; no cirrhosis.</b>",
       "k": "key",
       "why": "Typical picture with herbal poisoning.",
       "sec": "invest"
      },
      {
       "t": "Bring the plant (whole, with flower), photo to the plant specialists",
       "tier": 2,
       "tat": 4320,
       "a": "<b>Contains pyrrolizidine alkaloids.</b>",
       "k": "key",
       "why": "The plant is evidence and a warning for the village.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cirrhosis?",
     "q": "The report says cirrhosis. What speaks against it?",
     "sec": "ddx",
     "teach": "CIRRHOSIS: YEARS, small hard liver, spider veins, low albumin. FAST (weeks) + LARGE TENDER liver + water: OUTFLOW blocked: BUDD-CHIARI (large veins shut: clot, pill, polycythaemia), SOS (small vessels: HERBS, chemo, transplant), HEART/tight pericardium (neck veins!). ASK about herbs in EVERY unclear liver. TB of the belly: gap < 1.1.",
     "options": [
      {
       "t": "Six weeks instead of years, a large painful liver, no spider veins: the blood can't get out",
       "ok": true,
       "why": "The speed is the most important finding.",
       "ref": "SOS chapter, presentation, ddx (Budd-Chiari, heart failure), bt note (herbal remedies with new ascites)"
      },
      {
       "t": "Nothing: water in the belly is cirrhosis",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It's the most common, but not in six weeks in a healthy woman."
      },
      {
       "t": "She's certainly hiding the alcohol",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The accusation costs her trust, and you the diagnosis."
      },
      {
       "t": "It's cancer",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The CT shows no lump anywhere in the liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The flask",
     "q": "'Is it the tea? But it's natural!' What do you say?",
     "sec": "patho",
     "teach": "PYRROLIZIDINE plants: ragwort (Senecio), comfrey, heliotrope, Crotalaria, Gynura ('Tu-San-Qi'). LIVER turns them into POISON: glues the vessels. WEEKS to months; CHILDREN more sensitive; also in flour (weed seeds), honey. NO antidote. STOP all of it. OTHERS who drink it: blood + ultrasound. TELL: district health officer, traditional medicine unit (tested remedies).",
     "options": [
      {
       "t": "'Yes, very probably this plant. Please don't drink any more, and please ring your sister now'",
       "ok": true,
       "why": "Natural is what snake venom is, too. And the call is treatment.",
       "ref": "SOS chapter, subtitle (pyrrolizidine herbal teas), pearls (missing herbal tea: ongoing toxin)"
      },
      {
       "t": "'Half a cup a day is all right'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Each cup glues up a little more."
      },
      {
       "t": "'Traditional medicine is all poison'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Not true, and she'll never tell anyone again what she takes."
      },
      {
       "t": "'I can't say', and note 'unclear liver disease'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The next one's already putting the kettle on."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The water",
     "multi": true,
     "q": "The belly is tight, she can hardly breathe lying down. What do you do? Select all that apply.",
     "sec": "manage",
     "teach": "WEIGH daily. SALT < 5 g. SPIRONOLACTONE 100 mg + FUROSEMIDE 40 mg in the morning: goal −0.5 kg a day (with leg swelling −1). TAP if tight; > 5 LITRES: ALBUMIN 8 g per litre. KIDNEY, SODIUM every 2–3 days. NO ibuprofen, NO enalapril, no much saline, PARACETAMOL max 2 g. FEVER/belly pain: tap again (≥ 250 neutrophils).",
     "options": [
      {
       "t": "Tap four to five litres so that she can breathe",
       "ok": true,
       "why": "She feels relief within the hour.",
       "ref": "SOS chapter, manage (paracentesis), subtitle"
      },
      {
       "t": "Spironolactone 100 mg and furosemide 40 mg, weigh every morning",
       "ok": true,
       "why": "The scales steer the dose.",
       "ref": "SOS chapter, drugs (furosemide, spironolactone), pearls (over-hydration: daily weights); doses STANDARD (EASL ascites)"
      },
      {
       "t": "Less salt, and no ibuprofen for the knees",
       "ok": true,
       "why": "It dries up the kidneys, especially now.",
       "ref": "Ascites care STANDARD (EASL); SOS chapter, subtitle (avoid hepatotoxins; sodium restriction)"
      },
      {
       "t": "Three litres of saline because the blood pressure is 108",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The water would be in the belly by the evening."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next level",
     "q": "After ten days: bilirubin 7.9, creatinine 1.6, belly full again. What now?",
     "sec": "complications",
     "teach": "GETTING WORSE = specialist centre NOW: ORGAN failure threatens. HERBS: ANTICOAGULATION (heparin, then warfarin) under supervision if no bleeding; if no better in 2 weeks: a shunt through the liver (TIPS); TRANSPLANT. After bone marrow TRANSPLANT: DEFIBROTIDE early. KIDNEY: stop water tablets, albumin, look for infection. CONFUSED: lactulose.",
     "options": [
      {
       "t": "Ring JDWNRH and the referral centre today: blood thinning, a shunt through the liver or a transplant are open questions",
       "ok": true,
       "why": "The time for this phone call is before the coma.",
       "ref": "SOS chapter, complications (multiorgan failure), manage; anticoagulation and TIPS for herbal SOS STANDARD (expert consensus)"
      },
      {
       "t": "Double the water tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The kidneys are already complaining."
      },
      {
       "t": "Wait for two more weeks, the poison is out",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The poison yes, the blockage no."
      },
      {
       "t": "Prednisolone 60 mg",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "No proof of benefit, and infection threatens."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The village",
     "q": "She's recovering. The sister has a slightly large liver, bilirubin 1.4. Four more families drink the tea. What do you do?",
     "sec": "followup",
     "teach": "SISTER: stop, ultrasound + blood weekly at first. EVERYONE who drinks: list, examine, children FIRST. REPORT to the DHO; plant photo on a poster. TOGETHER with the traditional physician (drungtsho): safe remedies. KNEES: exercise, weight, paracetamol max 2 g, diclofenac GEL. SHE: liver, spleen, varices after 3 months, then half-yearly.",
     "options": [
      {
       "t": "Go there with the health assistant and the drungtsho, take the plant along, examine all the drinkers, children first",
       "ok": true,
       "why": "The best medicine for five families fits on one poster.",
       "ref": "SOS chapter, bt note (traditional herbal remedies), populations (herbal: stop product); outbreak steps STANDARD"
      },
      {
       "t": "Write a report and send it in at the year's end",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Until then the kettle boils every day."
      },
      {
       "t": "Only treat the sister",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "And the children of the other four families?"
      },
      {
       "t": "Forbid all plants in the village",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Nobody will listen, and nobody will talk any more."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks what's in the flask.</b></li><li>Belly water within weeks, a large tender liver: the blood can't get out.</li><li>Ask everyone with unclear liver illness, kindly, about teas, roots and powders.</li><li>Veins open, portal blood flowing backwards: small vessels. Veins shut: Budd-Chiari.</li><li>Stop the plant, weigh daily, water tablets, tap. Look for everyone else who drinks it.</li></ul>"
  });

  add({
   "id": "the-third-boil-on-the-neck-49m",
   "chapter": "skin-abscess-adult",
   "chapterTitle": "Skin abscess and boils (furuncles, carbuncles)",
   "title": "The third boil on the neck",
   "teaser": "The first was squeezed out by his wife, the second got antibiotics, the third is as big as an egg and has five heads. He drives a taxi and says, 'It's the dirty collar.' On his front passenger seat are three empty two-litre bottles. He's very thirsty in this heat. It's December.",
   "specialty": "Skin and surgery",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sees the Bottles",
   "diagnosis": "Carbuncle, with undiscovered diabetes behind it",
   "patient": "Man, 49 years, 84 kg",
   "setting": "Emergency room, Phuentsholing General Hospital",
   "vitals": {
    "Temp": "38.3 °C",
    "Pulse": "104",
    "BP": "142/88",
    "SpO2": "98%",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pus is an enclosed lake. No blood flows in there, so no antibiotic gets in either. First it must drain. And when the same lake keeps forming again and again, it isn't about the skin. Then somebody is supplying sugar."
   },
   "objectives": [
    {
     "t": "Drain first, and do it properly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know who also needs antibiotics",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look behind the third boil, and see the dangerous sister in time",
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
   "intro": "<p><b>Very painful lump on the back of the neck for six days, now with five pus heads.</b> <b>Third boil this year.</b> Amoxicillin for four days, no help.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How long, how FAST; pain worse than it looks?; fever, shivering; squeezed?; earlier boils, FAMILY too?; THIRST, urine at night, weight; HIV risk, cortisone, chemo; injections; allergy (penicillin); headache, eyes (face); blood thinners; armpits, groin (hidradenitis); last tetanus",
       "a": "<b>6 kg lighter since the summer, up four times a night; wife had a boil too; shivered yesterday; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Thirst, urine, weight, boils: four signposts to the same house.",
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
       "t": "Size, soft?, number of heads; REDNESS: draw the edge with a pen; pain FAR beyond the redness, crackling, black, blisters, numb (necrotising!); nodes; face: nose, eyelids; clear, breathing (ketones: smell); mouth, feet",
       "a": "<b>7 cm, hard rim, soft in the middle, five openings; 4 cm of redness around it; no crackling, pain only there; feet: numb toes.</b>",
       "k": "key",
       "min": 1,
       "why": "Numb toes: the sugar has been there for years already.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sugar from the finger, at once",
       "tier": 1,
       "tat": 2,
       "a": "<b>348.</b>",
       "k": "key",
       "why": "Every carbuncle gets this drop of blood. It costs less than the plaster.",
       "sec": "invest"
      },
      {
       "t": "Ketones, blood gas or bicarbonate, kidney",
       "tier": 1,
       "tat": 20,
       "a": "<b>Ketones 0.6; bicarbonate 23; 1.0.</b>",
       "k": "key",
       "why": "No acid. He can be operated on today.",
       "sec": "invest"
      },
      {
       "t": "HbA1c",
       "tier": 1,
       "tat": 1440,
       "a": "<b>11.4%.</b>",
       "k": "key",
       "why": "Not 'only stress from the infection'. It's been high for months.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the lump",
       "tier": 1,
       "tat": 10,
       "a": "<b>Several chambers with pus, 3 cm deep.</b>",
       "k": "key",
       "why": "Chambers: whoever only pricks in the middle leaves four of them full.",
       "sec": "invest"
      },
      {
       "t": "Pus for culture; HIV test",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Staphylococcus aureus: resistant to cloxacillin, sensitive to cotrimoxazole and doxycycline; HIV negative.</b>",
       "k": "key",
       "why": "That's why amoxicillin couldn't help, apart from the pus.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First what?",
     "q": "7 cm, five heads, pus in chambers. What's the actual treatment?",
     "sec": "glance",
     "teach": "PUS → KNIFE. CUT long enough, open ALL chambers with the finger/clamp, RINSE, leave OPEN. PAIN: numb generously around it; LARGE carbuncle: theatre, ketamine. NO tight packing; loose gauze. SMALL boil: warm compresses. NEVER squeeze, never on the FACE. NOT soft yet: ultrasound. TETANUS.",
     "options": [
      {
       "t": "Open it widely under good anaesthesia, break all the chambers, rinse, leave it open",
       "ok": true,
       "why": "He sleeps that night for the first time in a week.",
       "ref": "Skin abscess chapter, glance (I&D), manage, pearls (antibiotics without drainage)"
      },
      {
       "t": "A stronger antibiotic and come back in a week",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "No blood flows into the lake."
      },
      {
       "t": "Suck it out with a needle",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Four of five chambers stay full."
      },
      {
       "t": "Press it out firmly",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "This pushes the germs into the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "An antibiotic, too?",
     "q": "After the cut: does he also need an antibiotic, and which?",
     "sec": "manage",
     "teach": "YES if: FEVER, redness > 2–5 cm around, abscess ≥ 2 cm, DIABETES, weak defence, very old/young, FACE/hand/genitals, no improvement. MRSA suspected (failed cloxacillin/amoxicillin, family): COTRIMOXAZOLE 960 mg × 2 (or DOXYCYCLINE 100 mg × 2) 5–7 days. OTHERWISE CLOXACILLIN 500 mg × 4. ILL: i.v. (vancomycin). CHECK after 48 h.",
     "options": [
      {
       "t": "Yes: fever, diabetes, 7 cm. Cotrimoxazole 960 mg twice daily for seven days, check in 48 hours",
       "ok": true,
       "why": "Three reasons, one would be enough.",
       "ref": "Skin abscess chapter, subtitle (criteria; MRSA choice), drugs; doses STANDARD (IDSA)"
      },
      {
       "t": "No, the knife is always enough",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "For a small boil in a healthy person. Not here."
      },
      {
       "t": "Amoxicillin again, but longer",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It failed because the germ destroys it."
      },
      {
       "t": "Gentamicin cream",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It doesn't get into the depth and breeds resistance."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "348",
     "q": "What do you do about the sugar today?",
     "sec": "populations",
     "teach": "INFECTION + sugar 348 + losing weight: INSULIN now: NPH 0.2 units/kg = 84 × 0.2 = about 16 units daily, GLUCOMETER, teach. + METFORMIN 500 mg × 2 when he's eating, kidney good. KETONES > 3 / acid: DKA way. SUGAR under 180: the wound heals. THEN: eyes, urine, feet (numb!), pressure, LDL. LATER often without insulin.",
     "options": [
      {
       "t": "Tell him he has diabetes, begin insulin, 16 units daily, and metformin; feet and eyes next week",
       "ok": true,
       "why": "The boil has perhaps saved his kidneys.",
       "ref": "Skin abscess chapter, bt note (check glucose in every carbuncle), populations (diabetes); insulin start STANDARD (ADA/WHO)"
      },
      {
       "t": "'Eat less sugar, come in three months'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "348 with fever and weight loss won't wait."
      },
      {
       "t": "Nothing, that's from the infection",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "An HbA1c of 11.4% says: for months."
      },
      {
       "t": "Insulin 160 units",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times too much. He wouldn't see the morning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sister of the boil",
     "q": "At 2:00 the nurse calls about another patient: small red spot on the thigh since noon, 'he's screaming, although you hardly see anything', 39.6 °C, pressure 88/50. What do you do?",
     "sec": "complications",
     "teach": "PAIN much WORSE than it looks + ill = NECROTISING FASCIITIS: HOURS. LATER: violet, blisters, numb, crackling. NO waiting for CT or labs. SURGEON at once, cut WIDELY, again after 24 h. MEROPENEM 1 g or PIP-TAZO 4.5 g + VANCOMYCIN 25 mg/kg + CLINDAMYCIN 900 mg (stops the poison). FLUID 30 ml/kg, noradrenaline.",
     "options": [
      {
       "t": "Wake the surgeon: necrotising fasciitis, theatre within the hour, three antibiotics, fluid",
       "ok": true,
       "why": "Here you don't treat the picture. You treat the scream.",
       "ref": "Skin abscess chapter, glance and pearls (ignoring pain out of proportion: NF death), subtitle (red flags)"
      },
      {
       "t": "Draw a line and look again in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By the morning the line would be at his navel."
      },
      {
       "t": "Morphine and cotrimoxazole tablets",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It calms the only witness."
      },
      {
       "t": "First an MRI",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "In that hour the leg dies, and then he does."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "Two weeks later the wound is clean, sugar 140. What helps against the fourth boil? Select all that apply.",
     "sec": "followup",
     "teach": "≥ 2–3 boils in 6 months: SUGAR, HIV, HAIR/shaving, armpits + groin (hidradenitis?). WHOLE household at the same time for 5 DAYS: nose ointment MUPIROCIN × 2, wash with CHLORHEXIDINE 4%, own TOWEL, change bed linen + collar hot. SEVERE/young/family: PVL germ. NOSE boil: never squeeze: HEADACHE, swollen EYE: sinus clot: hospital.",
     "options": [
      {
       "t": "Mupirocin in the nose and washing with chlorhexidine for five days, the whole family at once",
       "ok": true,
       "why": "Otherwise the germ just goes round the house.",
       "ref": "Skin abscess chapter, subtitle (decolonisation, household contacts), scenarios (third boil)"
      },
      {
       "t": "Own towel, hot-washed collars and bedding, short nails",
       "ok": true,
       "why": "Cheap, and as important as the ointment.",
       "ref": "Skin abscess chapter, subtitle (hygiene); STANDARD"
      },
      {
       "t": "Keep the sugar under 180, that's the best protection",
       "ok": true,
       "why": "Without sugar the lake lacks its supply.",
       "ref": "Skin abscess chapter, pearls (missing diabetes: recurrence)"
      },
      {
       "t": "Cotrimoxazole every day for a year",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It harms the marrow and kidney, and the germ learns."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sees the bottles.</b></li><li>Pus needs a knife, not just a tablet.</li><li>Antibiotic as well with fever, diabetes, over 2 cm, face or hand.</li><li>Every carbuncle and every second boil: a drop of blood for sugar.</li><li>Pain much worse than the look: necrotising fasciitis, theatre within the hour.</li></ul>"
  });

  add({
   "id": "four-operations-nothing-found-36f",
   "chapter": "chronic-pelvic-pain-female",
   "chapterTitle": "Chronic pelvic pain in women",
   "title": "Four operations, nothing found",
   "teaser": "In her folder are four operation reports. Each ends with the same sentence: 'No cause found.' She's read it as: 'You're imagining it.' She sits on the very edge of the chair. Not out of politeness. She can't sit any other way.",
   "specialty": "Women's health",
   "hue": 322,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Believes Her First",
   "diagnosis": "Chronic pelvic pain with several sources (pelvic floor, bowel and cycle)",
   "patient": "Woman, 36 years, 54 kg",
   "setting": "Women's clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "82",
    "BP": "116/74",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The doctors were looking for ONE culprit. There isn't one. There's a small orchestra: a muscle that never lets go, a gut that cramps, a cycle that turns up the volume, and nerves that have learnt to hear every note as a scream. You don't cut an orchestra out. You turn down one instrument after the other."
   },
   "objectives": [
    {
     "t": "Begin with belief, and find the warning signs first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Hear each source separately",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make a plan without a fifth operation and without opioids",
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
   "intro": "<p><b>Pain low in the belly on most days for four years.</b> <b>Four keyhole operations without a finding.</b> Tramadol three times a day, it hardly helps any more.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE, what does it feel like; DIARY 2–3 cycles; with period, before it; BOWEL: better after stool, bloated; BLADDER: urge, pain when full; SEX, SITTING; back; operations, births; infection, TB; sleep, mood; alone and gently: 'Has anyone ever hurt you?' WARNING: bleeding after sex/menopause, weight, blood in stool/urine, > 50 new; what does she BELIEVE it is?",
       "a": "<b>Pain when sitting and during sex; bloated, better after stool; worse for five days before the period; no bleeding, no weight loss; 'Nobody has ever asked me whether I was hurt.' (Yes, years ago; safe today.)</b>",
       "k": "key",
       "min": 1,
       "why": "A door opens that four operations didn't find. Go through slowly, only as far as she wants.",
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
       "t": "Only with consent, in her pace, with a companion; stop at any time; belly: ONE finger on the painful spot, lift the head (worse = belly WALL); scars; PELVIC FLOOR: one finger, tense?, trigger points; womb: moves?, nodules behind (endometriosis); cervix looked at; hips, back",
       "a": "<b>Belly soft; pelvic floor hard as wood on both sides: 'THAT's my pain!'; womb movable, no nodules; cervix healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "After four operations one finger finds it. The muscle doesn't show on any camera.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test, urine, swabs for chlamydia and gonorrhoea",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "Three cheap tests that belong at the beginning.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound through the vagina",
       "tier": 1,
       "tat": 20,
       "a": "<b>Womb and ovaries normal.</b>",
       "k": "key",
       "why": "Good news. But 'normal' only means: nothing you can see.",
       "sec": "invest"
      },
      {
       "t": "Cervical cancer screening",
       "tier": 1,
       "tat": 10080,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Overdue for years, because everyone was only looking at the pain.",
       "sec": "invest"
      },
      {
       "t": "Pain diary over two cycles",
       "tier": 1,
       "tat": 86400,
       "a": "<b>Every day 4–5; before the period 8; after stool 2 less; long sitting 3 more.</b>",
       "k": "key",
       "why": "The diary draws the orchestra.",
       "sec": "invest"
      },
      {
       "t": "TB: chest X-ray, sample from the womb lining (GeneXpert)",
       "tier": 2,
       "tat": 4320,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "In our region it belongs to the list, above all with childlessness.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first sentence",
     "q": "'They all say there's nothing.' What do you reply?",
     "sec": "overview",
     "teach": "SAY: 'I believe you. The pain is real. That nothing was SEEN doesn't mean nothing's THERE.' EXPLAIN: muscles, gut, nerves don't show on camera; nerves learn pain and become over-sensitive. ASK for her goals: work, sleep, closeness. PROMISE: not a miracle, but a plan and the next date. WARNING signs checked: say so.",
     "options": [
      {
       "t": "'I believe you. Your pain is real. A camera doesn't see muscles or nerves. Let's find out what's playing along'",
       "ok": true,
       "why": "She leaned back for the first time. Only for a moment.",
       "ref": "Pelvic pain chapter, subtitle (explanation and validation, shared plan), overview"
      },
      {
       "t": "'Good news: you're healthy!'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She's heard it four times, and each time went home more lonely."
      },
      {
       "t": "'It's psychological'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The soul plays along, but the muscle is as hard as wood."
      },
      {
       "t": "'Then a fifth operation'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It'd be the fifth sentence that hurts."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who's playing?",
     "q": "Which sources can you hear in her?",
     "sec": "presentation",
     "teach": "SEARCH in five rooms: WOMB/ovary (CYCLE: endometriosis possible even if ultrasound normal), GUT (better after stool, bloated: IRRITABLE bowel), BLADDER (urge, hurts when full), MUSCLES/nerves (sitting, sex; PELVIC FLOOR; belly wall: scar nerve), SOUL + sleep. USUALLY 2–3 at once. PAST violence raises the volume, doesn't invent the pain.",
     "options": [
      {
       "t": "Three: the pelvic floor, an irritable bowel, and the cycle that makes it louder",
       "ok": true,
       "why": "Three names instead of 'nothing found'.",
       "ref": "Pelvic pain chapter, subtitle (contributors), glance, qbank (IBS, bladder pain coexist)"
      },
      {
       "t": "Only endometriosis, surely overlooked four times",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Possible as a part, but it doesn't explain the hard muscle or the bowel."
      },
      {
       "t": "A hidden appendix",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "An appendix doesn't smoulder for four years."
      },
      {
       "t": "None, since all the tests are normal",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The finger has found one, the diary two."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "multi": true,
     "q": "What do you put into the plan? Select all that apply.",
     "sec": "manage",
     "teach": "PELVIC FLOOR: PHYSIOTHERAPY (letting go, not clenching!), breathing, warmth. CYCLE: hormone trial 3–6 MONTHS: levonorgestrel coil, progestogen or pill without a break. GUT: regular meals, soluble fibre, less trigger food, mebeverine/hyoscine. NERVES: AMITRIPTYLINE 10 mg at night, slowly to 25–50. TALK therapy. ONE thing at a time, measure after 4–6 weeks.",
     "options": [
      {
       "t": "Physiotherapy that teaches the pelvic floor to let go",
       "ok": true,
       "why": "The first treatment that is aimed at the painful spot.",
       "ref": "Pelvic pain chapter, subtitle (pelvic floor: physiotherapy), glance"
      },
      {
       "t": "A hormone trial for three to six months, such as the hormone coil or the pill without a break",
       "ok": true,
       "why": "It turns down the five worst days.",
       "ref": "Pelvic pain chapter, subtitle (hormonal suppression), scenarios (cyclical pain), bt note"
      },
      {
       "t": "Amitriptyline 10 mg at night, increase slowly",
       "ok": true,
       "why": "It calms nerves, gut and sleep with one small tablet.",
       "ref": "Pelvic pain chapter, drugs (amitriptyline); dose STANDARD (NICE neuropathic pain)"
      },
      {
       "t": "Clench the pelvic floor a hundred times a day",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's already clenched. She must learn to let go."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tramadol",
     "q": "She takes 100 mg three times a day, for two years. 'Without it I shake.' What do you do?",
     "sec": "pearls",
     "teach": "OPIOIDS for long: weaker, louder pain (hyperalgesia), constipation (hurts the gut!), DEPENDENT, fits. SHAKING = body used to it, not 'weakness'. REDUCE by ~10% every 2–4 WEEKS: 300 → 250–275 …, never abruptly. AMITRIPTYLINE + TRAMADOL: serotonin, fits: LOW dose, watch. NALOXONE thought. PARACETAMOL. PRAISE each step.",
     "options": [
      {
       "t": "'Your body has got used to it, that isn't your fault. We'll reduce it slowly, by 25 to 50 mg every two to four weeks, while the other things begin to work'",
       "ok": true,
       "why": "Nobody falls when the stairs have steps.",
       "ref": "Pelvic pain chapter, pearls (opioids long-term: dependence), subtitle (avoid opioids); taper STANDARD (CDC 2022)"
      },
      {
       "t": "Stop it from today",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Shaking, sweating, pain at 10, and she'll never come back."
      },
      {
       "t": "Change to morphine, it's stronger",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A bigger hole in the same road."
      },
      {
       "t": "Increase to 200 mg four times a day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Twice the maximum of 400 mg: fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six months later",
     "q": "Pain 3 of 10, tramadol gone, back at work. In a bad week she asks, 'Is it starting again? Do I need a scan?' What do you say?",
     "sec": "followup",
     "teach": "BAD weeks belong to it: PLAN ready: warmth, breathing, exercises, paracetamol + ibuprofen for a few days, less load, call. NOT each time a new scan. NEW + different = look: bleeding after sex/between, weight, fever, blood in stool/urine, pain suddenly one-sided (twisted ovary, tubal PREGNANCY: test). DATE every 3 months, even when well.",
     "options": [
      {
       "t": "'Setbacks are part of it. Take your plan for bad weeks. If it feels NEW or if you bleed, have fever or lose weight, come straight away'",
       "ok": true,
       "why": "She knows the difference now. That's freedom.",
       "ref": "Pelvic pain chapter, followup (review every 3 months), glance (red flags)"
      },
      {
       "t": "'A CT every time, to be on the safe side'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Each scan says to her: you're ill after all."
      },
      {
       "t": "'Then the operation after all'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The report would have the same last sentence."
      },
      {
       "t": "'Don't come any more, you're healed'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A fixed date takes the edge off the fear."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Believes her first.</b></li><li>Pelvic pain for over six months usually has two or three sources at once.</li><li>First the warning signs: bleeding, weight, blood in stool or urine, new after 50.</li><li>Feel the pelvic floor. It doesn't show on any camera.</li><li>Physiotherapy, hormone trial, gut, low amitriptyline. No fifth operation, tramadol slowly out.</li></ul>"
  });

  add({
   "id": "the-belly-that-isnt-a-baby-48f",
   "chapter": "polycystic-liver-disease",
   "chapterTitle": "Polycystic liver disease (PLD)",
   "title": "The belly that isn't a baby",
   "teaser": "People in the bus give up their seats for her: 'When's it due?' She's 48. She smiles and sits down, it's easier that way. She can only eat three spoonfuls. The health assistant wants to drain the 'water'. He's already holding the needle.",
   "specialty": "Liver",
   "hue": 176,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Puts the Needle Down",
   "diagnosis": "Polycystic liver (with polycystic kidneys)",
   "patient": "Woman, 48 years, 51 kg, 152 cm",
   "setting": "Medical outpatient, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "80",
    "BP": "152/94",
    "SpO2": "97%",
    "RR": "18"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "A liver can be five times its size and still do its work perfectly. The blood values are normal, and so everyone says, 'The liver isn't the problem.' But it's sitting on her stomach. She isn't starving from illness, she's starving from lack of space."
   },
   "objectives": [
    {
     "t": "Distinguish water, liver and lump by hand and ultrasound",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know what lets the cysts grow",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the treatment by the shape of the cysts, and look at the kidneys and family",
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
   "intro": "<p><b>Belly has grown over six years, tight; full after three spoonfuls.</b> <b>Thin arms and face.</b> Taking hormone tablets for hot flushes for a year.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How fast (weeks or years)?; full early, vomiting, breathless lying, hernia; WEIGHT without the belly (arms!); fever, sudden pain (infection, bleed in a cyst); yellow; HORMONES, pill, births; KIDNEY: pressure, blood in urine, stones; FAMILY: dialysis, big belly, HEADACHE thunderclap/brain bleed; dogs, sheep (hydatid); alcohol, hepatitis",
       "a": "<b>Six years, faster since the hormone tablets; four births; brother on dialysis at 50; mother died 'suddenly of a headache'; no dogs.</b>",
       "k": "key",
       "min": 1,
       "why": "Dialysis and a sudden death from headache: cysts in the kidneys, and weak vessels in the head.",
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
       "t": "Tap (water: dull at the sides, moves when she turns); LIVER: edge down to?, bumpy?; KIDNEYS both sides large?; legs swollen (big vein squeezed); hernia; arm muscles, grip; yellow, spider veins; pressure",
       "a": "<b>Liver bumpy, down into the pelvis; no shifting dullness; both flanks full; ankles slightly swollen; arms very thin; not yellow.</b>",
       "k": "key",
       "min": 1,
       "why": "No shifting: no water. The needle would have hit the liver.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hundreds of thin-walled cysts in the liver, both kidneys large and full of cysts; no water; no daughter cysts.</b>",
       "k": "key",
       "why": "Thin wall, only fluid, no inner layers: no hydatid. Never prick before this picture.",
       "sec": "invest"
      },
      {
       "t": "Liver values, albumin",
       "tier": 1,
       "tat": 60,
       "a": "<b>ALP 168; otherwise normal; albumin 3.6.</b>",
       "k": "key",
       "why": "The factory is working. It's only too big.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, urine",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.5 (eGFR about 43); 4.6; a little protein.</b>",
       "k": "key",
       "why": "The brother's illness is here too. Pressure is now the most important medicine.",
       "sec": "invest"
      },
      {
       "t": "CT for the volume (without contrast)",
       "tier": 2,
       "tat": 60,
       "a": "<b>Liver 6.8 litres (normal about 1.5); no single large cyst; all parts affected.</b>",
       "k": "key",
       "why": "Many small ones everywhere: the needle has no target.",
       "sec": "invest"
      },
      {
       "t": "MRI of the arteries in the head (no contrast)",
       "tier": 3,
       "tat": 20160,
       "a": "<b>No bulge.</b>",
       "k": "key",
       "why": "Polycystic kidneys + a relative with a brain bleed: look once, before it bursts.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "The health assistant wants to tap the 'water'. What do you say?",
     "sec": "ddx",
     "teach": "BEFORE each tap: does the dullness MOVE? ULTRASOUND. BIG BELLY: water, LIVER, spleen, ovary cyst, bladder, pregnancy, gas. CYSTS in the liver: THIN, many: polycystic. LAYERS/daughter cysts + dogs: HYDATID: prick = shock + spread. THICK wall + nodules: tumour. SACS connected with ducts: Caroli. FEVER + one: abscess.",
     "options": [
      {
       "t": "'Put the needle down, please. It doesn't move when she turns. First ultrasound'",
       "ok": true,
       "why": "A minute with the hand saves a bleeding liver.",
       "ref": "Polycystic liver chapter, ddx (hydatid, cystadenoma, Caroli), invest (US)"
      },
      {
       "t": "'Yes, but only one litre'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "One litre of blood, perhaps."
      },
      {
       "t": "Water tablets first",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They dry out her kidneys, not the cysts."
      },
      {
       "t": "Pregnancy test and home",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A good idea, but it doesn't end here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablets",
     "q": "She takes oestrogen against hot flushes and ibuprofen for the feeling of tightness. What do you do?",
     "sec": "pearls",
     "teach": "OESTROGEN makes liver cysts GROW: STOP (pill, hormones); hot flushes: venlafaxine, gabapentin (kidney dose), cool, or oestrogen-free. IBUPROFEN: kidney! PARACETAMOL max 3 g. PRESSURE: ENALAPRIL 5 mg or LOSARTAN 50 mg, goal < 130/80; potassium + creatinine after 1–2 weeks. SALT little, DRINK well. Contact sport: careful.",
     "options": [
      {
       "t": "Stop both; paracetamol instead, a hormone-free way against the flushes, and losartan for the pressure",
       "ok": true,
       "why": "Two tablets fewer, and the cysts lose their fertiliser.",
       "ref": "Polycystic liver chapter, glance (avoid oestrogen), pearls (oestrogen use), scenarios; ADPKD care STANDARD (KDIGO 2025)"
      },
      {
       "t": "Continue the oestrogen, it's only a small dose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Since that small dose it's growing faster."
      },
      {
       "t": "Double the ibuprofen",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "With an eGFR of 43 a road to dialysis."
      },
      {
       "t": "Stop the oestrogen, and add spironolactone and potassium tablets for the ankles",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It's a squeezed vein. And her potassium would climb."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which way?",
     "q": "6.8 litres, hundreds of small cysts everywhere, she's losing weight. Which treatment fits?",
     "sec": "manage",
     "teach": "By SHAPE: no complaints: NOTHING. ONE big one (> 5 cm): empty + ALCOHOL (sclerotherapy); emptying alone fills up again. SEVERAL at the edge: unroof (keyhole). EVERYWHERE + complaints: LANREOTIDE/OCTREOTIDE monthly: −3 to −7%. HUGE + thin arms/can't eat: TRANSPLANT (good chance, although values are NORMAL), with kidney if needed.",
     "options": [
      {
       "t": "Refer: monthly octreotide or lanreotide as a trial, and at the same time assess for a transplant, because she's wasting away",
       "ok": true,
       "why": "The liver works, but she's starving beside it.",
       "ref": "Polycystic liver chapter, manage, glance, pearls (ignoring malnutrition: late transplant), subtitle"
      },
      {
       "t": "Prick each cyst one after the other",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Hundreds. And each fills up again."
      },
      {
       "t": "Nothing, the liver values are normal",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Look at her arms: she's wasting away."
      },
      {
       "t": "Everolimus or ursodeoxycholic acid",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Tested, and didn't bring the hoped-for benefit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fever",
     "q": "In March: 39.2 °C, one spot under the right ribs is very painful. White cells 17,000. What do you do?",
     "sec": "complications",
     "teach": "CYST INFECTED: FEVER + one tender spot, CRP high. ULTRASOUND/CT often unclear; PET best. CULTURES first. CIPROFLOXACIN 500 mg × 2 (gets into cysts) for 4–6 WEEKS; ill: CEFTRIAXONE 2 g i.v. + cipro. NO better in 3–5 DAYS or > 5 cm: DRAIN. DIFFERS: BLEED into a cyst (sudden pain, no fever), stones, bile duct, kidney cyst.",
     "options": [
      {
       "t": "Blood cultures, ceftriaxone, then ciprofloxacin 500 mg twice daily for four to six weeks; drain it if there's no improvement",
       "ok": true,
       "why": "Not every medicine swims into a cyst. This one does.",
       "ref": "Polycystic liver chapter, scenarios (fever + painful cyst), drugs (ciprofloxacin), subtitle (prolonged)"
      },
      {
       "t": "Amoxicillin for five days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Hardly gets into the cyst, and much too short."
      },
      {
       "t": "Paracetamol, that's how polycystic livers are",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Cysts hurt, but they don't make 39.2 °C."
      },
      {
       "t": "Gentamicin 240 mg daily for six weeks",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Doesn't get into the cyst, but into the ear and the kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The children",
     "multi": true,
     "q": "Three grown-up children, 27, 24 and 19, all healthy. What do you recommend? Select all that apply.",
     "sec": "followup",
     "teach": "POLYCYSTIC KIDNEYS: each child 50%. PRESSURE every year from now on: costs nothing, protects most. ULTRASOUND after a TALK (job, insurance, wish): < 30: ≥ 3 kidney cysts in all = yes. DAUGHTERS: contraception without oestrogen if the LIVER is affected. HEAD arteries: if a relative bled. SALT, no ibuprofen, no smoking.",
     "options": [
      {
       "t": "Measure the pressure of all three, every year",
       "ok": true,
       "why": "The cheapest medicine for a kidney.",
       "ref": "Polycystic liver chapter, subtitle (check kidneys and family), bt note (screen family)"
      },
      {
       "t": "Offer an ultrasound, after a talk about what the answer would mean",
       "ok": true,
       "why": "They may also decide: not yet.",
       "ref": "Polycystic liver chapter, bt note; counselling STANDARD (KDIGO 2025)"
      },
      {
       "t": "Daughter with liver cysts: contraception without oestrogen",
       "ok": true,
       "why": "The coil protects without feeding.",
       "ref": "Polycystic liver chapter, glance (avoid oestrogen)"
      },
      {
       "t": "CT with contrast for all three, every year",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Radiation and contrast for healthy kidneys."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Puts the needle down.</b></li><li>Doesn't the dullness move? Then it isn't water. First the ultrasound.</li><li>Normal liver values, but a huge liver: she's starving from lack of space.</li><li>No oestrogen, no ibuprofen, pressure below 130/80.</li><li>One big cyst: empty and seal. Everywhere: octreotide, and think of a transplant early.</li></ul>"
  });
})();
