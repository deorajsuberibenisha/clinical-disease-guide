/* Clinical Quest cases, set 551 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the test that names it.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "cut-open-four-times-33f",
   "chapter": "idiopathic-granulomatous-mastitis",
   "chapterTitle": "Idiopathic granulomatous mastitis (IGM)",
   "title": "Cut open four times",
   "teaser": "Four times since spring it's been lanced, four times it's come back, each time beside the last scar. Two years after breastfeeding, no fever, pus without a germ. 'It must be cut out completely,' says the fifth surgeon. Nobody's yet sent a piece of the WALL to be looked at.",
   "specialty": "Surgery / Breast clinic",
   "hue": 332,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Send the Wall",
   "diagnosis": "Idiopathic granulomatous mastitis",
   "patient": "Woman, 33 years, 58 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "82",
    "BP": "116/72"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This picture has three faces: a harmless inflammation, tuberculosis, and cancer. The drug for the first makes the second explode, and the knife that's meant to help leaves wounds that don't close for a year."
   },
   "objectives": [
    {
     "t": "Demand tissue, not another incision",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude cancer and TB before any steroid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Be patient with the knife, not with the diagnosis",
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
   "intro": "<p><b>Hard, painful lump in the left breast for seven months.</b> <b>Four abscesses lanced</b>, two openings weep. <b>Five courses of antibiotics.</b> She's <b>two years past breastfeeding</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, quickly?; last breastfeeding; how often lanced, cultures; fever, sweats, weight, COUGH, TB contact; nipple: drawn in, discharge; family breast/ovary; pregnant?; tablets: antipsychotic, pill; headache, milk (prolactin); joints, painful red lumps on the shins; smoking; diabetes",
       "a": "<b>Seven months; last fed two years ago; three cultures 'no growth'; no cough, weight steady; for four weeks sore red lumps on both shins; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "The shins belong to it: erythema nodosum, the inflammation speaking elsewhere.",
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
       "t": "Both breasts: size, borders, skin (orange peel?), openings, nipple; armpits, collarbone; the other breast; shins, joints; lungs, neck nodes; mood",
       "a": "<b>6 cm hard lump away from the nipple, two weeping openings; small tender node; shins: five red lumps; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Orange peel, a fixed lump and a stony node would say: cancer.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of breast and armpit",
       "tier": 1,
       "tat": 20,
       "a": "<b>Irregular, finger-like dark areas, small pocket of pus.</b>",
       "k": "key",
       "why": "Shows where the needle has to go. Can't tell it from cancer.",
       "sec": "invest"
      },
      {
       "t": "CORE needle from the solid wall: histology",
       "tier": 1,
       "tat": 20,
       "a": "<b>Granulomas around the lobules, no caseation, no cancer cells.</b>",
       "k": "key",
       "why": "The answer to seven months, through a hole of two millimetres.",
       "sec": "invest"
      },
      {
       "t": "Tissue also for Xpert, acid-fast stain, TB culture, long bacterial culture (Corynebacterium)",
       "tier": 1,
       "tat": 20,
       "a": "<b>All negative; TB culture still running.</b>",
       "k": "key",
       "why": "One piece into formalin, one into SALINE: in formalin nothing grows.",
       "sec": "invest"
      },
      {
       "t": "Prolactin, sugar, chest X-ray, HIV",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal; 92; clear; negative.</b>",
       "k": "key",
       "why": "Prolactin high or tablets that raise it: treat those along with it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fifth cut",
     "q": "'We'll lance it again and then antibiotics.' What do you say?",
     "sec": "scenarios",
     "teach": "ABSCESS in a non-breastfeeding breast that returns ≥ 2 ×: BIOPSY of the wall: cancer? TB? IGM? Duct disease (smoker, near the nipple)? Pus pocket: draw off by needle, no big cut. No antibiotic without a germ.",
     "options": [
      {
       "t": "'First a core needle from the hard edge. We don't know yet what we've been cutting for seven months'",
       "ok": true,
       "why": "She says: 'You're the first to want to know.'",
       "ref": "Granulomatous mastitis chapter, glance, scenarios (recurrent abscess: biopsy) and pearls"
      },
      {
       "t": "Yes, and this time cut deeper",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A deeper hole of the unknown."
      },
      {
       "t": "Another antibiotic for six weeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Three cultures found nothing for it to kill."
      },
      {
       "t": "Remove the breast",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Without a diagnosis one takes nobody's breast."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two that mustn't be missed",
     "q": "Granulomas in the sample. Which two questions must be answered before any steroid?",
     "sec": "pearls",
     "teach": "CANCER: histology + picture + feeling must match; else repeat. TB: Xpert + stain + culture, chest X-ray, contact; TB areas: small sample negative doesn't exclude: watch closely, culture 6–8 weeks. Others: Corynebacterium, sarcoid, fungus, foreign body. Steroid + TB = spread.",
     "options": [
      {
       "t": "Is it cancer, and is it tuberculosis? Tissue has to have answered both",
       "ok": true,
       "why": "In our mountains the second question's as big as the first.",
       "ref": "Granulomatous mastitis chapter, glance, ddx, invest and pearls (missing TB, missing cancer)"
      },
      {
       "t": "Is it an allergy, and is she vaccinated?",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Neither changes anything here."
      },
      {
       "t": "Is she eating too much fat?",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A lump of seven months isn't made by butter."
      },
      {
       "t": "None, granuloma always means TB",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Six months of four drugs for nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "No cancer, no TB. Lump 6 cm, painful, openings weep. What do you offer?",
     "sec": "manage",
     "teach": "MILD: wait: many heal by themselves in 6–12+ months. TROUBLED: PREDNISOLONE 0.5 mg/kg ≈ 30 mg, by response down over 2–6 months; relapse on the way down: + METHOTREXATE 10–15 mg ONCE A WEEK + folic acid 5 mg (safe contraception!, liver, blood). Ivermectin, sugar, stomach. Corynebacterium: doxycycline 100 mg × 2.",
     "options": [
      {
       "t": "Prednisolone 30 mg in the morning, slowly down over months, watched closely. If it returns on the way down, methotrexate once a week in addition",
       "ok": true,
       "why": "After four weeks it's two centimetres, and her shins are pale.",
       "ref": "Granulomatous mastitis chapter, glance, manage, drugs and scenarios (relapse: methotrexate); doses STANDARD"
      },
      {
       "t": "Remove the whole lump with a wide margin",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Wounds that don't close, and it comes back beside them."
      },
      {
       "t": "Methotrexate 10 mg every day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Weekly! Daily kills the bone marrow."
      },
      {
       "t": "Prednisolone 60 mg for five days",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Too short for something that burns for months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A new pocket",
     "q": "In week six a fluctuating, soft swelling of 3 cm. What do you do?",
     "sec": "glance",
     "teach": "PUS POCKET: needle under ultrasound, draw off, repeat every few days; > 5 cm or thick: small cut. Culture. Antibiotic if hot, fever, germ. Steroid goes on when no bacterial infection; otherwise pause raising. Dressing dry, not packed.",
     "options": [
      {
       "t": "Draw it off with a needle under ultrasound, culture it, and carry on with the plan",
       "ok": true,
       "why": "A small hole for a small pocket.",
       "ref": "Granulomatous mastitis chapter, glance, manage (drain abscesses); needle technique STANDARD"
      },
      {
       "t": "Open the breast wide",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The next opening that weeps for months."
      },
      {
       "t": "Stop everything, it isn't working",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "One pocket isn't a failure."
      },
      {
       "t": "Double the prednisolone without a look",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "If a germ's in it, it'd be delighted."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The long time",
     "multi": true,
     "q": "It'll take a year. What does she need besides tablets? Select all.",
     "sec": "presentation",
     "teach": "HONEST: 6–18 months, returns in ~1 in 5–6, isn't cancer and doesn't become it. Visit monthly, photo, ultrasound 3-monthly; doesn't shrink/changes: NEW biopsy. Breastfeeding later possible. Contraception on methotrexate. Pain, dressing, work. Partner. Fever, cough, weight ↓ on steroid: TB again.",
     "options": [
      {
       "t": "Tell her: 'It isn't cancer and won't become one, but it takes many months'",
       "ok": true,
       "why": "She's been lying awake over one word since spring.",
       "ref": "Granulomatous mastitis chapter, glance; prognosis STANDARD"
      },
      {
       "t": "If it grows or looks different on treatment: another sample",
       "ok": true,
       "why": "A diagnosis may be questioned once more.",
       "ref": "Granulomatous mastitis chapter, pearls (missing cancer); repeat biopsy STANDARD"
      },
      {
       "t": "Fever, cough or loss of weight on prednisolone: look for TB again",
       "ok": true,
       "why": "The culture takes weeks, and steroid wakes what's asleep.",
       "ref": "Granulomatous mastitis chapter, populations and pearls (TB); recheck STANDARD"
      },
      {
       "t": "Never breastfeed again",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She may try, on both sides."
      },
      {
       "t": "A tight bandage day and night",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It presses pus into corners."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Breast abscess that keeps coming back without breastfeeding: core needle from the wall, not another cut.</b></li><li>Before any steroid exclude cancer and TB. One piece in saline, not only in formalin.</li><li>Pockets by needle, no wide excision. Prednisolone slowly down; methotrexate once a WEEK.</li><li>It takes months, and isn't cancer.</li></ul>"
  });

  add({
   "id": "thin-on-three-tablets-44m",
   "chapter": "latent-autoimmune-diabetes-adults",
   "chapterTitle": "Latent autoimmune diabetes in adults (LADA)",
   "title": "Thin on three tablets",
   "teaser": "'Type 2,' it's said for two years. Metformin, then gliclazide, then a third. And he's getting thinner and thinner, BMI 20. 'You're probably eating secretly.' His sister takes thyroid tablets. The pancreas isn't lazy: it's being pulled down, stone by stone. Two tubes of blood would show it.",
   "specialty": "Diabetes / General medicine",
   "hue": 198,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Too Thin for Type 2",
   "diagnosis": "Latent autoimmune diabetes of adults (LADA)",
   "patient": "Man, 44 years, 57 kg, 169 cm",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "114/70",
    "Pulse": "88",
    "Temp": "36.7 °C",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His own insulin's almost used up. The third tablet, of all things, can hide the danger: he may turn acid with a sugar of only 180, and nobody would think of it."
   },
   "objectives": [
    {
     "t": "Doubt the word 'type 2' when somebody's thin",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read antibodies and C-peptide",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Change to insulin without danger",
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
   "intro": "<p><b>Diabetes for two years; HbA1c 7.4, 8.8, now 11.1%</b> <b>on metformin, gliclazide and dapagliflozin.</b> <b>Nine kilos lighter.</b> Drinks and passes water at night.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weight at diagnosis and now; thirst; tablets really taken?; diet; family: type 1, THYROID, coeliac, white patches; his own: thyroid, B12, stool; belly pain, fatty stool, alcohol, pancreatitis; steroid; sick, vomiting, belly ache, breathing deep NOW?; low sugars; cough, TB; work, driving; who can help with injections",
       "a": "<b>Never fat; sister Hashimoto; no alcohol, stool normal; tablets counted: right; since yesterday slightly sick; bus driver.</b>",
       "k": "key",
       "min": 1,
       "why": "'Slightly sick' on dapagliflozin: measure ketones, now.",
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
       "t": "Weight, BMI; dry?; breath smell, deep breathing; thyroid; skin: white patches, brown creases; belly; feet; injection places; nodes, lungs",
       "a": "<b>BMI 20.0; dry tongue; breathes calmly; two white patches on the hand; no neck folds.</b>",
       "k": "key",
       "min": 1,
       "why": "No dark neck folds, BMI 20: insulin RESISTANCE isn't his trouble.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ketones in the blood, blood gas",
       "tier": 1,
       "tat": 5,
       "a": "<b>1.4 mmol/L; pH 7.37, HCO₃ 21.</b>",
       "k": "key",
       "why": "0.6–1.5: be careful. Over 3 with acid: ketoacidosis, whatever the sugar.",
       "sec": "invest"
      },
      {
       "t": "GAD antibodies",
       "tier": 1,
       "tat": 20,
       "a": "<b>Strongly positive.</b>",
       "k": "key",
       "why": "The defence is attacking the insulin cells. That's the name.",
       "sec": "invest"
      },
      {
       "t": "C-peptide with a sugar at the same time",
       "tier": 1,
       "tat": 20,
       "a": "<b>0.21 nmol/L with sugar 262.</b>",
       "k": "key",
       "why": "Under 0.3: hardly any insulin of his own. Low although sugar's high: the pancreas has no more.",
       "sec": "invest"
      },
      {
       "t": "TSH, coeliac test, B12, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>7.9 (raised); negative; normal; 0.8.</b>",
       "k": "key",
       "why": "Autoimmune diseases come in pairs.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, Xpert if coughing",
       "tier": 2,
       "tat": 15,
       "a": "<b>Clear.</b>",
       "k": "key",
       "why": "Thin + sugar: one always thinks of TB as well.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The word 'type 2'",
     "q": "What makes you doubt 'type 2'?",
     "sec": "glance",
     "teach": "ADULT > 30, 'type 2', but: BMI < 25, losing weight, tablets fail within 1–5 years, autoimmune in self/family, no signs of resistance: GAD + C-PEPTIDE. ~1 in 10 'type 2' in some studies. Others: pancreas ill (stool, pain, alcohol), MODY (3 generations), TB, cancer.",
     "options": [
      {
       "t": "He's thin, getting thinner, three tablets have failed in two years, and his sister has a thyroid disease",
       "ok": true,
       "why": "Four signposts, all pointing the same way.",
       "ref": "LADA chapter, glance, presentation, ddx, scenarios; frequency STANDARD"
      },
      {
       "t": "His age: over 40 it's always type 2",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Just at that age it's overlooked."
      },
      {
       "t": "He's eating in secret",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then he'd be getting fatter, not thinner."
      },
      {
       "t": "That he passes water at night",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Every badly controlled diabetes does that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Slightly sick'",
     "q": "Slightly sick, ketones 1.4, sugar 262, on dapagliflozin. What do you do today?",
     "sec": "scenarios",
     "teach": "STOP dapagliflozin TODAY (and not again). SGLT2 inhibitor + little insulin = KETOACIDOSIS with near-normal sugar (< 200). Drink, insulin TODAY, ketones again in 2–4 h. ≥ 3 or pH < 7.3/vomiting: ketoacidosis protocol, ward. Also before operations, fasting.",
     "options": [
      {
       "t": "Stop dapagliflozin at once, begin insulin today, drink, and measure ketones again in a few hours",
       "ok": true,
       "why": "By evening 0.5. He was two days away from intensive care.",
       "ref": "LADA chapter, drugs (SGLT2 caution), scenarios (euglycaemic ketoacidosis); thresholds STANDARD"
      },
      {
       "t": "Paracetamol, and carry on",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Tomorrow he'd be vomiting, the day after he'd be asleep."
      },
      {
       "t": "Double dapagliflozin, sugar's still 262",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It takes sugar out, and leaves the acid in."
      },
      {
       "t": "Sugar isn't that high, so there's no danger",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That's just the trap with this tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Insulin",
     "q": "GAD positive, C-peptide 0.21. 57 kg. How do you begin?",
     "sec": "manage",
     "teach": "C-PEPTIDE < 0.3: full insulin (basal + meals) like type 1. 0.3–0.7: basal + metformin/DPP-4, check every 6 months. > 0.7: as type 2, but no sulfonylurea. START 0.3–0.4 units/kg = ~20/day: 10 basal in the evening + 3–4 before each meal; raise by diary. STOP gliclazide. Metformin optional.",
     "options": [
      {
       "t": "About 20 units a day: 10 of long-acting, and 3 to 4 before each main meal. Stop gliclazide",
       "ok": true,
       "why": "In a week he's sleeping through, in a month he's four kilos heavier.",
       "ref": "LADA chapter, glance (C-peptide guided), manage, scenarios (basal-bolus); starting dose STANDARD"
      },
      {
       "t": "A fourth tablet",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "A tired donkey isn't helped by a fourth whip."
      },
      {
       "t": "60 units a day, HbA1c is 11.1",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "At his weight and sensitivity: unconscious by noon."
      },
      {
       "t": "Raise gliclazide to the maximum",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It squeezes the last cells empty."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'So was I treated wrongly?'",
     "q": "He asks: 'Is it my fault? Did you treat me wrongly?' What do you answer?",
     "sec": "presentation",
     "teach": "HONEST: looked like type 2 at the start; insulin wasn't needed yet; when he got thinner one could've tested earlier. Not his fault, not from sugar. Insulin isn't punishment. Learn: injecting, LOW sugar < 70: 15 g sugar, 15 min; glucagon; never without BASAL, also when ill.",
     "options": [
      {
       "t": "'It isn't your fault, and not from eating sugar. In the beginning it looked like the common kind. When you lost weight we ought to have tested earlier. Now we know'",
       "ok": true,
       "why": "He holds out his hand. 'Show me how the pen works.'",
       "ref": "LADA chapter, glance; disclosure and wording STANDARD"
      },
      {
       "t": "'You should have kept to your diet'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He did. That's why he's so thin."
      },
      {
       "t": "'It doesn't matter what it's called'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The name decided between tablet and insulin."
      },
      {
       "t": "Say nothing about it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He'd find out, and believe nothing any more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The driver",
     "multi": true,
     "q": "What belongs to his plan? Select all.",
     "sec": "invest",
     "teach": "DRIVING: measure before and every 2 h, > 90 mg/dL, sugar in the cab, not on days with lows; bus licence rules: employer/authority. THYROID: TSH 7.9: repeat with FT4 in 6–12 weeks. SICK DAYS: never stop basal, ketones, drink, ring. EYES, kidneys, feet yearly. Family: normal type-2-like risk, tell symptoms. C-peptide no more needed once < 0.3. Sister: sugar.",
     "options": [
      {
       "t": "Measure before each journey and every two hours, with sugar within reach in the cab",
       "ok": true,
       "why": "Forty passengers depend on one number.",
       "ref": "LADA chapter, populations (avoid hypoglycaemia); driving rule STANDARD"
      },
      {
       "t": "When ill never leave out the long-acting insulin, and measure ketones",
       "ok": true,
       "why": "Not eating isn't a reason. Being ill needs more of it.",
       "ref": "LADA chapter, scenarios, pearls (ketoacidosis); sick-day rule STANDARD"
      },
      {
       "t": "Check the thyroid again in a few weeks, and once a year",
       "ok": true,
       "why": "The next stone in the same wall.",
       "ref": "LADA chapter, invest, pearls (autoimmune screen); interval STANDARD"
      },
      {
       "t": "Insulin only when the sugar's over 300",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He needs it every day, like bread."
      },
      {
       "t": "Give up his job at once",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "First insulin, then see. Many go on driving safely."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'Type 2', but thin, losing weight, tablets failing: GAD antibodies and C-peptide.</b></li><li>C-peptide under 0.3: insulin like type 1. No more sulfonylureas.</li><li>Feels sick on a 'flozin': measure ketones, even with a sugar under 200.</li><li>Look for thyroid and coeliac disease. Never leave out basal insulin.</li></ul>"
  });

  add({
   "id": "the-pneumonia-that-moves-house-57f",
   "chapter": "organising-pneumonia",
   "chapterTitle": "Organising pneumonia (cryptogenic and secondary)",
   "title": "The pneumonia that moves house",
   "teaser": "In October it was at the lower left. In November upper right. Now it's back on the left, but at the edge. Three antibiotics, three times 'a bit better'. Lay the three pictures side by side: a pneumonia doesn't move house. What's wandering here has no germs at all.",
   "specialty": "Chest medicine",
   "hue": 148,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lay Them Side by Side",
   "diagnosis": "Organising pneumonia after radiotherapy for breast cancer",
   "patient": "Woman, 57 years, 60 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "RR": "22",
    "SpO2": "92%",
    "Pulse": "94",
    "BP": "122/76"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The fourth antibiotic costs her another month. But whoever quickly gives steroid and is mistaken about TB does something worse. Between the two lies a small tube with 100 mL of salt water."
   },
   "objectives": [
    {
     "t": "Compare pictures, not just look at the last one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude TB, infection and cancer first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give steroid long enough and end it slowly",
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
   "intro": "<p><b>Dry cough, low fever, breathless for ten weeks.</b> <b>Four kilos lighter.</b> <b>Three courses of antibiotics.</b> <b>Radiotherapy of the right breast ended five months ago.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Course: better on which drug, really?; fever, sweats, weight, blood; TB contact, earlier; cancer: which, treatment, WHEN radiated; DRUGS: amiodarone, nitrofurantoin, methotrexate, immunotherapy; joints, dry eyes, muscles, white fingers; swallowing wrong; birds, mouldy hay; smoking; heart",
       "a": "<b>No drug really helped; no TB contact; radiation 25 sessions until July; letrozole only; no joints; no birds.</b>",
       "k": "key",
       "min": 1,
       "why": "Radiation can wake the whole lung weeks to a year later, also outside its field.",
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
       "t": "Breath rate, oxygen walking; crackles where?; clubbing; heart, neck veins, legs; breast, armpits, nodes; skin, joints, muscles; mouth",
       "a": "<b>89% after 100 m; crackles left at the side; no clubbing; neck veins flat; breast without a lump.</b>",
       "k": "key",
       "min": 1,
       "why": "No clubbing: rather against scarring of the lung.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "All X-rays since October side by side",
       "tier": 1,
       "tat": 5,
       "a": "<b>Shadow lower left → upper right → left edge.</b>",
       "k": "key",
       "why": "It wanders. Free of charge, five minutes.",
       "sec": "invest"
      },
      {
       "t": "Fine CT of the chest",
       "tier": 1,
       "tat": 30,
       "a": "<b>Patches at the edges on both sides; one ring with a clear centre (reversed halo); no lump.</b>",
       "k": "key",
       "why": "The ring is typical, not proof: TB can do it as well.",
       "sec": "invest"
      },
      {
       "t": "Sputum Xpert, cultures; CRP, blood count, eosinophils",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative; 68, white cells 11, eosinophils 2%.</b>",
       "k": "key",
       "why": "Eosinophils high: another disease, with a similar tablet.",
       "sec": "invest"
      },
      {
       "t": "Lung wash, and if possible a sample",
       "tier": 1,
       "tat": 40,
       "a": "<b>Lymphocytes 34%, no germ, Xpert negative, no cancer cells; sample: plugs of loose tissue in the air sacs.</b>",
       "k": "key",
       "why": "TB, fungus and cancer excluded from the very spot.",
       "sec": "invest"
      },
      {
       "t": "ANA, rheumatoid factor, CK, muscle antibodies",
       "tier": 2,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Joint and muscle diseases may begin in the lung.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Side by side",
     "q": "Lower left, upper right, left edge, in ten weeks. What does that tell you?",
     "sec": "glance",
     "teach": "WANDERING, at the edges, antibiotic fails: ORGANISING PNEUMONIA (lung repairs itself in the wrong place). Others: eosinophilic, vasculitis, wrong swallowing, TB, slow cancer (stays!). WHY: radiation (weeks–12 months), drugs, joints/muscles, infection before, unknown.",
     "options": [
      {
       "t": "No germ moves house like that. The lung's in the middle of a misdirected repair: organising pneumonia, probably after the radiation",
       "ok": true,
       "why": "The registrar had only ever seen the last picture.",
       "ref": "Organising pneumonia chapter, glance, ddx, populations (after breast radiotherapy) and pearls"
      },
      {
       "t": "Three different pneumonias in a row",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Possible with weak defence. She hasn't got one."
      },
      {
       "t": "Metastases",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They grow. They don't wander."
      },
      {
       "t": "A resistant germ: fourth antibiotic",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It'd be the fourth key for a door without a lock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First exclude",
     "q": "'Then let's give prednisolone tonight.' What do you want beforehand?",
     "sec": "pearls",
     "teach": "BEFORE steroid: Xpert (sputum, better lung wash), culture, fungus, HIV; cancer cells; ideally sample. In Bhutan TB is the first look-alike. Very ill: don't wait for culture: wash + Xpert (hours), then begin. Strongyloides: ivermectin 200 µg/kg = 12 mg.",
     "options": [
      {
       "t": "A lung wash with Xpert and cultures. TB, fungus and cancer have to be out of the way",
       "ok": true,
       "why": "The result's there by afternoon. The tablet can wait that long.",
       "ref": "Organising pneumonia chapter, glance, invest, scenarios and pearls (steroids before TB excluded); ivermectin STANDARD"
      },
      {
       "t": "Nothing, the CT ring's proof",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Tuberculosis can draw such rings too."
      },
      {
       "t": "Four TB drugs and prednisolone together, then something will work",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Then nobody would know what, and the liver pays."
      },
      {
       "t": "An open lung operation in any case",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The wash with a small sample is mostly enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The dose",
     "q": "Everything negative, sample fits. 60 kg. What does she get?",
     "sec": "manage",
     "teach": "PREDNISOLONE 0.5–0.75(–1) mg/kg = 30–45 mg mornings, 2–4 weeks; better in DAYS, picture in weeks. Then down: ~−5–10 mg every 2–4 weeks, 6–12 MONTHS in all. PJP protection: co-trimoxazole 960 mg × 3/week from ≥ 20 mg ≥ 4 weeks. Sugar, bones, stomach, pressure. Not better in 2 weeks: doubt it.",
     "options": [
      {
       "t": "Prednisolone 45 mg in the morning for a few weeks, then slowly down over six to twelve months",
       "ok": true,
       "why": "On day three she's laughing on the stairs.",
       "ref": "Organising pneumonia chapter, glance, manage and pearls (6–12 months); dose per kilo and protection STANDARD"
      },
      {
       "t": "Prednisolone 45 mg for five days as in asthma",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "In week two it'd be back."
      },
      {
       "t": "Prednisolone 5 mg",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "For this fire a cup of water."
      },
      {
       "t": "Methylprednisolone 1,000 mg for everyone",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Only when one's heading for the ventilator."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back again",
     "q": "In month five, on 7.5 mg, she coughs again: new patch, CRP 40. What do you do?",
     "sec": "scenarios",
     "teach": "RELAPSE common (~1 in 3), mostly < 10–15 mg or shortly after: not dangerous. FIRST: infection/TB again (Xpert). Then back to ~20 mg, slower down. ≥ 2–3 relapses: azathioprine/mycophenolate; doubt: cancer? drug? muscles?",
     "options": [
      {
       "t": "First exclude infection, then back to about 20 mg and down more slowly",
       "ok": true,
       "why": "'Again?' 'Yes. It's allowed to, and we know how.'",
       "ref": "Organising pneumonia chapter, scenarios (relapse at low dose), pearls (too-fast taper); dose STANDARD"
      },
      {
       "t": "Back to 60 mg for half a year",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "More than it needs, and her bones know it."
      },
      {
       "t": "Antibiotic number five",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The first four hadn't helped either."
      },
      {
       "t": "Stop prednisolone, it's not working",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It worked very well. It was only a bit too little."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Half a year on a steroid",
     "multi": true,
     "q": "What do you protect her from in the months on prednisolone? Select all.",
     "sec": "drugs",
     "teach": "CARD 'steroid': never stop suddenly; ill/vomiting/operation: double or hydrocortisone. BONES: letrozole + steroid = double danger: vitamin D, calcium, DXA, alendronate 70 mg/week. SUGAR before lunch/dinner. Vaccines. Eyes. Fever: come. Letter to the cancer centre: 'organising pneumonia, no metastasis!'",
     "options": [
      {
       "t": "Protect her bones: letrozole and prednisolone both take from them",
       "ok": true,
       "why": "Vitamin D, calcium, alendronate, and walk.",
       "ref": "Organising pneumonia chapter, manage (steroid taper); bone protection STANDARD"
      },
      {
       "t": "A steroid card: never stop from one day to the next, and more when ill",
       "ok": true,
       "why": "Her own cortisone's asleep meanwhile.",
       "ref": "Organising pneumonia chapter, manage; steroid rules STANDARD"
      },
      {
       "t": "Write to the cancer doctor: 'It wasn't a metastasis'",
       "ok": true,
       "why": "Otherwise the next CT will frighten everybody.",
       "ref": "Organising pneumonia chapter, ddx, populations; communication STANDARD"
      },
      {
       "t": "Stop letrozole because of the lung",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It wasn't to blame, and it's protecting her life."
      },
      {
       "t": "An antibiotic every day for half a year",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The three tablets a week are enough."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'Pneumonia' that wanders and defies antibiotics: lay the pictures side by side, CT, lung wash.</b></li><li>Before steroid exclude TB, fungus and cancer.</li><li>Prednisolone works in days, but needs 6–12 months. Relapses are common and treatable.</li><li>Ask about radiation, amiodarone, nitrofurantoin, joints.</li></ul>"
  });

  add({
   "id": "eleven-bags-in-five-months-62m",
   "chapter": "gastric-antral-vascular-ectasia",
   "chapterTitle": "Gastric antral vascular ectasia (GAVE, \"watermelon stomach\")",
   "title": "Eleven bags of blood",
   "teaser": "Every three weeks two bags of blood. Cirrhosis, so it must be the pressure in the liver veins, so propranolol, more propranolol. His pulse is 54, his Hb 6.4. Look at the picture of the stomach once more: at the exit red stripes run together like the spokes of a wheel. No propranolol does anything about that.",
   "specialty": "Gastroenterology",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look at the Stripes",
   "diagnosis": "Watermelon stomach (GAVE) in liver cirrhosis",
   "patient": "Man, 62 years, 58 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "104/62",
    "Pulse": "54",
    "SpO2": "97%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One word decides: if it's called 'pressure', he gets drugs that only make him weaker. If it's called by its right name, the bleeding can be burnt away in twenty minutes."
   },
   "objectives": [
    {
     "t": "Tell two red stomachs apart",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat where it bleeds, and more than once",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Fill the iron, and go easy with blood",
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
   "intro": "<p><b>Cirrhosis for four years, sober since then.</b> <b>Eleven bags of blood in five months.</b> <b>Stool sometimes black.</b> Propranolol <b>raised three times</b>, he can hardly stand up.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Black stool, vomited blood, how often; bags: how many, when; IRON: which, taken, tolerated; painkillers, aspirin, blood thinner; drinks still?; belly water, confusion, yellow; earlier endoscopies: what exactly was SEEN; varices banded?; white fingers, tight skin; kidney; breathless, chest pain, fainting on propranolol; weight",
       "a": "<b>Black now and then, never vomited blood; iron tablets given up because of his stomach; no painkillers; varices small; dizzy since the last increase.</b>",
       "k": "key",
       "min": 1,
       "why": "Eleven bags and no iron: poured into a barrel with a hole.",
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
       "t": "Pale; pressure lying/standing; yellow, spider veins, belly water, spleen; flapping hands; fingers: thick skin?; rectum: colour; heart",
       "a": "<b>Very pale; 104 → 82 on standing; a little belly water; no flapping; skin of the hands soft; stool dark brown, positive.</b>",
       "k": "key",
       "min": 1,
       "why": "82 on standing: propranolol's too much for him.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, ferritin, B12, INR, platelets, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>6.4, MCV 71; ferritin 6; fine; 1.5; 74; 1.0.</b>",
       "k": "key",
       "why": "Ferritin 6: so far nobody has filled the store.",
       "sec": "invest"
      },
      {
       "t": "Endoscopy, looking with the question 'stripes or snakeskin?'",
       "tier": 1,
       "tat": 30,
       "a": "<b>Red stripes running to the outlet, ooze when touched; upper stomach only slightly mottled; varices small.</b>",
       "k": "key",
       "why": "OUTLET + stripes = watermelon. UPPER stomach + snakeskin pattern = portal pressure.",
       "sec": "invest"
      },
      {
       "t": "Sample if in doubt, when clotting allows",
       "tier": 3,
       "tat": 30,
       "a": "<b>Widened vessels with small clots, little inflammation.</b>",
       "k": "key",
       "why": "Mostly the eye alone is enough here.",
       "sec": "invest"
      },
      {
       "t": "Colonoscopy",
       "tier": 2,
       "tat": 40,
       "a": "<b>Clean.</b>",
       "k": "key",
       "why": "Iron deficiency at 62: the bowel's looked at too.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stripes or snakeskin",
     "q": "How do you tell the two red stomachs of a man with cirrhosis apart?",
     "sec": "glance",
     "teach": "GAVE: OUTLET (antrum), stripes/dots, oozes: propranolol + TIPS useless. PORTAL gastropathy: UPPER/body, mosaic (snakeskin): propranolol, iron, TIPS. GAVE without cirrhosis: SCLERODERMA (hands!), kidney failure, elderly women.",
     "options": [
      {
       "t": "Red stripes at the stomach's outlet: watermelon stomach. A snakeskin pattern in the upper part: portal pressure",
       "ok": true,
       "why": "The picture had been in the file for five months.",
       "ref": "GAVE chapter, glance, ddx and pearls; mosaic pattern STANDARD"
      },
      {
       "t": "By how pale he is",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Both make you equally pale."
      },
      {
       "t": "By how well propranolol works",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "One could've noticed after the second increase. But don't wait for it."
      },
      {
       "t": "With cirrhosis it's always the pressure",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's how the eleven bags came about."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Propranolol",
     "q": "Pulse 54, 104/62, falls to 82 on standing, small varices, belly water. What do you do with propranolol?",
     "sec": "scenarios",
     "teach": "Doesn't help GAVE. REDUCE/stop: systolic < 90, pulse < 50–55, dizzy, creatinine ↑, sodium < 125–130. Varices: small: check yearly; medium/large: BANDING or low dose carvedilol if pressure allows. Don't stop abruptly with a sick heart: 1–2 weeks.",
     "options": [
      {
       "t": "Bring it down: it does nothing for the stripes and takes away his pressure. Protect the varices otherwise if they grow",
       "ok": true,
       "why": "Two days later he's walking to the window.",
       "ref": "GAVE chapter, glance (beta-blockers do not help), scenarios; dose-reduction thresholds STANDARD"
      },
      {
       "t": "Raise it a fourth time",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He'd fall over before the bleeding stops."
      },
      {
       "t": "Add a second pressure drug",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "82 on standing is little enough."
      },
      {
       "t": "A stent through the liver (TIPS)",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For the stripes useless, for his head dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The twenty minutes",
     "q": "How are the stripes treated?",
     "sec": "manage",
     "teach": "ENDOSCOPIC: ARGON PLASMA (burning) every 2–6 weeks, 3–4+ sessions; or BANDING (often fewer sessions, less blood) ; radiofrequency. Goal: Hb without bags. Afterwards omeprazole 40 mg × 4–8 weeks (ulcers). Control 3–6 months: returns. Failing: operation (cirrhosis: dangerous), transplant cures.",
     "options": [
      {
       "t": "Through the endoscope: burn them with argon or band them, in several sessions, until no more blood's needed",
       "ok": true,
       "why": "After the third session: ten weeks without a bag.",
       "ref": "GAVE chapter, glance, manage, scenarios and pearls (one session only); intervals STANDARD"
      },
      {
       "t": "Once is enough",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "In six weeks the stripes shine through again."
      },
      {
       "t": "Take out the lower stomach",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With this liver perhaps his last operation."
      },
      {
       "t": "Tranexamic acid for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "With cirrhosis it can clot the liver vein."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood and iron",
     "q": "Hb 6.4, ferritin 6. What does he get today, and what over the next weeks?",
     "sec": "drugs",
     "teach": "BLOOD: ONE bag, goal 7–8 (more raises liver-vein pressure!). IRON by vein: 58 × (13 − 6.4) × 2.4 + 500 ≈ 1,420 mg: iron sucrose 200 mg × 7, 2–3 × a week. Tablets don't suffice with ongoing loss. Hb every 2 weeks, ferritin 2–3 months. No NSAIDs.",
     "options": [
      {
       "t": "One bag now, up to about 7 to 8, and iron by vein: some 1,400 mg in portions of 200 mg",
       "ok": true,
       "why": "Only with iron can he make his own blood again.",
       "ref": "GAVE chapter, glance, drugs (iron sucrose) and pearls (forgetting iron); amounts STANDARD"
      },
      {
       "t": "Four bags at once up to 12",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It drives up the pressure, and now the varices might burst."
      },
      {
       "t": "Only iron tablets, one a day",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "His loss is quicker than the tablet."
      },
      {
       "t": "1,400 mg of iron sucrose in a single drip",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "As sucrose too much at once: pressure fall, belly ache. In portions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And the liver",
     "multi": true,
     "q": "What else belongs to him? Select all.",
     "sec": "populations",
     "teach": "LIVER: ultrasound ± AFP every 6 months (cancer); child-Pugh/MELD: TRANSPLANT cures GAVE too: ask. Belly water: salt, spironolactone. SOBER: praise. Vaccines hep A/B. Blood vessels: no aspirin/ibuprofen. SCLERODERMA case: hands + anaemia = look for it. ALARM: black, vomits blood, confused, dizzy. PROTEIN 1.2–1.5 g/kg = 70–87 g, late snack.",
     "options": [
      {
       "t": "Talk about a transplant: it'd cure the liver and mostly the stripes along with it",
       "ok": true,
       "why": "A long road, but one should know that it exists.",
       "ref": "GAVE chapter, populations (cirrhosis: transplant may cure)"
      },
      {
       "t": "Ultrasound of the liver every six months because of liver cancer",
       "ok": true,
       "why": "The stripes aren't the only thing growing in cirrhosis.",
       "ref": "GAVE chapter, invest (liver screen); surveillance interval STANDARD"
      },
      {
       "t": "No aspirin, no ibuprofen, and with black stool come the same day",
       "ok": true,
       "why": "He knows the colour by now.",
       "ref": "GAVE chapter, presentation (melaena); advice STANDARD"
      },
      {
       "t": "Little protein, to spare the liver",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "An old error. He needs it for muscle and blood."
      },
      {
       "t": "Go on with transfusions by the calendar",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "By Hb and complaints, not by the calendar."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cirrhosis or scleroderma + iron deficiency: look at the stomach's outlet. Red stripes = watermelon stomach.</b></li><li>Propranolol and TIPS don't help there. Endoscopic treatment, repeated.</li><li>Iron by vein. Blood sparingly, up to 7–8.</li><li>A snakeskin pattern in the upper stomach is something else: portal pressure.</li></ul>"
  });

  add({
   "id": "not-enough-milk-20d",
   "chapter": "low-milk-supply",
   "chapterTitle": "Low breast milk supply (perceived and true)",
   "title": "'I haven't got enough milk'",
   "teaser": "Three mothers say this sentence today. The first baby's fat and content: she needs one kind word. The second hangs on wrongly. And the third? He's lighter at twenty days than on the day he was born, and his mother, almost in passing: 'And I'm still bleeding like in the first week.'",
   "specialty": "Newborn care / Women's health",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Still Bleeding?",
   "diagnosis": "Truly low milk supply from a piece of placenta left behind",
   "patient": "Boy, 20 days, 2.90 kg (birth 3.20 kg); mother 24 years",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "146",
    "RR": "44"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "As long as a piece of placenta's in the womb, the body believes it's still pregnant, and holds back the milk. Whoever only gives the tin feeds the child and leaves the mother bleeding."
   },
   "objectives": [
    {
     "t": "Look at the baby's weight, not at the worry",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Watch a feed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the reason in the mother",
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
   "intro": "<p><b>Cries after each feed, sleeps a lot, four wet nappies a day.</b> <b>Mother's breasts never became full after birth.</b> The grandmother has <b>brought a tin of formula</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "BABY: weights with dates; wet nappies (≥ 6), stool colour; feeds how often (8–12), how long, swallowing heard; sleepy, yellow; vomits; fever. MOTHER: did the milk 'come in' on day 2–5?; BLEEDING, smell, fever; birth: placenta complete?, blood loss (headache, no milk at all: Sheehan!); thyroid, PCOS, breast operation, growth in pregnancy; pill with oestrogen, cold tablets (pseudoephedrine); nipple pain; mood; who helps; formula already?",
       "a": "<b>−9% on day 20; 6 feeds a day, pain; no milk on day 4; bright bleeding every day; placenta 'came in pieces'; no headache; tablets none.</b>",
       "k": "key",
       "min": 1,
       "why": "'Came in pieces': the cause stands in the birth book.",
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
       "t": "BABY: awake, dry?, fontanelle, yellow, heart, mouth: palate, tongue-tie; muscle tone. A FEED: mouth wide, chin on the breast, more dark skin above than below, swallowing. MOTHER: breasts, nipples, scars; pulse, pressure, temperature; womb: size, tender; bleeding",
       "a": "<b>Baby slightly dry, awake, hungry; latch shallow, few swallows; tongue free. Mother: 102/min, 104/64, 37.8 °C; womb large and soft, dark blood.</b>",
       "k": "key",
       "min": 1,
       "why": "On day 20 the womb shouldn't be felt above the pubic bone any more.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Weigh baby naked, then before and after a feed",
       "tier": 1,
       "tat": 30,
       "a": "<b>2,900 g; +15 g after 40 minutes.</b>",
       "k": "key",
       "why": "15 g in 40 minutes: about 15 mL. He needs four times that.",
       "sec": "invest"
      },
      {
       "t": "Baby: sugar, sodium, bilirubin",
       "tier": 1,
       "tat": 10,
       "a": "<b>62; 147; 9.</b>",
       "k": "key",
       "why": "Sodium above 150 would be dangerous: correct slowly.",
       "sec": "invest"
      },
      {
       "t": "Mother: ultrasound of the womb, blood count, TSH",
       "tier": 1,
       "tat": 20,
       "a": "<b>Mass of 3 cm with blood flow; Hb 8.6; normal.</b>",
       "k": "key",
       "why": "There it is, the piece that's holding back the milk.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three mothers",
     "q": "Three say 'not enough milk'. Who really has a problem?",
     "sec": "glance",
     "teach": "NORMAL: loses ≤ 7–10%, turns by day 4–5, BIRTH WEIGHT by day 14, then ~20–30 g/day; ≥ 6 wet nappies, yellow stool; evening 'cluster feeding' is normal. About half of mothers worry, ~15% truly too little. SCALE decides.",
     "options": [
      {
       "t": "The one whose baby hasn't yet reached his birth weight on day 20 and has only four wet nappies",
       "ok": true,
       "why": "The scale isn't worried, it counts.",
       "ref": "Low milk supply chapter, glance and presentation; growth numbers STANDARD"
      },
      {
       "t": "The one whose baby wants to feed every hour in the evening",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That's how he orders more milk for tomorrow."
      },
      {
       "t": "The one with small breasts",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Size comes from fat, not from milk glands."
      },
      {
       "t": "The one whose breasts have become softer in week six",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The supply has settled down. All well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today for the baby",
     "q": "2.90 kg, slightly dry, sodium 147. What does he get from today?",
     "sec": "scenarios",
     "teach": "FEED first: breast (both), then TOP-UP by cup/spoon/tube at the breast: need ~150 mL/kg = 435 mL/day ÷ 8 = ~54 mL per feed, less what he drinks (~15): ~40 mL. Order: own expressed milk → donor → formula. Weigh daily/2-daily: goal ≥ 20–30 g/day. No water, no tea. Fever/drowsy: sepsis check.",
     "options": [
      {
       "t": "Breast eight or more times a day, and after each about 40 mL more, her own expressed milk first, otherwise formula, by cup",
       "ok": true,
       "why": "The tin's allowed. As a bridge, not as a new road.",
       "ref": "Low milk supply chapter, glance (supplement), manage, scenarios (weight loss, supplement now); volumes STANDARD"
      },
      {
       "t": "Only put him to the breast more often, nothing more",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "He's hungry today, and too tired to suck."
      },
      {
       "t": "Stop breastfeeding, tin only",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then the breast really does run dry."
      },
      {
       "t": "Sugar water between feeds",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It fills him, and nothing else. His salts would go astray."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still bleeding",
     "q": "Mother: 102/min, 37.8 °C, womb big, bleeding for 20 days, ultrasound: 3 cm. What does she need?",
     "sec": "scenarios",
     "teach": "RETAINED PLACENTA + infection: ampicillin/co-amoxiclav + metronidazole ± gentamicin (all ok with breastfeeding), vein, group/cross-match, EMPTY the womb (suction/hysteroscope, experienced: soft wall, perforation; ultrasound); oxytocin. Iron: 8.6. Milk mostly comes 1–3 days afterwards. Heavy bleeding: PPH protocol.",
     "options": [
      {
       "t": "Antibiotic, blood ready, and the womb emptied carefully today by an experienced hand. Then the milk will come as well",
       "ok": true,
       "why": "On the second day her blouse is wet, and she's laughing and crying.",
       "ref": "Low milk supply chapter, scenarios (heavy bleeding + low supply: retained placenta); treatment STANDARD"
      },
      {
       "t": "Domperidone, then the milk will come",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Against the brake one doesn't step on the gas."
      },
      {
       "t": "Iron tablets, bleeding's normal for six weeks",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Not like the first week, and not with fever."
      },
      {
       "t": "The combined pill to stop the bleeding",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It'd dry up the milk, and make clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the breast",
     "q": "In parallel: the latch is shallow and hurts. What do you show her?",
     "sec": "manage",
     "teach": "BELLY to belly, nose opposite the nipple, wait for the WIDE mouth, pull him in quickly, chin first; no pain after 30 s, jaw moves, swallowing heard. 8–12 ×/24 h, also at NIGHT; both sides; press the breast; afterwards EXPRESS 10–15 min (hand/pump). Skin to skin. NO dummy/bottle for now. Eat, drink to thirst, sleep.",
     "options": [
      {
       "t": "His belly on hers, wait for a wide open mouth, chin first, and after feeding express for another ten minutes. Eight to twelve times a day",
       "ok": true,
       "why": "The breast works to order: whatever's taken gets made again.",
       "ref": "Low milk supply chapter, glance, manage (milk removal); technique STANDARD"
      },
      {
       "t": "Let the breasts fill up for six hours",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A full breast makes less."
      },
      {
       "t": "Drink five litres of water a day",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Drink to thirst. More doesn't make more milk."
      },
      {
       "t": "Ten minutes on each side by the clock",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He's reading swallows, not the clock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next weeks",
     "multi": true,
     "q": "What's right for the time after this? Select all.",
     "sec": "drugs",
     "teach": "WEIGH: 2 days, then weekly until on his line; top-ups DOWN as weight climbs. DOMPERIDONE only if everything else done: 10 mg × 3, ≤ 1–2 weeks and stop; ECG/not with heart, QT drugs, liver. METOCLOPRAMIDE: mood! NO milk at all + big blood loss + tired: SHEEHAN: cortisol. MOOD EPDS. 'Any drop counts.' Grandmother: ally. Contraception: no oestrogen.",
     "options": [
      {
       "t": "Reduce the top-ups bit by bit as soon as he's gaining more than 20 to 30 g a day",
       "ok": true,
       "why": "The tin leaves the house again in week five.",
       "ref": "Low milk supply chapter, glance, invest (weight trend); weaning steps STANDARD"
      },
      {
       "t": "Domperidone only if all that hasn't helped, briefly, and not with heart disease",
       "ok": true,
       "why": "A tablet can't put a mouth on properly.",
       "ref": "Low milk supply chapter, glance, drugs, scenarios and pearls; dose limits STANDARD"
      },
      {
       "t": "Win the grandmother over: she watches out that the young mother eats and sleeps",
       "ok": true,
       "why": "From 'your milk's thin' becomes 'eat something, child'.",
       "ref": "Low milk supply chapter, manage; family support STANDARD"
      },
      {
       "t": "Tell her that without breastfeeding she's not a good mother",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A sentence that dries up milk and joy."
      },
      {
       "t": "Fenugreek and beer",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "One doesn't help reliably, the other harms."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'Not enough milk': weigh the baby. Birth weight not reached by day 14, or few wet nappies: act.</b></li><li>Feed him today: breast, plus topping up. Watch a feed.</li><li>Milk never came in + still bleeding: a piece of placenta. Empty the womb.</li><li>Domperidone comes last, not first.</li></ul>"
  });
})();
