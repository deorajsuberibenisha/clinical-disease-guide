/* Clinical Quest cases, set 463 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: limbs, eyes and hearts in danger.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "sore-scalp-grandmother-74f",
   "chapter": "giant-cell-arteritis",
   "chapterTitle": "Giant cell arteritis",
   "title": "It hurts to comb her hair",
   "teaser": "A 74-year-old grandmother has a new headache, and it hurts to comb her hair. Yesterday one eye went dark for five minutes. She was told it is migraine.",
   "specialty": "Rheumatology / Eye",
   "hue": 320,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Save the Second Eye",
   "diagnosis": "Giant cell arteritis with threatened sight",
   "patient": "Woman, 74 years, 54 kg",
   "setting": "Regional hospital outpatient department",
   "vitals": {
    "Temp": "37.7 °C",
    "Pulse": "86",
    "BP": "138/78",
    "Glucose": "146 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She can lose sight for ever within hours or days."
   },
   "objectives": [
    {
     "t": "Recognise a dangerous headache",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat before the proof",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent harm from the treatment",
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
   "intro": "<p>A <b>new headache at 74</b>, a sore scalp, and one eye that <b>went dark for five minutes</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Headache, chewing, sight, shoulders and hips, weight, fever, past migraine, arms, medicines",
       "a": "<b>Three weeks of pain in the right temple; her jaw tires when she chews dried beef and recovers with rest; stiff shoulders each morning; lost 4 kg; never had migraine; diet-controlled diabetes.</b>",
       "k": "key",
       "min": 1,
       "why": "Jaw muscles that tire with chewing are short of blood. A first migraine at 74 is very unlikely.",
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
       "t": "Temples, sight in each eye, eye movements, pulses in both arms, blood pressure in both arms, shoulders",
       "a": "<b>Right temple artery thick, tender and without a pulse; sight 6/9 in both eyes; movements full; arm pressures equal.</b>",
       "k": "key",
       "min": 1,
       "why": "A hard, silent temple artery together with lost sight is an emergency, even if the sight has returned.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ESR, CRP and blood count",
       "tier": 1,
       "tat": 30,
       "a": "<b>ESR 96 mm/h; CRP 84 mg/L; haemoglobin 10.4 g/dL; platelets 520,000.</b>",
       "k": "key",
       "why": "Strong inflammation supports the diagnosis. High platelets are a common companion.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the temple and armpit arteries",
       "tier": 2,
       "tat": 30,
       "a": "<b>A dark ring around the right temple artery that does not vanish on pressing.</b>",
       "k": "key",
       "why": "The halo is swelling of the artery wall. It must not delay treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Danger",
     "q": "The eye is seeing again. What is the danger?",
     "sec": "presentation",
     "teach": "New headache over 50 + sore scalp + jaw that tires + brief blindness = giant cell arteritis. Brief loss warns of permanent loss.",
     "options": [
      {
       "t": "Inflamed arteries that may blind her for ever",
       "ok": true,
       "why": "The brief darkness is the last warning before the artery closes.",
       "ref": "GCA chapter, presentation and complications"
      },
      {
       "t": "Migraine with aura",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A first migraine at 74 with ESR 96 should not be accepted."
      },
      {
       "t": "Dental pain",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Her jaw tires with use and recovers with rest, which means poor blood flow."
      },
      {
       "t": "Tension headache",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not cause a thick, silent artery or blindness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "The biopsy can be done in four days. What do you do now?",
     "sec": "manage",
     "teach": "Loss of sight or brief loss: methylprednisolone 500–1,000 mg IV daily for 3 days, then tablets. Without visual symptoms: prednisolone 40–60 mg at once.",
     "options": [
      {
       "t": "Methylprednisolone 1 g IV today, and daily for 3 days, with an urgent eye review",
       "ok": true,
       "why": "Her sight is threatened. Biopsy still works for about 2 weeks after steroids.",
       "ref": "GCA chapter, manage and investigations"
      },
      {
       "t": "Wait for the biopsy, so that it is not spoiled",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She may be blind in four days. The biopsy stays useful for about 2 weeks."
      },
      {
       "t": "Prednisolone 5 mg daily",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "This is a dose for another illness, and far too low to save sight."
      },
      {
       "t": "Sumatriptan for the pain",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It narrows arteries that are already closing. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next",
     "q": "Three days later her pain and ESR are much better. How long will she need steroid tablets?",
     "sec": "manage",
     "teach": "Lower slowly to about 15–20 mg by 2–3 months, and then over 12–18 months. Relapse is common. Tocilizumab is for relapses or high steroid risk.",
     "options": [
      {
       "t": "Lower slowly: about 15–20 mg by 2–3 months, and 12–18 months in total",
       "ok": true,
       "why": "A slow reduction prevents relapse and loss of sight.",
       "ref": "GCA chapter, manage"
      },
      {
       "t": "Stop after the three days of injections",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The arteries are still inflamed, and she could go blind."
      },
      {
       "t": "Stop after two weeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Relapse is almost certain, and her own cortisol may be low."
      },
      {
       "t": "60 mg every day for two years",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The bones, muscles and sugar would suffer. The dose must come down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect",
     "multi": true,
     "q": "What must go with months of steroids at 74? Select all.",
     "sec": "manage",
     "teach": "Bone protection (bisphosphonate, calcium, vitamin D), stomach protection if at risk, glucose checks, and advice never to stop suddenly.",
     "options": [
      {
       "t": "Alendronate with calcium and vitamin D",
       "ok": true,
       "why": "Steroids thin bones fastest in the first months.",
       "ref": "GCA chapter, manage"
      },
      {
       "t": "Frequent glucose checks",
       "ok": true,
       "why": "Her diabetes will worsen on high doses.",
       "ref": "GCA chapter, populations"
      },
      {
       "t": "A steroid card, and a warning never to stop suddenly",
       "ok": true,
       "why": "Sudden stopping can bring adrenal crisis and relapse. STANDARD.",
       "ref": "GCA chapter, complications; card STANDARD"
      },
      {
       "t": "Ibuprofen three times a day with it",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Together they greatly raise the risk of a bleeding ulcer."
      },
      {
       "t": "Nothing, as the steroid is natural",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "High doses bring fractures, diabetes and infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man of 71 on treatment for the same disease has sudden tearing chest pain to the back, with different pressures in each arm. What do you fear?",
     "sec": "complications",
     "teach": "This disease also attacks the aorta. Aneurysm and dissection can come years later, so keep watching large arteries.",
     "options": [
      {
       "t": "A tear in the aorta: urgent CT angiogram, and control of the pressure",
       "ok": true,
       "why": "Aortic aneurysm and dissection are known late complications.",
       "ref": "GCA chapter, complications"
      },
      {
       "t": "A stomach ulcer from steroids: give omeprazole",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would not make the arm pressures differ."
      },
      {
       "t": "Heart attack: give a clot-buster now",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A clot-buster in an aortic tear is usually fatal."
      },
      {
       "t": "A muscle strain",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Tearing pain with unequal arms is never a simple strain."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>New headache after 50: ask about scalp, jaw and sight, and check ESR and CRP.</b></li><li>Treat first, prove later: biopsy still works for about 2 weeks.</li><li>Brief blindness needs IV methylprednisolone the same day.</li><li>Protect the bones from day 1.</li></ul>"
  });

  add({
   "id": "cold-white-leg-69f",
   "chapter": "acute-limb-ischaemia",
   "chapterTitle": "Acute limb ischaemia",
   "title": "The leg that went white",
   "teaser": "A 69-year-old woman woke at 4 am with terrible pain in her right leg. It is white and cold. Someone has rubbed it with warm oil.",
   "specialty": "Vascular surgery / Emergency",
   "hue": 205,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Six Hours",
   "diagnosis": "Acute limb ischaemia from a heart clot (stage IIb)",
   "patient": "Woman, 69 years, 60 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Pulse": "124 irregular",
    "BP": "146/84",
    "Temp": "36.5 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Muscle and nerve begin to die after about six hours."
   },
   "objectives": [
    {
     "t": "Recognise a leg without blood",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Judge how much time is left",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Restore flow and survive what follows",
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
   "intro": "<p>Her right leg is <b>white, cold and very painful</b>. It started suddenly four hours ago.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact time, start, walking pain before, heart, clots, blood thinners, numbness, movement, injury",
       "a": "<b>Sudden at 4 am; never had pain on walking; told of an irregular heart last year but took no blood thinner; toes numb for one hour; no injury.</b>",
       "k": "key",
       "min": 1,
       "why": "A sudden start in legs that were healthy before, with an irregular heart, points to a clot thrown from the heart.",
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
       "t": "Colour, temperature, pulses in both legs, feeling, toe and ankle power, calf, belly",
       "a": "<b>White and cold below the knee; no pulse behind the right knee or in the foot; left foot pulses normal; toes numb; weak ankle; calf soft; belly normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Numbness beyond the toes or weak muscles means the leg is in immediate danger.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Handheld Doppler at the ankle",
       "tier": 1,
       "tat": 5,
       "a": "<b>No artery signal; vein signal heard.</b>",
       "k": "key",
       "why": "No artery sound, with vein sound still present, means threatened but still saveable.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Atrial fibrillation at 124.</b>",
       "k": "key",
       "why": "This is the likely source of the clot.",
       "sec": "invest"
      },
      {
       "t": "Potassium, creatinine, CK, clotting, blood group",
       "tier": 1,
       "tat": 20,
       "a": "<b>Potassium 4.6; creatinine 1.0 mg/dL; CK 820 U/L; clotting normal; blood group sent.</b>",
       "k": "key",
       "why": "They prepare her for theatre and warn of muscle breakdown.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Problem",
     "q": "White, cold, no pulses, numb and weak. What is it?",
     "sec": "ddx",
     "teach": "Six P's: pain, pale, pulseless, perishing cold, paraesthesia, paralysis (memory aid STANDARD). A vein clot gives a swollen, warm or blue leg with pulses.",
     "options": [
      {
       "t": "A sudden block of the leg artery",
       "ok": true,
       "why": "No pulse and no Doppler signal, with sudden pain, leaves little doubt.",
       "ref": "Limb ischaemia chapter, presentation"
      },
      {
       "t": "A clot in a deep vein",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That leg is swollen, and its pulses are usually present."
      },
      {
       "t": "Sciatica",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A nerve root problem does not make a leg white and pulseless."
      },
      {
       "t": "A cramp from the cold",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Cramps pass in minutes, and the pulses remain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minutes",
     "q": "The surgeon is on the way. What do you give now?",
     "sec": "manage",
     "teach": "Heparin IV at once, with pain relief, oxygen and fluids. Bolus 70–100 units/kg: 80 units × 60 kg = 4,800 units. No heat and no raising of the leg.",
     "options": [
      {
       "t": "Heparin 4,800 units IV, then an infusion, with morphine",
       "ok": true,
       "why": "It stops the clot growing. 80 units × 60 kg = 4,800.",
       "ref": "Limb ischaemia chapter, overview and manage"
      },
      {
       "t": "Heparin 48,000 units IV",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the dose could cause fatal bleeding."
      },
      {
       "t": "Hot packs on the leg",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Skin without blood burns easily."
      },
      {
       "t": "Aspirin and a clinic visit in a week",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The leg will be dead by tomorrow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Urgency",
     "q": "Toes are numb and the ankle is weak. The registrar wants a CT angiogram, which needs a three-hour wait. What do you decide?",
     "sec": "manage",
     "teach": "Stage I/IIa: urgent imaging first. Stage IIb (feeling lost beyond the toes, or weak muscles): revascularise at once. Do not delay surgery for CT.",
     "options": [
      {
       "t": "Go to theatre now, without waiting for CT",
       "ok": true,
       "why": "Weak muscles mean immediate danger. The clot can be pulled out through the groin.",
       "ref": "Limb ischaemia chapter, manage"
      },
      {
       "t": "Wait for the CT",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Three more hours would pass the limit for muscle and nerve."
      },
      {
       "t": "Slow clot-dissolving drip over 24 hours",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "It is too slow for a leg that is already weak."
      },
      {
       "t": "Amputate now",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The leg can still be saved: vein signal present, soft calf, no fixed mottling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After flow returns",
     "multi": true,
     "q": "The clot is out and the foot is pink. What can still hurt her tonight? Select all.",
     "sec": "complications",
     "teach": "Reperfusion: calf swelling (compartment syndrome), high potassium, muscle pigment harming the kidneys. Check calf, potassium, CK and urine.",
     "options": [
      {
       "t": "A tight, very painful calf: she may need fasciotomy",
       "ok": true,
       "why": "Swollen muscle can cut off its own blood supply.",
       "ref": "Limb ischaemia chapter, complications"
      },
      {
       "t": "A rising potassium",
       "ok": true,
       "why": "Dying muscle releases potassium, which can stop the heart.",
       "ref": "Limb ischaemia chapter, complications"
      },
      {
       "t": "Dark urine and falling urine output",
       "ok": true,
       "why": "Muscle pigment can block the kidneys.",
       "ref": "Limb ischaemia chapter, complications"
      },
      {
       "t": "Nothing: a pink foot means it is over",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The first hours after flow returns are the most dangerous."
      },
      {
       "t": "A mild fall in cholesterol",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "It has no bearing on tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A bedbound man of 88 arrives after two days. The leg is stiff, with purple marks that do not fade on pressing, and there is no artery or vein signal. What is right?",
     "sec": "manage",
     "teach": "Stage III: no feeling, no movement, fixed mottling, no signals. Restoring flow would release poison into the blood. Amputation, or comfort care if frail.",
     "options": [
      {
       "t": "Tell the family honestly that the leg is lost, and discuss amputation or comfort care",
       "ok": true,
       "why": "Opening the artery now would harm him, and his own wishes should lead.",
       "ref": "Limb ischaemia chapter, manage and populations"
      },
      {
       "t": "Emergency clot removal",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Flow into dead muscle can cause a fatal rise in potassium."
      },
      {
       "t": "Heparin, and review next week",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Dead tissue will poison and infect him."
      },
      {
       "t": "Warm water and massage",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The tissue is dead, and rubbing only adds injury."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sudden white, cold, pulseless leg: heparin now, and call the surgeon.</b></li><li>Numb beyond the toes or weak = operate at once, without CT.</li><li>After flow returns, watch the calf, potassium and urine.</li><li>An irregular heart without a blood thinner is the common source.</li></ul>"
  });

  add({
   "id": "glued-eyes-newborn-4d",
   "chapter": "neonatal-conjunctivitis",
   "chapterTitle": "Neonatal conjunctivitis (ophthalmia neonatorum)",
   "title": "Pus on day four",
   "teaser": "A four-day-old girl's eyes are swollen shut, and yellow pus pours out when they are cleaned. Her aunt has been putting breast milk in them.",
   "specialty": "Neonatology / Eye",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Rinse Every Hour",
   "diagnosis": "Gonococcal conjunctivitis of the newborn",
   "patient": "Girl, 4 days, 3 kg",
   "setting": "District hospital maternity ward",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "142",
    "RR": "46",
    "Glucose": "74 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This germ can make a hole in the cornea within a day."
   },
   "objectives": [
    {
     "t": "Recognise the eye emergency",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Dose for 3 kg",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the whole family",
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
   "intro": "<p>Both eyes are <b>swollen shut, with thick pus</b> that returns minutes after cleaning.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day it began, feeding, fever, birth, eye ointment at birth, mother's discharge, partner, antenatal tests, other children",
       "a": "<b>Began on day 3; feeding well; born at home; no eye ointment; mother has had yellow discharge and burning urine for a month; no tests in pregnancy; father works away.</b>",
       "k": "key",
       "min": 1,
       "why": "Heavy pus in the first days, and a mother with discharge, point to a germ caught at birth.",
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
       "t": "Eyelids, cornea with a light, skin for blisters, joints, navel, colour, breathing",
       "a": "<b>Lids tense and red; copious pus; corneas clear; no blisters; joints move freely; navel clean; not yellow; breathing easy.</b>",
       "k": "key",
       "min": 1,
       "why": "A clear cornea means there is still time. Stiff joints or fever would mean spread.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Gram stain of the pus",
       "tier": 1,
       "tat": 15,
       "a": "<b>Gram-negative pairs of cocci inside white cells.</b>",
       "k": "key",
       "why": "This is typical of gonorrhoea, and the result comes within the hour.",
       "sec": "invest"
      },
      {
       "t": "Culture and sensitivity; chlamydia test",
       "tier": 2,
       "tat": 10,
       "a": "<b>Sent.</b>",
       "k": "key",
       "why": "Culture shows resistance, and chlamydia often travels with it.",
       "sec": "invest"
      },
      {
       "t": "Mother: gonorrhoea, chlamydia, syphilis and HIV",
       "tier": 1,
       "tat": 30,
       "a": "<b>Gonorrhoea likely on smear; syphilis and HIV negative.</b>",
       "k": "key",
       "why": "One infection means that you test for the others.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "Thick pus on day 3–4, with Gram-negative pairs inside cells. What is it?",
     "sec": "presentation",
     "teach": "Gonorrhoea: days 2–5, heavy pus, may pierce the cornea. Chlamydia: days 5–12, usually less pus. Blocked tear duct: white eye, sticky.",
     "options": [
      {
       "t": "Gonococcal infection caught at birth",
       "ok": true,
       "why": "The timing, the amount of pus and the stain all agree.",
       "ref": "Neonatal conjunctivitis chapter, presentation and investigations"
      },
      {
       "t": "A blocked tear duct",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The eye would be white, with no swollen lids."
      },
      {
       "t": "A chemical reaction to eye ointment",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "None was given, and it would not give pus like this."
      },
      {
       "t": "Normal stickiness of the newborn",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Lids swollen shut with pouring pus is never normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "She weighs 3 kg and is not jaundiced. What treats this?",
     "sec": "manage",
     "teach": "Ceftriaxone 25–50 mg/kg once, maximum 250 mg: 50 mg × 3 kg = 150 mg. Not with IV calcium. Drops alone fail.",
     "options": [
      {
       "t": "Ceftriaxone 150 mg, one dose into the muscle or vein",
       "ok": true,
       "why": "50 mg/kg × 3 kg = 150 mg, which is under the 250 mg limit.",
       "ref": "Neonatal conjunctivitis chapter, manage"
      },
      {
       "t": "Ceftriaxone 1,500 mg, one dose",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Ten times the dose for this baby."
      },
      {
       "t": "Chloramphenicol eye drops alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Drops cannot cure this germ, and the cornea may be lost."
      },
      {
       "t": "More breast milk in the eyes",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It has not worked, and hours matter."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nursing",
     "multi": true,
     "q": "What else does she need today? Select all.",
     "sec": "manage",
     "teach": "Admit. Rinse with saline every hour until the pus stops. Eye specialist. Watch for fever, poor feeding and stiff joints. Wear gloves and eye protection.",
     "options": [
      {
       "t": "Rinse both eyes with saline every hour until the pus clears",
       "ok": true,
       "why": "Pus and enzymes damage the cornea, and rinsing removes them.",
       "ref": "Neonatal conjunctivitis chapter, manage"
      },
      {
       "t": "Admit her, and arrange an eye review",
       "ok": true,
       "why": "A clear cornea can break down overnight.",
       "ref": "Neonatal conjunctivitis chapter, manage"
      },
      {
       "t": "Watch for fever, poor feeding or a joint that does not move",
       "ok": true,
       "why": "The germ can spread to blood, joints and brain.",
       "ref": "Neonatal conjunctivitis chapter, complications"
      },
      {
       "t": "Tight eye pads",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A pad traps the pus against the cornea. STANDARD."
      },
      {
       "t": "Steroid eye drops",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They can speed the loss of the cornea. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Family",
     "q": "The mother asks, 'Will the baby's medicine be enough for us?' What do you answer?",
     "sec": "manage",
     "teach": "Treat the mother and her partner on the same day, in private, without blame. Test for chlamydia, syphilis and HIV. Continue breastfeeding.",
     "options": [
      {
       "t": "You and your partner need treatment too, and we will arrange it privately",
       "ok": true,
       "why": "Without it, she and the next baby can be infected again.",
       "ref": "Neonatal conjunctivitis chapter, manage"
      },
      {
       "t": "Yes, only the baby needs treatment",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The infection stays in the family."
      },
      {
       "t": "Stop breastfeeding",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "There is no need to stop. Milk and closeness help the baby. STANDARD."
      },
      {
       "t": "Tell the whole family what she has",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "This breaks her confidence, and may put her in danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another baby",
     "q": "A 10-day-old boy (3.6 kg) has watery, sticky red eyes and a cough. The Gram stain shows no bacteria, and the chlamydia test is positive. Treatment?",
     "sec": "manage",
     "teach": "Chlamydia needs medicine by mouth, since it also reaches the lungs. Azithromycin 20 mg/kg × 3.6 kg = 72 mg once daily for 3 days.",
     "options": [
      {
       "t": "Azithromycin 72 mg by mouth once daily for 3 days",
       "ok": true,
       "why": "20 mg × 3.6 kg = 72 mg. It treats the eyes, nose and lungs together.",
       "ref": "Neonatal conjunctivitis chapter, manage"
      },
      {
       "t": "Azithromycin 720 mg daily for 3 days",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "This is ten times the correct dose for him."
      },
      {
       "t": "Chloramphenicol eye drops only",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "They leave the germ in the nose and lungs, and pneumonia may follow."
      },
      {
       "t": "Ceftriaxone, one dose",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It treats gonorrhoea, but not chlamydia."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pouring pus in the first week of life is an eye emergency.</b></li><li>Ceftriaxone 50 mg/kg once (maximum 250 mg), and hourly rinsing.</li><li>Drops alone never cure gonorrhoea or chlamydia.</li><li>Treat the mother and partner the same day.</li></ul>"
  });

  add({
   "id": "knee-pain-boy-12m",
   "chapter": "limping-child",
   "chapterTitle": "The limping child",
   "title": "His knee looks normal",
   "teaser": "A 12-year-old boy has limped for three weeks with knee pain. Two X-rays of the knee were normal. His teacher says he wants to avoid sports.",
   "specialty": "Paediatrics / Orthopaedics",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look One Joint Up",
   "diagnosis": "Slipped growth plate at the hip (SUFE)",
   "patient": "Boy, 12 years, 68 kg",
   "setting": "District hospital outpatient department",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "82",
    "BP": "116/70",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One bad step could cut off the blood supply to the hip."
   },
   "objectives": [
    {
     "t": "Find the true source of the pain",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect the joint at once",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Sort the limping child by age and fever",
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
   "intro": "<p>Three weeks of <b>knee pain and a limp</b>. The knee itself looks normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Where, how long, injury, fever, night pain, weight loss, recent illness, walking, family",
       "a": "<b>Pain in the thigh and knee for three weeks, worse after football; no fever, night pain or weight loss; still walks; no injury.</b>",
       "k": "key",
       "min": 1,
       "why": "Hip trouble is often felt in the knee, because they share nerves.",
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
       "t": "Walk, knee, both hips, leg position, skin, belly, testes, spine",
       "a": "<b>Limps with the right foot turned out; knee normal; right hip turns inward poorly and turns outward as it bends; no bruises; belly and testes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Loss of inward turning of the hip is the key sign, and it is missed if only the knee is examined.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-rays of both hips: front view and frog-leg view",
       "tier": 1,
       "tat": 20,
       "a": "<b>The right thigh-bone head has slipped off its growth plate, like ice cream from a cone; left normal.</b>",
       "k": "key",
       "why": "The slip shows best from the side. Always take both hips.",
       "sec": "invest"
      },
      {
       "t": "Blood count and CRP",
       "tier": 1,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "They make infection and leukaemia less likely.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Source",
     "q": "The knee is normal twice on X-ray. Where is the problem?",
     "sec": "presentation",
     "teach": "Knee pain + normal knee = examine the hip. Age 10–15, heavier child, foot turned out, lost inward turning: think of a slipped growth plate.",
     "options": [
      {
       "t": "In the hip: the growth plate has slipped",
       "ok": true,
       "why": "His age, weight, turned-out foot and lost inward turning all fit.",
       "ref": "Limping child chapter, presentation"
      },
      {
       "t": "In the knee: it needs an MRI",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The examination points to the hip."
      },
      {
       "t": "In his mind: he dislikes sports",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A real sign was found on examination. He is not pretending."
      },
      {
       "t": "Growing pains",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Growing pains do not cause a limp or a stiff hip. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "The X-ray shows the slip. His father wants to walk him home and return next week. What do you say?",
     "sec": "manage",
     "teach": "No weight on the leg from this moment, wheelchair, and immediate orthopaedic referral for pinning. Do not force the hip back.",
     "options": [
      {
       "t": "No more steps: a wheelchair now, and orthopaedic care today for pinning",
       "ok": true,
       "why": "A further slip can kill the head of the bone.",
       "ref": "Limping child chapter, manage"
      },
      {
       "t": "Walk home and rest for a week",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "One stumble could complete the slip."
      },
      {
       "t": "Physiotherapy to stretch the hip",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Forcing it can tear the blood vessels."
      },
      {
       "t": "Painkillers and sports as he can manage",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The slip will go on, and may suddenly become complete."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch",
     "multi": true,
     "q": "What will you explain about the months after surgery? Select all.",
     "sec": "complications",
     "teach": "Risks: death of the bone head (avascular necrosis), and a slip on the other side (STANDARD). Follow with X-rays, and consider thyroid tests if he is young or atypical (STANDARD).",
     "options": [
      {
       "t": "The head of the bone may lose its blood supply, so follow-up X-rays are needed",
       "ok": true,
       "why": "This is the feared complication, and early signs are seen on X-ray.",
       "ref": "Limping child chapter, complications"
      },
      {
       "t": "Come at once if the other hip or knee hurts",
       "ok": true,
       "why": "The second side can slip too. STANDARD.",
       "ref": "Limping child chapter; other side STANDARD"
      },
      {
       "t": "He can never walk again",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Most children walk well after early pinning. STANDARD."
      },
      {
       "t": "No follow-up, because the pin cures it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Late damage would be missed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another child",
     "q": "A girl of 4 has 39.2 °C, refuses to stand and screams when her hip is moved. Her hip X-ray is normal. What now?",
     "sec": "ddx",
     "teach": "Fever + cannot stand + very painful movement = septic arthritis until fluid proves otherwise. A normal X-ray does not exclude it.",
     "options": [
      {
       "t": "Urgent ultrasound and joint fluid, then IV antibiotics and washout",
       "ok": true,
       "why": "Pus can destroy the hip in days, and early X-rays are normal.",
       "ref": "Limping child chapter, differential and manage"
      },
      {
       "t": "Home, because the X-ray is normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A normal X-ray does not exclude an infected joint."
      },
      {
       "t": "Ibuprofen and review in a week",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "That is for mild transient synovitis, not for a febrile child who cannot stand."
      },
      {
       "t": "Plaster the leg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would hide the infection and add delay."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Red flags",
     "q": "A boy of 5 has limped for five weeks. He is pale, bruises easily and wakes at night with pain. Which test must not wait?",
     "sec": "ddx",
     "teach": "Night pain + pallor + bruising + weight loss = leukaemia or bone tumour. Blood count and film first. Avoid steroids before the diagnosis (STANDARD).",
     "options": [
      {
       "t": "Blood count with a blood film today",
       "ok": true,
       "why": "Leukaemia can begin as a limp.",
       "ref": "Limping child chapter, differential"
      },
      {
       "t": "A vitamin D level alone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It would not explain the bruises, and it delays the answer."
      },
      {
       "t": "A trial of prednisolone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It can hide leukaemia and make it harder to treat. STANDARD."
      },
      {
       "t": "Shoe inserts",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They do not treat pallor and night pain."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Knee pain with a normal knee: examine and X-ray the hip.</b></li><li>Slipped growth plate: not one more step, and pinning without delay.</li><li>Fever and cannot stand: joint fluid today, even if the X-ray is normal.</li><li>Night pain, pallor or bruising: blood count and film.</li></ul>"
  });

  add({
   "id": "clear-lungs-low-pressure-64m",
   "chapter": "cardiogenic-shock",
   "chapterTitle": "Cardiogenic shock",
   "title": "Clear lungs, cold hands",
   "teaser": "A 64-year-old contractor has chest pressure, cold hands and a very low blood pressure. A nurse is about to put a tablet under his tongue.",
   "specialty": "Cardiology / Critical care",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not That Tablet",
   "diagnosis": "Shock from an inferior heart attack with right ventricular infarction",
   "patient": "Man, 64 years, 60 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "BP": "78/50",
    "Pulse": "58",
    "SpO2": "95%",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His organs are not getting enough blood."
   },
   "objectives": [
    {
     "t": "Name the type of shock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Support the pressure without harm",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Open the artery",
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
   "intro": "<p><b>Chest pressure for two hours</b>, cold wet hands, and he has passed no urine since morning.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, time, breathlessness, bleeding, fever, leg swelling, medicines, erection tablets, past heart disease",
       "a": "<b>Pressure in the chest for two hours, with sweating; no bleeding, fever or swollen leg; smoker; diabetes; no erection tablets.</b>",
       "k": "key",
       "min": 1,
       "why": "It fits a heart attack, with nothing to suggest bleeding, infection or a lung clot.",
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
       "t": "Skin, neck veins, lungs, heart, belly, legs, mind",
       "a": "<b>Cold and wet; neck veins high; lungs clear; no murmur; belly soft; legs normal; slow to answer.</b>",
       "k": "key",
       "min": 1,
       "why": "High neck veins with clear lungs mean that the right side of the heart is failing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, including the right-sided leads",
       "tier": 1,
       "tat": 5,
       "a": "<b>ST rise in II, III and aVF, highest in III; ST rise in V4R.</b>",
       "k": "key",
       "why": "V4R shows that the right ventricle is involved. It changes the treatment.",
       "sec": "invest"
      },
      {
       "t": "Bedside echo",
       "tier": 2,
       "tat": 10,
       "a": "<b>Right ventricle large and barely moving; left ventricle moves well; no fluid around the heart.</b>",
       "k": "key",
       "why": "It rules out fluid pressing on the heart, and confirms the weak side.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine, potassium, haemoglobin",
       "tier": 1,
       "tat": 15,
       "a": "<b>Lactate 5.2; creatinine 1.7 mg/dL; potassium 4.3; haemoglobin 14.</b>",
       "k": "key",
       "why": "The lactate shows starved organs, and the haemoglobin makes bleeding unlikely.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Type",
     "q": "Cold skin, high neck veins, clear lungs, BP 78/50. Which shock is it?",
     "sec": "presentation",
     "teach": "Left heart failing: wet lungs. Right ventricle failing: clear lungs, high neck veins. Bleeding: flat neck veins. Sepsis: usually warm at first.",
     "options": [
      {
       "t": "The right side of the heart has failed after a heart attack",
       "ok": true,
       "why": "The ECG, echo and neck veins all agree.",
       "ref": "Cardiogenic shock chapter, presentation"
      },
      {
       "t": "Bleeding",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "His neck veins would be flat, and his haemoglobin is 14."
      },
      {
       "t": "Sepsis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "There is no fever or source, and the ECG shows the cause."
      },
      {
       "t": "Fluid pressing on the heart",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It also gives high neck veins, but the echo shows none."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop",
     "q": "Nitrate under the tongue is ready for his chest pain. What do you say?",
     "sec": "populations",
     "teach": "A failing right ventricle depends on its filling. Nitrates and diuretics drain it, and the pressure can crash.",
     "options": [
      {
       "t": "Stop: no nitrate and no furosemide",
       "ok": true,
       "why": "They empty the right ventricle, and he may arrest.",
       "ref": "Cardiogenic shock chapter, populations"
      },
      {
       "t": "Give it: he has chest pain",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "At 78/50, with this right ventricle, it can kill him."
      },
      {
       "t": "Give half a tablet",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Half can still collapse the pressure."
      },
      {
       "t": "Furosemide first, then the nitrate",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The two together drain him twice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "q": "BP is still 78/50. What do you do for the pressure?",
     "sec": "manage",
     "teach": "Small fluid test (250 mL is STANDARD), then noradrenaline to MAP ≥ 65. Example: 0.1 microgram × 60 kg × 60 min = 360 micrograms/h; at 80 micrograms/mL = 4.5 mL/h (STANDARD).",
     "options": [
      {
       "t": "One cautious 250 mL of saline, then noradrenaline to a mean pressure of 65 or more",
       "ok": true,
       "why": "The right ventricle may need a little filling, and then the vessels need tone.",
       "ref": "Cardiogenic shock chapter, manage; volume STANDARD"
      },
      {
       "t": "Three litres of saline quickly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It overstretches the weak ventricle and squeezes the left one."
      },
      {
       "t": "A beta-blocker for the heart attack",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He is in shock with a slow pulse. It could stop his heart."
      },
      {
       "t": "Wait for his urine output",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Every hour of low pressure harms the brain, kidneys and heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Artery",
     "q": "The nearest cath lab is a six-hour journey. The pain began two hours ago, and he has no reason against clot-busting. What next?",
     "sec": "manage",
     "teach": "Best: emergency angiography and opening of the blocked artery. If it cannot be reached in time (over 120 minutes, STANDARD): thrombolysis, then transfer.",
     "options": [
      {
       "t": "Thrombolysis now, then transfer to the cath lab",
       "ok": true,
       "why": "It is the way to open the artery when the lab cannot be reached in time.",
       "ref": "Cardiogenic shock chapter, manage; time limit STANDARD"
      },
      {
       "t": "Transfer first, with no thrombolysis",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Six more hours would cost a large part of the heart."
      },
      {
       "t": "Aspirin alone, and watch",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It does not open the artery in shock."
      },
      {
       "t": "Wait for the troponin",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The ECG has already given the diagnosis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Also",
     "multi": true,
     "q": "What do you watch or correct on the way? Select all.",
     "sec": "manage",
     "teach": "Monitor rhythm, pressure, urine and lactate. An inferior attack often brings heart block. Sudden worsening days later: think of a torn septum or valve.",
     "options": [
      {
       "t": "A slow heart or heart block: have atropine and pacing ready",
       "ok": true,
       "why": "The artery he blocked also feeds the heart's wiring.",
       "ref": "Cardiogenic shock chapter, manage; atropine STANDARD"
      },
      {
       "t": "Potassium and magnesium",
       "ok": true,
       "why": "Low levels invite a fatal rhythm.",
       "ref": "Cardiogenic shock chapter, manage"
      },
      {
       "t": "Urine and lactate each hour",
       "ok": true,
       "why": "They show whether the organs are being rescued.",
       "ref": "Cardiogenic shock chapter, investigations"
      },
      {
       "t": "Oxygen at full flow, although he is at 95%",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Extra oxygen does not help at this level. STANDARD."
      },
      {
       "t": "Unhook the monitor to save the battery",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A fatal rhythm would go unseen."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Shock + clear lungs + high neck veins = look at the right ventricle.</b></li><li>Record right-sided leads in every inferior heart attack.</li><li>No nitrates or diuretics; small fluid, then noradrenaline.</li><li>Open the artery: angioplasty if near, thrombolysis if far.</li></ul>"
  });
})();
