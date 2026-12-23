/* Clinical Quest cases, set 433 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: maternity.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "anaemia-paro-34w-altitude-adjusted-sucrose",
   "chapter": "anaemia-preg",
   "chapterTitle": "Anaemia in Pregnancy & After Birth",
   "title": "Her haemoglobin looks almost normal",
   "teaser": "A 24-year-old weaver from Paro is 34 weeks pregnant with haemoglobin 9.6 g/dL. The clinic wrote 'mild anaemia, continue tablets'. She is breathless on stairs and has taken double-dose iron faithfully for 5 weeks, with no rise. Paro lies above 2,200 m.",
   "specialty": "Obstetrics",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Altitude Adjusted",
   "diagnosis": "Moderate iron-deficiency anaemia, underestimated because of altitude, with oral iron failure",
   "patient": "Woman, 24, 34 weeks pregnant (55 kg before pregnancy)",
   "setting": "District hospital, Paro",
   "vitals": {
    "Pulse": "102",
    "BP": "108/68",
    "Hb": "9.6 g/dL",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each week lost brings her closer to birth with little reserve against bleeding."
   },
   "objectives": [
    {
     "t": "Grade it correctly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find why iron failed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prepare for birth",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing severity or the real cause."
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
   "intro": "<p>34 weeks, Hb <b>9.6 g/dL</b> at <b>2,200 m</b>, no rise after 5 weeks of oral iron.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Adherence, tea, calcium, pica, bleeding, worms, family history, diet",
       "a": "<b>Takes two IFA tablets daily with butter tea, together with calcium; eats earth; no bleeding; dewormed at 20 weeks; no family anaemia.</b>",
       "k": "key",
       "min": 1,
       "why": "Tea and calcium block iron absorption; pica suggests deficiency; family history points to thalassaemia.",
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
       "t": "Pallor, pulse, heart failure signs, spleen, oedema, fundal height",
       "a": "<b>Pale; pulse 102; no basal crackles or raised neck veins; no spleen; fundus equals dates.</b>",
       "k": "key",
       "min": 1,
       "why": "Heart failure or breathlessness at rest would make this an emergency.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CBC with MCV, ferritin, blood film",
       "tier": 1,
       "tat": 40,
       "a": "<b>MCV 68; ferritin 7 µg/L; small pale red cells.</b>",
       "k": "key",
       "why": "Ferritin under 30 µg/L confirms iron deficiency; a normal value would suggest thalassaemia trait.",
       "sec": "invest"
      },
      {
       "t": "Malaria RDT, urine, stool",
       "tier": 1,
       "tat": 20,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "These exclude other treatable causes when a woman fails to respond.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True grade",
     "q": "The altitude adjustment for Paro is 14 g/L. What is her true grade?",
     "sec": "presentation",
     "teach": "96 − 14 = 82 g/L. WHO 2024: moderate anaemia is 70–99 g/L in the third trimester. Ignoring altitude underdiagnoses highland women.",
     "options": [
      {
       "t": "Adjusted Hb 82 g/L: moderate anaemia",
       "ok": true,
       "why": "96 − 14 = 82, which lies in the 70–99 g/L moderate band.",
       "ref": "Anaemia in pregnancy chapter (WHO 2024)"
      },
      {
       "t": "Adjusted Hb 110 g/L: not anaemic",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "The altitude adjustment is subtracted, not added."
      },
      {
       "t": "9.6 is mild, whatever the altitude",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Even unadjusted 96 g/L is under 100, and altitude makes it lower still."
      },
      {
       "t": "Adjusted Hb 82 g/L: severe, transfuse tonight",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Severe is under 70 g/L, and she is stable."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why it failed",
     "q": "Which explanation fits best?",
     "sec": "manage",
     "teach": "Take iron with water or juice, not tea, milk or calcium (separate calcium by 2 hours). Ferritin 7 confirms iron deficiency.",
     "options": [
      {
       "t": "Iron deficiency with poor absorption from tea and calcium",
       "ok": true,
       "why": "Ferritin of 7 proves deficiency, and both block absorption.",
       "ref": "Anaemia in pregnancy chapter, section A"
      },
      {
       "t": "Thalassaemia trait",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "Trait has a normal ferritin, and hers is 7 µg/L."
      },
      {
       "t": "Normal dilution of pregnancy",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Physiological dilution does not give MCV 68 with ferritin 7."
      },
      {
       "t": "Vitamin B12 deficiency",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "That gives a high MCV, not 68."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "She is 34 weeks, and oral iron has failed. What now?",
     "sec": "manage",
     "teach": "No rise, intolerance, or Hb under 100 g/L after 34 weeks: IV iron sucrose, 200 mg per dose. Ganzoni (formula STANDARD): 55 × (11 − 8.2) × 2.4 + 500 ≈ 870 mg, or about 4–5 doses.",
     "options": [
      {
       "t": "IV iron sucrose 200 mg per dose, total about 870 mg by Ganzoni",
       "ok": true,
       "why": "Oral iron has failed late in pregnancy, so IV iron gives the fastest safe rise.",
       "ref": "Anaemia in pregnancy chapter, section B; formula STANDARD"
      },
      {
       "t": "Iron sucrose 2,000 mg as one infusion",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "That is ten times the 200 mg dose."
      },
      {
       "t": "Double the tablets and review at 38 weeks",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "This wastes the weeks before birth on a route that has failed."
      },
      {
       "t": "Transfuse two units now",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "She is stable, not bleeding and above 70 g/L."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Birth plan",
     "multi": true,
     "q": "What belongs in her birth plan? Select all.",
     "sec": "manage",
     "teach": "Deliver in a facility, active management of the third stage, group and save. Recheck Hb at 2–4 weeks. Oral iron for 3 months after birth.",
     "options": [
      {
       "t": "Birth in a facility with blood available, group and save",
       "ok": true,
       "why": "Anaemic women tolerate even modest bleeding poorly.",
       "ref": "Anaemia in pregnancy chapter, section D"
      },
      {
       "t": "Active management of the third stage with oxytocin",
       "ok": true,
       "why": "Preventing haemorrhage matters most for her.",
       "ref": "Anaemia in pregnancy chapter, section D"
      },
      {
       "t": "Recheck Hb in 2–4 weeks; iron until 3 months after birth",
       "ok": true,
       "why": "This confirms response and refills her stores.",
       "ref": "Anaemia in pregnancy chapter, sections B and D"
      },
      {
       "t": "Home birth, as the baby is growing well",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "A postpartum bleed at home could be fatal with little reserve."
      },
      {
       "t": "Stop all iron after the first infusion",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "One 200 mg dose is far short of her deficit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another woman",
     "scene": "<p>A woman at <b>38 weeks</b> arrives with Hb <b>5.4 g/dL</b>, breathless at rest, with crackles at both lung bases.</p>",
     "q": "How do you treat her?",
     "sec": "manage",
     "teach": "Severe anaemia: refer to a hospital with blood bank. Transfuse if near term, symptomatic or in heart failure: one unit at a time, slowly, with furosemide 20–40 mg IV if overloaded.",
     "options": [
      {
       "t": "Transfuse one unit slowly with furosemide, in a hospital with obstetrics and blood",
       "ok": true,
       "why": "She is near term with heart failure, so slow blood with a diuretic is safest.",
       "ref": "Anaemia in pregnancy chapter, section C"
      },
      {
       "t": "Four units quickly",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Rapid volume worsens heart failure and can kill her."
      },
      {
       "t": "IV iron only; it avoids transfusion risk",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Iron needs weeks to work, and she may deliver tonight."
      },
      {
       "t": "One litre of saline for her fast pulse",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "The fast pulse is from anaemia and failure, not dehydration."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Subtract the altitude adjustment</b>: 9.6 g/dL in Paro is really 8.2.</li><li>Iron with water or juice, never tea, milk or calcium.</li><li>Hb < 100 g/L after 34 weeks, or no response: <b>IV iron sucrose 200 mg per dose</b>.</li><li>Near term + Hb < 70 or heart failure: slow transfusion, one unit at a time, with furosemide.</li></ul>"
  });

  add({
   "id": "eclampsia-mongar-second-fit-reflexes-gone",
   "chapter": "preeclampsia-preg",
   "chapterTitle": "Pre-eclampsia & Eclampsia — Pregnancy",
   "title": "Headache, then a fit",
   "teaser": "A 22-year-old woman at 35 weeks in her first pregnancy has had headache and blurred vision since morning. Her BP is 172/114. As the nurse reaches for diazepam, she has a generalised fit. She also has asthma.",
   "specialty": "Obstetrics / Emergency",
   "hue": 320,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Magnesium, Not Diazepam",
   "diagnosis": "Eclampsia at 35 weeks, in a woman with asthma",
   "patient": "Woman, 22, 35 weeks pregnant",
   "setting": "District hospital, Mongar",
   "vitals": {
    "BP": "172/114",
    "SpO2": "91%",
    "Pulse": "110",
    "Urine": "protein 3+"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Repeated fits and uncontrolled BP cause stroke, abruption and death."
   },
   "objectives": [
    {
     "t": "Stop the fit",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Control BP and magnesium safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Deliver and follow through",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing severity or the real cause."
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
   "intro": "<p>Severe hypertension, headache and visual loss at <b>35 weeks</b>, then a <b>fit</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Epilepsy, headache, epigastric pain, bleeding, asthma, drugs, fetal movements",
       "a": "<b>No epilepsy; headache and flashing lights; epigastric pain; no bleeding; asthma on inhalers; baby moving today.</b>",
       "k": "key",
       "min": 1,
       "why": "No epilepsy supports eclampsia; asthma changes the choice of BP drug.",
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
       "t": "Airway, chest, reflexes, uterus, fetal heart, focal signs",
       "a": "<b>Fit stops after 60 seconds; chest clear; brisk reflexes; uterus soft; fetal heart 132; no focal weakness.</b>",
       "k": "key",
       "min": 1,
       "why": "A soft uterus argues against abruption, and focal signs would suggest stroke.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Platelets, creatinine, AST, clotting, group and save",
       "tier": 1,
       "tat": 40,
       "a": "<b>Platelets 92; creatinine 98 µmol/L; AST 160; clotting normal.</b>",
       "k": "key",
       "why": "Platelets under 100, creatinine over 90 and raised AST show multi-organ disease and evolving HELLP.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minute",
     "q": "What is the first drug, and how is it given?",
     "sec": "manage",
     "teach": "Pritchard (STG): MgSO₄ 4 g IV over 5 minutes plus 5 g IM into each buttock (14 g in total). Left lateral, oxygen. Diazepam only if magnesium is unavailable.",
     "options": [
      {
       "t": "MgSO₄ 4 g IV over 5 minutes plus 5 g IM in each buttock, left side, oxygen",
       "ok": true,
       "why": "This is the STG Pritchard loading dose.",
       "ref": "Pre-eclampsia chapter, section C"
      },
      {
       "t": "Diazepam 10 mg IV",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Magnesium is better; diazepam is only for when there is none."
      },
      {
       "t": "Phenytoin loading dose",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Phenytoin is inferior to magnesium in eclampsia."
      },
      {
       "t": "MgSO₄ 40 g IV over 5 minutes",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is a tenfold error that would stop her breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood pressure",
     "q": "BP stays 172/114. She has asthma. Which drug?",
     "sec": "populations",
     "teach": "Lower 160/110 or more within 30–60 minutes to 140–150/90–100. Asthma: avoid labetalol; use nifedipine 10–20 mg orally, repeated after 30 minutes, or hydralazine 5–10 mg IV slowly.",
     "options": [
      {
       "t": "Hydralazine 5–10 mg IV slowly, repeated every 20–30 minutes, to 140–150/90–100",
       "ok": true,
       "why": "It avoids the beta-blocker and suits a woman too drowsy to swallow.",
       "ref": "Pre-eclampsia chapter, section B and asthma note"
      },
      {
       "t": "Labetalol 20 mg IV",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Labetalol should be avoided in asthma."
      },
      {
       "t": "Nifedipine under the tongue",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Sublingual nifedipine must not be given."
      },
      {
       "t": "Leave it; magnesium lowers BP",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Magnesium prevents fits; it does not treat severe hypertension."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Toxicity",
     "scene": "<p>Four hours later the next IM dose is due. Her knee jerks are <b>absent</b>, respiratory rate is <b>10</b>, and urine is <b>15 mL/h</b>.</p>",
     "q": "What do you do?",
     "sec": "drugs",
     "teach": "Before each dose: reflexes present, RR ≥ 12, urine ≥ 100 mL in 4 hours. Lost reflexes and slow breathing mean toxicity: stop magnesium, support breathing, give IV calcium gluconate.",
     "options": [
      {
       "t": "Withhold magnesium, support breathing and give calcium gluconate 10%, 10 mL IV over 10 minutes",
       "ok": true,
       "why": "Absent reflexes with RR 10 is magnesium toxicity from poor excretion.",
       "ref": "Pre-eclampsia chapter, magnesium safety"
      },
      {
       "t": "Give the 5 g dose on time to prevent more fits",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Another dose could cause respiratory arrest."
      },
      {
       "t": "Give 1 litre of saline to force urine",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "She has pre-eclampsia and could develop pulmonary oedema."
      },
      {
       "t": "Give diazepam, since magnesium has stopped working",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Sedation on top of magnesium toxicity stops breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Delivery",
     "q": "She is stable, with BP 146/94. When should the baby be born?",
     "sec": "manage",
     "teach": "Eclampsia or HELLP: deliver promptly after stabilising, at any gestation. Vaginal birth is often possible. Steroids are for 24–34 weeks (up to 34+6).",
     "options": [
      {
       "t": "Promptly, now that she is stable; the route depends on usual obstetric factors",
       "ok": true,
       "why": "Eclampsia with evolving HELLP needs delivery after stabilisation.",
       "ref": "Pre-eclampsia chapter, section B"
      },
      {
       "t": "Wait until 37 weeks",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "That is for non-severe disease; waiting risks her life."
      },
      {
       "t": "Caesarean at once, during the fit",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "The mother must be stabilised first."
      },
      {
       "t": "Give steroids and wait 48 hours",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "She is past 34+6 weeks, and delivery should not wait."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After birth",
     "multi": true,
     "q": "Which steps belong after delivery? Select all.",
     "sec": "manage",
     "teach": "Magnesium for 24 hours after birth or the last fit; BP 4-hourly; avoid ergometrine; review at 6 weeks; aspirin 150 mg from 12–16 weeks next time.",
     "options": [
      {
       "t": "Continue magnesium until 24 hours after birth or the last fit, once it is safe again",
       "ok": true,
       "why": "Fits can still occur after delivery.",
       "ref": "Pre-eclampsia chapter, section D"
      },
      {
       "t": "BP checks for days, with a 6-week review of BP and urine",
       "ok": true,
       "why": "Stroke and eclampsia risk continue for up to 6 weeks.",
       "ref": "Pre-eclampsia chapter, section D"
      },
      {
       "t": "Aspirin 150 mg at night from 12–16 weeks in the next pregnancy",
       "ok": true,
       "why": "Previous pre-eclampsia is a high-risk factor.",
       "ref": "Pre-eclampsia chapter, sections D and E"
      },
      {
       "t": "Methylergometrine for the third stage",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It raises BP sharply and is contraindicated."
      },
      {
       "t": "Stop all monitoring; delivery is the cure",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Many complications occur after birth."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Fit + high BP after 20 weeks = eclampsia: <b>MgSO₄ 4 g IV + 5 g IM each buttock</b>.</li><li>BP ≥ 160/110: lower within 30–60 min to 140–150/90–100. <b>No labetalol in asthma.</b></li><li>Before every dose: reflexes, RR ≥ 12, urine. Toxic? Stop, support breathing, calcium gluconate.</li><li>Stabilise, then deliver. The danger lasts for weeks after birth.</li></ul>"
  });

  add({
   "id": "pph-firm-uterus-still-bleeding-cervix",
   "chapter": "pph-preg",
   "chapterTitle": "Postpartum Haemorrhage — Pregnancy",
   "title": "The uterus is hard, but the blood keeps coming",
   "teaser": "A 31-year-old woman delivered a 4.1 kg baby 20 minutes ago after a forceps birth. She has soaked four pads. The uterus is firm and the placenta is complete. The team is about to give a third uterotonic. She had pre-eclampsia this pregnancy.",
   "specialty": "Obstetrics",
   "hue": 355,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Firm Uterus, Look Lower",
   "diagnosis": "Primary postpartum haemorrhage from a cervical tear",
   "patient": "Woman, 31",
   "setting": "Labour ward, district hospital",
   "vitals": {
    "Pulse": "124",
    "BP": "96/60",
    "Shock index": "1.3",
    "Loss": "about 1,400 mL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She loses blood every minute the tear is not found."
   },
   "objectives": [
    {
     "t": "Find the cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Resuscitate and repair",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "When it will not stop",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing severity or the real cause."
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
   "intro": "<p>Brisk bright bleeding after a forceps birth with a <b>firm uterus</b> and complete placenta.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth, placenta, drugs given, pre-eclampsia, asthma, clotting, minutes since birth",
       "a": "<b>Forceps after a long second stage; placenta complete; oxytocin 10 IU IM and 20 IU infusion running; pre-eclampsia; no asthma; 20 minutes since birth.</b>",
       "k": "key",
       "min": 1,
       "why": "Instrumental birth suggests trauma; time since birth decides tranexamic acid; pre-eclampsia rules out ergometrine.",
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
       "t": "Tone, bladder, perineum, vagina and cervix in good light, cannula sites",
       "a": "<b>Uterus firm; bladder empty; a 4 cm cervical tear at 3 o'clock, spurting; no oozing from cannula sites.</b>",
       "k": "key",
       "min": 1,
       "why": "A firm uterus with continued bright bleeding means trauma until excluded.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Cross-match, Hb, bedside clotting test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 10.8; clot forms firmly in 8 minutes; 4 units requested.</b>",
       "k": "key",
       "why": "Early Hb underestimates loss; a clot within 20 minutes argues against coagulopathy.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "Which of the four Ts is this?",
     "sec": "ddx",
     "teach": "Tone, Trauma, Tissue, Thrombin. A firm uterus with continued bright bleeding is trauma.",
     "options": [
      {
       "t": "Trauma: a cervical tear",
       "ok": true,
       "why": "The uterus is firm, the placenta complete and the clot forms.",
       "ref": "PPH chapter, causes"
      },
      {
       "t": "Tone: an atonic uterus",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "The uterus is firm, so more uterotonic will not help."
      },
      {
       "t": "Tissue: a retained placenta",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "The placenta was examined and is complete."
      },
      {
       "t": "Thrombin: coagulopathy",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Blood clots normally and cannula sites are dry."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How bad?",
     "q": "Pulse is 124 and BP 96/60. What does this mean?",
     "sec": "presentation",
     "teach": "Shock index = 124 ÷ 96 = 1.3. A value of 1 or more suggests significant loss. Falling BP is a late sign in young women.",
     "options": [
      {
       "t": "Shock index 1.3: major haemorrhage, so call for help and blood now",
       "ok": true,
       "why": "She has crossed the threshold even before collapse.",
       "ref": "PPH chapter, danger signs"
      },
      {
       "t": "BP over 90 means she is stable",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Young women compensate until they suddenly collapse."
      },
      {
       "t": "Hb 10.8 means the loss is small",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Early Hb underestimates loss, because dilution takes time."
      },
      {
       "t": "The fast pulse is from pain",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Explaining it away delays life-saving care."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Resuscitate and repair",
     "multi": true,
     "q": "What do you do together, now? Select all.",
     "sec": "manage",
     "teach": "Red alert; oxygen; two 14–16 G cannulae; warmed crystalloid; early blood; tranexamic acid 1 g IV over 10 minutes within 3 hours; repair the tear.",
     "options": [
      {
       "t": "Repair the cervical tear in good light, in theatre if needed",
       "ok": true,
       "why": "The bleeding will not stop until the tear is closed.",
       "ref": "PPH chapter, section C"
      },
      {
       "t": "Tranexamic acid 1 g IV over 10 minutes",
       "ok": true,
       "why": "She is within 3 hours of birth, and it helps in trauma too.",
       "ref": "PPH chapter, section B [3]"
      },
      {
       "t": "Two large cannulae, warmed crystalloid and early blood",
       "ok": true,
       "why": "Transfuse on clinical grounds, not on the first Hb.",
       "ref": "PPH chapter, sections B and D"
      },
      {
       "t": "Methylergometrine 0.2 mg IM",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It is contraindicated in pre-eclampsia, and tone is not the problem."
      },
      {
       "t": "Oxytocin 20 IU as a rapid undiluted IV bolus",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "A rapid undiluted bolus can cause cardiovascular collapse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now it is soft",
     "scene": "<p>The tear is repaired. Thirty minutes later the uterus becomes <b>soft</b> and bleeding resumes. Oxytocin is running.</p>",
     "q": "What is the next step?",
     "sec": "manage",
     "teach": "Misoprostol 800 µg sublingual or rectal, or carboprost 0.25 mg IM every 15 minutes (max 2 mg; avoid in asthma); second tranexamic acid dose after 30 minutes; compression, then a balloon filled with 300–500 mL saline.",
     "options": [
      {
       "t": "Massage and bimanual compression, misoprostol 800 µg, second tranexamic acid 1 g, balloon ready",
       "ok": true,
       "why": "This is the escalation for atony when ergometrine cannot be used.",
       "ref": "PPH chapter, sections B and C"
      },
      {
       "t": "Pack the vagina with gauze and watch",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Packing hides the bleeding and does not treat atony."
      },
      {
       "t": "Misoprostol 8,000 µg rectally",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is ten times the 800 µg dose."
      },
      {
       "t": "Wait for the oxytocin to work",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "It is already running and has failed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Oozing",
     "scene": "<p>After 2.5 L of loss, blood oozes from her <b>cannula sites</b>. The bedside sample does not clot in 20 minutes.</p>",
     "q": "What now?",
     "sec": "manage",
     "teach": "Coagulopathy: red cells, plasma and platelets about 1:1:1; fibrinogen over 2 g/L; warmth; calcium. Transfer or operate early.",
     "options": [
      {
       "t": "Red cells, plasma and platelets about 1:1:1, fibrinogen above 2 g/L, warmth, calcium, early surgery or transfer",
       "ok": true,
       "why": "She has a dilutional and consumptive coagulopathy.",
       "ref": "PPH chapter, section D"
      },
      {
       "t": "Three more litres of cold saline",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This dilutes clotting factors and cools her, worsening bleeding."
      },
      {
       "t": "Heparin for DIC",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Heparin in active haemorrhage is dangerous."
      },
      {
       "t": "Red cells alone, as Hb is what matters",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Red cells alone do not replace clotting factors."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Firm uterus + bright bleeding = trauma.</b> Look, in good light.</li><li>Shock index ≥ 1 is major bleeding even with a normal-looking BP or Hb.</li><li>Tranexamic acid 1 g IV within 3 hours; repeat once after 30 minutes.</li><li>No ergometrine in pre-eclampsia; no carboprost in asthma. Balloon and surgery early, not late.</li></ul>"
  });

  add({
   "id": "pyelo-24w-nitrofurantoin-failed-breathless",
   "chapter": "uti-preg",
   "chapterTitle": "Urinary Tract Infection in Pregnancy",
   "title": "The tablets worked for a day",
   "teaser": "A 24-year-old woman, 26 weeks pregnant, was given nitrofurantoin at a BHU for burning urine. Three days later she has rigors, right loin pain and vomiting. No urine was sent for culture. The ward has written 'continue nitrofurantoin, 3 L saline over 6 hours'.",
   "specialty": "Obstetrics / Medicine",
   "hue": 55,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Wrong Drug for the Kidney",
   "diagnosis": "Acute pyelonephritis with sepsis in pregnancy, then pulmonary oedema",
   "patient": "Woman, 24, 26 weeks pregnant",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "126",
    "BP": "98/58",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pyelonephritis in pregnancy leads to septic shock, lung injury and preterm labour."
   },
   "objectives": [
    {
     "t": "Recognise upper infection",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat it in hospital",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Handle complications",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing severity or the real cause."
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
   "intro": "<p><b>Fever, rigors and loin pain</b> at 26 weeks after a bladder antibiotic.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Urine symptoms, loin pain, vomiting, contractions, stones, allergy, diabetes",
       "a": "<b>Burning 5 days ago; loin pain since yesterday; vomiting; irregular tightenings; no stones, allergy or diabetes.</b>",
       "k": "key",
       "min": 1,
       "why": "Tightenings may be preterm labour triggered by infection; allergy decides the antibiotic.",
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
       "t": "Loins, uterus, chest, fetal heart, sepsis signs",
       "a": "<b>Right renal angle tender; uterus soft; chest clear; fetal heart 168; alert.</b>",
       "k": "key",
       "min": 1,
       "why": "A soft uterus argues against chorioamnionitis and abruption.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Midstream urine and blood cultures, then dipstick",
       "tier": 1,
       "tat": 15,
       "a": "<b>Cultures sent; nitrite positive, leucocytes 3+.</b>",
       "k": "key",
       "why": "Cultures go before the first IV dose; they were missed at the first visit.",
       "sec": "invest"
      },
      {
       "t": "FBC, creatinine, lactate, CTG",
       "tier": 1,
       "tat": 45,
       "a": "<b>WBC 19,000; creatinine 1.0; lactate 2.4; irregular contractions, cervix closed.</b>",
       "k": "key",
       "why": "Lactate and creatinine measure severity, and the trace looks for labour.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is the diagnosis, and where should she be treated?",
     "sec": "presentation",
     "teach": "Fever over 38 °C, rigors, loin pain and renal angle tenderness = pyelonephritis: admit. In pregnancy it can trigger preterm labour.",
     "options": [
      {
       "t": "Pyelonephritis with sepsis: inpatient IV treatment",
       "ok": true,
       "why": "Fever, renal angle tenderness, tachycardia and vomiting need admission.",
       "ref": "UTI in pregnancy chapter, section 3"
      },
      {
       "t": "Cystitis: continue tablets at home",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Fever with loin pain is not a bladder infection."
      },
      {
       "t": "Appendicitis",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "The renal angle is tender and urine is strongly positive."
      },
      {
       "t": "Normal back pain of pregnancy",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Fever of 39.4 °C with rigors is never normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Which antibiotic?",
     "sec": "manage",
     "teach": "Ceftriaxone 1–2 g IV once daily. Nitrofurantoin is useless for pyelonephritis. Avoid quinolones; avoid gentamicin where possible.",
     "options": [
      {
       "t": "Ceftriaxone 1–2 g IV once daily, after cultures",
       "ok": true,
       "why": "This is the NEML choice for pyelonephritis in pregnancy.",
       "ref": "UTI in pregnancy chapter, section 3"
      },
      {
       "t": "Continue nitrofurantoin at double dose",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It does not reach useful levels in the kidney."
      },
      {
       "t": "Ciprofloxacin 500 mg twice daily",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Fluoroquinolones are avoided in pregnancy."
      },
      {
       "t": "Gentamicin as routine first choice",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It risks fetal ear toxicity when safer drugs exist."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluids",
     "q": "What about '3 L saline over 6 hours'?",
     "sec": "manage",
     "teach": "Give IV fluids but watch for overload: pregnant women with pyelonephritis are prone to pulmonary oedema.",
     "options": [
      {
       "t": "Replace it with small reassessed boluses, checking chest, SpO₂ and urine",
       "ok": true,
       "why": "Her lungs are vulnerable to fluid in this condition.",
       "ref": "UTI in pregnancy chapter, section 3"
      },
      {
       "t": "Give it as written; sepsis needs volume",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Unchecked volume risks pulmonary oedema."
      },
      {
       "t": "Give no fluid at all",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "She is septic, vomiting and hypotensive."
      },
      {
       "t": "Give furosemide first to protect the lungs",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "She is volume-depleted now; a diuretic would worsen shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 2, breathless",
     "scene": "<p>The next morning SpO₂ is <b>89%</b> with bilateral crackles. She has received <b>4 litres</b>.</p>",
     "q": "What is happening, and what do you do?",
     "sec": "complications",
     "teach": "Pulmonary oedema or ARDS complicates pyelonephritis in pregnancy. Oxygen, sit up, stop excess fluid, diuretic (STANDARD), HDU care.",
     "options": [
      {
       "t": "Pulmonary oedema or lung injury: oxygen, sit up, stop fluids, diuretic, HDU",
       "ok": true,
       "why": "It is a recognised complication, made worse by the fluid.",
       "ref": "UTI in pregnancy chapter, complications; diuretic STANDARD"
      },
      {
       "t": "Panic attack: reassure her",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "SpO₂ of 89% is never explained by anxiety."
      },
      {
       "t": "More fluid, as she must be septic",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "More fluid will worsen the hypoxia."
      },
      {
       "t": "Start salbutamol for asthma",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "She has crackles and no asthma history."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Step down",
     "multi": true,
     "q": "She is afebrile and eating by 48 hours. The culture grows E. coli sensitive to cefalexin. What completes her care? Select all.",
     "sec": "manage",
     "teach": "Cefalexin 500 mg 2–3 times daily to complete 7–10 days in total; test of cure about 1 week after; consider prophylaxis after one pyelonephritis.",
     "options": [
      {
       "t": "Cefalexin 500 mg two or three times daily, to 7–10 days in total",
       "ok": true,
       "why": "This is the listed oral step-down.",
       "ref": "UTI in pregnancy chapter, section 3"
      },
      {
       "t": "Repeat urine culture about 1 week after treatment",
       "ok": true,
       "why": "Bacteriuria returns in a fair number of women.",
       "ref": "UTI in pregnancy chapter, tests"
      },
      {
       "t": "Discuss night-time prophylaxis until delivery",
       "ok": true,
       "why": "One pyelonephritis is enough to consider it.",
       "ref": "UTI in pregnancy chapter, section 4 (expert opinion)"
      },
      {
       "t": "Stop antibiotics now, as she is afebrile",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Two days is too short and invites relapse."
      },
      {
       "t": "Nitrofurantoin at 38 weeks if symptoms return",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It is avoided from about 36 weeks because of haemolysis in the newborn."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Fever + loin pain in pregnancy = <b>admit</b>. Nitrofurantoin does not treat the kidney.</li><li>Culture first, then <b>ceftriaxone 1–2 g IV daily</b>.</li><li>Fluids in small steps: <b>pulmonary oedema</b> is a real risk.</li><li>Step down at 48 h, 7–10 days in total, test of cure, consider prophylaxis.</li></ul>"
  });

  add({
   "id": "hbv-labour-unbooked-hbeag-birthdose",
   "chapter": "hepatitis-b-pregnancy",
   "chapterTitle": "Hepatitis B in pregnancy",
   "title": "In labour, never tested",
   "teaser": "A 28-year-old woman from a remote gewog arrives in labour at 39 weeks with no antenatal card. Her rapid test is HBsAg positive. A relative says that she must not breastfeed, and the nurse suggests a caesarean to protect the baby.",
   "specialty": "Obstetrics / Neonatology",
   "hue": 195,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "First 24 Hours",
   "diagnosis": "Chronic hepatitis B found in labour; newborn needs immediate protection",
   "patient": "Woman, 28, 39 weeks, in labour",
   "setting": "District hospital",
   "vitals": {
    "BP": "118/74",
    "Cervix": "6 cm",
    "Fetal heart": "140",
    "HBsAg": "positive"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The birth dose must be given within 24 hours; each delay raises the baby's risk."
   },
   "objectives": [
    {
     "t": "Protect this baby",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Correct the myths",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the family",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing severity or the real cause."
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
   "intro": "<p><b>HBsAg positive</b> for the first time, in active labour, with no antenatal care.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Previous tests, family liver disease, jaundice, HIV, drugs, other children",
       "a": "<b>Never tested; her mother died of liver cancer; two children, never tested; no jaundice; HIV not known.</b>",
       "k": "key",
       "min": 1,
       "why": "A mother with liver cancer suggests family transmission; her children may be infected.",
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
       "t": "Jaundice, liver signs, bleeding, labour progress",
       "a": "<b>No jaundice; no stigmata; labour normal; fetal heart 140.</b>",
       "k": "key",
       "min": 1,
       "why": "No sign of liver failure or cirrhosis, so labour care is routine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "HBeAg, ALT, HIV rapid test; HBV DNA sent",
       "tier": 1,
       "tat": 30,
       "a": "<b>HBeAg positive; ALT 28; HIV negative; DNA result in 2 weeks.</b>",
       "k": "key",
       "why": "HBeAg stands in for a high viral load when DNA is unavailable.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Infectivity",
     "q": "HBV DNA is not available today. What does HBeAg positive mean?",
     "sec": "glance",
     "teach": "HBeAg positive is used as a sign of high viral load (WHO: treat at ≥ 200,000 IU/mL or HBeAg positive if DNA is unavailable).",
     "options": [
      {
       "t": "High viral load is likely, so the baby is at high risk",
       "ok": true,
       "why": "WHO accepts HBeAg when DNA is unavailable.",
       "ref": "Hepatitis B in pregnancy chapter (WHO 2020) [1]"
      },
      {
       "t": "She has cleared the infection",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "HBeAg marks active replication, not clearance."
      },
      {
       "t": "Normal ALT means low infectivity",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "ALT reflects liver inflammation, not how infectious she is."
      },
      {
       "t": "Nothing useful until DNA returns",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "The baby's protection cannot wait two weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Mode of birth",
     "q": "The nurse suggests a caesarean. Your answer?",
     "sec": "presentation",
     "teach": "HBV is not a reason for caesarean section (viral hepatitis chapter).",
     "options": [
      {
       "t": "Continue vaginal birth; hepatitis B alone is not a reason for caesarean",
       "ok": true,
       "why": "The baby is protected by vaccine and HBIG, not by surgery.",
       "ref": "Viral hepatitis chapter, pregnancy"
      },
      {
       "t": "Emergency caesarean before full dilatation",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Surgery adds harm without a proven benefit."
      },
      {
       "t": "Forceps to shorten labour",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Instrumental birth increases skin breaks and is not indicated."
      },
      {
       "t": "Give tenofovir and delay labour",
       "ok": false,
       "harm": 25,
       "pit": "delay",
       "why": "Labour cannot be delayed for antivirals to work."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Baby's first day",
     "multi": true,
     "q": "What does the baby need in the first 24 hours? Select all.",
     "sec": "manage",
     "teach": "Birth-dose vaccine for every baby within 24 hours; HBIG where available, at a different site; complete the schedule.",
     "options": [
      {
       "t": "Hepatitis B vaccine birth dose as soon as possible, within 24 hours",
       "ok": true,
       "why": "This is the single most important protection.",
       "ref": "Hepatitis B in pregnancy chapter [1]"
      },
      {
       "t": "HBIG where available, at a different site",
       "ok": true,
       "why": "It adds protection when the mother's load is high.",
       "ref": "Hepatitis B in pregnancy chapter (WHO); separate site STANDARD"
      },
      {
       "t": "A clear plan to complete the vaccine schedule",
       "ok": true,
       "why": "The birth dose alone does not give lasting protection.",
       "ref": "Hepatitis B in pregnancy chapter [1]"
      },
      {
       "t": "Wait for the mother's DNA before vaccinating",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "DNA takes two weeks, and the window is 24 hours."
      },
      {
       "t": "Test the baby's HBsAg today instead",
       "ok": false,
       "harm": 25,
       "pit": "delay",
       "why": "A birth test does not guide protection; test at 9–12 months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feeding",
     "q": "The relative insists on formula. What do you say?",
     "sec": "populations",
     "teach": "Breastfeeding is encouraged. Tenofovir is safe in breastfeeding.",
     "options": [
      {
       "t": "Breastfeed; it is safe once the baby is vaccinated, and also if she takes tenofovir",
       "ok": true,
       "why": "Stopping breastfeeding is unnecessary.",
       "ref": "Hepatitis B in pregnancy chapter"
      },
      {
       "t": "Formula only for 6 months",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "This removes the benefits of breast milk for no gain."
      },
      {
       "t": "Boil the expressed milk first",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "Heating is unnecessary and discourages feeding."
      },
      {
       "t": "Breastfeed only when DNA is undetectable",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "There is no such condition for breastfeeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "q": "What do you arrange before she goes home?",
     "sec": "presentation",
     "teach": "Mother: LFT, DNA, ultrasound if indicated, long-term care; watch for a postpartum flare. Partner and children: test and vaccinate. Infant HBsAg and anti-HBs at 9–12 months.",
     "options": [
      {
       "t": "Liver clinic for her, test and vaccinate partner and children, infant test at 9–12 months",
       "ok": true,
       "why": "Her mother's liver cancer makes family screening vital.",
       "ref": "Hepatitis B in pregnancy chapter (expert opinion)"
      },
      {
       "t": "No follow-up, as her ALT is normal",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "She needs lifelong monitoring, and flares occur after birth."
      },
      {
       "t": "Vaccinate the older children without testing",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "They may already be infected and would be missed."
      },
      {
       "t": "Test the infant at 6 weeks",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Early tests mislead; the chapter advises 9–12 months."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vaccine within 24 hours</b> for every baby; add HBIG where available.</li><li>HBeAg positive = assume a high load when DNA is unavailable.</li><li>No caesarean for HBV. <b>Breastfeed.</b></li><li>Test and vaccinate the family; test the infant at 9–12 months. Next pregnancy: tenofovir from 28 weeks if the load is high.</li></ul>"
  });
})();
