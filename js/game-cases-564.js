/* Clinical Quest cases, set 564 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-empty-orange-bottle-2f",
   "chapter": "nsaid-overdose",
   "chapterTitle": "NSAID overdose",
   "title": "The empty orange bottle",
   "teaser": "The bottle tasted of oranges. Now it's lying on the kitchen floor, and a two-year-old with a sticky mouth is smiling. The mother is crying. How much was in it? How heavy is she? You need two numbers, a pencil and one minute.",
   "specialty": "Poisoning",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Pencil Before Panic",
   "diagnosis": "Ibuprofen overdose in a toddler, medium dose",
   "patient": "Girl, 2 years, 11 kg",
   "setting": "District hospital Samtse",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "118",
    "BP": "92/56",
    "SpO2": "98%",
    "RR": "26"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The dose per kilo decides almost everything here: home, watch, or intensive care. And one question must never be missing: was there another tablet or syrup?"
   },
   "objectives": [
    {
     "t": "Work out the worst possible dose per kilo",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Decide on charcoal, watching and tests",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Never overlook paracetamol",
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
   "intro": "<p><b>Drank ibuprofen syrup 35 minutes ago.</b> <b>Bottle of 100 ml, 100 mg in 5 ml, was full this morning. Empty now, a small puddle on the floor.</b> Awake, playing, vomited nothing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "BOTTLE in your hand: what exactly, strength, combined with PARACETAMOL?; full or opened; how much spilled; WHEN; other tablets in the house, siblings also?; vomited, sleepy, unsteady; weight on the scale; kidney illness, asthma, dry from illness; WHERE it stood",
       "a": "<b>Ibuprofen alone, 100 mg in 5 ml; new; perhaps two spoonfuls spilled; 35 minutes ago; brother (5) had none; grandmother's paracetamol was on the same shelf.</b>",
       "k": "key",
       "min": 1,
       "why": "Always count the worst case: all of it drunk.",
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
       "t": "Awake?, tone, pupils; breathing deep?; pulse, capillary refill; mouth; belly; skin, bruises (accident?); swallow and gag safe?; sugar",
       "a": "<b>Lively, pupils normal, breathing calm, belly soft; swallows safely; no bruises; sugar 92.</b>",
       "k": "key",
       "min": 1,
       "why": "Swallowing safe and awake: charcoal can be given.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "The pencil",
       "tier": 1,
       "tat": 1,
       "a": "<b>100 ml ÷ 5 × 100 mg = 2,000 mg. 2,000 ÷ 11 kg = 182 mg/kg.</b>",
       "k": "key",
       "why": "Under 100: harmless. 100 to 400: stomach, sleepy. Over 400: dangerous.",
       "sec": "invest"
      },
      {
       "t": "Paracetamol level, 4 hours after the accident",
       "tier": 2,
       "tat": 240,
       "a": "<b>Not detectable.</b>",
       "k": "key",
       "why": "Because of the bottle on the same shelf. It makes no symptoms on day one.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, creatinine, potassium",
       "tier": 2,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "From 400 mg/kg or with symptoms it's a must. Here for caution.",
       "sec": "invest"
      },
      {
       "t": "Urine: how much, how dark",
       "tier": 1,
       "tat": 180,
       "a": "<b>Wet nappy after 3 hours, clear.</b>",
       "k": "key",
       "why": "The simplest kidney test there is.",
       "sec": "invest"
      },
      {
       "t": "Ibuprofen level",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Not available, and not needed.</b>",
       "k": "key",
       "why": "It doesn't change treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The number",
     "q": "2,000 mg and 11 kg. What do you make of 182 mg/kg?",
     "sec": "glance",
     "teach": "IBUPROFEN per kilo: < 100 mg/kg, no symptoms: HOME. 100–400: vomiting, belly pain, sleepy: WATCH ≥ 4 h. > 400: coma, fits, acid blood, kidneys, stops breathing: BLOODS, monitor, ADMIT. ALWAYS assume the bottle was full. MEFENAMIC ACID: fits even at lower doses.",
     "options": [
      {
       "t": "Medium: watch for at least four hours, most children stay well",
       "ok": true,
       "why": "Neither home at once nor intensive care.",
       "ref": "NSAID overdose chapter, glance (100–400 mg/kg), subtitle"
      },
      {
       "t": "Harmless: straight home",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That holds under 100 mg/kg."
      },
      {
       "t": "Deadly: tube and dialysis",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That's thinkable only far above 400."
      },
      {
       "t": "Without a blood level I can't say anything",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The dose per kilo already tells you what to do."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Charcoal?",
     "q": "40 minutes since the accident, awake, swallows safely. What do you give?",
     "sec": "manage",
     "teach": "CHARCOAL 1 g/kg = 11 g, only within about 1 HOUR, over 100 mg/kg, AWAKE and swallowing safely; mixed with juice or yoghurt, from a cup with a lid. NEVER force it, NEVER with a tube just for that: into the lungs it's worse than ibuprofen. NO vomiting, NO salt water, NO stomach washing.",
     "options": [
      {
       "t": "Offer activated charcoal 11 g mixed with juice. If she refuses, don't force it",
       "ok": true,
       "why": "It still binds something in the first hour.",
       "ref": "NSAID overdose chapter, subtitle (charcoal within 1 hour if over 100 mg/kg); dose 1 g/kg STANDARD"
      },
      {
       "t": "Finger down her throat or salt water",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Salt water has killed children."
      },
      {
       "t": "Wash out the stomach",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "More danger than ibuprofen at this dose."
      },
      {
       "t": "Charcoal 110 g",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much: she vomits it into her lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four hours",
     "q": "She has vomited once, then drunk and eaten a biscuit. Now asleep. How do you tell normal sleep from danger?",
     "sec": "presentation",
     "teach": "WAKE her: annoyed, recognises mother = SLEEP. HARD to wake, limp, breathes slowly or DEEP and fast = ACID or coma: gas, sugar, monitor. Everything dangerous shows within 4 HOURS. LONGER with slow-release tablets, symptoms, > 400. HOME: awake, drinks, urine, belly quiet.",
     "options": [
      {
       "t": "Wake her: if she grumbles and reaches for her mother, it's sleep",
       "ok": true,
       "why": "Two seconds of examination worth more than any laboratory.",
       "ref": "NSAID overdose chapter, subtitle (observe at least 4 hours), presentation"
      },
      {
       "t": "Let her sleep, don't disturb her",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's how coma is missed."
      },
      {
       "t": "Flumazenil to wake her",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It has nothing to do with ibuprofen and can cause fits."
      },
      {
       "t": "CT of the head",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Without fall or signs she doesn't need one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other bottles",
     "multi": true,
     "q": "Three calls from health posts on the same day. Which advice is right? Select all that apply.",
     "sec": "scenarios",
     "teach": "PER KILO each time. SMALL children: swallow is about 5 ml (a sip). TEENAGER on purpose: ALWAYS paracetamol level + talk about life. MEFENAMIC: fits: lorazepam ready. ELDERLY on enalapril + water tablet: normal doses are enough to stop the KIDNEYS. COMBINED tablets: read the packet.",
     "options": [
      {
       "t": "Boy, 4 years, 16 kg, took three 200 mg tablets: 38 mg/kg, no symptoms, may stay at home",
       "ok": true,
       "why": "600 ÷ 16 = 37.5. Far under 100.",
       "ref": "NSAID overdose chapter, glance (< 100 mg/kg benign)"
      },
      {
       "t": "Girl, 16, 'only ten ibuprofen': come in, paracetamol level, and ask about suicide",
       "ok": true,
       "why": "She often doesn't say what else she took.",
       "ref": "NSAID overdose chapter, subtitle (psychiatric assessment, co-ingestion)"
      },
      {
       "t": "Young man, 20 mefenamic acid capsules: watch closely, fits possible",
       "ok": true,
       "why": "The exception among the painkillers.",
       "ref": "NSAID overdose chapter, glance (mefenamic: seizures), pearls"
      },
      {
       "t": "Grandfather, 80, enalapril and furosemide, three diclofenac a day for a week, hardly any urine: that's a normal dose, nothing to do",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Three hands on one kidney: he must come today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The kitchen shelf",
     "q": "She's laughing again and may go home. The mother is ashamed. What do you say at the end?",
     "sec": "followup",
     "teach": "NO BLAME: happens in every second house. SHELF: HIGH + LOCKED; child-proof caps; never 'sweets'; never into drink bottles (petrol, weedkiller!). THROW leftovers away. DOSE for fever: ibuprofen 10 mg/kg = 5.5 ml up to 3 times daily. COME BACK: vomits blood, black stool, sleepy, no urine.",
     "options": [
      {
       "t": "'It happens in many houses. Let's find a high, locked place together, for the weedkiller too'",
       "ok": true,
       "why": "Whoever isn't ashamed changes something, and comes at once next time.",
       "ref": "NSAID overdose chapter, followup, overview (common, usually benign); prevention STANDARD"
      },
      {
       "t": "'How could you be so careless!'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Next time she'll come too late, out of shame."
      },
      {
       "t": "'Never give ibuprofen again'",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Correctly dosed it's a good medicine."
      },
      {
       "t": "'Tell her it's sweet medicine, then she'll like taking it'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's exactly why she drank it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pencil before panic.</b></li><li>Bottle size × strength ÷ weight. Always assume the worst.</li><li>Ibuprofen: under 100 mg/kg home, 100 to 400 watch for four hours, over 400 hospital and blood tests.</li><li>Charcoal only in the first hour, awake, voluntarily. Never make a child vomit.</li><li>Always think of paracetamol. And of the shelf.</li></ul>"
  });

  add({
   "id": "a-machine-under-the-ribs-4f",
   "chapter": "patent-ductus-arteriosus",
   "chapterTitle": "Patent ductus arteriosus (PDA) in preterm and term infants",
   "title": "A machine under the ribs",
   "teaser": "The village health worker wrote: 'Heart hums like a mill.' The girl is four, weighs as much as a two-year-old, and has had pneumonia for the fifth time. Your fingers on her foot feel a pulse that you don't have to look for. It jumps at you.",
   "specialty": "Children and hearts",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Closes the Shortcut",
   "diagnosis": "Open duct between lung artery and aorta (patent ductus arteriosus) with an overloaded heart",
   "patient": "Girl, 4 years, 11.5 kg",
   "setting": "Children's outpatient, Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "124",
    "BP": "98/36",
    "SpO2": "97%",
    "RR": "32"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "A small vessel that should have closed in the first days of life has stayed open. Blood runs back to the lungs in a circle, day and night. It's one of the few heart defects that can be cured completely in an hour, as long as nobody waits too long."
   },
   "objectives": [
    {
     "t": "Hear and feel the open duct",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know when it must NOT be closed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prepare the child, and protect her afterwards",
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
   "intro": "<p><b>Hardly grows, sweats when eating, fifth chest infection.</b> <b>Rests after every 30 steps.</b> Never blue. Born at term. In pregnancy the mother had a fever with a rash.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Growth, drinking as a baby, sweating, breaks; infections; BLUE, also only the FEET?; faints; preterm?; mother: fever with rash in pregnancy (RUBELLA): EYES, HEARING of the child?; vaccines; siblings; high altitude (more common); fever for weeks (valve infection); teeth",
       "a": "<b>As a baby drank with pauses; never blue; mother rash in week 9; the girl turns her head when spoken to; lives at 2,900 m.</b>",
       "k": "key",
       "min": 1,
       "why": "Rubella: duct, cataract, deafness. So test eyes and hearing.",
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
       "t": "Pulses in arm and FOOT: jumping?; pressure (wide gap); chest lifts; murmur under the left collarbone: through the whole beat, like a machine; second sound LOUD?; liver, lungs; oxygen on RIGHT HAND and FOOT; eyes: red reflex; hearing: whisper",
       "a": "<b>Pulses jump, also in the foot; 98/36; humming without a break under the left collarbone; second sound normal; liver 3 cm; hand 97%, foot 97%; red reflex normal; doesn't hear whispers on the right.</b>",
       "k": "key",
       "min": 1,
       "why": "Hand and foot equal: blood is still flowing the right way, from aorta to lung.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the heart",
       "tier": 2,
       "tat": 45,
       "a": "<b>Duct 4 mm wide, flow only from aorta to lung artery; left chambers wide; pressure in the lung slightly raised.</b>",
       "k": "key",
       "why": "It explains everything, and shows that closing is allowed.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Heart large, too much blood in the lungs, no pneumonia.</b>",
       "k": "key",
       "why": "Some of the 'pneumonias' may have been this.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm, fast, no other abnormality for her age.</b>",
       "k": "key",
       "why": "Often normal. It doesn't exclude the duct.",
       "sec": "invest"
      },
      {
       "t": "Blood count, iron",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 9.8; ferritin 8.</b>",
       "k": "key",
       "why": "Low iron and an overworked heart: treat it now.",
       "sec": "invest"
      },
      {
       "t": "Hearing test and eye doctor",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Right ear nearly deaf; eyes healthy.</b>",
       "k": "key",
       "why": "A hearing aid now, before language is lost.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hum",
     "q": "Humming through the whole beat under the left collarbone, 98/36, jumping foot pulses. What is it?",
     "sec": "presentation",
     "teach": "HUM without a break, LEFT under the COLLARBONE + JUMPING pulses + wide gap (98 − 36 = 62) = OPEN DUCT. OTHERS: VENOUS HUM (harmless: gone lying or with a finger on the neck vein, pulses normal); hole between the chambers (only in the beat); leaking aortic valve (only in the pause).",
     "options": [
      {
       "t": "An open duct",
       "ok": true,
       "why": "And the wide pressure gap shows that a lot is flowing away.",
       "ref": "PDA chapter, presentation (murmur, bounding pulses, wide pulse pressure), qbank"
      },
      {
       "t": "Harmless venous hum",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That disappears lying down, and pulses don't jump."
      },
      {
       "t": "Pneumonia number five: amoxicillin",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No fever, no spot in the picture."
      },
      {
       "t": "Worms: albendazole, she's so thin",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Worms don't make a hum or jumping pulses."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Allowed to close?",
     "q": "Before you refer: which finding would forbid closing it?",
     "sec": "populations",
     "teach": "NEVER close if: 1 blood flows BACKWARDS (lung → aorta): FEET BLUE, hand pink, second sound very loud, murmur gone: lung vessels destroyed (EISENMENGER). 2 the duct is KEEPING HER ALIVE (newborn with other heart defect). So: OXYGEN on hand AND foot + ultrasound. Here 97/97: allowed.",
     "options": [
      {
       "t": "Oxygen in the foot clearly lower than in the right hand: then the lung's pressure is too high",
       "ok": true,
       "why": "The duct would then be the only relief valve.",
       "ref": "PDA chapter, subtitle (never close in duct-dependent CHD), complications (pulmonary hypertension)"
      },
      {
       "t": "The liver 3 cm",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That's a reason to close, not against it."
      },
      {
       "t": "Weight under 15 kg",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It's done even in much smaller children."
      },
      {
       "t": "The deaf ear",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It has the same cause but doesn't stand in the way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six weeks until the appointment",
     "multi": true,
     "q": "The heart team abroad has given a date in six weeks. What do you do until then? Select all that apply.",
     "sec": "manage",
     "teach": "FUROSEMIDE 1 mg/kg once or twice daily (11.5 kg: 10–12 mg) if breathless; potassium. FOOD: energy-dense, small, often: oil, butter, egg. IRON 3 mg/kg = 35 mg. TEETH clean and mended BEFORE. VACCINES: flu, pneumococcus, measles-RUBELLA. IBUPROFEN closes it only in PRETERM babies, not at 4 years!",
     "options": [
      {
       "t": "Furosemide 12 mg once or twice daily, energy-dense food in small portions",
       "ok": true,
       "why": "She breathes more easily and gains strength for the operation.",
       "ref": "PDA chapter, drugs (furosemide, cautious); dose STANDARD"
      },
      {
       "t": "Iron, and have the teeth examined",
       "ok": true,
       "why": "Each germ from a rotten tooth can settle on the duct.",
       "ref": "PDA chapter, complications (endocarditis); iron STANDARD"
      },
      {
       "t": "Hearing aid and vaccines now",
       "ok": true,
       "why": "Language doesn't wait six weeks.",
       "ref": "PDA chapter, populations (congenital rubella: cataract, deafness)"
      },
      {
       "t": "Ibuprofen for three days to close the duct",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "That works only in the first weeks of life in preterm babies."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hour",
     "q": "The parents ask, 'Will her chest be cut open?' What do you explain?",
     "sec": "conflicts",
     "teach": "UMBRELLA through the GROIN: small plug through the vein, about an hour, home in 1–2 days, no scar. OPERATION: if the duct is very wide or the baby tiny. RISK small: plug slips, bleeding, leak. WITHOUT closing: weak heart, high lung pressure for ever, germs. AFTERWARDS: pressure may rise briefly.",
     "options": [
      {
       "t": "'Usually not. A small umbrella is pushed through a vein in the groin. After an hour the hum is gone'",
       "ok": true,
       "why": "And with it the circle that has been tiring her.",
       "ref": "PDA chapter, subtitle (catheter device in older infants and children), manage"
      },
      {
       "t": "'Yes, always'",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That's only rarely necessary today."
      },
      {
       "t": "'You can wait until she's 15'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "By then the lung could be damaged for ever."
      },
      {
       "t": "'It will grow together by itself'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Not in a term child of four."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A year later",
     "q": "16 kg, runs, no more hum. She needs a tooth pulled. The dentist asks about antibiotics. What do you say?",
     "sec": "followup",
     "teach": "ANTIBIOTIC before dental work after a device: only the FIRST 6 MONTHS, or if a LEAK remains at the device. Later, fully closed: NO. Then AMOXICILLIN 50 mg/kg once, 30–60 min before (max 2 g). MORE IMPORTANT: brushing daily. MOTHER and village: RUBELLA vaccine BEFORE pregnancy prevents the next one.",
     "options": [
      {
       "t": "'Not any more. A year has passed, the duct is closed. Brushing protects her better'",
       "ok": true,
       "why": "Six months are enough until skin has grown over the umbrella.",
       "ref": "PDA chapter, followup; endocarditis prophylaxis (6 months after device) STANDARD (ESC/AHA)"
      },
      {
       "t": "'Before every tooth, all her life'",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "That was the old rule. Today it's only the first six months."
      },
      {
       "t": "'Never touch her teeth'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Rotten teeth are the real danger."
      },
      {
       "t": "'Ten days of amoxicillin'",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Even when it's needed, it's a single dose."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Closes the shortcut.</b></li><li>A hum without a break under the left collarbone and jumping pulses: an open duct.</li><li>Oxygen on hand and foot: if the foot is lower, never close it.</li><li>Ibuprofen closes only the duct of a preterm baby. At four a small umbrella does it.</li><li>Rubella vaccine before pregnancy prevents duct, deafness and cataract.</li></ul>"
  });

  add({
   "id": "twenty-seven-weeks-and-going-home-10w",
   "chapter": "bronchopulmonary-dysplasia",
   "chapterTitle": "Bronchopulmonary dysplasia",
   "title": "Twenty-seven weeks, and going home",
   "teaser": "She was born as heavy as a bag of sugar. Now she weighs 2.3 kilos, looks at her mother and frowns. All that's left is a thin tube under her nose with half a litre of oxygen. 'Take it off, so that we can finally go home,' says the grandmother. It's 14 hours by road.",
   "specialty": "Newborn",
   "hue": 190,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Home With Oxygen",
   "diagnosis": "Chronic lung disease of the preterm baby (bronchopulmonary dysplasia), mild",
   "patient": "Girl, 10 weeks old, born at 27 weeks (37 weeks corrected), 2.3 kg",
   "setting": "Newborn intensive care, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "152",
    "BP": "72/42",
    "SpO2": "93%",
    "RR": "58"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The lungs were still a sketch when they had to breathe. They keep growing until school age and later. The art is: enough oxygen for growth and heart, not too much for the eyes, and a home that's ready before she arrives."
   },
   "objectives": [
    {
     "t": "Name the illness by the support at 36 weeks",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Set oxygen, food and heart check correctly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prepare a safe discharge to a distant valley",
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
   "intro": "<p><b>Born at 27 weeks with 940 g, five days on the ventilator, five weeks on CPAP.</b> <b>Needs 0.5 L/min of oxygen. Without it 84% in her sleep.</b> Drinks well, but tires.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Course: antenatal steroids, surfactant, ventilator days, infections, open duct; brain ultrasound; EYES (retina) and HEARING checked?; pauses in breathing, caffeine since when stopped; weight per week; drinking: sweat, breaks, milk coming up; HOME: smoke, stove, power, road, phone, siblings with colds, height above sea level",
       "a": "<b>Caffeine stopped 12 days ago, no pauses since; retina fine at last check; brain normal; 25 g a day; at home a stove without a pipe, power cuts, 2,300 m, three siblings.</b>",
       "k": "key",
       "min": 1,
       "why": "2,300 metres: the air is thinner there. She'll need more oxygen than in the south.",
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
       "t": "Breathing rate, chest sucked in, wheeze, crackles; oxygen awake, ASLEEP and DRINKING; liver, second heart sound (lung pressure); weight, length, HEAD on the curve; belly, groin hernia; tone, looks, smiles; fontanelle",
       "a": "<b>58, slight drawing in below the ribs; 93% on 0.5 L; 89% while drinking; liver 1.5 cm; growing along the curve; looks at faces.</b>",
       "k": "key",
       "min": 1,
       "why": "She drops during drinking: exactly when she needs it most.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Oxygen recording over 12 hours, asleep, awake, drinking",
       "tier": 2,
       "tat": 720,
       "a": "<b>On 0.5 L: 95% of the time over 92%, during feeds down to 88%.</b>",
       "k": "key",
       "why": "During feeds she needs a little more. One look at the monitor wouldn't show it.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart",
       "tier": 2,
       "tat": 45,
       "a": "<b>No raised pressure in the lungs, duct closed.</b>",
       "k": "key",
       "why": "The most dangerous companion is missing. Repeat if she needs more oxygen.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lungs slightly streaky, evenly filled.</b>",
       "k": "key",
       "why": "Fits. It doesn't measure severity.",
       "sec": "invest"
      },
      {
       "t": "Capillary blood gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>pH 7.36, CO₂ 52.</b>",
       "k": "key",
       "why": "A little high, well balanced.",
       "sec": "invest"
      },
      {
       "t": "Bone values, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>Phosphate slightly low; Hb 8.9.</b>",
       "k": "key",
       "why": "Preterm bones and blood: phosphate, vitamin D, iron.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it called?",
     "q": "At 36 weeks corrected she still needed oxygen through the nose, 0.5 L/min. What do you tell the parents?",
     "sec": "glance",
     "teach": "CHRONIC LUNG of the preterm. SUPPORT at 36 WEEKS: none = no illness; NOSE tube ≤ 2 L/min = GRADE 1; CPAP, high flow, mask = 2; VENTILATOR = 3 (Jensen). GRADE 1: usually home oxygen for WEEKS to MONTHS. LUNGS GROW: new air sacs for years. MORE wheeze and infections in the first 2 years.",
     "options": [
      {
       "t": "'Her lungs are still immature: the mildest degree. They'll grow with her. She'll need oxygen at home for some weeks to months'",
       "ok": true,
       "why": "Clear and without false promises.",
       "ref": "BPD chapter, glance (Jensen), scenarios (NC 1 L/min: grade 1, home O2)"
      },
      {
       "t": "'She has asthma'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It resembles it, but has another cause and other treatment."
      },
      {
       "t": "'She'll need the ventilator all her life'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That isn't true for the mildest degree. Most need oxygen for months at most."
      },
      {
       "t": "'All fine, just take the tube off'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Asleep and without oxygen she drops to 84%."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much oxygen?",
     "q": "The nurse asks which range to set now, and why not 100%.",
     "sec": "manage",
     "teach": "WHILE the RETINA is immature: 90–94%. MATURE and at home: at least 92–93%, never long under 90: else lung PRESSURE rises, no growth, sudden death. TOO MUCH early: blind, lung scars. FEEDS: a little more. HEIGHT: test before travelling. NEVER switch off to 'train her'.",
     "options": [
      {
       "t": "90 to 94 while the retina was immature, now that it's mature 92 to 95, a little more when drinking",
       "ok": true,
       "why": "Too little harms heart and growth, too much harmed eyes and lungs.",
       "ref": "BPD chapter, glance (O₂ 90–94%), populations (92–95% with PH); mature retina target STANDARD"
      },
      {
       "t": "100% to be on the safe side",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "For weeks it would harm the lungs."
      },
      {
       "t": "80 to 85, so that she gets used to it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then the lung vessels close up and the heart fails."
      },
      {
       "t": "Only when she turns blue",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "A baby turns blue late. By then she's under 80%."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Growth",
     "q": "25 g a day, tires while drinking. What helps her lungs most?",
     "sec": "drugs",
     "teach": "FOOD builds LUNG: energy 120–140 kcal/kg/day. BREAST milk + FORTIFIER or energy-dense preterm milk; small, often; a tube for part of it if tired. IRON 2–4 mg/kg, VITAMIN D, phosphate. NOT by habit: furosemide for weeks (kidney stones, bone, hearing), inhaled cortisone, long dexamethasone (brain).",
     "options": [
      {
       "t": "Breast milk with added energy, small and often, part of it by tube if she tires, plus iron and vitamin D",
       "ok": true,
       "why": "Every gram of baby brings new air sacs.",
       "ref": "BPD chapter, manage (nutrition: fortified breast milk, energy-dense), pearls"
      },
      {
       "t": "Furosemide daily until she no longer needs oxygen",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It takes calcium from soft bones and doesn't help her grow."
      },
      {
       "t": "Dexamethasone for six weeks",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It harms the brain. Low dose only for days to get off a ventilator."
      },
      {
       "t": "Rice water in between, so that she's full",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It fills the stomach and feeds nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The house",
     "multi": true,
     "q": "What must be ready before she travels 14 hours home? Select all that apply.",
     "sec": "followup",
     "teach": "OXYGEN: concentrator + BOTTLE for power cuts and the road; finger probe; parents practise 2 nights in hospital. SMOKE: stove WITH PIPE, no tobacco. RESUSCITATION learned. HEIGHT: test, more flow, or first stay lower. VACCINES by CALENDAR age, not corrected; flu for the FAMILY; RSV protection if there is some. PHONE, health post informed.",
     "options": [
      {
       "t": "Concentrator and a full bottle for the road and power cuts, and the parents sleep here with her for two nights",
       "ok": true,
       "why": "Whoever has done it alone at night can do it.",
       "ref": "BPD chapter, bt note (home oxygen, concentrator), manage"
      },
      {
       "t": "The stove gets a pipe, nobody smokes in the house, siblings with a cold keep their distance",
       "ok": true,
       "why": "Smoke and colds are what bring her back to intensive care.",
       "ref": "BPD chapter, manage (smoke-free home), complications (RSV)"
      },
      {
       "t": "Vaccines by date of birth, at 6, 10 and 14 weeks: so now",
       "ok": true,
       "why": "Preterm babies need them most of all.",
       "ref": "BPD chapter, manage (vaccines); chronological age STANDARD"
      },
      {
       "t": "Vaccines only when she weighs 5 kg",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "She'd be unprotected in the most dangerous months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three weeks later",
     "q": "The call: 'Brother has a cold. She's coughing, drinks half, 87% on 0.5 L, breathes 74.' What do you say?",
     "sec": "complications",
     "teach": "COLD + chronic lung = DANGER (RSV): small airways close, she TIRES, breathing STOPS. COME TODAY: < 92% despite more oxygen, > 60–70 breaths, drinks < HALF, pauses, grey. ON THE WAY: raise to 1 L, upright, small sips, finger probe on. HOSPITAL: oxygen, fluid, CPAP. No antibiotics by habit, no cough syrup.",
     "options": [
      {
       "t": "'Turn it up to 1 litre and come to the nearest hospital today, with the bottle and the finger probe. I'll call them now'",
       "ok": true,
       "why": "Halved drinking and 74 breaths: she's running out of strength.",
       "ref": "BPD chapter, complications (RSV, rehospitalisation); danger signs STANDARD"
      },
      {
       "t": "'Cough syrup, and ring again tomorrow'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Tonight she could stop breathing."
      },
      {
       "t": "'Turn it up to 5 litres and stay at home'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The number would look better while she tires out."
      },
      {
       "t": "'It's normal: all children cough in winter'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Not all have lungs like hers."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Home with oxygen.</b></li><li>The support at 36 weeks gives the illness its degree. With 0.5 litres it's the mildest.</li><li>Lungs grow with food. Every gram counts.</li><li>Before going home: concentrator, bottle, finger probe, smoke-free house, vaccines by date of birth.</li><li>A cold in the house: drinks half, breathes over 70, under 92%: come today.</li></ul>"
  });

  add({
   "id": "the-shadow-found-by-chance-29f",
   "chapter": "focal-liver-lesions",
   "chapterTitle": "Focal liver lesions (incidental liver masses)",
   "title": "A shadow found by chance",
   "teaser": "She only wanted to know whether she has gallstones. She has none. But while the probe slid on, the doctor fell silent and wrote: 'Liver, 6.2 cm.' Since then she hasn't slept. The surgeon says, 'We'll needle it.' And she's planning to get pregnant this year.",
   "specialty": "Liver",
   "hue": 104,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads the Phases",
   "diagnosis": "Hepatic adenoma while on the pill",
   "patient": "Woman, 29 years, 74 kg",
   "setting": "Liver clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "78",
    "BP": "118/76",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Most shadows in a healthy liver are harmless and need nothing. A few bleed. The answer comes neither from the needle nor from the size alone, but from two questions: is the liver healthy? And how does it fill with contrast?"
   },
   "objectives": [
    {
     "t": "Ask about the liver before the shadow",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the type from the filling pattern",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Decide about pill, pregnancy and operation",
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
   "intro": "<p><b>6.2 cm shadow in the right liver, by chance.</b> <b>No pain, no fever, no weight loss.</b> Combined pill for nine years. Wants to stop it to have a child.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HEPATITIS B/C, alcohol, liver illness, liver cancer in the family; CANCER ever; PILL, injection, hormone coil: since when; muscle builders; fever, travel, dogs and SHEEP (tapeworm cysts!); pain, sudden?; weight; sugar storage illness, diabetes; PREGNANCY wish",
       "a": "<b>No hepatitis; no alcohol; pill since 20; 11 kg gained in three years; no dogs; wants to become pregnant in the coming months.</b>",
       "k": "key",
       "min": 1,
       "why": "Nine years of oestrogen plus extra weight: the soil on which this kind grows.",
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
       "t": "Yellow, spider marks on the skin, red palms, water, spleen (sick liver?); liver edge, pain; nodes; breasts, moles, bowel (another cancer?); fever; weight, height",
       "a": "<b>No signs of a sick liver; liver edge soft, no pain; breasts and skin fine; BMI 29.</b>",
       "k": "key",
       "min": 1,
       "why": "Healthy liver, no other cancer: the odds are in favour of something benign.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Liver values, hepatitis B and C, blood count",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All normal, both negative.</b>",
       "k": "key",
       "why": "That's the turning point. With hepatitis B or a scarred liver the same shadow would be cancer until disproved.",
       "sec": "invest"
      },
      {
       "t": "AFP (tumour marker)",
       "tier": 2,
       "tat": 1440,
       "a": "<b>3 ng/mL, normal.</b>",
       "k": "key",
       "why": "It reassures only a little: a third of liver cancers have normal AFP.",
       "sec": "invest"
      },
      {
       "t": "MRI with contrast in several phases",
       "tier": 3,
       "tat": 2880,
       "a": "<b>6.2 cm; contains fat; fills all at once in the arterial phase, no scar in the middle, doesn't hold liver contrast afterwards; no wash-out.</b>",
       "k": "key",
       "why": "Adenoma. A haemangioma would fill slowly from the edge, a harmless nodule has a scar.",
       "sec": "invest"
      },
      {
       "t": "Needle through the skin",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "The picture answered it. It can bleed, and spread cancer or worm cysts.",
       "sec": "invest"
      },
      {
       "t": "Tapeworm antibodies",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "For a cyst it would be a must BEFORE any needle.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "The surgeon wants to needle it tomorrow. What do you ask him for first?",
     "sec": "pearls",
     "teach": "FIRST: healthy liver? (HEPATITIS, alcohol, scar). Cancer known? THEN MRI/CT in 3–4 PHASES. HAEMANGIOMA: fills from the EDGE slowly. FNH: at once + SCAR in the middle. ADENOMA: at once, fat/blood, no scar. CANCER: at once, then WASHES OUT. NEEDLE only if the picture stays unclear AND it changes something.",
     "options": [
      {
       "t": "An MRI with contrast in several phases, and hepatitis B and C",
       "ok": true,
       "why": "The way it fills is the fingerprint.",
       "ref": "Focal liver lesions chapter, subtitle (multiphase MRI preferred), pearls (biopsying haemangioma)"
      },
      {
       "t": "Nothing: tissue is always best",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "If it's a blood sponge or a worm cyst, it can cost her life."
      },
      {
       "t": "AFP alone: normal, so all is well",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One in three liver cancers has a normal one."
      },
      {
       "t": "Ultrasound again in two years",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "6.2 cm must be named now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "6.2 centimetres",
     "q": "Adenoma, 6.2 cm, woman, pill. What do you recommend?",
     "sec": "manage",
     "teach": "ADENOMA: STOP OESTROGEN (combined pill, patch, ring). LOSE WEIGHT. < 5 cm: MRI after 6 months, it often shrinks. ≥ 5 cm, or a MAN, or beta-catenin type: danger of BLEEDING and CANCER: check after 6 months without the pill; stays ≥ 5: cut out or burn. MEN: always out.",
     "options": [
      {
       "t": "Stop the pill today, lose weight, liver surgeon now, MRI again in six months: if it stays at 5 cm or more, it comes out",
       "ok": true,
       "why": "At this size it can bleed or turn malignant.",
       "ref": "Focal liver lesions chapter, subtitle (adenoma ≥ 5 cm), scenarios (6 cm adenoma: stop OCP, surgical referral); 6-month interval STANDARD"
      },
      {
       "t": "Harmless: carry on with the pill",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The oestrogen in the pill feeds the adenoma."
      },
      {
       "t": "Remove the whole right liver tomorrow",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Without the pill it may shrink within months."
      },
      {
       "t": "Tablets against liver cancer",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It isn't a liver cancer, and they would only harm her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The child",
     "q": "'I wanted to get pregnant next month.' What do you say to her?",
     "sec": "populations",
     "teach": "PREGNANCY = a lot of oestrogen: adenoma can GROW and TEAR (last third, after birth). ≥ 5 cm: treat FIRST. < 5 cm: usually possible, ultrasound every 6–12 weeks. PREVENTION until then WITHOUT oestrogen: COPPER coil, condom. FNH, haemangioma: pregnancy without worry.",
     "options": [
      {
       "t": "'Please wait a few months. First it must get smaller or be removed. Until then a copper coil or condoms, no hormones'",
       "ok": true,
       "why": "A tear in pregnancy endangers both.",
       "ref": "Focal liver lesions chapter, populations (adenoma growth/rupture in pregnancy), subtitle (avoid pregnancy without specialist input)"
      },
      {
       "t": "'Go ahead, a pregnancy heals the liver'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would feed it with oestrogen."
      },
      {
       "t": "'You must never have children'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "After treatment she can have children."
      },
      {
       "t": "'Then take the pill until the operation'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That is exactly what must stop."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sunday night",
     "q": "Three weeks later: sudden stabbing pain at the upper right, pale, 84/50, pulse 128, belly tight. What do you do?",
     "sec": "complications",
     "teach": "TORN ADENOMA: blood in the belly. TWO large lines, BLOOD (O negative first), tranexamic acid 1 g, warm. ULTRASOUND at the bed: free fluid. PRESSURE 80–90 is enough until it's stopped. BEST: plug the artery through a CATHETER; unstable: operate, PACK the liver, don't cut it out at night. PREGNANCY TEST: ectopic looks the same!",
     "options": [
      {
       "t": "Two large lines, blood, ultrasound for free fluid, pregnancy test, and catheter plugging or operation at once",
       "ok": true,
       "why": "The adenoma has torn. It's about minutes.",
       "ref": "Focal liver lesions chapter, complications (adenoma haemorrhage); haemorrhage control STANDARD"
      },
      {
       "t": "Painkiller for gallstones, and wait until Monday",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She has no stones, and by Monday she's dead."
      },
      {
       "t": "MRI first",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She'd bleed to death inside the machine."
      },
      {
       "t": "Four litres of saline",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It thins the blood and washes away clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four other shadows",
     "multi": true,
     "q": "On the list are four more shadows found by chance. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "CYST, thin-walled, clear: NOTHING, no check. HAEMANGIOMA, typical, healthy liver: NOTHING. FNH typical: nothing, pill allowed. HEPATITIS B or CIRRHOSIS + new shadow ≥ 1 cm: CANCER until disproved: phases, AFP, team, THIS WEEK. FEVER + ring: ABSCESS. Cyst with DAUGHTERS: WORM: no needle.",
     "options": [
      {
       "t": "Man, 52, hepatitis B, new 2 cm shadow: MRI in several phases this week",
       "ok": true,
       "why": "Fills at once and washes out: cancer, even without a needle, and at 2 cm curable.",
       "ref": "Focal liver lesions chapter, scenarios (HBV cirrhosis), bt note"
      },
      {
       "t": "Woman, 60, clear thin-walled cyst of 5 cm, no complaints: no more checks",
       "ok": true,
       "why": "A clear, thin-walled cyst doesn't turn into cancer.",
       "ref": "Focal liver lesions chapter, subtitle (simple cyst: no surveillance), pearls"
      },
      {
       "t": "Woman, 40, typical haemangioma of 3 cm, healthy liver: reassure, done",
       "ok": true,
       "why": "The commonest solid shadow in the liver.",
       "ref": "Focal liver lesions chapter, scenarios (typical haemangioma), qbank"
      },
      {
       "t": "Shepherd, 45, cyst with many small cysts inside: draw it off quickly with a needle",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If the worm fluid runs out, a deadly allergic shock threatens."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads the phases.</b></li><li>First the question about the liver, then about the shadow. Hepatitis B or scar: cancer until disproved.</li><li>Contrast in several phases tells almost everything. The needle comes last.</li><li>Adenoma: stop oestrogen, lose weight. From 5 cm, or in a man: surgeon. No pregnancy before that.</li><li>Clear cyst and typical haemangioma: reassure and don't check for ever.</li></ul>"
  });

  add({
   "id": "thirty-four-passengers-46m",
   "chapter": "driving-medical-fitness",
   "chapterTitle": "Medical fitness to drive",
   "title": "Thirty-four passengers",
   "teaser": "He drives the night bus over three passes. Yesterday, at breakfast, he fell off the chair, shook for a minute and didn't recognise his daughter for a quarter of an hour. He has one question: 'Doctor, my bus leaves at six. Please just sign.' Outside his boss is waiting.",
   "specialty": "Everyday decisions",
   "hue": 276,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Signs the Truth",
   "diagnosis": "First unprovoked seizure in a bus driver: not fit to drive",
   "patient": "Man, 46 years, 76 kg",
   "setting": "Outpatient department, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "80",
    "BP": "136/84",
    "SpO2": "96%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "No medicine saves so many lives today as your answer to one sentence. But 'no' isn't enough. Whoever takes away a man's bread must show him a way, or he'll drive all the same."
   },
   "objectives": [
    {
     "t": "Find a cause for the first seizure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Judge private car and bus differently",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Say no so that he can follow it",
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
   "intro": "<p><b>First seizure of his life yesterday, a minute, tongue bitten, confused for 15 minutes.</b> <b>Feels healthy today. Wants a certificate for tonight.</b> Four children, sole earner.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Witness: how it began (one side, staring?), how long, colour, tongue, urine, confused after; EARLIER: jerks in the morning, moments of absence, déjà vu, NEAR MISSES; ALCOHOL: last drink; sleep; sugar; tramadol, stimulants; head injury, infection, stroke; pork, TAPEWORM; headache; family; licence: bus, private",
       "a": "<b>Began in the right hand; five ara a day until four days ago; two nights without sleep; twice this month 'lost' a bend; pork often half raw as a boy.</b>",
       "k": "key",
       "min": 1,
       "why": "Lost bends: perhaps these weren't his first ones.",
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
       "t": "Awake, speech, face, right arm and leg, reflexes, gait; tremor, sweat (withdrawal); tongue; shoulder (dislocated at the back!), back; heart, pressure standing; EYES: acuity, fields, back of the eye; memory",
       "a": "<b>All normal; tongue bitten at the side; no tremor; shoulders free; eyesight 6/9 with both, fields full.</b>",
       "k": "key",
       "min": 1,
       "why": "Side of the tongue bitten and long confusion: a seizure, not a faint.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sugar, sodium, calcium, magnesium",
       "tier": 1,
       "tat": 60,
       "a": "<b>94; 138; 9.4; 1.9 mg/dL.</b>",
       "k": "key",
       "why": "No cause that would explain it and could simply be corrected.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal, QT normal.</b>",
       "k": "key",
       "why": "A heart rhythm can cause jerks too. So every first seizure gets one.",
       "sec": "invest"
      },
      {
       "t": "CT, then MRI of the head",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Two chalk spots and one ring with a dot, left, near the hand area.</b>",
       "k": "key",
       "why": "Pork tapeworm in the brain. It explains the right hand.",
       "sec": "invest"
      },
      {
       "t": "EEG",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Sharp waves on the left.</b>",
       "k": "key",
       "why": "The risk of another seizure is high.",
       "sec": "invest"
      },
      {
       "t": "Eye examination of the back of the eye",
       "tier": 2,
       "tat": 60,
       "a": "<b>No larvae.</b>",
       "k": "key",
       "why": "A must before worm medicine: otherwise sight can be lost.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The signature",
     "q": "He puts the form in front of you: 'Fit to drive.' The bus leaves at six. What do you do?",
     "sec": "manage",
     "teach": "SUDDENLY LOST CONTROL is the measure: seizure, faint without cause, low sugar, falling asleep, heart rhythm. FIRST SEIZURE, PRIVATE car: usually about 6 months no driving; BUS, TRUCK, TAXI: much longer (internationally 5 years and more, often never). DON'T sign, WRITE DOWN: what said, to whom, when. RSTA rules apply.",
     "options": [
      {
       "t": "Don't sign. Say clearly: 'No bus tonight, no car either', and write it in the notes and on paper for him",
       "ok": true,
       "why": "34 people sit behind him, and one minute without control is enough.",
       "ref": "Driving chapter, scenarios (bus driver with first seizure), presentation, manage (document)"
      },
      {
       "t": "Sign, he feels healthy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "So he did yesterday before breakfast."
      },
      {
       "t": "Sign, but only for the shorter route",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The shorter route also has bends and passengers."
      },
      {
       "t": "Say nothing about it and treat him",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then nobody told him. That's your mistake."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bread",
     "q": "'Then my children will starve.' He gets up, his hand on the door. What do you say now?",
     "sec": "conflicts",
     "teach": "SIT DOWN together. 1 HEAR him: job, children, shame. 2 REASON in one picture: '34 people, one bend, one minute.' 3 HIS RISK as a figure: after a first seizure + spot in the brain more than 60% in ten years. 4 WAY: conductor, workshop, office, sick pay; offer a letter. 5 BOSS: only WITH his permission, unless lives are in danger and he drives all the same.",
     "options": [
      {
       "t": "'Sit down again, please. I'll write to your boss that you need other work for now, if you agree. What else could you do there?'",
       "ok": true,
       "why": "Whoever sees a way doesn't slam the door.",
       "ref": "Driving chapter, complications (loss of independence and employment), manage (explain, written advice)"
      },
      {
       "t": "'That's not my problem'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then he'll drive after all, this very evening."
      },
      {
       "t": "Go out and tell his boss everything",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Without his permission trust is gone. First ask him."
      },
      {
       "t": "'All right, but drive slowly'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Slow doesn't help against unconsciousness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "Ring with a dot in the brain, EEG abnormal, seizure from the right hand. What do you begin?",
     "sec": "drugs",
     "teach": "SEIZURE + SPOT = HIGH risk of the next: TREAT already after the FIRST: LEVETIRACETAM 500 mg twice daily (may make irritable: ask), few interactions, not tiring. WORM: look at the EYES first; PREDNISOLONE 1 mg/kg BEFORE and with it; ALBENDAZOLE 15 mg/kg/day in 2 doses = 1,140, max 1,200: for 1–2 cysts 10–14 days. ALCOHOL: thiamine, no sudden stop.",
     "options": [
      {
       "t": "Levetiracetam 500 mg twice daily, and with the specialist prednisolone, then albendazole 600 mg twice daily",
       "ok": true,
       "why": "A visible cause makes the next seizure likely.",
       "ref": "Driving chapter, manage (optimise seizure control); neurocysticercosis treatment STANDARD (IDSA); 76 × 15 = 1,140 mg/day"
      },
      {
       "t": "Wait: a single seizure is never treated",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "That holds with a normal picture and normal EEG."
      },
      {
       "t": "Albendazole at once without cortisone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The dying worm swells the brain: next seizure."
      },
      {
       "t": "Diazepam 10 mg every evening",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It makes him tired at the wheel, and he gets used to it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When again?",
     "q": "Ten months without a seizure. He asks about his own small car, and about the bus. What do you say?",
     "sec": "followup",
     "teach": "PRIVATE car: seizure-FREE usually 12 MONTHS with epilepsy (about 6 after a single one), tablets taken, no alcohol, slept enough. BUS: other scale: years, often without tablets; with scars in the brain usually NO. CHANGE or stop of tablets: no driving again for some months. RULES differ: RSTA decides.",
     "options": [
      {
       "t": "'Your own car: if you stay seizure-free for two more months and take the tablets, probably yes. The bus: no, and you should learn a new job'",
       "ok": true,
       "why": "Honest today is kinder than hope for years.",
       "ref": "Driving chapter, presentation (epilepsy ~12 months seizure-free), glance (commercial stricter), qbank"
      },
      {
       "t": "'Both, ten months are enough'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For the bus not by a long way."
      },
      {
       "t": "'Neither, for life'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "For a private car that's too strict."
      },
      {
       "t": "'If you leave out the tablets, you may drive at once'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Then the next seizure comes at the wheel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The waiting room",
     "multi": true,
     "q": "Four more drivers in one morning. Which advice is right? Select all that apply.",
     "sec": "presentation",
     "teach": "FAINT with clear trigger (needle, standing, heat) and warning: usually YES. INSULIN/glimepiride: measure BEFORE and every 2 h, > 90–100 mg/dL, sugar in the car; severe low sugar: STOP. SNORES + falls asleep: NOT until treated. STROKE/TIA: about 1 MONTH no. EYES: 6/12. OPIOIDS, sleeping tablets, dizzy tablets: no.",
     "options": [
      {
       "t": "Taxi driver, snores, twice fell asleep at the lights: no driving until the sleep apnoea is treated",
       "ok": true,
       "why": "Tiredness kills as surely as alcohol.",
       "ref": "Driving chapter, presentation (OSA with sleepiness: not until treated)"
      },
      {
       "t": "Teacher, fainted while blood was being taken, hot beforehand: may drive",
       "ok": true,
       "why": "The trigger doesn't happen at the wheel.",
       "ref": "Driving chapter, glance (vasovagal), presentation"
      },
      {
       "t": "Farmer on insulin: measure before each trip, sugar in the car, no driving after a severe low until it's stable",
       "ok": true,
       "why": "The illness isn't the obstacle, the low sugar is.",
       "ref": "Driving chapter, scenarios (insulin user), manage"
      },
      {
       "t": "Man with a mini-stroke yesterday, arm works again: may drive home himself",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The next days are the most dangerous ones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Signs the truth.</b></li><li>The measure is sudden loss of control: seizure, faint without cause, low sugar, falling asleep.</li><li>For bus, truck and taxi the rules are much stricter than for one's own car.</li><li>Say it clearly, write it down, and look for other work with him.</li><li>Every first seizure: sugar, sodium, ECG, picture of the head. In Bhutan think of the pork tapeworm.</li></ul>"
  });
})();
