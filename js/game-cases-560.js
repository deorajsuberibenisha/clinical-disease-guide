/* Clinical Quest cases, set 560 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "a-new-face-in-twelve-weeks-44f",
   "chapter": "adrenocortical-carcinoma",
   "chapterTitle": "Adrenocortical carcinoma",
   "title": "A new face in twelve weeks",
   "teaser": "On her identity card, taken in spring, a slim woman smiles. The one sitting before you has a round red face, a beard shadow, and can't get up from the chair without her arms. The radiologist has found a mass and offers: 'I can needle it right now.'",
   "specialty": "Hormones and cancer",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Needle",
   "diagnosis": "Adrenocortical carcinoma producing cortisol and male hormones",
   "patient": "Woman, 44 years, 68 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "92",
    "BP": "178/104",
    "SpO2": "96%",
    "RR": "16"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Harmless causes take years. Twelve weeks and male hormones mean cancer until disproved. The decisive mistakes happen in the first days: a needle, a quick keyhole operation, no hormones measured."
   },
   "objectives": [
    {
     "t": "Take speed and male hormones as a warning",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure hormones before anyone touches the mass",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan surgery, steroid cover and mitotane",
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
   "intro": "<p><b>Round face, 12 kg gained in twelve weeks, muscles weak.</b> <b>Hair on chin and chest, deeper voice, no period.</b> New high pressure and high sugar. Bruises without a knock.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, old photos; face, belly, thighs, weak on stairs; hair, voice, acne, periods; mood, sleep; bruises, infections, fractures; attacks of headache, sweat, racing heart (phaeochromocytoma!); STEROIDS: tablets, creams, injections in the knee, herbal powders; family: cancer when young, sarcoma, breast (Li-Fraumeni)",
       "a": "<b>All in 12 weeks; no steroids of any kind; no attacks; voice deeper for 6 weeks; two infections; mother had breast cancer at 70.</b>",
       "k": "key",
       "min": 1,
       "why": "First exclude steroids from outside. They're by far the commonest cause.",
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
       "t": "Photo beside the face; pressure; purple stripes (> 1 cm?), bruises, thin skin; stand up from a squat; hair, clitoris enlarged (ask first), voice; belly: mass on the side; ankles; back: press the vertebrae; mouth: thrush",
       "a": "<b>Wide purple stripes; can't stand up from a squat; beard shadow; firm mass under the left ribs; ankles swollen; thrush on the tongue.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak thighs and wide purple stripes: that's real cortisol excess, not just overweight.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Cortisol after 1 mg dexamethasone at night, and ACTH",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Cortisol 31 µg/dL (should be under 1.8); ACTH under 5 pg/mL.</b>",
       "k": "key",
       "why": "Low ACTH: the adrenal makes it by itself.",
       "sec": "invest"
      },
      {
       "t": "Metanephrines in blood or urine",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "ALWAYS before surgery or needle: a missed phaeochromocytoma kills on the table.",
       "sec": "invest"
      },
      {
       "t": "DHEAS and testosterone",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Both very high.</b>",
       "k": "key",
       "why": "Cortisol AND male hormones together: strongly suspicious of cancer.",
       "sec": "invest"
      },
      {
       "t": "CT of the adrenals, without and with contrast, chest included",
       "tier": 3,
       "tat": 120,
       "a": "<b>Left 9.4 cm, uneven, with dead areas, 36 HU without contrast; big vein free; lungs and liver clear.</b>",
       "k": "key",
       "why": "Over 4 cm and over 20 HU: suspicious. An adenoma is small and under 10.",
       "sec": "invest"
      },
      {
       "t": "Potassium, sugar, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>2.9 mmol/L; 242 mg/dL; white cells 14,000.</b>",
       "k": "key",
       "why": "Very high cortisol wastes potassium and invites infection.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "The radiologist has the needle ready: 'Two minutes, then we know.' What do you say?",
     "sec": "pearls",
     "teach": "NO NEEDLE in an adrenal mass: cancer spreads along the track, the capsule tears, a PHAEOCHROMOCYTOMA throws a deadly crisis. And a small sample can't tell adenoma from cancer. EXCEPTION: known other cancer, phaeo excluded, and only if it changes the plan. HORMONES + PICTURE decide.",
     "options": [
      {
       "t": "'No. First the hormones, metanephrines above all. Then it comes out whole'",
       "ok": true,
       "why": "A needle can turn a curable cancer into a scattered one.",
       "ref": "ACC chapter, pearls (biopsy), invest, bt note"
      },
      {
       "t": "'Yes, then we'll know today'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "You'd know little, and risk everything."
      },
      {
       "t": "'Yes, but after a beta-blocker'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "In a phaeochromocytoma a beta-blocker alone makes the crisis worse."
      },
      {
       "t": "'Scan again in six months'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Twelve weeks were enough for this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it?",
     "q": "9.4 cm, 36 HU, cortisol and male hormones high, ACTH low, twelve weeks. What do you think?",
     "sec": "glance",
     "teach": "CANCER signs: > 4 CM, > 20 HU, uneven, grows; FAST Cushing + male hormones. ADENOMA: < 4 cm, < 10 HU, one hormone, years. PITUITARY: ACTH normal or high. STEROIDS from outside: cortisol LOW, ACTH low. CHILD with it: Li-Fraumeni, test TP53.",
     "options": [
      {
       "t": "Cancer of the adrenal cortex until disproved",
       "ok": true,
       "why": "Size, density, speed and two hormones: four reasons.",
       "ref": "ACC chapter, glance, subtitle, presentation"
      },
      {
       "t": "Harmless adenoma",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's small, fatty and slow."
      },
      {
       "t": "Pituitary tumour: MRI of the head",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then ACTH wouldn't be low."
      },
      {
       "t": "Menopause and overweight",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That doesn't make purple stripes or a deep voice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next ten days",
     "multi": true,
     "q": "The operation abroad is in ten days. What does she need until then? Select all that apply.",
     "sec": "manage",
     "teach": "BRIDGE: POTASSIUM up, SPIRONOLACTONE 50–100 mg (works on both), sugar with insulin, ENOXAPARIN 40 mg (cortisol excess clots!), thrush treated, look for infection (fever may be missing). CORTISOL blocker: metyrapone or ketoconazole by the specialist. PNEUMOCYSTIS prevention at very high cortisol. STANDARD.",
     "options": [
      {
       "t": "Raise potassium, and spironolactone 50 to 100 mg daily",
       "ok": true,
       "why": "2.9 with a heart under pressure is dangerous.",
       "ref": "ACC chapter, drugs (spironolactone), manage; dose STANDARD"
      },
      {
       "t": "Enoxaparin 40 mg daily against clots",
       "ok": true,
       "why": "Very high cortisol thickens the blood, and she can hardly move.",
       "ref": "Cushing and clots STANDARD"
      },
      {
       "t": "Control the sugar, and a drug that blocks cortisol production, together with the specialist",
       "ok": true,
       "why": "Wounds don't heal and germs win when cortisol is this high.",
       "ref": "ACC chapter, manage (steroidogenesis inhibitors)"
      },
      {
       "t": "Prednisolone 40 mg against the weakness",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She's drowning in cortisol already."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The operation",
     "q": "Two offers: a quick keyhole operation next week in a small clinic, or open surgery by an experienced adrenal team in two weeks. And what about cortisone?",
     "sec": "conflicts",
     "teach": "9 cm suspicious: OPEN, EN BLOC with capsule, nodes, whatever sticks to it, by a team that does this often. TORN CAPSULE = comes back. The OTHER adrenal is asleep (ACTH low): HYDROCORTISONE 100 mg at the start, then 200 mg/24 h, down slowly over months. WITHOUT it: shock on day one. Doses STANDARD.",
     "options": [
      {
       "t": "The experienced team, open and in one piece, with hydrocortisone 100 mg at the start and onwards",
       "ok": true,
       "why": "The first operation decides about cure.",
       "ref": "ACC chapter, manage (open en bloc), pearls (non-expert laparoscopic), drugs; dose STANDARD"
      },
      {
       "t": "The quick one: time counts",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A torn capsule costs more than one week."
      },
      {
       "t": "The experienced team, but without cortisone, as she has too much of it",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "After the operation she has none at all."
      },
      {
       "t": "Radiation instead of surgery",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Only complete removal can cure her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "All removed, clean edge, stage II, but Ki67 25%. She's started mitotane. After two months: tired, vomiting, 88/54, sodium 126. What is it?",
     "sec": "drugs",
     "teach": "KI67 > 10%, stage III or unclean edge: MITOTANE for 2–5 YEARS. It destroys healthy adrenal cells too and breaks down cortisone faster: she needs MORE than usual (often double). CRISIS: vomiting + low pressure + low sodium: hydrocortisone 100 mg AT ONCE + saline. SICK DAYS: double dose; card. CT every 3 months for 2 years.",
     "options": [
      {
       "t": "Adrenal crisis under mitotane: hydrocortisone 100 mg into the vein and saline now, then a higher daily dose",
       "ok": true,
       "why": "Don't wait for a laboratory value. It's a matter of hours.",
       "ref": "ACC chapter, pearls (steroid cover on mitotane), subtitle (Ki67 > 10%), bt note; dose STANDARD"
      },
      {
       "t": "Stomach bug: ORS and home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "88/54 and 126 under this drug aren't a bug."
      },
      {
       "t": "Side effect: stop mitotane, wait",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Stopping doesn't bring back the missing cortisol today."
      },
      {
       "t": "The cancer is back: comfort only",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A CT belongs to it later. First save her life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Twelve weeks and a deep voice.</b></li><li>Fast cortisol excess with male hormones: adrenal cancer until disproved. Over 4 cm and over 20 HU fits.</li><li>Never a needle. Metanephrines before any operation.</li><li>Open, in one piece, by an experienced team, with hydrocortisone.</li><li>On mitotane she needs more cortisone than others. Vomiting and low pressure: 100 mg at once.</li></ul>"
  });

  add({
   "id": "sugar-in-the-urine-not-in-the-blood-51m",
   "chapter": "renal-fanconi-syndrome",
   "chapterTitle": "Renal Fanconi syndrome (proximal tubulopathy)",
   "title": "Sugar where it doesn't belong",
   "teaser": "The health post wrote 'new diabetes', because the urine strip turned green. Metformin has been running for four weeks. But his blood sugar is 92. And his hips hurt so much that he walks like a duck.",
   "specialty": "Kidney and bones",
   "hue": 84,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Strip Against Meter",
   "diagnosis": "Renal Fanconi syndrome from tenofovir disoproxil, with soft bones",
   "patient": "Man, 51 years, 59 kg",
   "setting": "Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "80",
    "BP": "118/74",
    "SpO2": "97%",
    "RR": "20"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "The kidney filter is fine, but the place that takes things back has been poisoned: sugar, phosphate, bicarbonate, potassium all run out. His bones pay for it. One tablet is to blame, and it mustn't simply be left out."
   },
   "objectives": [
    {
     "t": "Compare the strip with blood sugar",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the pattern of losses",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Change the culprit without waking the hepatitis",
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
   "intro": "<p><b>Pain in both hips, ribs and feet for eight months, walks waddling.</b> <b>Sugar +++ in the urine, blood sugar normal.</b> Thirsty, weak thighs. Tenofovir for hepatitis B for six years.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Bone pain: where, since when, on loading, fracture without a fall; weak on stairs; thirst, urine at night; ALL drugs with years: tenofovir, dapagliflozin and relatives, cisplatin, valproate, herbal medicine; hepatitis B, HIV; tired, back pain, weight, frothy urine (myeloma); as a child: small, bent legs; siblings",
       "a": "<b>Tenofovir disoproxil 300 mg for six years, never missed; no dapagliflozin; no herbs; normal height, no such illness in the family; urine foams a little.</b>",
       "k": "key",
       "min": 1,
       "why": "Dapagliflozin would also make sugar in the urine, on purpose.",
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
       "t": "Walk; press ribs, pelvis edge, shins, feet; turn the hips inwards (groin pain?); power: stand up without arms; cramps, Chvostek's sign; pressure lying and standing; liver signs; height lost; breathing deep?",
       "a": "<b>Waddles; ribs, both groins and the forefoot tender; gets up only with his arms; breathing a little deep; no signs of cirrhosis.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain on pressing many bones plus weak thighs: the bones are soft.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood sugar and HbA1c, urine strip again",
       "tier": 1,
       "tat": 20,
       "a": "<b>92 mg/dL; 5.3%; strip sugar +++, protein +.</b>",
       "k": "key",
       "why": "No diabetes. The kidney is losing the sugar.",
       "sec": "invest"
      },
      {
       "t": "Phosphate, calcium, alkaline phosphatase, vitamin D",
       "tier": 2,
       "tat": 120,
       "a": "<b>1.5 mg/dL (low); 9.0; 412 U/L (high); 24 ng/mL.</b>",
       "k": "key",
       "why": "Low phosphate and high alkaline phosphatase: soft bones.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, potassium, urate, creatinine",
       "tier": 2,
       "tat": 30,
       "a": "<b>pH 7.31, bicarbonate 15, chloride 112; 3.0; 1.6 mg/dL (low); 1.5 mg/dL (0.9 six years ago).</b>",
       "k": "key",
       "why": "Acid, potassium and urate lost as well: everything from the same place.",
       "sec": "invest"
      },
      {
       "t": "Protein electrophoresis in blood and urine, free light chains",
       "tier": 3,
       "tat": 4320,
       "a": "<b>No myeloma.</b>",
       "k": "key",
       "why": "It must be excluded in every adult with this pattern.",
       "sec": "invest"
      },
      {
       "t": "X-ray of pelvis and hips, MRI if clear",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fine crack across the inner neck of both thigh bones.</b>",
       "k": "key",
       "why": "A crack through soft bone: it can break fully on any step.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The strip",
     "q": "Sugar +++ in the urine, 92 in the blood, HbA1c 5.3%. What do you do with the metformin?",
     "sec": "presentation",
     "teach": "SUGAR IN URINE + BLOOD SUGAR NORMAL = KIDNEY loses it: 1 dapagliflozin/empagliflozin (intended), 2 FANCONI (loses others too), 3 inherited, harmless, 4 pregnancy. DIABETES is diagnosed in BLOOD, never by the strip. METFORMIN with acid blood and a weak kidney: STOP.",
     "options": [
      {
       "t": "Stop it: he has no diabetes, his kidney is losing sugar",
       "ok": true,
       "why": "And with acid blood metformin is dangerous as well.",
       "ref": "Fanconi chapter, glance, pearls (check blood glucose), flowchart"
      },
      {
       "t": "Double the dose: the strip still shows +++",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The strip would show that at a blood sugar of 60 too."
      },
      {
       "t": "Add insulin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He could die of low sugar."
      },
      {
       "t": "Carry on, 92 shows that it works",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "HbA1c 5.3% and hips that hurt tell another story."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pattern",
     "q": "Sugar, phosphate, bicarbonate, potassium and urate all lost. Which place in the kidney, and why?",
     "sec": "patho",
     "teach": "PROXIMAL TUBULE = the place that takes 70% back. Broken: SUGAR, PHOSPHATE, BICARBONATE, POTASSIUM, URATE, amino acids go = FANCONI. CAUSE adult: TENOFOVIR disoproxil, MYELOMA, ifosfamide, cisplatin, valproate. CHILD: CYSTINOSIS (small, rickets, thirst). ONE thing lost alone = another illness.",
     "options": [
      {
       "t": "The first part of the tubule, poisoned by tenofovir disoproxil",
       "ok": true,
       "why": "Six years of the drug, and all other causes excluded.",
       "ref": "Fanconi chapter, subtitle, glance, patho, qbank"
      },
      {
       "t": "The filter: hepatitis B has inflamed it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then protein and blood would dominate, not sugar."
      },
      {
       "t": "The adrenal gland",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It doesn't make sugar in the urine."
      },
      {
       "t": "Too little milk in his food",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Food doesn't explain the sugar or the acid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablet",
     "q": "Tenofovir has to go. The nurse crosses it out. 'And from tomorrow nothing?' What do you say?",
     "sec": "manage",
     "teach": "NEVER simply stop hepatitis B treatment: the virus flares, the liver can FAIL within weeks. CHANGE without a gap: ENTECAVIR 0.5 mg daily on an empty stomach (1 mg if lamivudine failed earlier); kidney < 50 mL/min: dose or interval less. HERE (140 − 51) × 59 ÷ (72 × 1.5) = 49. TENOFOVIR ALAFENAMIDE is gentler, avoid if possible after this. HIV: specialist.",
     "options": [
      {
       "t": "'Change without a gap to entecavir, dose fitted to the kidney, and check the liver values'",
       "ok": true,
       "why": "The kidney recovers, and the liver stays protected.",
       "ref": "Fanconi chapter, drugs, bt note (switch by specialist); entecavir dose STANDARD"
      },
      {
       "t": "'Yes, nothing for now. The kidney comes first'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The hepatitis could flare up and destroy the liver."
      },
      {
       "t": "'Halve tenofovir'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The poison stays, and the virus gets room."
      },
      {
       "t": "'Change to lamivudine alone, it's cheap'",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The virus often becomes resistant within a few years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Refill",
     "multi": true,
     "q": "What belongs to treating kidney and bone now? Select all that apply.",
     "sec": "drugs",
     "teach": "POTASSIUM FIRST, then bicarbonate, or potassium falls further. BICARBONATE or citrate 1–2 mmol/kg/day at first, often more. PHOSPHATE 750 mg–2 g a day in 3–4 doses, WITH CALCITRIOL 0.25–0.5 µg. Vitamin D. HIP crack: NO weight, surgeon the SAME DAY. NOT: zoledronic acid in soft bones! Checks weekly, then monthly. STANDARD.",
     "options": [
      {
       "t": "Take all weight off the hips, and show them to the surgeon today",
       "ok": true,
       "why": "A cracked neck of the thigh can break through on the way to the toilet.",
       "ref": "Fanconi chapter, complications (osteomalacia); fracture care STANDARD"
      },
      {
       "t": "Phosphate in several small doses, with calcitriol",
       "ok": true,
       "why": "Without phosphate no new bone hardens.",
       "ref": "Fanconi chapter, glance, drugs, subtitle"
      },
      {
       "t": "Potassium first, then bicarbonate or citrate",
       "ok": true,
       "why": "The other way round potassium drops dangerously.",
       "ref": "Fanconi chapter, drugs; order STANDARD"
      },
      {
       "t": "Zoledronic acid for the bones",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It stops the rebuilding, and lowers calcium in soft bones."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other 300",
     "q": "In your district 300 people take tenofovir disoproxil. What do you organise so that this doesn't happen again?",
     "sec": "followup",
     "teach": "BEFORE: creatinine, phosphate, strip. THEN every 3 months in year one, later every 6–12: CREATININE, PHOSPHATE, STRIP for sugar and protein. HIGH RISK: > 60 years, kidney disease, diabetes, low weight, diclofenac. ASK about bone pain. EARLY = heals in weeks to months; late = damage stays. Rare: up to 2%. Don't stop out of fear!",
     "options": [
      {
       "t": "Creatinine, phosphate and strip once or twice a year, more often at high risk, and ask everyone about bone pain",
       "ok": true,
       "why": "A strip costs little and would have shown it years ago.",
       "ref": "Fanconi chapter, bt note, conflicts (monitoring frequency); intervals STANDARD"
      },
      {
       "t": "Stop tenofovir for all 300",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It protects their livers. 98 of 100 tolerate it."
      },
      {
       "t": "Nothing: it's rare",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Up to 2 in 100: that's six people in your district."
      },
      {
       "t": "Bone density for all every year",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It's expensive, and shows the damage only late."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Strip against meter.</b></li><li>Sugar in the urine with normal blood sugar: the kidney is losing it. No diabetes tablets.</li><li>Phosphate, bicarbonate, potassium and urate low too: Fanconi. Look for tenofovir disoproxil and myeloma, in children for cystinosis.</li><li>Change the drug without a gap, never just stop it in hepatitis B.</li><li>Potassium before bicarbonate, phosphate with calcitriol, no weight on a cracked hip.</li></ul>"
  });

  add({
   "id": "she-only-has-to-eat-again-66f",
   "chapter": "cancer-cachexia",
   "chapterTitle": "Cancer cachexia",
   "title": "'She just has to eat again'",
   "teaser": "Three plates stand on the bedside table: rice, meat, soup. All cold. The son cries and says, 'She isn't fighting.' He asks for the drip that a relative in the city got. She looks at you as if she were ashamed.",
   "specialty": "Cancer and palliative care",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Off the Battlefield",
   "diagnosis": "Cancer cachexia with treatable contributors in pancreatic cancer",
   "patient": "Woman, 66 years, 43 kg",
   "setting": "Oncology ward, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "90",
    "BP": "106/66",
    "SpO2": "96%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "This isn't hunger, and it isn't giving up. The cancer burns muscle, whatever is on the plate. But half of what stops her eating can be treated today. And the family needs a new task."
   },
   "objectives": [
    {
     "t": "Tell cachexia from starvation and from a lack of will",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat what blocks eating, step by step",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Speak with the family about food and drips",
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
   "intro": "<p><b>Cancer of the pancreas for five months, chemotherapy running.</b> <b>Weight from 52 to 43 kg in five months.</b> No appetite, full after three spoons, nausea, no stool for six days. Pain at night.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weight over 6 months, clothes; what does she eat in a day; WHY not: no appetite, full, nausea, pain, taste, dry or sore mouth, swallowing, constipation, FATTY pale stool, sad, afraid; what does she still like; strength: stairs, toilet; morphine, laxative?; sugar; what matters to her",
       "a": "<b>Pale, greasy stools that float, now none for six days; morphine without a laxative; everything tastes of metal; tears at night; wish: to sit at her granddaughter's naming day in three weeks.</b>",
       "k": "key",
       "min": 1,
       "why": "The greasy stool: the pancreas gives no more juice. That can be replaced.",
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
       "t": "Muscles: temples, thighs, grip; ankles; MOUTH with a torch; belly: tense, lump, bowel sounds, water; rectal: stool?; yellow eyes; dry; pressure sores; lying and standing pressure; mood: ask directly",
       "a": "<b>Temples sunken; white coating on tongue and palate; belly soft, stool felt low left; hard stool in the rectum; not yellow; grip weak.</b>",
       "k": "key",
       "min": 1,
       "why": "Thrush, stone-hard stool, no pancreas juice: three brakes you can release.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Weight loss worked out",
       "tier": 1,
       "tat": 2,
       "a": "<b>(52 − 43) ÷ 52 = 17% in five months. BMI 18.4.</b>",
       "k": "key",
       "why": "Over 5% in six months is cachexia.",
       "sec": "invest"
      },
      {
       "t": "CRP, albumin",
       "tier": 1,
       "tat": 60,
       "a": "<b>CRP 48; albumin 2.8 g/dL.</b>",
       "k": "key",
       "why": "Inflammation is burning the muscle. Albumin doesn't measure food.",
       "sec": "invest"
      },
      {
       "t": "Sugar, calcium, sodium, potassium, thyroid",
       "tier": 1,
       "tat": 60,
       "a": "<b>212 mg/dL; 9.6 (corrected for albumin); 134; 3.6; normal.</b>",
       "k": "key",
       "why": "High calcium would explain nausea and constipation, so check it.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of belly and bile ducts",
       "tier": 2,
       "tat": 30,
       "a": "<b>Little water, no blockage of the stomach, bile flows.</b>",
       "k": "key",
       "why": "A blocked stomach outlet would have to be opened.",
       "sec": "invest"
      },
      {
       "t": "CT of the muscles",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed for the decision.</b>",
       "k": "key",
       "why": "For research. Your eyes and the scale are enough.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not will",
     "q": "The son: 'She has given up.' What do you explain?",
     "sec": "patho",
     "teach": "CACHEXIA: tumour and defence send messengers that switch off hunger and break down MUSCLE, even with enough food. > 5% in 6 MONTHS (or > 2% if BMI < 20). STARVATION (blocked, pain, sadness) can be fixed by food, cachexia can't. EARLY: much can be done. LAST weeks: comfort.",
     "options": [
      {
       "t": "'The illness switches off her hunger and burns muscle. It's not her will. And some of it we can improve today'",
       "ok": true,
       "why": "It takes the guilt off both of them.",
       "ref": "Cancer cachexia chapter, glance, patho, subtitle"
      },
      {
       "t": "'She must pull herself together'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She'd only be ashamed all the more."
      },
      {
       "t": "'If she eats 3,000 calories, she'll gain it back'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "In cachexia food alone doesn't build muscle."
      },
      {
       "t": "'That's part of it, nothing can be done'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At least four things can be done today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Release the brakes",
     "multi": true,
     "q": "What do you treat today? Select all that apply.",
     "sec": "manage",
     "teach": "BRAKES: CONSTIPATION (morphine always WITH a laxative): bisacodyl 10 mg today + enema (on chemotherapy FIRST check white cells and platelets). THRUSH: fluconazole. GREASY stool: PANCREAS ENZYMES 40,000–50,000 units with each meal, 25,000 with snacks. FULL/NAUSEA: metoclopramide 5 mg × 3, 30 min before meals, 5 days at most (under 60 kg; not if blocked). PAIN: background + rescue. SAD: talk, treat. SUGAR < 180. Doses STANDARD.",
     "options": [
      {
       "t": "Pancreas enzymes with every meal",
       "ok": true,
       "why": "Otherwise she eats, and it all runs through her.",
       "ref": "Cancer cachexia chapter, scenarios (pancreatic cancer: enzyme replacement); dose STANDARD"
      },
      {
       "t": "An enema now if her blood count allows it, and a laxative every day as long as morphine is running",
       "ok": true,
       "why": "A full bowel takes away all appetite.",
       "ref": "Cancer cachexia chapter, manage, pearls (untreated constipation)"
      },
      {
       "t": "Fluconazole for the mouth, metoclopramide before meals",
       "ok": true,
       "why": "Pain when swallowing and feeling full: two brakes less.",
       "ref": "Cancer cachexia chapter, manage, scenarios (early satiety: metoclopramide); thrush STANDARD"
      },
      {
       "t": "Stop morphine, so that she's more awake",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Pain takes appetite faster than morphine does."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The appetite tablet",
     "q": "A week later: stool, mouth and nausea better, but still no hunger. The naming day is in two weeks. What can you offer?",
     "sec": "drugs",
     "teach": "DEXAMETHASONE 4 mg in the MORNING for 1–3 WEEKS: more appetite and spirit, NO muscle; then stop. Costs: sugar, thrush, sleep, thigh muscles. OLANZAPINE 2.5–5 mg at night: appetite, nausea, sleep; NOT together with metoclopramide. MEGESTROL: CLOTS, and she's at high risk with pancreatic cancer. VITAMIN drips: no effect.",
     "options": [
      {
       "t": "Dexamethasone 4 mg in the morning for two weeks with sugar checks, or olanzapine 2.5 mg at night",
       "ok": true,
       "why": "A short time with a goal: that day.",
       "ref": "Cancer cachexia chapter, manage, drugs, qbank; doses STANDARD"
      },
      {
       "t": "Dexamethasone 4 mg for the next six months",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It eats exactly the muscles she still has."
      },
      {
       "t": "Megestrol in a high dose",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "With pancreatic cancer the clot risk is already high."
      },
      {
       "t": "Dexamethasone 40 mg daily",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much: sugar, confusion, infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drip",
     "q": "The son again: 'Give her food through the vein, or I'll take her to the city.' She's awake and can swallow. What do you say?",
     "sec": "scenarios",
     "teach": "FOOD BY VEIN or tube in advanced cancer: NOT routinely: no longer life, but INFECTION, clots, water in lungs and legs, tied to hospital. CONSIDER: bowel doesn't work, but months of good life ahead (e.g. before surgery). LAST DAYS: no hunger, dry mouth: moisten lips. FIRST ask the son what he fears.",
     "options": [
      {
       "t": "'You're afraid she'll starve. The drip wouldn't give her strength, but fever and swollen legs. Let me show you what helps her'",
       "ok": true,
       "why": "First his fear, then the facts, then a task.",
       "ref": "Cancer cachexia chapter, glance, manage (no routine PN), scenarios (drip request)"
      },
      {
       "t": "'All right, so that you're satisfied'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She'd pay for it with fever and hospital days."
      },
      {
       "t": "'It's too expensive'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Not the reason, and he'd never forgive himself."
      },
      {
       "t": "'I decide that, not you'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He'll take her away, and she loses her care."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A new task",
     "q": "'So what can I do?' asks the son. What do you answer?",
     "sec": "followup",
     "teach": "EATING WITHOUT A FIGHT: small portions on small plates, six times, when SHE likes, cold or lukewarm if smells bother her; BUTTER, cheese, egg, cream, nuts in it; what she loves, no diet. DON'T count, don't press, don't weigh daily. MOVE: walk a little every day. HE: massage hands, sit with her, tell stories. LAST weeks: taste, not amount.",
     "options": [
      {
       "t": "'Small bowls of what she loves, with extra butter and cheese. Don't press her. Walk to the window with her. And sit down with her'",
       "ok": true,
       "why": "He gets a task that brings them closer.",
       "ref": "Cancer cachexia chapter, bt note (local energy-dense foods), manage, qbank"
      },
      {
       "t": "'Three full meals, and stay with her until the plate is empty'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That turns each meal into a battle."
      },
      {
       "t": "'No sugar and no fat, that feeds the cancer'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She needs both. That's a widespread myth."
      },
      {
       "t": "'Complete bed rest, to save calories'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Muscles that don't move vanish faster."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Off the battlefield.</b></li><li>Over 5% loss in six months with inflammation: cachexia. It isn't a lack of will.</li><li>Release the brakes: stool, mouth, nausea, pain, pancreas enzymes, sadness.</li><li>Dexamethasone only for one to three weeks, with a goal. No routine feeding by drip.</li><li>Small bowls of what she loves, no pressing, and time together.</li></ul>"
  });

  add({
   "id": "the-shoulder-that-woke-the-house-47f",
   "chapter": "calcific-tendinopathy",
   "chapterTitle": "Calcific tendinopathy (calcific tendinitis of the shoulder)",
   "title": "The shoulder that woke the house",
   "teaser": "At two in the morning she screamed. No fall, no knock. She holds her arm to her body and won't let anyone near it. The family has already called for the priest. Is it the joint? The heart? A germ?",
   "specialty": "Joints and tendons",
   "hue": 26,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Chalk, Not Pus",
   "diagnosis": "Calcium deposit dissolving in the shoulder tendon (acute calcific tendinopathy)",
   "patient": "Woman, 47 years, 61 kg",
   "setting": "Emergency room, district hospital Punakha",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "98",
    "BP": "144/86",
    "SpO2": "97%",
    "RR": "18"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "It looks like a joint full of pus and is usually the opposite: the body is clearing away chalk, and that hurts terribly. But one must have looked, because pus destroys a joint in days."
   },
   "objectives": [
    {
     "t": "Exclude pus, heart and fracture first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the chalk, and know what the pain means",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat in steps, and don't treat harmless chalk",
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
   "intro": "<p><b>Right shoulder, sudden, worst pain of her life, since last night.</b> <b>Can't lift the arm at all.</b> Mild ache on lifting for a year. Weaves all day. Diabetes on tablets.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Sudden or slow, night; earlier ache on lifting; injury; FEVER, chills, wound, injection into the shoulder; other joints, gout; chest pain, breathless, sweat, jaw (HEART); tingling, neck pain; upper belly (gallbladder, burst stomach: pain into the shoulder); sugar, defences; stomach, kidneys (painkillers)",
       "a": "<b>No chills, no wound, no injection; no chest pain; no tingling; sugar 'so-so'; no ulcer; ache for a year above shoulder height.</b>",
       "k": "key",
       "min": 1,
       "why": "A year's ache, then one violent night: a typical course.",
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
       "t": "Skin: red, hot, swollen?; most painful point; move the arm YOURSELF, gently, elbow at the side, turn outwards a little: does the JOINT itself allow it?; power, feeling on the outer arm; neck; heart, lungs, belly; temperature again",
       "a": "<b>Not red, slightly warm; very tender at the front below the shoulder roof; small turning with the arm at her side is possible; feeling normal; neck free.</b>",
       "k": "key",
       "min": 1,
       "why": "In a joint full of pus not even the smallest turn is possible.",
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
       "tat": 10,
       "a": "<b>Sinus rhythm 98, no ischaemia.</b>",
       "k": "key",
       "why": "47, diabetic, sudden pain in shoulder and arm: always first.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the shoulder, arm turned in and out",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fluffy cloud of chalk 14 mm above the head of the upper arm, edge blurred; no fracture.</b>",
       "k": "key",
       "why": "Blurred and cloudy means: it's dissolving right now. That's why it hurts.",
       "sec": "invest"
      },
      {
       "t": "CRP, white cells",
       "tier": 1,
       "tat": 30,
       "a": "<b>CRP 22; 10,200.</b>",
       "k": "key",
       "why": "A little raised fits. Over 100 with fever would not.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the shoulder",
       "tier": 2,
       "tat": 20,
       "a": "<b>Soft chalk in the upper tendon, bursa thick; NO fluid in the joint; tendon whole.</b>",
       "k": "key",
       "why": "It shows pus, tears and chalk in one go.",
       "sec": "invest"
      },
      {
       "t": "Joint needle for cells and culture",
       "tier": 2,
       "tat": 60,
       "a": "<b>Not needed: no fluid, small turning free, no fever.</b>",
       "k": "key",
       "why": "With fever, redness or a joint full of fluid: at once, before any steroid.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First of all",
     "q": "Sudden terrible shoulder pain, diabetic, 37.4 °C. What must be excluded before anything else?",
     "sec": "ddx",
     "teach": "SHOULDER PAIN, THREE that can't wait: PUS in the joint (fever, not the smallest turn possible, diabetes): NEEDLE. HEART: ECG. BELLY: burst stomach, spleen, ectopic: pain into the shoulder with a FREELY moving arm. Then: fracture, dislocation, gout, shingles (blisters follow).",
     "options": [
      {
       "t": "Pus in the joint and the heart: feel, turn gently, ECG, ultrasound",
       "ok": true,
       "why": "Ten minutes, then you may think of harmless things.",
       "ref": "Calcific tendinopathy chapter, ddx, pearls (missing septic joint), scenarios"
      },
      {
       "t": "Nothing: at 47 it's always the tendon",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Always is a dangerous word in a diabetic."
      },
      {
       "t": "Steroid injection at once, she's screaming",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "If there's pus in it, it spreads."
      },
      {
       "t": "MRI next month",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "She needs an answer tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cloud",
     "q": "Fluffy chalk with a blurred edge, joint without fluid, tendon whole. What do you tell her?",
     "sec": "patho",
     "teach": "CHALK in the tendon (usually the upper one, SUPRASPINATUS): FORMING: hard, sharp edge, ache for months. DISSOLVING: soft, fluffy, WORST PAIN for 1–2 weeks, then the chalk is often GONE. Not from too much milk or calcium. NO stop to calcium in food.",
     "options": [
      {
       "t": "'Your body is just clearing away a chalk deposit. That hurts terribly, but it's the beginning of the end'",
       "ok": true,
       "why": "That sentence takes away half the fear.",
       "ref": "Calcific tendinopathy chapter, subtitle (resorptive phase), patho, presentation"
      },
      {
       "t": "'The tendon is torn, you need surgery'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's whole, as the ultrasound shows."
      },
      {
       "t": "'You eat too much calcium: no more milk and cheese'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It has nothing to do with it. She needs calcium for her bones."
      },
      {
       "t": "'It's cancer in the bone'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The chalk lies in the tendon, the bone is healthy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "Kidneys and stomach are healthy, 61 kg. How do you treat the first days?",
     "sec": "drugs",
     "teach": "NAPROXEN 500 mg twice daily or IBUPROFEN 400 mg 3 times daily with food, 1–2 weeks, + paracetamol 1 g up to 4 times. NIGHTS: a few days of something stronger if needed. ICE 15 min, sling at most 2–3 DAYS, then gentle pendulum swings: else FROZEN SHOULDER (diabetes!). STILL unbearable: steroid UNDER the shoulder roof; sugar rises for some days. STANDARD.",
     "options": [
      {
       "t": "Ibuprofen 400 mg three times daily with food, paracetamol, ice, sling for two days at most, then swing the arm gently",
       "ok": true,
       "why": "If that isn't enough, one injection under the shoulder roof.",
       "ref": "Calcific tendinopathy chapter, glance, manage, complications (frozen shoulder); doses STANDARD"
      },
      {
       "t": "Plaster and no movement for six weeks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In a diabetic the shoulder then freezes for a year."
      },
      {
       "t": "Ibuprofen and diclofenac together, double the effect",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Double the bleeding, not the effect."
      },
      {
       "t": "Flucloxacillin for two weeks",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Chalk isn't a germ, so an antibiotic has nothing to kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six months later",
     "q": "Another patient: six months of pain, exercises done, one injection, still a hard 16 mm deposit. What next?",
     "sec": "conflicts",
     "teach": "STEPS: 1 exercises + painkillers 3–6 months. 2 injection under the roof. 3 RINSE the chalk out through a needle under ultrasound (BARBOTAGE): best studied, or SHOCK WAVES. 4 keyhole surgery only if all fails. The evidence is modest: tell her honestly. DON'T inject steroid again and again: weakens tendons.",
     "options": [
      {
       "t": "Rinse out the chalk with a needle under ultrasound, or shock waves if available",
       "ok": true,
       "why": "Best results with few side effects.",
       "ref": "Calcific tendinopathy chapter, glance, subtitle (barbotage), scenarios, qbank"
      },
      {
       "t": "Open operation as the next step",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "First the needle. The knife comes last."
      },
      {
       "t": "A steroid injection every month",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "From three or four on, the tendon suffers."
      },
      {
       "t": "Never lift the arm above the shoulder again",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then muscle and mobility disappear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which chalk?",
     "multi": true,
     "q": "Three X-rays are on the table. Which statements are right? Select all that apply.",
     "sec": "pearls",
     "teach": "CHALK WITHOUT PAIN (3–20% of all shoulders): LEAVE it. FEVER + stiff joint + chalk: chalk doesn't protect against PUS: needle. NECK: sudden pain, stiff, swallowing hurts, chalk in front of the 1st–2nd vertebra = same illness in the long neck muscle: ibuprofen, NO abscess operation. HIP and hand: also possible.",
     "options": [
      {
       "t": "Chalk found by chance on a chest X-ray, no pain: do nothing",
       "ok": true,
       "why": "You treat people, not pictures.",
       "ref": "Calcific tendinopathy chapter, overview, pearls (incidental calcification)"
      },
      {
       "t": "Chalk, but 39 °C and not the smallest movement: needle into the joint at once",
       "ok": true,
       "why": "Someone can have chalk AND pus.",
       "ref": "Calcific tendinopathy chapter, scenarios (hot, febrile shoulder)"
      },
      {
       "t": "Sudden stiff neck, swallowing hurts, chalk in front of the upper vertebrae: the same illness in the neck",
       "ok": true,
       "why": "It imitates an abscess, and ibuprofen heals it.",
       "ref": "Calcific tendinopathy chapter, populations (longus colli), scenarios"
      },
      {
       "t": "Every deposit over 10 mm must be operated on",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Size alone isn't a reason."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Chalk, not pus. But look first.</b></li><li>Worst shoulder pain overnight: exclude pus and the heart, then X-ray and ultrasound.</li><li>A fluffy cloud is dissolving. It hurts most, and then it's usually over.</li><li>Ibuprofen with paracetamol, ice, sling for two days at most, then move.</li><li>Chalk without pain is left alone. In long courses rinse it out by needle.</li></ul>"
  });

  add({
   "id": "the-curtain-in-one-eye-58m",
   "chapter": "uveal-melanoma",
   "chapterTitle": "Uveal melanoma",
   "title": "The curtain in one eye",
   "teaser": "'I need new glasses,' he says. For three months a grey curtain has hung in his left eye, at the lower edge, and now and then it flashes. The optician has already sold him two pairs. Nobody has yet widened the pupil.",
   "specialty": "Eyes",
   "hue": 172,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Behind the Pupil",
   "diagnosis": "Melanoma of the choroid of the left eye",
   "patient": "Man, 58 years, 67 kg",
   "setting": "Eye clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "74",
    "BP": "128/80",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Rare here, and exactly for that reason it's taken for a cataract or a loose retina. The eye can often be kept. Whether he lives is decided in the liver, sometimes only years later."
   },
   "objectives": [
    {
     "t": "Widen the pupil in every new field loss",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell a harmless spot from a tumour",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the eye and watch the liver for years",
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
   "intro": "<p><b>Grey shadow at the lower edge of the left eye for three months, sometimes flashes.</b> <b>Two new pairs of glasses without success.</b> No pain, no redness. Right eye fine.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Shadow: since when, where, growing?; flashes, floaters; pain, red eye; injury, operation; short-sighted; earlier CANCER (lung, breast: spreads into the eye too); weight, cough; blood pressure, sugar; family: eye tumour, kidney cancer, mesothelioma (BAP1); earlier eye photo?",
       "a": "<b>Shadow slowly growing; short flashes at the edge; no injury; no cancer known, weight steady; never smoked; eye photo from a camp four years ago exists: 'small dark spot'.</b>",
       "k": "key",
       "min": 1,
       "why": "The old photo is gold. It shows growth.",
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
       "t": "Vision each eye; pupils (swinging lamp); fields with your fingers; pressure; iris: colour change, dark vessel on the white; pupils WIDENED: colour, position, size, height, ORANGE pigment, fluid, mushroom shape; the OTHER eye too; liver, nodes, skin",
       "a": "<b>Left 6/18, right 6/6; upper outer dark brown dome with orange spots on it, retina lifted off below; one thick vessel on the white of the eye; liver not felt.</b>",
       "k": "key",
       "min": 1,
       "why": "Orange pigment and fluid: a harmless spot hardly ever has that.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the eye",
       "tier": 2,
       "tat": 20,
       "a": "<b>Dome 6.1 mm high, 11 mm wide, dark inside; retina lifted.</b>",
       "k": "key",
       "why": "Over 2 mm high with fluid: highly suspicious. It works with a clouded lens too.",
       "sec": "invest"
      },
      {
       "t": "Photo and comparison with the old one",
       "tier": 1,
       "tat": 10,
       "a": "<b>Four years ago flat, 4 mm wide. Now 11 mm.</b>",
       "k": "key",
       "why": "Growth is the strongest argument.",
       "sec": "invest"
      },
      {
       "t": "OCT and dye photo of the vessels",
       "tier": 3,
       "tat": 60,
       "a": "<b>Fluid under the retina, double vessel pattern in the tumour.</b>",
       "k": "key",
       "why": "It supports the diagnosis. The eye itself makes it.",
       "sec": "invest"
      },
      {
       "t": "Liver values and MRI (or ultrasound) of the liver",
       "tier": 2,
       "tat": 1440,
       "a": "<b>No spots.</b>",
       "k": "key",
       "why": "90% of spread goes to the liver. This is the starting picture.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest and belly",
       "tier": 2,
       "tat": 120,
       "a": "<b>No other tumour.</b>",
       "k": "key",
       "why": "Because the commonest eye tumour of all is spread from elsewhere.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The glasses",
     "q": "One-sided shadow for three months, flashes, new glasses don't help. What do you do today?",
     "sec": "presentation",
     "teach": "SHADOW, FLASHES or FLOATERS in ONE eye: WIDEN THE PUPIL TODAY. Think of: RETINA coming off (hours count if the centre still sees), bleeding, TUMOUR. CATARACT: misty, slowly, no shadow with an edge. GLASSES never help a field loss. Lens cloudy? ULTRASOUND before a cataract operation.",
     "options": [
      {
       "t": "Widen both pupils and look at the whole back of the eye, today",
       "ok": true,
       "why": "A shadow with an edge always has a cause at the back.",
       "ref": "Uveal melanoma chapter, presentation, invest, subtitle"
      },
      {
       "t": "A third pair of glasses",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It doesn't see round the curtain either."
      },
      {
       "t": "Cataract operation",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Without a look behind the lens it would be a grave mistake."
      },
      {
       "t": "Eye drops and check in six months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Every month brings more height and more danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Spot or tumour?",
     "q": "Dark dome, 6.1 mm, orange spots, fluid, grown in four years. What is it?",
     "sec": "ddx",
     "teach": "HARMLESS SPOT (naevus, common): flat < 2 mm, < 5 mm wide, no fluid, stays. SUSPICIOUS: THICK > 2 mm, FLUID, SYMPTOMS, ORANGE pigment, near the optic nerve, GROWTH. SPREAD from lung/breast: yellowish, flat, often several. BLEEDING, haemangioma: ultrasound tells. Rare in Bhutan, but it exists.",
     "options": [
      {
       "t": "A melanoma of the choroid: thick, orange pigment, fluid, symptoms and growth",
       "ok": true,
       "why": "All five warning signs together.",
       "ref": "Uveal melanoma chapter, bt note, pearls (every lesion a naevus), ddx"
      },
      {
       "t": "A harmless spot: photo in a year",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A harmless spot stays flat. This one has grown for years."
      },
      {
       "t": "A detached retina: laser",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The retina is lifted off BY the tumour. Laser alone misses the cause."
      },
      {
       "t": "A tapeworm in the eye",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would be a clear bubble that moves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The eye",
     "q": "6.1 mm high, 11 mm wide, still sees. He asks, 'Must the eye come out?' What do you say?",
     "sec": "manage",
     "teach": "SMALL–MEDIUM: RADIATION PLATE sewn on for some days (BRACHYTHERAPY) or proton beam. LARGE, blind or painful: REMOVE the eye. BIG STUDY (COMS): with medium tumours survival is the SAME. So decide by eye and wish. NO needle through the eye without a specialist. Abroad: refer within 2–4 weeks. LATER: radiation damage, cataract, pressure.",
     "options": [
      {
       "t": "'No, probably not. A radiation plate can stop it, and you live just as long as with removal. Vision can suffer later'",
       "ok": true,
       "why": "That is honest about survival and about his sight.",
       "ref": "Uveal melanoma chapter, glance, subtitle (COMS), manage, complications"
      },
      {
       "t": "'Yes, today, otherwise you'll die'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For this size it brings no longer life."
      },
      {
       "t": "'We take a piece first through the white of the eye here'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A needle in inexperienced hands can carry cells outside."
      },
      {
       "t": "'Chemotherapy will melt it'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It hardly works on this one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The liver",
     "q": "The plate was successful, the tumour is shrinking. 'So I'm healthy?' he asks. What do you say?",
     "sec": "followup",
     "teach": "HALF get spread, even YEARS later, 90% in the LIVER, long without symptoms. So: liver by ULTRASOUND or MRI every 6 MONTHS for at least 10 YEARS (risk by genes: monosomy 3, BAP1). EYE every 6 months. FAMILY with eye, kidney, skin tumours or mesothelioma: genes. EARLY spots can be cut out or treated.",
     "options": [
      {
       "t": "'The eye is under control. The liver we'll look at every six months for ten years, because that's where it can turn up'",
       "ok": true,
       "why": "It's hard to hear, but it can save his life.",
       "ref": "Uveal melanoma chapter, pearls (no liver surveillance), followup, subtitle"
      },
      {
       "t": "'Yes, all over'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Half of them later have spots in the liver."
      },
      {
       "t": "'Come if you turn yellow'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Then the liver is already full."
      },
      {
       "t": "'Preventive chemotherapy for a year'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "None has been shown to protect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three years later",
     "multi": true,
     "q": "MRI: three spots in the liver. He feels well. What belongs to the next steps? Select all that apply.",
     "sec": "scenarios",
     "teach": "PROVE it: sample from the liver (now it's useful). HLA-A*02:01 blood test: if positive, TEBENTAFUSP is the first drug that prolongs life (weekly drip, first doses in hospital: fever, low pressure). FEW spots: cut out, heat or treat through the liver artery. PALLIATIVE team from now on. Tumour board abroad.",
     "options": [
      {
       "t": "A sample from one of the spots",
       "ok": true,
       "why": "Three years later it could also be something else.",
       "ref": "Uveal melanoma chapter, scenarios (liver lesions after plaque: biopsy)"
      },
      {
       "t": "The blood test HLA-A*02:01",
       "ok": true,
       "why": "It decides whether tebentafusp can help him.",
       "ref": "Uveal melanoma chapter, pearls (ignoring HLA typing), qbank"
      },
      {
       "t": "Discuss with a specialised team whether the three spots can be removed or treated directly",
       "ok": true,
       "why": "With few spots that's worth it.",
       "ref": "Uveal melanoma chapter, manage (liver-directed therapy)"
      },
      {
       "t": "Now remove the eye after all",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The eye is under control. That no longer changes anything."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Behind the pupil.</b></li><li>Shadow or flashes in one eye: widen the pupil today, no new glasses.</li><li>Thick over 2 mm, orange pigment, fluid, symptoms, growth: melanoma until disproved.</li><li>Radiation plate and removal give the same survival at medium size.</li><li>The liver every six months for at least ten years. If there are spots: sample and HLA test.</li></ul>"
  });
})();
