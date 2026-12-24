/* Clinical Quest cases, set 519 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the clue lies elsewhere.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "white-as-the-sheet-0d",
   "chapter": "neonatal-anaemia",
   "chapterTitle": "Neonatal anaemia and anaemia of prematurity",
   "title": "White as the sheet",
   "teaser": "A girl is born easily, at term, and is white as the sheet. No bleeding anywhere, no jaundice. 'Lack of oxygen,' they say, and press the bag. But her blood has not run out of her. It has run into her mother.",
   "specialty": "Newborn care / Emergency",
   "hue": 2,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Blood Is in the Mother",
   "diagnosis": "Severe newborn anaemia from bleeding into the mother",
   "patient": "Girl, 20 minutes old, 3.0 kg",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "186",
    "RR": "70",
    "SpO2": "96%",
    "Temp": "36.3 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her heart races over an almost empty vessel. In half an hour it can stop."
   },
   "objectives": [
    {
     "t": "Tell pale from blue",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Replace blood at once, in the right amount",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prove where it went",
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
   "intro": "<p>She <b>breathes by herself, but is limp and very pale</b>. Her mother felt <b>fewer movements for three days</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Movements lately, blow to the belly, fall, turning of the child; bleeding before birth; cord torn, placenta; mother's group and antibodies; mother's fever, shivers; twins; jaundice in earlier children; G6PD; vacuum used",
       "a": "<b>Fewer movements for three days, a slip on the steps last week; no bleeding; mother A negative, antibody test clean at 28 weeks; no vacuum.</b>",
       "k": "key",
       "min": 1,
       "why": "Fewer movements are often the only sign of this silent bleeding.",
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
       "t": "Colour of tongue and palms, pulse, refill, cord pulses, breathing, head: whole scalp; belly, liver; skin: yellow, spots; tone; movement of both arms",
       "a": "<b>Tongue white, not blue; refill 5 seconds; pulses thin; scalp firm and normal; liver not large; not yellow.</b>",
       "k": "key",
       "min": 1,
       "why": "SpO₂ of 96% and white: oxygen is there, the carriers are missing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Hb from the cord or vein, at once",
       "tier": 1,
       "tat": 2,
       "a": "<b>5.8 g/dL (normal 14–20).</b>",
       "k": "key",
       "why": "It takes a minute, and explains everything.",
       "sec": "invest"
      },
      {
       "t": "Blood group, Coombs, bilirubin, reticulocytes",
       "tier": 1,
       "tat": 10,
       "a": "<b>A POSITIVE; Coombs negative; bilirubin 1.8; reticulocytes 9%.</b>",
       "k": "key",
       "why": "Coombs negative, not yellow: no blood group fight. Many young cells: it began days ago.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, lactate, glucose",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.18; lactate 11; glucose 58.</b>",
       "k": "key",
       "why": "Too few carriers: the tissue is suffocating.",
       "sec": "invest"
      },
      {
       "t": "Kleihauer test in the MOTHER'S blood",
       "tier": 1,
       "tat": 15,
       "a": "<b>4% of the cells come from the child: about 200 mL.</b>",
       "k": "key",
       "why": "It proves the way. Take it before the mother gets blood.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "White, not blue",
     "q": "White, SpO₂ 96%, racing pulse, breathes by herself. What is missing?",
     "sec": "presentation",
     "teach": "Pale + fast pulse + good SpO₂ = blood missing. Pale + SLOW pulse = lack of oxygen/asphyxia. Look for: scalp, belly, cord, mother, twin, blood group.",
     "options": [
      {
       "t": "Blood. Lack of oxygen would make her pulse slow, not fast",
       "ok": true,
       "why": "The monitor shows oxygen, but not how little blood carries it.",
       "ref": "Neonatal anaemia chapter, glance and presentation; pulse rule STANDARD"
      },
      {
       "t": "Only air: press the bag harder",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Air helps little if there are no carriers."
      },
      {
       "t": "Warmth: she is only cold",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "36.3 °C does not make a tongue white."
      },
      {
       "t": "Nothing: some children are pale",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A white newborn is always an emergency."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "Hb 5.8, refill 5 seconds, 3.0 kg. What do you give in the first minutes?",
     "sec": "scenarios",
     "teach": "O NEGATIVE uncrossed 20 mL/kg = 60 mL over 10–20 min by cord vein; not there: saline 10 mL/kg = 30 mL as a bridge. Then look again. If ill for WEEKS with a big liver/water: slowly, exchange.",
     "options": [
      {
       "t": "Blood group O negative, 60 mL through the cord vein over ten to twenty minutes",
       "ok": true,
       "why": "So the heart gets something to pump, and carriers as well.",
       "ref": "Neonatal anaemia chapter, glance and scenarios; rate and bridge STANDARD"
      },
      {
       "t": "600 mL of blood",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is more than twice the blood of a newborn."
      },
      {
       "t": "Iron drops",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They help in weeks, she has minutes."
      },
      {
       "t": "Wait for the cross-matched blood, an hour",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Her heart does not have this hour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where to",
     "q": "No bleeding is to be seen. Where do you look for the lost blood?",
     "sec": "invest",
     "teach": "In the MOTHER: Kleihauer (child cells in % × about 50 = mL). Mother may shiver. Also: scalp, liver/spleen, twin, placenta vessels.",
     "options": [
      {
       "t": "In the mother's blood, with the Kleihauer test",
       "ok": true,
       "why": "The placenta had a leak in the wrong direction.",
       "ref": "Neonatal anaemia chapter, glance, presentation and invest; formula STANDARD"
      },
      {
       "t": "In the child's stool",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It does not lose this much there on the first day."
      },
      {
       "t": "Nowhere: the cause does not matter",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The mother needs something today because of it."
      },
      {
       "t": "In the child's urine",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Blood would be seen there."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mother",
     "q": "The mother is A negative, the child A positive, and about 200 mL ran over. What does SHE need?",
     "sec": "manage",
     "teach": "Anti-D within 72 h: by AMOUNT: 125 IU per 1 mL of fetal red cells; about 100 mL red cells = 12,500 IU; a standard dose (1,500 IU) covers only 12–15 mL. Blood bank calculates; repeat test after 48–72 h. She is not ill.",
     "options": [
      {
       "t": "Anti-D within 72 hours, but in an amount worked out from the Kleihauer test, much more than one ampoule",
       "ok": true,
       "why": "One ampoule covers only a small part of 200 mL.",
       "ref": "Neonatal anaemia chapter, invest; anti-D calculation STANDARD"
      },
      {
       "t": "The usual one ampoule",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The next child could die of her antibodies."
      },
      {
       "t": "Nothing: the antibody test was clean",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It was clean BEFORE this bleeding."
      },
      {
       "t": "Anti-D for the child",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would destroy the child's own cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The days after",
     "multi": true,
     "q": "The girl is pink. What do you follow, for her and for all newborns? Select all.",
     "sec": "glance",
     "teach": "Hb after transfusion, 6 h, daily. Glucose, brain (fits, tone): cooling if criteria. Iron from 2–4 weeks for months. Clamp the cord after 1–3 min. Tell all pregnant women: fewer movements = come the same day.",
     "options": [
      {
       "t": "Hb again within hours, and watch for fits and tone",
       "ok": true,
       "why": "Her brain, too, had too little.",
       "ref": "Neonatal anaemia chapter, manage; monitoring STANDARD"
      },
      {
       "t": "Iron for the coming months",
       "ok": true,
       "why": "She has lost her stores as well.",
       "ref": "Neonatal anaemia chapter, drugs; duration STANDARD"
      },
      {
       "t": "Teach every pregnant woman: fewer movements mean hospital the same day",
       "ok": true,
       "why": "Three days earlier she would have needed no miracle.",
       "ref": "Neonatal anaemia chapter; prevention STANDARD"
      },
      {
       "t": "Give blood until Hb is 20",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Healthy term children manage with less."
      },
      {
       "t": "Take 5 mL of blood three times a day",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Doctors can bleed a child empty as well."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>White, fast pulse, good SpO₂: the child lacks blood, not air.</b></li><li>O negative 20 mL/kg at once, not after an hour.</li><li>Look for the blood in the mother: Kleihauer.</li><li>Rh-negative mother: calculate anti-D by the amount.</li></ul>"
  });

  add({
   "id": "three-weeks-after-the-stent-66m",
   "chapter": "cholesterol-embolisation-syndrome",
   "chapterTitle": "Cholesterol embolisation syndrome (atheroembolism)",
   "title": "Blue toes, strong pulses",
   "teaser": "Three weeks after his heart stent a 66-year-old man has blue toes. The surgeon wants to amputate, the ward wants more heparin. But the pulses on his feet beat strongly. And his kidneys are quietly failing.",
   "specialty": "Cardiology / Nephrology",
   "hue": 222,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Blue Toes, Good Pulse",
   "diagnosis": "Cholesterol crystals showered from the aorta",
   "patient": "Man, 66 years, 70 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "178/96",
    "Pulse": "82",
    "Temp": "37.4 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every further manipulation and too much blood thinner can loosen the next shower."
   },
   "objectives": [
    {
     "t": "Tell the shower from a blocked artery",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the calendar of the creatinine",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save toes and kidneys with patience",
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
   "intro": "<p>His <b>toes hurt, a net-like pattern covers his legs</b>. He <b>is not hungry, and his belly aches after meals</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Procedure: when, from the groin or wrist, how long; blood thinner since; creatinine before and after; toes since when; sight (moments of darkness); belly, stool black; smoking, sugar, aneurysm; fever, new drugs",
       "a": "<b>Stent 21 days ago through the groin, difficult, long; since then aspirin, clopidogrel AND warfarin 'as a precaution'; creatinine 1.1 before, 1.2 on day 3; once a bright fleck before the eye.</b>",
       "k": "key",
       "min": 1,
       "why": "Contrast harms on day 1–3 and heals in a week. Here it was still good on day 3.",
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
       "t": "Toes, sole pulses, legs lying and standing, fingers; belly: throbbing mass; back of the eye; heart murmur, rhythm; groin",
       "a": "<b>Four toes blue on BOTH sides, pulses strong; net pattern stronger on standing; a shining fleck in a retinal artery; no murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "Good pulse, dead toe: the smallest vessels are blocked, not the large ones.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.4, a week ago 2.3: climbs in steps.</b>",
       "k": "key",
       "why": "Climbing over weeks: that is not the contrast.",
       "sec": "invest"
      },
      {
       "t": "Eosinophils, ESR, complement, urine",
       "tier": 1,
       "tat": 15,
       "a": "<b>Eosinophils 11%; ESR 78; complement a little low; hardly any protein, few cells.</b>",
       "k": "key",
       "why": "Supports it; an allergic kidney inflammation can do it too.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound, three blood cultures",
       "tier": 1,
       "tat": 20,
       "a": "<b>No clot, no growth on valves; negative.</b>",
       "k": "key",
       "why": "An infected valve throws bits as well: never miss it.",
       "sec": "invest"
      },
      {
       "t": "Small skin sample from the net pattern",
       "tier": 2,
       "tat": 20,
       "a": "<b>Slits in the small arteries, shaped like needles.</b>",
       "k": "key",
       "why": "These are the empty places of the crystals. The kidney needle is spared.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Strong pulse",
     "q": "Blue toes on both sides, strong foot pulses, three weeks after a catheter. What is it?",
     "sec": "glance",
     "teach": "Large artery blocked: NO pulse, cold, pale, sudden = surgeon in 6 h. Crystals: pulse good, both sides, net pattern, kidney. Trigger: catheter, aortic operation, thinner.",
     "options": [
      {
       "t": "Cholesterol crystals torn from the aorta wall, stuck in the smallest vessels",
       "ok": true,
       "why": "The catheter has scraped along a brittle wall.",
       "ref": "Cholesterol embolisation chapter, glance and presentation"
      },
      {
       "t": "Main leg artery blocked: operate within an hour",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then there would be no pulse."
      },
      {
       "t": "Frostbite",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Frost does not make the kidneys fail."
      },
      {
       "t": "Gout",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It makes a toe red and hot, not four blue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The calendar",
     "q": "'The kidneys: that's from the contrast.' How do you check this?",
     "sec": "pearls",
     "teach": "Contrast: rises in 24–72 h, peak day 3–5, normal by day 7–10. Crystals: starts after 1–4 WEEKS, in steps, often stays.",
     "options": [
      {
       "t": "By the calendar: good on day three, climbing in the third week. That is not the contrast",
       "ok": true,
       "why": "The date is the cheapest test.",
       "ref": "Cholesterol embolisation chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "One cannot distinguish it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "One can, with three old laboratory slips."
      },
      {
       "t": "More contrast, to see it better",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could finish off the kidneys."
      },
      {
       "t": "It does not matter",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then one would miss the thinner that keeps it going."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More heparin?",
     "q": "The ward wants to add heparin 'against the clots'. He takes warfarin, without a clear reason. What do you do?",
     "sec": "manage",
     "teach": "No atrial fibrillation/clot: STOP warfarin. Keep aspirin + clopidogrel (fresh stent! stopping = heart attack). Atorvastatin 80 mg. Pressure under 130/80 (amlodipine; ACE blocker carefully).",
     "options": [
      {
       "t": "No heparin, stop warfarin as it has no reason, keep both stent drugs, and give a strong statin",
       "ok": true,
       "why": "The plug is made of crystals, and the thinner loosens further plaques.",
       "ref": "Cholesterol embolisation chapter, glance, manage and pearls; stent drugs STANDARD"
      },
      {
       "t": "Heparin and warfarin together",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could release the next shower."
      },
      {
       "t": "Stop everything, aspirin and clopidogrel too",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The stent could close within days."
      },
      {
       "t": "Clot-dissolving drug",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It does not dissolve cholesterol."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The toes",
     "q": "The surgeon wants to amputate the toes tomorrow. What do you ask for?",
     "sec": "pearls",
     "teach": "Keep dry, warm, protected, pain relief; border needs weeks. Many recover. Amputate only wet/infected or clearly dead. No heat pads.",
     "options": [
      {
       "t": "Patience: keep them dry and warm, relieve pain, and wait for weeks until the border is clear",
       "ok": true,
       "why": "Many blue toes become pink again.",
       "ref": "Cholesterol embolisation chapter, manage and pearls"
      },
      {
       "t": "Agreed, tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would lose toes that are still alive."
      },
      {
       "t": "Hot-water bottles",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Without feeling and blood flow they burn."
      },
      {
       "t": "Massage them strongly",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Rubbing tears the fragile skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next months",
     "multi": true,
     "q": "What belongs to the plan? Select all.",
     "sec": "scenarios",
     "teach": "Creatinine weekly; dialysis if needed, some recover after months. Food: gut can be hit. Smoking stop. Worsening + inflamed: prednisolone short trial by specialist. Next catheter: only if a must, through the WRIST, gently.",
     "options": [
      {
       "t": "Creatinine every week, and prepare him honestly for possible dialysis",
       "ok": true,
       "why": "Some come off it again after months.",
       "ref": "Cholesterol embolisation chapter, manage and populations; interval STANDARD"
      },
      {
       "t": "If he ever needs another catheter: through the wrist, with as little scraping as possible",
       "ok": true,
       "why": "So one goes round the brittle aorta.",
       "ref": "Cholesterol embolisation chapter, scenarios"
      },
      {
       "t": "Stop smoking, control the pressure",
       "ok": true,
       "why": "The aorta is a rough road, it should not become rougher.",
       "ref": "Cholesterol embolisation chapter, manage"
      },
      {
       "t": "Ibuprofen three times a day for the toes",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would take the kidneys' last reserve."
      },
      {
       "t": "Another angiography to look at everything",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It could release the next shower."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Blue toes with a good pulse, weeks after a catheter: crystals, not a clot.</b></li><li>Kidneys climb after weeks, not after days.</li><li>No extra thinner. Keep the stent drugs. Strong statin.</li><li>Do not amputate early.</li></ul>"
  });

  add({
   "id": "cough-syrup-and-ghosts-4f",
   "chapter": "antihistamine-overdose",
   "chapterTitle": "First-generation antihistamine overdose",
   "title": "She picks flowers from the air",
   "teaser": "A four-year-old 'just had a cold' yesterday. Today she is as red as a beetroot, hot and dry, and picks flowers from the air. 'Encephalitis!' Under the bed lies an empty brown bottle.",
   "specialty": "Paediatrics / Toxicology",
   "hue": 334,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Red, Hot, Dry",
   "diagnosis": "Poisoning with a sedating cough and cold syrup",
   "patient": "Girl, 4 years, 15 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.1 °C",
    "Pulse": "178",
    "RR": "30",
    "BP": "112/70"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In a high dose the heart beat widens, and fits come. A calming injection can trigger both."
   },
   "objectives": [
    {
     "t": "Recognise the picture",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the heart curve",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the right calming drug",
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
   "intro": "<p>She <b>talks with people nobody sees, and staggers</b>. She <b>has not passed urine since the morning</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which bottle, how full before, strength per mL, when; all ingredients (paracetamol!); who else drank; grandmother's tablets; datura flowers in the garden; fever before, neck stiff, rash; fits",
       "a": "<b>Chlorphenamine 2 mg/5 mL with PARACETAMOL 125 mg/5 mL, 100 mL yesterday evening nearly full, about 80 mL missing, five hours ago; no datura; only a cold before.</b>",
       "k": "key",
       "min": 1,
       "why": "80 mL: 32 mg chlorphenamine and 2,000 mg paracetamol = 133 mg per kilo.",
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
       "t": "Skin: red? DRY armpits?; pupils, mouth, bladder, bowel sounds, neck, reflexes, clonus, temperature",
       "a": "<b>Red, hot, armpits bone-dry; pupils wide; mouth like leather; bladder full; hardly any bowel sounds; neck free, no clonus.</b>",
       "k": "key",
       "min": 1,
       "why": "Dry armpits: this is what separates it from fever, cocaine and serotonin.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG at once and every hour",
       "tier": 1,
       "tat": 5,
       "a": "<b>QRS 92 ms, QTc 455 ms.</b>",
       "k": "key",
       "why": "QRS over 100: bicarbonate. It guides the whole treatment.",
       "sec": "invest"
      },
      {
       "t": "Glucose, sodium, CK",
       "tier": 1,
       "tat": 5,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Low sugar can also make her see ghosts.",
       "sec": "invest"
      },
      {
       "t": "PARACETAMOL level, from four hours on",
       "tier": 1,
       "tat": 10,
       "a": "<b>At 5 hours: 118 mg/L.</b>",
       "k": "key",
       "why": "Below the usual line of 150 at four hours (about 126 at five hours) but close: repeat, as the bowel is asleep and takes it up late.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The picture",
     "q": "Red, hot, dry, wide pupils, sees things, full bladder. What do you think of?",
     "sec": "presentation",
     "teach": "Anticholinergic: antihistamine syrup, datura, tricyclics, atropine. DRY armpits. Wet = serotonin/stimulant/organophosphate. Stiff neck/unclear: treat encephalitis in parallel.",
     "options": [
      {
       "t": "Poisoning by a drug that dries everything up: antihistamine, datura or similar",
       "ok": true,
       "why": "Everything in her that should be wet is dry.",
       "ref": "Antihistamine overdose chapter, glance and presentation"
      },
      {
       "t": "Only a high fever",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With fever one sweats, and the bladder empties."
      },
      {
       "t": "A spirit",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The brown bottle explains it better."
      },
      {
       "t": "Measles",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not make a full bladder and dry armpits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calm her",
     "q": "She throws herself about. 'Haloperidol!' What do you give?",
     "sec": "pearls",
     "teach": "Diazepam 0.1–0.2 mg/kg IV = 1.5–3 mg or lorazepam 0.05–0.1 = 0.75–1.5 mg. NOT haloperidol/promethazine: fits, QT, hotter. Dark, quiet, mother. Cool: wet cloths + fan. Bladder catheter.",
     "options": [
      {
       "t": "Diazepam 1.5–3 mg slowly by vein, cooling, a quiet room, and her mother beside her",
       "ok": true,
       "why": "It calms, protects from fits, and spares the heart.",
       "ref": "Antihistamine overdose chapter, glance, manage and pearls; doses STANDARD"
      },
      {
       "t": "Haloperidol",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It dries out more, and promotes fits and rhythm trouble."
      },
      {
       "t": "Promethazine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is a drug of the same family as the poison."
      },
      {
       "t": "Tie her down",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She would get hotter, and her muscles could break down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other half",
     "q": "The syrup contains paracetamol too. 133 mg per kilo, level close to the line. What do you do?",
     "sec": "pearls",
     "teach": "150 mg/kg or more or level over the line: acetylcysteine. Here borderline + bowel asleep: repeat level at 8 h, or start: 200 mg/kg in 4 h = 3 g, 100 mg/kg in 16 h = 1.5 g. ALT at 24 h.",
     "options": [
      {
       "t": "Repeat the level within a few hours and check the liver, and start acetylcysteine if in doubt",
       "ok": true,
       "why": "The liver poison is silent in the first day.",
       "ref": "Antihistamine overdose chapter, invest and pearls; paracetamol plan STANDARD"
      },
      {
       "t": "Ignore it: she only has ghosts",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In three days her liver could fail."
      },
      {
       "t": "Give paracetamol for the fever",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would add to the poison."
      },
      {
       "t": "Vitamin C in place of it",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not protect the liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The curve widens",
     "q": "Another patient, 17, swallowed 1.5 g of diphenhydramine: QRS 134 ms, then a fit. What must be given at once, and what must NOT?",
     "sec": "scenarios",
     "teach": "Sodium bicarbonate 1–2 mmol/kg quickly IV, again until QRS under 100, pH 7.45–7.55; lorazepam 2–4 mg. NO physostigmine with a wide QRS: heart stops. No phenytoin.",
     "options": [
      {
       "t": "Sodium bicarbonate by vein until the QRS narrows, and lorazepam. No physostigmine",
       "ok": true,
       "why": "The poison blocks the sodium door of the heart, like tricyclics.",
       "ref": "Antihistamine overdose chapter, glance, scenarios and pearls; doses STANDARD"
      },
      {
       "t": "Physostigmine, as it is the antidote",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With a wide QRS it can stop the heart."
      },
      {
       "t": "Phenytoin for the fit",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It blocks the same door in the heart."
      },
      {
       "t": "Watch without treatment",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The next beat could be the last."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At home",
     "multi": true,
     "q": "She laughs again after 24 hours. What do you explain to the family and the pharmacy? Select all.",
     "sec": "populations",
     "teach": "Under 6 years cough and cold mixtures do not help, only harm; under 2 years never. Honey over 1 year, warm drink, saline drops. Bottle locked, safety cap, spoon with marks. Datura out of the garden.",
     "options": [
      {
       "t": "Small children need no cold syrup: honey from the first birthday, warm drinks and salt-water drops are enough",
       "ok": true,
       "why": "The benefit is almost zero, the danger is not.",
       "ref": "Antihistamine overdose chapter, Bhutan note and populations; home remedies STANDARD"
      },
      {
       "t": "All bottles in a locked box, high up",
       "ok": true,
       "why": "Sweet and brown looks like juice.",
       "ref": "Antihistamine overdose chapter, Bhutan note"
      },
      {
       "t": "Read what is in it: many mixtures contain paracetamol",
       "ok": true,
       "why": "So parents often give it twice.",
       "ref": "Antihistamine overdose chapter, pearls"
      },
      {
       "t": "Give it in future 'only so that she sleeps'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is an old custom which can kill."
      },
      {
       "t": "Punish her for it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She is four, the bottle was within reach."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Red, hot, DRY, wide pupils, sees things: a drying poison.</b></li><li>ECG at once. Diazepam, not haloperidol, not promethazine.</li><li>Wide QRS: bicarbonate, never physostigmine.</li><li>Always look for paracetamol in the mixture.</li></ul>"
  });

  add({
   "id": "the-secret-behind-the-potassium-20f",
   "chapter": "metabolic-alkalosis",
   "chapterTitle": "Metabolic alkalosis",
   "title": "The third fall this month",
   "teaser": "A 20-year-old dancer collapses for the third time. Potassium 2.3. 'She eats too few bananas.' She wears long sleeves, her cheeks are round, her teeth look like glass. One cheap urine test tells what she cannot say.",
   "specialty": "Medicine / Psychiatry",
   "hue": 176,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What the Urine Knows",
   "diagnosis": "Metabolic alkalosis from hidden vomiting (bulimia)",
   "patient": "Woman, 20 years, 49 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "92/58",
    "Pulse": "108",
    "RR": "11",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A heart with this little potassium can stop at any moment."
   },
   "objectives": [
    {
     "t": "Save the heart first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Let the urine speak",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Open the door, without breaking it",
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
   "intro": "<p>She has <b>cramps in her hands, and her heart stumbles</b>. She says: <b>'I eat quite normally.'</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE, without blame: stumbling heart, fainting; vomiting, water tablets, laxatives, slimming teas; food, weight, period; liquorice; family: low potassium, high pressure; mood, self-harm; training, pressure at work",
       "a": "<b>'I have no illness.' No water tablets in her bag; period absent for four months; family healthy; she asks whether her mother will be told.</b>",
       "k": "key",
       "min": 1,
       "why": "The question about her mother is an answer.",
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
       "t": "Pressure lying and standing, tapping in front of the ear, cheeks (salivary glands), teeth inside, knuckles, muscles, heart, swelling, arms",
       "a": "<b>Falls to 78 on standing; mouth twitches when tapped; glands swollen on both sides; enamel worn off at the back of the upper teeth; scar on the knuckle of the forefinger.</b>",
       "k": "key",
       "min": 1,
       "why": "Teeth, cheeks, knuckle: each can have another reason. All three together speak softly but clearly.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>U waves, QT long, extra beats in pairs.</b>",
       "k": "key",
       "why": "Potassium and magnesium are too low: monitor.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, potassium, chloride, magnesium, phosphate",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.56; HCO₃ 42; potassium 2.3; chloride 79; magnesium 0.58; phosphate 0.8.</b>",
       "k": "key",
       "why": "Alkaline with little chloride. Low phosphate will fall further once she eats.",
       "sec": "invest"
      },
      {
       "t": "Chloride in the URINE",
       "tier": 1,
       "tat": 10,
       "a": "<b>Under 10 mmol/L.</b>",
       "k": "key",
       "why": "Under 20: chloride is lost through the stomach. Water tablets or a kidney fault: over 20.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test, glucose, TSH",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative; 74; normal.</b>",
       "k": "key",
       "why": "Vomiting and no period: pregnancy must be excluded.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The heart first",
     "q": "Potassium 2.3, extra beats in pairs, 92/58, very dry. What do you run in?",
     "sec": "manage",
     "teach": "0.9% saline + KCl 40 mmol/L: at most 10 mmol/h by a small vein, 20 with ECG and a large vein; magnesium sulfate 2 g over 1–2 h; thiamine 200 mg BEFORE sugar. Goal K over 4. No glucose drip (pushes K down), no Ringer's lactate first.",
     "options": [
      {
       "t": "0.9% saline with potassium chloride under an ECG monitor, and magnesium",
       "ok": true,
       "why": "Chloride opens the kidney's door, only then does potassium stay.",
       "ref": "Metabolic alkalosis chapter, glance, manage and pearls; rates STANDARD"
      },
      {
       "t": "Glucose 10% alone, as she is weak",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It pushes potassium into the cells: the heart could stop."
      },
      {
       "t": "Potassium chloride 40 mmol pushed in at once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is a deadly injection."
      },
      {
       "t": "Two bananas and home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With pairs of extra beats she needs a monitor."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The urine",
     "q": "Urine chloride under 10. What does it tell you?",
     "sec": "glance",
     "teach": "Under 20 = lost by vomiting (or water tablets taken EARLIER). Over 20 + normal pressure = water tablets NOW, Bartter/Gitelman. Over 20 + HIGH pressure = aldosterone.",
     "options": [
      {
       "t": "Chloride is being lost from the stomach: she vomits, or did so until recently",
       "ok": true,
       "why": "The kidney holds on to every grain.",
       "ref": "Metabolic alkalosis chapter, glance, invest and pearls"
      },
      {
       "t": "A tumour of the adrenal gland",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then pressure and urine chloride would be high."
      },
      {
       "t": "A kidney fault from birth",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Then chloride would run out with the urine."
      },
      {
       "t": "Nothing useful",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It has just ruled out three illnesses."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How do you say it",
     "q": "How do you speak to her about it?",
     "sec": "pearls",
     "teach": "Alone, sitting, without proof on the table: 'Your blood shows that you often vomit. Many people do it when the pressure is great. You are not the only one. We can help.' Then silence. Confidential; exception: danger to life.",
     "options": [
      {
       "t": "'Your blood tells me that you often vomit. Many do it in secret. I am not here to judge you'",
       "ok": true,
       "why": "For most it is the first time somebody says it kindly.",
       "ref": "Metabolic alkalosis chapter, populations and pearls; wording STANDARD"
      },
      {
       "t": "'You are lying to me'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She would leave, with a potassium of 2.3."
      },
      {
       "t": "Tell her mother first",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The trust would be gone at once."
      },
      {
       "t": "Write 'cause unclear', and say nothing",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The fourth fall could be the last."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three traps",
     "q": "She is ashamed, and wants 'a tablet, so that I do not swell up' when the fluid runs in. What do you say?",
     "sec": "manage",
     "teach": "Swelling for 1–2 weeks after stopping: normal, passes, warn her beforehand. Furosemide = potassium down again. Omeprazole lowers acid loss. Antidepressant: fluoxetine; NOT bupropion (fits). QT: no ondansetron/citalopram.",
     "options": [
      {
       "t": "No water tablet: a little swelling is normal, and passes in one to two weeks. Omeprazole can reduce the loss of acid",
       "ok": true,
       "why": "If she knows it beforehand, she does not panic.",
       "ref": "Metabolic alkalosis chapter, manage and drugs; swelling and drug advice STANDARD"
      },
      {
       "t": "Furosemide in a low dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would wash out potassium and chloride again."
      },
      {
       "t": "Laxatives in its place",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They take potassium from her too."
      },
      {
       "t": "Ondansetron three times a day",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Her QT is already long, this would lengthen it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before she goes",
     "multi": true,
     "q": "Potassium 4.1, heartbeat steady. What makes the difference between today and the fourth fall? Select all.",
     "sec": "populations",
     "teach": "Treatment is effective: cognitive therapy + fluoxetine up to 60 mg. Regular meals, 3 + 3. Dentist: rinse after vomiting, do NOT brush for 30–60 min. Potassium weekly at first. Ask about suicide. Phosphate when eating again.",
     "options": [
      {
       "t": "An appointment for therapy within days, with somebody who knows eating disorders",
       "ok": true,
       "why": "It can be healed, and early is easier.",
       "ref": "Metabolic alkalosis chapter, populations; therapy STANDARD"
      },
      {
       "t": "Ask directly about self-harm and thoughts of death",
       "ok": true,
       "why": "They are frequent companions.",
       "ref": "Metabolic alkalosis chapter; STANDARD"
      },
      {
       "t": "Check potassium every week at first, and give her a number to call",
       "ok": true,
       "why": "So the heart is safe while she learns.",
       "ref": "Metabolic alkalosis chapter, manage; interval STANDARD"
      },
      {
       "t": "'Now eat normally, then it will go away'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is an illness, not a lack of will."
      },
      {
       "t": "A diet plan with 1,000 calories",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Hunger is the motor of the next attack."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young, potassium low, blood alkaline: measure chloride in the urine.</b></li><li>Under 20: vomiting. Over 20 with high pressure: aldosterone.</li><li>0.9% saline with potassium chloride and magnesium, on a monitor.</li><li>Speak kindly and alone. She has waited for it.</li></ul>"
  });

  add({
   "id": "all-the-new-ones-are-harmless-24f",
   "chapter": "ssri-snri-overdose",
   "chapterTitle": "Overdose of SSRIs, SNRIs and other newer antidepressants",
   "title": "'The modern ones are harmless'",
   "teaser": "A 24-year-old woman swallowed her antidepressants two hours ago. She is awake, ashamed, and wants to go home. 'The new ones do nothing.' It says XR on the box. It will only start in the night.",
   "specialty": "Emergency / Psychiatry",
   "hue": 254,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read the Name on the Box",
   "diagnosis": "Overdose of slow-release venlafaxine",
   "patient": "Woman, 24 years, 54 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Pulse": "112",
    "BP": "148/92",
    "Temp": "37.4 °C",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without a warning, fits and a dangerous heart rhythm can come after ten or twelve hours."
   },
   "objectives": [
    {
     "t": "Know which modern tablet is not harmless",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Watch long enough",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect body and life",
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
   "intro": "<p><b>Two hours ago she took all the tablets in the box</b>. She <b>cries, and says she is sorry</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone, calmly: which, strength, XR?, how many, when, with what (paracetamol, alcohol, tramadol); vomited; earlier fits, heart; why today; still wishes to die?; who is at home; earlier attempts",
       "a": "<b>Venlafaxine XR 150 mg, 20 capsules = 3 g, two hours ago; also 'a few' paracetamol; no alcohol; left by her fiancé; 'I don't know whether I want to live.'</b>",
       "k": "key",
       "min": 1,
       "why": "3 g = 56 mg per kilo. And 'a few' always means: measure.",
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
       "t": "Awareness, pupils, sweat, tremor; ankles: jerking (clonus), reflexes, legs stiff; temperature; old scars on the arms",
       "a": "<b>Awake, sweats, pupils wide; ankles jerk eight times; reflexes brisk in the legs; warm.</b>",
       "k": "key",
       "min": 1,
       "why": "Jerking ankles: too much serotonin. Repeat it every hour.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG at 0, 2, 4, 6, 12 hours and later",
       "tier": 1,
       "tat": 5,
       "a": "<b>First: QRS 88, QTc 440. After 11 hours: QRS 118, QTc 505.</b>",
       "k": "key",
       "why": "A single normal ECG proves nothing with XR.",
       "sec": "invest"
      },
      {
       "t": "Paracetamol at four hours",
       "tier": 1,
       "tat": 10,
       "a": "<b>42 mg/L: below the line.</b>",
       "k": "key",
       "why": "In every overdose, whatever she tells.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, sodium, glucose, CK",
       "tier": 1,
       "tat": 10,
       "a": "<b>Potassium 3.4; magnesium 0.7; glucose 71.</b>",
       "k": "key",
       "why": "Venlafaxine can lower sugar as well.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Harmless?",
     "q": "Which of the newer antidepressants are dangerous in overdose?",
     "sec": "glance",
     "teach": "VENLAFAXINE: fits, QRS, heart. CITALOPRAM/escitalopram: QT. BUPROPION: late fits up to 24 h. Sertraline, fluoxetine alone: mostly mild. Together with tramadol/MAO: serotonin storm.",
     "options": [
      {
       "t": "Venlafaxine, citalopram and bupropion",
       "ok": true,
       "why": "'New' is not a group with one danger.",
       "ref": "SSRI/SNRI overdose chapter, glance and pearls"
      },
      {
       "t": "None of them",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "People have died of all three."
      },
      {
       "t": "Only fluoxetine",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is one of the milder ones."
      },
      {
       "t": "All of them exactly alike",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then one would watch the wrong one too short."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "Two hours ago, 3 g XR, awake, swallows safely. What do you do?",
     "sec": "manage",
     "teach": "Charcoal 50 g: also after 2–4 h with XR if awake/able to swallow. Monitor bed, vein, potassium over 4, magnesium. At least 24 h. Large amounts: ask poison centre about bowel rinse. No vomiting.",
     "options": [
      {
       "t": "Activated charcoal, a vein, a monitored bed for at least 24 hours, and raise potassium and magnesium",
       "ok": true,
       "why": "The capsules go on releasing for hours.",
       "ref": "SSRI/SNRI overdose chapter, glance, manage and scenarios; late charcoal STANDARD"
      },
      {
       "t": "Make her vomit with a finger",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In a fit she would breathe it in."
      },
      {
       "t": "Watch for four hours, then home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The fit would come in the taxi."
      },
      {
       "t": "Charcoal, even if she is asleep",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would run into her lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Eleven hours",
     "q": "After 11 hours: a fit, then QRS 118, QTc 505. What do you give?",
     "sec": "scenarios",
     "teach": "Lorazepam 2–4 mg IV (repeat). QRS over 100–120: sodium bicarbonate 1–2 mmol/kg = 54–108 mmol. QT over 500: magnesium 2 g, potassium 4.5–5. No phenytoin, no haloperidol, no ondansetron.",
     "options": [
      {
       "t": "Lorazepam, sodium bicarbonate for the wide QRS, and magnesium for the long QT",
       "ok": true,
       "why": "Each drug answers one line of the ECG.",
       "ref": "SSRI/SNRI overdose chapter, manage and scenarios; doses STANDARD"
      },
      {
       "t": "Phenytoin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It blocks the heart's sodium door still further."
      },
      {
       "t": "Haloperidol, as she is restless",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It lengthens QT, and promotes fits."
      },
      {
       "t": "Flumazenil",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It could set off the next fit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hot and stiff",
     "q": "Another patient: sertraline plus tramadol. 39.8 °C, legs stiff, ankles jerk without end. What is most urgent?",
     "sec": "scenarios",
     "teach": "Serotonin storm: STOP both, benzodiazepine generously, COOL (over 41.1/stiff: sedate + paralyse + tube), cyproheptadine 12 mg then 2 mg/2 h by tube. Paracetamol does not help: heat comes from muscles.",
     "options": [
      {
       "t": "Stop both drugs, benzodiazepine, cool actively, and cyproheptadine by mouth or tube",
       "ok": true,
       "why": "Heat from working muscles kills, not the serotonin itself.",
       "ref": "SSRI/SNRI overdose chapter, scenarios; doses STANDARD"
      },
      {
       "t": "Paracetamol, and wait",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not lower heat that comes from muscles."
      },
      {
       "t": "More tramadol for the pain",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tramadol would feed the storm."
      },
      {
       "t": "Bromocriptine",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It belongs to another illness, and can raise serotonin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Life",
     "multi": true,
     "q": "Her body is out of danger after 30 hours. What must happen before she goes home? Select all.",
     "sec": "populations",
     "teach": "Ask directly: thoughts, plan, means. Psychiatric talk the same day. Family/friend with her, tablets for 1 week at a time, a safer drug, locked. Appointment within 7 days, phone 112/helpline, written plan. No shame, no police.",
     "options": [
      {
       "t": "A psychiatric talk, with the direct question whether she still wants to die",
       "ok": true,
       "why": "Asking does not plant the thought, it relieves.",
       "ref": "SSRI/SNRI overdose chapter, Bhutan note and populations; content STANDARD"
      },
      {
       "t": "A safety plan: whom she calls, who stays with her, tablets for a few days only",
       "ok": true,
       "why": "The first weeks are the most dangerous.",
       "ref": "SSRI/SNRI overdose chapter, populations; STANDARD"
      },
      {
       "t": "Talk about a safer drug with the psychiatrist",
       "ok": true,
       "why": "A full box of venlafaxine should not lie at home again.",
       "ref": "SSRI/SNRI overdose chapter, pearls; STANDARD"
      },
      {
       "t": "The same box again, for three months",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would be the same danger as yesterday."
      },
      {
       "t": "'Promise never to do it again', and discharge her",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A promise alone is no plan."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Venlafaxine, citalopram, bupropion: modern, but not harmless.</b></li><li>Slow-release: monitor for at least 24 hours, ECG again and again.</li><li>Fit: lorazepam. Wide QRS: bicarbonate. Long QT: magnesium.</li><li>Before going home: a safety plan, not just a promise.</li></ul>"
  });
})();
