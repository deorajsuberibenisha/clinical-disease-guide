/* Clinical Quest cases, set 487 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: ask the question nobody asked.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "bumps-into-doorframes-38m",
   "chapter": "hyperprolactinaemia",
   "chapterTitle": "Hyperprolactinaemia",
   "title": "He bumps into doorframes",
   "teaser": "A 38-year-old driver has bumped into doorframes for months. He has headaches, and no desire. The surgeon wants to operate on the lump in his brain tomorrow.",
   "specialty": "Endocrinology",
   "hue": 256,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Tablet Before Knife",
   "diagnosis": "Large prolactin-producing tumour of the pituitary",
   "patient": "Man, 38 years, 72 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "118/74",
    "Pulse": "68",
    "Temp": "36.5 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One blood test decides between tablet and knife."
   },
   "objectives": [
    {
     "t": "Test the visual field by hand",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask for the hormone before surgery",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the harmless causes",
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
   "intro": "<p>He <b>no longer sees what comes from the sides</b>. For two years he has had <b>no desire, and headaches</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Sight, headache, desire, erections, breast, tiredness, tablets for the mind or stomach, thyroid, sudden worst headache",
       "a": "<b>Two car scratches, always at the side; no erections; breast a little swollen; tired; no tablets; no sudden headache.</b>",
       "k": "key",
       "min": 1,
       "why": "Men talk about it late. So their tumours are larger when found.",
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
       "t": "Field of sight with your fingers, each eye; breast; body hair; pressure standing",
       "a": "<b>Both outer halves missing; some milk on pressure; less beard; pressure normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Two outer halves gone = pressure where the eye nerves cross.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Prolactin",
       "tier": 1,
       "tat": 30,
       "a": "<b>3,400 ng/mL (normal under 20).</b>",
       "k": "key",
       "why": "Above 250 with a tumour: it makes prolactin itself.",
       "sec": "invest"
      },
      {
       "t": "Cortisol, free T4 and TSH, testosterone",
       "tier": 1,
       "tat": 40,
       "a": "<b>Morning cortisol low-normal; free T4 low; testosterone low.</b>",
       "k": "key",
       "why": "Cortisol must be safe before thyroxine is given.",
       "sec": "invest"
      },
      {
       "t": "MRI",
       "tier": 1,
       "tat": 45,
       "a": "<b>3.4 cm tumour pressing the crossing of the eye nerves.</b>",
       "k": "key",
       "why": "Size and sight sound like surgery. But look at the hormone.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The number",
     "q": "A tumour of 3.4 cm and prolactin of 3,400. What does the number tell you?",
     "sec": "ddx",
     "teach": "Tumour that makes prolactin: size and number go together. Large tumour with only 60: another tumour that presses the stalk.",
     "options": [
      {
       "t": "The tumour itself makes the prolactin",
       "ok": true,
       "why": "Pressure on the stalk alone gives a slight rise, not 3,400.",
       "ref": "Hyperprolactinaemia chapter, ddx and scenarios"
      },
      {
       "t": "The number is unimportant",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It decides the whole treatment."
      },
      {
       "t": "It is stress",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Stress gives slight rises."
      },
      {
       "t": "A laboratory error, certainly",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It fits the tumour and his symptoms."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tomorrow's operation",
     "q": "His sight is in danger. The operation is planned for tomorrow. What do you say?",
     "sec": "scenarios",
     "teach": "Prolactin tumour: cabergoline first, even with lost sight: it shrinks within days to weeks. Check the field often. Surgery: no answer, bleeding, spinal fluid leak.",
     "options": [
      {
       "t": "First cabergoline, with checks of his sight every few days: it often shrinks the tumour quickly",
       "ok": true,
       "why": "The tablet does what the knife seldom fully can.",
       "ref": "Hyperprolactinaemia chapter, scenarios and pearls"
      },
      {
       "t": "Operate tomorrow",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A tablet usually does better, with less risk."
      },
      {
       "t": "Radiation at once",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Radiation works over years, not days."
      },
      {
       "t": "Wait for three months without treatment",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could go blind while waiting."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dose",
     "q": "How is cabergoline given?",
     "sec": "drugs",
     "teach": "0.25–0.5 mg TWICE A WEEK, not daily, up slowly. Ask about gambling and strange urges, low pressure. Very high doses for years: heart valves (STANDARD).",
     "options": [
      {
       "t": "0.25–0.5 mg twice a week, raised slowly",
       "ok": true,
       "why": "It stays in the body for days.",
       "ref": "Hyperprolactinaemia chapter, drugs"
      },
      {
       "t": "0.5 mg three times a day",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would be about ten times too much."
      },
      {
       "t": "One tablet, once",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The tumour would grow again."
      },
      {
       "t": "Together with metoclopramide against nausea",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "That drug cancels its effect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another cause",
     "q": "A woman of 26 has no periods, and milk. Prolactin is 88. She takes risperidone. What is the first step?",
     "sec": "scenarios",
     "teach": "Pregnancy test, drug list, TSH, creatinine, before MRI. Never stop risperidone alone: with psychiatry change to or add aripiprazole.",
     "options": [
      {
       "t": "Pregnancy test, and speak with her psychiatrist about another drug",
       "ok": true,
       "why": "Risperidone is the most likely cause.",
       "ref": "Hyperprolactinaemia chapter, scenarios and ddx"
      },
      {
       "t": "MRI of the head first",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It often shows a harmless spot, and frightens."
      },
      {
       "t": "Stop risperidone today",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her illness could return severely."
      },
      {
       "t": "Cabergoline at once",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It can worsen psychosis. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Emergency",
     "multi": true,
     "q": "What must he come back for on the same day? Select all.",
     "sec": "complications",
     "teach": "Sudden terrible headache, double vision, sudden loss of sight, vomiting, fainting = bleeding into the tumour: hydrocortisone, MRI, surgeon. Clear fluid from the nose: leak.",
     "options": [
      {
       "t": "A sudden, terrible headache with worse sight",
       "ok": true,
       "why": "The tumour may be bleeding.",
       "ref": "Hyperprolactinaemia chapter; STANDARD"
      },
      {
       "t": "Clear water running from the nose",
       "ok": true,
       "why": "A shrinking tumour can leave a hole to the brain.",
       "ref": "Hyperprolactinaemia chapter; STANDARD"
      },
      {
       "t": "Fainting and vomiting",
       "ok": true,
       "why": "His cortisol may be failing.",
       "ref": "Hyperprolactinaemia chapter; STANDARD"
      },
      {
       "t": "Desire coming back",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is a sign that the tablet works."
      },
      {
       "t": "Mild nausea in the first week",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is common, and passes if he takes it with food at night."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pituitary lump: prolactin before the knife.</b></li><li>Very high prolactin: cabergoline, even with poor sight.</li><li>Slightly raised: pregnancy, tablets, thyroid, kidneys first.</li><li>Sudden terrible headache: come at once.</li></ul>"
  });

  add({
   "id": "lump-in-the-neck-by-chance-45f",
   "chapter": "thyroid-nodule",
   "chapterTitle": "Thyroid nodule",
   "title": "Three lumps, one needle",
   "teaser": "Three women have a lump in the thyroid. All three have been booked for a needle. For one the needle is needless, for one it is misleading, and for one it is urgent.",
   "specialty": "Endocrinology / Surgery",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "TSH Before Needle",
   "diagnosis": "Suspicious thyroid nodule",
   "patient": "Woman, 45 years, 54 kg",
   "setting": "Regional hospital outpatient clinic",
   "vitals": {
    "Pulse": "76",
    "BP": "122/76",
    "Temp": "36.6 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Most lumps are harmless. The art is to find the other ones."
   },
   "objectives": [
    {
     "t": "TSH first, then ultrasound",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Needle by pattern and size",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Hear the hoarse voice",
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
   "intro": "<p>For four months she has felt a <b>hard lump in her neck</b>. Her <b>voice has become hoarse</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Growth, voice, swallowing, breath, pain, family, radiation to the neck in childhood, weight, heartbeat",
       "a": "<b>Growing for four months; hoarse for six weeks; swallowing slightly hard; no pain; aunt had thyroid cancer; no radiation; weight steady.</b>",
       "k": "key",
       "min": 1,
       "why": "Growth + hoarse voice: the voice nerve may be involved.",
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
       "t": "Lump: size, hard, movable, moves on swallowing; nodes; voice; tremor",
       "a": "<b>2 cm, hard, hardly movable; one firm node on the left side of the neck; hoarse; no tremor.</b>",
       "k": "key",
       "min": 1,
       "why": "Hard, fixed and with a node: three warning signs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TSH, always first",
       "tier": 1,
       "tat": 25,
       "a": "<b>1.8: normal.</b>",
       "k": "key",
       "why": "Low would mean: the lump may make hormone, and is then almost never cancer.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound with a TI-RADS score",
       "tier": 1,
       "tat": 25,
       "a": "<b>2 cm, solid, dark, uneven edge, small bright dots, taller than wide: TR5.</b>",
       "k": "key",
       "why": "The pattern counts more than the size.",
       "sec": "invest"
      },
      {
       "t": "Mirror or scope of the vocal cords",
       "tier": 1,
       "tat": 20,
       "a": "<b>Left cord does not move.</b>",
       "k": "key",
       "why": "It is a warning sign, and must be known before any surgery.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First test",
     "q": "Which test comes first for every thyroid lump?",
     "sec": "glance",
     "teach": "TSH. Low: scan, a hot lump needs no needle. Normal or high: ultrasound score.",
     "options": [
      {
       "t": "TSH",
       "ok": true,
       "why": "It decides which way to go.",
       "ref": "Thyroid nodule chapter, glance"
      },
      {
       "t": "The needle",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Without TSH and ultrasound it is often needless."
      },
      {
       "t": "A CT of the whole body",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not judge the lump."
      },
      {
       "t": "Removal of the thyroid",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most lumps are harmless, and need no surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her lump",
     "q": "TR5, 2 cm, hoarse, a node. What now?",
     "sec": "glance",
     "teach": "TR5: needle from 1 cm. TR4 from 1.5, TR3 from 2.5. Hoarse or a node: urgent, and also needle the node.",
     "options": [
      {
       "t": "Needle of the lump and the node, this week, and an urgent referral",
       "ok": true,
       "why": "Pattern, voice and node all warn.",
       "ref": "Thyroid nodule chapter, glance and pearls"
      },
      {
       "t": "Look again in a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "A cancer would have a year more."
      },
      {
       "t": "Thyroxine to shrink it",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not work, and harms heart and bones."
      },
      {
       "t": "Iodine drops",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They do not treat this lump, and waste time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Second woman",
     "q": "60 years, 3 cm, looks like a sponge on ultrasound, TSH normal, no complaints. Does she need the needle?",
     "sec": "scenarios",
     "teach": "Sponge-like = TR1: no needle at any size. Explain it well, treat only if it presses.",
     "options": [
      {
       "t": "No: a sponge-like lump is harmless. Explain it calmly",
       "ok": true,
       "why": "Size alone does not make a cancer.",
       "ref": "Thyroid nodule chapter, scenarios"
      },
      {
       "t": "Yes, because it is large",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Pattern counts before size."
      },
      {
       "t": "Yes, every lump must be needled",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It finds harmless things, and harms by treatment."
      },
      {
       "t": "Remove it to be safe",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She would risk voice and calcium for nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Third woman",
     "q": "52 years, a 2.5 cm lump, thin, fast pulse, TSH under 0.01. What next?",
     "sec": "scenarios",
     "teach": "Low TSH: radionuclide scan. Hot = makes hormone: no needle; propranolol, carbimazole, then radioiodine or surgery. Pregnant: no scan.",
     "options": [
      {
       "t": "A scan: a hot lump needs treatment of the hormone, not a needle",
       "ok": true,
       "why": "Cells from a hot lump can look falsely suspicious.",
       "ref": "Thyroid nodule chapter, scenarios, invest and pearls"
      },
      {
       "t": "The needle first",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It misleads in a hot lump."
      },
      {
       "t": "Thyroxine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She already has too much."
      },
      {
       "t": "Nothing: she is just nervous",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her heart could go into fibrillation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Report",
     "multi": true,
     "q": "The first report says Bethesda VI: cancer. What do you tell the first woman? Select all.",
     "sec": "manage",
     "teach": "Usually slow and well treatable. Surgery by an experienced team. Risks: voice, calcium. Then tablets for life. Family test only for the medullary type.",
     "options": [
      {
       "t": "Most thyroid cancers grow slowly, and are well treatable",
       "ok": true,
       "why": "It is true, and she needs to hear it first.",
       "ref": "Thyroid nodule chapter, manage; outlook STANDARD"
      },
      {
       "t": "She needs an operation by an experienced team",
       "ok": true,
       "why": "Voice nerve and calcium glands lie close by.",
       "ref": "Thyroid nodule chapter, manage; STANDARD"
      },
      {
       "t": "She will take a thyroid tablet afterwards",
       "ok": true,
       "why": "It replaces what the gland made.",
       "ref": "Thyroid nodule chapter, manage; STANDARD"
      },
      {
       "t": "Nothing can be done",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is completely wrong, and frightens her."
      },
      {
       "t": "Tell only her husband",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is her body and her news."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Thyroid lump: TSH, then ultrasound, and only then the needle.</b></li><li>TR5 from 1 cm, TR4 from 1.5, TR3 from 2.5.</li><li>Sponge-like: no needle. Low TSH: scan.</li><li>Hard, hoarse, node: urgent.</li></ul>"
  });

  add({
   "id": "spleen-to-the-navel-48m",
   "chapter": "chronic-myeloid-leukaemia",
   "chapterTitle": "Chronic myeloid leukaemia (CML)",
   "title": "He feels almost well",
   "teaser": "A 48-year-old man came for a driving licence. His spleen is down to the navel, and his white count is 186 thousand. He feels almost well, and wants to go home.",
   "specialty": "Haematology",
   "hue": 270,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Tablet a Day",
   "diagnosis": "Chronic myeloid leukaemia",
   "patient": "Man, 48 years, 63 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "86",
    "BP": "124/78",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A tablet a day can give him a normal life, if he never misses it."
   },
   "objectives": [
    {
     "t": "Tell it apart from infection",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start the right tablet",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make the tablet work: never miss it",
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
   "intro": "<p>He is <b>only a little tired</b>, and feels <b>full after a few bites</b>. His <b>white count is 186 thousand</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Tiredness, sweats, weight, fullness, fever, infection, bleeding, gout, sight, headache, breath, other tablets",
       "a": "<b>Sweats at night; lost 4 kg; no fever; no cough; toe attack a month ago; sight clear; no breathlessness.</b>",
       "k": "key",
       "min": 1,
       "why": "So many cells make uric acid. Unclear sight or breathlessness would mean blood that is too thick.",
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
       "t": "Spleen, liver, nodes, skin, back of the eye, gums",
       "a": "<b>Spleen 14 cm below the ribs; no nodes; no bleeding; back of the eye normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Such a spleen is almost never an infection alone, outside malaria or kala-azar.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood film",
       "tier": 1,
       "tat": 20,
       "a": "<b>All stages of white cells; many basophils; 2% blasts; platelets 640,000.</b>",
       "k": "key",
       "why": "Many basophils point away from infection. Under 10% blasts: the quiet phase (limit STANDARD).",
       "sec": "invest"
      },
      {
       "t": "BCR::ABL1 gene test",
       "tier": 1,
       "tat": 60,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "It proves the disease, and names the target of the tablet.",
       "sec": "invest"
      },
      {
       "t": "Uric acid, creatinine, liver, hepatitis B, ECG",
       "tier": 2,
       "tat": 30,
       "a": "<b>Uric acid 9.8 mg/dL; hepatitis B negative; QTc 420 ms.</b>",
       "k": "key",
       "why": "Needed before the tablet starts.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Infection?",
     "q": "186 thousand white cells. Why is it not simply an infection?",
     "sec": "ddx",
     "teach": "Infection: rarely over 50–100 thousand, fever, high CRP, no basophils (STANDARD). CML: all stages, basophils, big spleen, the gene.",
     "options": [
      {
       "t": "All stages of cells, many basophils, a giant spleen, and no fever",
       "ok": true,
       "why": "The gene test then gives the proof.",
       "ref": "CML chapter, invest and ddx"
      },
      {
       "t": "It is an infection: antibiotics",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He has no fever, and no focus."
      },
      {
       "t": "It is a normal variant",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Nobody normally has 186 thousand."
      },
      {
       "t": "It comes from smoking",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Smoking raises it only slightly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "What is the treatment, and how long?",
     "sec": "manage",
     "teach": "Imatinib 400 mg once daily with food and a large glass of water, for years. Allopurinol at the start, much to drink. Life expectancy near normal (STANDARD).",
     "options": [
      {
       "t": "Imatinib 400 mg every day, for years, and allopurinol at the start",
       "ok": true,
       "why": "It switches off the engine of the disease.",
       "ref": "CML chapter, manage and drugs"
      },
      {
       "t": "Strong chemotherapy and transplant at once",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is kept for failure or the late phase."
      },
      {
       "t": "Imatinib 400 mg for two weeks",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The disease would return."
      },
      {
       "t": "Remove the spleen",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It shrinks by itself with the tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three months",
     "q": "After three months BCR::ABL1 is still 25%. What is the first question?",
     "sec": "scenarios",
     "teach": "Over 10% at 3 months = warning/failure. First: how many missed? (count the packets). Then other drugs, gene change test, change the drug.",
     "options": [
      {
       "t": "'How many tablets did you miss?', asked kindly",
       "ok": true,
       "why": "Missed tablets are the commonest cause.",
       "ref": "CML chapter, Bhutan note, scenarios and pearls"
      },
      {
       "t": "'Shall we stop treatment?'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The disease would become dangerous."
      },
      {
       "t": "'Shall we repeat it next year?'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It would cost him a valuable year."
      },
      {
       "t": "'Do you want vitamins?'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They do not act on the gene."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cough syrup and co.",
     "q": "A clinic wants to give him clarithromycin for his chest. What do you say?",
     "sec": "pearls",
     "teach": "Clarithromycin blocks its breakdown: too much imatinib. Rifampicin and St John's wort: too little. Each new drug: ask first.",
     "options": [
      {
       "t": "Choose another antibiotic: this one raises imatinib in the blood",
       "ok": true,
       "why": "Every new drug must be checked first.",
       "ref": "CML chapter, pearls and drugs"
      },
      {
       "t": "No problem",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It can cause harm to liver, blood and heart."
      },
      {
       "t": "Stop imatinib for ten days",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Breaks help the disease to escape."
      },
      {
       "t": "Take both, in double doses",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The harm would double as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Years later",
     "multi": true,
     "q": "What belongs to a good life with it? Select all.",
     "sec": "glance",
     "teach": "PCR every 3 months until stable, then every 3–6. New packet ordered before the old ends. Women: no pregnancy on the tablet without a plan. Stopping only with a specialist after years of deep response.",
     "options": [
      {
       "t": "Order the next packet before the old one is empty",
       "ok": true,
       "why": "A break in supply can cost the response.",
       "ref": "CML chapter, scenarios and Bhutan note"
      },
      {
       "t": "The gene test every three months, later less often",
       "ok": true,
       "why": "It warns long before he feels ill.",
       "ref": "CML chapter, glance and manage"
      },
      {
       "t": "A woman plans pregnancy with the specialist first",
       "ok": true,
       "why": "The tablet can harm the baby.",
       "ref": "CML chapter, populations and scenarios"
      },
      {
       "t": "Stop when the blood count is normal",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The gene is still there, and the disease returns."
      },
      {
       "t": "Take it only on tired days",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It works only if taken every day."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Very high white count + big spleen + basophils: test BCR::ABL1.</b></li><li>Imatinib 400 mg every day.</li><li>No good answer? First ask about missed tablets.</li><li>No clarithromycin. Never run out.</li></ul>"
  });

  add({
   "id": "three-losses-no-answers-32f",
   "chapter": "recurrent-miscarriage",
   "chapterTitle": "Recurrent pregnancy loss (recurrent miscarriage)",
   "title": "Was it my fault?",
   "teaser": "A 32-year-old woman has lost three pregnancies. Her mother-in-law blames her work. She has been offered expensive injections abroad. Nobody has looked for a cause.",
   "specialty": "Obstetrics",
   "hue": 316,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Twice, Twelve Weeks Apart",
   "diagnosis": "Repeated losses from antiphospholipid syndrome",
   "patient": "Woman, 32 years, 55 kg",
   "setting": "National referral hospital clinic",
   "vitals": {
    "BP": "118/72",
    "Pulse": "78",
    "Temp": "36.6 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There may be a treatable cause, and nobody has looked."
   },
   "objectives": [
    {
     "t": "Answer the first question first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test what is worth testing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Offer what works, refuse what does not",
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
   "intro": "<p>She has <b>lost three pregnancies at 8, 9 and 11 weeks</b>. She asks only one thing: <b>'Was it my fault?'</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weeks, heartbeat seen, bleeding, clots, migraine, joints, periods, thyroid, sugar, smoking, ara, family, how she feels",
       "a": "<b>Heartbeat seen in two; swollen painful calf after the second loss, never tested; no smoking; ara rarely; sleeps badly; feels watched by the family.</b>",
       "k": "key",
       "min": 1,
       "why": "A swollen calf + three losses: think of blood that clots too easily.",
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
       "t": "Skin pattern, calf, thyroid, pressure, womb by ultrasound, mood",
       "a": "<b>Net-like purple skin on the legs; left calf slightly thicker; womb of normal shape; sad, no thoughts of death.</b>",
       "k": "key",
       "min": 1,
       "why": "The net pattern fits the same suspicion.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lupus anticoagulant, anticardiolipin, anti-β2-glycoprotein",
       "tier": 1,
       "tat": 60,
       "a": "<b>Two of three clearly positive.</b>",
       "k": "key",
       "why": "One test is not enough.",
       "sec": "invest"
      },
      {
       "t": "The same again after 12 weeks",
       "tier": 1,
       "tat": 60,
       "a": "<b>Again positive.</b>",
       "k": "key",
       "why": "Infections can make them positive for a short time.",
       "sec": "invest"
      },
      {
       "t": "TSH, HbA1c, ultrasound of the womb",
       "tier": 1,
       "tat": 30,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Three common, treatable causes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her question",
     "q": "She asks, 'Was it my work? Did I lift too much?' What do you answer?",
     "sec": "glance",
     "teach": "'No. Not work, lifting, quarrel or sex.' Say it also in front of the family, if she wishes.",
     "options": [
      {
       "t": "'No. Nothing you did caused it. We will look for the reason together'",
       "ok": true,
       "why": "Guilt is an illness of its own, and this heals it.",
       "ref": "Recurrent miscarriage chapter, Bhutan note"
      },
      {
       "t": "'Perhaps you should rest more next time'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It confirms a false guilt."
      },
      {
       "t": "'We will never know, so forget it'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A cause can be found in about half."
      },
      {
       "t": "'Ask your mother-in-law'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She needs a doctor's clear word."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to look",
     "q": "After how many losses should one look for a cause?",
     "sec": "pearls",
     "teach": "After two. Nobody should have to wait for a third.",
     "options": [
      {
       "t": "After two",
       "ok": true,
       "why": "Each further loss could have been spared.",
       "ref": "Recurrent miscarriage chapter, glance and pearls"
      },
      {
       "t": "After five",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "To wait for five losses would be cruel."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Treatable causes would be missed."
      },
      {
       "t": "After the first, with all tests",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "One loss is common, and usually chance."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "Antibodies twice positive. She is pregnant again: test positive today. What do you give?",
     "sec": "manage",
     "teach": "Aspirin 75–100 mg from before conception + enoxaparin 40 mg daily from the positive test, to 6 weeks after birth (dose and end STANDARD). Earlier clot: higher dose.",
     "options": [
      {
       "t": "Low-dose aspirin, plus enoxaparin every day from now on",
       "ok": true,
       "why": "It clearly raises the chance of a living baby.",
       "ref": "Recurrent miscarriage chapter, glance and manage; dose STANDARD"
      },
      {
       "t": "Warfarin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can harm the baby in early pregnancy."
      },
      {
       "t": "Aspirin 1,000 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The dose is far too high."
      },
      {
       "t": "Prednisolone in high dose",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It brings harm without clear benefit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Injections abroad",
     "q": "A clinic abroad offers injections of her husband's white cells for a high price. What do you advise?",
     "sec": "pearls",
     "teach": "Not proven, risky. Spend the money on nothing of this kind. Explain what works.",
     "options": [
      {
       "t": "Advise against it: it has not been shown to help, and can harm",
       "ok": true,
       "why": "Desperate people are easily sold hope.",
       "ref": "Recurrent miscarriage chapter, pearls"
      },
      {
       "t": "'Try it, it cannot hurt'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It can cause reactions and harmful antibodies."
      },
      {
       "t": "'Yes, and stop the enoxaparin'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would take away what works."
      },
      {
       "t": "'Decide by yourself', and nothing more",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She asked for your knowledge."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next months",
     "multi": true,
     "q": "What gives her the best chance now? Select all.",
     "sec": "manage",
     "teach": "Early scans and an open door, pressure and growth checks (risk of pre-eclampsia and a small baby), birth in hospital, enoxaparin timing for a spinal, help for mood.",
     "options": [
      {
       "t": "Early scans, and a number she can call",
       "ok": true,
       "why": "Support itself improves the outcome.",
       "ref": "Recurrent miscarriage chapter, manage"
      },
      {
       "t": "Blood pressure and growth of the baby checked often",
       "ok": true,
       "why": "This disease also brings pre-eclampsia.",
       "ref": "Recurrent miscarriage chapter, complications"
      },
      {
       "t": "A plan for the birth, with a time to pause enoxaparin",
       "ok": true,
       "why": "For a safe spinal, and little bleeding. STANDARD.",
       "ref": "Recurrent miscarriage chapter; STANDARD"
      },
      {
       "t": "Bed rest for nine months",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not help, and makes clots."
      },
      {
       "t": "No visits, so as not to worry her",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She worries most when alone."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Two losses are enough to look for a cause.</b></li><li>'It was not your fault.' Say it first.</li><li>Clotting antibodies twice, 12 weeks apart: aspirin + enoxaparin.</li><li>No unproven injections.</li></ul>"
  });

  add({
   "id": "forty-nine-years-of-smoke-57f",
   "chapter": "household-air-pollution",
   "chapterTitle": "Household air pollution and health",
   "title": "Not one cigarette",
   "teaser": "A 57-year-old woman coughs, and gets breathless on the stairs. She has never smoked. 'Then it cannot be COPD,' says the note. Nobody asked what she cooks on.",
   "specialty": "Respiratory / Public health",
   "hue": 26,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About the Stove",
   "diagnosis": "COPD from kitchen smoke",
   "patient": "Woman, 57 years, 49 kg",
   "setting": "BHU, and then district hospital",
   "vitals": {
    "SpO2": "90%",
    "RR": "24",
    "Pulse": "88",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The smoke goes on harming her, and the baby on her back."
   },
   "objectives": [
    {
     "t": "Ask about the stove, not only cigarettes",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove and treat it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the whole house",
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
   "intro": "<p>Every winter she <b>coughs for months</b>. She <b>has cooked over a wood fire since she was eight</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fuel, hours a day, chimney, window, since when, who else is in the kitchen, cough, TB signs, dust at work, headaches in the morning",
       "a": "<b>Wood, six hours a day, no chimney; 49 years; carries her grandson on her back while cooking; phlegm for four winters; no fever or weight loss; headaches in winter.</b>",
       "k": "key",
       "min": 1,
       "why": "49 years × 6 hours: like many cigarettes a day. The headaches raise a second suspicion.",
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
       "t": "Breathing, chest, fingers, legs, nodes, lips",
       "a": "<b>Long breathing out, wheeze; no thick fingers; legs normal; no nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "Thick finger ends would make you look for cancer or chronic infection.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Breathing test after salbutamol",
       "tier": 1,
       "tat": 25,
       "a": "<b>FEV1/FVC 0.58; FEV1 52%.</b>",
       "k": "key",
       "why": "Below 0.70 after the spray proves lasting narrowing.",
       "sec": "invest"
      },
      {
       "t": "Sputum for TB, chest X-ray",
       "tier": 1,
       "tat": 30,
       "a": "<b>Negative; overfilled lungs, no shadow.</b>",
       "k": "key",
       "why": "A cough of more than two weeks: always exclude TB.",
       "sec": "invest"
      },
      {
       "t": "Carbon monoxide in the blood, in winter",
       "tier": 2,
       "tat": 10,
       "a": "<b>9% (normal under 2).</b>",
       "k": "key",
       "why": "It explains the morning headaches.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The missed question",
     "q": "She has never smoked. Can it be COPD?",
     "sec": "pearls",
     "teach": "Yes: kitchen smoke causes about a third of early COPD deaths in poorer countries. Ask: 'What do you cook and heat with?'",
     "options": [
      {
       "t": "Yes: 49 years of kitchen smoke are enough",
       "ok": true,
       "why": "The question about cigarettes alone misses these women.",
       "ref": "Household air pollution chapter, glance and pearls"
      },
      {
       "t": "No, never without tobacco",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Millions of women show the opposite."
      },
      {
       "t": "It must be TB, so TB tablets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Sputum and X-ray are clear."
      },
      {
       "t": "It is her age",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Age alone does not give a ratio of 0.58."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Medicine",
     "q": "Which medicine and care does she need?",
     "sec": "manage",
     "teach": "Long-acting spray (tiotropium), salbutamol as needed, show the technique with a spacer, influenza/pneumococcal vaccines, walking training (STANDARD).",
     "options": [
      {
       "t": "A long-acting spray every day, salbutamol when needed, and practice with the spacer",
       "ok": true,
       "why": "The same as for COPD from tobacco.",
       "ref": "Household air pollution chapter, manage and scenarios; details STANDARD"
      },
      {
       "t": "Prednisolone every day for years",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It harms bones, sugar and muscles."
      },
      {
       "t": "Antibiotics each month",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It breeds resistant germs."
      },
      {
       "t": "Cough syrup only",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not open the airways."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Headache in winter",
     "q": "In the bedroom a charcoal pan glows at night, with closed windows. Three people wake up with headaches. What is it?",
     "sec": "scenarios",
     "teach": "Carbon monoxide: no smell, no colour. Out, fresh air, high-flow oxygen. Pulse oximeter lies (looks normal). Never charcoal in a closed room.",
     "options": [
      {
       "t": "Carbon monoxide: everyone out, fresh air, oxygen, and never again charcoal in a closed room",
       "ok": true,
       "why": "Next time they may not wake.",
       "ref": "Household air pollution chapter, scenarios and pearls"
      },
      {
       "t": "Migraine in the family",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Not three people on the same morning."
      },
      {
       "t": "A cold",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It does not vanish in fresh air."
      },
      {
       "t": "The oximeter shows 98%, so all is well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It cannot see this gas. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The kitchen",
     "q": "What protects this family best?",
     "sec": "glance",
     "teach": "Clean fuel (electric, LPG) is best. A better stove alone helps too little. Chimney, window, cooking outside, drying wood: steps on the way.",
     "options": [
      {
       "t": "Electric or gas cooking, and a chimney and open window until then",
       "ok": true,
       "why": "Only clean fuel really takes the smoke away.",
       "ref": "Household air pollution chapter, glance and pearls"
      },
      {
       "t": "An improved wood stove, and nothing else",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It lowers the smoke too little."
      },
      {
       "t": "A cloth over her mouth",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not stop fine smoke."
      },
      {
       "t": "Shorter cooking, more half-raw meat",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It brings worms and germs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The grandson",
     "multi": true,
     "q": "The grandson on her back is ten months old. What do you do for him? Select all.",
     "sec": "populations",
     "teach": "Smoke nearly doubles pneumonia in small children. Keep him out of the smoke, vaccines, count breaths, teach danger signs, ask about earlier pneumonia.",
     "options": [
      {
       "t": "Keep him out of the kitchen while the fire burns",
       "ok": true,
       "why": "His lungs are still growing.",
       "ref": "Household air pollution chapter, populations and glance"
      },
      {
       "t": "Check vaccines and growth",
       "ok": true,
       "why": "Vaccines protect against the worst pneumonias.",
       "ref": "Household air pollution chapter; STANDARD"
      },
      {
       "t": "Teach the family: fast breathing or drawn-in ribs = come at once",
       "ok": true,
       "why": "It saves the child who does get pneumonia.",
       "ref": "Household air pollution chapter; STANDARD"
      },
      {
       "t": "Antibiotics in advance",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "They do not protect against smoke."
      },
      {
       "t": "Nothing: he looks healthy",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The harm is done while he looks healthy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cough and breathless: ask 'What do you cook and heat with?'</b></li><li>Kitchen smoke causes COPD without a single cigarette.</li><li>Charcoal in a closed room can kill overnight.</li><li>Electric or gas is best. Keep babies out of the smoke.</li></ul>"
  });
})();
